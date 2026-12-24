// search.js · every number Toy 5.4's page states, computed rather than typed.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: search() fits day 1 at every leash strength with both leashes (misses and terms in
// use), finds where the two-weight picture's L1 dot sits on a corner, and then repeats over 200 days
// at the same hours: how often a well-chosen L2 leash halves the quiz miss of no leash, how many
// terms the best L1 leash keeps, and whether L2 ever zeroes a weight on the slider. Cached.
//
// Philosophical: "L1 drops terms" is a claim we can count, day by day, and "L2 never does" is one
// we can check at every notch.

import { DEGREE, DAY, LEASH, LEN_STEPS, day1 } from "./world.js";
import { dayOf } from "../too-good/world.js";
import { byLeash, twoTerms, argmin } from "../../widgets/fit/measure.js";

let cache = null;

export function search({ days = 200 } = {}) {
  if (cache) return cache;
  const d = day1();
  const strip = (rows) => rows.map(({ model, ...r }) => ({ ...r, weights: model.ok ? model.weights : null }));
  const l2 = strip(byLeash(d.practice, d.hidden, { degree: DEGREE, domain: DAY, leash: "l2" }));
  const l1 = strip(byLeash(d.practice, d.hidden, { degree: DEGREE, domain: DAY, leash: "l1" }));
  const bestL2 = argmin(l2.map((r, i) => (i ? r.hidden : NaN)));
  const bestL1 = argmin(l1.map((r, i) => (i ? r.hidden : NaN)));
  const two = twoTerms(d.practice, DAY);
  // Fig. 4's length slider: where the L1 dot sits on a corner, and whether L2's ever touches an axis
  const lens = Array.from({ length: LEN_STEPS + 1 }, (_, k) => k / LEN_STEPS);
  const oneZero = (w) => (w[0] === 0) !== (w[1] === 0);
  const corner = lens.map((f) => oneZero(two.within("l1", f * two.budget("l1", two.ols))));
  const l2Axis = lens.some((f) => f > 0 && oneZero(two.within("l2", f * two.budget("l2", two.ols))));

  let halved = 0, l2EverZero = 0, l1Dropped = 0;
  const usedAtBest = [];
  for (let s = 1; s <= days; s++) {
    const dd = dayOf(s);
    const a = byLeash(dd.practice, dd.hidden, { degree: DEGREE, domain: DAY, leash: "l2" });
    const b = byLeash(dd.practice, dd.hidden, { degree: DEGREE, domain: DAY, leash: "l1" });
    const ia = argmin(a.map((r, i) => (i ? r.hidden : NaN))), ib = argmin(b.map((r, i) => (i ? r.hidden : NaN)));
    if (a[ia].hidden < 0.5 * a[0].hidden) halved++;
    if (a.slice(1).some((r) => r.used < DEGREE)) l2EverZero++;
    usedAtBest.push(b[ib].used);
    if (b[ib].used < DEGREE) l1Dropped++;
  }
  usedAtBest.sort((x, y) => x - y);
  cache = {
    days, l2, l1, bestL2, bestL1,
    two: { G: two.G, ols: two.ols, names: two.names }, corner, l2Axis,
    cornerFirst: corner.indexOf(true), cornerLast: corner.lastIndexOf(true),
    halved, l2EverZero, l1Dropped, medianUsedAtBest: usedAtBest[Math.floor(days / 2)],
  };
  return cache;
}
