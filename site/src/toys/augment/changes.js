// changes.js: the changes behind "Same Cat, New Angle", and the
// lessons that use them. This is the real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.2, GPT's review: lessons and dice from separate streams;
// what a nudge after a turn can lose, said.)
//
// A picture is 20 x 20 numbers, row by row from the top left
// (0 = paper, 1 = full ink). Every change makes a new picture
// and leaves the old one alone. The network is in cnn.js.

import { makeNet, makeCoach, study, look } from
  "../../widgets/pixels/cnn.js";
import { seeded } from "../../widgets/fit/rng.js";

export const SIZE = 20;

// Slide everything dx squares right and dy squares down.
// Paper slides in. The digits have 2 squares of paper all
// round, so nudging a digit as written by 2 or less never
// loses ink (a turned digit can reach the edge, and lose a
// little).
export function nudge(img, dx, dy) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const r0 = r - dy, c0 = c - dx;
      if (r0 >= 0 && r0 < SIZE && c0 >= 0 && c0 < SIZE) {
        out[r * SIZE + c] = img[r0 * SIZE + c0];
      }
    }
  }
  return out;
}

// Left becomes right, like a mirror.
export function mirror(img) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      out[r * SIZE + c] = img[r * SIZE + SIZE - 1 - c];
    }
  }
  return out;
}

// Turned halfway round: the squares, read backward.
export const upsideDown = (img) => Float64Array.from(img).reverse();

// Turned `deg` degrees about the middle. Each new square takes
// a blend of the four old squares nearest the spot it came from.
export function turn(img, deg) {
  const out = new Float64Array(SIZE * SIZE);
  const t = (deg * Math.PI) / 180, cos = Math.cos(t), sin = Math.sin(t);
  const mid = SIZE / 2;
  const at = (r, c) =>
    r < 0 || c < 0 || r >= SIZE || c >= SIZE ? 0 : img[r * SIZE + c];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const x = c + 0.5 - mid, y = r + 0.5 - mid;
      const sx = cos * x + sin * y + mid - 0.5;
      const sy = -sin * x + cos * y + mid - 0.5;
      const c0 = Math.floor(sx), r0 = Math.floor(sy);
      const fx = sx - c0, fy = sy - r0;
      out[r * SIZE + c] =
        at(r0, c0) * (1 - fx) * (1 - fy) + at(r0, c0 + 1) * fx * (1 - fy) +
        at(r0 + 1, c0) * (1 - fx) * fy + at(r0 + 1, c0 + 1) * fx * fy;
    }
  }
  return out;
}

// The changes you can allow. Each time a lesson comes up, each
// allowed change rolls its own dice, so the network sees a
// fresh version of the lesson almost every time.
export const CHANGES = {
  turns: { name: "Small turns", roll: (img, rand) =>
    turn(img, -15 + 30 * rand()) },          // up to 15 degrees
  mirror: { name: "Mirror", roll: (img, rand) =>
    (rand() < 0.5 ? mirror(img) : img) },     // half the time
  upside: { name: "Upside down", roll: (img, rand) =>
    (rand() < 0.5 ? upsideDown(img) : img) }, // half the time
  sideways: { name: "Nudge sideways", roll: (img, rand) =>
    nudge(img, Math.floor(5 * rand()) - 2, 0) }, // -2 to 2
  updown: { name: "Nudge up and down", roll: (img, rand) =>
    nudge(img, 0, Math.floor(5 * rand()) - 2) },
};

// One version of a lesson, with the allowed changes applied in
// this order: turn, mirror, upside down, then the nudges.
export function vary(img, allowed, rand) {
  let out = img;
  for (const key of Object.keys(CHANGES)) {
    if (allowed.includes(key)) out = CHANGES[key].roll(out, rand);
  }
  return out;
}

// Teach a new network from the lessons: `steps` times, pick 20
// lessons at random, vary each, and study them. The step size
// shrinks from 0.01 to 0.0005 along the way (Toy 2.4), so the
// last lessons fine-tune instead of shoving.
// The run number seeds two separate streams of chance: one for
// the starting numbers and the order of the lessons, one for
// the changes' dice. So run 3 of any recipe starts from the
// same numbers and meets the same lessons in the same order;
// only the changes differ, and run 3 is the same everywhere.
export const STEPS = 1200, BATCH = 20, FILTERS = 4;
export function* teach(lessons, allowed, run, steps = STEPS) {
  const rand = seeded(9400 + run), dice = seeded(94000 + run);
  const net = makeNet({ size: SIZE, filters: FILTERS, rand });
  const coach = makeCoach(net);
  for (let s = 1; s <= steps; s++) {
    coach.rate = 0.01 * 0.05 ** (s / steps);
    const imgs = [], digits = [];
    for (let n = 0; n < BATCH; n++) {
      const lesson = lessons[Math.floor(rand() * lessons.length)];
      imgs.push(vary(lesson.img, allowed, dice));
      digits.push(lesson.digit);
    }
    study(net, coach, imgs, digits);
    if (s % 50 === 0 || s === steps) yield { step: s, net };
  }
  return net;
}

// The test: every test digit nudged by every (dx, dy) from -2 to
// 2. right[dy + 2][dx + 2] counts the digits read right there;
// `mixups[d][e]` counts digit d read as e, as written (0, 0).
// (teach and test pause now and then, so the page can show how
// far along they are: `done` drains one in a single go.)
export function* test(net, digits) {
  const right = [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]);
  const mixups = [...Array(10)].map(() => Array(10).fill(0));
  let seen = 0;
  for (const { img, digit } of digits) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const { guess } = look(net, nudge(img, dx, dy));
        if (guess === digit) right[dy + 2][dx + 2]++;
        if (dx === 0 && dy === 0) mixups[digit][guess]++;
      }
    }
    if (++seen % 50 === 0) yield { seen };
  }
  return { right, mixups, n: digits.length };
}

export function done(walk) {
  let r = walk.next();
  while (!r.done) r = walk.next();
  return r.value;
}
