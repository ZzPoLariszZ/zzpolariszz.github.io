/**
 * Content queries. Every page reads academic content through these helpers,
 * so ordering, relationships and integrity checks live in one place.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { hasIllustration } from '../illustrations';

export type Topic = CollectionEntry<'topics'>;
export type Publication = CollectionEntry<'publications'>;
export type Project = CollectionEntry<'projects'>;
export type NewsItem = CollectionEntry<'news'>;
export type ServiceEntry = CollectionEntry<'service'>;
export type Person = CollectionEntry<'people'>;

export interface SiteContent {
  topics: Topic[];
  publications: Publication[];
  projects: Project[];
  news: NewsItem[];
  service: ServiceEntry[];
  people: Person[];
  topic: (id: string) => Topic;
  publication: (id: string) => Publication;
  project: (id: string) => Project;
}

let cached: Promise<SiteContent> | undefined;

/** All content, sorted and verified. Memoised for builds; reloaded in dev. */
export function getContent(): Promise<SiteContent> {
  if (import.meta.env.DEV) return load();
  cached ??= load();
  return cached;
}

const byId = <T extends { id: string }>(list: T[], kind: string) => {
  const map = new Map(list.map((entry) => [entry.id, entry]));
  return (id: string): T => {
    const entry = map.get(id);
    if (!entry) throw new Error(`Unknown ${kind} "${id}"`);
    return entry;
  };
};

async function load(): Promise<SiteContent> {
  const [topics, publications, projects, news, service, people] = await Promise.all([
    getCollection('topics'),
    getCollection('publications'),
    getCollection('projects'),
    getCollection('news'),
    getCollection('service'),
    getCollection('people'),
  ]);

  topics.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
  publications.sort(
    (a, b) => b.data.year - a.data.year || +b.data.date - +a.data.date || a.id.localeCompare(b.id),
  );
  projects.sort((a, b) => +b.data.period.start - +a.data.period.start || a.id.localeCompare(b.id));
  news.sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
  service.sort((a, b) => b.data.year - a.data.year || a.id.localeCompare(b.id));

  const content: SiteContent = {
    topics,
    publications,
    projects,
    news,
    service,
    people,
    topic: byId(topics, 'topic'),
    publication: byId(publications, 'publication'),
    project: byId(projects, 'project'),
  };
  verify(content);
  return content;
}

/**
 * Fail the build loudly on broken content. Astro's `reference()` does not check
 * that targets exist, and the `file()` loader yields an empty collection when a
 * YAML file fails to parse — both would otherwise publish silently.
 */
function verify(c: SiteContent) {
  const problems: string[] = [];
  const collections = {
    topics: c.topics,
    publications: c.publications,
    projects: c.projects,
    news: c.news,
    service: c.service,
    people: c.people,
  };
  for (const [name, list] of Object.entries(collections)) {
    if (list.length === 0) problems.push(`collection "${name}" is empty — check its source file for YAML errors`);
  }

  const topicIds = new Set(c.topics.map((t) => t.id));
  const publicationIds = new Set(c.publications.map((p) => p.id));
  const projectIds = new Set(c.projects.map((p) => p.id));

  for (const t of c.topics) {
    if (!hasIllustration(t.data.illustration)) problems.push(`topic "${t.id}" uses unknown illustration "${t.data.illustration}"`);
  }
  for (const p of c.publications) {
    if (p.data.illustration && !hasIllustration(p.data.illustration)) {
      problems.push(`publication "${p.id}" uses unknown illustration "${p.data.illustration}"`);
    }
    for (const t of p.data.topics) {
      if (!topicIds.has(t.id)) problems.push(`publication "${p.id}" references unknown topic "${t.id}"`);
    }
  }
  for (const p of c.projects) {
    if (!hasIllustration(p.data.illustration)) problems.push(`project "${p.id}" uses unknown illustration "${p.data.illustration}"`);
    for (const t of p.data.topics) {
      if (!topicIds.has(t.id)) problems.push(`project "${p.id}" references unknown topic "${t.id}"`);
    }
    for (const pub of p.data.publications) {
      if (!publicationIds.has(pub.id)) problems.push(`project "${p.id}" references unknown publication "${pub.id}"`);
    }
  }
  for (const n of c.news) {
    if (n.data.publication && !publicationIds.has(n.data.publication.id)) {
      problems.push(`news "${n.id}" references unknown publication "${n.data.publication.id}"`);
    }
    if (n.data.project && !projectIds.has(n.data.project.id)) {
      problems.push(`news "${n.id}" references unknown project "${n.data.project.id}"`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Content integrity check failed:\n  - ${problems.join('\n  - ')}`);
  }
}

/* ------------------------------------------------------------------ */
/* Relationships (all derived — nothing is stored twice)                */
/* ------------------------------------------------------------------ */

export const hasTopic = (entry: Publication | Project, topicId: string) =>
  entry.data.topics.some((t) => t.id === topicId);

/** Topics of a publication or project, in topic order. */
export async function topicsOf(entry: Publication | Project): Promise<Topic[]> {
  const { topics } = await getContent();
  const ids = new Set(entry.data.topics.map((t) => t.id));
  return topics.filter((t) => ids.has(t.id));
}

export async function relatedToTopic(topicId: string) {
  const { publications, projects } = await getContent();
  return {
    publications: publications.filter((p) => hasTopic(p, topicId)),
    projects: projects.filter((p) => hasTopic(p, topicId)),
  };
}

const sharesTopic = (a: Publication | Project, b: Publication | Project) =>
  a.data.topics.some((t) => hasTopic(b, t.id));

/** Other publications and projects that share at least one topic. */
export async function relatedToPublication(pub: Publication) {
  const { publications, projects } = await getContent();
  return {
    publications: publications.filter((p) => p.id !== pub.id && sharesTopic(p, pub)),
    projects: projects.filter(
      (p) => p.data.publications.some((ref) => ref.id === pub.id) || sharesTopic(p, pub),
    ),
  };
}

/** Publications for a project: explicit links first, then shared topics. */
export async function relatedToProject(project: Project) {
  const { publications, projects } = await getContent();
  const explicit = new Set(project.data.publications.map((p) => p.id));
  return {
    publications: [
      ...publications.filter((p) => explicit.has(p.id)),
      ...publications.filter((p) => !explicit.has(p.id) && sharesTopic(p, project)),
    ],
    projects: projects.filter((p) => p.id !== project.id && sharesTopic(p, project)),
  };
}

/** Name → person lookup (names and aliases, case-insensitive). */
export async function peopleIndex(): Promise<Map<string, Person>> {
  const { people } = await getContent();
  const index = new Map<string, Person>();
  for (const person of people) {
    for (const name of [person.data.name, ...person.data.aliases]) index.set(name.toLowerCase(), person);
  }
  return index;
}

/** "first" when the site owner (people.yaml `me: true`) is the first author, otherwise "co". */
export async function authorshipOf(publication: Publication): Promise<'first' | 'co'> {
  const index = await peopleIndex();
  return index.get(publication.data.authors[0]?.toLowerCase() ?? '')?.data.me ? 'first' : 'co';
}
