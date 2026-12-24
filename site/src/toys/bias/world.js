// world.js · Toy 1.3's little world: the playroom, where every toy wiggles, big or small.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: the same map as Toy 1.2 (wiggle across, size up), new points. Here the honest split
// is "wiggles more than about half", a line that runs nowhere near the zero-zero corner, so a line
// pinned there (no bias) can't do it: bestPinned() says how close it can get, and the page prints
// that number. The starting line is pinned and leans the right way, but too shallow.
// Philosophical: the bias is the least glamorous number in a neuron and the easiest to forget.
// This world is built so forgetting it costs something you can see.

export const AXES = {
  x: { label: "how much it wiggles", low: "still", high: "wiggly" },
  y: { label: "how big it is", low: "tiny", high: "huge" },
};
export const NAMES = ["not a toy", "a toy"];

export const POINTS = [
  { x: [0.84, 0.14], c: 1, key: "mouse", name: "the toy mouse" },
  { x: [0.9, 0.42], c: 1, key: "feather", name: "the feather wand" },
  { x: [0.66, 0.3], c: 1 },
  { x: [0.72, 0.62], c: 1 },
  { x: [0.64, 0.86], c: 1 },
  { x: [0.86, 0.78], c: 1 },
  { x: [0.16, 0.2], c: 0, key: "sock", name: "a sock" },
  { x: [0.34, 0.1], c: 0 },
  { x: [0.28, 0.48], c: 0 },
  { x: [0.38, 0.7], c: 0 },
  { x: [0.14, 0.82], c: 0 },
  { x: [0.44, 0.3], c: 0 },
];

/** Her starting line: pinned (no mood), toys below it, but far too shallow. */
export const START = { w: [0.3, -1], b: 0 };
export const RATE = 0.5;
/** For "where the pin doesn't hurt": keep at least this many of each kind on the map. */
export const MIN_EACH = 2;
