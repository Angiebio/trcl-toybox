// world.js · Toy 4.1's little world: the folding stack, the wide layer's pegs, the jiggle, the bill.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
//
// Practical: everything the bench, the page and the tests share, built on fold.js (the network the
// page shows) and pieces.js (the exact corner bookkeeping). Nothing here is typed in by hand that
// the code can work out: the zigzag's teeth, pieces and corners come from census(); the wide
// layer's pulls are solved so it passes through the zigzag at each of its neurons; the jiggle is
// seeded (jiggle no. 1 is the same jiggle for everyone) and its survey is counted, not guessed.
//
//   zigzag(folds)          the deep stack's answer on the strip, as an exact line
//   deepCount(folds)       { neurons: 2 × folds, pieces, corners, teeth }
//   wideNeeds(folds)       neurons one wide layer needs to copy that zigzag exactly: 2^folds (the
//                          proof is on the page and in tests/depth.test.js)
//   PEGS                   the wide builder's eight spots, 0, 1/8, …, 7/8
//   widePlan(on, folds)    the wide layer with neurons at the pegs that are on, pulls solved
//   judgeWide(on, folds)   { line, neurons, copied, miss, idle (pegs whose pull came out 0), flatStart }
//   jiggle(net, seed)      every pull and mood nudged by a bell-curve amount, spread JIGGLE_SD
//   survey(folds)          what 101 jiggles (nos. 1–101) leave of the zigzag
//   CHALLENGE, judgeChallenge(...), judgeGuess(...)   the "Your turn" rules
//
// Philosophical: depth's famous advantage is a hand-built thing. The same file that makes the
// beautiful zigzag also shakes it, and counts what's left, so the page can't tell only the
// flattering half of the story.

import { stack } from "./fold.js";
import { at as atLine, census, miss, netLine, wideLine } from "./pieces.js";
import { gauss, seeded } from "../../widgets/fit/rng.js";

export const MAX_FOLDS = 10;
export const JIGGLE_SD = 0.1; // Hanin & Rolnick (2019) shook the same network with spread 0.1
export const SURVEY_N = 101; // an odd number, so one jiggle sits exactly in the middle

/** The deep stack's answer on the whole strip (exact corners). */
export const zigzag = (folds) => netLine(stack(folds));

/** What the stack makes, and what it costs. */
export function deepCount(folds) {
  return { folds, neurons: 2 * folds, ...census(zigzag(folds)) };
}

/** The fewest neurons one wide layer needs to copy the k-fold zigzag exactly. */
export const wideNeeds = (folds) => 2 ** folds;

/** The bill, fold by fold, for the table on the bench. */
export const BILL = Array.from({ length: MAX_FOLDS }, (_, i) => {
  const c = deepCount(i + 1);
  return { folds: i + 1, deep: c.neurons, pieces: c.pieces, teeth: c.teeth, wide: wideNeeds(i + 1) };
});

// ---------- the wide builder ----------
export const PEGS = [0, 1, 2, 3, 4, 5, 6, 7].map((j) => j / 8);
export const PEG_NAMES = ["0", "1/8", "2/8", "3/8", "4/8", "5/8", "6/8", "7/8"];
export const TARGETS = [1, 2, 3]; // folds of the zigzag to copy: 1, 2 and 4 teeth

/**
 * One wide layer with a neuron at each peg that's on (on: array of 8 booleans). Before its first
 * neuron every neuron is asleep, so the answer stays at 0; after that, the pulls are solved so the
 * line passes through the zigzag at each later neuron's spot and at the strip's end.
 */
export function widePlan(on, folds) {
  const target = zigzag(folds);
  const spots = PEGS.filter((_, j) => on[j]);
  const neurons = [];
  let height = 0, prevSlope = 0;
  spots.forEach((t, i) => {
    const next = i + 1 < spots.length ? spots[i + 1] : 1;
    const want = atLine(target, next);
    const slope = (want - height) / (next - t);
    neurons.push({ at: t, pull: slope - prevSlope });
    height = want;
    prevSlope = slope;
  });
  return neurons;
}

/** How the learner's wide layer does against the k-fold zigzag. */
export function judgeWide(on, folds) {
  const neurons = widePlan(on, folds);
  const line = wideLine(neurons);
  const gap = miss(line, zigzag(folds));
  const idle = neurons.filter((n) => n.pull === 0).map((n) => PEGS.indexOf(n.at));
  return {
    neurons, line, miss: gap, copied: gap < 1e-12,
    count: neurons.length, idle, flatStart: !on[0] && neurons.length > 0,
    pieces: census(line).pieces,
  };
}

// ---------- the jiggle ----------
/** The same network with every pull and mood nudged by a bell-curve amount (spread JIGGLE_SD). */
export function jiggle(net, seed, sd = JIGGLE_SD) {
  const rand = seeded(seed);
  const j = (v) => v + sd * gauss(rand);
  return {
    layers: net.layers.map((L) => ({ pull: L.pull.map((w) => w.map(j)), mood: L.mood.map(j) })),
    out: { pull: net.out.pull.map(j), mood: j(net.out.mood) },
  };
}
export const jiggledLine = (folds, seed) => netLine(jiggle(stack(folds), seed));

/** What jiggles nos. 1–SURVEY_N leave of the k-fold zigzag. */
export function survey(folds, n = SURVEY_N) {
  const full = 2 ** folds;
  const counts = Array.from({ length: n }, (_, i) => census(jiggledLine(folds, i + 1)).pieces);
  const sorted = [...counts].sort((a, b) => a - b);
  return {
    folds, full, n, counts,
    median: sorted[(n - 1) >> 1], // n is odd: the middle jiggle's own count
    fewest: sorted[0], most: sorted[n - 1],
    keptAll: counts.filter((c) => c >= full).length,
    keptHalf: counts.filter((c) => c >= full / 2).length,
  };
}

// ---------- "Your turn" ----------
export const GALLIVAN_FOLDS = 12;
export const CHALLENGE = [
  { key: "lean", folds: 2, text: "Copy the 2-tooth zigzag with one wide layer, with no spare neurons" },
  { key: "four", folds: 3, text: "Copy the 4-tooth zigzag with one wide layer" },
  { key: "guess", folds: GALLIVAN_FOLDS, text: "Predict the bill for 12 folds" },
];
export const newProgress = () => ({ lean: false, four: false, guess: false });

/**
 * After the learner's own tap on a peg or a target: tick "lean" or "four" if what's on the bench
 * now earns it. Presets never call this, so a tour step can't hand over a tick.
 */
export function judgeChallenge(progress, on, folds) {
  const r = judgeWide(on, folds);
  const fresh = [];
  if (r.copied && folds === 2 && r.count === wideNeeds(2) && !progress.lean) { progress.lean = true; fresh.push("lean"); }
  if (r.copied && folds === 3 && !progress.four) { progress.four = true; fresh.push("four"); }
  return { result: r, fresh };
}

/** The learner's prediction for one wide layer at 12 folds: right, or which slip it looks like. */
export function judgeGuess(text) {
  const n = Number(String(text).replace(/[,\s]/g, ""));
  if (!Number.isFinite(n) || String(text).trim() === "") return { ok: false, kind: "empty" };
  const k = GALLIVAN_FOLDS, full = 2 ** k;
  if (n === full) return { ok: true, kind: "right", n };
  if (n === full - 1) return { ok: false, kind: "corners", n };
  if (n === 2 * k) return { ok: false, kind: "deep", n };
  if (n === full / 2) return { ok: false, kind: "teeth", n };
  if (n === k) return { ok: false, kind: "folds", n };
  return { ok: false, kind: n < full ? "low" : "high", n };
}
