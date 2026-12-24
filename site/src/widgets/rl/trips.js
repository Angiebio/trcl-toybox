// widgets/rl/trips.js · whole trips through a maze: training many at once, and reading off what
// Siggy has learned (the route she'd take now, if she stopped exploring).
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: grid.js holds the learning rule a learner reads on the page; this file holds the
// loops around it. A trip starts at S and ends at a treat, the bowl, the vacuum, or after
// `cap` moves (she gets bored and naps; that's a time-out, not a place, so it isn't learned
// from as an ending). train() runs many trips fast for the Fast-forward button and the tests;
// route() replays her current best guesses with no exploring and no slipping, to say what
// she'd do now. Everything takes a seeded rand so a run can be replayed exactly.
//
// Philosophical: the arrows on the board are her beliefs; the route is what those beliefs
// would make her do. A learner (and a reviewer) should be able to check one against the other.

import { basic, best, choose, move, stepOnce, table } from "./grid.js";
import { stream } from "./rng.js";

export const CAP = 40; // moves before she gives up on a trip

/** One trip, learning as she goes. Returns where she went and what she was paid. */
export function trip(world, Q, o, rand, rules = basic, cap = CAP) {
  let s = world.start, paid = 0, moves = 0, end = "nap";
  const path = [s];
  while (moves < cap) {
    const e = stepOnce(world, Q, s, o, rand, rules);
    paid += e.r; moves++; s = e.s2; path.push(s);
    if (e.done) { end = world.cells[s]; break; }
  }
  return { path, paid, moves, end };
}

/**
 * Many trips from scratch with one seed. Returns her table, and per trip: moves, pay, ending.
 * o: { alpha, gamma, eps, slip }.
 */
export function train(world, o, trips, seed, rules = basic, cap = CAP) {
  const Q = table(world);
  const rand = stream(seed, 7);
  const log = [];
  for (let k = 0; k < trips; k++) log.push(trip(world, Q, o, rand, rules, cap));
  return { Q, log };
}

/**
 * The route her guesses point along right now: always the best-looking move, no slipping. Ties go to
 * the first in up, right, down, left order, so the answer key gives the same answer every time; with
 * { strict: true } a tie ends the route instead ("undecided": no favorite move there yet).
 * Stops at an ending, at `cap` moves, or when she'd walk in a loop.
 */
export function route(world, Q, rules = basic, cap = CAP, { strict = false } = {}) {
  let s = world.start;
  const path = [s], seen = new Set([s]);
  let paid = 0;
  for (let n = 0; n < cap; n++) {
    const top = best(Q, s);
    const ties = [0, 1, 2, 3].filter((m) => Q[s * 4 + m] >= top - 1e-12);
    // strict (the bench's display): a square whose best moves tie has no favorite yet, so the
    // route stops there rather than inventing one (GPT's and Gemini's reviews of Toy 11.2)
    if (strict && ties.length > 1) return { path, paid, end: "undecided", loop: false };
    const a = ties[0];
    const s2 = move(world, s, a);
    paid += rules.reward(world, s, s2);
    path.push(s2);
    if (rules.ends(world, s2)) return { path, paid, end: world.cells[s2], loop: false };
    if (seen.has(s2)) return { path, paid, end: "loop", loop: true };
    seen.add(s2); s = s2;
  }
  return { path, paid, end: "nap", loop: false };
}

/** Does a square have a clear favorite move yet (one move strictly better than the rest)? */
export function decided(Q, s) {
  const v = [Q[s * 4], Q[s * 4 + 1], Q[s * 4 + 2], Q[s * 4 + 3]];
  const top = Math.max(...v);
  return v.filter((x) => x >= top - 1e-9).length === 1;
}

/**
 * Her favorite move on every square she can stand on: 0 to 3, or −1 where moves tie (undecided);
 * −2 for walls and endings. Comparing two of these lists counts the squares whose arrow changed.
 */
export function favorites(world, Q) {
  return world.cells.map((c, s) => {
    if (c !== "." && c !== "S") return -2;
    const top = best(Q, s);
    const b = [0, 1, 2, 3].filter((a) => Q[s * 4 + a] >= top - 1e-12);
    return b.length === 1 ? b[0] : -1;
  });
}
export const changed = (a, b) => a.filter((f, i) => f !== b[i]).length;

/** The squares she can ever stand on: reachable from the door without stepping on an ending. */
export function reachable(world, rules = basic) {
  const seen = new Set([world.start]), queue = [world.start];
  while (queue.length) {
    const s = queue.shift();
    for (let a = 0; a < 4; a++) {
      const s2 = move(world, s, a);
      if (seen.has(s2) || rules.ends(world, s2)) continue;
      seen.add(s2); queue.push(s2);
    }
  }
  return seen;
}

export { choose };
