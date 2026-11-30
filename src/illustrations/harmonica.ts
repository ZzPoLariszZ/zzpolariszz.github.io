import { Sketch, curve, frame, line, overlap, polygon, roundRect, type Art, type Vec } from '../lib/ink';

/** Chromatic harmonica — with its slide button and a few notes. */
export default function harmonica(): Art {
  const s = new Sketch(131);
  const rot = -8;
  const c: Vec = [470, 560];
  const P = frame(c, rot);

  // Slide button behind the body.
  const button = roundRect(P(300, 4), 70, 40, 12, rot);
  s.fill(polygon(button), 'accent');
  s.stroke(overlap(button), { size: 10 });

  const body = roundRect(c, 560, 156, 26, rot);
  s.fill(polygon(body), 'paper');

  // Clay comb strip through the middle.
  s.fill(polygon(roundRect(P(0, 2), 520, 54, 8, rot)), 'accent');
  s.stroke(overlap(body), { size: 15, seed: 3 });
  s.stroke(line(P(-262, -28), P(262, -28)), { size: 7, taper: 10 });
  s.stroke(line(P(-262, 32), P(262, 32)), { size: 7, taper: 10 });

  // Holes.
  for (let i = 0; i < 10; i++) {
    const x = -216 + i * 48;
    s.fill(polygon(roundRect(P(x, 2), 22, 26, 5, rot)), 'ink');
  }

  // Notes and a sound squiggle.
  const note = (x: number, y: number, flag: boolean) => {
    s.dot([x, y], 20);
    s.stroke(line([x + 17, y - 4], [x + 19, y - 112]), { size: 9, taper: 3 });
    if (flag) s.stroke(curve([[x + 19, y - 110], [x + 54, y - 84], [x + 50, y - 50]]), { size: 9, taper: [2, 18] });
  };
  note(318, 340, true);
  note(410, 286, false);
  note(460, 300, false);
  s.stroke(line([428, 176], [480, 190]), { size: 10, taper: 3 });

  const wave: Vec[] = [];
  for (let i = 0; i <= 8; i++) wave.push([612 + i * 22, 336 - i * 14 + Math.sin(i * 1.6) * 14]);
  s.stroke(curve(wave), { size: 8, taper: [10, 30], pressure: 0.45 });

  return s.done();
}
