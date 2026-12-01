import { Sketch, arc, frame, line, overlap, polygon, roundRect, type Art } from '../lib/ink';

/**
 * Commands — a command palette: a search field with its magnifier and a word
 * half typed, over a short list of commands. The one picked is violet, and each
 * row ends in a key cap for its hotkey.
 */
export default function palette(): Art {
  const s = new Sketch(613);
  const rot = -3;
  const P = frame([500, 500], rot);

  const win = roundRect([500, 500], 740, 620, 32, rot);
  s.fill(polygon(win), 'paper');
  s.stroke(overlap(win), { size: 13, seed: 2 });

  // The search field: a magnifier, the word typed so far and the caret.
  const field = roundRect(P(0, -196), 624, 108, 54, rot);
  s.fill(polygon(field), 'soft');
  s.stroke(overlap(field), { size: 9, taper: 4, seed: 5 });
  s.stroke(overlap(arc(P(-236, -206), 26, 0, 360)), { size: 9, taper: 2 });
  s.stroke(line(P(-216, -186), P(-194, -164)), { size: 11, taper: [2, 4] });
  s.stroke(line(P(-152, -196), P(40, -196)), { size: 9, taper: 6, wobble: 1 });
  s.stroke(line(P(64, -224), P(64, -168)), { size: 6, taper: 2 });

  // The list: three commands, the middle one picked.
  const rows: Array<[number, number]> = [
    [-50, 290],
    [64, 350],
    [178, 230],
  ];
  rows.forEach(([y, length], i) => {
    if (i === 1) {
      const pick = roundRect(P(0, y), 650, 92, 18, rot);
      s.fill(polygon(pick), 'accent');
      s.stroke(overlap(pick), { size: 9, taper: 4, seed: 11 });
    }
    s.stroke(line(P(-276, y), P(-276 + length, y)), { size: 9, taper: 6, wobble: 1 });
    const key = roundRect(P(236, y), 74, 52, 12, rot);
    s.fill(polygon(key), 'paper');
    s.stroke(overlap(key), { size: 7, taper: 2, seed: 20 + i });
  });

  return s.done();
}
