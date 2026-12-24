// world.js · toy 11.4, "The Loophole": the room, the fixed learner, the reward menu, the kittens.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: pay in points; reviews/loophole-v1/)
//
// Practical: one room with one bowl. Siggy is the maze toy's Q-learner with her dials fixed
// (FIXED): patient (0.99, so a treat 10 moves away still counts 90%), a middling learning rate,
// and exploring one move in five while she learns. "Her habit" switches exploring off so the
// learner can watch what she has learned to do; it also stops her learning, so watching doesn't
// change the habit (GPT's and Gemini's reviews). RULES is the menu of what you pay her for
// (rewards.js says exactly what each pays). The tests check every claim the tour makes on its
// kitten (SEEDS) and over many kittens, and the page checks the answer key at build time.
//
// Philosophical: the learner never changes how Siggy learns, only what she's paid for. That's the
// point: when she finds a loophole, the fault is in the payment, and so is the fix.

export const MAP = [
  "S.....",
  ".##.#.",
  "......",
  "..#..B",
];
export const FIXED = { alpha: 0.5, gamma: 0.99, eps: 0.2 };
export const HINT = { min: 0.5, max: 3, step: 0.5, tour: 1 };
export const RULES = [
  { key: "eat", label: "Treats only", says: "10 points for eating" },
  { key: "closer", label: "+ a step-closer hint", says: "10 points for eating, plus the hint for every move that takes her closer to the bowl" },
  { key: "near", label: "+ a near-the-bowl hint", says: "10 points for eating, plus the hint for every move that ends right next to the bowl" },
  { key: "fair", label: "+ a fair hint", says: "10 points for eating, plus a height hint: a step closer pays about the hint, a step back costs about the same" },
];
export const SEEDS = { pay: 2, hint: 7, literal: 7, fair: 3, faster: 1, challenge: 12 };
export const SHORTEST = 8; // moves from the door to the bowl
export const RECENT = 20;  // trips the "last 20" readouts look back over
