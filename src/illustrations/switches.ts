import { Sketch, arc, frame, line, overlap, polygon, roundRect, stadium, type Art } from '../lib/ink';

/**
 * Settings — a card of switches, each beside its name and a line of
 * description: two are off and one is on, in violet. A slider underneath is set
 * partway along.
 */
export default function switches(): Art {
  const s = new Sketch(271);
  const rot = 3;
  const C = frame([500, 500], rot);

  const card = roundRect([500, 500], 720, 660, 34, rot);
  s.fill(polygon(card), 'paper');
  s.stroke(overlap(card), { size: 13, seed: 3 });

  // [row y, on, name length]
  const rows: Array<[number, boolean, number]> = [
    [-200, false, 220],
    [-60, true, 180],
    [80, false, 240],
  ];
  rows.forEach(([y, on, length], i) => {
    s.stroke(line(C(-270, y - 14), C(-270 + length, y - 14)), { size: 11, taper: 6, wobble: 1 });
    s.stroke(line(C(-270, y + 28), C(-270 + length * 0.6, y + 28)), { size: 6, taper: 6, wobble: 1 });
    const track = stadium(C(176, y + 6), 58, 46, rot);
    s.fill(polygon(track), on ? 'accent' : 'soft');
    s.stroke(overlap(track), { size: 10, taper: 2, seed: 30 + i });
    const knob = arc(C(on ? 234 : 118, y + 6), 33, 0, 360);
    s.fill(polygon(knob), 'paper');
    s.stroke(overlap(knob), { size: 9, taper: 2 });
  });

  // The slider: the part already set is inked in, then its knob.
  const y = 222;
  const [from, at, to] = [-270, 40, 270];
  s.stroke(line(C(at, y), C(to, y)), { size: 7, taper: [2, 6], wobble: 0.4 });
  s.stroke(line(C(from, y), C(at, y)), { size: 15, taper: [4, 2], thinning: 0.2, wobble: 0.4 });
  s.fill(polygon(arc(C(at, y), 30, 0, 360)), 'paper');
  s.stroke(overlap(arc(C(at, y), 30, 0, 360)), { size: 9, taper: 2 });

  return s.done();
}
