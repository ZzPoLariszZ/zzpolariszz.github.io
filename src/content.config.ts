import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections — the single source of truth for academic content.
 * Relationships are expressed once (publications/projects point at topics);
 * every "related" list on the site is derived from these references.
 * Integrity (dangling references, empty collections) is checked in src/lib/content.ts.
 */

const tint = z.enum(['peach', 'heather', 'cactus', 'oat', 'sky']);

/** A section of a paper's HTML version, by its anchor (e.g. "S3", "S4.SS1", "A2", "abstract1"). */
const paperSection = z.string().regex(/^[A-Za-z][\w.]*$/);

/** One point of a section; `section` points at the part of the paper it comes from. */
const point = z.union([z.string(), z.object({ text: z.string(), section: paperSection.optional() })]);

/**
 * A section of the publication page: a one-line summary, its place in the paper,
 * and its points. `html` names another version of the paper when this section
 * draws on it (e.g. a limitations section that only the first version has).
 */
const paperBlock = z.object({
  summary: z.string().optional(),
  section: paperSection.optional(),
  html: z.url().optional(),
  points: z.array(point).min(1),
});

const topics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    /** One line for the home tile. */
    short: z.string(),
    /** Lead paragraph on the topic page. */
    dek: z.string(),
    order: z.number().int(),
    tint,
    illustration: z.string(),
    keywords: z.array(z.string()).default([]),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    /** Compact title for breadcrumbs and prev/next links. */
    shortTitle: z.string().optional(),
    /** A word or phrase in the title to set in the accent italic on the detail page. */
    titleAccent: z.string().optional(),
    /** Its own drawing (src/illustrations) and tile tint; without one, its first topic's is used. */
    illustration: z.string().optional(),
    tint: tint.optional(),
    authors: z.array(z.string()).min(1),
    venue: z.object({
      short: z.string(),
      full: z.string(),
      url: z.url().optional(),
      track: z.string().optional(),
      pages: z.string().optional(),
      location: z.string().optional(),
    }),
    year: z.number().int(),
    /** Used for ordering within a year. */
    date: z.coerce.date(),
    status: z.enum(['published', 'accepted', 'under-review', 'preprint', 'in-preparation']),
    type: z.enum(['conference', 'journal', 'workshop', 'preprint', 'thesis']),
    topics: z.array(reference('topics')).min(1),
    links: z
      .object({
        pdf: z.string().optional(),
        arxiv: z.url().optional(),
        doi: z.string().optional(),
        publisher: z.url().optional(),
        publisherLabel: z.string().optional(),
        code: z.url().optional(),
        data: z.url().optional(),
        slides: z.string().optional(),
        video: z.url().optional(),
      })
      .default({}),
    abstract: z.string(),
    tldr: z.string().optional(),
    /** Venue rankings: CCF (China Computer Federation) and ICORE (formerly CORE). */
    rankings: z
      .object({ ccf: z.enum(['A', 'B', 'C']).optional(), icore: z.enum(['A*', 'A', 'B', 'C']).optional() })
      .default({}),
    /** The paper's HTML version (pin the version, so anchors match what is summarised here). */
    paper: z.object({ html: z.url(), abstract: paperSection.default('abstract1') }).optional(),
    facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    methodology: paperBlock.optional(),
    findings: paperBlock.optional(),
    limitations: paperBlock.optional(),
    bibtex: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One sentence for lists (projects page, topic pages, related work). */
    summary: z.string(),
    /** Lead paragraph on the project's own page; defaults to the summary. */
    dek: z.string().optional(),
    kind: z.enum(['research-project', 'prototype', 'dataset', 'software']),
    /** `start` is a date (used for ordering); `end` is a year, as on the CV. */
    period: z.object({ start: z.coerce.date(), end: z.number().int().optional() }),
    role: z.string().optional(),
    pi: z.string().optional(),
    funding: z
      .object({
        funder: z.string(),
        programme: z.string(),
        url: z.url().optional(),
        phases: z
          .array(z.object({ name: z.string(), amount: z.string(), date: z.coerce.date() }))
          .default([]),
      })
      .optional(),
    highlights: z.array(z.string()).default([]),
    topics: z.array(reference('topics')).min(1),
    publications: z.array(reference('publications')).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    illustration: z.string(),
    tint,
  }),
});

const news = defineCollection({
  loader: file('src/data/news.yaml'),
  schema: z.object({
    date: z.coerce.date(),
    kind: z.enum(['paper', 'funding', 'service', 'talk', 'teaching', 'milestone', 'open-source']),
    text: z.string(),
    highlight: z.boolean().default(false),
    publication: reference('publications').optional(),
    project: reference('projects').optional(),
  }),
});

const service = defineCollection({
  loader: file('src/data/service.yaml'),
  schema: z.object({
    category: z.enum([
      'program-committee',
      'artifact-evaluation',
      'reviewing',
      'talks',
      'teaching',
      'research-roles',
      'open-source',
    ]),
    role: z.string(),
    venue: z.object({ short: z.string(), full: z.string(), url: z.url().optional() }),
    year: z.number().int(),
    detail: z.string().optional(),
    link: z.string().optional(),
    /** Small extra links shown after the venue, e.g. pull requests. */
    links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  }),
});

const people = defineCollection({
  loader: file('src/data/people.yaml'),
  schema: z.object({
    name: z.string(),
    url: z.url().optional(),
    aliases: z.array(z.string()).default([]),
    me: z.boolean().default(false),
  }),
});

/* ---------- Snowflake Method product site ---------- */

/** A screenshot or animation of the plugin, by its name in src/assets/snowflake (see src/lib/snowflake-media.ts). */
const mediaKey = z.string().regex(/^[a-z0-9_-]+$/);

/**
 * One feature page of the product site, per language: `en/<slug>.md` and
 * `zh/<slug>.md`. Text fields may use *emphasis*; block bodies are inline Markdown.
 */
const snowflakeFeatures = defineCollection({
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/content/snowflake/features' }),
  schema: z.object({
    title: z.string(),
    /** One line for menus and cards. */
    summary: z.string(),
    eyebrow: z.string(),
    /** The page heading; one *phrase* in it is emphasised. */
    headline: z.string(),
    dek: z.string(),
    illustration: z.string(),
    tint,
    order: z.number().int(),
    /** The screenshot shown on cards and at the top of the page. */
    cover: mediaKey.optional(),
    blocks: z
      .array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/),
          title: z.string(),
          body: z.string(),
          bullets: z.array(z.string()).default([]),
          media: mediaKey.optional(),
          /** A second screenshot beside the first. */
          media2: mediaKey.optional(),
        }),
      )
      .min(1),
  }),
});

/** The Local API guide, per language (en.md is synced from the plugin; zh.md is its translation). */
const snowflakeDocs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/snowflake/api' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Which version of the English guide this text matches. */
    source: z.string(),
  }),
});

export const collections = { topics, publications, projects, news, service, people, snowflakeFeatures, snowflakeDocs };
