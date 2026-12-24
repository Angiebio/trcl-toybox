// search.js · every number Toy 5.4's page states, computed rather than typed.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/shrink-gemini/): sixDots(), the More to try question "how many terms does each
//   leash keep on six dots?", counted on many six-dot sets.
// v0.1: day 1 and 200 days.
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
import { byLeash, twoTerms, argmin, fitter } from "../../widgets/fit/measure.js";

// Six practice dots and an 11-term curve: no leash can't pin it down; L2 keeps all 11 terms; L1
// keeps at most 5 (one fewer than the dots, as the lasso does for points in general position).
// Counted on four six-dot picks from each of `days` days, at every strength on the slider.
let six = null;
export function sixDots({ days = 20 } = {}) {
  if (six && six.days === days) return six;
  let sets = 0, l1Max = 0, l2Min = Infinity, noLeashDraws = 0;
  for (let s = 1; s <= days; s++) {
    const p = dayOf(s).practice;
    for (const pick of [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11], [0, 2, 4, 6, 8, 10], [1, 3, 5, 7, 9, 11]]) {
      const pts = pick.map((i) => p[i]);
      sets++;
      if (fitter({ degree: DEGREE, domain: DAY })(pts).ok) noLeashDraws++;
      for (let i = 1; i < LEASH.length; i++) {
        const a = fitter({ degree: DEGREE, domain: DAY, leash: "l1", lam: LEASH[i] })(pts);
        const b = fitter({ degree: DEGREE, domain: DAY, leash: "l2", lam: LEASH[i] })(pts);
        if (!a.ok || !b.ok) throw new Error(`WIRING FAILURE: a leashed fit on six dots failed (day ${s}, notch ${i})`);
        l1Max = Math.max(l1Max, a.used); l2Min = Math.min(l2Min, b.used);
      }
    }
  }
  six = { days, sets, l1Max, l2Min, noLeashDraws };
  return six;
}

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
