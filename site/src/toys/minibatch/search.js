// search.js · every slider setting, many shuffles each. The page's claims about settling come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: for every step size and every batch of 4 or fewer, with and without shrinking steps,
// it walks SHUFFLES seeded shuffles (1 to 200) and counts how often the challenge is met. The page
// prints the best a constant step can do against the best with shrinking steps, and how many
// weigh-ins a full-batch walk needs to reach the cushion. Runs at build time and in the tests.
// Philosophical: a noisy walk can get lucky. So the honest claim is a rate over many shuffles, not
// a promise about one; and the rate is computed, not remembered.

import { STEP_SIZES, BATCH_SIZES, RULES, FULL, walkFrom, settleCheck, lookedAt } from "./world.js";

export const SHUFFLES = 200;

/** Did this setting meet the challenge on this shuffle? Walks stop as soon as the answer is no:
 *  off the cushion at step 20 or any step after (most constant-step walks fail right at 20). */
export function trial({ size, batch, decay, seed }) {
  const w = walkFrom({ size, batch, decay, seed, whole: false });
  while (!w.done) {
    w.step();
    if (w.t >= RULES.by && !w.onRing[w.t - 1]) break;
  }
  return settleCheck(w, batch).solved;
}

let cache = null;
/** Computed once per process (the page, the guide and the tests all ask). */
export function search(shuffles = SHUFFLES) {
  if (cache && cache.shuffles === shuffles) return cache;
  const small = BATCH_SIZES.filter((b) => b <= RULES.maxBatch);
  const rows = [];
  for (const decay of [false, true]) for (const batch of small) for (const size of STEP_SIZES) {
    let solved = 0;
    for (let seed = 1; seed <= shuffles; seed++) if (trial({ size, batch, decay, seed })) solved++;
    rows.push({ decay, batch, size, solved, rate: solved / shuffles });
  }
  const best = (d) => rows.filter((r) => r.decay === d).reduce((a, r) => (r.rate > a.rate ? r : a), { rate: -1 });

  // a typical thrifty walk: 4 at a time with shrinking steps, at the best such step size
  const b4 = rows.filter((r) => r.decay && r.batch === 4).reduce((a, r) => (r.rate > a.rate ? r : a));
  const looks = [];
  for (let seed = 1; seed <= shuffles; seed++) {
    const w = walkFrom({ size: b4.size, batch: 4, decay: true, seed, whole: false }).run();
    if (w.arrivedAt !== null) looks.push(lookedAt({ strides: w.strides.slice(0, w.arrivedAt) }));
  }
  looks.sort((a, b) => a - b);
  cache = {
    shuffles, rows,
    bestConstant: best(false),
    bestShrinking: best(true),
    fullFewestSteps: FULL.steps,
    fullFewestLooks: FULL.looks,
    thrifty: { size: b4.size, median: looks[Math.floor(looks.length / 2)], arrived: looks.length },
  };
  return cache;
}
