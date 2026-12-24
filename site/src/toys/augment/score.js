// score.js · Toy 9.4's bookkeeping: unpacking the digits, summing up a test, the challenge's rules.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
//   v0.2 (Gemini's review): "Only what it's shown" asks for up and down, the way the tour didn't,
//   so it's a step beyond the tour instead of a copy of it.
//
// Practical: no JSON imports here, so tools/survey-augment.mjs can run it in Node with the same
// code the page runs. Every rule is written in whole counts out of the test's digits (500, 50 of
// each), so a share that prints as 80.0% can't be 79.96% underneath.
//   frame(s)                a 256-character digit (0-4 per square) to a 20 x 20 picture, 2 squares
//                           of paper all round
//   recipeKey(allowed)      "none", or the allowed changes in their fixed order, joined by "+"
//   summarize(result)       from changes.js test(): the counts the page shows
//   floorPct(right, n, dp)  a share as a percent, cut (not rounded) to dp places
//   PARTS, judge(...)       the three-part challenge; credit only for the learner's own recipe
//   versions(lesson, allowed, n)  the versions of one lesson the strip shows (seeded)
// Philosophical: a toy that teaches "keep the label true" had better keep its own numbers true:
// counts, not rounded shares, decide every tick.

import { SIZE, CHANGES, vary } from "./changes.js";
import { seeded } from "../../widgets/fit/rng.js";

export const MARGIN = 2;
export const KEYS = Object.keys(CHANGES);

export function frame(s) {
  if (s.length !== 256 || /[^0-4]/.test(s)) throw new Error("score.js: a digit is 256 squares, each 0 to 4");
  const img = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) img[(r + MARGIN) * SIZE + c + MARGIN] = +s[r * 16 + c] / 4;
  return img;
}

export const recipeKey = (allowed) => KEYS.filter((k) => allowed.includes(k)).join("+") || "none";
export const recipeOf = (key) => (key === "none" ? [] : key.split("+"));
export const recipeName = (allowed) => {
  const names = KEYS.filter((k) => allowed.includes(k)).map((k) => CHANGES[k].name.toLowerCase());
  return names.length ? names.join(", ") : "no changes";
};

// Cells of the 5 x 5 nudge grid, as [dx, dy], by how far they are from the middle.
const ALL = [];
for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) ALL.push([dx, dy]);
export const RING2 = ALL.filter(([dx, dy]) => Math.max(Math.abs(dx), Math.abs(dy)) === 2);
export const RING1 = ALL.filter(([dx, dy]) => Math.max(Math.abs(dx), Math.abs(dy)) === 1);

/** Everything the page shows about one tested reader, in whole counts. */
export function summarize({ right, mixups, n }) {
  const at = (dx, dy) => right[dy + 2][dx + 2];
  const sum = (cells) => cells.reduce((s, [dx, dy]) => s + at(dx, dy), 0);
  let worst = { right: Infinity, dx: 0, dy: 0 };
  for (const [dx, dy] of ALL) if (at(dx, dy) < worst.right) worst = { right: at(dx, dy), dx, dy };
  const each = mixups.map((row) => row.reduce((a, b) => a + b, 0)); // digits of each kind in the test
  const perDigit = mixups.map((row, d) => row[d]);
  const mix = [];
  mixups.forEach((row, d) => row.forEach((count, e) => { if (d !== e && count) mix.push({ count, drawn: d, read: e }); }));
  mix.sort((a, b) => b.count - a.count || a.drawn - b.drawn || a.read - b.read);
  return {
    n, each, right,
    mixupsOf: (d, e) => mixups[d][e],       // digit d read as e, as written
    center: at(0, 0),                       // as written, out of n
    ring1: sum(RING1), ring1Of: RING1.length * n,
    ring2: sum(RING2), ring2Of: RING2.length * n,
    side2: at(-2, 0) + at(2, 0), updown2: at(0, -2) + at(0, 2), pairOf: 2 * n,
    worst, perDigit, mixups: mix,
  };
}

/** A share as a percent, cut to `dp` places, never rounded up across a line it hasn't reached. */
export function floorPct(right, n, dp = 0) {
  const k = 10 ** dp;
  // the tiny nudge keeps 0.29 * 100 = 28.999… from losing a whole step
  const v = Math.floor((right * 100 * k) / n + 1e-9) / k;
  return v.toFixed(dp);
}

// The challenge, in whole counts. `plain` is the reader taught with no changes on the same run
// (the parts don't need it yet; hurtMost and the page's digit-by-digit table do).
export const LINES = { ring2: 0.8, center: 0.9, swaps: 4, shown: 0.8, other: 0.5 };
/** Sixes read as 9s plus nines read as 6s, as written. */
export const swaps69 = (y) => y.mixupsOf(6, 9) + y.mixupsOf(9, 6);
export const PARTS = [
  { key: "proof", name: "Nudge-proof",
    needs: "a recipe whose reader gets two-square nudges (the outer ring of the grid) at least 80% right on average, and digits as written at least 90% right",
    test: (y) => y.ring2 >= LINES.ring2 * y.ring2Of && y.center >= LINES.center * y.n },
  { key: "only", name: "Only what it's shown",
    needs: "a recipe whose reader gets the two-square nudges straight up and down at least 80% right, while the two-square nudges straight left and right stay under 50% (the tour does it sideways; this is the other way round)",
    test: (y) => y.updown2 >= LINES.shown * y.pairOf && y.side2 < LINES.other * y.pairOf },
  { key: "six", name: "Six or nine?",
    needs: "a recipe whose reader mixes up sixes and nines, as written, at least 4 times (a 6 read as a 9, or a 9 as a 6)",
    test: (y) => swaps69(y) >= LINES.swaps },
];

/** Which digit a recipe hurt most against the plain lessons (or null), in counts. */
export function hurtMost(y, plain) {
  let best = null;
  y.perDigit.forEach((r, d) => {
    const drop = plain.perDigit[d] - r;
    if (drop > 0 && (!best || drop > best.drop)) best = { digit: d, drop, plain: plain.perDigit[d], now: r, of: y.each[d] };
  });
  return best;
}

export const newProgress = () => Object.fromEntries(PARTS.map((p) => [p.key, false]));
export const doneCount = (p) => PARTS.filter((x) => p[x.key]).length;

/**
 * Tick any parts this tested recipe earns. `own`: the learner chose this recipe (not a tour
 * preset). Returns the keys earned just now.
 */
export function judge(progress, { yours, plain, own }) {
  if (!own || !yours || !plain) return [];
  const fresh = [];
  for (const part of PARTS) {
    if (!progress[part.key] && part.test(yours, plain)) { progress[part.key] = true; fresh.push(part.key); }
  }
  return fresh;
}

/** `n` versions of one lesson under a recipe, the same every time (seeded by the lesson and recipe). */
export function versions(lesson, allowed, n = 8) {
  const key = recipeKey(allowed);
  let seed = 17 + lesson.i * 131;
  for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = seeded(seed);
  return Array.from({ length: n }, () => vary(lesson.img, allowed, rand));
}
