#!/usr/bin/env node
/**
 * Post-build checks over dist/:
 *  1. every internal href/src resolves to a built file,
 *  2. every URL from the old site's sitemap is a page, a redirect, or an
 *     intentionally retired blog post (served by the 404 page),
 *  3. the old PDFs still exist at their original paths.
 * Usage: npm run build && npm run check:links
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = join(root, 'dist');
if (!existsSync(dist)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

/** Resolve a site path (no query/hash) to a file in dist, or null. */
function resolvePath(pathname) {
  const clean = decodeURIComponent(pathname.split(/[?#]/)[0]);
  const candidates = [join(dist, clean), join(dist, clean, 'index.html'), join(dist, `${clean}.html`)];
  return candidates.find((p) => existsSync(p) && statSync(p).isFile()) ?? null;
}

const problems = [];
const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
let checked = 0;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const pagePath = '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  for (const match of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    for (const raw of match[1].split(',').map((s) => s.trim().split(/\s+/)[0])) {
      if (!raw || /^(https?:|mailto:|tel:|data:|#|javascript:)/.test(raw)) continue;
      const url = new URL(raw, `https://site.local${pagePath}`);
      checked += 1;
      if (!resolvePath(url.pathname)) problems.push(`${pagePath} → ${raw}`);
      if (url.hash && url.pathname === pagePath) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!html.includes(`id="${id}"`)) problems.push(`${pagePath} → missing anchor #${id}`);
      }
    }
  }
}

// Old URLs from the previous Jekyll site.
const legacy = readFileSync(join(root, 'scripts/legacy-urls.txt'), 'utf8').split('\n').filter(Boolean);
const retired = /^\/(COMP0\d{3}|Academic-Blockchain-Papers|Ethereum-Archive-Node|PostgreSQL-Remote-Access|Tor-Project|Tornado-Cash-Deposit-and-Withdrawal|hidden|test)\b/;
const legacyReport = { page: 0, redirect: 0, retired: 0, missing: [] };
for (const url of legacy) {
  const file = resolvePath(url);
  if (file) {
    const isRedirect = file.endsWith('.html') && readFileSync(file, 'utf8').includes('http-equiv="refresh"');
    legacyReport[isRedirect ? 'redirect' : 'page'] += 1;
  } else if (retired.test(url)) legacyReport.retired += 1;
  else legacyReport.missing.push(url);
}
for (const url of legacyReport.missing) problems.push(`old URL not handled: ${url}`);

console.log(`Checked ${checked} internal links across ${htmlFiles.length} HTML files.`);
console.log(
  `Old URLs: ${legacyReport.page} still pages/files, ${legacyReport.redirect} redirected, ${legacyReport.retired} retired (404), ${legacyReport.missing.length} unhandled.`,
);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log('All good.');
