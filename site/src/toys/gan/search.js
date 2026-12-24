// search.js · every number Toy 12.5's page states, computed rather than typed.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: the held-out retries of the grid's winners)
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: search() trains the page's run (run no. 27 at the page's settings, about a tenth of a
// second) and reads it at the rounds the tour talks about: where the fakes start, where they are at
// round 30 and 300, what the detective scores, when the hops happen, and how the two ouches compare
// with what a perfect detective would give a forger stuck on one hump. The many-run numbers come from
// survey.json (written by tools/survey-gan.mjs, spot-checked by tests/gan.test.js). Cached: once per
// build.
//
// Philosophical: Siggy says "every fake", "suddenly" and "three hops". Each is a number, and the
// numbers live here.

import { newGan, runOnce, judge, toX, toNap, PAGE, PAGE_RUN, ROUNDS, ODDS_NEED, BATCH, REAL_SHARES, settingsKey } from "./world.js";
import { round, score } from "../../widgets/gan/gan.js";
import { fakesOf, verdict, ENOUGH } from "../../widgets/gan/judge.js";
import survey from "./survey.json";

let cache = null;
const median = (v) => { const s = [...v].sort((a, b) => a - b); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
const LN = Math.log;

/** The perfect detective against a forger stuck on one of two equal, separate humps (Prop. 1). */
export const IDEAL_ONE_HUMP = {
  covered: 1 / 3, missing: 1,
  // its ouch: −½[½ log ⅓ + ½ log 1] − ½ log ⅔, and the forger's: −log ⅓
  ouchD: -0.5 * (0.5 * LN(1 / 3)) - 0.5 * LN(2 / 3),
  ouchG: -LN(1 / 3),
  both: LN(2),
};

/** Counts of each ending in a list of survey runs (field 3 is the verdict letter). */
export function tally(runs) {
  const t = { b: 0, c: 0, l: 0, n: 0 };
  for (const r of runs) t[r[3]]++;
  return t;
}

export function summarize(S = survey) {
  const by = Object.fromEntries(S.contrasts.map((c) => [c.key, { ...c, t: tally(c.runs), n: c.runs.length }]));
  const page = by.page.runs;
  const notBoth = page.filter((r) => r[3] !== "b");
  const ever = page.filter((r) => r[5] !== null);
  const relabel = (enough) => page.filter((r) => verdict({ catnap: r[1], long: r[2] }, enough)[0] !== r[3]).length;
  const gridPage = S.grid.find((g) => settingsKey(g) === settingsKey(PAGE));
  const reach = S.grid.filter((g) => g.both >= ODDS_NEED);
  const best = Math.max(...S.grid.map((g) => g.both));
  return {
    by, n: page.length,
    hopped: notBoth.filter((r) => r[4] >= 1).length, notBoth: notBoth.length,
    hoppedAll: page.filter((r) => r[4] >= 1).length,
    medianHops: median(page.map((r) => r[4])),
    everBoth: ever.length, keptBoth: ever.filter((r) => r[3] === "b").length,
    relabel10: relabel(0.1), relabel30: relabel(0.3),
    grid: { n: S.grid.length, reach: reach.length, best, oneChange: S.grid.find((g) => settingsKey(g) === settingsKey(S.heldout.find((h) => h.key === "oneChange").settings)).both, bestAt: S.grid.filter((g) => g.both === best), page: gridPage.both, zero: S.grid.filter((g) => g.both === 0).length },
    // the grid's winners retried on fresh runs that played no part in choosing them
    held: Object.fromEntries(S.heldout.map((h) => [h.key, { ...h.settings, b: tally(h.runs).b, n: h.runs.length, from: h.from }])),
  };
}

export function search() {
  if (cache) return cache;
  const g = newGan(PAGE, PAGE_RUN);
  const at = {};
  const want = new Set([0, 10, 20, 30, 300, 1500]);
  const look = () => {
    const f = fakesOf(g, toNap);
    const sc = (m) => score(g, toX(m));
    // the slope of the score under the fakes (per minute), at their middle, and across the gap
    const mid = [...f].sort((a, b) => a - b)[200];
    const all = Array.from({ length: 121 }, (_, m) => sc(m));
    return { lo: Math.min(...f), hi: Math.max(...f), mid, shares: judge(g), s20: sc(20), s50: sc(50), s80: sc(80), s30: sc(30), s65: sc(65),
      slopeMid: (sc(mid + 0.5) - sc(mid - 0.5)), sMin: Math.min(...all), sMax: Math.max(...all), ouchD: g.ouchD, ouchG: g.ouchG };
  };
  // the two ouches while stuck on catnaps, rounds 1,001 to 1,500 (the page run's longest stay)
  let sumD = 0, sumG = 0, nWin = 0;
  for (let t = 0; t <= 1500; t++) {
    if (t) round(g);
    if (t > 1000) { sumD += g.ouchD; sumG += g.ouchG; nWin++; }
    if (want.has(t)) at[t] = look();
  }
  const r = runOnce(PAGE, PAGE_RUN);
  cache = {
    run: PAGE_RUN, at, trace: r, real: REAL_SHARES,
    window: { from: 1001, to: 1500, ouchD: sumD / nWin, ouchG: sumG / nWin },
    ideal: IDEAL_ONE_HUMP,
    survey: summarize(),
    enough: ENOUGH, rounds: ROUNDS, batch: BATCH, need: ODDS_NEED,
  };
  return cache;
}
