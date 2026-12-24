// world.js · Toy 1.8's little world: "just enough is fun", the XOR of wiggling and noise.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: a point is { x: [wiggle, noise], c } with c = 1 for fun. One trick at a time is fun
// (the feather wiggles quietly; the paper bag crinkles but sits still); none is boring (a sock);
// both at once is too much (the robot vacuum). That's exclusive-or: fun when exactly one is on.
// Three points sit around each corner, so a learner sees groups, not lonely dots.
// The network settings (step size 1, seed 7, two hidden units) are the ones the tour uses;
// stuckStats() is what the page prints about how often small networks get stuck.
// Philosophical: XOR is famous for being the smallest thing a single line can't do. A cat
// knows it without being told: a little excitement is a toy, too much is a monster.

import { makeNet, step, mistakes } from "../../widgets/plane/mlp.js";
import { lossOf } from "../../widgets/plane/models.js";

export const AXES = {
  x: { label: "how much it wiggles", low: "still", high: "wiggly" },
  y: { label: "how much noise it makes", low: "quiet", high: "noisy" },
};
export const NAMES = ["not fun", "fun"];

export const POINTS = [
  { x: [0.14, 0.16], c: 0, key: "sock", name: "a sock (boring)" },
  { x: [0.26, 0.08], c: 0 },
  { x: [0.08, 0.3], c: 0 },
  { x: [0.86, 0.15], c: 1, key: "feather", name: "the feather wand" },
  { x: [0.74, 0.08], c: 1 },
  { x: [0.92, 0.3], c: 1 },
  { x: [0.15, 0.85], c: 1, key: "bag", name: "a crinkly paper bag" },
  { x: [0.08, 0.7], c: 1 },
  { x: [0.28, 0.92], c: 1 },
  { x: [0.85, 0.86], c: 0, key: "vacuum", name: "the robot vacuum (too much)" },
  { x: [0.72, 0.92], c: 0 },
  { x: [0.92, 0.72], c: 0 },
];

/** One straight line's starting place (a perceptron with a bias): wiggly things are fun. */
export const LINE_START = { w: [1, 0], b: -0.5 };
export const LINE_RATE = 0.5;
/** The network the tour uses. */
export const NET = { hidden: 2, seed: 7, rate: 1 };
/** "Train it with no bend": this many steps from a fresh start, to see it stay straight. */
export const FLAT_STEPS = 300;
/** Stuck: no solution within this many steps. */
export const PATIENCE = 6000;
export const SOLVED_LOSS = 0.15;

/** Train a fresh network; returns { solved, steps }. */
export function trainNet(points, { hidden = NET.hidden, bend = "tanh", seed = NET.seed, rate = NET.rate, patience = PATIENCE } = {}) {
  const net = makeNet({ hidden, bend, seed });
  for (let t = 1; t <= patience; t++) {
    const before = step(net, points, rate); // the loss before this step
    // The same test the toy's network uses to stop (models.js, mlpModel.done), skipped while the
    // loss is still high: a solution can then be noticed at most one step late, and the last step
    // is always checked, so "solved within PATIENCE steps" means exactly what it says.
    if ((before < 2 * SOLVED_LOSS || t === patience) && mistakes(net, points) === 0 && lossOf(net, points) < SOLVED_LOSS) {
      return { solved: true, steps: t, net };
    }
  }
  return { solved: false, steps: patience, net };
}
let stats = null;
/** How many of 200 starts (seeds 1–200) fail to solve the starting points, for 2, 3 and 4 hidden units. */
export function stuckStats() {
  if (stats) return stats;
  stats = { starts: 200, patience: PATIENCE, stuck: {} };
  for (const hidden of [2, 3, 4]) {
    let stuck = 0;
    for (let seed = 1; seed <= 200; seed++) if (!trainNet(POINTS, { hidden, seed }).solved) stuck++;
    stats.stuck[hidden] = stuck;
  }
  return stats;
}
