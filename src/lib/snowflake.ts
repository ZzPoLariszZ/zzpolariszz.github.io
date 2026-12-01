/** Content helpers for the Snowflake Method product site. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { langs, url, type Lang } from '../i18n/snowflake';

export type Feature = CollectionEntry<'snowflakeFeatures'> & { slug: string; href: string };

/** Feature pages in one language, in menu order. Every page must exist in every language. */
export async function getFeatures(lang: Lang): Promise<Feature[]> {
  const all = await getCollection('snowflakeFeatures');
  const bySlug = (l: Lang) => new Set(all.filter((f) => f.id.startsWith(`${l}/`)).map((f) => f.id.slice(l.length + 1)));
  const [first, ...rest] = langs.map(bySlug);
  for (const [i, set] of rest.entries()) {
    const missing = [...first].filter((slug) => !set.has(slug));
    const extra = [...set].filter((slug) => !first.has(slug));
    if (missing.length || extra.length) {
      throw new Error(`Feature pages differ between en and ${langs[i + 1]}: ${[...missing, ...extra].join(', ')}`);
    }
  }
  return all
    .filter((f) => f.id.startsWith(`${lang}/`))
    .map((f) => {
      const slug = f.id.slice(lang.length + 1);
      return { ...f, slug, href: url(lang, `features/${slug}/`) };
    })
    .sort((a, b) => a.data.order - b.data.order);
}
