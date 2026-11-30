import { marked } from 'marked';

/** All dates are calendar dates from YAML/frontmatter (UTC midnight). */
const dateLong = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const dateMonth = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (d: Date) => dateLong.format(d);
export const formatMonth = (d: Date) => dateMonth.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Inline Markdown (emphasis, links) from our own trusted content files. */
export function inline(markdown: string): string {
  return marked.parseInline(markdown, { async: false, gfm: true }) as string;
}

/** Split a block of text into paragraphs on blank lines. */
export function paragraphs(text: string): string[] {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);
}

export const publicationStatus = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  preprint: 'Preprint',
  'in-preparation': 'In preparation',
} as const;

export const projectKind = {
  'research-project': 'Research project',
  prototype: 'Research prototype',
  dataset: 'Dataset',
  software: 'Research software',
} as const;

export const newsKind = {
  paper: 'Paper',
  funding: 'Funding',
  service: 'Service',
  talk: 'Talk',
  teaching: 'Teaching',
  milestone: 'Milestone',
  'open-source': 'Open source',
} as const;

export const serviceCategories = [
  { id: 'program-committee', label: 'Programme committees' },
  { id: 'artifact-evaluation', label: 'Artifact evaluation' },
  { id: 'reviewing', label: 'External reviewing' },
  { id: 'talks', label: 'Talks' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'research-roles', label: 'Research roles' },
  { id: 'open-source', label: 'Open source' },
] as const;

/**
 * A readable name for an anchor in a paper's HTML version (arXiv/LaTeXML ids):
 * "S4.SS1" → "§4.1", "A2" → "Appendix B", "S4.T2" → "Table 2", "abstract1" → "Abstract".
 */
export function paperSectionLabel(id: string): string {
  if (/^abstract/i.test(id)) return 'Abstract';
  const table = id.match(/\.T(\d+)$/);
  if (table) return `Table ${table[1]}`;
  const figure = id.match(/\.F(\d+)$/);
  if (figure) return `Figure ${figure[1]}`;
  const appendix = id.match(/^A(\d+)((?:\.SS\d+)*)$/);
  if (appendix) {
    const letter = String.fromCharCode(64 + Number(appendix[1]));
    return `Appendix ${letter}${appendix[2].replace(/\.SS/g, '.')}`;
  }
  const section = id.match(/^S(\d+)((?:\.S+\d+)*)$/);
  if (section) return `§${section[1]}${section[2].replace(/\.S+/g, '.')}`;
  return id;
}

/** A point of a publication section, normalised: text plus an optional paper anchor. */
export function pointOf(point: string | { text: string; section?: string }): { text: string; section?: string } {
  return typeof point === 'string' ? { text: point } : point;
}

export const rankingLabel = {
  ccf: (rank: string) => `CCF-${rank}`,
  icore: (rank: string) => `ICORE ${rank}`,
} as const;

/**
 * The ranking scale shown in the filter, best first within each scheme, and each
 * rank's tier (1 = top). Tiers line up across schemes: CCF-A ~ ICORE A*.
 */
export const rankingScale = [
  { key: 'ccf', rank: 'A', tier: 1 },
  { key: 'ccf', rank: 'B', tier: 2 },
  { key: 'ccf', rank: 'C', tier: 3 },
  { key: 'icore', rank: 'A*', tier: 1 },
  { key: 'icore', rank: 'A', tier: 2 },
  { key: 'icore', rank: 'B', tier: 3 },
  { key: 'icore', rank: 'C', tier: 4 },
] as const;

export function rankingTier(key: 'ccf' | 'icore', rank: string): number {
  return rankingScale.find((r) => r.key === key && r.rank === rank)?.tier ?? 4;
}

/** Filter tokens for a publication's rankings, e.g. ["ccf-a", "icore-a*"]. */
export function rankingTokens(rankings: { ccf?: string; icore?: string }): string[] {
  return [
    rankings.ccf && `ccf-${rankings.ccf.toLowerCase()}`,
    rankings.icore && `icore-${rankings.icore.toLowerCase()}`,
  ].filter((token): token is string => Boolean(token));
}

/** "2025 – 2026" once a project has an end year, otherwise "Since Feb 2025". */
export function formatPeriod(period: { start: Date; end?: number }): string {
  return period.end ? `${period.start.getUTCFullYear()} – ${period.end}` : `Since ${formatMonth(period.start)}`;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

/** Split a title around an accent phrase: ["Evasion Under Blockchain ", "Sanctions", ""]. */
export function splitAccent(title: string, accent?: string): [string, string, string] {
  if (!accent) return [title, '', ''];
  const i = title.indexOf(accent);
  if (i < 0) return [title, '', ''];
  return [title.slice(0, i), accent, title.slice(i + accent.length)];
}

/** Words of a heading, for per-word entrance animation. */
export const words = (text: string) => text.split(/\s+/).filter(Boolean);

/** Absolute URL for a site path. */
export function absolute(path: string, site: URL | string | undefined): string {
  return new URL(path, site ?? 'https://zzpolariszz.github.io').toString();
}
