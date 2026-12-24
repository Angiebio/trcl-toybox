// world.js · toy 1.5's world: four toys to chase, a box for later, and the four moods to find.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the page, the bench, the guide and the tests read this. Moods are judged on the
// shares as the page shows them (two decimals), so a share that reads 0.90 always counts as 0.90:
// what the learner sees is what gets checked. Ties are judged on the scores, which sit on a 0.25
// grid and so tie exactly.
// Each mood's `picture` is a sample set of shares with that mood, drawn as a tiny split bar (a test
// checks each one really has it).
// Philosophical: Siggy's "moods" are just patterns in the shares. Naming them is how a learner
// starts to see that one formula, with two knobs (the scores and the temperature), can make a
// kitten single-minded or hopelessly torn.

import { softmax, favorites } from "../../widgets/bars/softmax.js";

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
  temp: { min: 0.2, max: 5, step: 0.1 },
};
// Where every tour step starts (the box's score is the fifth, used only once it lands).
export const START = { scores: [2, 1, 3, 0, 2.5], temperature: 1 };

/** A share as the page shows it. */
export const shown = (v) => Math.round(v * 100) / 100;

export const MOODS = [
  { key: "decisive", name: "Decisive", want: "one toy gets 0.90 or more", picture: [0.03, 0.02, 0.92, 0.03],
    test: ({ shares }) => Math.max(...shares.map(shown)) >= 0.9 },
  { key: "dithery", name: "Dithery", want: "no toy gets more than 0.30", picture: [0.27, 0.23, 0.28, 0.22],
    test: ({ shares }) => Math.max(...shares.map(shown)) <= 0.3 },
  { key: "feather", name: "Feather fan", want: "the feather is her one favorite, with 0.70 or more", picture: [0.1, 0.76, 0.09, 0.05],
    test: ({ shares, scores }) => {
      const f = favorites(scores);
      return f.length === 1 && f[0] === FEATHER && shown(shares[FEATHER]) >= 0.7;
    } },
  { key: "torn", name: "Torn", want: "two toys tie for favorite, with between 0.45 and 0.55 each", picture: [0.48, 0.02, 0.48, 0.02],
    test: ({ shares, scores }) => {
      const f = favorites(scores);
      return f.length === 2 && f.every((i) => shown(shares[i]) >= 0.45 && shown(shares[i]) <= 0.55);
    } },
];

/** Which moods the four toys' scores and a temperature make, right now. */
export function moodsOf(scores4, temperature) {
  if (scores4.length !== THINGS.length) throw new Error("world.js: moods are judged on the four toys");
  const shares = softmax(scores4, temperature);
  return MOODS.filter((m) => m.test({ shares, scores: scores4 })).map((m) => m.key);
}
