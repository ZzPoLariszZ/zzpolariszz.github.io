import { Sketch, arc, blob, line, overlap, polar, stadium, type Art, type Vec } from '../lib/ink';

/** Blockchain Forensics — a magnifying glass held over a short chain. */
export default function forensics(): Art {
  const s = new Sketch(11);
  const axis = -35;
  const along = (k: number): Vec => polar([318, 664], k, axis);
  const lens: Vec = [604, 412];

  // Clay wash inside the lens, slightly off-register.
  s.fill(blob([614, 422], 146, { seed: 4, jitter: 0.03, count: 14 }), 'accent');

  // Chain: wide — narrow — wide.
  s.stroke(overlap(stadium(along(0), 98, 74, axis)), { size: 15, seed: 3 });
  s.stroke(overlap(stadium(along(186), 112, 32, axis)), { size: 13, seed: 8 });
  s.stroke(overlap(stadium(along(372), 98, 74, axis)), { size: 15, seed: 5 });

  // Lens rim and a small glint.
  s.stroke(overlap(arc(lens, 166, -100, 262)), { size: 19, seed: 21 });
  s.stroke(arc(lens, 118, 196, 244), { size: 9, taper: 14 });

  // Collar and handle.
  const dir = 45;
  const rim = polar(lens, 166, dir);
  s.stroke(line(polar(rim, 8, dir), polar(rim, 46, dir)), { size: 26, taper: 0, thinning: 0.2 });
  s.stroke(line(polar(rim, 50, dir), polar(rim, 222, dir)), { size: 40, taper: [4, 12], thinning: 0.25 });

  return s.done();
}
