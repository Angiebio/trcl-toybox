// world.js · Toy 5.2's world: Siggy's notebook of 40 checks, the sealed envelope of 20 more, the
// quiz, the turns, the peeks, and her four field notes.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (Gemini's review): each field note's `says` is a whole instruction the page prints as it
//   stands (the old "Find …" frame broke the grammar), and the honest note says to reseal first.
//
// Practical: the notebook and the envelope come from the same made-up rhythm as Toy 5.1
// (zoomies.js), at times spread around the clock (one random time in each equal slice of the day,
// so no stretch is left empty). The quiz is 10 of the 40 notebook checks, chosen by a seeded
// shuffle (Reshuffle walks through seeds 1, 2, 3 ...). Taking turns deals the 40 into 5 groups of 8
// (5-fold cross-validation, ESL's usual choice). A peek fits a curve of a random wiggle (3 to 8) to
// a random 30 of the 40 checks and scores it on the open envelope; Siggy keeps whichever scores best
// there, her "favorite". Each envelope has its own peek sequence (seeded), so the page can say
// exactly what peeking does to it. Wiggles run 0 to 8.
//
// Philosophical: the envelope is a promise Siggy makes to herself: I won't look until I've chosen.
// Everything in this file exists to show what that promise is worth, and what breaking it costs.

import { checks, DAY, SCORE, WINDOW, RHYTHM, NOISE, clock, HOUR_TICKS } from "../zoomies.js";
import { seeded, shuffle } from "../../widgets/fit/rng.js";
import { fitter, expectedMiss } from "../../widgets/fit/measure.js";
import { miss } from "../../widgets/fit/fit.js";

export const NOTEBOOK = 40, ENVELOPE = 20, QUIZ = 10, TURNS = 5;
export const DEGREES = [...Array(9).keys()]; // wiggle 0 to 8
export const FIRST_ENVELOPE = 1;
// The page's world. We made 30 and chose the one that shows the typical case on both counts that
// matter here: one honest look at its envelope lands close to the truth, and 20 peeks flatter by
// about the average amount over 200 worlds. tests/holdout.test.js checks both against the averages.
export const PAGE_WORLD = 12;
export const WORLD = { rule: RHYTHM, noise: NOISE, domain: DAY };
export { DAY, SCORE, WINDOW, clock, HOUR_TICKS };

/** n times spread around the clock: one random time in each of n equal slices of the day. */
export function spread(n, seed) {
  const r = seeded(seed), w = (DAY[1] - DAY[0]) / n;
  return Array.from({ length: n }, (_, i) => +(DAY[0] + i * w + r() * w).toFixed(2));
}

/** A world: its notebook, and its envelopes (1, 2, 3 ... as they're resealed). */
export const notebookOf = (world = PAGE_WORLD) => checks(spread(NOTEBOOK, 10 + world), 20 + world);
export const envelopeOf = (world = PAGE_WORLD, envelope = 1) => checks(spread(ENVELOPE, 30 + 97 * (envelope - 1) + world), 40 + 97 * (envelope - 1) + world);

export const PEEK = { degrees: [3, 8], practiceOn: 30 };
/**
 * The first `count` peeks at an envelope: each a curve of a random wiggle fitted to a random 30 of
 * the notebook, scored on the envelope and, by the toy alone, against the real rhythm. Returns every
 * peek and, after each, the favorite so far (the best envelope score).
 */
export function peeks(notebook, envelope, count, seed) {
  const r = seeded(seed);
  const all = [], favs = [];
  let fav = null;
  for (let k = 1; k <= count; k++) {
    const degree = PEEK.degrees[0] + Math.floor(r() * (PEEK.degrees[1] - PEEK.degrees[0] + 1));
    const sub = shuffle(notebook.length, r).slice(0, PEEK.practiceOn).map((i) => notebook[i]);
    const m = fitter({ degree, domain: DAY })(sub);
    if (!m.ok) continue;
    const p = { k, degree, model: m, envelope: miss(m.predict, envelope), real: expectedMiss(m.predict, WORLD) };
    all.push(p);
    if (!fav || p.envelope < fav.envelope) fav = p;
    favs.push(fav);
  }
  return { all, favs };
}
export const peekSeed = (world, envelope) => 500 + 1000 * world + (envelope - 1);

export const RULES = {
  flatter: 20,     // peeks needed before the "caught flattering" note can tick
};

export const NOTES = [
  { key: "quiz", name: "Quiz pick", short: "quiz", says: "With One quiz on, set the wiggle with the lowest quiz miss." },
  { key: "luck", name: "Luck of the draw", short: "luck", says: "With One quiz on, press Reshuffle until the quiz picks a different wiggle." },
  { key: "honest", name: "Honest score", short: "honest", says: "With a sealed envelope (seal a new one if it's open), choose with Take turns, set the wiggle the turns pick, and only then open it." },
  { key: "flatter", name: "Caught flattering", short: "peek", says: `With the envelope open, peek ${RULES.flatter} or more times, until your favorite's envelope score beats its real miss.` },
];

/**
 * Which field notes the bench earns right now (toy.js adds them up, and asks only after the learner
 * has set something since the last tour preset). b: { mode, degree, quizPick, cvPick, picksSeen,
 * opened, openedHonest, peekCount, fav }.
 */
export function notesFor({ touched, mode, degree, quizPick, cvPick, picksSeen, openedHonest, peekCount, fav }) {
  const none = { quiz: false, luck: false, honest: false, flatter: false };
  if (!touched) return none;
  return {
    quiz: mode === "quiz" && degree === quizPick,
    luck: picksSeen.size >= 2,
    honest: Boolean(openedHonest),
    flatter: peekCount >= RULES.flatter && Boolean(fav) && fav.envelope < fav.real,
  };
}
