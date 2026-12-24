// world.js · Toy 2.4's world: the same hill as 2.3, walked a few weigh-ins at a time.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step deals a mini-batch from the 36 weigh-ins (batch.js: a seeded, replayable
// shuffle, dealt in order, reshuffled when the deck runs out) and steps against that handful's
// slope. Batch sizes all divide 36, so every pass through the deck splits evenly. Steps can shrink
// as 1/(1 + 0.1 t). The challenge (settleCheck): with 4 or fewer weigh-ins a step, be on the
// cushion at step 20 and on it at every step through step 80.
// Philosophical: one handful is a rumor about the hill, not a survey. Rumors are cheap and roughly
// right; the trick is to stop listening so hard once you're close.

import { hill, CUSHION } from "../litter.js";
import { createWalker, gd } from "../../widgets/landscape/walker.js";
import { seeded, dealer, batchSlope } from "../../widgets/landscape/batch.js";

export const HILL = hill("centered");
export const PAW = HILL.first;
export const N = HILL.points.length; // 36

export const STEP_SIZES = [0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2];
export const BATCH_SIZES = [1, 2, 3, 4, 6, 9, 12, 18, 36];
export const DECAY = 0.1; // shrink(size, t) = size / (1 + 0.1 t): half by step 10

export const RULES = { maxBatch: 4, by: 20, through: 80 };

/**
 * A mini-batch walk. Every step deals the next handful; the walk keeps the hand (for the growth
 * chart) and the whole litter's slope at the same spot (for the dashed arrow).
 */
export function walkFrom({ start = PAW, size, batch, decay, seed, whole = true }) {
  if (!BATCH_SIZES.includes(batch)) throw new Error(`minibatch: no batch size ${batch} on the slider`);
  const deal = dealer(N, batch, seeded(seed));
  return createWalker({
    surface: HILL, start,
    optimizer: gd({ size, decay: decay ? DECAY : 0 }),
    feel: (w) => {
      const hand = deal();
      // `whole` is only for the dashed arrow on the map; search.js skips it to save time
      return { g: batchSlope(w, HILL.points, hand), info: { hand, whole: whole ? HILL.grad(w) : null } };
    },
    ring: CUSHION, stopOnArrival: false, maxSteps: RULES.through, margin: 0.02,
  });
}

/** Where a walk stands against the challenge. `stay` is null until step 20, then whether every
 *  step since has been on the cushion. */
export function settleCheck(walk, batch) {
  const small = batch <= RULES.maxBatch;
  const reached = walk.t >= RULES.by ? walk.onRing[RULES.by - 1] : null;
  const since = walk.onRing.slice(RULES.by - 1);
  const stay = walk.t >= RULES.by ? since.every(Boolean) : null;
  const finished = walk.t >= RULES.through && walk.status !== "flew";
  return { small, reached, stay, finished, solved: small && finished && reached === true && stay === true };
}

/** The full batch has no noise, so one walk per learning rate says everything: the fewest steps to the
 *  cushion, and so the fewest weigh-ins (36 a step). Cheap (20 walks), so the page can say it live. */
export function fullBatch() {
  const arrived = STEP_SIZES.map((size) => createWalker({ surface: HILL, start: PAW, optimizer: gd({ size }), ring: CUSHION, maxSteps: 300, margin: 0.02 }).run())
    .filter((w) => w.arrivedAt !== null);
  const steps = Math.min(...arrived.map((w) => w.arrivedAt));
  return { steps, looks: steps * N };
}
export const FULL = fullBatch();

/** Weigh-ins looked at so far: the sum of the batch sizes. */
export const lookedAt = (walk) => walk.strides.reduce((s, st) => s + (st.info?.hand.length ?? 0), 0);
