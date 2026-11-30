import { Sketch, arc, blob, curve, line, overlap, polygon, roundRect, shape, type Art } from '../lib/ink';

/** AI for Compliance and Privacy — a small wind-up helper holding up a lantern. */
export default function agents(): Art {
  const s = new Sketch(37);

  // Body with a dial.
  const body = roundRect([430, 566], 230, 190, 34, -2);
  s.fill(polygon(body), 'paper');
  s.stroke(overlap(body), { size: 14, seed: 6 });
  s.stroke(overlap(arc([430, 560], 30, -90, 272)), { size: 9, taper: 8 });
  s.stroke(line([430, 560], [449, 539]), { size: 8, taper: 4 });

  // Neck.
  s.stroke(line([410, 471], [411, 449]), { size: 10, taper: 4 });
  s.stroke(line([452, 470], [451, 448]), { size: 10, taper: 4 });

  // Head, eyes, antenna.
  const head = roundRect([432, 380], 180, 138, 40, 3);
  s.fill(polygon(head), 'paper');
  s.stroke(overlap(head), { size: 14, seed: 9 });
  s.dot([396, 378], 13);
  s.dot([468, 383], 13);
  s.stroke(curve([[436, 312], [430, 278], [445, 250]]), { size: 10, taper: 8 });
  s.fill(blob([448, 234], 18, { seed: 5 }), 'accent');
  s.stroke(overlap(arc([448, 234], 18, 0, 360)), { size: 7, taper: 6 });

  // Wind-up key.
  s.stroke(line([316, 558], [266, 555]), { size: 11, taper: 4 });
  s.stroke(overlap(arc([240, 520], [21, 34], 0, 360, -12)), { size: 10 });
  s.stroke(overlap(arc([238, 592], [21, 34], 0, 360, 12)), { size: 10 });

  // Legs and feet.
  s.stroke(line([380, 662], [377, 734]), { size: 13 });
  s.stroke(line([482, 660], [489, 732]), { size: 13 });
  s.stroke(curve([[346, 744], [374, 739], [406, 744]]), { size: 13 });
  s.stroke(curve([[466, 742], [496, 737], [528, 742]]), { size: 13 });

  // Arms: one resting, one raising the lantern.
  s.stroke(curve([[318, 604], [298, 642], [306, 684]]), { size: 12 });
  s.stroke(curve([[546, 522], [610, 476], [664, 398]]), { size: 12 });

  // Lantern.
  s.stroke(arc([676, 422], [34, 30], 180, 360), { size: 9, taper: 6 });
  s.stroke(overlap(roundRect([676, 436], 92, 22, 8)), { size: 10, taper: 4 });
  s.fill(
    shape([
      [676, 466],
      [700, 500],
      [692, 530],
      [676, 536],
      [660, 530],
      [652, 500],
    ]),
    'accent',
  );
  s.stroke(overlap(roundRect([676, 502], 108, 112, 14)), { size: 12, seed: 14 });
  s.stroke(line([650, 452], [650, 552]), { size: 6, taper: 6 });
  s.stroke(line([702, 452], [702, 552]), { size: 6, taper: 6 });
  s.stroke(overlap(roundRect([676, 568], 122, 20, 8)), { size: 10, taper: 4 });

  // Glow.
  s.stroke(line([750, 468], [786, 448]), { size: 9, taper: 10 });
  s.stroke(line([758, 506], [800, 506]), { size: 9, taper: 10 });
  s.stroke(line([750, 544], [786, 564]), { size: 9, taper: 10 });

  return s.done();
}
