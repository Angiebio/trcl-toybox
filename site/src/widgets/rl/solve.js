// widgets/rl/solve.js · the exact answer key for a maze: the best possible guesses, worked out
// by planning instead of trying (value iteration, Bellman's dynamic programming).
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: Siggy never sees this. The tests and the page's build step use it to check claims
// like "with a discount of 0.95 the best route goes to the bowl" against the true optimum,
// rather than against one lucky run of Q-learning. It sweeps every square and move until no
// value changes by more than `tol`. On a slippery floor each move has three outcomes (meant,
// slid left, slid right), weighted by their chances, exactly as grid.js's slide() draws them.
//
// Philosophical: an answer key lets us say "she learned the best route" and mean it. A toy
// about learning by trial and error still deserves a teacher who knows the answer.

import { basic, move } from "./grid.js";

/** Q*: the best value of each move from each square, for these rules, discount and slip. */
export function solve(world, { gamma, slip = 0 }, rules = basic, tol = 1e-10, maxSweeps = 20000) {
  const n = world.cells.length;
  const Q = new Float64Array(n * 4);
  const V = new Float64Array(n);
  const live = (s) => world.cells[s] !== "#" && !rules.ends(world, s);
  const outcomes = (a) => (slip > 0
    ? [[a, 1 - slip], [(a + 1) % 4, slip / 2], [(a + 3) % 4, slip / 2]]
    : [[a, 1]]);
  for (let sweep = 0; sweep < maxSweeps; sweep++) {
    let change = 0;
    for (let s = 0; s < n; s++) {
      if (!live(s)) continue;
      for (let a = 0; a < 4; a++) {
        let q = 0;
        for (const [m, p] of outcomes(a)) {
          const s2 = move(world, s, m);
          const done = rules.ends(world, s2);
          q += p * (rules.reward(world, s, s2) + (done ? 0 : gamma * V[s2]));
        }
        change = Math.max(change, Math.abs(q - Q[s * 4 + a]));
        Q[s * 4 + a] = q;
      }
      V[s] = Math.max(Q[s * 4], Q[s * 4 + 1], Q[s * 4 + 2], Q[s * 4 + 3]);
    }
    if (change < tol) return { Q, V, sweeps: sweep + 1 };
  }
  throw new Error("solve.js: values didn't settle (is gamma below 1?)");
}

/** The best moves from a square (all moves within `tol` of the best). */
export function bestMoves(Q, s, tol = 1e-9) {
  const v = [0, 1, 2, 3].map((a) => Q[s * 4 + a]);
  const top = Math.max(...v);
  return [0, 1, 2, 3].filter((a) => v[a] >= top - tol);
}
