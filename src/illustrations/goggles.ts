import { Sketch, arc, blob, curve, overlap, type Art, type Vec } from '../lib/ink';

/** Freestyle — swimming goggles above the water line. */
export default function goggles(): Art {
  const s = new Sketch(149);

  // Strap.
  s.stroke(curve([[290, 470], [214, 482], [160, 540], [150, 600]]), { size: 13, taper: [4, 30] });
  s.stroke(curve([[710, 470], [786, 482], [840, 540], [850, 600]]), { size: 13, taper: [4, 30] });

  // Lenses.
  for (const [x, rot] of [
    [380, -7],
    [620, 7],
  ] as const) {
    s.fill(blob([x, 476], [92, 66], { rot, seed: x, jitter: 0.02, count: 14 }), 'accent');
    s.stroke(overlap(arc([x, 476], [100, 74], -170, 190, rot)), { size: 15, seed: x });
    s.stroke(arc([x - 6, 466], [58, 38], 200, 250, rot), { size: 8, taper: 10 });
  }

  // Bridge.
  s.stroke(curve([[476, 486], [500, 466], [524, 486]]), { size: 11, taper: 4 });

  // Water.
  for (const [y, from, to] of [
    [680, 250, 760],
    [732, 300, 700],
  ] as const) {
    const pts: Vec[] = [];
    for (let x = from; x <= to; x += 26) pts.push([x, y + Math.sin((x - from) / 34) * 9]);
    s.stroke(curve(pts), { size: 9, taper: [26, 26], pressure: 0.5 });
  }

  return s.done();
}
