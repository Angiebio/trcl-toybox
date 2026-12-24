// world.js · Toy 5.8's little world: strangers' digits, the smudges, the judges and the challenge.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: EXAMPLES are real digits by the 13 writers the cleaner never saw (exported by
// tools/train-denoise.py), 16 × 16 squares of grey (a quarter of ink at a time). FACTS are the
// held-out numbers the same script measured from the rounded weights the browser runs. The
// smudge buttons use the pixel widget's smudge.js with the same brush and ranges the training
// smudges used. Judging: Toy 1.9's digit reader reads any 16 × 16 picture (its 64 counts are
// 4 × each 2 × 2 patch of squares, which for these digits is exactly UCI's count), and "squares
// wrong" rounds two pictures to ink or paper at one half and counts where they differ.
//
// Philosophical: a cleaner that's judged only by how clean its pictures look can cheat by
// drawing a tidy 8 over a smudged 3. So it gets two judges: a ruler against the original, and a
// reader asking whether the digit survived.

import data from "./examples.json";
import facts from "./cleaner-facts.json";
import { clean } from "./cleaner.js";
import { read } from "../digits/reader.js";
import { fromLevels } from "../../widgets/pixels/codes.js";
import { specks, rubOut, strayStrokes } from "../../widgets/pixels/smudge.js";
import { createGrid, polyline, inkTotal } from "../../widgets/pixels/grid.js";
import { LESSONS } from "../rbm/world.js";

export const SIDE = 16;
export const N = 256;
export const FACTS = facts;
export const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const EXAMPLES = data.examples.map((e) => ({ ...e, grid: fromLevels(e.squares, SIDE) }));
export const examplesOf = (digit) => EXAMPLES.filter((e) => e.digit === digit);

// The pad's tools, in squares: the same sizes as the training smudges' strokes and rub-outs.
export const PEN = { radius: 0.75, soft: 1 };
export const ERASER = { radius: 1.2, soft: 1 };

// The three smudge buttons (each a fresh seeded smudge on what's on the pad).
export const SMUDGES = {
  specks: (g, rand) => specks(g, 0.15, rand),
  rubout: (g, rand) => rubOut(g, 2, rand, 1.2),
  scribble: (g, rand) => strayStrokes(g, 2, rand, 0.75),
};

/** Toy 1.9's 64 counts from 16 × 16 squares (0..1 each): each 2 × 2 patch is one block, × 4. */
export function countsOf(v) {
  const c = new Array(64).fill(0);
  for (let r = 0; r < SIDE; r++) for (let q = 0; q < SIDE; q++) c[(r >> 1) * 8 + (q >> 1)] += 4 * v[r * SIDE + q];
  return c;
}
export const readPicture = (v) => { const r = read(countsOf(v)); return { digit: r.guess, share: r.shares[r.guess], shares: r.shares }; };
/** Squares wrong: both rounded to ink or paper at one half, then compared. */
export function squaresWrong(a, b) { let n = 0; for (let i = 0; i < N; i++) if ((a[i] >= 0.5) !== (b[i] >= 0.5)) n++; return n; }
export const cleanPicture = (v, net) => clean(Array.from(v), net);

// Real digits the cleaner learned from: the first 100 of each kind by the 30 training writers, in
// black and white (Toy 7.2's lessons). "How far from a digit" is the squares wrong to the closest.
export const REAL = Object.entries(LESSONS).flatMap(([d, list]) => list.map((v) => ({ digit: +d, v })));
export function nearestReal(v) {
  let best = { dist: Infinity, digit: -1, v: null };
  for (const r of REAL) { const d = squaresWrong(r.v, v); if (d < best.dist) best = { dist: d, digit: r.digit, v: r.v }; }
  return best;
}

// Doodles that aren't digits, drawn with the pad's pen (strokes in squares), for the science
// section's claim and its test: the cleaner pulls each toward digit-land.
export const DOODLES = {
  heart: [[[8, 5], [6, 3], [4, 3], [3, 5], [4, 8], [8, 12], [12, 8], [13, 5], [12, 3], [10, 3], [8, 5]]],
  smiley: [[[8, 2], [4, 4], [3, 8], [4, 12], [8, 14], [12, 12], [13, 8], [12, 4], [8, 2]], [[6, 6], [6, 6.5]], [[10, 6], [10, 6.5]], [[5, 10], [8, 12], [11, 10]]],
  cat: [[[3, 13], [3, 4], [5, 2], [7, 5], [9, 5], [11, 2], [13, 4], [13, 13], [3, 13]], [[6, 8], [6, 8.5]], [[10, 8], [10, 8.5]]],
  house: [[[3, 13], [3, 7], [8, 2], [13, 7], [13, 13], [3, 13]], [[7, 13], [7, 9], [9, 9], [9, 13]]],
  star: [[[8, 2], [10, 13], [2, 6], [14, 6], [6, 13], [8, 2]]],
  letterA: [[[3, 14], [8, 2], [13, 14]], [[5, 10], [11, 10]]],
};
export function doodle(name) {
  const g = createGrid(SIDE, SIDE);
  for (const pts of DOODLES[name]) polyline(g, pts, PEN);
  return g;
}

// ---------- the challenge ----------
export const CLOSER = 10;   // a doodle counts when cleaning brings it this many squares closer to a real digit
export const MIN_INK = 15;  // squares' worth of ink before a drawing counts as a doodle
export const newProgress = () => ({ rescued: false, fooled: false, doodle: false });
export const solvedCount = (p) => [p.rescued, p.fooled, p.doodle].filter(Boolean).length;

/**
 * Judge what's on the pad. `from` is the stranger's digit it began as (null for a blank pad);
 * `own` says the learner changed it themselves since the last tour preset. Returns new ticks.
 */
export function judge(progress, { smudged, cleaned, from, own }) {
  if (!own) return [];
  const rs = readPicture(smudged), rc = readPicture(cleaned);
  const got = [];
  // A stranger's digit the reader misreads even unsmudged can't earn a rescue or a fool: the
  // mistake would be the reader's, not the smudge's or the cleaner's.
  if (from && readPicture(from.grid.v).digit !== from.digit) return got;
  if (from) {
    if (!progress.rescued && rs.digit !== from.digit && rc.digit === from.digit) { progress.rescued = true; got.push("rescued"); }
    if (!progress.fooled && rc.digit !== from.digit) { progress.fooled = true; got.push("fooled"); }
  } else if (!progress.doodle && inkTotal({ v: smudged }) >= MIN_INK && nearestReal(cleaned).dist <= nearestReal(smudged).dist - CLOSER) {
    progress.doodle = true; got.push("doodle");
  }
  return got;
}
