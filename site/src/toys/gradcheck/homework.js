// homework.js · Toy 2.5's world: Siggy's vacuum relay, her homework on it, and four missions.
// v0.1 · 23DEC2026 · Flame Johnson (facts from research/toy-2.5-4.2-4.5-facts.md)
//
// Practical: the relay is Toy 2.1's (clue × pull, plus mood, through the S, then the ouch), copied here
// rather than imported so this toy can't drift if that one changes. HOMEWORK is Siggy's own working-out of
// four slopes, written as the formulas she used. Two are right. Two have bugs a check can catch:
//   clue  she multiplied by the clue where the pull belongs (the × passes on the OTHER input; Toy 2.1)
//   pull  she forgot the mood inside the S's slope, so it's right only while the mood is exactly 0: a bug
//         that hides at a special point (CS231n's warning about checking at one point, F2.7)
// The true slopes come from graph.js's backward sweep (blame), which the widget's tests check against nudges.
// MISSIONS check themselves; tests/gradcheck.test.js proves each can be met and no tour preset meets one.
//
// Philosophical: homework is checked by someone who didn't write it. Here the checker is an experiment, not
// an answer key, so a learner can grade Siggy without knowing any calculus at all.

import { run, blame } from "../../widgets/graph/graph.js";
import { oneWay, bothWays, gap, NUDGES } from "../../widgets/graph/check.js";

export const RELAY = [
  { id: "x", op: "input" },
  { id: "w", op: "input" },
  { id: "b", op: "input" },
  { id: "y", op: "input" },
  { id: "m", op: "mul", args: ["w", "x"] },
  { id: "z", op: "add", args: ["m", "b"] },
  { id: "a", op: "sigmoid", args: ["z"] },
  { id: "L", op: "ouch", args: ["a", "y"] },
];
export const END = "L";

// Toy 2.1's layout: wide left to right, the relay along the top; phones top to bottom.
export const LOOK = {
  x: { name: "clue", note: "x, it wiggles", at: [0, 0], side: "up", atN: [1, 0], sideN: "right" },
  w: { name: "pull", note: "w", at: [0, 1], side: "down", atN: [0, 0.5], sideN: "left" },
  m: { name: "clue × pull", note: "w × x", at: [1, 0], side: "up", atN: [1, 1], sideN: "right" },
  b: { name: "mood", note: "b", at: [1, 1], side: "down", atN: [0, 1.5], sideN: "left" },
  z: { name: "total", note: "+ mood", at: [2, 0], side: "up", atN: [1, 2], sideN: "right" },
  a: { name: "answer", note: "S of total", at: [3, 0], side: "up", atN: [1, 3], sideN: "right" },
  y: { name: "should", note: "y", at: [3, 1], side: "down", atN: [0, 3.5], sideN: "left" },
  L: { name: "ouch", note: "(answer − y)²", at: [4, 0], side: "up", atN: [1, 4], sideN: "right" },
};

export const RANGES = {
  x: { min: 0, max: 1, step: 0.05 },
  w: { min: -6, max: 6, step: 0.5 },
  b: { min: -4, max: 4, step: 0.5 },
};
// Siggy pounced on the robot vacuum (it wiggles 0.6) with a big pull and no mood; she should have stayed put.
export const START = { x: 0.6, w: 3, b: 0, y: 0 };

const sig = (v) => 1 / (1 + Math.exp(-v));
// Siggy's homework: how far her ouch moves per nudge of each step, worked out by hand. `v` holds the relay's
// values. Her words for each are what the page shows; `right` is the answer key the tests check.
export const HOMEWORK = {
  a: { right: true, said: "twice my miss", f: (v) => 2 * (v.a - v.y) },
  b: { right: true, said: "twice my miss × my S's slope", f: (v) => 2 * (v.a - v.y) * v.a * (1 - v.a) },
  x: { right: false, said: "twice my miss × my S's slope × the clue", f: (v) => 2 * (v.a - v.y) * v.a * (1 - v.a) * v.x },
  w: { right: false, said: "twice my miss × my S's slope × the clue",
    // the bug: her S's slope uses clue × pull, leaving out the mood
    f: (v) => 2 * (v.a - v.y) * sig(v.m) * (1 - sig(v.m)) * v.x },
};
export const CHECKABLE = ["a", "b", "x", "w"];

/** Everything the bench needs at one setting: values, the true slopes, Siggy's answers. */
export function work(inputs) {
  const r = run(RELAY, inputs);
  const truth = blame(RELAY, r, END);
  const hw = Object.fromEntries(CHECKABLE.map((id) => [id, HOMEWORK[id].f(r.value)]));
  return { ...r, truth, hw };
}

/** Is Siggy's answer for `id` right at this setting? (The pull's is right only while the mood is 0.) */
export const rightHere = (w, id) => gap(w.hw[id], w.truth[id]) < 1e-12;

/** The check the learner is running: k picks the nudge (1 = a tenth ... 15 = a quadrillionth). */
export function check(inputs, id, k, way) {
  const h = NUDGES[k - 1];
  const c = (way === "both" ? bothWays : oneWay)(RELAY, inputs, id, h, END);
  const w = work(inputs);
  return { ...c, h, homework: w.hw[id], truth: w.truth[id], gap: gap(c.slope, w.hw[id]) };
}

/** Both lines of the chart for one step: the gap at every nudge size, one way and both ways. */
export function valley(inputs, id) {
  const hw = work(inputs).hw[id];
  const line = (fn) => NUDGES.map((h) => gap(fn(RELAY, inputs, id, h, END).slope, hw));
  return { oneWay: line(oneWay), bothWays: line(bothWays) };
}

// The four missions. state: { inputs, picked, k, way, verdicts }. Missions 1 to 3 are about the nudge,
// so they count only on an answer Siggy got right at that setting, and one that isn't zero (a zero slope
// measured as zero would be a free pass). Mission 4 is the grading.
const fair = (w, id) => CHECKABLE.includes(id) && rightHere(w, id) && Math.abs(w.hw[id]) >= 0.01;
export const MISSIONS = [
  { key: "big", title: "Too big a nudge",
    task: "Make a one-way check say “probably wrong” (off by more than 1 part in 100) about an answer Siggy got right.",
    hint: "The answer and the mood are right everywhere. A one-way nudge that's too big cuts the corner of the S. Try a tenth.",
    check: (s, w, c) => s.way === "one" && fair(w, s.picked) && c.gap > 1e-2 },
  { key: "small", title: "Too small a nudge",
    task: "With a nudge of a billionth or smaller, make a check of a right answer land more than 1 part in 10,000 off.",
    hint: "Keep shrinking the nudge. The computer keeps about 16 digits; when the two ouches share almost all of them, only rounding is left.",
    check: (s, w, c) => s.k >= 9 && fair(w, s.picked) && c.gap > 1e-4 },
  { key: "sweet", title: "The sweet spot",
    task: "Check the pull or the mood (where Siggy's answer is right) and get the measured slope within 1 part in a billion.",
    hint: "Both ways cancels most of the bend. Then look for the bottom of the valley on the chart.",
    check: (s, w, c) => (s.picked === "w" || s.picked === "b") && fair(w, s.picked) && c.gap < 1e-9 },
  { key: "grade", title: "Grade the homework",
    task: "Mark each of Siggy's four answers right or wrong on her homework sheet. Careful: a bug can hide at one setting and show at another.",
    hint: "An answer is right if a good check matches it at every setting you try. Try the pull with a mood that isn't 0.",
    check: (s) => CHECKABLE.every((id) => s.verdicts[id] === (HOMEWORK[id].right ? "right" : "wrong")) },
];

/** Which missions a state meets (credit for the learner's own settings is toy.js's business). */
export function meets(state) {
  const w = work(state.inputs);
  const c = CHECKABLE.includes(state.picked) ? check(state.inputs, state.picked, state.k, state.way) : { gap: NaN };
  return Object.fromEntries(MISSIONS.map((m) => [m.key, Boolean(m.check(state, w, c))]));
}
