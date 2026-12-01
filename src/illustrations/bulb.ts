import { Sketch, arc, curve, frame, line, overlap, polygon, polyline, roundRect, type Art, type Vec } from '../lib/ink';

/**
 * Request a feature — a light bulb at the moment an idea strikes: violet
 * glass with its filament glowing, a threaded base, and short rays all around.
 */
export default function bulb(): Art {
  const s = new Sketch(811);
  const rot = -8;
  const L = frame([500, 470], rot);

  // Rays, drawn first so nothing else is crossed by them.
  for (const deg of [-150, -115, -90, -65, -30, 0, 180]) {
    const a = (deg * Math.PI) / 180;
    const at = (r: number): Vec => L(Math.cos(a) * r, -40 + Math.sin(a) * r);
    s.stroke(line(at(268), at(338)), { size: 12, taper: [3, 8], wobble: 0.6 });
  }

  // The glass: a round top narrowing into a neck.
  const glass = curve(
    [L(-92, 168), L(-104, 104), L(-170, 30), L(-206, -60), L(-178, -168), L(-96, -232), L(0, -250), L(96, -232), L(178, -168), L(206, -60), L(170, 30), L(104, 104), L(92, 168)],
    { step: 6 },
  );
  s.fill(polygon(glass), 'accent');
  s.stroke(overlap(polyline([...glass, glass[0]]), 0.02), { size: 13, taper: [2, 2], seed: 5 });

  // Filament: two wires up from the neck and a coil between them.
  s.stroke(polyline([L(-40, 160), L(-46, 40), L(-66, -30)]), { size: 7, taper: 2, wobble: 0.6 });
  s.stroke(polyline([L(40, 160), L(46, 40), L(66, -30)]), { size: 7, taper: 2, wobble: 0.6 });
  s.stroke(curve([L(-66, -30), L(-44, -70), L(-22, -26), L(0, -70), L(22, -26), L(44, -70), L(66, -30)]), { size: 8, taper: 2, wobble: 0.5 });

  // The base: three threaded bands and the contact at the bottom.
  for (const [y, w] of [
    [196, 196],
    [246, 186],
    [294, 172],
  ] as const) {
    const band = roundRect(L(0, y), w, 52, 16, rot);
    s.fill(polygon(band), 'paper');
    s.stroke(overlap(band), { size: 10, taper: 2, seed: 20 + y });
  }
  const tip = arc(L(0, 330), [56, 32], 0, 180, rot);
  s.fill(polygon(tip), 'ink');

  return s.done();
}
