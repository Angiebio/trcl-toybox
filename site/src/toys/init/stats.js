// stats.js · Toy 2.7's "we tried it 200 times" numbers, worked out at build time.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (Gemini's review): a comparison group for the flat-end count. The starts that did finish
//   are trained on to the same 2,000 steps and counted the same way (doneFlat), so "the unfinished
//   ones ended on flat ends" sits beside how often the finished ones did.
//
// Practical: the page says how often each kind of start gets all four things right within 2,000
// steps. Running the shown code (init.js, through the net widget's backward) 1,400 times takes
// seconds, so this file does the same arithmetic in plain number variables, in the same order,
// with the same tidy-rounding forward.js applies. tests/init.test.js checks that the two agree
// step for step, so these counts are the shown code's counts, only faster.
// Philosophical: "usually" is a number. If the page says a start usually works, it says how
// many times out of how many, and this is where it counted.

import { random, twins, dice } from "./init.js";
import { RATE, PATIENCE, GLOROT, THINGS, flatAnswers } from "./world.js";

const tidy = (v) => Math.round(v * 1e12) / 1e12; // forward.js's own rounding
const S = (z) => 1 / (1 + Math.exp(-z));
const X = THINGS.map((t) => t.clues), Y = THINGS.map((t) => t.want);

/** Unpack a widget-shaped network into the nine numbers this trainer uses. */
export function flat([h, o]) {
  return { a1: h.pull[0][0], a2: h.pull[0][1], b1: h.pull[1][0], b2: h.pull[1][1], ma: h.mood[0], mb: h.mood[1], va: o.pull[0][0], vb: o.pull[0][1], c: o.mood[0] };
}
export function unflat(n) {
  return [
    { pull: [[n.a1, n.a2], [n.b1, n.b2]], mood: [n.ma, n.mb], bend: "sigmoid" },
    { pull: [[n.va, n.vb]], mood: [n.c], bend: "sigmoid" },
  ];
}

/** One learning step from all four things, exactly as init.js trainStep does it. Mutates n. */
export function fastStep(n, rate = RATE) {
  let g = null;
  for (let k = 0; k < 4; k++) {
    const [x1, x2] = X[k];
    const za = tidy(n.ma + n.a1 * x1 + n.a2 * x2), zb = tidy(n.mb + n.b1 * x1 + n.b2 * x2);
    const ha = S(za), hb = S(zb);
    const zo = tidy(n.c + n.va * ha + n.vb * hb), o = S(zo);
    const dO = (o - Y[k]) * (o * (1 - o));
    const da = (0 + dO * n.va) * (ha * (1 - ha)), db = (0 + dO * n.vb) * (hb * (1 - hb));
    const e = { a1: da * x1, a2: da * x2, b1: db * x1, b2: db * x2, ma: da, mb: db, va: dO * ha, vb: dO * hb, c: dO };
    if (!g) g = e; else for (const key in g) g[key] += e[key];
  }
  for (const key in n) n[key] = n[key] - rate * g[key];
  return n;
}
const rightAll = (n) => {
  for (let k = 0; k < 4; k++) {
    const [x1, x2] = X[k];
    const ha = S(tidy(n.ma + n.a1 * x1 + n.a2 * x2)), hb = S(tidy(n.mb + n.b1 * x1 + n.b2 * x2));
    const o = S(tidy(n.c + n.va * ha + n.vb * hb));
    if ((o > 0.5) !== (Y[k] === 1)) return false;
  }
  return true;
};

/** Train up to `patience` steps; the first step after which all four are right, or null. */
export function solveWithin(net, patience = PATIENCE) {
  const n = flat(net);
  for (let t = 1; t <= patience; t++) {
    fastStep(n);
    if (rightAll(n)) return { at: t, net: unflat(n) };
  }
  return { at: null, net: unflat(n) };
}

export const SEEDS = 200;
export const SPREADS = [0.1, 0.5, 1, 2, 4, 8];
let memo = null;
/** Train on from wherever a run stopped, up to `patience` steps in all. */
export function trainOn(net, from, patience = PATIENCE) {
  const n = flat(net);
  for (let t = from; t < patience; t++) fastStep(n);
  return unflat(n);
}
/** For each spread (and for Glorot's per-layer spreads), how many of seeds 1–200 solve within 2,000 steps;
 *  of the rest, how many ended with at least 4 of the helpers' 8 answers on a flat end (stuckFlat); and,
 *  for comparison, how many of the solved ones did, trained on to the same 2,000 steps (doneFlat). */
export function spreadStats() {
  if (memo) return memo;
  const row = (spreads) => {
    let solved = 0, stuckFlat = 0, doneFlat = 0;
    const at = [];
    for (let seed = 1; seed <= SEEDS; seed++) {
      const r = solveWithin(random(spreads, seed));
      if (r.at) {
        solved++; at.push(r.at);
        // the comparison group: a solved run, trained to the same 2,000 steps, counted the same way
        if (flatAnswers(trainOn(r.net, r.at)) >= 4) doneFlat++;
      }
      // the ones not solved: how many ended with at least half their helper answers flat?
      else if (flatAnswers(r.net) >= 4) stuckFlat++;
    }
    at.sort((a, b) => a - b);
    return { solved, median: at.length ? at[at.length >> 1] : null, stuckFlat, doneFlat };
  };
  // More to try's two-player clue: at spread 8, does a start's flat-end count hint at how it ends?
  const clue = { spread: 8, many: 0, manyDone: 0, few: 0, fewDone: 0 };
  for (let seed = 1; seed <= SEEDS; seed++) {
    const n = random(8, seed), f = flatAnswers(n), done = solveWithin(n).at !== null;
    if (f >= 4) { clue.many++; if (done) clue.manyDone++; }
    if (f <= 1) { clue.few++; if (done) clue.fewDone++; }
  }
  memo = { seeds: SEEDS, patience: PATIENCE, spreads: SPREADS.map((s) => ({ spread: s, ...row(s) })), glorot: { spreads: GLOROT, ...row(GLOROT) }, clue };
  return memo;
}

export { random, twins, dice };
