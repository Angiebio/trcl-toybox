// search.js · every slider setting, tried. The page's claims about the challenge come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: walks every pull (−6 to 6 in steps of 0.5, for each clue) and every mood (−4 to 4 in
// 0.5s): 25 × 25 × 25 × 17 = 265,625 settings. The page prints how many solve the five, and the
// tests check that none of them needs no mood and none of them leaves the bee alone.
// Philosophical: "we checked every setting" is a sentence we can only write if we did.

import { neuron } from "./neuron.js";
import { RANGES, SURPRISE, THINGS } from "./things.js";

const steps = ({ min, max, step }) => {
  const out = [];
  for (let v = min; v <= max + 1e-9; v += step) out.push(Math.round(v * 100) / 100);
  return out;
};

export const solves = (pull, mood, things = THINGS) =>
  things.every((t) => neuron(t.clues, pull, mood).pounce === t.pounce);

export function search() {
  const P = steps(RANGES.pull), M = steps(RANGES.mood);
  const found = { settings: P.length ** 3 * M.length, solutions: 0, withoutMood: 0, beeLeftAlone: 0 };
  for (const a of P) for (const b of P) for (const c of P) for (const mood of M) {
    if (!solves([a, b, c], mood)) continue;
    found.solutions++;
    if (mood === 0) found.withoutMood++;
    if (!neuron(SURPRISE.clues, [a, b, c], mood).pounce) found.beeLeftAlone++;
  }
  return found;
}
