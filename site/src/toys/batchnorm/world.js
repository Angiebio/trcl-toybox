// world.js · Toy 4.8's little world: twelve things, six at a time, a neuron in the middle of a
// network whose totals drift as the layers before her learn, and her own S-curve that reads them.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/batchnorm-v1/): the S-curve is Siggy's own (batch norm
//   sits just before a unit's own nonlinearity); each training moment also reshuffles the things a
//   little (real training changes more than a shift and a stretch, and batch norm lets that through);
//   "different answers" are counted as printed, to two decimals, and said so; the first batch's
//   average and spread no longer nearly coincide; the stretch reaches 10 (the widest spread a batch
//   on this ruler can have).
// v0.1: first build.
//
// Practical: each thing has a `base`, what the layers before Siggy make of it. Her total for a thing
// is stretch × (base + nudge) + shift, where (stretch, shift, nudges) is the layers before her at
// this moment of training: a shift and a stretch of everything, plus a small per-thing nudge. "The layers before her learn" moves to the next MOMENT; "New batch" draws a different
// six things (seeded, so a replay is the same). The page, the bench, the guide and the tests all
// read this file, and every narration number is checked in tests/batchnorm.test.js.
// Siggy reads each steadied total through her own sigmoid (Ioffe and Szegedy put batch norm
// "immediately before the nonlinearity"). "Different answers" counts her answers as printed, to two
// decimals: on a flat end every answer prints 1.00 (or 0.00), the differences live in the third
// decimal and beyond, and the S is so flat there that learning gets almost no signal.
// Philosophical: nobody in a deep network stands on solid ground. Every layer's numbers depend on
// the layers before it, which are learning too. Batch norm is a floor that stays level.

import { batchStats, batchNorm, normalize, sigmoid, updateRunning, freshRunning, EPS } from "../../widgets/bars/batchnorm.js";
import { seeded } from "../../widgets/plane/mlp.js";

export const POOL = [
  { key: "mouse", label: "mouse", base: 0.9 },
  { key: "feather", label: "feather", base: 0.5 },
  { key: "laser", label: "laser dot", base: 1.1 },
  { key: "yarn", label: "yarn", base: -0.1 },
  { key: "box", label: "box", base: -0.5 },
  { key: "sock", label: "sock", base: 0.3 },
  { key: "dog", label: "dog", base: -0.9 },
  { key: "vacuum", label: "vacuum", base: -0.7 },
  { key: "bag", label: "bag", base: 0.1 },
  { key: "cushion", label: "cushion", base: -1.1 },
  { key: "envelope", label: "envelope", base: 0.7 },
  { key: "leash", label: "leash", base: -0.3 },
];
/** The thing that arrives on its own once the network is in use. */
export const NEWCOMER = { key: "bee", label: "bumblebee", base: 0.4 };
export const BATCH_SIZE = 6;
/** Every tour step starts with this batch: the first six things. */
export const FIRST_BATCH = [0, 1, 2, 3, 4, 5];

/**
 * How big each moment's per-thing reshuffle is, in base units. The twelve bases sit 0.2 apart, so a
 * reshuffle this size changes the gaps between things but can never close one (tests check every
 * possible batch at every moment).
 */
export const NUDGE = 0.04;
const nudges = (m) => [...POOL, NEWCOMER].map((_, i) => Math.round(1000 * NUDGE * Math.sin(1.9 * (i + 1) + 2.7 * (m + 1))) / 1000);
/** The layers before her: where training starts, then the moments it passes through, in a loop. */
export const START = { stretch: 1, shift: 0, nudges: [...POOL, NEWCOMER].map(() => 0) };
export const MOMENTS = [
  { stretch: 2.2, shift: 4 },
  { stretch: 3, shift: 6.5 },
  { stretch: 0.5, shift: -5 },
  { stretch: 2.5, shift: -3 },
  { stretch: 1.6, shift: 6.5 },
  { stretch: 0.7, shift: 3 },
].map((m, k) => ({ ...m, nudges: nudges(k) }));

export const RANGES = {
  total: { min: -10, max: 10, step: 0.25 },
  gamma: { min: 0, max: 10, step: 0.1 },
  beta: { min: -10, max: 10, step: 0.1 },
};
/** How close "undo it" must come: every steady number within this of her total. */
export const UNDO_TOL = 0.2;
/** How far a lone newcomer's answer must move for "one at a time" to count. */
export const ONE_MOVE = 0.1;
/** How many presses in a row "steady through the storm" needs. */
export const STORM = 3;

const clampTotal = (v) => Math.max(RANGES.total.min, Math.min(RANGES.total.max, v));
/** Her total for thing i (0–11 the pool, 12 the newcomer) with this base, given the layers before her. */
export const totalOf = (base, layers, i) => clampTotal(layers.stretch * (base + layers.nudges[i]) + layers.shift);
/** A total back to a base (the bench uses this when the learner drags a total). */
export const baseOf = (total, layers, i) => (total - layers.shift) / layers.stretch - layers.nudges[i];
/** The totals of some things (indices into the pool, or 12 for the newcomer). */
export const totalsOf = (idx, layers, bases = [...POOL, NEWCOMER].map((t) => t.base)) => idx.map((i) => totalOf(bases[i], layers, i));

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

/** What goes into her S: her totals as they are, or steadied (training: by this batch's own numbers). */
export function passOn(totals, { steady, gamma = 1, beta = 0, stats = null }) {
  if (!steady) return [...totals];
  return stats ? normalize(totals, stats, gamma, beta) : batchNorm(totals, gamma, beta);
}

/** Her answers (her S-curve on what she's given), and how many differ as printed (two decimals). */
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
  for (let s = 1; s <= TRAINED_BATCHES; s++) r = updateRunning(r, batchStats(totalsOf(drawBatch(s), START)));
  return r;
}

/** The spread as people say it: the standard deviation, the square root of the variance. */
export const sd = (stats) => Math.sqrt(stats.variance);
export { batchStats, EPS };
