// world.js · toy 11.3, "Learn the Habit": Toy 11.1's four jars, Siggy's odds, and the kittens.
// v0.1 · 24DEC2026 · Flame Johnson (policy builder)
//
// Practical: everything the bench, the page, the guide and the tests share. The jars and their
// hidden chances are imported from Toy 11.1, so "the same four jars, the same luck" is true by
// construction: kitten no. 53 here meets exactly the jar luck she met there. STOPS are the nudge
// sizes the slider offers (roughly doubling, so "too small" and "too big" are both a few clicks
// away), and the page checks every one of them. GOALS are the challenge's lines; the page works
// out, at build time, which nudge sizes clear them, and refuses to build if a tour preset does.
//
// Philosophical: the jars stay exactly as they were in Toy 11.1. Only Siggy changes: she stops
// keeping a guess for each jar and starts keeping a habit.

import { BEST, JARS, RATES } from "../bandits/world.js";

export { BEST, JARS, RATES };

export const DIPS = 1000;      // every kitten gets 1,000 dips, alone on the bench or in a litter
export const KITTENS = 200;    // a litter: kittens no. 1 to 200, the same ones Toy 11.1 averages
export const HABIT = 0.9;      // odds of 90% or more for one jar: she has a habit
export const BONUS = 4;        // "4 points just for dipping" (Sutton and Barto's Figure 2.5 adds 4 too)
export const STOPS = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.6, 2, 2.5, 3];
export const NOISE = { from: 2, to: 100 }; // the nudge check looks at dips 2 to 100 of every kitten

export const TOUR = { step: 0.8, big: 3 };
export const STORY = 9;        // the tour's kitten: a moon habit with her usual, a worse jar first against 0
export const BIG_KITTEN = 53;  // Toy 11.1's stuck greedy kitten: at a huge nudge she sticks again
export const CHALLENGE_KITTEN = 1;

// The challenge: (2) at least GOALS.good of the 200 kittens end with a moon habit; (3) fewer
// missed treats on average than the tour's own nudge (TOUR.step, with her usual) manages.
export const GOALS = { good: 199 };

export const stepAt = (i) => STOPS[i];
export const stopOf = (step) => {
  const i = STOPS.indexOf(step);
  if (i < 0) throw new Error(`world.js: ${step} is not one of the nudge sizes`);
  return i;
};
