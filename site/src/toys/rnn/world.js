// world.js · Toy 8.1's world: sounds at the mouse hole, five tapes to remember, and the two knobs.
// v0.1 · 24DEC2026 · Flame Johnson (facts from research/toy-8-facts.md)
//
// Practical: the unit itself is rnn.js in the tape widget (one tanh unit, the same w, u and b at every step).
// Here are the sounds (a squeak is +1, a woof is -1, quiet is 0), the five tapes of the challenge, the slider
// ranges, the rule for when Siggy is sure, the tapes' check, and a few lessons of learning (gradient descent with
// the blame from rnn.js). tests/rnn.test.js holds every claim the page makes to these numbers.
// The mood (bias, b) is 0 throughout: the task is symmetric, squeak against woof, so it isn't needed, and two
// knobs are enough to learn what each one does. The page says so.
//
// Philosophical: the task is the smallest memory worth having. Remember the last thing that mattered, hold it
// through quiet, and let it go when something new matters more. A memory that can't hold is useless; a memory
// that can't let go is wrong.

import { run, blame } from "../../widgets/tape/rnn.js";

export const SOUNDS = {
  squeak: { kind: "squeak", x: 1, img: "/art/thing-mouse.webp", name: "a squeak" },
  woof: { kind: "woof", x: -1, img: "/art/thing-dog.webp", name: "a woof" },
  quiet: { kind: "quiet", x: 0, name: "quiet" },
};
const S = "squeak", W = "woof", Q = "quiet";

// Her memory counts as sure past ±0.5: near 1 she's sure the last noise was a squeak, near -1 a woof.
export const SURE = 0.5;
/** What she says from her last memory: "squeak", "woof" or "unsure". */
export const verdict = (h) => (h >= SURE ? "squeak" : h <= -SURE ? "woof" : "unsure");

export const TAPES = [
  { key: "long", title: "A squeak, then a long quiet", sounds: [S, Q, Q, Q, Q, Q, Q, Q], want: "squeak" },
  { key: "then-squeak", title: "A woof, then a squeak", sounds: [W, Q, Q, S, Q, Q, Q, Q], want: "squeak" },
  { key: "then-woof", title: "A squeak, then a woof", sounds: [S, Q, Q, Q, W, Q, Q, Q], want: "woof" },
  { key: "three", title: "Three squeaks, then a woof", sounds: [S, S, S, W, Q], want: "woof" },
  { key: "longer", title: "A woof, then an even longer quiet", sounds: [W, Q, Q, Q, Q, Q, Q, Q, Q, Q], want: "woof" },
];

export const RANGES = {
  w: { min: 0, max: 3, step: 0.05 },
  u: { min: 0, max: 4, step: 0.05 },
};
// Training's starting knobs, and how big a step downhill it takes per lesson (the learning rate).
export const LEARN = { start: { w: 0.5, u: 0.5 }, rate: 0.1 };

const xs = (tape) => tape.sounds.map((k) => SOUNDS[k].x);

/** One tape heard with knobs { w, u }: every step, and what she says at the end. */
export function hear(tape, knobs) {
  const steps = run({ w: knobs.w, u: knobs.u, b: 0 }, xs(tape));
  const says = verdict(steps[steps.length - 1].h);
  return { steps, says, right: says === tape.want };
}

/** How many of the five tapes a setting gets right. */
export const score = (knobs) => TAPES.filter((t) => hear(t, knobs).right).length;

/** One lesson of learning: every tape's blame, added up, and one step downhill for w and u.
 *  Targets: +1 for "squeak", -1 for "woof". Returns the new knobs, kept on the sliders' ranges. */
export function lesson(knobs, rate = LEARN.rate) {
  let gw = 0, gu = 0, ouch = 0;
  for (const t of TAPES) {
    const b = blame({ w: knobs.w, u: knobs.u, b: 0 }, xs(t), t.want === "squeak" ? 1 : -1);
    gw += b.w; gu += b.u; ouch += b.ouch;
  }
  const keep = (v, r) => Math.min(r.max, Math.max(r.min, Math.round(v * 100) / 100));
  return { w: keep(knobs.w - rate * gw, RANGES.w), u: keep(knobs.u - rate * gu, RANGES.u), ouch, gw, gu };
}

/** The total ouch over the five tapes at a setting. */
export function ouchAt(knobs) {
  return TAPES.reduce((s, t) => s + blame({ w: knobs.w, u: knobs.u, b: 0 }, xs(t), t.want === "squeak" ? 1 : -1).ouch, 0);
}

/** The blame on w from each copy of the unit, for one tape (they add up to w's blame for that tape). */
export function shares(tape, knobs) {
  const b = blame({ w: knobs.w, u: knobs.u, b: 0 }, xs(tape), tape.want === "squeak" ? 1 : -1);
  return { perCopy: b.perCopy, total: b.w, ouch: b.ouch };
}
