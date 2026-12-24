// world.js · toy 1.5's world: four toys to chase, a box for later, and the four moods to find.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/softmax-v1/): shares print with largest-remainder rounding, so the printed ones
//   add up to exactly 1.00; Torn's band is 0.45 to 0.50 (two equal leaders can't pass a half);
//   each mood has a short rule for the tracker, so the target sits beside the sliders.
// v0.1: first build.
//
// Practical: the page, the bench, the guide and the tests read this. Moods are judged on the
// shares as the page prints them (two decimals, rounded so they add up to 1.00), so a share that
// reads 0.90 always counts as 0.90: what the learner sees is what gets checked. Ties are judged on the scores, which sit on a 0.25
// grid and so tie exactly.
// Each mood's `picture` is a sample set of shares with that mood, drawn as a tiny split bar (a test
// checks each one really has it).
// Philosophical: Siggy's "moods" are just patterns in the shares. Naming them is how a learner
// starts to see that one formula, with two knobs (the scores and the temperature), can make a
// kitten single-minded or hopelessly torn.

import { softmax, favorites } from "../../widgets/bars/softmax.js";
import { roundShares } from "../../widgets/bars/display.js";

export const THINGS = [
  { key: "mouse", label: "mouse", name: "the toy mouse" },
  { key: "feather", label: "feather", name: "the feather wand" },
  { key: "laser", label: "laser dot", name: "the laser dot" },
  { key: "yarn", label: "yarn", name: "the ball of yarn" },
];
// The surprise after the challenge: every cat's favorite thing that isn't a toy.
export const BOX = { key: "box", label: "box", name: "a cardboard box" };
export const ALL = [...THINGS, BOX];
export const FEATHER = THINGS.findIndex((t) => t.key === "feather");

export const RANGES = {
  score: { min: -8, max: 8, step: 0.25 },
  // Temperature stops at friendly values, spaced like a log scale so 1.0 sits near the middle of the
  // track (Gemini's review: a linear 0.2 to 5 squeezed all the sharpening into the first sixth).
  temp: { min: 0.2, max: 5, values: [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5] },
};
// Where every tour step starts (the box's score is the fifth, used only once it lands).
export const START = { scores: [2, 1, 3, 0, 2.5], temperature: 1 };

/** The shares as the page prints them: two decimals, adding up to exactly 1.00. */
export const shown = (shares) => roundShares(shares, 2);

export const MOODS = [
  { key: "decisive", name: "Decisive", short: "one ≥ 0.90", want: "one toy gets 0.90 or more", picture: [0.03, 0.02, 0.92, 0.03],
    test: ({ shares }) => Math.max(...shown(shares)) >= 0.9 },
  { key: "dithery", name: "Dithery", short: "all ≤ 0.30", want: "no toy gets more than 0.30", picture: [0.27, 0.23, 0.28, 0.22],
    test: ({ shares }) => Math.max(...shown(shares)) <= 0.3 },
  { key: "feather", name: "Feather fan", short: "≥ 0.70", want: "the feather is her one favorite, with 0.70 or more", picture: [0.1, 0.76, 0.09, 0.05],
    test: ({ shares, scores }) => {
      const f = favorites(scores);
      return f.length === 1 && f[0] === FEATHER && shown(shares)[FEATHER] >= 0.7;
    } },
  { key: "torn", name: "Torn", short: "tied, 0.45–0.50", want: "two toys tie for favorite, with between 0.45 and 0.50 each", picture: [0.48, 0.02, 0.48, 0.02],
    test: ({ shares, scores }) => {
      const f = favorites(scores), p = shown(shares);
      return f.length === 2 && f.every((i) => p[i] >= 0.45 && p[i] <= 0.5);
    } },
];

/** Which moods the four toys' scores and a temperature make, right now. */
export function moodsOf(scores4, temperature) {
  if (scores4.length !== THINGS.length) throw new Error("world.js: moods are judged on the four toys");
  const shares = softmax(scores4, temperature);
  return MOODS.filter((m) => m.test({ shares, scores: scores4 })).map((m) => m.key);
}
