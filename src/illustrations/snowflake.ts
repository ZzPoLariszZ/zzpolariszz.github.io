import { Sketch, line, overlap, polar, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/** Snowflake Method — a pencil drawing a snowflake, one branch at a time. */
export default function snowflake(): Art {
  const s = new Sketch(167);
  const c: Vec = [420, 500];

  for (let k = 0; k < 6; k++) {
    const a = -90 + k * 60;
    const end = polar(c, 230, a);
    s.stroke(line(polar(c, 18, a), end), { size: 12, taper: [6, 16] });
    for (const [at, len] of [
      [0.46, 66],
      [0.74, 44],
    ] as const) {
      const base = polar(c, 230 * at, a);
      s.stroke(line(base, polar(base, len, a - 42)), { size: 9, taper: [3, 12] });
      s.stroke(line(base, polar(base, len, a + 42)), { size: 9, taper: [3, 12] });
    }
  }
  s.dot(c, 16, 'accent');

  // Pencil, its tip at the end of the lower-right arm.
  const tip = polar(c, 240, 30);
  const dir: Vec = [0.56, -0.83];
  const nrm: Vec = [-dir[1], dir[0]];
  const at = (k: number, w: number): Vec => [tip[0] + dir[0] * k + nrm[0] * w, tip[1] + dir[1] * k + nrm[1] * w];
  const angle = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;

  const barrel = roundRect(at(250, 0), 300, 64, 10, angle);
  s.fill(polygon(barrel), 'accent');
  s.stroke(overlap(barrel), { size: 12 });
  s.stroke(line(at(360, 32), at(360, -32)), { size: 8, taper: 2 });
  s.stroke(line(at(372, 32), at(372, -32)), { size: 8, taper: 2 });

  const cone = [tip, at(100, 30), at(100, -30)];
  s.fill(polygon(cone), 'paper');
  s.stroke(polyline([...cone, tip, at(100, 30)]), { size: 10, taper: 2 });
  s.fill(polygon([tip, at(30, 9), at(30, -9)]), 'ink');

  return s.done();
}
