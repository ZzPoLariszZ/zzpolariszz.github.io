import { Sketch, frame, line, overlap, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/** Service — a fountain pen that has just ticked a page. */
export default function pen(): Art {
  const s = new Sketch(71);
  const P = frame([440, 560], -5);
  const page = roundRect([440, 560], 400, 480, 10, -5);

  s.fill(polygon(page), 'paper');
  s.stroke(overlap(page), { size: 13, seed: 3 });

  const text: Array<[number, number, number]> = [
    [-140, -170, 110],
    [-140, -128, 190],
    [-140, -86, 150],
    [-140, 150, 120],
    [-140, 192, 170],
  ];
  for (const [x, y, len] of text) s.stroke(line(P(x, y), P(x + len, y)), { size: 8, taper: 6, wobble: 1.4 });

  // The tick.
  s.accent(polyline([P(-118, 22), P(-52, 92), P(112, -66)]), { size: 26, taper: [10, 26], seed: 5 });

  // Fountain pen resting at the end of the tick.
  const tip = P(122, -76);
  const dir: Vec = [0.529, -0.849];
  const nrm: Vec = [-dir[1], dir[0]];
  const at = (k: number, w: number): Vec => [tip[0] + dir[0] * k + nrm[0] * w, tip[1] + dir[1] * k + nrm[1] * w];
  const angle = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;

  const barrel = roundRect(at(222, 0), 284, 58, 26, angle);
  s.fill(polygon(barrel), 'accent');
  s.stroke(overlap(barrel), { size: 12, seed: 8 });
  s.stroke(line(at(196, 30), at(196, -30)), { size: 8, taper: 2 });
  s.stroke(polyline([at(250, -30), at(330, -34), at(336, -24)]), { size: 7, taper: 3 });

  const nib = [tip, at(80, 23), at(80, -23)];
  s.fill(polygon(nib), 'paper');
  s.stroke(polyline([...nib, tip, at(80, 23)]), { size: 9, taper: 2 });
  s.stroke(line(at(14, 0), at(52, 0)), { size: 6, taper: 4 });

  return s.done();
}
