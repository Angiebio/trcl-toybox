// world.js · Toy 3.2's little world: things Siggy chases, naps on, or runs away from.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder) (v0.2: a near-tie has a ceiling too, TIE_MAX)
//
// Practical: a point is { x: [moves, loud], c } with c = 0 nap on it, 1 chase it, 2 run away.
// (Kinds 0 and 1 keep the plane's usual purple square and orange circle; kind 2 is a green
// triangle.) Still and quiet things are for napping, moving and quiet ones for chasing, loud ones
// for running away from, so three straight borders can sort them, meeting near the middle.
// The nap things are spread wide enough that a fingertip can land inside their rubber band without
// grabbing one of them (the "no island" challenge needs that on a phone).
// The training settings (rate, a small penalty on big pulls, what "solved" means) are the ones
// the toy uses and the page prints; tests/multiclass.test.js replays them.
// Philosophical: a cat's whole decision theory in three verbs. The math is the same three times
// over: one score per kind, and the biggest one wins.

import { makeClassifier, step, mistakes, ouch, shares, scores } from "../../widgets/plane/softmax.js";

export const AXES = {
  x: { label: "how much it moves", low: "still", high: "zooms" },
  y: { label: "how loud it is", low: "silent", high: "loud" },
};
/** One name per kind, in kind order: 0, 1, 2. */
export const NAMES = ["nap on it", "chase it", "run away"];
export const SHORT = ["nap", "chase", "run"];

export const POINTS = [
  { x: [0.08, 0.1], c: 0, key: "box", name: "a cardboard box" },
  { x: [0.3, 0.24], c: 0, key: "cushion", name: "a cushion" },
  { x: [0.1, 0.38], c: 0 },
  { x: [0.4, 0.06], c: 0 },
  { x: [0.68, 0.24], c: 1, key: "mouse", name: "the toy mouse" },
  { x: [0.56, 0.08], c: 1, key: "feather", name: "the feather wand" },
  { x: [0.9, 0.08], c: 1, key: "laser", name: "the laser pointer" },
  { x: [0.82, 0.34], c: 1 },
  { x: [0.48, 0.88], c: 2, key: "dog", name: "the big dog next door" },
  { x: [0.76, 0.8], c: 2, key: "vacuum", name: "the robot vacuum" },
  { x: [0.9, 0.56], c: 2, key: "bee", name: "a bee" },
  { x: [0.24, 0.72], c: 2 },
];

/** Softmax training: step size, penalty on big pulls (λ/2 per pull, squared), and "solved". */
export const NET = { rate: 2, lambda: 0.001 };
export const SOLVED_LOSS = 0.15;
/** "Watch it fail": steps of softmax training after the points stop changing. */
export const WATCH_STEPS = 300;
/**
 * The three-way tie: every kind's share at least this, at one spot. (Exactly where the three
 * borders meet, each kind gets a third; "at least a quarter" leaves a spot about 0.03 across, small
 * but findable by dragging the probe. At 0.3 it would be under a hundredth: too fiddly on a phone.)
 */
export const TIE = 0.25;
/** …and no kind more than this, so 50% / 25% / 25% (a clear winner) doesn't count (GPT's review). */
export const TIE_MAX = 0.4;

/** Train softmax from zeros until solved (or give up); returns { solved, steps, c }. */
export function trainSoftmax(points, { rate = NET.rate, lambda = NET.lambda, patience = 5000 } = {}) {
  const c = makeClassifier(3);
  for (let t = 1; t <= patience; t++) {
    step(c, points, rate, lambda);
    const avg = points.reduce((s, p) => s + ouch(c, p), 0) / points.length;
    if (mistakes(c, points) === 0 && avg < SOLVED_LOSS) return { solved: true, steps: t, c };
  }
  return { solved: false, steps: patience, c };
}

/**
 * Where all three scores tie, if it's on the map: solve s0 = s1 = s2 (two straight lines meeting).
 * Returns [x, y] or null (parallel borders, or a meeting point off the map).
 */
export function junction(c) {
  // (w0 - w1)·x = b1 - b0 and (w0 - w2)·x = b2 - b0
  const a = [c.w[0][0] - c.w[1][0], c.w[0][1] - c.w[1][1]], r1 = c.b[1] - c.b[0];
  const d = [c.w[0][0] - c.w[2][0], c.w[0][1] - c.w[2][1]], r2 = c.b[2] - c.b[0];
  const det = a[0] * d[1] - a[1] * d[0];
  if (Math.abs(det) < 1e-12) return null;
  const x = [(r1 * d[1] - a[1] * r2) / det, (a[0] * r2 - r1 * d[0]) / det];
  return x[0] >= 0 && x[0] <= 1 && x[1] >= 0 && x[1] <= 1 ? x : null;
}

/**
 * Shares as percentages for display, rounded so they add up to exactly 100.0 (largest remainder),
 * each a string; a share above zero that would round to 0.0 shows as "<0.1".
 */
export function percents(q) {
  const raw = q.map((v) => v * 1000);
  const base = raw.map(Math.floor);
  let left = 1000 - base.reduce((s, v) => s + v, 0);
  const order = raw.map((v, i) => [v - Math.floor(v), i]).sort((u, v) => v[0] - u[0]);
  for (const [, i] of order) { if (left <= 0) break; base[i]++; left--; }
  return base.map((v, i) => (v === 0 && q[i] > 0 ? "<0.1" : (v / 10).toFixed(1)));
}

export { shares, scores };
