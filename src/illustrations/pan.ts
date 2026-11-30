import { Sketch, arc, blob, curve, line, overlap, type Art, type Vec } from '../lib/ink';

/** Cooking & tasting — an egg in a pan. */
export default function pan(): Art {
  const s = new Sketch(113);

  // Handle first, so the rim sits over it.
  s.stroke(line([700, 548], [902, 470]), { size: 38, taper: [2, 16], thinning: 0.25 });

  s.fill(blob([450, 566], [262, 152], { seed: 3, jitter: 0.01, count: 18 }), 'paper');
  s.stroke(overlap(arc([450, 566], [264, 154], -175, 185)), { size: 16, seed: 7 });
  s.stroke(arc([450, 572], [222, 122], 15, 165), { size: 7, taper: 18 });

  // Egg white and yolk.
  s.fill(blob([440, 562], [140, 82], { seed: 12, jitter: 0.14, count: 11 }), 'paper');
  s.stroke(
    curve(
      [
        [306, 556],
        [338, 498],
        [428, 482],
        [520, 494],
        [578, 540],
        [560, 612],
        [470, 640],
        [372, 626],
        [314, 596],
      ],
      { closed: true },
    ),
    { size: 9, taper: 6, seed: 5 },
  );
  s.fill(blob([468, 552], [46, 40], { seed: 2, jitter: 0.04 }), 'accent');
  s.stroke(overlap(arc([468, 552], [46, 40], -60, 290)), { size: 8, taper: 8 });

  // Steam.
  for (const [x, top] of [
    [372, 250],
    [486, 230],
  ] as const) {
    const pts: Vec[] = [];
    for (let i = 0; i <= 5; i++) pts.push([x + Math.sin(i * 1.2) * 16, 400 - i * ((400 - top) / 5)]);
    s.stroke(curve(pts), { size: 9, taper: [20, 40], pressure: 0.45 });
  }

  return s.done();
}
