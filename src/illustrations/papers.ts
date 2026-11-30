import { Sketch, curve, frame, line, overlap, polygon, roundRect, type Art } from '../lib/ink';

/** Publications — a small stack of papers with a bookmark and a paperclip. */
export default function papers(): Art {
  const s = new Sketch(89);
  const sheet = (x: number, y: number, rot: number) => roundRect([x, y], 360, 440, 8, rot);

  const back = sheet(540, 560, 7);
  s.stroke(overlap(back), { size: 12, seed: 4 });

  const middle = sheet(502, 540, -5);
  s.fill(polygon(middle), 'paper');
  s.stroke(overlap(middle), { size: 12, seed: 7 });

  // Bookmark peeking out above the top sheet.
  s.fill(
    polygon([
      [590, 250],
      [640, 252],
      [638, 420],
      [614, 400],
      [590, 418],
    ]),
    'accent',
  );

  const P = frame([506, 518], 1);
  const top = sheet(506, 518, 1);
  s.fill(polygon(top), 'paper');
  s.stroke(overlap(top), { size: 13, seed: 11 });

  // Title and text lines.
  s.stroke(line(P(-128, -150), P(50, -150)), { size: 15, taper: 8 });
  [250, 226, 252, 196, 238, 160].forEach((len, i) => {
    s.stroke(line(P(-128, -94 + i * 42), P(-128 + len, -94 + i * 42)), { size: 7, taper: 6, wobble: 1.4 });
  });

  // Paperclip on the top edge.
  s.stroke(
    curve([
      [386, 330],
      [386, 380],
      [400, 394],
      [414, 380],
      [414, 262],
      [398, 246],
      [380, 262],
      [380, 352],
    ]),
    { size: 9, taper: 4 },
  );

  return s.done();
}
