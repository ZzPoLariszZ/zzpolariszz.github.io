import { Sketch, arc, frame, line, overlap, polygon, polyline, roundRect, type Art } from '../lib/ink';
import { shave } from './snowflake-mark';

/**
 * Video tutorials — a player window: a thin title bar, a big violet play
 * button on the screen, and a scrub bar with its playhead underneath.
 */
export default function player(): Art {
  const s = new Sketch(947);
  const rot = -2;
  const P = frame([500, 500], rot);

  const win = roundRect([500, 500], 720, 540, 34, rot);
  s.fill(polygon(win), 'paper');
  s.stroke(overlap(win), { size: 13, seed: 4 });

  // Title bar: three buttons and a rule.
  for (const x of [-312, -274, -236]) s.stroke(overlap(arc(P(x, -233), 11, 0, 360)), { size: 7, taper: 2, wobble: 0 });
  s.stroke(line(P(-358, -198), P(358, -198)), { size: 9, taper: [3, 3] });

  // Screen.
  const screen = roundRect(P(0, -22), 652, 300, 14, rot);
  s.fill(polygon(screen), 'soft');
  s.stroke(overlap(screen), { size: 8, taper: 6, seed: 7 });

  // Play button.
  const tri = [P(-64, -138), P(124, -22), P(-64, 94)];
  const round = shave(shave(tri, 0.06), 0.25);
  s.fill(polygon(round), 'accent');
  s.stroke(overlap(polyline([...round, round[0]]), 0.04), { size: 12, taper: [2, 2], seed: 9 });

  // Scrub bar: the part already watched is inked in, then the playhead.
  const [from, head, to] = [-300, -70, 300];
  s.stroke(line(P(head, 196), P(to, 196)), { size: 6, taper: [2, 6], wobble: 0.4 });
  s.stroke(line(P(from, 196), P(head, 196)), { size: 14, taper: [4, 2], thinning: 0.2, wobble: 0.4 });
  s.fill(polygon(arc(P(head, 196), 22, 0, 360)), 'paper');
  s.stroke(overlap(arc(P(head, 196), 22, 0, 360)), { size: 9, taper: 2 });

  return s.done();
}
