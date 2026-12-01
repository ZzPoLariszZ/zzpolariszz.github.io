import { Sketch, frame, line, overlap, polygon, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * A series — three volumes on a shelf, numbered I to III on their spines; the
 * second is clay, and the last leans on it.
 */
export default function books(): Art {
  const s = new Sketch(157);
  const shelf = 760;

  /** A book standing on its bottom-left corner `at`, tilted by `rot` degrees. */
  const book = (at: Vec, w: number, h: number, rot: number, tone: 'paper' | 'accent', volume: number, seed: number) => {
    const F = frame(at, rot);
    const cover = roundRect(F(w / 2, -h / 2), w, h, 8, rot);
    s.fill(polygon(cover), tone);
    s.stroke(overlap(cover), { size: 12, seed });
    // Bands across the spine, top and bottom.
    for (const y of [-h + 48, -h + 70, -74, -52]) {
      s.stroke(line(F(6, y), F(w - 6, y)), { size: 7, taper: 3, wobble: 0.5 });
    }
    // The volume number in Roman numerals.
    const gap = 20;
    for (let i = 0; i < volume; i++) {
      const x = w / 2 + (i - (volume - 1) / 2) * gap;
      s.stroke(line(F(x, -h / 2 - 30), F(x, -h / 2 + 30)), { size: 10, taper: 3, wobble: 0.4 });
    }
  };

  // Book I and II upright; III leans its top on II.
  const lean = 18;
  const h3 = 400;
  const t = (lean * Math.PI) / 180;
  const foot3: Vec = [500 + h3 * Math.sin(t), shelf];
  book([258, shelf], 112, 430, 0, 'paper', 1, 5);
  book([380, shelf], 120, 474, 0, 'accent', 2, 9);
  book(foot3, 112, h3, -lean, 'paper', 3, 13);

  // The shelf.
  s.stroke(line([196, shelf + 4], [806, shelf + 2]), { size: 13, taper: [10, 16] });

  return s.done();
}
