import type { APIRoute } from 'astro';
import { getArt } from '../../../illustrations';

/** The product's mark (the finished Koch snowflake) as a favicon, from the same ink data as its header. */
export const GET: APIRoute = () => {
  const art = getArt('snowflake-mark');
  const paths = art.layers
    .filter((layer) => !layer.floating)
    .map((layer) => `<path class="${layer.tone}" d="${layer.d}"/>`)
    .join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${art.fit}">` +
    `<style>.ink{fill:#141413}.accent{fill:#8a5cf5}.paper{fill:#fbfaf6}@media (prefers-color-scheme:dark){.ink{fill:#faf9f5}.accent{fill:#9a72f7}.paper{fill:#232220}}</style>` +
    `${paths}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
