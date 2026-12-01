import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { site } from '../data/site';
import { getArt } from '../illustrations';
import { getContent } from '../lib/content';

/**
 * The default social-card image (1200 × 630), rendered at build time from the
 * same illustration data as the site. Text uses Georgia/DejaVu Serif, whichever
 * the build machine has.
 */
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const { topics } = await getContent();
  const mark = getArt('detective');
  const art = getArt('forensics');
  const fills: Record<string, string> = { accent: '#d97757', paper: '#fbfaf6', soft: '#14141324', ink: '#141413' };
  const paths = (layers: { d: string; tone: string; floating?: boolean }[]) =>
    layers
      .filter((l) => !l.floating)
      .map((l) => `<path d="${l.d}" fill="${fills[l.tone]}"/>`)
      .join('');
  const [mx, my, markSide] = mark.fit.split(' ').map(Number);

  const topicLine = topics.map((t) => t.data.title).join('  ·  ');
  // Place the tile art like ArtTile does: its fitted crop at 86% of the 400px tile.
  const [fx, fy, side] = art.fit.split(' ').map(Number);
  const artBox = 400 * 0.86;
  const artX = 740 + (400 - artBox) / 2;
  const artY = 85 + (400 - artBox) / 2;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf9f5"/>
  <g transform="translate(80 84) scale(${64 / markSide}) translate(${-mx} ${-my})">${paths(mark.layers)}</g>
  <text x="80" y="250" font-family="Georgia, 'DejaVu Serif', serif" font-size="84" fill="#141413">${escape(site.name)}</text>
  <text x="82" y="310" font-family="'Helvetica Neue', Arial, 'DejaVu Sans', sans-serif" font-size="28" fill="#5e5d59">${escape(`${site.role} · ${site.affiliation.university}`)}</text>
  <line x1="82" y1="372" x2="630" y2="372" stroke="#e8e6dc" stroke-width="2"/>
  <text font-family="Georgia, 'DejaVu Serif', serif" font-style="italic" font-size="28" fill="#30302e">${site.vision
    .split(/(?<=[,.])\s+/)
    .map((line, i) => `<tspan x="82" y="${424 + i * 40}">${escape(line)}</tspan>`)
    .join('')}</text>
  <text x="82" y="540" font-family="'Helvetica Neue', Arial, 'DejaVu Sans', sans-serif" font-size="20" fill="#5e5d59">${escape(topicLine)}</text>
  <rect x="740" y="85" width="400" height="400" rx="40" fill="#ebc9b7"/>
  <g transform="translate(${artX} ${artY}) scale(${artBox / side}) translate(${-fx} ${-fy})">${paths(art.layers)}</g>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
