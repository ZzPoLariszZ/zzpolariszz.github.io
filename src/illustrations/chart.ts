import { Sketch, frame, line, overlap, polygon, polyline, roundRect, type Art } from '../lib/ink';

/**
 * Writing statistics — a sheet with a small bar chart of words per day, the
 * best day in clay, and the running count kept in tally marks underneath.
 */
export default function chart(): Art {
  const s = new Sketch(277);
  const rot = -3;
  const P = frame([500, 500], rot);

  const sheet = roundRect([500, 500], 540, 620, 10, rot);
  s.fill(polygon(sheet), 'paper');
  s.stroke(overlap(sheet), { size: 13, seed: 6 });

  // Title, then the axes.
  s.stroke(line(P(-190, -240), P(-30, -240)), { size: 15, taper: 8 });
  s.stroke(polyline([P(-190, -190), P(-190, 70), P(200, 70)]), { size: 10, taper: [8, 10] });

  // Bars, rising to the last.
  const heights = [100, 160, 128, 224];
  heights.forEach((h, i) => {
    const x = -124 + i * 92;
    const bar = roundRect(P(x, 70 - h / 2), 58, h, 4, rot);
    s.fill(polygon(bar), i === 3 ? 'accent' : 'soft');
    s.stroke(overlap(bar), { size: 9, taper: 3, seed: 50 + i });
  });

  // Tally marks: one bundle of five, and three more.
  const tally = (x0: number, count: number, strike: boolean) => {
    for (let i = 0; i < count; i++) {
      const x = x0 + i * 30;
      s.stroke(line(P(x + 2, 148), P(x - 2, 236)), { size: 9, taper: [4, 6], wobble: 0.6 });
    }
    if (strike) s.stroke(line(P(x0 - 24, 222), P(x0 + 112, 160)), { size: 9, taper: [6, 8], wobble: 0.6 });
  };
  tally(-160, 4, true);
  tally(10, 3, false);

  return s.done();
}
