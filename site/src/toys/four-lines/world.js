// world.js · Toy 3.1's little world: twelve things, one ball of yarn to drag, four teachers' settings.
// v0.2 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.2 (Gemini's review): pullInward() turns least squares' arrows round, so each one points INTO
//   its point from the line's side: the line is drawn toward the point, and the arrow now says so.
//
// Practical: a point is { x: [wiggle, size], c } with c = 1 for a toy (Toy 1.2's map). The two
// groups sit close to the middle on purpose, so there's room to drag the yarn a long way past
// them: that distance is what separates least squares from the other three. The yarn starts
// deep inside the toys, away from the SVM's street (it is not a support vector), so dragging it
// toward the corner leaves the SVM's line exactly where it was (tests/four-lines.test.js).
// C and LAMBDA are the SVM's and logistic regression's settings; the page prints both.
// moved() measures how far a line moved, the number the "who flinches?" table shows. Four of the
// unpictured points were nudged (by a few hundredths) so that the yarn plus one or two far toys,
// placed a fingertip apart, trips least squares: a challenge a phone can actually do.
// Philosophical: four honest teachers who disagree about what "good" means. The toy's job is
// to let a learner find the disagreement with their own hands, one dragged ball of yarn at a time.

import { perceptron, leastSquares, svm, logistic, margin } from "../../widgets/plane/linear.js";
import { clip } from "../../widgets/plane/lines.js";

export const AXES = {
  x: { label: "how much it wiggles", low: "still", high: "wiggly" },
  y: { label: "how big it is", low: "tiny", high: "huge" },
};
export const NAMES = ["not a toy", "a toy"];

export const POINTS = [
  { x: [0.62, 0.34], c: 1, key: "mouse", name: "the toy mouse" },
  { x: [0.7, 0.53], c: 1 },
  { x: [0.72, 0.4], c: 1, key: "yarn", name: "the ball of yarn" },
  { x: [0.49, 0.24], c: 1 },
  { x: [0.64, 0.5], c: 1 },
  { x: [0.78, 0.5], c: 1 },
  { x: [0.34, 0.42], c: 0, key: "sock", name: "a sock" },
  { x: [0.42, 0.62], c: 0 },
  { x: [0.34, 0.72], c: 0, key: "dog", name: "the big dog next door" },
  { x: [0.26, 0.58], c: 0 },
  { x: [0.24, 0.44], c: 0 },
  { x: [0.44, 0.52], c: 0 },
];
/** Which point is the ball of yarn. */
export const YARN = POINTS.findIndex((p) => p.key === "yarn");

/** The SVM's price per unit of trespass into its street (Cortes and Vapnik's C). */
export const C = 100;
/** Logistic regression's penalty on big pulls: λ/2 × (w1² + w2²). */
export const LAMBDA = 0.1;
/** The perceptron gets this many rounds to settle before the toy says it can't. */
export const ROUNDS = 1000;

/** All four teachers' lines on these points. */
export function fitAll(points) {
  return {
    perceptron: perceptron(points, ROUNDS),
    squares: points.length ? leastSquares(points) : null,
    svm: svm(points, C),
    logistic: logistic(points, LAMBDA),
  };
}

/** How many points a line gets wrong (on the line counts as wrong, as in Toy 1.2). */
export const mistakesOf = (line, points) => (line ? points.filter((p) => margin(line, p) <= 0).length : points.length);

/**
 * How far a line moved, in map units (the map is 1 across): the farthest any part of one line,
 * inside the map, sits from the other (the Hausdorff distance between the two pieces; for two
 * straight pieces it's always reached at an end). Infinity if either line misses the map.
 */
export function moved(a, b) {
  const A = a && clip(a.w, a.b), B = b && clip(b.w, b.b);
  if (!A || !B) return Infinity;
  const toSeg = (p, [s, t]) => {
    const d = [t[0] - s[0], t[1] - s[1]], dd = d[0] * d[0] + d[1] * d[1];
    const u = dd < 1e-15 ? 0 : Math.max(0, Math.min(1, ((p[0] - s[0]) * d[0] + (p[1] - s[1]) * d[1]) / dd));
    return Math.hypot(p[0] - s[0] - u * d[0], p[1] - s[1] - u * d[1]);
  };
  return Math.max(...A.map((p) => toSeg(p, B)), ...B.map((p) => toSeg(p, A)));
}

/** Where the tour asks the learner to drag the yarn: deep in the toy corner, and deep among the not-toys. */
export const TOY_CORNER = [0.97, 0.03];
export const NOT_TOY_CORNER = [0.15, 0.9];

// ---------- the challenge's thresholds ----------
/** "A point the SVM ignores": one drag at least this long… */
export const IGNORE_DRAG = 0.25;
/** …that moves the SVM's line less than this… */
export const IGNORE_STILL = 0.005;
/** …while least squares' line moves at least this. */
export const IGNORE_LS = 0.05;

// ---------- least squares' arrows, pointing the way the line moves ----------
/**
 * The plane widget's four-lines model draws least squares' pull as a short arrow from a point toward
 * the line. Gemini's review (24 Dec) caught that it reads backwards: the LINE moves toward the point
 * (drag the yarn down-right and least squares' line follows it down-right), so the arrow should start
 * on the line's side and point into the point. This swaps each pull arrow's ends; nothing else
 * changes. If models.js ever draws them this way itself, drop this (it would turn them back).
 */
export const pullInward = (overlays) =>
  overlays.map((o) => (o.kind === "arrow" && /\bpull\b/.test(o.cls || "") ? { ...o, a: o.b, b: o.a } : o));
