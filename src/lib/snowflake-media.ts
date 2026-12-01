/**
 * Screenshots of the Snowflake Method plugin, by name, in the page's language,
 * and the one-minute tour's covers. All come from the promo series' takes of
 * the real app (`npm run shots:snowflake`, scripts/snowflake-shots.mjs) and are
 * optimised by astro:assets.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/snowflake';

const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/snowflake/screenshots/*/*.webp', {
  eager: true,
});
const posters = import.meta.glob<{ default: ImageMetadata }>('../assets/snowflake/posters/*.jpg', { eager: true });

export function screenshot(key: string, lang: Lang): ImageMetadata {
  const found = shots[`../assets/snowflake/screenshots/${lang}/${key}.webp`];
  if (!found) throw new Error(`No ${lang} screenshot "${key}". Run npm run shots:snowflake, or check the name.`);
  return found.default;
}

function posterFile(name: string): ImageMetadata {
  const found = posters[`../assets/snowflake/posters/${name}.jpg`];
  if (!found) throw new Error(`No poster "${name}". Run npm run shots:snowflake.`);
  return found.default;
}

/** The one-minute tour's cover, the promo's own square cover. */
export const poster = (lang: Lang) => posterFile(lang);

/** The same cover widened to a 1200 × 630 social card. */
export const card = (lang: Lang) => posterFile(`card-${lang}`);
