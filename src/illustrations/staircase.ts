import { Sketch, curve, line, overlap, polygon, polyline, type Art, type Vec } from '../lib/ink';

/**
 * The ten-step workflow — a staircase of ten blocks rising left to right, with
 * a violet pennant planted on the top step.
 */
export default function staircase(): Art {
  const s = new Sketch(919);
  const ground = 800;
  const [w, h] = [66, 44];
  const x0 = 500 - 5 * w + 16;
  const steps = Array.from({ length: 10 }, (_, i) => ({ x: x0 + i * w, top: ground - (i + 1) * h }));
  const right = x0 + 10 * w;
  const last = steps[9];

  // The steps run back up and to the left, so every tread and riser shows.
  const back = ([x, y]: Vec): Vec => [x - 32, y - 27];

  // The stepped profile: up from the ground to the top of the last step.
  const profile: Vec[] = [[x0, ground]];
  for (const { x, top } of steps) profile.push([x, top], [x + w, top]);

  // The depth of the stairs: treads in paper, risers shaded.
  s.fill(polygon([...profile.map(back), ...profile.slice(-1), [right, ground], [x0, ground]]), 'paper');
  steps.forEach(({ x, top }, i) => {
    const foot: Vec = [x, i === 0 ? ground : steps[i - 1].top];
    s.fill(polygon([foot, [x, top], back([x, top]), back(foot)]), 'soft');
  });
  s.stroke(polyline([[x0, ground], ...profile.map(back), profile[profile.length - 1]]), {
    size: 10,
    taper: [3, 3],
    seed: 5,
  });
  profile
    .slice(1, -1)
    .forEach((p, i) => s.stroke(line(p, back(p)), { size: 7, taper: [2, 2], wobble: 0.3, seed: 40 + i }));

  // The side of the staircase, facing us: one block per step.
  const side = [...profile, [right, ground] as Vec];
  s.fill(polygon(side), 'paper');
  s.stroke(overlap(polyline([...side, side[0]]), 0.03), { size: 14, taper: [3, 3], seed: 3 });
  steps.slice(1).forEach(({ x }, i) => {
    s.stroke(line([x, steps[i].top + 4], [x, ground - 4]), { size: 8, taper: [3, 6], wobble: 0.6 });
  });

  // The pennant on the top step.
  const foot: Vec = [last.x + w / 2 - 16, last.top - 13];
  const peak: Vec = [foot[0] + 4, foot[1] - 190];
  const flag: Vec[] = [peak, [peak[0] + 118, peak[1] + 36], [peak[0] + 2, peak[1] + 74]];
  s.fill(polygon(flag), 'accent');
  s.stroke(overlap(polyline([...flag, peak]), 0.05), { size: 12, taper: [2, 2], seed: 9 });
  s.stroke(curve([foot, [foot[0] + 2, foot[1] - 100], [peak[0], peak[1] - 6]]), {
    size: 12,
    taper: [4, 2],
    wobble: 0.4,
  });
  s.dot([peak[0], peak[1] - 8], 11);

  return s.done();
}
