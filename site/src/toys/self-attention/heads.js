// heads.js: self-attention with places, and more than one head.
// This is the real code the toy runs, shown as it is. No libraries
// (selfAttend is in ../../widgets/attention/attention.js).
import { selfAttend } from "../../widgets/attention/attention.js";

// Each word's place is a clock hand: word 1 points at 12 o'clock,
// word 2 at 2, word 3 at 4, word 4 at 6 (a tick is 60 degrees).
export const TICK = Math.PI / 3;
export const clockHand = (t) => [Math.sin(TICK * t), Math.cos(TICK * t)];

// A word's four numbers: two for its meaning, two for its place
// (zeros when places are switched off). Real models add places
// into the same numbers as the meaning; we keep them apart so you
// can read them.
export function wordNumbers(meanings, places) {
  return meanings.map((m, t) =>
    [...m, ...(places ? clockHand(t) : [0, 0])]);
}

// A head's recipe for queries, from three dials:
//   meaning  how much a query asks about meaning (can be negative),
//   place    how much it asks about places,
//   turn     which place it asks for: its own hand turned this many
//            ticks (−1 = one word back, +1 = one word ahead).
export function queryRecipe({ meaning, place, turn }) {
  const c = place * Math.cos(TICK * turn);
  const s = place * Math.sin(TICK * turn);
  return [
    [meaning, 0, 0, 0],
    [0, meaning, 0, 0],
    [0, 0, c, s],
    [0, 0, -s, c],
  ];
}
// Keys are the word's own four numbers; values are its meaning.
export const KEY_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
export const VALUE_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0]];

// One head: every word looks at every word, with this recipe.
export function head(meanings, { dials, places, scaled }) {
  return selfAttend(wordNumbers(meanings, places), {
    q: queryRecipe(dials), k: KEY_RECIPE, v: VALUE_RECIPE, scaled,
  });
}

// Several heads side by side, each with its own recipe. Each word
// ends up with every head's mix, one after another (concatenated).
export function heads(meanings, { dials, places, scaled }) {
  const out = dials.map((d) => head(meanings, { dials: d, places, scaled }));
  const joined = meanings.map((_, t) => out.flatMap((h) => h.rows[t].mix));
  return { heads: out, joined };
}
