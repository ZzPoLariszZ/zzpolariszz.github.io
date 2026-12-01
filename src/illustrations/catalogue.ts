import { Sketch, frame, line, overlap, polygon, roundRect, stadium, type Art } from '../lib/ink';

/**
 * API reference — a card-catalogue drawer pulled open: index cards stand in a
 * row with their tabs staggered, and the card you came for has a violet tab.
 * The drawer's front carries a label holder and a pull.
 */
export default function catalogue(): Art {
  const s = new Sketch(731);
  const rot = -2;
  const D = frame([500, 500], rot);

  // Cards from the back of the drawer to the front: [rise, tab x, tone of the tab].
  const cards: Array<[number, number, 'paper' | 'accent']> = [
    [-118, -196, 'paper'],
    [-64, 52, 'accent'],
    [-10, 214, 'paper'],
  ];
  cards.forEach(([rise, tabX, tone], i) => {
    const top = rise - 120;
    const tab = roundRect(D(tabX, top - 22), 150, 70, 14, rot);
    s.fill(polygon(tab), tone);
    s.stroke(overlap(tab), { size: 9, taper: 3, seed: 40 + i });
    const card = roundRect(D(0, rise + 40), 600, 320, 12, rot);
    s.fill(polygon(card), 'paper');
    s.stroke(overlap(card), { size: 10, taper: 4, seed: 50 + i });
    s.stroke(line(D(-240, top + 46), D(-40, top + 46)), { size: 7, taper: 5, wobble: 1 });
  });

  // The drawer's front, over the feet of the cards.
  const front = roundRect(D(0, 214), 720, 300, 28, rot);
  s.fill(polygon(front), 'paper');
  s.stroke(overlap(front), { size: 13, seed: 7 });
  const holder = roundRect(D(0, 156), 230, 82, 10, rot);
  s.fill(polygon(holder), 'soft');
  s.stroke(overlap(holder), { size: 8, taper: 2, seed: 9 });
  s.stroke(line(D(-70, 156), D(70, 156)), { size: 7, taper: 5, wobble: 0.6 });
  s.stroke(overlap(stadium(D(0, 270), 74, 22, rot)), { size: 10, taper: 2 });

  return s.done();
}
