// world.js · Toy 5.1's world: when Siggy checks herself, which checks are hidden, what a day is,
// and her four field notes.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: twelve practice checks and twelve hidden ones, at fixed hours roughly every two hours
// (the hidden ones fall between and around the practice ones, two of them in the last and first
// hours of the day). A day is a seed: day 1 is the default, and "New day" walks on through 2, 3, 4
// ... with fresh wobble at the same hours (zoomies.js). Wiggle is the polynomial's degree, 0 to 11:
// with 12 practice dots, 11 is the most that still gives one answer, and it passes through them all.
// Day 1 is the first day the generator made; tests/too-good.test.js checks it's a typical day, not
// a lucky one (its numbers sit inside the middle half of 1,000 days).
//
// Philosophical: the same hours, a different day. Holding the hours fixed is what lets a learner
// see variance: every difference between Tuesday's curve and Wednesday's comes from wobble alone.

import { checks, DAY, SCORE, WINDOW, RHYTHM, NOISE, clock, HOUR_TICKS } from "../zoomies.js";

export const PRACTICE_HOURS = [0.5, 2.0, 4.75, 7.25, 9.25, 10.75, 13.0, 15.25, 17.25, 19.75, 21.5, 23.5];
export const HIDDEN_HOURS = [1.25, 3.25, 5.75, 8.0, 10.0, 11.75, 14.0, 16.25, 18.5, 20.5, 22.25, 23.75];
export const DEGREES = [...Array(12).keys()]; // wiggle 0 (a flat line) to 11
export const FIRST_DAY = 1;
export const HIDDEN_SEED = 100000; // a day's hidden checks use their own stream: seed + this
export const WORLD = { rule: RHYTHM, noise: NOISE, domain: DAY };
export { DAY, SCORE, WINDOW, clock, HOUR_TICKS };

/** One day's checks at the given hours (practice and hidden), with that day's wobble. */
export function dayOf(seed, hours = PRACTICE_HOURS, hidden = HIDDEN_HOURS) {
  return {
    practice: checks(hours, seed).map((d) => ({ ...d, role: "practice" })),
    hidden: checks(hidden, seed + HIDDEN_SEED).map((d) => ({ ...d, role: "hidden" })),
  };
}

export const RULES = {
  perfect: 0.005,   // a practice miss this small prints as 0.00: through every dot
  stiff: 3,         // a wiggle of 3 or less can turn at most twice: no two humps with a dip between
  sweet: 1.1,       // within 10% of the lowest hidden miss any wiggle gets on these dots
  days: 5,          // day-curves on the paper at once, for the stiff-and-wild comparison
  wild: 9,          // a wiggle of 9 or more
  maxGhosts: 12,    // faint curves kept from earlier days
};

export const NOTES = [
  { key: "perfect", name: "Perfect practice", short: "0.00", says: "a curve whose practice miss is 0.00: through every practice dot" },
  { key: "stiff", name: "Too stiff", short: "stiff", says: `a wiggle of ${RULES.stiff} or less, too stiff to make two humps` },
  { key: "sweet", name: "Sweet spot", short: "sweet", says: "a wiggle where \"Sweet spot\" shows under the paper: its hidden miss is within 10% of the best any wiggle gets on these dots" },
  { key: "days", name: "Steady and wild days", short: "days", says: `${RULES.days} day-curves on the paper at a wiggle of ${RULES.stiff} or less (press New day), then the same days at a wiggle of ${RULES.wild} or more` },
];

/**
 * Which field notes the bench earns right now. The toy adds them up over time; it only asks when the
 * learner has changed something since the last tour preset (touched), so no preset earns a note.
 * fit: { ok, practice, hidden, best } (misses on the paper now; best = lowest hidden miss any wiggle
 * gets on these dots); seen: { stiff, wild } (five day-curves at once at each kind of wiggle).
 */
export function notesFor({ touched, degree, fit, seen }) {
  if (!touched || !fit.ok) return { perfect: false, stiff: false, sweet: false, days: false };
  return {
    perfect: fit.practice < RULES.perfect,
    stiff: degree <= RULES.stiff,
    sweet: Number.isFinite(fit.hidden) && fit.hidden <= fit.best * RULES.sweet,
    days: seen.stiff && seen.wild,
  };
}
