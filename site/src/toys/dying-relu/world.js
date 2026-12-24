// world.js · Toy 4.4's world: five practice laps, a purr that starts above a warmth, one helper.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dying-relu-gemini/): PURR_FLOOR, the purr graph's floor; a test checks that one
//   step at any rate on the slider, from any of the tour's helpers, keeps her guess above it.
//
// Practical: synthetic data. Siggy doesn't purr on a cold lap; above a warmth of 0.4 she purrs
// louder the warmer it gets (purr = 2 × (warmth − 0.4)). That's a hinge, the very shape one ReLU
// helper can draw, so a live helper can fit it exactly and a dead one can only draw a flat line.
// The helper learns from the five practice laps by gradient descent on the average ouch
// (purr.js). A new lap, when the learner adds one, gets Siggy's real purr at that warmth.
//   START      the tour's helper (every lap on the ramp to begin with)
//   CHALLENGE  a different helper, so no number from the tour carries over
//   KILL       the tour's one giant learning rate
// Philosophical: "dead" is a word about the helper and its examples together. The same helper
// can be quiet for these laps and wide awake for a warmer one, which is the whole point.

import { run, blame, step, onRamp } from "./purr.js";

export const truePurr = (warmth) => Math.max(0, 2 * (warmth - 0.4));
export const lap = (warmth) => ({ warmth, purr: truePurr(warmth) });
export const LAPS = [0.1, 0.3, 0.5, 0.7, 0.9].map(lap);

export const SHAPES = [
  { key: "relu", leak: 0, name: "ReLU" },
  { key: "leaky", leak: 0.1, name: "Leaky 0.1" },
  { key: "leaky01", leak: 0.01, name: "Leaky 0.01" },
];
export const leakOf = (key) => {
  const s = SHAPES.find((x) => x.key === key);
  if (!s) throw new Error(`dying-relu: no shape "${key}"`);
  return s.leak;
};

export const START = { w: 1, b: 0, v: 1, c: 0 };
export const CHALLENGE = { w: 1.5, b: -0.2, v: 0.8, c: 0.1 };
export const RATE = { min: 0.1, max: 10, step: 0.1, start: 0.5 };
export const KILL = 6;
export const TRAIN = 100; // one press of "Train" takes this many steps
export const WARMTH = { min: 0, max: 1.6, step: 0.01 };
export const TOTAL = { min: -1.5, max: 2 }; // totals past an edge are drawn at the edge, hollow
export const MAX_NEW = 3;
export const PURR_FLOOR = -1.8; // the purr graph's floor: below any guess one step can make (tested)

export { run, blame, step, onRamp };

/** Where a lap's total would land above zero: the warmths that would wake the helper. */
export function wakeZone(p, { min, max } = WARMTH) {
  if (p.w > 0) return { from: Math.max(min, -p.b / p.w), to: max, empty: -p.b / p.w >= max };
  if (p.w < 0) return { from: min, to: Math.min(max, -p.b / p.w), empty: -p.b / p.w <= min };
  return { from: min, to: max, empty: !(p.b > 0) };
}

export const train = (p, laps, leak, rate, n) => {
  for (let i = 0; i < n; i++) p = step(p, laps, leak, rate);
  return p;
};
/** The tour's dead helper: one giant step from the start. */
export const DEAD = step(START, LAPS, 0, KILL);
