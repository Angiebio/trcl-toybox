// claims.js · every number "Dream a Little Dream" states, worked out by running the toy's own code.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: counts dreams that differ from each other, and the
//   unstudied machine's dreams, after the reviews showed "new" alone can be one repeated picture)
//
// Practical: the page imports these at build time, the AI-helper guide quotes them, and
// tests/rbm.test.js checks the sentences built from them (and the same pattern for every digit).
//   dreamTally(digit, count, studies, dreams)   study the pile `studies` times (study numbers
//       1, 2, …), dream `dreams` dreams from each, and count copies, near-copies and new dreams,
//       and how many new ones Toy 1.9's reader reads as the digit she learned
// Philosophical: "a handful and she copies; dozens and she dreams anew" is the toy's big claim.
// It's counted here, from fixed seeds, so the page can say how often, not just "usually".

import { pileOf, study, dreamOf, judgeDream, studySeed, round01, different, HIDDEN, N, DIGITS } from "./world.js";
import { create } from "./rbm.js";
import { seeded } from "../../widgets/fit/rng.js";

// Remembered within one build or test run: the page, the guide and the tests ask for the same tallies.
const seen = new Map();
export function dreamTally(digit, count, studies = 3, dreams = 20) {
  const key = [digit, count, studies, dreams].join(",");
  if (!seen.has(key)) seen.set(key, tally(digit, count, studies, dreams));
  return { ...seen.get(key) };
}

/** Every digit: the unstudied machine, 3 lessons and 30. Different new dreams in the first study's 20. */
export function allDigits() {
  const pre = DIGITS.map((d) => unstudied(d, 30)), few = DIGITS.map((d) => dreamTally(d, 3)), many = DIGITS.map((d) => dreamTally(d, 30));
  return {
    pre, few, many,
    maxDifferentPre: Math.max(...pre.map((t) => t.different)),
    maxDifferentFew: Math.max(...few.map((t) => t.firstDifferent)),
    minDifferentMany: Math.min(...many.map((t) => t.firstDifferent)),
    maxCopiesMany: Math.max(...many.map((t) => t.copy)),
    allNewReadRight: many.every((t) => t.newRead === t.new),
  };
}

/** A machine before any studying: dream `dreams` dreams and count the different new ones. */
export function unstudied(digit, count, dreams = 20) {
  const key = ["pre", digit, count, dreams].join(",");
  if (!seen.has(key)) {
    const pile = pileOf(digit, count);
    const m = create(pile, HIDDEN, seeded(studySeed(digit, count, 0)));
    const t = { digit, count, dreams, copy: 0, close: 0, new: 0, newRead: 0 }, keep = [];
    for (let k = 1; k <= dreams; k++) {
      const f = dreamOf(m, k).at(-1), j = judgeDream(f, pile);
      t[j.kind]++;
      if (j.kind === "new" && j.reads === digit) { t.newRead++; keep.push(round01(f)); }
    }
    seen.set(key, { ...t, different: different(keep).length });
  }
  return { ...seen.get(key) };
}

function tally(digit, count, studies, dreams) {
  const t = { digit, count, studies, dreams: studies * dreams, copy: 0, close: 0, new: 0, newRead: 0, firstDifferent: 0 };
  const pile = pileOf(digit, count);
  for (let s = 1; s <= studies; s++) {
    const m = study(pile, studySeed(digit, count, s));
    const keep = [];
    for (let k = 1; k <= dreams; k++) {
      const frames = dreamOf(m, k);
      const j = judgeDream(frames[frames.length - 1], pile);
      t[j.kind]++;
      if (j.kind === "new" && j.reads === digit) { t.newRead++; keep.push(round01(frames[frames.length - 1])); }
    }
    // dreams of study no. 1 that are new, read right, and 8+ squares from each other
    if (s === 1) t.firstDifferent = different(keep).length;
  }
  return t;
}

/** How many numbers the machine learns: a link per square per hidden unit, and a bias each. */
export const parameters = () => N * HIDDEN + N + HIDDEN;
