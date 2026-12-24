// survey.js · Toy 12.5 over many runs: how often a forger ends up covering both humps, at the
// page's settings, at a few contrasting settings, and for every setting on the sliders.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: fresh runs for the grid's winners, GPT's
//   point that choosing on the same twenty runs flatters them)
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: each function trains runs exactly as the bench does (world.js runOnce) and returns
// plain numbers. The whole survey takes a few minutes, too long for every build, so
// tools/survey-gan.mjs writes it once to survey.json; the page and guide read that file, and
// tests/gan.test.js retrains sample runs and checks they match it to the digit. Shares are kept
// to four decimals, so a test can ask how the counts would move under a stricter or looser judge.
//
// Philosophical: "often" is a count. A toy that says a forger "often" fakes one kind of nap should
// be able to say how often, and at which settings, and let you check.

import { runOnce, PAGE, BATCH, RATES_G, RATES_D, TURNS } from "./world.js";

const r4 = (v) => +v.toFixed(4);
export const RUNS = 200;
/** The contrasts the page names: one change at a time from the page's settings, plus two extremes. */
export const CONTRASTS = [
  { key: "page", say: "the page's settings", s: { ...PAGE } },
  { key: "quickD", say: "a quicker detective (learning rate 0.2)", s: { ...PAGE, rateD: 0.2 } },
  { key: "turns3", say: "three detective turns per round", s: { ...PAGE, k: 3 } },
  { key: "slowG", say: "a slower forger (learning rate 0.01)", s: { ...PAGE, rateG: 0.01 } },
  { key: "slowD", say: "a slower detective (learning rate 0.01)", s: { ...PAGE, rateD: 0.01 } },
  { key: "overkill", say: "a detective at 0.5 with five turns", s: { ...PAGE, rateD: 0.5, k: 5 } },
  { key: "paperRule", say: "the 2014 paper's original forger rule", s: { ...PAGE }, rule: "paper" },
];

/** One run, kept small: end shares, verdict letter, hops, first round covering both (or null). */
export function surveyRun(s, run, rule) {
  const r = runOnce(s, run, { rule });
  return [run, r4(r.end.catnap), r4(r.end.long), r.verdict[0], r.hops, r.firstBoth];
}

/** The twenty forgers (runs 1..BATCH) at one setting: what the bench's button trains. */
export function batchAt(s) {
  const runs = [];
  for (let run = 1; run <= BATCH; run++) runs.push(surveyRun(s, run));
  return { ...s, both: runs.filter((x) => x[3] === "b").length, runs };
}

/**
 * Fresh runs for the settings the grid crowns. The grid picks its winners on runs 1 to 20, which
 * flatters them a little (the same twenty did the choosing), so each is retried on runs 21 to 220,
 * which played no part.
 */
export const HELD_FROM = 21;
export const HELDOUT = [
  { key: "best1", s: { rateG: 0.02, rateD: 0.2, k: 2 } },
  { key: "best2", s: { rateG: 0.05, rateD: 0.2, k: 5 } },
  { key: "oneChange", s: { rateG: 0.05, rateD: 0.5, k: 1 } },
];

export const GRID = TURNS.flatMap((k) => RATES_G.flatMap((rateG) => RATES_D.map((rateD) => ({ rateG, rateD, k }))));
