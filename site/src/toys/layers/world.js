// world.js · Toy 1.7's world: Toy 1.1's clues and things, two helper neurons, and the challenge.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the clues and the five things come straight from Toy 1.1 (toys/pounce/things.js), so
// "helper A is a little Siggy" is literally true: a toy spotter faces Toy 1.1's own puzzle. The
// network is 3 clues → 2 helpers → Siggy. A neuron "lights up" when its total is above zero.
// The challenge has three parts, checked for every thing:
//   toy     helper A lights for the mouse and the feather, and for nothing else
//   danger  helper B lights for the robot vacuum and the dog, and for nothing else
//   siggy   Siggy pounces on the mouse and the feather, and leaves the rest alone
// Philosophical: a hidden unit's "meaning" is only ever what it lights up for. We let the learner
// give the helpers their meanings by hand, so that later, when training does it by itself (the
// 1986 family-tree network in the history drawer), they know what they're looking at.

import { CLUES, THINGS } from "../pounce/things.js";
import { forward, lit } from "../../widgets/net/forward.js";

export { CLUES, THINGS };

export const NAMES = [CLUES.map((c) => c.key), ["helper A", "helper B"], ["Siggy"]];

// Slider ranges, shared by the page and the tests (Toy 1.1's, so the numbers feel familiar).
export const RANGES = {
  clue: { min: 0, max: 1, step: 0.05 },
  pull: { min: -6, max: 6, step: 0.5 },
  mood: { min: -4, max: 4, step: 0.5 },
};

export const PARTS = [
  { key: "toy", unit: 0, name: "Toy spotter", short: "A: toys", lightsFor: ["mouse", "feather"],
    says: "helper A lights for the mouse and the feather, nothing else" },
  { key: "danger", unit: 1, name: "Danger spotter", short: "B: danger", lightsFor: ["vacuum", "dog"],
    says: "helper B lights for the vacuum and the dog, nothing else" },
  { key: "siggy", name: "Siggy decides", short: "Siggy", lightsFor: ["mouse", "feather"],
    says: "Siggy pounces on the mouse and the feather, and leaves the rest alone" },
];

// A network in forward.js's shape, from its numbers.
export const net = ({ pullA, moodA, pullB, moodB, pullS, moodS, bend = "sigmoid" }) => [
  { pull: [pullA, pullB], mood: [moodA, moodB], bend },
  { pull: [pullS], mood: [moodS], bend: "sigmoid" },
];

// Every thing through the network: which helpers light, and what Siggy does.
export function judge(layers) {
  return THINGS.map((t) => {
    const r = forward(layers, t.clues);
    return {
      key: t.key, name: t.name, pounce: t.pounce, run: r,
      lit: [lit(r.totals[0][0]), lit(r.totals[0][1])],
      does: lit(r.totals[1][0]),
    };
  });
}

// Which of the three parts hold right now.
export function parts(layers) {
  const rows = judge(layers);
  const ok = (p) => rows.every((r) => {
    const should = p.lightsFor.includes(r.key);
    return (p.unit === undefined ? r.does : r.lit[p.unit]) === should;
  });
  return Object.fromEntries(PARTS.map((p) => [p.key, ok(p)]));
}
export const solved = (layers) => Object.values(parts(layers)).every(Boolean);

// With no bend on the helpers, the whole network is one plain neuron. These are its pulls and
// mood: Siggy's pulls times the helpers' pulls, added up (the page shows them live).
export function collapse(layers) {
  const [h, o] = layers;
  const v = o.pull[0];
  return {
    pull: h.pull[0].map((_, i) => v.reduce((s, vk, k) => s + vk * h.pull[k][i], 0)),
    mood: v.reduce((s, vk, k) => s + vk * h.mood[k], o.mood[0]),
  };
}

// The tour's helpers before the challenge: a squeak spotter (A) and a size spotter (B). They get
// four of five things right and miss the silent feather, which is the point of step 5.
export const SQUEAK_AND_SIZE = { pullA: [0, 4, 0], moodA: -2, pullB: [0, 0, 4], moodB: -2, pullS: [3, -3], moodS: -1 };
// The challenge starts blank: every pull and mood at zero (a test checks no part holds there).
export const BLANK = { pullA: [0, 0, 0], moodA: 0, pullB: [0, 0, 0], moodB: 0, pullS: [0, 0], moodS: 0 };
