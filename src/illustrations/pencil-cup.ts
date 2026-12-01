import { Sketch, arc, blob, frame, line, overlap, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * A sharpened wooden pencil with an eraser: its tip at `tip`, its body running
 * off at `angle` degrees. Shared with other drawings.
 */
export function pencil(
  s: Sketch,
  tip: Vec,
  angle: number,
  o: { length?: number; width?: number; tone?: 'paper' | 'accent'; seed?: number } = {},
) {
  const { length = 420, width = 46, tone = 'paper', seed = 1 } = o;
  const a = (angle * Math.PI) / 180;
  const at = (k: number, w = 0): Vec => [
    tip[0] + Math.cos(a) * k - Math.sin(a) * w,
    tip[1] + Math.sin(a) * k + Math.cos(a) * w,
  ];
  const box = (k0: number, k1: number, w: number, r: number) => roundRect(at((k0 + k1) / 2), k1 - k0, w, r, angle);
  const hw = width / 2;
  const cone = width * 1.6;
  const cap = width * 0.8;
  const band = width * 0.62;
  const end = length - cap - band;

  // Eraser, ferrule, barrel and cone, each covering the end of the one before.
  const eraser = box(end + band - 8, length, width - 6, 14);
  s.fill(polygon(eraser), 'paper');
  s.stroke(overlap(eraser), { size: 10, taper: 2, seed });
  const ferrule = box(end - 2, end + band, width + 4, 4);
  s.fill(polygon(ferrule), 'paper');
  s.stroke(overlap(ferrule), { size: 10, taper: 2, seed: seed + 1 });
  s.stroke(line(at(end + band / 2, hw), at(end + band / 2, -hw)), { size: 6, taper: 2, wobble: 0.3 });

  const barrel = box(cone, end, width, 4);
  s.fill(polygon(barrel), tone);
  s.stroke(overlap(barrel), { size: 11, taper: 2, seed: seed + 2 });
  s.stroke(line(at(cone + 16, hw * 0.32), at(end - 14, hw * 0.32)), { size: 5, taper: 6, wobble: 0.6 });

  const wood = [tip, at(cone, hw), at(cone, -hw)];
  s.fill(polygon(wood), 'paper');
  s.stroke(polyline([...wood, tip, at(cone, hw)]), { size: 10, taper: 2, seed: seed + 3 });
  s.fill(polygon([tip, at(cone * 0.34, hw * 0.34), at(cone * 0.34, -hw * 0.34)]), 'ink');
}

/**
 * Features — a pencil cup on the desk, holding everything a writer reaches
 * for: a ruler, two pencils (one violet), a pen and a pair of scissors.
 */
export default function pencilCup(): Art {
  const s = new Sketch(811);
  const rim: Vec = [500, 600];
  const [RX, RY] = [160, 38];
  const floor = 846;
  const [BX, BY] = [142, 30];

  /** A point `k` units up a tool standing at `base`, leaning `lean` degrees right. */
  const up = (base: Vec, lean: number, k: number): Vec => {
    const a = (lean * Math.PI) / 180;
    return [base[0] + Math.sin(a) * k, base[1] - Math.cos(a) * k];
  };

  // The opening, then the back of the rim: both behind the tools.
  s.fill(blob(rim, [RX - 6, RY - 5], { jitter: 0.004, count: 20, seed: 2 }), 'soft');
  s.stroke(arc(rim, [RX, RY], 180, 360), { size: 11, taper: [4, 4], seed: 3 });

  // Ruler, leaning left: a long strip with a scale along one edge.
  {
    const lean = -17;
    const length = 560;
    const mid = up([436, 800], lean, length / 2);
    const R = frame(mid, lean - 90);
    const strip = roundRect(mid, length, 60, 7, lean - 90);
    s.fill(polygon(strip), 'paper');
    s.stroke(overlap(strip), { size: 11, seed: 5 });
    for (let i = 0; i < 12; i++) {
      const k = length / 2 - 26 - i * 22;
      s.stroke(line(R(k, 30), R(k, i % 4 === 0 ? 4 : 15)), { size: 5, taper: [0, 3], wobble: 0.3 });
    }
  }

  // A plain pencil.
  pencil(s, up([474, 800], -6, 500), 84, { length: 500, width: 46, seed: 11 });

  // Pen, cap up, its clip along the cap.
  {
    const lean = 10;
    const length = 520;
    const mid = up([536, 800], lean, length / 2);
    const P = frame(mid, lean - 90);
    const fromTop = (d: number) => length / 2 - d;
    const barrel = roundRect(mid, length, 42, 20, lean - 90);
    s.fill(polygon(barrel), 'paper');
    s.stroke(overlap(barrel), { size: 11, seed: 7 });
    s.stroke(line(P(fromTop(150), 21), P(fromTop(150), -21)), { size: 7, taper: 2 });
    const clip = roundRect(P(fromTop(80), -6), 116, 14, 7, lean - 90);
    s.fill(polygon(clip), 'paper');
    s.stroke(overlap(clip), { size: 7, taper: 2 });
    s.dot(P(fromTop(138), -6), 9);
  }

  // Scissors, handles up: blades down into the cup, two loops above.
  {
    const pivot: Vec = [664, 552];
    const F = frame(pivot, 30);
    const blades = [F(-11, -4), F(11, -4), F(15, 70), F(5, 250), F(-5, 250), F(-15, 70)];
    s.fill(polygon(blades), 'paper');
    s.stroke(overlap(polyline([...blades, blades[0]])), { size: 9, taper: 2 });
    s.stroke(line(F(0, 6), F(0, 240)), { size: 5, taper: 4 });
    const ring = (c: Vec, r: Vec, t: number, rot: number) => {
      s.fill(polygon(arc(c, r, 0, 360, rot)) + polygon(arc(c, [r[0] - t, r[1] - t], 360, 0, rot)), 'paper');
      s.stroke(overlap(arc(c, r, 0, 360, rot)), { size: 10, taper: 2 });
      s.stroke(overlap(arc(c, [r[0] - t, r[1] - t], 0, 360, rot)), { size: 8, taper: 2 });
    };
    for (const shank of [
      [F(-12, -2), F(2, -8), F(-34, -94), F(-54, -84)],
      [F(-2, -8), F(12, -2), F(54, -84), F(34, -94)],
    ]) {
      s.fill(polygon(shank), 'paper');
      s.stroke(overlap(polyline([...shank, shank[0]]), 0.04), { size: 9, taper: 2 });
    }
    ring(F(-42, -126), [34, 44], 16, 22);
    ring(F(42, -126), [34, 44], 16, 38);
    s.fill(blob(pivot, 13, { seed: 6, jitter: 0.02 }), 'paper');
    s.stroke(overlap(arc(pivot, 13, 0, 360)), { size: 7, taper: 2 });
  }

  // The violet pencil, tallest, in front.
  pencil(s, up([506, 800], 4, 590), 94, { length: 590, width: 48, tone: 'accent', seed: 21 });

  // The cup's front wall, over the tools, then its rim and a band.
  const bottom = arc([500, floor - BY], [BX, BY], 0, 180);
  const front = arc(rim, [RX, RY], 180, 0);
  s.fill(polygon([...bottom, ...front]), 'paper');
  s.stroke(
    [
      ...line([rim[0] + RX, rim[1]], bottom[0]),
      ...bottom.slice(1),
      ...line(bottom[bottom.length - 1], [rim[0] - RX, rim[1]]).slice(1),
    ],
    { size: 12, taper: [4, 4], seed: 9 },
  );
  s.stroke(arc(rim, [RX, RY], 0, 180), { size: 12, taper: [4, 4], seed: 13 });
  for (const y of [680, 718]) {
    const t = (y - rim[1]) / (floor - BY - rim[1]);
    s.stroke(arc([500, y], [RX + (BX - RX) * t, RY + (BY - RY) * t], 14, 166), { size: 6, taper: 8, wobble: 0.6 });
  }

  return s.done();
}
