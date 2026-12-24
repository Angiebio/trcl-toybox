// world.js · Toy 9.4's little world: the digits, the survey's numbers, and the words built from them.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: the up-and-down recipe, the challenge's new part)
//
// Practical: digits.json holds the 200 lessons (20 of each digit, by the 30 training writers) and
// the 500 test digits (50 of each, by 13 other writers), both made by tools/export-augment.py.
// survey.json holds every recipe the page talks about, taught 20 times by the bench's own code
// (tools/survey-augment.mjs); tests/augment.test.js re-teaches sample runs and checks them. The
// tour's run-1 numbers and the science section's averages are computed here from that file, so
// a sentence can't say one thing while the numbers say another.
// Philosophical: a toy about lessons should be clear about its own: who wrote them, who wrote the
// test, and how many runs stand behind each "usually".

import data from "./digits.json";
import survey from "./survey.json";
import { frame, summarize, floorPct, recipeOf, LINES } from "./score.js";
import { CHANGES } from "./changes.js";

export { survey };
export const LESSONS = data.lessons.map(([digit, s], i) => ({ i, digit, img: frame(s) }));
export const TEST = data.test.map(([digit, s], i) => ({ i, digit, img: frame(s) }));
export const SOURCE = data.source;
export const RUNS = survey.runs;
export const N = TEST.length;
export const EACH = N / 10;

/** The plain reader of run 1, as the survey taught it (the page shows it before anyone teaches). */
export const FIRST = summarize({ right: survey.first.right, mixups: survey.first.mixups, n: N });

// Lessons of one digit, in the file's order (the strip's "another one" walks through these).
export const lessonsOf = (d) => LESSONS.filter((l) => l.digit === d);

// ---------- the survey, averaged ----------
const R = survey.recipes;
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
export const KEY = {
  plain: "none", side: "sideways", ud: "updown", both: "sideways+updown", bothTurns: "turns+sideways+updown",
  turns: "turns", mirror: "mirror", upside: "upside", bothUpside: "upside+sideways+updown",
  all: "turns+mirror+upside+sideways+updown",
};
/** One recipe's averages over the survey's runs, as percents (cut to one decimal) and raw. */
export function average(key) {
  const runs = R[key];
  if (!runs) throw new Error(`world.js: the survey has no recipe "${key}"`);
  const m = (f) => mean(runs.map(f));
  const raw = {
    center: m((r) => r.center / N), ring1: m((r) => r.ring1 / (8 * N)), ring2: m((r) => r.ring2 / (16 * N)),
    side2: m((r) => r.side2 / (2 * N)), updown2: m((r) => r.updown2 / (2 * N)), swaps: m((r) => r.swaps),
    perDigit: [...Array(10)].map((_, d) => m((r) => r.perDigit[d] / EACH)),
  };
  const pct = (x) => (Math.floor(x * 1000 + 1e-9) / 10).toFixed(1);
  return {
    raw, runs: runs.length,
    center: pct(raw.center), ring1: pct(raw.ring1), ring2: pct(raw.ring2), side2: pct(raw.side2), updown2: pct(raw.updown2),
    swaps: raw.swaps.toFixed(1), perDigit: raw.perDigit.map(pct),
    // in how many runs each part of the challenge would be earned
    parts: Object.fromEntries(["proof", "only", "six"].map((k) => [k, runs.filter((r) => r.parts.includes(k)).length])),
    worse: runs.filter((r, i) => r.center < R.none[i].center).length, // runs where "as written" got worse
    better: runs.filter((r, i) => r.center > R.none[i].center).length,
    maxSwaps: Math.max(...runs.map((r) => r.swaps)), minSwaps: Math.min(...runs.map((r) => r.swaps)),
  };
}
export const AVG = Object.fromEntries(Object.entries(KEY).map(([name, key]) => [name, average(key)]));

// The run-1 plain reader's numbers the tour states, cut so none reads as more than it is.
const ringPct = (y, ring) => floorPct(y[ring], y[`${ring}Of`]);
export const TOUR = {
  center: floorPct(FIRST.center, N), centerRight: FIRST.center,
  ring1: ringPct(FIRST, "ring1"), ring2: ringPct(FIRST, "ring2"),
  worst: { pct: floorPct(FIRST.worst.right, N), dx: FIRST.worst.dx, dy: FIRST.worst.dy },
};

export const CHANGE_NAMES = Object.fromEntries(Object.entries(CHANGES).map(([k, c]) => [k, c.name]));
export const ALL_KEYS = recipeOf(KEY.all);
export { LINES };

/** "2 left, 1 down", or "as written". */
export function way(dx, dy) {
  const parts = [];
  if (dx) parts.push(`${Math.abs(dx)} ${dx > 0 ? "right" : "left"}`);
  if (dy) parts.push(`${Math.abs(dy)} ${dy > 0 ? "down" : "up"}`);
  return parts.length ? `nudged ${parts.join(", ")}` : "as written";
}
