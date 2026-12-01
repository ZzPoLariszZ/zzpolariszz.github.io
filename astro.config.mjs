// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://zzpolariszz.github.io';

/**
 * Old Jekyll URLs that have a clear new home. Astro emits a small HTML page
 * (meta refresh + canonical + noindex) for each, since GitHub Pages cannot send
 * HTTP redirects. Retired blog posts are intentionally absent: they get the 404 page.
 */
const activityIds = [
  '991-WSC-TALK-26',
  '992-SEC-SUB-26',
  '993-WWW-PC-26',
  '994-CyberASAP-RA-Y9',
  '995-UoB-PGTA-25-Spring',
  '996-SEC-SUB-25',
  '997-PET-SUB-25',
  '998-WOOT-AEC-24',
  '999-UoB-PGTA-24-Spring',
];

const redirects = {
  '/activities': '/service/',
  ...Object.fromEntries(activityIds.map((id) => [`/activities/${id}`, '/service/'])),
  '/education': '/#about',
  '/research': '/#research',
  '/blog': '/',
  '/tags': '/',
  '/Web3-Ecosystem-Contributions': '/service/#open-source',
  '/publications/999-evasion-under-blockchain-sanctions': '/publications/evasion-under-blockchain-sanctions/',
  '/publications/998-talking-transactions': '/publications/talking-transactions/',
  '/projects/996-identify-money-laundering-on-the-blockchain':
    '/projects/identifying-money-laundering-on-the-blockchain/',
  '/projects/997-msc-thesis': '/#about',
  '/projects/998-msc-comp0057-survey': '/#about',
  '/projects/999-bsc-thesis': '/#about',
};

/** @param {string} pkg @param {string} file */
const fontsource = (pkg, file) => `@fontsource${pkg}/files/${file}`;

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  // v7 defaults to 'jsx', which strips whitespace between inline elements.
  compressHTML: true,
  prerenderConflictBehavior: 'error',
  image: { responsiveStyles: true },
  // Code blocks carry light and dark colours; pages pick one with the site's theme.
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
  integrations: [sitemap()],
  redirects,
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: [fontsource('-variable/newsreader', 'newsreader-latin-wght-normal.woff2')],
            weight: '200 800',
            style: 'normal',
          },
          {
            src: [fontsource('-variable/newsreader', 'newsreader-latin-wght-italic.woff2')],
            weight: '200 800',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Instrument Sans',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [fontsource('-variable/instrument-sans', 'instrument-sans-latin-wght-normal.woff2')],
            weight: '400 700',
            style: 'normal',
          },
          {
            src: [fontsource('-variable/instrument-sans', 'instrument-sans-latin-wght-italic.woff2')],
            weight: '400 700',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: [fontsource('/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff2')],
            weight: 400,
            style: 'normal',
          },
          {
            src: [fontsource('/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2')],
            weight: 500,
            style: 'normal',
          },
        ],
      },
    },
  ],
});
