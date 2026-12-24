// rbf.js: bumps that bend space. This is the real code "Bumps
// That Bend Space" runs, shown as it is, with no libraries. A
// bump sits at a centre on the map. A spot's closeness to it is
// 1 right on the bump and fades toward 0 far away. Re-plot every
// spot by its closeness to each bump ("bump space"), and a
// straight line there can split spots no straight line could
// split on the map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { score as lineScore } from "./perceptron.js";

// Closeness to one bump: a bell shape (a Gaussian), the bump
// Aggarwal writes with σ for its width.
export function closeness(spot, centre, width) {
  const dx = spot[0] - centre[0], dy = spot[1] - centre[1];
  return Math.exp(-(dx * dx + dy * dy) / (2 * width * width));
}

// A spot in bump space: its closeness to bump A, and to bump B
// (0 for everyone when there's no bump B).
export function toBumpSpace(spot, bumps, width) {
  return [0, 1].map((k) =>
    (bumps[k] ? closeness(spot, bumps[k], width) : 0));
}

// The network's score at a spot: a straight line in bump space
// (two pulls and a mood: Toy 1.2's perceptron, perceptron.js)
// applied to the spot's closenesses. Above 0 means "cozy".
// The bumps are the hidden layer; the line is the output.
export function score(spot, bumps, width, line) {
  return lineScore(line, toBumpSpace(spot, bumps, width));
}
