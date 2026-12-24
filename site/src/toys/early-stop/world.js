// world.js · Toy 5.7's world: Siggy's notebook of 30 checks (20 practice, 10 quiz), a sealed
// envelope of 20 more, a network of 24 helpers, and the rules for stopping it.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: a stop by hand counts for the honest
//   score, as its words say: "after a stop, open the envelope". The bench used to hand notesFor only
//   stops by patience, so Stop here then Open earned nothing and said nothing. The chip's short word
//   is "impatient", the card's word; it said "hasty".)
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: the same made-up rhythm as Chapter 5 (zoomies.js). Each world has its own notebook,
// quiz, envelope and network start, all seeded, so "world no. 4" is the same for everyone. Training
// is plain gradient descent on the practice checks (net.js, step size 0.1); every EVERY steps the
// watcher checks the quiz. run() trains a world the way the bench does and reports what it saw,
// so the page, the tests and the bench all tell the same story.
//
// Philosophical: the quiz is a lookout posted on a hill the training never climbs. It can't make
// the practice better; it can only say when the practice has stopped helping.

import { checks, DAY, WINDOW, RHYTHM, NOISE, HOUR_TICKS, clock, GROUNDING } from "../zoomies.js";
import { seeded, shuffle } from "../../widgets/fit/rng.js";
import { expectedMiss } from "../../widgets/fit/measure.js";
import { makeNet, step, miss, watcher, look, copy, guess } from "./net.js";

export { DAY, WINDOW, RHYTHM, NOISE, HOUR_TICKS, clock, GROUNDING };
export const NOTEBOOK = 30, QUIZ = 10, ENVELOPE = 20;
export const HELPERS = 24, RATE = 0.1;
/** The watcher checks the quiz every EVERY steps; training stops by itself at MAX_STEPS. */
export const EVERY = 10, MAX_STEPS = 50000;
/** The patience slider's stops, in checks (one check every EVERY steps). */
export const PATIENCES = [1, 3, 10, 30, 100];
export const WORLD_TRUTH = { rule: RHYTHM, noise: NOISE, domain: DAY };
// The page's world. We looked at the first 30 and chose one that shows each part of the story
// plainly while staying typical (search.js says how it compares with 200 worlds; tests check).
export const PAGE_WORLD = 15;

/** n times spread around the clock: one random time in each of n equal slices of the day. */
export function spread(n, seed) {
  const r = seeded(seed), w = (DAY[1] - DAY[0]) / n;
  return Array.from({ length: n }, (_, i) => +(DAY[0] + i * w + r() * w).toFixed(2));
}

/** A world: its practice and quiz checks (from one notebook), its envelope, and its network seed. */
export function worldOf(world = PAGE_WORLD) {
  const notebook = checks(spread(NOTEBOOK, 700 + world), 800 + world);
  const quiz = new Set(shuffle(NOTEBOOK, seeded(900 + world)).slice(0, QUIZ));
  return {
    world,
    practice: notebook.filter((_, i) => !quiz.has(i)),
    quiz: notebook.filter((_, i) => quiz.has(i)),
    envelope: checks(spread(ENVELOPE, 1000 + world), 1100 + world),
    seed: 7 + world,
  };
}
/** The network a world starts from: a flat line at the practice average. */
export function startNet(w) {
  const level = w.practice.reduce((a, d) => a + d.y, 0) / w.practice.length;
  return makeNet({ helpers: HELPERS, seed: w.seed, level });
}
/** The miss you'd expect on brand-new checks: only a made-up world can tell you this. */
export const realMiss = (net) => expectedMiss((x) => guess(net, x), WORLD_TRUTH);

/**
 * Train a world for `until` steps, checking the quiz every EVERY steps, with watchers for every
 * patience on the slider. Returns the history of checks [{ t, practice, quiz }], the best quiz of
 * the whole run (step, miss, network), each patience's stop (step, kept step, kept network) and
 * the network at the end.
 */
export function run(world = PAGE_WORLD, { until = MAX_STEPS, patiences = PATIENCES } = {}) {
  const w = worldOf(world);
  const net = startNet(w);
  const watchers = patiences.map((p) => watcher(p));
  const stops = patiences.map(() => null);
  const history = [{ t: 0, practice: miss(net, w.practice), quiz: miss(net, w.quiz) }];
  const overall = watcher(Infinity);
  for (let t = 1; t <= until; t++) {
    step(net, w.practice, RATE);
    if (t % EVERY) continue;
    const q = miss(net, w.quiz);
    history.push({ t, practice: miss(net, w.practice), quiz: q });
    look(overall, net, q);
    watchers.forEach((wt, k) => {
      if (stops[k]) return;
      if (look(wt, net, q)) stops[k] = { patience: patiences[k], stop: t, at: wt.at, best: wt.best, kept: wt.kept };
    });
  }
  return { w, history, best: { at: overall.at, quiz: overall.best, net: overall.kept }, stops, end: copy(net) };
}

export const RULES = {
  overSteps: 20000,  // "overtrained": at least this many steps...
  overBy: 0.2,       // ...with the quiz miss at least this far above its best so far
  impatient: 3,      // "too impatient": a stop with patience this small or smaller...
  patient: 30,       // "patient": an auto-stop with patience this big or bigger
};

export const NOTES = [
  { key: "over", name: "Overtrained", short: "over", says: `Turn off stopping by patience and press Play. Train past ${RULES.overSteps.toLocaleString("en-US")} steps, until the quiz miss is at least ${RULES.overBy} above its best.` },
  { key: "impatient", name: "Too impatient", short: "impatient", says: `Turn on stopping by patience with ${RULES.impatient} checks or fewer and let it stop. Then press Keep training until the quiz beats the curve it kept.` },
  { key: "patient", name: "Patient", short: "patient", says: `Let stopping by patience stop on its own with a patience of ${RULES.patient} checks or more, keeping the best curve it saw.` },
  { key: "honest", name: "Honest score", short: "honest", says: "After a stop, open the sealed envelope to score the curve that was kept." },
];

/**
 * Which field notes the bench earns now. b: { touched, steps, quizNow, quizBest, stops: [{ patience,
 * stop, best, beatenAfter }], opened }. A stop is "beaten after" when training went on and the quiz
 * reached a new low below the curve that stop kept. A stop by hand has patience null: it can't be
 * impatient or patient (those are about stopping by patience), but opening the envelope after it is
 * an honest score all the same.
 */
export function notesFor({ touched, steps, quizNow, quizBest, stops, opened }) {
  const none = { over: false, impatient: false, patient: false, honest: false };
  if (!touched) return none;
  return {
    over: steps >= RULES.overSteps && quizNow - quizBest >= RULES.overBy,
    impatient: stops.some((s) => s.patience != null && s.patience <= RULES.impatient && s.beatenAfter),
    patient: stops.some((s) => s.patience != null && s.patience >= RULES.patient),
    honest: Boolean(opened) && stops.length > 0,
  };
}
