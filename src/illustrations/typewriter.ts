import { Sketch, arc, curve, line, overlap, polygon, roundRect, stadium, type Art, type Vec } from '../lib/ink';

/**
 * The manuscript — a vintage typewriter feeding one long, unbroken sheet that
 * rises out of the roller and curls over at the top. The body is violet.
 */
export default function typewriter(): Art {
  const s = new Sketch(859);
  const platen: Vec = [500, 540];

  // The sheet, rising out of the roller.
  const [sx0, sx1, top] = [372, 628, 112];
  const sheet: Vec[] = [
    [sx0, platen[1]],
    [sx0 + 2, top],
    [sx1 - 2, top],
    [sx1, platen[1]],
  ];
  s.fill(polygon(sheet), 'paper');
  s.stroke(
    curve([
      [sx0, platen[1]],
      [sx0 - 3, 330],
      [sx0 + 2, top],
    ]),
    { size: 13, taper: [3, 3], seed: 3 },
  );
  s.stroke(
    curve([
      [sx1 - 2, top],
      [sx1 + 3, 330],
      [sx1, platen[1]],
    ]),
    { size: 13, taper: [3, 3], seed: 4 },
  );

  // Typed lines, the last one still being written.
  [184, 196, 160, 200, 176, 192, 148, 98].forEach((len, i) => {
    const y = 176 + i * 38;
    s.stroke(line([sx0 + 34, y], [sx0 + 34 + len, y]), { size: 8, taper: 4, wobble: 0.8 });
  });

  // The top of the sheet curls over towards us.
  const curl = stadium([500, top], (sx1 - sx0) / 2 - 22, 24);
  s.fill(polygon(curl), 'paper');
  s.stroke(overlap(curl), { size: 13, seed: 6 });
  s.stroke(arc([sx1 - 22, top], 11, -120, 170), { size: 7, taper: [2, 5] });

  // Body: a rounded, tapering shell.
  const shell = roundRect([500, 680], 640, 260, 46).map(([x, y]): Vec => {
    const k = 0.8 + (0.2 * (y - 550)) / 260;
    return [500 + (x - 500) * k, y];
  });
  s.fill(polygon(shell), 'accent');
  s.stroke(overlap(shell), { size: 15, seed: 8 });

  // Keys in three staggered rows, and the space bar.
  [8, 9, 8].forEach((count, row) => {
    const y = 616 + row * 48;
    for (let i = 0; i < count; i++) {
      const c: Vec = [500 + (i - (count - 1) / 2) * 54, y];
      s.fill(polygon(arc(c, 17, 0, 360)), 'paper');
      s.stroke(overlap(arc(c, 17, -90, 270)), { size: 7, taper: 2, wobble: 0.2 });
    }
  });
  const bar = stadium([500, 768], 104, 15);
  s.fill(polygon(bar), 'paper');
  s.stroke(overlap(bar), { size: 10, taper: 2 });

  // Roller and its knobs, over the top of the body and the foot of the sheet.
  const roller = stadium(platen, 262, 34);
  s.fill(polygon(roller), 'paper');
  s.stroke(overlap(roller), { size: 14, seed: 10 });
  s.stroke(line([sx0 - 34, platen[1] - 12], [sx1 + 34, platen[1] - 12]), { size: 6, taper: 6, wobble: 0.4 });
  for (const x of [196, 804]) {
    const knob = roundRect([x, platen[1]], 40, 86, 14);
    s.fill(polygon(knob), 'paper');
    s.stroke(overlap(knob), { size: 13, taper: 2 });
  }

  // The carriage-return lever, out to the left.
  s.stroke(
    curve([
      [214, 506],
      [190, 470],
      [150, 452],
      [108, 452],
    ]),
    { size: 15, taper: [2, 2], thinning: 0.2 },
  );
  const paddle = roundRect([96, 452], 50, 26, 12, -4);
  s.fill(polygon(paddle), 'paper');
  s.stroke(overlap(paddle), { size: 11, taper: 2 });

  return s.done();
}
