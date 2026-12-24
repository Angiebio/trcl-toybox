// widgets/pixels/smudge.js · ways to spoil a picture on purpose, the same way every time.
// v0.1 · 24DEC2026 · Flame Johnson (batch 3, for Toys 7.1 and 5.8)
//
// Practical: each function returns a new grid and leaves the old one alone. `rand` is a seeded
// generator (widgets/fit/rng.js `seeded`), so "smudge no. 7" is the same smudge for everyone and
// every "usually" in a test can be counted over hundreds of seeds.
//   flip(g, k, rand)               turn k squares, chosen at random, to their opposite (ink <-> paper)
//   specks(g, share, rand)         salt and pepper: a share of squares set to paper or full ink
//   rubOut(g, n, rand, radius)     n straight eraser strokes: ink under them is multiplied away
//   strayStrokes(g, n, rand, r)    n straight pen strokes of ink, laid over the picture
//   keepWindow(g, keep)            keep the squares where keep(col, row) is true, paper elsewhere
// rubOut and strayStrokes use grid.js's soft round brush (coverage = radius + 1/2 - distance,
// clamped to 0..1), the same brush tools/train-denoise.py draws its training smudges with, so the
// toy's buttons make the kinds of smudge Toy 5.8's cleaner learned from.
//
// Philosophical: a fair test of a memory spoils the picture in ways the memory didn't choose. Seeds
// keep the spoiling honest and repeatable: nobody, us included, gets to pick the easy smudges.

import { cloneGrid, createGrid, stroke } from "./grid.js";
import { shuffle } from "../fit/rng.js";

export function flip(g, k, rand) {
  const out = cloneGrid(g);
  for (const i of shuffle(g.v.length, rand).slice(0, k)) out.v[i] = out.v[i] > 0.5 ? 0 : 1;
  return out;
}

export function specks(g, share, rand) {
  const out = cloneGrid(g);
  for (let i = 0; i < out.v.length; i++) if (rand() < share) out.v[i] = rand() < 0.5 ? 0 : 1;
  return out;
}

// A straight stroke between two random points inside the picture's border, as a coverage mask.
function strokeMask(g, rand, radius) {
  const m = createGrid(g.cols, g.rows);
  const at = (n) => 1 + rand() * (n - 2);
  stroke(m, at(g.cols), at(g.rows), at(g.cols), at(g.rows), { radius, soft: 1 });
  return m;
}

export function rubOut(g, n, rand, radius = 1.2) {
  const out = cloneGrid(g);
  for (let s = 0; s < n; s++) {
    const m = strokeMask(g, rand, radius);
    out.v.forEach((x, i) => { out.v[i] = x * (1 - m.v[i]); });
  }
  return out;
}

export function strayStrokes(g, n, rand, radius = 0.75) {
  const out = cloneGrid(g);
  for (let s = 0; s < n; s++) {
    const m = strokeMask(g, rand, radius);
    out.v.forEach((x, i) => { out.v[i] = Math.max(x, m.v[i]); });
  }
  return out;
}

export function keepWindow(g, keep) {
  const out = createGrid(g.cols, g.rows);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) if (keep(c, r)) out.v[r * g.cols + c] = g.v[r * g.cols + c];
  }
  return out;
}
