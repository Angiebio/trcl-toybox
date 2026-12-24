// world.js · Toy 1.2's little world: the map's two features, the things on it, and Siggy's first guess.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: a point is { x: [wiggle, size], c } with c = 1 for a toy. Things with a `key` are
// drawn with their picture (/art/thing-<key>.webp, the same things as Toy 1.1). The starting line
// is backwards on purpose ("big things are toys"), so training has work to do.
//   v0.2 (outside reviews): the starting pulls are 3× stronger (same line), so a nudge of 0.5 moves
//   the line a little instead of throwing it off the map (Gemini: 7 of 14 nudges went off-map;
//   now none do); the not-toy that sat exactly on the first line moved up a hair, so step 2's
//   count is 9 points on the wrong side, no ties; GAP0 is the street the squeeze halves.
// settle() replays the perceptron from that start; the page prints its count.
// Philosophical: synthetic data, and honestly so. Two features are enough to see a line learn;
// they're also few enough that a learner can break it with one well-placed toy.

import { pass } from "../../widgets/plane/perceptron.js";
import { widestGap } from "../../widgets/plane/lines.js";

export const AXES = {
  x: { label: "how much it wiggles", low: "still", high: "wiggly" },
  y: { label: "how big it is", low: "tiny", high: "huge" },
};
export const NAMES = ["not a toy", "a toy"];

export const POINTS = [
  { x: [0.84, 0.14], c: 1, key: "mouse", name: "the toy mouse" },
  { x: [0.92, 0.3], c: 1, key: "feather", name: "the feather wand" },
  { x: [0.7, 0.2], c: 1 },
  { x: [0.78, 0.42], c: 1 },
  { x: [0.62, 0.08], c: 1 },
  { x: [0.16, 0.22], c: 0, key: "sock", name: "a sock" },
  { x: [0.58, 0.68], c: 0, key: "vacuum", name: "the robot vacuum" },
  { x: [0.4, 0.92], c: 0, key: "dog", name: "the big dog next door" },
  { x: [0.3, 0.56], c: 0 },
  { x: [0.18, 0.72], c: 0 },
  { x: [0.46, 0.38], c: 0 },
];

/** Siggy's first guess: "big things are toys" (size above one half). Backwards. */
export const START = { w: [0, 3], b: -1.5 };
/** The nudge size (the learning rate, α). */
export const RATE = 0.5;

/** How many rounds a learner must watch a never-settling line for the "break it" challenge. */
export const BREAK_ROUNDS = 3;
/** The widest empty street between toys and not-toys on the starting map (the squeeze halves it). */
export const GAP0 = widestGap(POINTS);
/** "Squeeze the gap": the street must be at most this fraction of GAP0. */
export const SQUEEZE = 0.5;

/**
 * Replay the perceptron from START on these points until a whole round passes with no mistakes.
 * Returns { settled, nudges, rounds }. Gives up after `cap` rounds (then settled is false).
 */
export function settle(points, { start = START, rate = RATE, bias = true, cap = 3000 } = {}) {
  const line = { w: [...start.w], b: bias ? start.b : 0, bias };
  let nudges = 0;
  for (let rounds = 1; rounds <= cap; rounds++) {
    const n = pass(line, points, rate);
    nudges += n;
    if (n === 0) return { settled: true, nudges, rounds, line };
  }
  return { settled: false, nudges, rounds: cap, line };
}
