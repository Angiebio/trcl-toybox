// claims.js · every number "Dream a Little Dream" states, worked out by running the toy's own code.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: the page imports these at build time, the AI-helper guide quotes them, and
// tests/rbm.test.js checks the sentences built from them (and the same pattern for every digit).
//   dreamTally(digit, count, studies, dreams)   study the pile `studies` times (study numbers
//       1, 2, …), dream `dreams` dreams from each, and count copies, near-copies and new dreams,
//       and how many new ones Toy 1.9's reader reads as the digit she learned
// Philosophical: "a handful and she copies; dozens and she dreams anew" is the toy's big claim.
// It's counted here, from fixed seeds, so the page can say how often, not just "usually".

import { pileOf, study, dreamOf, judgeDream, studySeed, HIDDEN, N, DIGITS } from "./world.js";

// Remembered within one build or test run: the page, the guide and the tests ask for the same tallies.
const seen = new Map();
export function dreamTally(digit, count, studies = 3, dreams = 20) {
  const key = [digit, count, studies, dreams].join(",");
  if (!seen.has(key)) seen.set(key, tally(digit, count, studies, dreams));
  return { ...seen.get(key) };
}

/** Every digit, 3 lessons and 30: how often a handful copies, and how rare copies are from dozens. */
export function allDigits() {
  const few = DIGITS.map((d) => dreamTally(d, 3)), many = DIGITS.map((d) => dreamTally(d, 30));
  return {
    few, many,
    mostlyCopies: few.filter((t) => t.copy > t.dreams / 2).map((t) => t.digit),
    maxCopiesMany: Math.max(...many.map((t) => t.copy)),
    allNewReadRight: many.every((t) => t.newRead === t.new),
  };
}

function tally(digit, count, studies, dreams) {
  const t = { digit, count, studies, dreams: studies * dreams, copy: 0, close: 0, new: 0, newRead: 0 };
  const pile = pileOf(digit, count);
  for (let s = 1; s <= studies; s++) {
    const m = study(pile, studySeed(digit, count, s));
    for (let k = 1; k <= dreams; k++) {
      const frames = dreamOf(m, k);
      const j = judgeDream(frames[frames.length - 1], pile);
      t[j.kind]++;
      if (j.kind === "new" && j.reads === digit) t.newRead++;
    }
  }
  return t;
}

/** How many numbers the machine learns: a link per square per hidden unit, and a bias each. */
export const parameters = () => N * HIDDEN + N + HIDDEN;
