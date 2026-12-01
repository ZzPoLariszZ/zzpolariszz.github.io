import { Sketch, arc, blob, ink, line, overlap, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * Talking Transactions — a coin that speaks: natural-language messages carried
 * inside Ethereum transactions. The coin bears Ξ, the Ether currency sign.
 */
export default function speech(): Art {
  const s = new Sketch(523);
  const c: Vec = [380, 620];
  const R = 172;

  // The coin.
  s.fill(blob(c, R, { jitter: 0.006, count: 24, seed: 3 }), 'paper');
  s.stroke(overlap(arc(c, R, -90, 270)), { size: 16, seed: 5 });
  s.stroke(overlap(arc(c, R - 36, -80, 280)), { size: 7, taper: 8 });
  // Ξ: three bars, the outer two with serifs.
  for (const [dy, half] of [
    [-58, 62],
    [0, 40],
    [58, 62],
  ] as const) {
    s.stroke(line([c[0] - half, c[1] + dy], [c[0] + half, c[1] + dy]), { size: 17, taper: 4, wobble: 0.6 });
  }
  for (const [x, y0, y1] of [
    [c[0] - 60, c[1] - 66, c[1] - 36],
    [c[0] + 60, c[1] - 66, c[1] - 36],
    [c[0] - 60, c[1] + 66, c[1] + 36],
    [c[0] + 60, c[1] + 66, c[1] + 36],
  ] as const) {
    s.stroke(line([x, y0], [x, y1]), { size: 11, taper: [2, 6], wobble: 0 });
  }

  // The speech bubble, its tail pointing at the coin.
  const bubble = roundRect([650, 300], 420, 250, 82);
  s.fill(polygon(bubble), 'accent');
  s.stroke(overlap(bubble), { size: 14 });
  const tail: Vec[] = [
    [538, 412],
    [486, 492],
    [622, 412],
  ];
  s.fill(polygon(tail), 'accent');
  s.stroke(polyline(tail), { size: 12, taper: [2, 2] });

  // Lines of text in the bubble.
  for (const [y, len] of [
    [248, 300],
    [300, 250],
    [352, 180],
  ] as const) {
    s.fill(ink(line([490, y], [490 + len, y]), { size: 19, taper: 6, wobble: 0.8, seed: y }), 'paper');
  }

  return s.done();
}
