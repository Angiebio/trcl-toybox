// world.js · Toy 8.4's world: forty steps of rustling grass, a squeak or a woof to carry across them, and the
// three gates on Siggy's memory belt.
// v0.1 · 24DEC2026 · Flame Johnson (facts from research/toy-8-facts.md)
//
// Practical: the cell is lstm.js in the tape widget. A squeak is +1, a woof -1, and a rustle a small value
// (from -0.3 to 0.3) that leans one way on each tape, so a write gate left open lets the rustles pile up and drag
// the memory off. Each gate is set by two dials, how open it is on a squeak or woof and how open on a rustle
// (the show gate by one). That is exactly what a real gate neuron with one input, "is this a squeak or a woof?",
// could produce (sigma of weight × 1 + bias, or sigma of the bias alone); the page says so. Here are the tapes,
// the dials' ranges, the tour's start, the "sure" rule and the checks the page and tests share.
//
// Philosophical: Toy 8.3 ended on a trap: a memory that holds steady is one learning can't reach. The belt is
// the way out. Along it, the only thing a step does to the signal is multiply it by keep, so keep at 1 carries
// both the memory and the learning signal, unchanged, as far as you like.

import { runCell, backCell } from "../../widgets/tape/lstm.js";

export const U = 2; // how strongly a sound becomes something to write: tanh(2 × sound)
export const SURE = 0.5;
/** What she says from her last answer: "squeak", "woof" or "unsure". */
export const verdict = (h) => (h >= SURE ? "squeak" : h <= -SURE ? "woof" : "unsure");
export const isSound = (x) => Math.abs(x) === 1; // a squeak or a woof; anything else is a rustle

// The rustles: a fixed little pattern that leans negative (or, flipped, positive), so on every tape they lean
// against the memory she should keep.
const R = [-0.3, -0.2, 0.1, -0.3, -0.1, -0.2, 0.2, -0.3, -0.2, -0.1];
const rustles = (n, from, sign) => Array.from({ length: n }, (_, j) => sign * R[(j + from) % R.length]);
export const TAPES = [
  { key: "squeak", title: "A squeak, then 39 rustles", sounds: [1, ...rustles(39, 0, 1)], want: "squeak" },
  { key: "woof", title: "A woof, then 39 rustles", sounds: [-1, ...rustles(39, 3, -1)], want: "woof" },
  { key: "then-woof", title: "A squeak, then a woof at step 20", sounds: [1, ...rustles(18, 1, 1), -1, ...rustles(20, 5, -1)], want: "woof" },
  { key: "then-squeak", title: "A woof, then a squeak at step 12", sounds: [-1, ...rustles(10, 2, -1), 1, ...rustles(28, 4, 1)], want: "squeak" },
  { key: "twice", title: "A squeak, and another at step 16", sounds: [1, ...rustles(14, 6, 1), 1, ...rustles(24, 7, 1)], want: "squeak" },
];

export const DIALS = ["kS", "kR", "wS", "wR", "o"];
export const DIAL_RANGE = { min: 0, max: 1, step: 0.05 };
export const DIAL_NAMES = {
  kS: "keep, on a squeak or woof", kR: "keep, on a rustle", wS: "write, on a squeak or woof", wR: "write, on a rustle", o: "show",
};
// The tour starts with every gate half open.
export const HALF = { kS: 0.5, kR: 0.5, wS: 0.5, wR: 0.5, o: 0.5 };

/** The gates for one sound, from the dials. */
export const gatesFrom = (d) => (x) => (isSound(x) ? { f: d.kS, i: d.wS, o: d.o } : { f: d.kR, i: d.wR, o: d.o });

/** One tape heard with the dials: every step, the belt sensitivities, and what she says at the end. */
export function hear(tape, d) {
  const steps = runCell(gatesFrom(d), tape.sounds, { u: U });
  const bk = backCell(steps, { u: U });
  const says = verdict(steps[steps.length - 1].h);
  return { steps, ...bk, says, right: says === tape.want };
}

// Every setting of the five dials, tried (21⁵ of them): this many solve all five tapes. Counting takes a while, so
// the number is written here and tests/lstm.test.js recounts it with countSolutions() in guide.js.
export const SOLUTION_COUNT = { solutions: 188, settings: 4084101 };

/** How many of the five tapes a setting of the dials gets right. */
export const score = (d) => TAPES.filter((t) => hear(t, d).right).length;
/** Whether a setting gets every tape right (stops at the first wrong one, for the big count). */
export const allRight = (d) => TAPES.every((t) => hear(t, d).right);
