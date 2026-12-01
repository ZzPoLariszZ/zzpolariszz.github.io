import {
  Sketch,
  arc,
  dashes,
  frame,
  line,
  overlap,
  polar,
  polygon,
  polyline,
  roundRect,
  type Art,
  type Vec,
} from '../lib/ink';

/**
 * One side of a Koch curve: each segment becomes four, with a bump pushed
 * outwards from its middle third. Points run from `a` up to (not including) `b`.
 */
function koch(a: Vec, b: Vec, depth: number): Vec[] {
  if (depth === 0) return [a];
  const dx = (b[0] - a[0]) / 3;
  const dy = (b[1] - a[1]) / 3;
  const p1: Vec = [a[0] + dx, a[1] + dy];
  const p3: Vec = [a[0] + 2 * dx, a[1] + 2 * dy];
  // Turn the middle third by -60° (y grows downwards), so bumps point outwards.
  const s = -Math.sqrt(3) / 2;
  const p2: Vec = [p1[0] + dx * 0.5 - dy * s, p1[1] + dx * s + dy * 0.5];
  return [...koch(a, p1, depth - 1), ...koch(p1, p2, depth - 1), ...koch(p2, p3, depth - 1), ...koch(p3, b, depth - 1)];
}

/**
 * Shave every corner of a closed outline a little (one round of Chaikin), so the
 * brush doesn't splay at the many sharp turns of the curve.
 */
function shave(points: Vec[], r = 0.2): Vec[] {
  return points.flatMap((a, i) => {
    const b = points[(i + 1) % points.length];
    return [
      [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r],
      [a[0] + (b[0] - a[0]) * (1 - r), a[1] + (b[1] - a[1]) * (1 - r)],
    ] as Vec[];
  });
}

/** Walks along a line from `from` towards `to`: `k` units along it, `w` across. */
function axis(from: Vec, to: Vec) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const d: Vec = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  return (k: number, w = 0): Vec => [from[0] + d[0] * k - d[1] * w, from[1] + d[1] * k + d[0] * w];
}

/** A closed outline, run a little past its start as a pen would. */
const loop = (points: Vec[]) => overlap(polyline([...points, points[0]]));

/**
 * Snowflake Method — a Koch snowflake mid-construction: a compass sweeping its
 * circle, a straightedge at hand, and the pencil that closes the outline.
 */
export default function snowflake(): Art {
  const s = new Sketch(167);
  const c: Vec = [500, 480];
  const R = 240;
  const [top, right, left] = [-90, 30, 150].map((deg) => polar(c, R, deg));

  // Straightedge, lying below the drawing.
  const E = frame([540, 784], -4);
  const edge = roundRect([540, 784], 600, 66, 8, -4);
  s.fill(polygon(edge), 'paper');
  s.stroke(overlap(edge), { size: 10 });
  for (let x = -256; x <= 256; x += 32) {
    const long = (x + 256) % 128 === 0;
    s.stroke(line(E(x, -33), E(x, long ? -8 : -19)), { size: 5, taper: [0, 3], wobble: 0.4 });
  }

  // The circle the compass is sweeping, through the corners of the flake.
  for (const dash of dashes(arc(c, R, 22, 150), 30, 18)) s.stroke(dash, { size: 5, taper: 3, wobble: 0.5 });

  // Start at the lower-right corner, so the outline closes where the pencil rests.
  const flake = [...koch(right, left, 3), ...koch(left, top, 3), ...koch(top, right, 3)];
  s.fill(polygon(flake), 'paper');
  s.stroke(polyline([right, ...shave(flake), right], 4), { size: 8.5, taper: [4, 10], thinning: 0.25, wobble: 0.8 });

  // Compass: needle in the centre, lead on the left corner, hinge up and away.
  const needle = c;
  const lead = left;
  const half = Math.hypot(lead[0] - needle[0], lead[1] - needle[1]) / 2;
  const span: Vec = [(lead[0] - needle[0]) / (2 * half), (lead[1] - needle[1]) / (2 * half)];
  const up: Vec = [-span[1], span[0]];
  const lift = Math.sqrt(330 ** 2 - half ** 2);
  const hinge: Vec = [(needle[0] + lead[0]) / 2 + up[0] * lift, (needle[1] + lead[1]) / 2 + up[1] * lift];

  const L = axis(hinge, lead);
  const leadLeg = [L(0, 17), L(262, 11), L(262, -11), L(0, -17)];
  s.fill(polygon(leadLeg), 'paper');
  s.stroke(loop(leadLeg), { size: 9, taper: 0 });
  const cone = [L(330), L(268, 14), L(268, -14)];
  s.fill(polygon(cone), 'paper');
  s.stroke(polyline([...cone, L(330), L(268, 14)]), { size: 8, taper: 2 });
  s.fill(polygon([L(330), L(308, 5), L(308, -5)]), 'ink');
  s.stroke(line(L(262, 18), L(262, -18)), { size: 9, taper: 2 });

  const N = axis(hinge, needle);
  const needleLeg = [N(0, 17), N(282, 10), N(282, -10), N(0, -17)];
  s.fill(polygon(needleLeg), 'paper');
  s.stroke(loop(needleLeg), { size: 9, taper: 0 });
  s.fill(polygon([N(330), N(280, 5), N(280, -5)]), 'ink');

  const grip = axis(hinge, [hinge[0] + up[0], hinge[1] + up[1]]);
  const handle = [grip(18, 14), grip(96, 12), grip(96, -12), grip(18, -14)];
  s.fill(polygon(handle), 'paper');
  s.stroke(loop(handle), { size: 9, taper: 0 });
  s.stroke(line(grip(54, 12), grip(54, -12)), { size: 5, taper: 2 });
  s.stroke(line(grip(72, 12), grip(72, -12)), { size: 5, taper: 2 });

  s.fill(polygon(arc(hinge, 26, 0, 360)), 'accent');
  s.stroke(overlap(arc(hinge, 26, 0, 360)), { size: 9, taper: 0 });
  s.dot(hinge, 7);

  // Pencil, its tip at the corner where the curve closes.
  const tip = right;
  const dir: Vec = [0.56, -0.83];
  const nrm: Vec = [-dir[1], dir[0]];
  const at = (k: number, w: number): Vec => [tip[0] + dir[0] * k + nrm[0] * w, tip[1] + dir[1] * k + nrm[1] * w];
  const angle = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;

  const barrel = roundRect(at(250, 0), 300, 64, 10, angle);
  s.fill(polygon(barrel), 'accent');
  s.stroke(overlap(barrel), { size: 12 });
  s.stroke(line(at(360, 32), at(360, -32)), { size: 8, taper: 2 });
  s.stroke(line(at(372, 32), at(372, -32)), { size: 8, taper: 2 });

  const pencilCone = [tip, at(100, 30), at(100, -30)];
  s.fill(polygon(pencilCone), 'paper');
  s.stroke(polyline([...pencilCone, tip, at(100, 30)]), { size: 10, taper: 2 });
  s.fill(polygon([tip, at(30, 9), at(30, -9)]), 'ink');

  return s.done();
}
