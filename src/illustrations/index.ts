/**
 * Illustration registry. Each module exports a function that draws one
 * illustration with the ink toolkit (src/lib/ink.ts). Results are memoised,
 * so every page reuses the same path data.
 *
 * To add one: create `src/illustrations/<name>.ts`, then register it below.
 */
import { Sketch, bounds, curve, type Art, type Vec } from '../lib/ink';
import agents from './agents';
import books from './books';
import bug from './bug';
import bulb from './bulb';
import camera from './camera';
import catalogue from './catalogue';
import chart from './chart';
import compass from './compass';
import corkboard from './corkboard';
import cup from './cup';
import detective from './detective';
import forensics from './forensics';
import goggles from './goggles';
import harmonica from './harmonica';
import kanban from './kanban';
import kochSteps from './koch-steps';
import laundry from './laundry';
import map from './map';
import openBook from './open-book';
import palette from './palette';
import pan from './pan';
import papers from './papers';
import pen from './pen';
import pencilCup from './pencil-cup';
import plane from './plane';
import player from './player';
import plug from './plug';
import privacy from './privacy';
import sentenceFlake from './sentence-flake';
import sieve from './sieve';
import snowflake from './snowflake';
import snowflakeMark from './snowflake-mark';
import speech from './speech';
import staircase from './staircase';
import switches from './switches';
import tags from './tags';
import typewriter from './typewriter';
import vault from './vault';
import wastebasket from './wastebasket';

/** A loose brush underline (600 × 40) for emphasising a phrase. */
function underline(): Art {
  const pts: Vec[] = [];
  for (let i = 0; i <= 12; i++) pts.push([12 + i * 48, 24 + Math.sin(i * 0.55) * 5 - i * 0.6]);
  return new Sketch(5).accent(curve(pts), { size: 13, taper: [30, 90], thinning: 0.6, wobble: 1.5 }).done('0 0 600 40');
}

const registry = {
  agents,
  books,
  bug,
  bulb,
  camera,
  catalogue,
  chart,
  compass,
  corkboard,
  cup,
  detective,
  forensics,
  goggles,
  harmonica,
  kanban,
  'koch-steps': kochSteps,
  laundry,
  map,
  'open-book': openBook,
  palette,
  pan,
  papers,
  pen,
  'pencil-cup': pencilCup,
  plane,
  player,
  plug,
  privacy,
  'sentence-flake': sentenceFlake,
  sieve,
  snowflake,
  'snowflake-mark': snowflakeMark,
  speech,
  staircase,
  switches,
  tags,
  typewriter,
  underline,
  vault,
  wastebasket,
} satisfies Record<string, () => Art>;

export type IllustrationName = keyof typeof registry;

export interface PreparedArt extends Art {
  /** A square viewBox fitted to the drawing itself (see `fitViewBox`). */
  fit: string;
}

/**
 * Drawings are composed freely on the 1000-unit canvas, so their size and
 * position vary. Tiles use this square crop centred on the drawing instead:
 * its longer side spans the crop, so every illustration fills its tile the same
 * way. Near-square drawings get slightly more air than long, flat ones, so they
 * don't look heavier side by side.
 */
function fitViewBox(art: Art): string {
  const b = bounds(art.layers.filter((layer) => !layer.floating));
  const side = Math.max(b.width, b.height, Math.sqrt(b.width * b.height) / 0.9);
  const x = b.x + b.width / 2 - side / 2;
  const y = b.y + b.height / 2 - side / 2;
  return [x, y, side, side].map((n) => Math.round(n * 10) / 10).join(' ');
}

const cache = new Map<string, PreparedArt>();

export function hasIllustration(name: string): name is IllustrationName {
  return Object.hasOwn(registry, name);
}

export function getArt(name: string): PreparedArt {
  if (!hasIllustration(name)) {
    throw new Error(`Unknown illustration "${name}". Known: ${Object.keys(registry).join(', ')}`);
  }
  let art = cache.get(name);
  if (!art) {
    const drawn = registry[name]();
    art = { ...drawn, fit: fitViewBox(drawn) };
    cache.set(name, art);
  }
  return art;
}
