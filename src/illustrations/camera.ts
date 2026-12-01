import { Sketch, blob, frame, line, overlap, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * Screen recording — a monitor with a capture frame marked out on its screen,
 * the recording light on in clay.
 */
export default function camera(): Art {
  const s = new Sketch(389);
  const rot = -2;
  const M = frame([500, 440], rot);

  // Stand first, so the monitor sits on top of it.
  const neck = [M(-46, 200), M(46, 200), M(64, 316), M(-64, 316)];
  s.fill(polygon(neck), 'paper');
  s.stroke(overlap(polyline([...neck, neck[0]])), { size: 11, taper: 2 });
  const base = roundRect(M(0, 326), 300, 34, 14, rot);
  s.fill(polygon(base), 'paper');
  s.stroke(overlap(base), { size: 11, taper: 3 });

  // Monitor and screen.
  const body = roundRect([500, 440], 660, 450, 30, rot);
  s.fill(polygon(body), 'paper');
  s.stroke(overlap(body), { size: 14, seed: 4 });
  const screen = roundRect(M(0, -14), 572, 362, 12, rot);
  s.fill(polygon(screen), 'soft');
  s.stroke(overlap(screen), { size: 8, taper: 6, seed: 7 });

  // Capture frame: four corner brackets.
  const [hw, hh, k] = [212, 122, 62];
  for (const [sx, sy] of [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ] as const) {
    const corner = M(sx * hw, -14 + sy * hh);
    const along = M(sx * (hw - k), -14 + sy * hh);
    const down = M(sx * hw, -14 + sy * (hh - k));
    s.stroke(polyline([along, corner, down]), { size: 12, taper: [6, 6] });
  }

  // Recording light and its label.
  const rec: Vec = M(-150, -74);
  s.fill(blob(rec, 26, { seed: 8, jitter: 0.03 }), 'accent');
  s.stroke(line(M(-108, -74), M(-36, -74)), { size: 12, taper: 6, wobble: 0.8 });

  // Pointer, resting inside the frame.
  const tip = M(80, 22);
  const arrow = [tip, M(80, 108), M(102, 86), M(122, 124), M(138, 116), M(118, 80), M(146, 76)];
  s.fill(polygon(arrow), 'paper');
  s.stroke(overlap(polyline([...arrow, tip]), 0.05), { size: 8, taper: 2, wobble: 0.4 });

  return s.done();
}
