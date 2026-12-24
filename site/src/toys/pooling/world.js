// world.js · Toy 9.3's little world: four pictures, two kinds of pooling, the wiggle test, and the
// challenge.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews, reviews/pooling-v1/): forgiveness counted over the spots of one window
//   (8 of 16, 48 of 64), so a learner can reproduce it; a whole-window slide that pushes ink off
//   the edge still moves the small map over (clipped), and wiggle() says so (`shifted`).
//
// Practical: everything the bench, the page and the tests share. Pictures are 16 × 16 grids of
// numbers from 0 to 1: Siggy's portrait; Siggy's edges (Toy 9.1's all-edges filter with one ring of
// padding so the map stays 16 wide, negatives set to 0 by ReLU, divided by 4 so it fits 0..1: a
// real feature map); one dot; or the learner's own drawing. The challenge has three parts, each
// judged against the picture as it was before any slide:
//   forgiven  a slide of one square that leaves the max-pooled map exactly as it was
//   noticed   a slide of one square that changes the max-pooled map
//   over      a slide of a whole window, straight, that moves the pooled map over by exactly one
//             square (nothing may fall off the edge)
// Credit needs a slide the learner made; tour presets never slide anything.
//
// Philosophical: "pooling makes a network shift-invariant" is the sentence this toy exists to
// correct, gently. It forgives some wiggles and not others, and a learner who has found one of
// each knows exactly how much to trust it.

import { SIGGY_ART } from "../../widgets/pixels/pictures.js";
import { correlate, kernelOf, relu, scaleBy } from "../../widgets/pixels/conv.js";
import { fromArt } from "../../widgets/pixels/pictures.js";
import { toRows } from "../../widgets/pixels/grid.js";
import { pool, slideMap } from "./pool.js";

export const SIZE = 16;
export const SIZES = [2, 4];
export const KINDS = ["max", "average"];
export const REACH = 4; // the slide buttons go at most 4 squares each way
export const EDGES = [[0, -1, 0], [-1, 4, -1], [0, -1, 0]]; // Toy 9.1's "All edges"

const siggy = () => toRows(fromArt(SIGGY_ART));
const edges = () => toRows(scaleBy(relu(correlate(fromArt(SIGGY_ART), kernelOf(EDGES), { pad: 1 })), 1 / 4));
const blank = () => Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
export const DOT = [6, 6]; // row, column: the top-left square of a 2-by-2 window (and of a 4-by-4)
const dot = () => { const m = blank(); m[DOT[0]][DOT[1]] = 1; return m; };

export const PICTURES = {
  siggy: { name: "Siggy", make: siggy },
  edges: { name: "Siggy's edges", make: edges },
  dot: { name: "One dot", make: dot },
  draw: { name: "Draw your own", make: blank },
};

export const same = (a, b) => a.length === b.length && a.every((row, r) => row.every((x, c) => Math.abs(x - b[r][c]) < 1e-12));
export const ink = (m) => m.flat().reduce((a, b) => a + b, 0);
export const changed = (a, b) => a.flat().filter((x, i) => Math.abs(x - b.flat()[i]) > 1e-12).length;

/**
 * What a slide of (dx, dy) from the starting picture does to the pooled map.
 * Returns { pooled, before (the pooled map before the slide), changed (pooled squares that
 * differ), moved (true when it's the old pooled map moved over by exactly one square), lost
 * (true when ink fell off the edge) }.
 */
export function wiggle(start, dx, dy, size, kind) {
  const before = pool(start, size, kind);
  const now = slideMap(start, dx, dy);
  const pooled = pool(now, size, kind);
  const lost = Math.abs(ink(now) - ink(start)) > 1e-9;
  const straight = (Math.abs(dx) === size && dy === 0) || (Math.abs(dy) === size && dx === 0);
  // moved over by one square (with whatever fell off the edge gone): true for any whole-window slide
  const shifted = straight && same(pooled, slideMap(before, Math.sign(dx), Math.sign(dy)));
  const moved = shifted && !lost;
  return { pooled, before, changed: changed(pooled, before), moved, shifted, lost, pixels: changed(now, start) };
}

export const CHALLENGE = [
  { key: "forgiven", name: "A slide it forgives", needs: "slide the picture one square so the max-pooled map stays exactly as it was" },
  { key: "noticed", name: "A slide it notices", needs: "slide the picture one square so the max-pooled map changes" },
  { key: "over", name: "A whole window", needs: "slide the picture a whole window's width, straight, without pushing any ink off the edge, so the pooled map moves over by exactly one square" },
];
export const newProgress = () => ({ forgiven: false, noticed: false, over: false });

/**
 * After the learner slides: which challenge parts this slide earns. `mine` must be true (the
 * learner made the slide). Returns the keys earned for the first time.
 */
export function judge(progress, start, dx, dy, size, kind, mine) {
  if (!mine || ink(start) === 0) return [];
  const w = wiggle(start, dx, dy, size, kind);
  const one = Math.abs(dx) + Math.abs(dy) === 1;
  const earned = {
    forgiven: one && kind === "max" && !w.lost && w.changed === 0,
    noticed: one && kind === "max" && w.changed > 0,
    over: w.moved,
  };
  const fresh = [];
  for (const c of CHALLENGE) if (earned[c.key] && !progress[c.key]) { progress[c.key] = true; fresh.push(c.key); }
  return fresh;
}
export const doneCount = (progress) => CHALLENGE.filter((c) => progress[c.key]).length;

/**
 * How forgiving a window is, exactly: a lone dot at every spot of one window (away from the grid's
 * edge, so every slide stays on the grid), four one-square slides from each: how many leave the
 * max-pooled map unchanged. 8 of 16 for a 2-by-2 window, 48 of 64 for 4-by-4. The page states them,
 * and the tests check them.
 */
export function forgiveness(size) {
  let tried = 0, forgiven = 0;
  for (let r = size; r < 2 * size; r++) for (let c = size; c < 2 * size; c++) {
    const m = blank(); m[r][c] = 1;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      tried++;
      if (wiggle(m, dx, dy, size, "max").changed === 0) forgiven++;
    }
  }
  return { tried, forgiven, share: forgiven / tried };
}
