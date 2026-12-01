import { Sketch, curve, frame, line, overlap, polygon, polyline, roundRect, type Art } from '../lib/ink';

/**
 * Local API — a plug and a socket, each on its cable, about to meet. The plug
 * is clay.
 */
export default function plug(): Art {
  const s = new Sketch(463);
  const rot = -20;
  const F = frame([500, 500], rot);
  const box = (x: number, y: number, w: number, h: number, r: number) => roundRect(F(x, y), w, h, r, rot);
  const cable = { size: 20, taper: [4, 50] as [number, number], thinning: 0.2, wobble: 1.6 };

  // Cables first, so the boots cover their ends; both hang down out of the way.
  s.stroke(curve([F(-330, 0), F(-380, 12), F(-404, 80), F(-372, 170), F(-300, 236)]), cable);
  s.stroke(curve([F(380, 0), F(428, -8), F(462, 50), F(448, 150), F(400, 226)]), cable);

  // Plug: boot, prongs and body.
  const plugBoot = [F(-250, -42), F(-334, -26), F(-334, 26), F(-250, 42)];
  s.fill(polygon(plugBoot), 'paper');
  s.stroke(overlap(polyline([...plugBoot, plugBoot[0]])), { size: 10, taper: 2 });
  s.stroke(line(F(-300, -31), F(-300, 31)), { size: 6, taper: 2 });
  for (const y of [-38, 38]) {
    const prong = box(-34, y, 116, 28, 7);
    s.fill(polygon(prong), 'paper');
    s.stroke(overlap(prong), { size: 10, taper: 2 });
  }
  const plugBody = box(-168, 0, 190, 164, 34);
  s.fill(polygon(plugBody), 'accent');
  s.stroke(overlap(plugBody), { size: 14, seed: 7 });
  s.stroke(line(F(-196, -46), F(-196, 46)), { size: 8, taper: 4 });
  s.stroke(line(F(-164, -46), F(-164, 46)), { size: 8, taper: 4 });

  // Socket: boot, then the body with two slots facing the prongs.
  const socketBoot = [F(296, -42), F(380, -26), F(380, 26), F(296, 42)];
  s.fill(polygon(socketBoot), 'paper');
  s.stroke(overlap(polyline([...socketBoot, socketBoot[0]])), { size: 10, taper: 2 });
  s.stroke(line(F(346, -31), F(346, 31)), { size: 6, taper: 2 });
  const socketBody = box(200, 0, 200, 184, 34);
  s.fill(polygon(socketBody), 'paper');
  s.stroke(overlap(socketBody), { size: 14, seed: 11 });
  for (const y of [-38, 38]) s.fill(polygon(box(124, y, 46, 30, 5)), 'ink');

  // A spark of anticipation over the gap.
  for (const [x0, y0, x1, y1] of [
    [62, -112, 62, -158],
    [26, -104, 4, -140],
    [98, -104, 120, -140],
  ] as const) {
    s.stroke(line(F(x0, y0), F(x1, y1)), { size: 9, taper: [2, 8] });
  }

  return s.done();
}
