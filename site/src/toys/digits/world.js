// world.js · Toy 1.9's little world: the ten digits, real ones from strangers, and the challenge.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: everything the bench and the tests share. EXAMPLES and MISREADS are real 32 × 32
// bitmaps from the 13 writers the reader never saw (exported by tools/train-digits.py); FACTS
// are the numbers the page states, computed by that script from the rounded weights the browser
// runs. The challenge rules live here as plain functions, so a test can prove that no tour
// preset earns a tick: a tick needs a drawing the learner made (strokes, no example underneath)
// with enough ink to be a digit, read as the digit the learner picked.
//
// Philosophical: the honest way to give credit is to be specific about what earned it. Loading
// a stranger's 7 and watching it read as 7 proves the reader can read; it doesn't prove you can
// write a 7 the reader understands.

import data from "./examples.json";
import facts from "./reader-facts.json";
import { fromBits, inkTotal } from "../../widgets/pixels/grid.js";

export const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const FACTS = facts;
export const EXAMPLES = data.examples.map((e) => ({ ...e, grid: fromBits(e.rows, 32) }));
export const MISREADS = data.misreads.map((e) => ({ ...e, grid: fromBits(e.rows, 32) }));
export const examplesOf = (digit) => EXAMPLES.filter((e) => e.digit === digit);

// A reading only counts with at least this much ink on the pad (in squares' worth, 0..1 each).
// One dab of the pen is about 25; the thinnest real digit we tried is well over 100.
export const MIN_INK = 40;
export const MISTAKES_GOAL = 3;

/** Is what's on the pad the learner's own drawing, with enough ink to judge? */
export function ownDrawing(pad) {
  return !pad.base && pad.strokes.some((s) => !s.erase) && inkTotal(pad.grid) >= MIN_INK;
}

export const newProgress = () => ({ solved: DIGITS.map(() => false), mistakes: [] });

/**
 * After a stroke ends: tick the target digit if the learner drew it and the reader read it right.
 * Returns "solved" (a new tick), "again" (already ticked), "miss" (read as something else) or
 * null (nothing to judge: no target, not their own drawing, not enough ink).
 */
export function judge(progress, pad, target, guess) {
  if (target === null || target === undefined || !ownDrawing(pad)) return null;
  if (guess !== target) return "miss";
  if (progress.solved[target]) return "again";
  progress.solved[target] = true;
  return "solved";
}

/** Pin a mistake the learner found: their digit, read as another. One of each pair. */
export function pin(progress, pad, target, guess) {
  if (target === null || target === undefined || guess === target || !ownDrawing(pad)) return false;
  if (progress.mistakes.some((m) => m.drawn === target && m.read === guess)) return false;
  progress.mistakes.push({ drawn: target, read: guess });
  return true;
}

export const solvedCount = (progress) => progress.solved.filter(Boolean).length;

/** The next digit without a tick, counting on from `after` (wrapping round), or `after` if all ten are done. */
export function nextUnsolved(progress, after = -1) {
  for (let k = 1; k <= 10; k++) {
    const d = (((after + k) % 10) + 10) % 10;
    if (!progress.solved[d]) return d;
  }
  return after < 0 ? 0 : after;
}
export const pct = (right, n) => Math.round((1000 * right) / n) / 10; // one decimal place
