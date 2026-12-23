// things.js · toy one's world: the three clues Siggy's whiskers notice, and the things in the grass.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each thing is a list of clue values from 0 (not at all) to 1 (very), in CLUES order.
// `pounce` is what a sensible kitten should do, and it's what the "try this" challenge checks.
// Philosophical: these numbers are the toy's synthetic world. Real data is never this tidy, and
// one of the later toys (Too Good to Be True) is about what happens when a learner believes it is.

export const CLUES = [
  { key: "wiggle", label: "It wiggles", low: "still", high: "wiggly" },
  { key: "squeak", label: "It squeaks", low: "silent", high: "squeaky" },
  { key: "huge", label: "It's huge", low: "tiny", high: "huge" },
];

export const THINGS = [
  { key: "mouse", name: "a toy mouse", clues: [0.8, 0.9, 0.05], pounce: true },
  { key: "feather", name: "a feather wand", clues: [1.0, 0.0, 0.1], pounce: true },
  { key: "vacuum", name: "the robot vacuum", clues: [0.6, 0.7, 0.9], pounce: false },
  { key: "sock", name: "a sock", clues: [0.0, 0.0, 0.1], pounce: false },
  { key: "dog", name: "the big dog next door", clues: [0.5, 0.4, 1.0], pounce: false },
];

// Slider ranges, shared by the page and the tests.
export const RANGES = {
  clue: { min: 0, max: 1, step: 0.05 },
  trust: { min: -6, max: 6, step: 0.5 },
  mood: { min: -4, max: 4, step: 0.5 },
};
