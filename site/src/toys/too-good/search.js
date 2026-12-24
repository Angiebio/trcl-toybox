// search.js · every number Toy 5.1's page states, computed rather than typed.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: search() fits every wiggle to day 1, then to 1,000 days at the same hours, and works out
// the exact bias and variance at each wiggle. The page and the guide print these numbers at build
// time; tests/too-good.test.js checks the sentences built on them. Cached: it runs once per build.
//
// Philosophical: "usually" is a count. When the page says the perfect-practice curve usually does
// worse than a flat line, it means a number of days out of a thousand, and here is where it's counted.

import { DEGREES, FIRST_DAY, PRACTICE_HOURS, WORLD, DAY, dayOf } from "./world.js";
import { byDegree, biasVariance, fitter, argmin } from "../../widgets/fit/measure.js";

let cache = null;
const median = (v) => { const s = v.slice().sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const quantile = (v, q) => { const s = v.slice().sort((a, b) => a - b); return s[Math.floor(q * (s.length - 1))]; };

export function search({ days = 1000 } = {}) {
  if (cache && cache.days === days) return cache;
  const top = DEGREES[DEGREES.length - 1];
  const d1 = dayOf(FIRST_DAY);
  const day1 = byDegree(d1.practice, d1.hidden, DEGREES, DAY).map(({ model, ...r }) => r);
  const best1 = argmin(day1.map((r) => r.hidden));

  const bestCount = DEGREES.map(() => 0);
  const hidden = DEGREES.map(() => []);
  let perfectWorseThanFlat = 0, perfectWorstOfAll = 0;
  const ratio = []; // the perfect curve's hidden miss ÷ the best wiggle's, day by day
  for (let s = 1; s <= days; s++) {
    const d = dayOf(s);
    const rows = byDegree(d.practice, d.hidden, DEGREES, DAY);
    const h = rows.map((r) => r.hidden);
    h.forEach((v, k) => hidden[k].push(v));
    const b = argmin(h);
    bestCount[b]++;
    if (h[top] > h[0]) perfectWorseThanFlat++;
    if (argmin(h.map((v) => -v)) === top) perfectWorstOfAll++;
    ratio.push(h[top] / h[b]);
  }
  const bv = DEGREES.map((degree) => {
    const r = biasVariance(PRACTICE_HOURS, fitter({ degree, domain: DAY }), WORLD);
    return { degree, bias2: r.bias2, variance: r.variance, noise2: r.noise2, total: r.total };
  });
  cache = {
    days,
    top,
    day1,
    best1,
    day1Ratio: day1[top].hidden / day1[best1].hidden,
    bestCount,
    medianHidden: hidden.map(median),
    perfectWorseThanFlat,
    perfectWorstOfAll,
    ratioQuartiles: [quantile(ratio, 0.25), quantile(ratio, 0.5), quantile(ratio, 0.75)],
    bv,
    bvBest: argmin(bv.map((r) => r.total)),
  };
  return cache;
}
