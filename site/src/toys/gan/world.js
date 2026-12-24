// world.js · Toy 12.5's little world: Siggy's nap diary (two humps), the settings on the sliders,
// the page's run, and the field notes.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: GOAL_RUN for the goal card; the notes say what
//   "a run of your own" means)
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: the diary is 240 made-up naps, half catnaps (about 20 minutes) and half long naps
// (about 80), drawn once from a fixed seed, so it is the same diary for everyone. The networks see
// nap lengths scaled (x = (minutes − 50) / 30) and the page shows minutes. runOnce() is a whole run
// exactly as the bench trains it (the same rounds, the same checks every EVERY rounds, the same
// judge), so the survey (survey.json), the page's numbers and the bench can't disagree. A run is
// fixed by its settings and its run number, so "run no. 27" is the same run for everyone.
//
// Philosophical: two humps because real things come in kinds. A forger that learns one kind well
// and never the other has learned something, and missed half the world.

import { seeded, gauss } from "../../widgets/fit/rng.js";
import { makeGan, round } from "../../widgets/gan/gan.js";
import { fakesOf, shares, verdict, hopCounter } from "../../widgets/gan/judge.js";

export const HUMPS = { catnap: { mid: 20, spread: 5 }, long: { mid: 80, spread: 10 } };
export const DIARY_SIZE = 240;
export const toX = (minutes) => (minutes - 50) / 30;
export const toNap = (x) => 50 + 30 * x;
/** Each hump's zone, in minutes: the judge counts fakes that land inside (two spreads each way). */
export const ZONES = { catnap: [10, 30], long: [60, 100] };
/** What the paper shows (minutes). */
export const SHOWN = [0, 120];

/** Siggy's diary: 240 naps, alternating catnap and long nap, from a fixed seed (minutes). */
export const DIARY_MIN = (() => {
  const r = seeded(424242);
  return Array.from({ length: DIARY_SIZE }, (_, i) => {
    const h = i % 2 ? HUMPS.long : HUMPS.catnap;
    return h.mid + h.spread * gauss(r);
  });
})();
export const DIARY = DIARY_MIN.map(toX);
export const REAL_SHARES = shares(DIARY_MIN, ZONES);

/** The sliders. Learning rates are multipliers on each step (Toy 2.3), not step lengths. */
export const RATES_G = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2];
export const RATES_D = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5];
export const TURNS = [1, 2, 3, 5];
/** Naps per step (each side), rounds per run, and how often the judge looks. */
export const M = 16, ROUNDS = 3000, EVERY = 30;
/** The page's settings (every tour preset uses them) and the page's run. */
export const PAGE = { rateG: 0.05, rateD: 0.05, k: 1 };
export const PAGE_RUN = 27;
/** The goal card's picture: the first run at the page's settings that covers both humps. */
export const GOAL_RUN = 1;
/** The twenty forgers: runs 1 to 20, and the field note's bar. */
export const BATCH = 20, ODDS_NEED = 15;

export const settingsKey = (s) => `${s.rateG}|${s.rateD}|${s.k}`;
export const newGan = (s, run, rule) => makeGan(DIARY, { ...s, m: M, run, rule });
export const judge = (gan) => shares(fakesOf(gan, toNap), ZONES);

/**
 * One whole run, trained exactly as the bench trains it. Returns the end (shares and verdict),
 * the hops, the record of verdicts at every check ("states": one letter per check, c / l / b / n),
 * and when it first covered both humps.
 */
export function runOnce(s, run, { rounds = ROUNDS, rule } = {}) {
  const gan = newGan(s, run, rule);
  const hop = hopCounter();
  let states = "", firstBoth = null;
  for (let t = 1; t <= rounds; t++) {
    round(gan);
    if (t % EVERY) continue;
    const v = verdict(judge(gan));
    hop.see(v, t);
    if (v === "both" && firstBoth === null) firstBoth = t;
    states += v[0];
  }
  const end = judge(gan);
  return { run, end, verdict: verdict(end), hops: hop.hops, hopAt: hop.at, states, firstBoth, gan };
}

/** The field notes: what each one asks, in the page's words. */
export const NOTES = [
  { key: "hop", name: "Caught hopping", short: "Hop",
    says: "In a run of your own (a new run number or new settings), watch the forger's fakes hop from one hump to the other." },
  { key: "both", name: "Both humps", short: "Both",
    says: "In a run of your own, train to round 3,000 and end with at least a fifth of the fakes in each hump's zone." },
  { key: "odds", name: "Better odds", short: "Odds",
    says: `With settings you chose, train twenty forgers and get at least ${ODDS_NEED} of the ${BATCH} to cover both humps.` },
];

/**
 * Which notes this moment earns. own: the learner changed the run number or a setting since the
 * last tour preset (a preset's own run never counts). hops: hops so far in the run on the bench;
 * end: the bench run's verdict at ROUNDS (null before); batch: the twenty's count of "both" (null
 * if not trained) and whether the learner chose those settings.
 */
export function notesFor({ own, hops = 0, end = null, batch = null }) {
  return {
    hop: own && hops >= 1,
    both: own && end === "both",
    odds: Boolean(batch && batch.own && batch.both >= ODDS_NEED),
  };
}
