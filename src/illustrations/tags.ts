import { Sketch, arc, curve, frame, line, overlap, polygon, polyline, type Art, type Vec } from '../lib/ink';

/**
 * Changelog — two luggage tags on their strings, the way each release is
 * tagged: an older one behind, and the newest in front, in violet, with the
 * notes of what changed written on it.
 */
export default function tags(): Art {
  const s = new Sketch(389);

  const tag = (c: Vec, rot: number, tone: 'paper' | 'accent', lines: number[], seed: number) => {
    const T = frame(c, rot);
    const outline = [T(-150, -120), T(250, -120), T(250, 120), T(-150, 120), T(-250, 46), T(-250, -46)];
    // The string first, from the hole up and out of the tag.
    s.stroke(curve([T(-196, 0), T(-262, -40), T(-330, -150), T(-318, -250)]), { size: 7, taper: [2, 20], wobble: 1.2 });
    s.fill(polygon(outline), tone);
    s.stroke(overlap(polyline([...outline, outline[0]]), 0.04), { size: 12, taper: [2, 2], seed });
    const hole = arc(T(-188, 0), 24, 0, 360);
    s.fill(polygon(hole), 'paper');
    s.stroke(overlap(hole), { size: 8, taper: 2 });
    lines.forEach((length, i) => {
      const y = -50 + i * 50;
      s.stroke(line(T(-100, y), T(-100 + length, y)), { size: 9, taper: 6, wobble: 1 });
    });
  };

  tag([430, 380], -16, 'paper', [230, 170], 5);
  tag([560, 600], 9, 'accent', [260, 200, 130], 9);

  return s.done();
}
