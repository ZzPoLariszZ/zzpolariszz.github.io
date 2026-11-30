import { Sketch, arc, blob, line, overlap, polar, polygon, polyline, type Art, type Vec } from '../lib/ink';

/** Projects — a pocket compass, needle pointing the way. */
export default function compass(): Art {
  const s = new Sketch(53);
  const c: Vec = [500, 536];

  s.fill(blob(c, 230, { seed: 2, jitter: 0.008, count: 18 }), 'paper');
  s.stroke(overlap(arc(c, 232, -95, 265)), { size: 16, seed: 5 });
  s.stroke(overlap(arc(c, 194, -80, 282)), { size: 7, taper: 10 });

  // Bow ring.
  s.stroke(overlap(arc([500, 278], [32, 27], 0, 360)), { size: 12 });

  // Cardinal and minor ticks.
  for (const a of [-90, 0, 90, 180]) s.stroke(line(polar(c, 194, a), polar(c, 164, a)), { size: 9, taper: 4 });
  for (const a of [-45, 45, 135, 225]) s.stroke(line(polar(c, 194, a), polar(c, 178, a)), { size: 6, taper: 3 });

  // Needle: the north half in clay.
  const angle = -52;
  const north = polar(c, 152, angle);
  const south = polar(c, 152, angle + 180);
  const left = polar(c, 30, angle - 90);
  const right = polar(c, 30, angle + 90);
  s.fill(polygon([north, right, left]), 'accent');
  s.stroke(polyline([north, right, south, left, north, right]), { size: 10, taper: 2 });
  s.dot(c, 13);

  return s.done();
}
