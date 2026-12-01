import { Sketch, overlap, polar, polygon, polyline, type Art, type InkOptions, type Vec } from '../lib/ink';

/**
 * One side of a Koch curve: each segment becomes four, with a bump pushed
 * outwards from its middle third. Points run from `a` up to (not including) `b`.
 */
export function koch(a: Vec, b: Vec, depth: number): Vec[] {
  if (depth === 0) return [a];
  const dx = (b[0] - a[0]) / 3;
  const dy = (b[1] - a[1]) / 3;
  const p1: Vec = [a[0] + dx, a[1] + dy];
  const p3: Vec = [a[0] + 2 * dx, a[1] + 2 * dy];
  // Turn the middle third by -60° (y grows downwards), so bumps point outwards.
  const s = -Math.sqrt(3) / 2;
  const p2: Vec = [p1[0] + dx * 0.5 - dy * s, p1[1] + dx * s + dy * 0.5];
  return [...koch(a, p1, depth - 1), ...koch(p1, p2, depth - 1), ...koch(p2, p3, depth - 1), ...koch(p3, b, depth - 1)];
}

/**
 * Shave every corner of a closed outline a little (one round of Chaikin), so the
 * brush doesn't splay at the many sharp turns of the curve.
 */
export function shave(points: Vec[], r = 0.2): Vec[] {
  return points.flatMap((a, i) => {
    const b = points[(i + 1) % points.length];
    return [
      [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r],
      [a[0] + (b[0] - a[0]) * (1 - r), a[1] + (b[1] - a[1]) * (1 - r)],
    ] as Vec[];
  });
}

/** The closed outline of a Koch snowflake of the given depth, centred on `c`. */
export function kochFlake(c: Vec, R: number, depth: number): Vec[] {
  const [top, right, left] = [-90, 30, 150].map((deg) => polar(c, R, deg));
  return [...koch(top, right, depth), ...koch(right, left, depth), ...koch(left, top, depth)];
}

/**
 * Ink a Koch snowflake: a flat fill, then one closed brush outline. Corners are
 * shaved by about `cut` units whatever the depth, so a triangle keeps crisp
 * corners while the many small turns of a deep curve stay clean.
 */
export function inkFlake(s: Sketch, flake: Vec[], tone: 'paper' | 'accent', o: InkOptions & { cut?: number } = {}) {
  const { cut = 7, ...stroke } = o;
  const side = Math.hypot(flake[1][0] - flake[0][0], flake[1][1] - flake[0][1]);
  const outline = shave(flake, Math.min(0.2, cut / side));
  // Sparse samples on long sides: a dense centreline makes the brush edge fuzzy.
  const step = Math.max(4, Math.min(14, side / 5));
  s.fill(polygon(flake), tone);
  s.stroke(overlap(polyline([...outline, outline[0]], step), 0.03), {
    taper: [3, 6],
    thinning: 0.2,
    wobble: 0.6,
    ...stroke,
  });
}

/**
 * Logo mark — a Koch snowflake. Four parts at the same centre and size, one per
 * iteration: `k0` (the triangle), `k1`, `k2` and `k3`. Only `k3` shows by
 * default; the others are floating, so a header can step through them on hover
 * without changing the crop.
 */
export default function snowflakeMark(): Art {
  const s = new Sketch(347);
  const c: Vec = [500, 500];
  const R = 380;
  // Heavier lines for the coarse steps, lighter as the edge breaks up.
  const sizes = [28, 27, 25, 23];

  for (const depth of [0, 1, 2, 3]) {
    s.part(`k${depth}`, { floating: depth < 3 });
    inkFlake(s, kochFlake(c, R, depth), 'accent', { size: sizes[depth], seed: 11 + depth, cut: depth === 0 ? 14 : 8 });
  }
  s.part();

  return s.done();
}
