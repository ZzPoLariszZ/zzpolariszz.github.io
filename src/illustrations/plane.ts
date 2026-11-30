import { Sketch, curve, dashes, polygon, polyline, type Art, type Vec } from '../lib/ink';

/** Not found — a paper plane that looped off course. */
export default function plane(): Art {
  const s = new Sketch(181);

  const trail: Vec[] = [
    [150, 800],
    [260, 720],
    [360, 690],
    [420, 610],
    [376, 530],
    [300, 560],
    [312, 640],
    [420, 660],
    [540, 560],
    [600, 460],
  ];
  for (const dash of dashes(curve(trail), 28, 22)) s.stroke(dash, { size: 9, taper: 4, pressure: 0.5 });

  const nose: Vec = [836, 236];
  const wingA: Vec = [568, 330];
  const fold: Vec = [668, 380];
  const wingB: Vec = [700, 486];
  const keel: Vec = [636, 432];

  s.fill(polygon([nose, wingA, fold]), 'paper');
  s.fill(polygon([nose, fold, wingB]), 'accent');
  s.fill(polygon([fold, keel, wingB]), 'paper');
  s.stroke(polyline([fold, nose, wingA, fold, wingB, nose]), { size: 12, taper: 3 });
  s.stroke(polyline([fold, keel, wingB]), { size: 10, taper: 3 });

  return s.done();
}
