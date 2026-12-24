// search.js · every hill raced from its paw print, and from 81 starts across each map. The page's
// claims come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: race() for each hill's paw print gives the tour's numbers; a 9 × 9 grid of starts
// (skipping any start already near the cushion) gives the What we found table: how often each racer
// won each hill. Tests check every trophy can be earned and that no racer wins every hill.
// Philosophical: "no racer always wins" is a sentence about these hills and these settings, and we
// raced 400 starts to be allowed to write it.

import { HILLS, RACERS, race, winnerOf } from "./world.js";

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
