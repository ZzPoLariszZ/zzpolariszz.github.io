import { Sketch, curve, type Art, type Vec } from '../lib/ink';
import { inkFlake, kochFlake } from './snowflake-mark';

/**
 * The Snowflake Method, step by step — a Koch snowflake at iterations 0 to 3,
 * left to right, each a little larger, with hand-drawn arrows between them. The
 * last one, the finished flake, is filled in clay. A wide figure (2000 × 560).
 */
export default function kochSteps(): Art {
  const s = new Sketch(613);
  const y = 290;
  const steps = [
    { x: 224, R: 168 },
    { x: 706, R: 180 },
    { x: 1210, R: 194 },
    { x: 1740, R: 210 },
  ];

  steps.forEach(({ x, R }, depth) => {
    // The triangle sits a touch lower, so it looks centred beside the flakes.
    const c: Vec = [x, depth === 0 ? y + R / 8 : y];
    inkFlake(s, kochFlake(c, R, depth), depth === 3 ? 'accent' : 'paper', {
      size: [13, 12.5, 12, 11][depth],
      seed: 21 + depth,
      cut: depth === 0 ? 8 : 5,
    });
  });

  // A short arrow in each gap, bowing gently upwards.
  for (let i = 0; i < 3; i++) {
    const from = steps[i].x + steps[i].R * 0.87 + 36;
    const to = steps[i + 1].x - steps[i + 1].R * 0.87 - 36;
    const mid = (from + to) / 2;
    const shaft: Vec[] = [
      [from, y + 6],
      [mid, y - 10],
      [to, y + 2],
    ];
    s.stroke(curve(shaft), { size: 11, taper: [6, 4], wobble: 1.2 });
    const tip: Vec = [to + 2, y + 2];
    s.stroke(curve([[to - 40, y - 30], [to - 16, y - 12], tip]), { size: 11, taper: [8, 2], wobble: 0.6 });
    s.stroke(curve([[to - 36, y + 38], [to - 14, y + 18], tip]), { size: 11, taper: [8, 2], wobble: 0.6 });
  }

  return s.done('0 0 2000 560');
}
