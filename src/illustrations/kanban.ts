import { Sketch, frame, line, overlap, polygon, polyline, roundRect, type Art } from '../lib/ink';

/**
 * Task board — three short columns of sticky notes: to do, doing, done. The
 * note in hand is clay; a finished one carries a tick.
 */
export default function kanban(): Art {
  const s = new Sketch(509);
  const rot = -2;
  const B = frame([500, 500], rot);

  const board = roundRect([500, 500], 780, 600, 20, rot);
  s.fill(polygon(board), 'paper');
  s.stroke(overlap(board), { size: 13, seed: 3 });

  // Column headings and the rules between columns.
  for (const x of [-260, 0, 260]) s.stroke(line(B(x - 62, -236), B(x + 50, -236)), { size: 12, taper: 6, wobble: 1 });
  for (const x of [-130, 130]) s.stroke(line(B(x, -250), B(x, 254)), { size: 6, taper: 14, wobble: 1 });

  // [column x, row y, tilt, lines, tone]
  const notes: Array<[number, number, number, number, 'paper' | 'accent', boolean]> = [
    [-260, -138, -3, 2, 'paper', false],
    [-256, 2, 2, 1, 'paper', false],
    [-262, 142, -1, 2, 'paper', false],
    [2, -134, 3, 2, 'accent', false],
    [-4, 6, -2, 1, 'paper', false],
    [258, -140, 2, 0, 'paper', true],
    [262, 0, -3, 2, 'paper', false],
  ];
  notes.forEach(([x, y, tilt, lines, tone, done], i) => {
    const c = B(x, y);
    const N = frame(c, rot + tilt);
    const note = roundRect(c, 186, 116, 5, rot + tilt);
    s.fill(polygon(note), tone);
    s.stroke(overlap(note), { size: 10, taper: 4, seed: 40 + i });
    for (let j = 0; j < lines; j++) {
      const len = [110, 76][j];
      const ly = lines === 1 ? 0 : -16 + j * 34;
      s.stroke(line(N(-60, ly), N(-60 + len, ly)), { size: 7, taper: 5, wobble: 1 });
    }
    if (done) s.stroke(polyline([N(-36, 2), N(-10, 28), N(40, -26)]), { size: 13, taper: [6, 10] });
  });

  return s.done();
}
