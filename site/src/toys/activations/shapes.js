// shapes.js · toy 1.4's world: the seven activations as specimens, and the flat-spot hunt.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the page, the bench, the guide and the tests all read this. The specimen label's
// "steepest" and "flat" lines are computed here from activations.js by the curves widget's
// sampler (widgets/curves/sample.js), never typed by hand, so they can't drift from the code.
// Only the range sentences are words, and tests/activations.test.js checks each one.
// Philosophical: seven shapes, one question each: where does a nudge stop mattering? Six of
// them have an answer you can drag to. One of them never stops listening.

import { activations, slopes, FLAT, LEAK, isFlat } from "./activations.js";
import { clean, flatSpots, grid, steepest, segments } from "../../widgets/curves/sample.js";

// The plot: totals from -6 to 6 in steps of 0.05; answers from -1.5 to 2 (ReLU climbs off the top,
// and the plot draws an arrow there to say it keeps going).
export const RANGE = { min: -6, max: 6, step: 0.05 };
export const Y = { min: -1.5, max: 2 };

export const ACTS = [
  { key: "step", hint: "Try anywhere except right at zero.", name: "Step", tone: "purple", breaks: [0],
    range: "0 or 1, nothing in between",
    looks: "a light switch: off, then on" },
  { key: "sign", hint: "Try anywhere except right at zero.", name: "Sign", tone: "purple", breaks: [0],
    range: "\u22121 or +1 (and 0 at exactly zero)",
    looks: "a no or a yes" },
  { key: "sigmoid", hint: "Try dragging further out toward either end.", name: "Sigmoid", tone: "purple",
    range: "between 0 and 1, never quite reaching either",
    looks: "a smooth S, Siggy's tail" },
  { key: "tanh", hint: "Try dragging further out toward either end.", name: "tanh", tone: "purple",
    range: "between \u22121 and 1, never quite reaching either",
    looks: "a taller S, centered on zero" },
  { key: "hardtanh", hint: "Try dragging further from zero, either way.", name: "Hard tanh", tone: "purple",
    range: "\u22121 to 1, and it gets there",
    looks: "tanh drawn with a ruler" },
  { key: "relu", hint: "Try the other side of zero.", name: "ReLU", tone: "purple",
    range: "0 and up, with no ceiling",
    looks: "flat, then a ramp" },
  { key: "leaky", hint: "", name: "Leaky ReLU", tone: "purple",
    range: "any number: gentle below zero, no ceiling above",
    looks: "a ramp with a gentle slope below zero" },
];
export const KEYS = ACTS.map((a) => a.key);

// The bonus after the hunt: no activation at all. Not one of the seven (it never goes flat, and it
// never bends either, which is its own problem: Toy 1.8).
export const LINE = {
  key: "line", name: "Straight line",
  looks: "no bend at all: the answer is the total",
  range: "any number, no floor and no ceiling",
  curve: { key: "line", label: "straight line", f: activations.line, slope: slopes.line, breaks: [], tone: "purple" },
};
export const act = (key) => {
  const a = ACTS.find((x) => x.key === key);
  if (!a) throw new Error(`shapes.js: no activation "${key}"`);
  return a;
};

// The functions as the curves widget wants them.
export const CURVES = ACTS.map((a) => ({ key: a.key, label: a.name, f: activations[a.key], slope: slopes[a.key], breaks: a.breaks || [], tone: a.tone }));

const fmt1 = (n) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(1).replace(/\.0$/, "");
const nice = (n) => (Number.isInteger(Math.round(n * 1e6) / 1e6) ? fmt1(Math.round(n)) : `about ${fmt1(n)}`);

/** Everything the specimen label says about one activation, computed. */
export function profile(key) {
  const m = slopes[key];
  const spots = flatSpots(m, { ...RANGE, eps: FLAT });
  const top = steepest(m, RANGE);
  // Where it is steepest: the run of grid points at the top slope, widened to a corner next door
  // (ReLU's straight part starts exactly at its corner, 0, not at the first grid point 0.05).
  const xs = grid(RANGE);
  const at = xs.filter((x) => { const v = m(x); return v !== null && Math.abs(Math.abs(v) - Math.abs(top.slope)) < 1e-12; });
  let lo = at[0], hi = at[at.length - 1];
  if (lo > RANGE.min && m(clean(lo - RANGE.step)) === null) lo = clean(lo - RANGE.step);
  if (hi < RANGE.max && m(clean(hi + RANGE.step)) === null) hi = clean(hi + RANGE.step);
  return { key, spots, neverFlat: spots.length === 0, steepest: top.slope, steepestAt: top.at, steepestOnce: at.length === 1, steepFrom: lo, steepTo: hi };
}

/** The flat spots in words: "below 0", "beyond about ±4.6", "everywhere except at 0", "never". */
export function describeSpots(spots) {
  const { min, max } = RANGE;
  if (!spots.length) return "never, anywhere";
  if (spots.length === 2 && spots[0].from === min && spots[1].to === max) {
    const [a, b] = spots;
    if (a.to === b.from) return `everywhere except at ${fmt1(a.to)}`;
    if (Math.abs(a.to + b.from) < 1e-6) {
      const whole = Number.isInteger(Math.round(b.from * 1e6) / 1e6);
      return `beyond ${whole ? "" : "about "}\u00b1${fmt1(b.from)}`;
    }
  }
  return spots.map((s) => (s.from === min && s.to === max ? "everywhere"
    : s.from === min ? `below ${nice(s.to)}`
    : s.to === max ? `above ${nice(s.from)}`
    : `from ${nice(s.from)} to ${nice(s.to)}`)).join(" and ");
}

/** The steepest slope in words. A jump or a corner has no single slope, and the words say so
 *  rather than gloss it (GPT's review: "1, everywhere from -1 to 1" hid hard tanh's corners). */
export function describeSteepest(p) {
  if (p.steepest === 0) return "0 except at the jump, where there's no single slope";
  const m = Math.round(p.steepest * 1e6) / 1e6;
  if (p.steepestOnce) return `${m}, at ${fmt1(p.steepestAt)}`;
  if (p.steepTo === RANGE.max) return `${m}, everywhere above ${fmt1(p.steepFrom)}`;
  return `${m}, strictly between ${fmt1(p.steepFrom)} and ${fmt1(p.steepTo)} (no single slope at the corners)`;
}

// ---------- the challenge: the flat-spot hunt ----------
// A find is either the dot parked where the active activation is flat (by the learner's own hand),
// or the "never flat" button pressed for the one activation that has no flat spot.
export const NEVER = KEYS.filter((k) => profile(k).neverFlat);
export const judgeDot = (key, z) => isFlat(key, z);
export const judgeNever = (key) => NEVER.includes(key);

// Tiny pictures of each shape (goal card, tracker), each scaled to its own box so it reads as an
// icon: x from -3 to 3, y stretched to fit.
export function sparkPath(key, w = 40, h = 24, pad = 3) {
  const f = activations[key];
  const segs = segments(f, { min: -3, max: 3, n: 60, breaks: act(key).breaks || [] });
  const ys = segs.flat().map(([, y]) => y);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const X = (x) => pad + ((x + 3) / 6) * (w - 2 * pad);
  const Yp = (y) => h - pad - ((y - lo) / (hi - lo || 1)) * (h - 2 * pad);
  return segs.map((s) => s.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Yp(y).toFixed(1)}`).join(" ")).join(" ");
}
/** The faint zero line in a tiny picture, so Step (0 to 1) and Sign (-1 to 1) don't look alike. */
export function sparkZero(key, w = 40, h = 24, pad = 3) {
  const ys = segments(activations[key], { min: -3, max: 3, n: 60, breaks: act(key).breaks || [] }).flat().map(([, y]) => y);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const y = h - pad - ((0 - lo) / (hi - lo || 1)) * (h - 2 * pad);
  return `M1 ${y.toFixed(1)} H${w - 1}`;
}

// ---------- how the readout writes numbers ----------
const fmtN = (n, d) => (n < 0 && Math.abs(n) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(n).toFixed(d);
/** Three decimals, unless rounding would turn a value that isn't a whole number into one (tanh at
 *  6 is 0.99999, not 1.000, and "never quite reaching 1" should stay visible): then as many digits
 *  as it takes, up to 7. */
export function fmtAnswer(y) {
  let d = y !== 0 && Math.abs(y) < 0.01 ? 4 : 3; // small answers keep a second significant digit
  while (d < 7 && !Number.isInteger(y) && Number.isInteger(Number(y.toFixed(d)))) d++;
  return fmtN(y, d);
}
/** A slope that is tiny but not zero says so, rather than reading 0.0000. */
export const fmtSlope = (m) => (m !== 0 && Math.abs(m) < 0.00005 ? "under 0.0001" : fmtN(m, 4));

export { LEAK, FLAT };
