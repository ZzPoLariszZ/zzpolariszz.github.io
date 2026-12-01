import { Sketch, arc, blob, curve, frame, overlap, polygon, roundRect, type Art } from '../lib/ink';

/** Privacy Enhancing Technologies — a letter sealed with wax. */
export default function privacy(): Art {
  const s = new Sketch(23);
  const rot = -4;
  const P = frame([500, 512], rot);
  const body = roundRect([500, 512], 560, 380, 18, rot);

  s.fill(polygon(body), 'paper');
  s.stroke(overlap(body), { size: 14, seed: 2 });

  // Flap.
  const tip = P(0, 44);
  s.stroke(curve([P(-262, -172), P(-128, -58), tip]), { size: 13 });
  s.stroke(curve([tip, P(128, -58), P(262, -172)]), { size: 13 });

  // Lower folds, fading towards the seal.
  s.stroke(curve([P(-262, 172), P(-160, 96), P(-92, 62)]), { size: 9, taper: [6, 40] });
  s.stroke(curve([P(262, 172), P(160, 96), P(92, 62)]), { size: 9, taper: [6, 40] });

  // Wax seal with an embossed keyhole.
  const seal = P(0, 50);
  s.fill(blob(seal, 68, { seed: 9, jitter: 0.09, count: 14 }), 'accent');
  s.stroke(overlap(arc(seal, 40, -70, 262)), { size: 8, taper: 10 });
  s.fill(blob([seal[0], seal[1] - 10], 11, { count: 8, jitter: 0.02, seed: 4 }), 'ink');
  s.fill(
    polygon([
      [seal[0] - 6, seal[1] - 5],
      [seal[0] + 6, seal[1] - 5],
      [seal[0] + 10, seal[1] + 20],
      [seal[0] - 10, seal[1] + 20],
    ]),
    'ink',
  );

  return s.done();
}
