import { Sketch, arc, line, overlap, polar, polygon, roundRect, stadium, type Art, type Vec } from '../lib/ink';

/**
 * Your words never leave your vault — a heavy safe, its door shut: hinges and
 * bolts down one side, a spoked handle, and a violet combination dial.
 */
export default function vault(): Art {
  const s = new Sketch(613);
  const c: Vec = [500, 486];

  // Feet, then the body: a thick rounded square.
  for (const x of [-196, 196]) {
    const foot = roundRect([c[0] + x, c[1] + 318], 92, 50, 10);
    s.fill(polygon(foot), 'paper');
    s.stroke(overlap(foot), { size: 11, taper: 2 });
  }
  const body = roundRect(c, 620, 600, 60);
  s.fill(polygon(body), 'paper');
  s.fill(polygon(body), 'soft');
  s.stroke(overlap(body), { size: 14, seed: 3 });

  // The door.
  const d: Vec = [c[0] + 14, c[1]];
  const door = roundRect(d, 508, 488, 34);
  s.fill(polygon(door), 'paper');
  s.stroke(overlap(door), { size: 11, seed: 5 });
  for (const [x, y] of [
    [-218, -208],
    [218, -208],
    [218, 208],
    [-218, 208],
  ] as const) {
    s.dot([d[0] + x, d[1] + y], 9);
  }

  // Hinges on the left edge of the door, each held by a bolt.
  for (const y of [-142, 142]) {
    const hinge = stadium([d[0] - 254, d[1] + y], 40, 20, 90);
    s.fill(polygon(hinge), 'paper');
    s.stroke(overlap(hinge), { size: 10, taper: 2 });
    s.dot([d[0] - 254, d[1] + y], 7);
  }

  // Combination dial: a ring of ticks, the grip, and the index mark above it.
  const dial: Vec = [d[0] - 96, d[1] + 4];
  const R = 106;
  s.fill(polygon(arc(dial, R, 0, 360)), 'accent');
  s.stroke(overlap(arc(dial, R, -90, 270)), { size: 12, seed: 7 });
  for (let i = 0; i < 24; i++) {
    const a = -90 + i * 15;
    s.stroke(line(polar(dial, R - 10, a), polar(dial, R - (i % 6 === 0 ? 36 : 24), a)), {
      size: 5,
      taper: [0, 2],
      wobble: 0,
    });
  }
  s.fill(polygon(arc(dial, 46, 0, 360)), 'paper');
  s.stroke(overlap(arc(dial, 46, -90, 270)), { size: 10 });
  s.stroke(line(polar(dial, 30, -90), polar(dial, 10, -90)), { size: 7, taper: 2 });
  s.fill(
    polygon([
      [dial[0] - 14, dial[1] - R - 40],
      [dial[0] + 14, dial[1] - R - 40],
      [dial[0], dial[1] - R - 14],
    ]),
    'ink',
  );

  // Spoked handle: three solid bars with ball ends, on a big hub.
  const hub: Vec = [d[0] + 146, d[1] + 4];
  for (const a of [-90, 30, 150]) {
    const spoke = stadium(polar(hub, 48, a), 34, 12, a);
    s.fill(polygon(spoke), 'paper');
    s.stroke(overlap(spoke), { size: 9, taper: 2 });
    const knob = polar(hub, 92, a);
    s.fill(polygon(arc(knob, 22, 0, 360)), 'paper');
    s.stroke(overlap(arc(knob, 22, 0, 360)), { size: 10, taper: 2 });
  }
  s.fill(polygon(arc(hub, 38, 0, 360)), 'paper');
  s.stroke(overlap(arc(hub, 38, 0, 360)), { size: 11, taper: 2 });
  s.dot(hub, 12);

  return s.done();
}
