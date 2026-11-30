import { Sketch, arc, blob, curve, overlap, polygon, type Art, type Vec } from '../lib/ink';

/** Misc — a cup of tea, still steaming. */
export default function cup(): Art {
  const s = new Sketch(97);

  // Saucer.
  s.stroke(overlap(arc([500, 700], [262, 56], -170, 190)), { size: 13, seed: 4 });

  // Cup body.
  const bowl: Vec[] = [
    [330, 470],
    [344, 560],
    [398, 640],
    [500, 670],
    [602, 640],
    [656, 560],
    [670, 470],
  ];
  s.fill(polygon([...curve(bowl), [670, 470], [330, 470]]), 'paper');
  s.stroke(curve(bowl), { size: 15, seed: 9 });

  // Rim and tea.
  s.fill(blob([500, 478], [150, 27], { seed: 6, jitter: 0.02, count: 14 }), 'accent');
  s.stroke(overlap(arc([500, 470], [170, 38], -180, 180)), { size: 12, seed: 2 });

  // Handle.
  s.stroke(curve([[664, 510], [732, 500], [756, 548], [724, 598], [646, 596]]), { size: 14 });

  // Steam.
  for (const [x, phase] of [
    [438, 0],
    [500, 1],
    [562, 0],
  ] as const) {
    const pts: Vec[] = [];
    for (let i = 0; i <= 6; i++) pts.push([x + Math.sin(i * 1.15 + phase * 2) * 18, 420 - i * 30]);
    s.stroke(curve(pts), { size: 9, taper: [20, 40], pressure: 0.45 });
  }

  return s.done();
}
