import { Sketch, cubic, line, overlap, polygon, polyline, type Art, type Vec } from '../lib/ink';

/**
 * Resources — an open book lying almost flat, its pages fanned, a violet ribbon
 * bookmark hanging out of the bottom, and two small sparkles above.
 */
export default function openBook(): Art {
  const s = new Sketch(971);
  const spine = 500;

  /**
   * One side of the spread (`side` −1 left, +1 right), lifted by `lift` and
   * pushed outwards by `out`: the top edge rises from the gutter and flattens
   * towards the fore-edge, the bottom edge follows it lower down.
   */
  const leaf = (side: number, lift: number, out: number) => {
    const X = (x: number) => spine + side * x;
    const top = cubic(
      [X(0), 452 - lift],
      [X(30), 392 - lift],
      [X(170), 372 - lift],
      [X(326 + out), 404 - lift + out * 0.3],
    );
    const bottom = cubic(
      [X(326 + out), 690 - lift + out],
      [X(190), 660 - lift],
      [X(40), 668 - lift],
      [X(0), 716 - lift],
    );
    return { top, bottom, outline: [...top, ...bottom.slice(1)] };
  };

  // Ribbon first: it runs down the gutter and out under the book.
  const ribbon: Vec[] = [
    [spine - 20, 690],
    [spine + 20, 692],
    [spine + 34, 872],
    [spine + 14, 846],
    [spine - 8, 876],
  ];
  s.fill(polygon(ribbon), 'accent');
  s.stroke(overlap(polyline([...ribbon, ribbon[0]]), 0.04), { size: 11, taper: 2, seed: 3 });

  // Cover, then the fanned page block, then the open pages.
  for (const side of [-1, 1]) {
    const cover = leaf(side, -22, 18);
    s.fill(polygon(cover.outline), 'paper');
    s.stroke(overlap(polyline([...cover.outline, cover.outline[0]]), 0.02), { size: 13, taper: 2, seed: 5 + side });
    for (const [lift, out] of [
      [-12, 10],
      [-5, 4],
    ]) {
      const page = leaf(side, lift, out);
      s.fill(polygon(page.outline), 'paper');
      s.stroke(page.bottom, { size: 7, taper: [6, 18], wobble: 0.5 });
      s.stroke(page.top.slice(Math.floor(page.top.length * 0.6)), { size: 7, taper: [18, 4], wobble: 0.5 });
    }
    const page = leaf(side, 0, 0);
    s.fill(polygon(page.outline), 'paper');
    s.stroke(overlap(polyline([...page.outline, page.outline[0]]), 0.02), { size: 12, taper: 3, seed: 9 + side });

    // Lines of text, following the curve of the page.
    for (const t of [0.2, 0.34, 0.48, 0.62, 0.76]) {
      const row: Vec[] = [];
      const n = page.top.length - 1;
      for (let i = Math.round(n * 0.2); i <= Math.round(n * (t === 0.76 ? 0.6 : 0.86)); i++) {
        const a = page.top[i];
        const b = page.bottom[Math.round(((n - i) / n) * (page.bottom.length - 1))];
        row.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
      s.stroke(row, { size: 6.5, taper: 6, thinning: 0.3, wobble: 0.6 });
    }
  }

  // The gutter, where the pages meet.
  s.stroke(line([spine, 456], [spine, 712]), { size: 9, taper: [4, 8] });

  // Two small sparkles above.
  const sparkle = (p: Vec, r: number) => {
    const k = r * 0.2;
    s.fill(
      polygon([
        [p[0], p[1] - r],
        [p[0] + k, p[1] - k],
        [p[0] + r * 0.8, p[1]],
        [p[0] + k, p[1] + k],
        [p[0], p[1] + r],
        [p[0] - k, p[1] + k],
        [p[0] - r * 0.8, p[1]],
        [p[0] - k, p[1] - k],
      ]),
      'ink',
    );
  };
  sparkle([352, 262], 40);
  sparkle([640, 220], 28);

  return s.done();
}
