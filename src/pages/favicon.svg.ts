import type { APIRoute } from 'astro';
import { getArt } from '../illustrations';

/** The brand mark (deerstalker and pipe) as a favicon, from the same ink data as the header. */
export const GET: APIRoute = () => {
  const art = getArt('detective');
  const paths = art.layers
    .filter((layer) => !layer.floating)
    .map((layer) => `<path class="${layer.tone}" d="${layer.d}"/>`)
    .join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${art.fit}">` +
    `<style>.ink{fill:#141413}.accent{fill:#d97757}.soft{fill:#14141324}@media (prefers-color-scheme:dark){.ink{fill:#faf9f5}.soft{fill:#faf9f524}}</style>` +
    `${paths}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
