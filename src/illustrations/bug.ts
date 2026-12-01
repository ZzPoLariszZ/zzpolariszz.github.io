import { Sketch, arc, curve, frame, line, overlap, polygon, polyline, type Art } from '../lib/ink';

/**
 * Report an issue — a beetle seen from above, the bug of every bug report:
 * a violet shell split down the middle and dotted, a round head with two
 * curling feelers, and three legs on each side.
 */
export default function bug(): Art {
  const s = new Sketch(577);
  const rot = 14;
  const B = frame([500, 520], rot);
  const leg = { size: 11, taper: [3, 12] as [number, number], wobble: 1.2 };

  // Legs first, so the shell covers where they join: [hip y, knee, foot] on the right; mirrored on the left.
  const legs: Array<[number, [number, number], [number, number]]> = [
    [-90, [250, -150], [300, -232]],
    [10, [282, 10], [352, 52]],
    [110, [250, 170], [292, 262]],
  ];
  for (const [y, knee, foot] of legs) {
    for (const side of [1, -1]) {
      s.stroke(polyline([B(side * 120, y), B(side * knee[0], knee[1]), B(side * foot[0], foot[1])]), leg);
    }
  }

  // Feelers, curling at their tips.
  for (const side of [1, -1]) {
    s.stroke(curve([B(side * 34, -228), B(side * 70, -300), B(side * 128, -350), B(side * 176, -344), B(side * 184, -308)]), {
      size: 8,
      taper: [3, 4],
      wobble: 1,
    });
  }

  // Head, then the shell over its back edge.
  const head = arc(B(0, -206), 74, 0, 360);
  s.fill(polygon(head), 'paper');
  s.stroke(overlap(head), { size: 12, taper: 2, seed: 3 });
  for (const side of [1, -1]) s.dot(B(side * 30, -222), 10);

  const shell = arc(B(0, 30), [176, 220], 0, 360, rot);
  s.fill(polygon(shell), 'accent');
  s.stroke(overlap(shell), { size: 14, seed: 7 });
  s.stroke(line(B(0, -186), B(0, 246)), { size: 9, taper: [4, 10], wobble: 0.8 });

  // Spots on the shell.
  for (const [x, y, r] of [
    [-84, -40, 30],
    [92, -60, 26],
    [-72, 100, 24],
    [86, 96, 30],
  ] as const) {
    s.fill(polygon(arc(B(x, y), r, 0, 360)), 'paper');
    s.stroke(overlap(arc(B(x, y), r, 0, 360)), { size: 7, taper: 2 });
  }

  return s.done();
}
