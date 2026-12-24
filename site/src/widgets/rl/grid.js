// grid.js: Siggy's maze, and how she learns it (Q-learning).
// The real code the toy runs. v0.1 · 24DEC2026 · Flame Johnson.
import { pick } from "./rng.js";

// The maze is drawn as text, one row per string:
//   S start   # wall   . floor   t a treat   B a bowl of treats
//   V the robot vacuum
export const MOVES = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const MOVE_NAMES = ["up", "right", "down", "left"];

export function parse(rows) {
  const h = rows.length, w = rows[0].length;
  const cells = rows.join("").split("");
  return { w, h, cells, start: cells.indexOf("S") };
}

// One move. A wall or the edge means she stays where she is.
export function move(world, s, a) {
  const x = (s % world.w) + MOVES[a][0];
  const y = Math.floor(s / world.w) + MOVES[a][1];
  if (x < 0 || y < 0 || x >= world.w || y >= world.h) return s;
  const s2 = y * world.w + x;
  return world.cells[s2] === "#" ? s : s2;
}

// On a mopped (slippery) floor she sometimes slides sideways:
// a share `slip` of her moves go left or right of where she meant.
export function slide(a, slip, rand) {
  if (slip > 0 && rand() < slip) return (a + (rand() < 0.5 ? 1 : 3)) % 4;
  return a;
}

// What each square pays when she steps onto it, and whether her
// trip ends there. Every other square pays 0.
export const PAYS = { t: 3, B: 10, V: -10 };
export const basic = {
  reward: (world, s, s2) => PAYS[world.cells[s2]] || 0,
  ends: (world, s2) => world.cells[s2] in PAYS,
};

// Her guesses: Q[s * 4 + a] is how good move a looks from square
// s: the treats she expects, counting later ones a bit less.
export const table = (world) => new Float64Array(world.cells.length * 4);
export const best = (Q, s) =>
  Math.max(Q[s * 4], Q[s * 4 + 1], Q[s * 4 + 2], Q[s * 4 + 3]);

// Choose: usually her best-looking move (ties by a coin), but a
// share eps of the time a random one, to explore.
export function choose(Q, s, eps, rand) {
  if (eps > 0 && rand() < eps) return pick(4, rand);
  const top = best(Q, s);
  const ties = [0, 1, 2, 3].filter((a) => Q[s * 4 + a] >= top - 1e-12);
  return ties[pick(ties.length, rand)];
}

// Learn from one move (Watkins, 1989): blend the old guess with
// what just happened, the treat r plus the best guess from where
// she landed, worth gamma as much because it's one move later.
//   alpha: how much one move's news changes her guess
//   gamma: how much a treat one move later counts (0 to 1)
export function learn(Q, s, a, r, s2, done, alpha, gamma) {
  const later = done ? 0 : gamma * best(Q, s2);
  const i = s * 4 + a;
  Q[i] = (1 - alpha) * Q[i] + alpha * (r + later);
}

// One move of a trip, all of it: choose, slide, land, learn.
export function stepOnce(world, Q, s, o, rand, rules = basic) {
  const a = choose(Q, s, o.eps, rand);
  const s2 = move(world, s, slide(a, o.slip || 0, rand));
  const r = rules.reward(world, s, s2);
  const done = rules.ends(world, s2);
  learn(Q, s, a, r, s2, done, o.alpha, o.gamma);
  return { a, s2, r, done };
}
