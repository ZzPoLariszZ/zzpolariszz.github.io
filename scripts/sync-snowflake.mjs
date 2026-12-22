#!/usr/bin/env node
/**
 * Copies the Local API guide, its contract and the version from the plugin's
 * own repository into this one (screenshots come from the promo's takes:
 * scripts/snowflake-shots.mjs). Run it by hand after a plugin release; its output is
 * committed, because the deploy only checks out this repository.
 *
 *   SNOWFLAKE_REPO=../obsidian-snowflake-method npm run sync:snowflake
 *
 *  - api/README.md → checked against src/content/snowflake/api/en.md
 *  - api/openapi.yaml → src/data/snowflake/openapi.yaml and public/…/openapi.yaml
 *    (its Chinese group, summary and error texts are kept in openapi.zh.json)
 *  - manifest.json → src/data/snowflake/manifest.json
 *  - assets/sponsor/wechat-qr.png → src/assets/snowflake/sponsor/wechat.png
 *  - README.md's Commands and Settings tables → checked against
 *    src/i18n/snowflake-{commands,settings}.ts, and every command name there
 *    against the plugin's own (src/i18n/{en,zh-CN}.ts)
 *
 * Both guides (src/content/snowflake/api/{en,zh}.md) are the site's own copies,
 * worded for the site (every paragraph ends on a full last line). Their
 * `source` is the plugin README they follow; the script says when it changes.
 */
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const repo = resolve(root, process.env.SNOWFLAKE_REPO ?? '../obsidian-snowflake-method');
if (!existsSync(join(repo, 'manifest.json'))) {
  console.error(`No plugin repository at ${repo}. Set SNOWFLAKE_REPO.`);
  process.exit(1);
}

const out = {
  docs: join(root, 'src/content/snowflake/api'),
  data: join(root, 'src/data/snowflake'),
  publicApi: join(root, 'public/misc/obsidian-snowflake-method/openapi.yaml'),
};
for (const dir of [out.docs, out.data]) {
  mkdirSync(dir, { recursive: true });
}

const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);
const write = (path, text) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
};

/* API guide, contract and manifest ----------------------------------------- */

const readme = readFileSync(join(repo, 'api/README.md'), 'utf8');
const body = readme
  // The page has its own title, and the folder layout is for contributors to the plugin.
  .replace(/^# Local API\s*\n/, '')
  .replace(/\n## The folder[\s\S]*$/, '\n')
  .replace(/\]\(openapi\.yaml\)/g, '](reference/)')
  .replace(' Those packages live outside this repository and call what is described here.', '')
  // The site speaks of tools and programs in general, not of MCP servers or AI agents.
  .replace(
    'It is made for programs that work beside the author, such as an MCP server or a command line tool an AI agent drives.',
    'It is made for the tools and programs that work beside the author.',
  )
  .trim();
if (/\bMCP\b|\bAI agents?\b/i.test(body)) {
  console.warn('! The plugin README mentions MCP or AI agents in a new place: the site guides say tools and programs.');
}
for (const lang of ['en', 'zh']) {
  const path = join(out.docs, `${lang}.md`);
  const source = existsSync(path) ? /^source:\s*(\w+)/m.exec(readFileSync(path, 'utf8'))?.[1] : undefined;
  if (source !== sha(body)) {
    console.warn(`! The plugin's API README changed: update src/content/snowflake/api/${lang}.md to match, then set its \`source\` to`, sha(body));
  }
}

copyFileSync(join(repo, 'api/openapi.yaml'), join(out.data, 'openapi.yaml'));
copyFileSync(join(repo, 'api/openapi.yaml'), out.publicApi);

// The Chinese reference explains every group, operation and error in Chinese: say what a new contract adds.
const spec = YAML.parse(readFileSync(join(out.data, 'openapi.yaml'), 'utf8'));
const zhStrings = JSON.parse(readFileSync(join(out.data, 'openapi.zh.json'), 'utf8'));
const untranslated = [
  ...spec.tags.filter((tag) => !zhStrings.tags[tag.name]).map((tag) => `group ${tag.name}`),
  ...Object.values(spec.paths)
    .flatMap((item) => Object.values(item))
    .filter((op) => op?.operationId && !zhStrings.operations[op.operationId])
    .map((op) => `operation ${op.operationId}`),
  ...Object.keys(spec['x-snowflake-problems'] ?? {})
    .filter((code) => !zhStrings.problems[code])
    .map((code) => `error ${code}`),
];
if (untranslated.length) {
  console.warn(`! src/data/snowflake/openapi.zh.json has no Chinese for: ${untranslated.join(', ')}`);
}

// The Resources menu says how many operations there are, in both languages.
const operations = Object.values(spec.paths)
  .flatMap((item) => Object.values(item))
  .filter((op) => op?.operationId).length;
const menu = readFileSync(join(root, 'src/i18n/snowflake.ts'), 'utf8');
for (const [, count] of menu.matchAll(/referenceText: '\D*(\d+)/g)) {
  if (Number(count) !== operations) console.warn(`! src/i18n/snowflake.ts says ${count} operations (referenceText); the contract has ${operations}`);
}

/* Commands and settings ------------------------------------------------------ */

// The Commands and Settings pages are the site's own copies of the README's
// tables, in both languages: say when the tables change.
const pluginReadme = readFileSync(join(repo, 'README.md'), 'utf8');
const section = (heading) => {
  const start = pluginReadme.indexOf(`\n## ${heading}\n`);
  return start < 0 ? '' : pluginReadme.slice(start).split('\n## ')[1];
};
for (const [name, headings] of [
  ['commands', ['Commands', '命令']],
  ['settings', ['Settings', '设置']],
]) {
  const tables = sha(headings.map(section).join('\n'));
  const file = `src/i18n/snowflake-${name}.ts`;
  const source = /^export const source = '(\w+)'/m.exec(readFileSync(join(root, file), 'utf8'))?.[1];
  if (source !== tables) {
    console.warn(`! The plugin README's ${name} tables changed: update ${file} to match, then set its \`source\` to`, tables);
  }
}

// A command is found in the palette by its name, so every name on the site must be the plugin's own.
const { commandNames } = await import('../src/i18n/snowflake-commands.ts');
for (const [lang, file] of [
  ['en', 'en.ts'],
  ['zh', 'zh-CN.ts'],
]) {
  const own = new Set(
    [...readFileSync(join(repo, 'src/i18n', file), 'utf8').matchAll(/^\t'commands\.[^']+':\s*'((?:\\.|[^'])*)'/gm)].map((m) =>
      m[1].replace(/\\'/g, '’'),
    ),
  );
  const stale = Object.entries(commandNames[lang])
    .filter(([, [name]]) => !own.has(name))
    .map(([id]) => id);
  if (stale.length) console.warn(`! Commands whose ${lang} names the plugin no longer uses: ${stale.join(', ')}`);
}

const manifest = JSON.parse(readFileSync(join(repo, 'manifest.json'), 'utf8'));
write(join(out.data, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

/* The sponsor QR code, as the README shows it ------------------------------------ */

const sponsorDir = join(root, 'src/assets/snowflake/sponsor');
mkdirSync(sponsorDir, { recursive: true });
copyFileSync(join(repo, 'assets/sponsor/wechat-qr.png'), join(sponsorDir, 'wechat.png'));

console.log(`Synced v${manifest.version}: the API guide, its contract and the manifest.`);
