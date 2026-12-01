/**
 * Reads the Snowflake Method Local API contract (OpenAPI 3.1, synced into
 * src/data/snowflake/openapi.yaml) at build time and boils it down to what the
 * reference page shows: operations by tag, with their access level, tier,
 * parameters, top-level body fields, responses and error codes.
 */
import { marked } from 'marked';
import { parse } from 'yaml';
import source from '../data/snowflake/openapi.yaml?raw';

type Json = Record<string, any>;

export type Access = 'read' | 'write' | 'delete';
export type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface Field {
  name: string;
  where?: string;
  type: string;
  required: boolean;
  description: string;
}

export interface Operation {
  id: string;
  method: Method;
  path: string;
  summary: string;
  description: string;
  access: Access;
  tier: string;
  params: Field[];
  body?: { schema: string; fields: Field[] };
  responses: { code: string; description: string }[];
  errors: string[];
}

export interface Tag {
  name: string;
  slug: string;
  description: string;
  operations: Operation[];
}

const spec: Json = parse(source);
const methods: Method[] = ['get', 'post', 'put', 'patch', 'delete'];

const md = (text = ''): string => marked.parse(text.trim(), { async: false, gfm: true }) as string;
const mdInline = (text = ''): string => marked.parseInline(text.trim().replace(/\s+/g, ' '), { async: false, gfm: true }) as string;

function resolve(node: Json | undefined): Json {
  let current = node ?? {};
  for (let i = 0; current.$ref && i < 10; i++) {
    const path = String(current.$ref).replace(/^#\//, '').split('/');
    current = path.reduce((acc: Json, key) => acc?.[key], spec) ?? {};
  }
  return current;
}

const refName = (node: Json | undefined) => (node?.$ref ? String(node.$ref).split('/').pop()! : undefined);

function typeOf(schema: Json | undefined, depth = 0): string {
  if (!schema) return 'any';
  const name = refName(schema);
  if (name) return name;
  if (depth > 3) return 'object';
  if (schema.enum) {
    const values = schema.enum.map((v: unknown) => JSON.stringify(v));
    return values.length > 6 ? `${values.slice(0, 6).join(' | ')} | …` : values.join(' | ');
  }
  if (schema.const !== undefined) return JSON.stringify(schema.const);
  const union = schema.oneOf ?? schema.anyOf;
  if (union) return union.map((s: Json) => typeOf(s, depth + 1)).join(' | ');
  if (schema.allOf) return schema.allOf.map((s: Json) => typeOf(s, depth + 1)).join(' & ');
  const type = Array.isArray(schema.type) ? schema.type.join(' | ') : schema.type;
  if (type === 'array') return `${typeOf(schema.items, depth + 1)}[]`;
  if (type) return schema.format ? `${type} (${schema.format})` : type;
  return schema.properties ? 'object' : 'any';
}

/** The top-level properties of a body schema, following refs and allOf. */
function fieldsOf(schema: Json): Field[] {
  const s = resolve(schema);
  const parts = s.allOf ? s.allOf.map(resolve) : [s];
  const required = new Set<string>(parts.flatMap((p: Json) => p.required ?? []));
  return parts.flatMap((p: Json) =>
    Object.entries(p.properties ?? {}).map(([name, prop]) => {
      const resolved = resolve(prop as Json);
      return {
        name,
        type: typeOf(prop as Json),
        required: required.has(name),
        description: mdInline((prop as Json).description ?? resolved.description ?? ''),
      };
    }),
  );
}

function paramsOf(...lists: (Json[] | undefined)[]): Field[] {
  const seen = new Map<string, Field>();
  for (const list of lists) {
    for (const raw of list ?? []) {
      const p = resolve(raw);
      if (!p.name) continue;
      seen.set(`${p.in}:${p.name}`, {
        name: p.name,
        where: p.in,
        type: typeOf(p.schema),
        required: Boolean(p.required),
        description: mdInline(p.description ?? resolve(p.schema).description ?? ''),
      });
    }
  }
  return [...seen.values()];
}

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function load() {
  const tags: Tag[] = (spec.tags ?? []).map((tag: Json) => ({
    name: tag.name,
    slug: slugify(tag.name),
    description: md(tag.description),
    operations: [],
  }));
  const byName = new Map(tags.map((tag) => [tag.name, tag]));

  for (const [path, item] of Object.entries<Json>(spec.paths ?? {})) {
    for (const method of methods) {
      const op = item[method];
      if (!op) continue;
      const tag = byName.get(op.tags?.[0]);
      if (!tag) throw new Error(`Operation ${op.operationId} has no known tag`);
      const content = resolve(op.requestBody)?.content ?? {};
      const bodySchema = (content['application/json'] ?? content['application/merge-patch+json'] ?? Object.values(content)[0])
        ?.schema;
      tag.operations.push({
        id: op.operationId,
        method,
        path,
        summary: op.summary ?? op.operationId,
        description: md(op.description),
        access: op['x-snowflake-access'] ?? 'read',
        tier: op['x-snowflake-tier'] ?? 'core',
        params: paramsOf(item.parameters, op.parameters),
        body: bodySchema ? { schema: typeOf(bodySchema), fields: fieldsOf(bodySchema) } : undefined,
        responses: Object.entries<Json>(op.responses ?? {})
          .filter(([code]) => code !== 'default')
          .map(([code, r]) => ({ code, description: mdInline(resolve(r).description ?? '') })),
        errors: op['x-snowflake-errors'] ?? [],
      });
    }
  }

  const problems = Object.entries<Json>(spec['x-snowflake-problems'] ?? {})
    .map(([code, p]) => ({ code, status: Number(p.status), title: String(p.title) }))
    .sort((a, b) => a.status - b.status || a.code.localeCompare(b.code));

  const operations = tags.flatMap((tag) => tag.operations);
  const count = (access: Access) => operations.filter((op) => op.access === access).length;
  const server = spec.servers?.[0];
  const port = server?.variables?.port?.default ?? '27125';

  return {
    title: String(spec.info?.title ?? 'Local API'),
    version: String(spec.info?.version ?? ''),
    openapi: String(spec.openapi),
    baseUrl: String(server?.url ?? '').replace('{port}', port),
    tags: tags.filter((tag) => tag.operations.length > 0),
    problems,
    counts: { total: operations.length, read: count('read'), write: count('write'), delete: count('delete') },
  };
}

export const api = load();
