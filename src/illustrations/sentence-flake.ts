import {
  Sketch,
  curve,
  dashes,
  frame,
  line,
  overlap,
  polygon,
  roundRect,
  transform,
  type Art,
  type Vec,
} from '../lib/ink';
import { pencil } from './pencil-cup';
import { inkFlake, kochFlake } from './snowflake-mark';

/**
 * Home page hero — one sentence growing into a story: an open spiral notebook
 * with a single handwritten line on its left page and the pencil that wrote it;
 * above the book, the line has grown into a violet Koch snowflake.
 */
export default function sentenceFlake(): Art {
  const s = new Sketch(701);

  // The notebook lies open, seen a little from above: in flat page units (X
  // across, Y from the far edge to the near one), it widens towards the viewer.
  const far = 612;
  const depth = 214;
  const W = 330;
  const gap = 22;
  const tilt = frame([500, far + depth / 2], -3);
  const at = (X: number, Y: number): Vec => tilt(X * (0.88 + (0.12 * Y) / depth), Y - depth / 2);
  const flat = (points: Vec[]) => points.map(([X, Y]) => at(X, Y));

  // Each half: the block of pages underneath, showing along the near edge, then the open page.
  for (const side of [-1, 1]) {
    const c: Vec = [side * (gap + (W - gap) / 2), depth / 2];
    const block = flat(roundRect([c[0] + side * 4, c[1] + 16], W - gap + 8, depth, 14));
    s.fill(polygon(block), 'paper');
    s.stroke(overlap(block), { size: 12, taper: 3, seed: side + 3 });
    const page = flat(roundRect(c, W - gap, depth, 12));
    s.fill(polygon(page), 'paper');
    s.stroke(overlap(page), { size: 12, taper: 4, seed: side + 7 });
  }

  // Spiral binding down the middle.
  for (let i = 0; i < 8; i++) {
    const Y = 24 + i * 24;
    const [l, r] = [at(-gap - 11, Y), at(gap + 11, Y)];
    s.stroke(curve([l, [l[0] + 6, l[1] - 16], [r[0] - 6, r[1] - 16], r]), { size: 7.5, taper: [3, 3], wobble: 0.3 });
    s.dot(l, 5.5);
    s.dot(r, 5.5);
  }

  // The sentence: one handwritten line of joined-up words, looping along.
  const Y0 = 72;
  const words: Array<[number, number, number[]]> = [
    [-W + 40, -204, [1.6, 0.8, 0.9, 1.3, 0.8, 0.9]],
    [-188, -136, [0.9, 1.4, 0.8, 0.9]],
    [-120, -58, [0.8, 1, 1.5, 0.8, 0.9]],
  ];
  for (const [x0, x1, heights] of words) {
    const hand: Vec[] = [];
    const turns = heights.length;
    const advance = (x1 - x0) / (turns * Math.PI * 2);
    for (let t = Math.PI; t <= Math.PI * (2 * turns + 1); t += 0.2) {
      const k = heights[Math.min(turns - 1, Math.floor((t - Math.PI) / (Math.PI * 2)))];
      hand.push([x0 + advance * (t - Math.PI) - 5 * Math.sin(t), Y0 - 6 * k * (1 + Math.cos(t))]);
    }
    s.stroke(flat(hand), { size: 7, taper: [5, 8], thinning: 0.35, wobble: 0.2 });
  }

  // The pencil, resting where the line ends.
  pencil(s, at(-52, Y0 + 1), -16, { length: 340, width: 38, seed: 31 });

  // Above the book, the sentence has grown into a snowflake.
  const c: Vec = [488, 292];
  inkFlake(s, transform(kochFlake([0, 0], 160, 3), c, -8), 'accent', { size: 10.5, seed: 41, cut: 4 });

  // Rising from the line to the flake: two dashed wisps and a couple of sparkles.
  for (const wisp of [
    [at(-236, Y0 - 34), [302, 560], [334, 498], [388, 456]],
    [at(-150, Y0 - 34), [396, 566], [426, 518], [466, 482]],
  ] as Vec[][]) {
    for (const dash of dashes(curve(wisp), 22, 15)) s.stroke(dash, { size: 8, taper: 3, wobble: 0.3 });
  }
  const sparkle = (p: Vec, r: number) => {
    s.stroke(line([p[0], p[1] - r], [p[0], p[1] + r]), { size: 8, taper: [r * 0.7, r * 0.7], wobble: 0 });
    s.stroke(line([p[0] - r * 0.75, p[1]], [p[0] + r * 0.75, p[1]]), { size: 8, taper: [r * 0.5, r * 0.5], wobble: 0 });
  };
  sparkle([668, 468], 28);
  sparkle([270, 392], 20);

  return s.done();
}
