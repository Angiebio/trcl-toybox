// things.js · toy one's world: the three clues Siggy notices, and the things in the grass.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: the sock flaps in the breeze, so mood matters; "trust" is now "pull"; the bumblebee, a thing the
//        challenge never showed her, from GPT's "would your settings work on something new?")
//
// Practical: each thing is a list of clue values from 0 (not at all) to 1 (very), in CLUES order.
// `pounce` is what a sensible kitten should do, and it's what the "try this" challenge checks.
// Philosophical: these numbers are the toy's synthetic world. Real data is never this tidy, and
// the bee is here to say so: a model only knows what its clues can tell it.

export const CLUES = [
  { key: "wiggle", label: "It wiggles", low: "still", high: "wiggly" },
  { key: "squeak", label: "It squeaks", low: "silent", high: "noisy" },
  { key: "huge", label: "It's huge", low: "tiny", high: "huge" },
];

export const THINGS = [
  { key: "mouse", name: "a toy mouse", clues: [0.8, 0.9, 0.05], pounce: true },
  { key: "feather", name: "a feather wand", clues: [1.0, 0.0, 0.1], pounce: true },
  { key: "vacuum", name: "the robot vacuum", clues: [0.6, 0.7, 0.9], pounce: false },
  // A sock flapping a little in the breeze (Gemini's review: a perfectly still sock made her mood
  // pointless; this one only stays unpounced if she starts from a slightly sleepy mood).
  { key: "sock", name: "a sock in the breeze", clues: [0.2, 0.0, 0.0], pounce: false },
  { key: "dog", name: "the big dog next door", clues: [0.5, 0.4, 1.0], pounce: false },
];

// Not part of the challenge. It lands after you solve it. To her three clues a bumblebee looks
// like a busy little toy (it wiggles, it buzzes, it's tiny), and no setting of these sliders can
// leave it alone while still getting the five right (tests/pounce.test.js searches them all).
export const SURPRISE = { key: "bee", name: "a bumblebee", clues: [0.9, 0.7, 0.05], pounce: false };

// Slider ranges, shared by the page and the tests.
export const RANGES = {
  clue: { min: 0, max: 1, step: 0.05 },
  pull: { min: -6, max: 6, step: 0.5 },
  mood: { min: -4, max: 4, step: 0.5 },
};
