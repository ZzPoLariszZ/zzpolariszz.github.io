import { Sketch, arc, blob, line, overlap, polygon, type Art, type Vec } from '../lib/ink';

/**
 * Evasion Under Blockchain Sanctions — a kitchen sieve. Sanctions catch some
 * funds, yet coins still slip through the mesh.
 */
export default function sieve(): Art {
  const s = new Sketch(409);
  const c: Vec = [470, 330];
  const RX = 230;
  const RY = 62;
  const DEPTH = 232;

  // A point on the bowl's front wall: angle a (0–180°, left to right through the
  // front), depth d (0 = rim, 1 = bottom).
  const wall = (a: number, d: number): Vec => {
    const k = Math.sqrt(Math.max(0, 1 - d * d));
    const r = (a * Math.PI) / 180;
    return [c[0] + RX * k * Math.cos(r), c[1] + RY * k * Math.sin(r) + DEPTH * d];
  };
  const range = (from: number, to: number, steps: number) =>
    Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

  // The bowl: silhouette below, back of the rim above; the mesh reads as a soft tint.
  const silhouette = arc(c, [RX, DEPTH + 8], 0, 180);
  const backRim = arc(c, [RX, RY], 180, 360);
  s.fill(polygon([...silhouette, ...backRim]), 'soft');

  // Mesh on the front wall.
  for (const d of [0.32, 0.58, 0.8]) {
    s.stroke(range(8, 172, 28).map((a) => wall(a, d)), { size: 4, taper: 6, wobble: 0.6 });
  }
  for (const a of [38, 64, 90, 116, 142]) {
    s.stroke(range(0.06, 0.97, 24).map((d) => wall(a, d)), { size: 4, taper: 6, wobble: 0.6 });
  }

  // A small pile of coins caught in the bowl.
  for (const [x, y, rx, ry] of [
    [500, 318, 40, 13],
    [452, 336, 48, 16],
  ] as const) {
    s.fill(blob([x, y], [rx, ry], { jitter: 0.01, count: 14, seed: 4 }), 'paper');
    s.stroke(overlap(arc([x, y], [rx, ry], 0, 360)), { size: 7, taper: 3 });
  }

  // Rim, outline and handle.
  s.stroke(overlap(arc(c, [RX, RY], 0, 360)), { size: 15, taper: 4 });
  s.stroke(silhouette, { size: 12, taper: [4, 4] });
  s.stroke(line([c[0] + RX - 6, c[1] - 8], [c[0] + RX + 214, c[1] - 120]), { size: 24, taper: [2, 6], thinning: 0.2 });
  s.stroke(overlap(arc([c[0] + RX + 240, c[1] - 133], 24, 0, 360)), { size: 10, taper: 3 });
  s.stroke(line([c[0] - RX + 4, c[1] - 2], [c[0] - RX - 42, c[1] - 10]), { size: 14, taper: [2, 4] });

  // Coins slipping through, one in the accent colour.
  const bottom = c[1] + DEPTH + 8;
  const coins: [Vec, Vec, number, 'paper' | 'accent'][] = [
    [[420, bottom + 96], [40, 30], -16, 'paper'],
    [[560, bottom + 168], [38, 28], 18, 'accent'],
    [[452, bottom + 262], [34, 25], -6, 'paper'],
  ];
  for (const [p, r, rot, tone] of coins) {
    s.fill(blob(p, r, { rot, jitter: 0.01, count: 14, seed: 6 }), tone);
    s.stroke(overlap(arc(p, r, 0, 360, rot)), { size: 9, taper: 3 });
    s.stroke(overlap(arc(p, [r[0] * 0.6, r[1] * 0.6], 0, 360, rot)), { size: 5, taper: 3 });
    // A short trail above each coin.
    s.stroke(line([p[0] - 8, p[1] - r[1] - 52], [p[0] - 4, p[1] - r[1] - 18]), { size: 6, taper: [6, 2], wobble: 0.4 });
    s.stroke(line([p[0] + 14, p[1] - r[1] - 40], [p[0] + 16, p[1] - r[1] - 16]), { size: 5, taper: [6, 2], wobble: 0.4 });
  }

  return s.done();
}
