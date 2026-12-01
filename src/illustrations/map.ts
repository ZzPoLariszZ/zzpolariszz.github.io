import { Sketch, arc, curve, dashes, frame, line, overlap, polygon, polyline, stadium, type Art } from '../lib/ink';

/**
 * Worldbuilding — an unrolled fantasy map, curling at top and bottom: peaks,
 * a winding river, a lone tower and a dotted trail to a violet X.
 */
export default function map(): Art {
  const s = new Sketch(733);
  const rot = -3;
  const P = frame([500, 500], rot);
  const [hw, hh] = [296, 222];
  const R = 30;

  // The sheet, its sides a little uneven.
  const left = curve([P(-hw, -hh), P(-hw - 8, -80), P(-hw + 4, 60), P(-hw - 2, hh)]);
  const right = curve([P(hw, hh), P(hw + 6, 70), P(hw - 4, -90), P(hw, -hh)]);
  s.fill(polygon([...left, ...right]), 'paper');
  s.stroke(left, { size: 12, taper: [3, 3], seed: 3 });
  s.stroke(right, { size: 12, taper: [3, 3], seed: 4 });

  // Mountains: three peaks, each shaded down one flank.
  const peak = (x: number, foot: number, w: number, h: number) => {
    const tri = [P(x - w / 2, foot), P(x, foot - h), P(x + w / 2, foot)];
    s.fill(polygon(tri), 'paper');
    s.stroke(polyline(tri), { size: 10, taper: [6, 6], wobble: 0.6 });
    s.stroke(line(P(x + w * 0.06, foot - h * 0.74), P(x + w * 0.2, foot - h * 0.3)), { size: 5, taper: 4 });
  };
  peak(-214, -56, 120, 104);
  peak(-62, -56, 116, 96);
  peak(-140, -56, 150, 150);

  // The river, running down from the mountains to the bottom edge.
  s.stroke(curve([P(-124, -38), P(-92, 16), P(-152, 72), P(-104, 130), P(-150, 190), P(-124, hh)]), {
    size: 11,
    taper: [36, 0],
    thinning: 0.3,
    wobble: 0.8,
  });

  // A lone tower.
  const T = frame(P(170, -60), rot);
  const tower = [
    T(-30, 0),
    T(-30, -96),
    T(-36, -96),
    T(-36, -124),
    T(-20, -124),
    T(-20, -110),
    T(-8, -110),
    T(-8, -124),
    T(8, -124),
    T(8, -110),
    T(20, -110),
    T(20, -124),
    T(36, -124),
    T(36, -96),
    T(30, -96),
    T(30, 0),
  ];
  s.fill(polygon(tower), 'paper');
  s.stroke(overlap(polyline([...tower, tower[0]]), 0.03), { size: 9, taper: 2, wobble: 0.3 });
  s.fill(polygon([T(-11, 0), T(-11, -22), ...arc(T(0, -22), 11, 180, 360, rot), T(11, -22), T(11, 0)]), 'ink');
  s.fill(polygon([T(-5, -76), T(5, -76), T(5, -54), T(-5, -54)]), 'ink');

  // The trail from the tower to the X.
  for (const dash of dashes(curve([P(164, -48), P(118, 10), P(56, 54), P(84, 112), P(178, 132)]), 16, 15)) {
    s.stroke(dash, { size: 7, taper: 3, wobble: 0.3 });
  }
  const cross = { size: 17, taper: [0, 0] as [number, number], thinning: 0.1, pressure: 0.6, wobble: 0.4 };
  s.accent(line(P(184, 108), P(242, 166), 3), cross);
  s.accent(line(P(242, 106), P(182, 168), 3), cross);

  // Rolled ends, top and bottom, with the curl showing at one end of each.
  for (const [y, end] of [
    [-hh, -1],
    [hh, 1],
  ] as const) {
    const roll = stadium(P(0, y), hw + 12 - R, R, rot);
    s.fill(polygon(roll), 'paper');
    s.stroke(overlap(roll), { size: 12, seed: 10 + end });
    const cap = P(end * (hw + 12 - R), y);
    s.stroke(arc(cap, R * 0.5, end > 0 ? -100 : 80, end > 0 ? 170 : 350, rot), { size: 6, taper: [2, 6] });
  }

  return s.done();
}
