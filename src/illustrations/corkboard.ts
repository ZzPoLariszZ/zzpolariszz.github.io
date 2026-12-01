import { Sketch, arc, blob, curve, frame, line, overlap, polygon, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * Story structure — a cork board with index cards pinned to it, and a loose
 * string tying two of the plot points together.
 */
export default function corkboard(): Art {
  const s = new Sketch(431);
  const B = frame([500, 500], -2);

  // The board: a frame around a cork panel, speckled.
  const outer = roundRect([500, 500], 760, 600, 22, -2);
  const inner = roundRect([500, 500], 676, 516, 10, -2);
  s.fill(polygon(outer), 'paper');
  s.fill(polygon(inner), 'soft');
  s.stroke(overlap(outer), { size: 13, seed: 5 });
  s.stroke(overlap(inner), { size: 8, taper: 6, seed: 9 });
  for (const [x, y] of [
    [-306, -210],
    [-14, -222],
    [-6, -196],
    [300, -60],
    [-300, 40],
    [-16, 34],
    [12, 60],
    [306, 214],
    [70, 224],
    [-280, 222],
  ] as const) {
    s.dot(B(x, y), 6);
  }

  // Index cards: a heading and a line or two of notes each.
  const cards = [
    { c: [334, 368] as Vec, rot: -6, lines: [120, 80] },
    { c: [652, 352] as Vec, rot: 4, lines: [100, 120] },
    { c: [372, 640] as Vec, rot: 3, lines: [130, 70] },
    { c: [660, 628] as Vec, rot: -3, lines: [90, 110] },
  ];
  const pins: Vec[] = [];
  cards.forEach(({ c, rot, lines }, i) => {
    const C = frame(c, rot);
    const card = roundRect(c, 236, 160, 6, rot);
    s.fill(polygon(card), 'paper');
    s.stroke(overlap(card), { size: 10, taper: 4, seed: 30 + i });
    s.stroke(line(C(-90, -24), C(-90 + 150, -24)), { size: 11, taper: 6, wobble: 1 });
    lines.forEach((len, j) =>
      s.stroke(line(C(-90, 14 + j * 34), C(-90 + len, 14 + j * 34)), { size: 6, taper: 5, wobble: 1.2 }),
    );
    pins.push(C(0, -62));
  });

  // The string, sagging from the first card down to the last.
  const [a, , , d] = pins;
  s.stroke(curve([a, [470, 520], [560, 590], d]), { size: 6, taper: [3, 3], thinning: 0.2, wobble: 1.5 });

  // Pins: plain ones in ink, the first in clay.
  pins.forEach((p, i) => {
    if (i === 0) {
      s.fill(blob(p, 22, { seed: 4, jitter: 0.03 }), 'accent');
      s.stroke(overlap(arc(p, 22, 0, 360)), { size: 8, taper: 3 });
    } else {
      s.dot(p, 18);
    }
  });

  return s.done();
}
