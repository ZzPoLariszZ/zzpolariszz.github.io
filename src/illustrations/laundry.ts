import { Sketch, arc, line, overlap, polygon, roundRect, shape, stadium, type Art, type Vec } from '../lib/ink';

/**
 * Identifying Money Laundering — banknotes hung out to dry on a washing line,
 * still dripping, and one of them flagged.
 */
export default function laundry(): Art {
  const s = new Sketch(311);
  const ropeY = (x: number) => 300 + 70 * (1 - ((x - 500) / 370) ** 2);

  // Two posts and the line between them.
  s.stroke(line([132, 262], [124, 690]), { size: 18, taper: [4, 10], thinning: 0.2 });
  s.stroke(line([868, 262], [876, 690]), { size: 18, taper: [4, 10], thinning: 0.2 });
  s.stroke(line([84, 696], [168, 690]), { size: 10, taper: 8 });
  s.stroke(line([832, 690], [916, 696]), { size: 10, taper: 8 });
  const rope: Vec[] = [];
  for (let x = 130; x <= 870; x += 14) rope.push([x, ropeY(x)]);
  s.stroke(rope, { size: 9, taper: [4, 4], thinning: 0.25 });

  // Three notes; the middle one is the suspicious one.
  const notes = [
    { x: 270, rot: -6, flagged: false },
    { x: 500, rot: 3, flagged: true },
    { x: 730, rot: -3, flagged: false },
  ];
  for (const { x, rot, flagged } of notes) {
    const c: Vec = [x, ropeY(x) + 74];
    const body = roundRect(c, 212, 130, 11, rot);
    s.fill(polygon(body), flagged ? 'accent' : 'paper');
    s.stroke(overlap(body), { size: 11, taper: 4 });
    s.stroke(overlap(roundRect(c, 172, 92, 8, rot)), { size: 5, taper: 3 });
    if (flagged) {
      s.stroke(line([c[0] + 1, c[1] - 28], [c[0], c[1] + 8]), { size: 15, taper: [2, 6] });
      s.dot([c[0], c[1] + 25], 9);
    } else {
      s.stroke(overlap(arc(c, [26, 26], 0, 360)), { size: 6, taper: 3 });
    }
    // Two pegs on the line.
    for (const dx of [-66, 66]) {
      const px = x + dx;
      s.fill(polygon(stadium([px, ropeY(px) + 8], 24, 9, 90)), 'ink');
    }
  }

  // Drips under the washed notes.
  const drop = (c: Vec, r: number): Vec[] => [[c[0], c[1] - r * 2.1], ...arc(c, r, -25, 205)];
  for (const [cx, cy, r] of [
    [246, 530, 14],
    [298, 600, 10],
    [710, 536, 13],
    [762, 604, 9],
  ] as const) {
    s.fill(shape(drop([cx, cy], r)), 'soft');
    s.stroke(overlap(drop([cx, cy], r)), { size: 5, taper: 2 });
  }

  return s.done();
}
