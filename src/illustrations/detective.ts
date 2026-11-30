import { Sketch, arc, blob, curve, ink, overlap, shape, type Art, type Vec } from '../lib/ink';

/**
 * Brand mark — Sherlock Holmes's deerstalker above his pipe.
 * Parts (for the hover in Brand.astro): `hat`, `pipe`, and `smoke`, which is
 * floating: hidden until the pipe puffs.
 */
export default function detective(): Art {
  const s = new Sketch(221);

  // The deerstalker in profile; its front peak faces right, towards the name.
  s.part('hat');
  const dome: Vec[] = [
    [232, 492],
    [244, 392],
    [298, 300],
    [384, 240],
    [488, 222],
    [590, 244],
    [668, 306],
    [716, 394],
    [728, 492],
  ];
  const back: Vec[] = [
    [268, 470],
    [180, 488],
    [112, 526],
    [126, 552],
    [216, 534],
    [282, 508],
  ];
  const front: Vec[] = [
    [690, 470],
    [790, 482],
    [878, 518],
    [866, 546],
    [768, 532],
    [676, 508],
  ];
  s.fill(shape([...dome, [600, 506], [480, 512], [360, 506]]), 'accent');
  s.fill(shape(back), 'accent');
  s.fill(shape(front), 'accent');
  s.stroke(curve(dome), { size: 34, taper: 6, seed: 3 });
  s.stroke(curve([[222, 494], [480, 514], [738, 494]]), { size: 30, taper: 4, seed: 5 });
  s.stroke(overlap(curve(back, { closed: true })), { size: 26, taper: 4, seed: 7 });
  s.stroke(overlap(curve(front, { closed: true })), { size: 26, taper: 4, seed: 9 });
  // Faint panel seams for the tweed's shape, a firm centre seam, and the ear-flap bow.
  s.fill(ink(curve([[318, 290], [352, 396], [360, 500]]), { size: 12, taper: 20, seed: 13 }), 'soft');
  s.fill(ink(curve([[652, 292], [612, 398], [602, 502]]), { size: 12, taper: 20, seed: 15 }), 'soft');
  s.fill(ink(curve([[252, 404], [480, 382], [708, 404]]), { size: 12, taper: 20, seed: 17 }), 'soft');
  s.stroke(curve([[488, 230], [470, 340], [476, 500]]), { size: 16, taper: 10 });
  s.stroke(overlap(arc([440, 200], [46, 26], 0, 360, -16)), { size: 15, taper: 4 });
  s.stroke(overlap(arc([532, 198], [46, 26], 0, 360, 16)), { size: 15, taper: 4 });
  s.dot([486, 212], 17);

  // A bent pipe: stem from the left, bowl on the right.
  s.part('pipe');
  s.stroke(curve([[238, 744], [340, 740], [452, 752], [552, 776], [622, 796]]), {
    size: 40,
    taper: [8, 0],
    thinning: 0.2,
  });
  s.stroke(curve([[226, 732], [244, 742], [262, 756]]), { size: 30, taper: 4 });
  const bowl: Vec[] = [
    [602, 676],
    [606, 764],
    [640, 840],
    [700, 872],
    [760, 846],
    [790, 764],
    [786, 676],
  ];
  s.fill(shape([...bowl, [694, 690]]), 'ink');
  s.fill(blob([694, 676], [96, 24], { seed: 6, jitter: 0.02, count: 14 }), 'accent');
  s.stroke(overlap(arc([694, 676], [98, 26], 0, 360)), { size: 18, taper: 4 });

  // Smoke, shown only while the pipe puffs.
  s.part('smoke', { floating: true });
  s.stroke(curve([[700, 640], [724, 598], [702, 556], [730, 514], [770, 486]]), { size: 16, taper: [6, 18] });
  s.stroke(overlap(arc([826, 456], 26, 0, 360)), { size: 11, taper: 4 });

  return s.done();
}
