// world.js · Toy 4.8's little world: twelve things, six at a time, a neuron in the middle of a
// network whose totals drift as the layers before her learn, and the next neuron that reads them.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//
// Practical: each thing has a `base`, what the layers before Siggy make of it. Her total for a thing
// is stretch × base + shift, where (stretch, shift) is the layers before her at this moment of
// training. "The layers before her learn" moves to the next MOMENT; "New batch" draws a different
// six things (seeded, so a replay is the same). The page, the bench, the guide and the tests all
// read this file, and every narration number is checked in tests/batchnorm.test.js.
// The next neuron reads whatever Siggy passes on through a sigmoid. "Tells apart" counts how many
// different answers it gives, printed to two decimals as on screen: a saturated neuron prints 1.00
// for everything, and then it can't tell the things apart however different their totals are.
// Philosophical: nobody in a deep network stands on solid ground. Every layer's numbers depend on
// the layers before it, which are learning too. Batch norm is a floor that stays level.

import { batchStats, batchNorm, normalize, sigmoid, updateRunning, freshRunning, EPS } from "../../widgets/bars/batchnorm.js";
import { seeded } from "../../widgets/plane/mlp.js";

export const POOL = [
  { key: "mouse", label: "mouse", base: 1.1 },
  { key: "feather", label: "feather", base: 0.8 },
  { key: "laser", label: "laser dot", base: 1.3 },
  { key: "yarn", label: "yarn", base: 0.2 },
  { key: "box", label: "box", base: -0.4 },
  { key: "sock", label: "sock", base: 0.5 },
  { key: "dog", label: "dog", base: -1.0 },
  { key: "vacuum", label: "vacuum", base: -0.7 },
  { key: "bag", label: "bag", base: 0.0 },
  { key: "cushion", label: "cushion", base: -1.3 },
  { key: "envelope", label: "envelope", base: 0.6 },
  { key: "leash", label: "leash", base: -0.2 },
];
/** The thing that arrives on its own once the network is in use. */
export const NEWCOMER = { key: "bee", label: "bumblebee", base: 0.4 };
export const BATCH_SIZE = 6;
/** Every tour step starts with this batch: the first six things. */
export const FIRST_BATCH = [0, 1, 2, 3, 4, 5];

/** The layers before her: where training starts, then the moments it passes through, in a loop. */
export const START = { stretch: 1, shift: 0 };
export const MOMENTS = [
  { stretch: 2.2, shift: 4 },
  { stretch: 3, shift: 5.5 },
  { stretch: 0.5, shift: -5 },
  { stretch: 2.5, shift: -3 },
  { stretch: 1.6, shift: 6.5 },
  { stretch: 0.7, shift: 3 },
];

export const RANGES = {
  total: { min: -10, max: 10, step: 0.25 },
  gamma: { min: 0, max: 8, step: 0.1 },
  beta: { min: -10, max: 10, step: 0.1 },
};
/** How close "undo it" must come: every steady number within this of her total. */
export const UNDO_TOL = 0.2;
/** How far a lone newcomer's answer must move for "one at a time" to count. */
export const ONE_MOVE = 0.1;
/** How many presses in a row "steady through the storm" needs. */
export const STORM = 3;

const clampTotal = (v) => Math.max(RANGES.total.min, Math.min(RANGES.total.max, v));
/** Her total for a base, given the layers before her (kept on the bar's ruler). */
export const totalOf = (base, layers) => clampTotal(layers.stretch * base + layers.shift);
/** A total back to a base (the bench uses this when the learner drags a total). */
export const baseOf = (total, layers) => (total - layers.shift) / layers.stretch;

/** A new batch of six from the pool, seeded: the same seed always draws the same six. */
export function drawBatch(seed) {
  const rnd = seeded(seed * 2654435761);
  const idx = POOL.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.slice(0, BATCH_SIZE).sort((a, b) => a - b);
}

/** What Siggy passes on: her totals as they are, or steadied (training: by this batch's own numbers). */
export function passOn(totals, { steady, gamma = 1, beta = 0, stats = null }) {
  if (!steady) return [...totals];
  return stats ? normalize(totals, stats, gamma, beta) : batchNorm(totals, gamma, beta);
}

/** The next neuron's answers, and how many it can tell apart as printed (two decimals). */
export function nextNeuron(received) {
  const answers = received.map(sigmoid);
  const printed = answers.map((a) => a.toFixed(2));
  return { answers, printed, apart: new Set(printed).size, lo: Math.min(...answers), hi: Math.max(...answers) };
}
/** How many different totals there are (two equal totals can never be told apart). */
export const distinct = (totals) => new Set(totals.map((t) => t.toFixed(6))).size;

/** "Undo it": with steadying on, is every steady number within UNDO_TOL of her total? */
export const undone = (totals, out) => totals.every((t, i) => Math.abs(out[i] - t) <= UNDO_TOL);

/** How many batches the "one at a time" step pretends she has already trained on. */
export const TRAINED_BATCHES = 8;
/** Her running averages after TRAINED_BATCHES batches at the start of training (batches 1, 2, … drawn by seed). */
export function trainedRunning() {
  let r = freshRunning();
  for (let s = 1; s <= TRAINED_BATCHES; s++) r = updateRunning(r, batchStats(drawBatch(s).map((i) => totalOf(POOL[i].base, START))));
  return r;
}

/** The spread as people say it: the standard deviation, the square root of the variance. */
export const sd = (stats) => Math.sqrt(stats.variance);
export { batchStats, EPS };
