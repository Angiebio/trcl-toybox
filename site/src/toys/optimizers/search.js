// search.js · every hill raced from its paw print, and from 81 starts across each map. The page's
// claims come from here.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/optimizers-gemini/): shrinkingRate(), one check of "real training lowers the
//   learning rate as it goes": RMSProp on the plateau with a learning rate that shrinks each step.
// v0.1: the paw prints and the grid.
//
// Practical: race() for each hill's paw print gives the tour's numbers; a 9 × 9 grid of starts
// (skipping any start already near the cushion) gives the What we found table: how often each racer
// won each hill. Tests check every trophy can be earned and that no racer wins every hill.
// Philosophical: "no racer always wins" is a sentence about these hills and these settings, and we
// raced 400 starts to be allowed to write it.

import { HILLS, RACERS, RULES, hillOf, race, winnerOf } from "./world.js";
import { createWalker } from "../../widgets/landscape/walker.js";

const summary = (results) => Object.fromEntries(results.map((r) => [r.key, { touch: r.touch, settle: r.settle, flew: r.flew, end: r.walk.at, steps: r.walk.t }]));

export function raceFrom(hill, start) {
  const results = race(hill, start);
  return { winner: winnerOf(results), racers: summary(results) };
}

let cached = null;
export function search() {
  if (cached) return cached;
  const paw = {}, grid = {};
  for (const h of HILLS) {
    paw[h.key] = raceFrom(h, h.start);
    const wins = Object.fromEntries([...RACERS.map((r) => [r.key, 0]), ["none", 0]]);
    const starts = [];
    const { x: [x0, x1], y: [y0, y1] } = h.window;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
      const s = [x0 + (x1 - x0) * (0.07 + (0.86 * i) / 8), y0 + (y1 - y0) * (0.07 + (0.86 * j) / 8)];
      if (h.loss(s) <= 4 * h.ring) continue; // already at the cushion: no race
      const w = raceFrom(h, s).winner;
      wins[w ?? "none"]++;
      starts.push({ start: s, winner: w });
    }
    grid[h.key] = { wins, starts, n: starts.length };
  }
  cached = { paw, grid };
  return cached;
}

// RMSProp exactly as in optimizers.js, except that its learning rate shrinks as the race goes on:
// rate ÷ (1 + t ÷ T) at step t. The race keeps every learning rate fixed (the page says so); this
// is the "limits" section's one check of what a shrinking rate, common in real training, would do.
// Philosophical: the plateau's bouncing RMSProp isn't a flaw of RMSProp so much as of a learning
// rate that never calms down; give it one that does, and it sits.
export const SHRINK = { rate: 0.1, T: 20, keep: 0.9, hill: "plateau" };
export function shrinkingRate({ rate, T, keep, hill } = SHRINK) {
  const h = hillOf(hill);
  const optimizer = {
    name: "rmsprop-shrinking",
    init: () => ({ avg: [0, 0] }),
    next(w, g, s, t) {
      const r = rate / (1 + t / T);
      const avg = [0, 1].map((i) => keep * s.avg[i] + (1 - keep) * g[i] ** 2);
      const move = [0, 1].map((i) => (-r * g[i]) / (Math.sqrt(avg[i]) + 1e-8));
      return { w: [w[0] + move[0], w[1] + move[1]], state: { avg } };
    },
  };
  const walk = createWalker({ surface: h, start: h.start, optimizer, ring: h.ring, stopOnArrival: false, maxSteps: RULES.maxSteps, margin: 0.5 });
  walk.run();
  let settle = null, t = walk.losses.length - 1;
  if (walk.status !== "flew" && walk.losses[t] <= h.ring) {
    while (t > 0 && walk.losses[t - 1] <= h.ring) t--;
    settle = t;
  }
  return { touch: walk.arrivedAt, settle, walk };
}
