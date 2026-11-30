/**
 * Hand-inked illustration toolkit (build time only — no client JS).
 *
 * Illustrations are authored as centrelines (lists of points) and turned into
 * filled, variable-width outlines with perfect-freehand, which gives lines the
 * tapered, slightly uneven look of a brush pen. Flat colour areas use `shape`,
 * `blob` and `polygon`. Everything is deterministic (seeded), so builds are stable.
 *
 * Canvas convention: square viewBox 0 0 1000 1000, y grows downwards,
 * angles in degrees with 0° = +x and 90° = +y (down).
 */
import { getStroke } from 'perfect-freehand';

export type Vec = [number, number];
export type Tone = 'ink' | 'accent' | 'paper' | 'soft';
export interface Layer {
  d: string;
  tone: Tone;
  /** Named group (e.g. "hat"), so CSS can move parts of a drawing on their own. */
  part?: string;
  /** Not counted when cropping to the drawing (shown only in motion, e.g. smoke). */
  floating?: boolean;
}
export interface Art {
  layers: Layer[];
  /** Optional viewBox override (defaults to 0 0 1000 1000). */
  viewBox?: string;
}

// One decimal: whole units make dense ink outlines visibly jagged.
const fmt = (n: number) => String(Math.round(n * 10) / 10);
const rad = (deg: number) => (deg * Math.PI) / 180;
const dist = (a: Vec, b: Vec) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const lerp = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Small deterministic PRNG (mulberry32). */
export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Geometry → centreline points                                         */
/* ------------------------------------------------------------------ */

export function polar(c: Vec, r: number, deg: number): Vec {
  return [c[0] + Math.cos(rad(deg)) * r, c[1] + Math.sin(rad(deg)) * r];
}

export function transform(points: Vec[], offset: Vec = [0, 0], rot = 0, scale = 1): Vec[] {
  const cr = Math.cos(rad(rot));
  const sr = Math.sin(rad(rot));
  return points.map(([x, y]) => [offset[0] + (x * cr - y * sr) * scale, offset[1] + (x * sr + y * cr) * scale]);
}

/** A point in a rotated local frame centred at `c`. */
export function frame(c: Vec, rot = 0) {
  return (x: number, y: number): Vec => transform([[x, y]], c, rot)[0];
}

/** Straight segment sampled every `step` units (both ends included). */
export function line(a: Vec, b: Vec, step = 7): Vec[] {
  const n = Math.max(2, Math.ceil(dist(a, b) / step) + 1);
  return Array.from({ length: n }, (_, i) => lerp(a, b, i / (n - 1)));
}

/** Polyline with sharp corners. */
export function polyline(points: Vec[], step = 7): Vec[] {
  const out: Vec[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const seg = line(points[i], points[i + 1], step);
    out.push(...(i === 0 ? seg : seg.slice(1)));
  }
  return out;
}

/** Cubic Bézier curve. */
export function cubic(p0: Vec, p1: Vec, p2: Vec, p3: Vec, step = 6): Vec[] {
  const approx = dist(p0, p1) + dist(p1, p2) + dist(p2, p3);
  const n = Math.max(4, Math.ceil(approx / step));
  const out: Vec[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push([
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return out;
}

/** Elliptical arc around `c` from `a0` to `a1` degrees, optionally rotated. */
export function arc(c: Vec, r: number | Vec, a0: number, a1: number, rot = 0, step = 6): Vec[] {
  const [rx, ry] = typeof r === 'number' ? [r, r] : r;
  const n = Math.max(6, Math.ceil((rad(Math.abs(a1 - a0)) * Math.max(rx, ry)) / step));
  const pts: Vec[] = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n);
    pts.push([Math.cos(a) * rx, Math.sin(a) * ry]);
  }
  return transform(pts, c, rot);
}

/** Smooth curve through the given points (uniform Catmull–Rom), densely sampled. */
export function curve(points: Vec[], { closed = false, step = 6 } = {}): Vec[] {
  const n = points.length;
  if (n < 3 && !closed) return n === 2 ? line(points[0], points[1], step) : points.slice();
  const out: Vec[] = [];
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) {
    const p0 = points[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
    const c1: Vec = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Vec = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    const seg = cubic(p1, c1, c2, p2, step);
    out.push(...(i === 0 ? seg : seg.slice(1)));
  }
  return out;
}

/** Rounded rectangle centreline (closed), rotated about its centre. */
export function roundRect(c: Vec, w: number, h: number, r: number, rot = 0, step = 6): Vec[] {
  const hw = w / 2;
  const hh = h / 2;
  const local: Vec[] = [
    ...line([-hw + r, -hh], [hw - r, -hh], step),
    ...arc([hw - r, -hh + r], r, -90, 0, 0, step).slice(1),
    ...line([hw, -hh + r], [hw, hh - r], step).slice(1),
    ...arc([hw - r, hh - r], r, 0, 90, 0, step).slice(1),
    ...line([hw - r, hh], [-hw + r, hh], step).slice(1),
    ...arc([-hw + r, hh - r], r, 90, 180, 0, step).slice(1),
    ...line([-hw, hh - r], [-hw, -hh + r], step).slice(1),
    ...arc([-hw + r, -hh + r], r, 180, 270, 0, step).slice(1),
  ];
  return transform(local, c, rot);
}

/** A bar with round ends (chain links, pills). Axis along local x. */
export function stadium(c: Vec, halfLength: number, r: number, rot = 0, step = 6): Vec[] {
  const local: Vec[] = [
    ...line([-halfLength, -r], [halfLength, -r], step),
    ...arc([halfLength, 0], r, -90, 90, 0, step).slice(1),
    ...line([halfLength, r], [-halfLength, r], step).slice(1),
    ...arc([-halfLength, 0], r, 90, 270, 0, step).slice(1),
  ];
  return transform(local, c, rot);
}

/** Close a loop the way a pen does: run a little past the starting point. */
export function overlap(points: Vec[], extra = 0.07): Vec[] {
  const k = Math.max(1, Math.round(points.length * extra));
  return [...points, ...points.slice(1, k + 1)];
}

/** Keep a portion of a centreline (0–1 by index), e.g. to leave a gap. */
export function portion(points: Vec[], from: number, to: number): Vec[] {
  const n = points.length - 1;
  return points.slice(Math.round(from * n), Math.round(to * n) + 1);
}

/** Cut a centreline into dashes of `dash` units separated by `gap` units. */
export function dashes(points: Vec[], dash = 30, gap = 22): Vec[][] {
  const out: Vec[][] = [];
  let current: Vec[] = [];
  let travelled = 0;
  let drawing = true;
  for (let i = 0; i < points.length; i++) {
    if (i > 0) travelled += dist(points[i - 1], points[i]);
    const limit = drawing ? dash : gap;
    if (drawing) current.push(points[i]);
    if (travelled >= limit) {
      if (drawing && current.length > 1) out.push(current);
      current = drawing ? [] : [points[i]];
      drawing = !drawing;
      travelled = 0;
    }
  }
  if (drawing && current.length > 1) out.push(current);
  return out;
}

/** Low-frequency wobble perpendicular to the path: the hand is never perfectly steady. */
export function wobble(points: Vec[], amount: number, seed: number): Vec[] {
  if (!amount || points.length < 3) return points;
  const r = rng(seed);
  const ph1 = r() * Math.PI * 2;
  const ph2 = r() * Math.PI * 2;
  const f1 = 0.006 + r() * 0.006;
  const f2 = 0.018 + r() * 0.01;
  let s = 0;
  return points.map((p, i) => {
    if (i > 0) s += dist(points[i - 1], p);
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const len = dist(a, b) || 1;
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const k = (Math.sin(s * f1 + ph1) * 0.7 + Math.sin(s * f2 + ph2) * 0.3) * amount;
    return [p[0] + nx * k, p[1] + ny * k];
  });
}

/* ------------------------------------------------------------------ */
/* Centreline → SVG path data                                           */
/* ------------------------------------------------------------------ */

export interface InkOptions {
  /** Base stroke diameter in viewBox units. */
  size?: number;
  /** How strongly pressure changes the width (0–1). */
  thinning?: number;
  /** Taper length at start/end, in viewBox units. */
  taper?: number | [number, number];
  /** Perpendicular wobble amplitude. */
  wobble?: number;
  /** Average pen pressure (0–1). */
  pressure?: number;
  seed?: number;
}

/** A variable-width ink stroke along `points`, as SVG path data. */
export function ink(points: Vec[], o: InkOptions = {}): string {
  if (points.length < 2) return '';
  const seed = o.seed ?? 1;
  const pts = wobble(points, o.wobble ?? 2.2, seed);
  const r = rng(seed + 17);
  const base = o.pressure ?? 0.55;
  const phase = r() * Math.PI * 2;
  const n = pts.length;
  const input = pts.map(([x, y], i) => {
    const t = n > 1 ? i / (n - 1) : 0.5;
    const swell = Math.sqrt(Math.sin(Math.PI * t));
    const drift = Math.sin(t * 5.3 + phase) * 0.07;
    return [x, y, Math.min(1, Math.max(0.12, base * (0.72 + 0.38 * swell) + drift))];
  });
  const [ts, te] = Array.isArray(o.taper) ? o.taper : [o.taper ?? 22, (o.taper ?? 22) * 1.5];
  const outline = getStroke(input, {
    size: o.size ?? 14,
    thinning: o.thinning ?? 0.55,
    smoothing: 0.55,
    streamline: 0.2,
    simulatePressure: false,
    start: { taper: ts, cap: true },
    end: { taper: te, cap: true },
    last: true,
  });
  return outlineToPath(outline);
}

function outlineToPath(points: number[][]): string {
  const len = points.length;
  if (len < 4) return '';
  let a = points[0];
  let b = points[1];
  const c = points[2];
  let d = `M${fmt(a[0])},${fmt(a[1])} Q${fmt(b[0])},${fmt(b[1])} ${fmt((b[0] + c[0]) / 2)},${fmt((b[1] + c[1]) / 2)} T`;
  for (let i = 2; i < len - 1; i++) {
    a = points[i];
    b = points[i + 1];
    d += `${fmt((a[0] + b[0]) / 2)},${fmt((a[1] + b[1]) / 2)} `;
  }
  return `${d.trim()}Z`;
}

/** Smooth closed fill through the points (flat colour areas). */
export function shape(points: Vec[]): string {
  const n = points.length;
  let d = `M${fmt(points[0][0])},${fmt(points[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    d +=
      ` C${fmt(p1[0] + (p2[0] - p0[0]) / 6)},${fmt(p1[1] + (p2[1] - p0[1]) / 6)}` +
      ` ${fmt(p2[0] - (p3[0] - p1[0]) / 6)},${fmt(p2[1] - (p3[1] - p1[1]) / 6)} ${fmt(p2[0])},${fmt(p2[1])}`;
  }
  return `${d}Z`;
}

/** Straight-edged closed polygon. */
export function polygon(points: Vec[]): string {
  return `M${points.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' L')}Z`;
}

/** An organic ellipse fill — the edge wavers a little, like a cut-paper shape. */
export function blob(
  c: Vec,
  r: number | Vec,
  { rot = 0, jitter = 0.04, count = 12, seed = 3 }: { rot?: number; jitter?: number; count?: number; seed?: number } = {},
): string {
  const [rx, ry] = typeof r === 'number' ? [r, r] : r;
  const rnd = rng(seed);
  const pts: Vec[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const k = 1 + (rnd() * 2 - 1) * jitter;
    pts.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]);
  }
  return shape(transform(pts, c, rot));
}

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * The extent of a drawing in viewBox units, read from its path data. Every
 * command is absolute and every coordinate an "x,y" pair, so the pairs bound the
 * outline (curve control points sit on it or right next to it).
 */
export function bounds(layers: Layer[]): Bounds {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const { d } of layers) {
    for (const [, xs, ys] of d.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)) {
      const x = Number(xs);
      const y = Number(ys);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  }
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
}

/* ------------------------------------------------------------------ */
/* Authoring helper                                                     */
/* ------------------------------------------------------------------ */

/** Collects layers in paint order (later layers sit on top). */
export class Sketch {
  private layers: Layer[] = [];
  private seed: number;
  private group: Pick<Layer, 'part' | 'floating'> = {};

  constructor(seed = 1) {
    this.seed = seed;
  }

  private nextSeed() {
    this.seed = (this.seed * 1103515245 + 12345) % 2147483647;
    return this.seed;
  }

  private add(layer: Layer) {
    this.layers.push({ ...layer, ...this.group });
    return this;
  }

  /** Put the following layers in a named part (no name: back to the drawing itself). */
  part(name?: string, { floating = false } = {}) {
    this.group = name ? { part: name, ...(floating ? { floating } : {}) } : {};
    return this;
  }

  /** Ink line. */
  stroke(points: Vec[], o: InkOptions = {}) {
    return this.add({ tone: 'ink', d: ink(points, { seed: this.nextSeed(), ...o }) });
  }

  /** Line drawn in the accent colour. */
  accent(points: Vec[], o: InkOptions = {}) {
    return this.add({ tone: 'accent', d: ink(points, { seed: this.nextSeed(), ...o }) });
  }

  /** Flat fill from path data. */
  fill(d: string, tone: Tone = 'accent') {
    return this.add({ tone, d });
  }

  /** A small solid dot (eyes, pins, note heads). */
  dot(c: Vec, r: number, tone: Tone = 'ink') {
    return this.fill(blob(c, r, { jitter: 0.07, count: 8, seed: this.nextSeed() }), tone);
  }

  done(viewBox?: string): Art {
    return viewBox ? { layers: this.layers, viewBox } : { layers: this.layers };
  }
}
