#!/usr/bin/env node
/**
 * WCAG contrast check for the colour tokens in src/styles/tokens.css,
 * in both themes. Text pairs must reach 4.5:1; illustration ink on its
 * tiles must reach 3:1 (non-text contrast).
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const block = css.slice(css.indexOf('@supports'));
const tokens = {};
for (const [, name, light, dark] of block.matchAll(/--([\w-]+):\s*light-dark\(\s*(#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\s*\)/gi)) {
  tokens[name] = { light, dark };
}

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

const text = ['ink', 'ink-2', 'ink-3', 'accent', 'accent-hover'];
const surfaces = ['paper', 'paper-raised', 'paper-sunken'];
const tiles = ['tile-peach', 'tile-heather', 'tile-cactus', 'tile-oat', 'tile-sky'];

let failures = 0;
const row = (label, value, min) => {
  const ok = value >= min;
  if (!ok) failures += 1;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${value.toFixed(2).padStart(5)}:1  ${label}`);
};

for (const theme of ['light', 'dark']) {
  console.log(`\n${theme} theme`);
  for (const fg of text) for (const bg of surfaces) row(`--${fg} on --${bg}`, ratio(tokens[fg][theme], tokens[bg][theme]), 4.5);
  for (const tile of tiles) row(`--ink on --${tile} (art)`, ratio(tokens.ink[theme], tokens[tile][theme]), 3);
}

console.log(failures ? `\n${failures} pair(s) below target.` : '\nAll pairs meet their targets.');
process.exit(failures ? 1 : 0);
