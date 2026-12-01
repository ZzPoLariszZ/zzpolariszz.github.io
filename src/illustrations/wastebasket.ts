import { Sketch, arc, blob, line, overlap, polar, polygon, polyline, rng, type Art, type Vec } from '../lib/ink';

/**
 * Sound familiar? — a wastebasket overflowing with crumpled drafts, two more
 * on the floor beside it. The latest one, on top of the pile, is violet.
 */
export default function wastebasket(): Art {
  const s = new Sketch(523);
  const rim: Vec = [480, 510];
  const [RX, RY] = [190, 40];
  const floor = 852;
  const [BX, BY] = [142, 28];

  /**
   * A crumpled ball of paper: a lumpy, dented outline, and folds running out
   * from two creased points inside it towards the edge.
   */
  const ball = (c: Vec, r: number, seed: number, tone: 'paper' | 'accent' = 'paper') => {
    const rnd = rng(seed);
    const turn = rnd() * 360;
    const n = 13;
    const outline: Vec[] = [];
    for (let i = 0; i < n; i++) {
      const dent = rnd() < 0.3 ? 0.86 : 1;
      outline.push(polar(c, r * dent * (0.92 + rnd() * 0.1), turn + (i / n) * 360 + (rnd() - 0.5) * 10));
    }
    s.fill(polygon(outline), tone);
    s.stroke(overlap(polyline([...outline, outline[0]]), 0.05), { size: 10, taper: 2, wobble: 0.4 });

    const fold = (from: Vec, to: Vec, reach: number) => {
      const end: Vec = [from[0] + (to[0] - from[0]) * reach, from[1] + (to[1] - from[1]) * reach];
      const k = (rnd() - 0.5) * 14;
      const len = Math.hypot(end[0] - from[0], end[1] - from[1]) || 1;
      const mid: Vec = [
        (from[0] + end[0]) / 2 - ((end[1] - from[1]) / len) * k,
        (from[1] + end[1]) / 2 + ((end[0] - from[0]) / len) * k,
      ];
      s.stroke(polyline([from, mid, end]), { size: 5.5, taper: [2, 5], wobble: 0.3 });
    };
    const a = polar(c, r * (0.2 + rnd() * 0.15), turn + 200 + rnd() * 30);
    const b = polar(c, r * (0.22 + rnd() * 0.15), turn + 20 + rnd() * 30);
    fold(a, b, 1);
    fold(a, outline[6], 0.8);
    fold(a, outline[9], 0.78);
    fold(b, outline[1], 0.8);
    fold(b, outline[3], 0.74);
  };

  // The opening and the back of the rim, behind the pile.
  s.fill(blob(rim, [RX - 6, RY - 5], { jitter: 0.004, count: 20, seed: 2 }), 'soft');
  s.stroke(arc(rim, [RX, RY], 180, 360), { size: 12, taper: [4, 4], seed: 3 });

  // Drafts sunk into the basket.
  ball([372, 494], 76, 11);
  ball([588, 492], 74, 12);
  ball([480, 520], 80, 13);

  // The basket's front, tapering to the floor, with ribs running down it.
  const bottom = arc([rim[0], floor - BY], [BX, BY], 0, 180);
  const front = arc(rim, [RX, RY], 180, 0);
  s.fill(polygon([...bottom, ...front]), 'paper');
  for (const a of [38, 64, 90, 116, 142]) {
    const t = (a * Math.PI) / 180;
    const from: Vec = [rim[0] + RX * Math.cos(t) * 0.98, rim[1] + 30 + RY * Math.sin(t)];
    const to: Vec = [rim[0] + BX * Math.cos(t), floor - BY + BY * Math.sin(t) - 6];
    s.stroke(line(from, to), { size: 6, taper: [4, 10], wobble: 0.6 });
  }
  s.stroke(
    [
      ...line([rim[0] + RX, rim[1]], bottom[0]),
      ...bottom.slice(1),
      ...line(bottom[bottom.length - 1], [rim[0] - RX, rim[1]]).slice(1),
    ],
    { size: 12, taper: [4, 4], seed: 9 },
  );
  s.stroke(arc([rim[0], rim[1] + 26], [RX - 3, RY], 6, 174), { size: 7, taper: 6, wobble: 0.5 });
  s.stroke(arc(rim, [RX, RY], 0, 180), { size: 12, taper: [4, 4], seed: 13 });

  // Overflowing: two more on the pile, and the latest on top.
  ball([410, 418], 72, 21);
  ball([560, 410], 70, 22);
  ball([492, 316], 76, 23, 'accent');

  // On the floor beside it.
  s.stroke(line([170, floor + 2], [820, floor - 2]), { size: 12, taper: [14, 20] });
  ball([236, floor - 62], 62, 31);
  ball([724, floor - 54], 54, 32);

  return s.done();
}
