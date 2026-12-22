#!/usr/bin/env node
/**
 * Screenshots for the Snowflake Method product site, cut from the promo
 * series' own takes (video-shotcraft/snowflake-promo): the real app, recorded
 * at 3× in a 1440 × 900 window on Obsidian 1.15 with the plugin 0.29–0.33, in a
 * Chinese and an English take that land every beat on the same film frame. So
 * one list of frames and boxes gives both languages. Boxes are the window's CSS
 * px; most follow the promo's own 小红书 crops (xhs/ep*-crop.py).
 *
 *   SNOWFLAKE_PROMO=../video-shotcraft/snowflake-promo npm run shots:snowflake
 *
 * Writes src/assets/snowflake/screenshots/{en,zh}/<name>.webp and the tour's
 * covers in src/assets/snowflake/posters. The promo's files are only read.
 * Output is committed: the deploy cannot see the promo.
 *
 * What the series was filmed too early to show was captured on the plugin 1.0.0
 * in the same look and has no take to cut it from (RELEASE): those files are
 * left as they are.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const promo = resolve(root, process.env.SNOWFLAKE_PROMO ?? '../video-shotcraft/snowflake-promo');
if (!existsSync(join(promo, 'capture'))) {
  console.error(`No promo project at ${promo}. Set SNOWFLAKE_PROMO.`);
  process.exit(1);
}

const series = (ep) => join(promo, 'capture/series/raw', `${ep}-{lang}`);
const recording = join(promo, 'capture/recording/raw/{lang}');

/** The dashboard without Obsidian's ribbon and tab bar. */
const DASHBOARD = [46, 44, 1440, 900];
const WINDOW = [0, 0, 1440, 900];

/**
 * name: [take, film frame (or the Chinese take's image, whose frame is used), box, width shown (css px), window].
 * Each is saved at twice the width it is shown at, or its own size if smaller.
 */
const SHOTS = {
  // The ten steps (Episodes 3, 4 and 12): the dashboard at each step, its rail marking where you are.
  step_01: [series('ep03'), 'main/00110', DASHBOARD, 960],
  step_02: [series('ep03'), 'main/00175', DASHBOARD, 960],
  step_03: [series('ep03'), 'main/00675', DASHBOARD, 960],
  step_04: [series('ep03'), 'main/00769', DASHBOARD, 960],
  step_05: [series('ep04'), 556, DASHBOARD, 960],
  step_06: [series('ep04'), 'main/00307', DASHBOARD, 960],
  step_07: [series('ep04'), 'main/00347', DASHBOARD, 960],
  step_08: [series('ep04'), 'main/00690', DASHBOARD, 960],
  step_09: [series('ep04'), 'main/00965', DASHBOARD, 960],
  step_10: [series('ep12'), 270, DASHBOARD, 960],
  freeform_mode: [series('ep04'), 'main/01072', [10, 70, 710, 450], 620],

  // Worldbuilding (Episodes 5 and 6).
  wb_world: [series('ep05'), 659, [52, 117, 1424, 770], 960],
  wb_kind: [series('ep05'), 1180, [52, 117, 1424, 650], 960],
  wb_tree: [series('ep05'), 1400, [384, 117, 1424, 760], 960],
  wb_note: [series('ep06'), 1656, [742, 40, 1440, 712], 700],
  wb_templates: [series('ep06'), 940, [354, 163, 1086, 622], 720],
  wb_gallery: [series('ep06'), 418, [354, 69, 1086, 505], 720],
  wb_report: [series('ep06'), 2120, [352.33, 325.67, 1087.67, 573], 720],

  // Story structure (Episodes 7–11).
  st_board: [series('ep07'), 1270, [52, 92, 1068, 720], 960],
  st_fullscreen: [series('ep07'), 3127, [44, 40, 1440, 900], 1080],
  st_timeline: [series('ep08'), 1887, [109, 140, 1375, 834], 960],
  st_beats: [series('ep09'), 1912, [64, 140, 1418, 800], 960],
  st_graph: [series('ep10'), 2189, [110, 140, 1374, 834], 960],
  st_freeform: [series('ep11'), 2200, [100, 140, 1424, 880], 960],

  // The manuscript (Episodes 2, 12, 13, 16 and 17).
  ms_writing: [series('ep12'), 640, [45, 113, 1310, 640], 1080],
  ms_before: [series('ep02'), 'main/00021', [402, 190, 1382, 418], 960],
  ms_after: [series('ep02'), 'main/00317', [402, 240, 1382, 560], 960],
  ms_stream: [series('ep12'), 417, [300, 255, 1310, 900], 960],
  ms_typewriter: [series('ep13'), 700, [232, 150, 1252, 640], 960],
  ms_replace: [series('ep12'), 2193, [325, 113, 1310, 800], 960],
  ms_marks: [series('ep13'), 1120, [140, 236, 710.33, 556], 600],
  ms_alias: [series('ep16'), 580, [680, 76, 1120, 300], 520],

  // Tasks, foreshadowing, revisions, sticky notes (Episodes 14 and 15).
  tk_board: [series('ep14'), 1372, [440, 218, 1366, 745], 960],
  tk_sticky: [series('ep14'), 1050, WINDOW, 1080],
  tk_foreshadowing: [series('ep15'), 1630, [334, 190, 1600, 812], 960],
  tk_revision: [series('ep15'), 540, [334, 190, 1600, 812], 960],

  // Statistics (Episodes 5, 13 and 16).
  sx_today: [series('ep13'), 1562, [384, 117, 1422, 600], 960],
  sx_year: [series('ep13'), 1975, [440, 557, 1366, 846], 960],
  sx_prose: [series('ep16'), 2240, [440, 262, 1370, 812], 960],
  sx_tracking: [series('ep16'), 2600, [440, 262, 1370, 683], 960],
  sx_history: [series('ep05'), 1560, [384, 117, 1424, 806], 960],

  // Screen recording (its own take: the vault's window and Settings as a popout).
  rec_count: [recording, 530, [180, 250, 1250, 850], 960],
  rec_playback: [recording, 1578, [44, 76, 1065, 765], 960],
  rec_scope: [recording, 1990, [280, 300, 920, 512], 640, 'settings'],
  rec_test: [recording, 3099, [280, 78, 920, 662], 640, 'settings'],

  // Import and series (Episode 17).
  im_import: [series('ep17'), 1886, [448, 130, 992, 770], 560],
  im_create: [series('ep17'), 1650, [448, 248, 992, 652], 560],
  im_update: [series('ep17'), 2340, [448, 130, 992, 440], 560],
};

/** Captured on the plugin 1.0.0: one-click formatting, and the export previews of an image and a PDF. */
const RELEASE = ['ms_format', 'ms_preview', 'ms_pdf'];

/** The tour's cover: the promo's own square cover (not its logo variant). */
const COVERS = { en: 'out/promo-1x1-en-cover.jpg', zh: 'out/promo-1x1-zh-cover.jpg' };
/** The 1200 × 630 social card is drawn from the logo variant, whose plain paper edges run on cleanly. */
const CARDS = { en: 'out/promo-1x1-logo-en-cover.jpg', zh: 'out/promo-1x1-logo-zh-cover.jpg' };

const takes = new Map();
function take(dir) {
  if (!takes.has(dir)) takes.set(dir, JSON.parse(readFileSync(join(dir, 'take.json'), 'utf8')));
  return takes.get(dir);
}

/** The image a take shows at a film frame; a Chinese image name stands for the frame it is shown at. */
function imageAt(base, lang, spec, win) {
  const dir = base.replace('{lang}', lang);
  const t = take(dir);
  let frame = spec;
  if (typeof spec === 'string') {
    const zh = take(base.replace('{lang}', 'zh'));
    const frames = zh.frames.filter((f) => f.img?.[win] === `${spec}.png`).map((f) => f.f);
    if (frames.length === 0) throw new Error(`The Chinese take shows no ${spec}`);
    frame = frames[Math.floor(frames.length / 2)];
  }
  const at = (f) => t.frames.find((x) => x.f === f)?.img?.[win];
  // A frame in mid-move holds several images: take the nearest still one.
  for (let d = 0; d < 40; d++) {
    for (const f of d === 0 ? [frame] : [frame - d, frame + d]) {
      if (typeof at(f) === 'string') return { file: join(dir, at(f)), frame: f, dsf: t.dsf ?? 3 };
    }
  }
  throw new Error(`No still image near frame ${frame} of ${dir}`);
}

const out = join(root, 'src/assets/snowflake/screenshots');
for (const lang of ['en', 'zh']) {
  const dir = join(out, lang);
  mkdirSync(dir, { recursive: true });
  for (const file of readdirSync(dir)) if (!RELEASE.includes(file.replace('.webp', ''))) rmSync(join(dir, file));
}

let made = 0;
for (const [name, [base, spec, box, width, win = 'main']] of Object.entries(SHOTS)) {
  for (const lang of ['en', 'zh']) {
    const { file, frame, dsf } = imageAt(base, lang, spec, win);
    const [x0, y0, x1, y1] = box.map((v) => Math.round(v * dsf));
    const crop = sharp(file).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 });
    // sharp converts from the capture's display profile to sRGB as it writes.
    await crop
      .resize({ width: Math.min(2 * width, x1 - x0), withoutEnlargement: true })
      .webp({ quality: 84, effort: 6 })
      .toFile(join(out, lang, `${name}.webp`));
    if (lang === 'en') console.log(`${name.padEnd(16)} f${frame}`);
    made++;
  }
}

const posters = join(root, 'src/assets/snowflake/posters');
rmSync(posters, { recursive: true, force: true });
mkdirSync(posters, { recursive: true });
for (const [lang, rel] of Object.entries(COVERS)) {
  await sharp(join(promo, rel)).jpeg({ quality: 86, mozjpeg: true }).toFile(join(posters, `${lang}.jpg`));
  // The card: the square logo cover, its outermost columns drawn out to the card's edges, so its paper runs on.
  const square = await sharp(join(promo, CARDS[lang])).resize({ height: 630 }).toBuffer();
  const side = (left) =>
    sharp(square).extract({ left, top: 0, width: 4, height: 630 }).resize({ width: 285, height: 630, fit: 'fill' }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#000' } })
    .composite([
      { input: await side(0), left: 0, top: 0 },
      { input: square, left: 285, top: 0 },
      { input: await side(626), left: 915, top: 0 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(posters, `card-${lang}.jpg`));
}

console.log(`Made ${made} screenshots (${made / 2} in each language) and the tour's covers.`);
console.log(readdirSync(join(out, 'en')).length === Object.keys(SHOTS).length + RELEASE.length ? 'All present.' : 'Some missing!');
