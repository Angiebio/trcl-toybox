// litter.js · the synthetic litter behind Chapter 2's hill toys (2.3, 2.4 and 2.6).
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: four kittens, Siggy and her three littermates, weighed once a week from 4 to 12
// weeks old: 36 weigh-ins. The numbers are SYNTHETIC, made up for the toys. They sit inside the
// ranges vets give for healthy kittens: about 90–110 g at birth (Little 2013, JFMS) and gaining
// 50–100 g a week in the first months (Merck Veterinary Manual); research/toy-2.3-2.4-2.6-facts.md
// F8.1–F8.2. They were drawn once from a seeded generator (each kitten her own birth weight and
// weekly gain, plus a little week-to-week wobble), rounded to whole grams, nudged by hand where a
// kitten's own line met birth outside 90–110 g (Siggy's, Pip's and Juniper's first two weeks), and
// frozen here, so the pages and the tests always agree. tests/landscape.test.js checks each
// kitten's own line: a gain of 50–100 g a week, meeting birth at 90–110 g.
//
// Philosophical: a hill made of guesses about kittens who never existed. The kittens are invented;
// the arithmetic on them is not, and every number a page states about this hill is computed from
// these 36 values.

import { ruler, rewrite } from "../widgets/landscape/measure.js";
import { lineSurface } from "../widgets/landscape/surface.js";

export const AGES = [4, 5, 6, 7, 8, 9, 10, 11, 12]; // weeks old

export const KITTENS = [
  { name: "Siggy", grams: [452, 479, 606, 694, 784, 836, 934, 1053, 1072] },
  { name: "Pip", grams: [410, 505, 561, 672, 702, 796, 889, 970, 1040] },
  { name: "Moss", grams: [425, 583, 638, 710, 800, 912, 974, 1069, 1163] },
  { name: "Juniper", grams: [425, 470, 526, 624, 693, 782, 854, 937, 1007] },
];

// Every weigh-in as one row: whose it is, how old she was, what she weighed.
export const WEIGH_INS = KITTENS.flatMap((k, kitten) =>
  k.grams.map((grams, i) => ({ kitten, name: k.name, age: AGES[i], grams })));

// What grounds the numbers, said once so every page says it the same way.
export const GROUNDING =
  "Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).";

// ---------- the hills ----------
// One litter, four ways to measure age, four hills (Toy 2.6 shows all four; 2.3 and 2.4 walk the
// "centered" one, where age counts from 8 weeks, the litter's average age).

// Her cushion: every line whose typical miss is 60 g or less. The typical miss is the square root
// of the ouch (the root mean square miss), so the cushion is the ring where the ouch is 60².
export const CUSHION_MISS = 60;
export const CUSHION = CUSHION_MISS ** 2;

// Siggy's first guess, on every hill: a flat line at 450 g ("we never grow"). Flat lines don't care
// how age is measured, so this guess sits at (450, 0) on all four hills.
export const FIRST_LINE = [450, 0]; // [grams at birth, grams per week]

// Each hill's map window spans the same distance on both axes, so a round bowl looks round
// and "downhill" looks square to the contour lines, as it truly is (tests/landscape.test.js).
export const VIEWS = {
  birth: {
    center: false, scale: false, name: "Age from birth, in weeks",
    labels: { x: "base: weight at birth (g)", y: "gain per week (g)" },
    window: { x: [-50, 550], y: [-220, 380] },
  },
  centered: {
    center: true, scale: false, name: "Age from 8 weeks, in weeks",
    labels: { x: "base: weight at 8 weeks (g)", y: "gain per week (g)" },
    window: { x: [300, 900], y: [-200, 400] },
  },
  scaled: {
    center: false, scale: true, name: "Age from birth, in spreads",
    labels: { x: "base: weight at birth (g)", y: "gain per spread (g)" },
    window: { x: [-50, 550], y: [-100, 500] },
  },
  both: {
    center: true, scale: true, name: "Age from 8 weeks, in spreads",
    labels: { x: "base: weight at 8 weeks (g)", y: "gain per spread (g)" },
    // a little wider (660): a step of 0.8 overshoots far but still settles, and stays on the map
    window: { x: [280, 940], y: [-110, 550] },
  },
};

/** The hill for one way of measuring age, with that ruler's first guess. */
export function hill(view) {
  const v = VIEWS[view];
  if (!v) throw new Error(`litter.js: no view called "${view}"`);
  const r = ruler(WEIGH_INS.map((p) => p.age), v); // the data's own average age and spread
  const points = WEIGH_INS.map((p) => ({ ...p, x: r.measure(p.age) })); // age: weeks old; x: age by this ruler
  const surface = lineSurface(points, { labels: v.labels, window: v.window, ruler: r });
  return { ...surface, view, name: v.name, first: rewrite(FIRST_LINE, r) };
}
