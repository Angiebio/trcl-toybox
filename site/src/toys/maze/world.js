// world.js · toy 11.2, "Siggy's Maze": the room, its treats and its vacuum, the dials, and the kittens.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: MAP is drawn in grid.js's letters (S start, # wall, t the treat by the door, B the
// bowl of treats, V the robot vacuum). The bowl is six moves away straight past the vacuum, or
// eight moves around it through the top passage; the treat is two moves from the start. What
// each square pays is grid.js's PAYS (t 3, B 10, V −10). DIALS are the slider ranges. SEEDS are
// the tour's kittens, each checked in tests/maze.test.js to do what its step says. The page works
// out, at build time with the answer key (solve.js), the patience at which the bowl starts to win.
//
// Philosophical: a small room with one temptation (a treat right by the door), one danger (the
// vacuum) and one prize (the bowl) is enough to meet every idea in Q-learning: news travelling
// backward, exploring, patience, and learning from a floor that won't behave.

export const MAP = [
  ".......",
  ".#...#.",
  "S.....B",
  ".##V##.",
  "t......",
];
export const DIALS = {
  alpha: { min: 0.05, max: 1, step: 0.05 },
  gamma: { min: 0, max: 0.99, step: 0.01 },
  eps: { min: 0, max: 1, step: 0.05 },
};
export const SLIP = 0.2;               // the mopped floor: one move in five slides sideways
export const START = { alpha: 0.5, gamma: 0.9, eps: 0.2, slip: 0 };
export const SEEDS = { first: 3, trap: 11, wander: 5, patience: 8, rate: 4, challenge: 21 };
export const NAMES = { t: "the treat by the door", B: "the bowl", V: "the vacuum", nap: "a nap (no ending in 40 moves)", loop: "going in circles" };
export const ROUTE_SHORT = 6, ROUTE_AROUND = 8; // moves to the bowl: straight past the vacuum, or around it
