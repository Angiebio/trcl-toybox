// world.js · Toy 4.3's world: the cliff hill, the learning rates and leashes on the sliders, and
// Siggy's field notes.
// v0.2 · 23DEC2026 · Flame Johnson (facts: research/toy-4.3-4.6-4.7-facts.md)
//   v0.2 (reviews/cliffs-v1/): the leash slider runs short to long, then off, like the learning
//   rate's (Gemini); Tiptoe means a learning rate of 0.1 or less, because 0.2 and 0.4 only get home
//   from the paw print by luck (Gemini; search.js counts the luck).
// v0.1: first world.
//
// Practical: the hill is widgets/landscape/hills.js cliffHill(), a made-up hill: a gentle bowl with
// a high plateau that ends in a sudden drop. Siggy starts on the plateau (the paw print); her cushion
// is in the valley below. Two sliders, each an index into a list so search.js can walk every
// setting: the learning rate (RATES) and the leash (LEASHES; 0 means no leash). A walk from the paw
// print with settings the learner chose earns field notes (notesFor).
// Philosophical: the cliff is where the slope's size stops being a gentle hint and becomes a
// catapult. Gradient descent trusts the slope's size, which is the whole problem; the leash keeps its
// direction and stops trusting its size, which is the whole fix.

import { cliffHill } from "../../widgets/landscape/hills.js";
import { createWalker } from "../../widgets/landscape/walker.js";
import { leashed } from "../../widgets/landscape/leash.js";

export const HILL = cliffHill();
export const PAW = HILL.start;

export const RATES = [0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2];
export const LEASHES = [0.25, 0.5, 1, 2, 3, 5, 10, 30, 0]; // short to long, then 0: no leash at all
export const leashText = (m) => (m ? String(m) : "off");
export const indexOf = (list, v, what) => {
  const i = list.indexOf(v);
  if (i < 0) throw new Error(`cliffs: ${v} isn't a ${what} on the slider`);
  return i;
};

export const RULES = {
  steps: 8,      // the challenge: her cushion in this many steps or fewer
  maxSteps: 120, // she gets tired
  tiptoe: 0.1,   // a learning rate this small never flings her, from any start we tried near the paw print
};

export const NOTES = [
  { key: "flew", name: "Flung off", short: "off", says: "flung off the map" },
  { key: "tiptoe", name: "Tiptoe", short: "tip", says: "reaching her cushion with no leash and a learning rate of 0.1 or less, however long it takes" },
  { key: "short", name: "Short leash", short: "short", says: "with a leash so short it cuts a step on gentle ground, off the cliff's face" },
  { key: "right", name: `Home in ${8}`, short: "≤8", says: `on her cushion in ${8} steps or fewer` },
];

/** A walk on the cliff hill from `start` with a learning rate and a leash (0: none). */
export const walkFrom = (start, rate, max) =>
  createWalker({ surface: HILL, start, optimizer: leashed({ rate, max: max || Infinity }), ring: HILL.ring, maxSteps: RULES.maxSteps, margin: 0 });

/** Where each step started: on the plateau, the cliff's face, or in the valley. */
export const partsOf = (walk) => walk.path.slice(0, walk.strides.length).map((w) => HILL.part(w));

/** Which field notes a walk has earned so far (toy.js adds "from the paw print, settings you chose"). */
export function notesFor(walk, max, rate) {
  const home = walk.arrivedAt !== null;
  const parts = partsOf(walk);
  const cutGentle = walk.strides.some((s, k) => s.note !== null && s.note !== undefined && parts[k] !== "cliff");
  return {
    flew: walk.status === "flew",
    tiptoe: !max && home && rate <= RULES.tiptoe,
    short: Boolean(max) && cutGentle,
    right: home && walk.arrivedAt <= RULES.steps,
  };
}
