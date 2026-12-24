// widgets/pixels/codes.js · the ways a small picture is written down, and turned into the numbers a
// network takes.
// v0.1 · 24DEC2026 · Flame Johnson (batch 3, for Toys 7.1, 7.2 and 5.8)
//
// Practical: pure functions between grid.js grids ({ cols, rows, v }, v from 0 to 1) and the lists
// of numbers networks use. Nothing here touches the page.
//   fromArt(rows)               pixel art written as strings, "#" ink and "." paper
//   toArt(grid)                 and back (handy in tests and error messages)
//   fromLevels(str, cols, top)  grey squares written as one digit each, 0 (paper) to `top` (ink)
//   toSpins(grid) / fromSpins   ink +1, paper -1 (a Hopfield network's way)
//   toBits(grid) / fromBits01   ink 1, paper 0 (a Boltzmann machine's way)
//   squaresOff(a, b)            how many squares' worth of ink differ (sum of |a - b|)
//   differ(a, b)                how many positions differ (two lists of ±1 or 0/1)
//   nearest(list, v)            the closest item in a list, and how far it is
// A grid cell counts as ink when it's more than half inked (`over`), so a soft pen stroke on the
// pad still gives a clean black-and-white picture.
//
// Philosophical: the same 100 squares can be written as #s and dots, as ±1s or as 0s and 1s. The
// picture doesn't change; only the network's way of counting does, and each toy says which.

import { createGrid } from "./grid.js";

export function fromArt(rows) {
  const cols = rows[0]?.length;
  if (!cols || rows.some((r) => r.length !== cols || /[^#.]/.test(r))) {
    throw new Error("codes.js: art rows must all be the same length, written with # and .");
  }
  const g = createGrid(cols, rows.length);
  rows.forEach((r, y) => { for (let x = 0; x < cols; x++) g.v[y * cols + x] = r[x] === "#" ? 1 : 0; });
  return g;
}

export const toArt = (g, over = 0.5) =>
  Array.from({ length: g.rows }, (_, y) => Array.from(g.v.subarray(y * g.cols, (y + 1) * g.cols), (x) => (x > over ? "#" : ".")).join(""));

export function fromLevels(str, cols, top = 4) {
  if (str.length % cols || /[^0-9]/.test(str)) throw new Error(`codes.js: ${str.length} levels don't fill rows of ${cols}`);
  const g = createGrid(cols, str.length / cols);
  for (let i = 0; i < str.length; i++) g.v[i] = Math.min(top, +str[i]) / top;
  return g;
}

export const toSpins = (g, over = 0.5) => Array.from(g.v, (x) => (x > over ? 1 : -1));
export function fromSpins(s, cols, rows = s.length / cols) {
  const g = createGrid(cols, rows);
  s.forEach((x, i) => { g.v[i] = x > 0 ? 1 : 0; });
  return g;
}

export const toBits = (g, over = 0.5) => Array.from(g.v, (x) => (x > over ? 1 : 0));
export function fromBits01(b, cols, rows = b.length / cols) {
  const g = createGrid(cols, rows);
  b.forEach((x, i) => { g.v[i] = Math.max(0, Math.min(1, x)); });
  return g;
}

export function squaresOff(a, b) {
  const va = a.v ?? a, vb = b.v ?? b;
  if (va.length !== vb.length) throw new Error("codes.js: two pictures of different sizes");
  let s = 0;
  for (let i = 0; i < va.length; i++) s += Math.abs(va[i] - vb[i]);
  return s;
}

export function differ(a, b) {
  if (a.length !== b.length) throw new Error("codes.js: two lists of different lengths");
  let n = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
  return n;
}

/** The closest item in `list` to `v` (by `dist`, `differ` by default): { index, dist }. */
export function nearest(list, v, dist = differ) {
  let index = -1, best = Infinity;
  list.forEach((x, i) => { const d = dist(x, v); if (d < best) { best = d; index = i; } });
  return { index, dist: best };
}
