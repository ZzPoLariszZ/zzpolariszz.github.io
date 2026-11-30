# zzpolariszz.github.io

Personal academic website of Endong Liu. It is built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

The design is Claude-inspired: warm ivory paper, restrained terracotta, an editorial serif (Newsreader) paired with a clean sans (Instrument Sans), and original hand-inked illustrations. It ships no framework runtime. The only client JavaScript is a few small, optional scripts (theme, reveal, filters, copy).

## Run it locally

```bash
nvm use            # Node 24 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
```

| Command | What it does |
|---|---|
| `npm run build` | `astro check` (types + content schemas) then the static build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check:links` | After a build: internal links, old-site URLs and PDFs all resolve |
| `npm run check:contrast` | WCAG contrast for every colour token, light and dark |

## Where content lives

Each item lives in exactly one file. Topic pages, filters and "related" lists are all derived from references between these files.

| What | File(s) |
|---|---|
| Profile, education, links, nav, Misc page (products, interests) | `src/data/site.ts` |
| Research topics (overview text = Markdown body) | `src/content/topics/*.md` |
| Publications (metadata, abstract, findings, BibTeX) | `src/content/publications/*.md` |
| Projects (description = Markdown body) | `src/content/projects/*.md` |
| News | `src/data/news.yaml` |
| Service (including open-source contributions) | `src/data/service.yaml` |
| People (homepage links for co-authors) | `src/data/people.yaml` |
| Portrait | `src/assets/portrait.jpg` (4:5) |
| PDFs (CV, papers) | `public/assets/` (served at `/assets/…`) |

Schemas are in `src/content.config.ts`. The build fails with a clear message if something is wrong:

- a field is missing
- a publication points to a topic that doesn't exist
- a YAML file doesn't parse

### Add a publication

Create `src/content/publications/<slug>.md`. The file name becomes the URL `/publications/<slug>/`. Copy an existing file as a template.

- `topics` must use topic file names, e.g. `[blockchain-forensics]`. The paper then appears on those topic pages automatically.
- `status`: `published | accepted | under-review | preprint | in-preparation`.
- `facts`, `findings`, `tldr` and `bibtex` are optional. Anything missing is simply not shown.
- Markdown in the body (with `##` headings) becomes extra sections on the detail page and in its table of contents.

### Add news or service

Add an entry with a unique `id` to `src/data/news.yaml` or `src/data/service.yaml`.

- News `text` accepts inline Markdown.
- `highlight: true` adds the accent badge.
- `publication: <slug>` or `project: <slug>` links the item to its page.

### Add a research topic

Create `src/content/topics/<slug>.md` with `order`, `tint` (`peach | heather | cactus | oat | sky`) and an `illustration` name.

## Illustrations

Illustrations are original line art, drawn in code. Each file in `src/illustrations/` describes centrelines (points, curves, arcs). `src/lib/ink.ts` turns them into tapered, variable-width "ink" shapes with [perfect-freehand](https://github.com/steveruizok/perfect-freehand) at build time, so the browser receives plain SVG paths.

To change one, edit its file. To add one:
1. Create `src/illustrations/<name>.ts`.
2. Register it in `src/illustrations/index.ts`.

Colours come from CSS variables, so every illustration follows the light/dark theme.

## Design tokens and motion

- All colours, type sizes, spacing, radii and motion timings are in `src/styles/tokens.css`.
- Motion follows one rule: CSS never hides content on its own.
  - `src/scripts/reveal.ts` hides only content below the fold, and only when JavaScript runs and reduced motion is off.
  - The skeleton pulse appears only behind images that are actually loading.
- Page transitions use the browser's native cross-document View Transitions. Browsers without support simply navigate normally.
- Paragraphs wrap the normal way. Where one ends on a short last line on a wide screen, its wording is adjusted instead (most prose has a fixed measure, so line breaks are the same on every large screen). Headings and short labels in `<dt>`/`<dd>` use `text-wrap: balance`.
- Illustrations on tiles are cropped to the drawing itself (`fitViewBox` in `src/illustrations/index.ts`), so every drawing fills its tile the same way.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

Before the first deploy, in the repository settings set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Otherwise GitHub would try to build the repository with Jekyll.

Old Jekyll URLs are kept working:
- PDFs stay at `/assets/…`.
- Pages that moved get redirect stubs, configured in `redirects` in `astro.config.mjs`.
- Retired blog posts fall through to the 404 page.
