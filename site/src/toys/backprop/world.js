// world.js · Toy 2.2's world: a 2-2-1 network, one example to walk backward, one to do by hand.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: "score" in the blank formulas, as on the bench)
//
// Practical: two clues from Toy 1.1 (wiggle, huge), two helpers, Siggy; every neuron uses the S.
// The ouch is half the squared miss, as in the 1986 backprop paper (backprop.js).
//   TOUR       the robot vacuum (wiggle 0.6, huge 0.9; she should stay put) and starting pulls
//              that make her lean toward pouncing. The tour walks this one backward.
//   CHALLENGE  the big dog (wiggle 0.5, huge 1.0; stay put) with DIFFERENT starting pulls, so no
//              number the tour shows is a blank's answer (tests/backprop.test.js checks).
// BLANKS are the four numbers the learner works out by hand; each has its formula and a reader
// that pulls the true value out of backward(). The fifth part is halving the ouch with steps.
// Philosophical: "by hand" is the point. A learner who has multiplied four numbers along a road
// and seen them match the machine never again thinks backprop is magic.

import { backward } from "../../widgets/net/backprop.js";

export const NAMES = [["wiggle", "huge"], ["helper A", "helper B"], ["Siggy"]];
export const HELPER = ["A", "B"];
export const CLUE = ["wiggle", "huge"];

export const net = ({ W1, b1, v, c }) => [
  { pull: W1.map((r) => [...r]), mood: [...b1], bend: "sigmoid" },
  { pull: [[...v]], mood: [c], bend: "sigmoid" },
];

export const TOUR = {
  thing: "vacuum", name: "the robot vacuum", x: [0.6, 0.9], y: [0],
  start: { W1: [[2, -1], [1, 1]], b1: [0, -1], v: [2, 1], c: -1 },
};
export const CHALLENGE = {
  thing: "dog", name: "the big dog next door", x: [0.5, 1.0], y: [0],
  start: { W1: [[1.5, -0.5], [0.5, 1.5]], b1: [0, -1], v: [1.5, 1], c: -1 },
};

export const RANGES = {
  pull: { min: -6, max: 6, step: 0.1 },
  mood: { min: -4, max: 4, step: 0.1 },
  clue: { min: 0, max: 1, step: 0.05 },
  rate: { min: 0.1, max: 10, step: 0.1, start: 2 },
};

// The four blanks, in the order blame travels. `of(b)` reads the true value from backward().
export const BLANKS = [
  { key: "dOut", label: "Blame at Siggy's total", formula: "miss × her S's slope = (score − 0) × score × (1 − score)",
    of: (b) => b.blameTotal[1][0] },
  { key: "dV1", label: "Blame on the pull from helper A to Siggy", formula: "blame at her total × helper A's score",
    of: (b) => b.blamePull[1][0][0] },
  { key: "dA", label: "Blame at helper A's total", formula: "blame at her total × that pull × A's S slope, A's score × (1 − A's score)",
    of: (b) => b.blameTotal[0][0] },
  { key: "dW11", label: "Blame on the pull from wiggle to helper A", formula: "blame at A's total × wiggle",
    of: (b) => b.blamePull[0][0][0] },
];

// How close is close enough by hand: within 4%, or 0.002, whichever is looser. Rounding the
// numbers on screen (three decimals) and multiplying them lands well inside that (a test checks).
// (The 1e-12 forgives float dust: 0.029 − 0.027 is a hair over 0.002 in binary.)
export const closeEnough = (guess, truth) => Math.abs(guess - truth) <= Math.max(0.002, 0.04 * Math.abs(truth)) + 1e-12;

// Read a typed answer: allow a comma for a decimal point, a typographic minus, spaces.
export function readNumber(text) {
  const t = String(text).trim().replace(/\u2212/g, "-").replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
  return Number(t);
}

export const solveOf = (ex) => backward(net(ex.start), ex.x, ex.y);
