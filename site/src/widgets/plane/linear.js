// linear.js: four ways to draw a line, the code behind "Four
// Ways to Draw a Line". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
import { pass } from "./perceptron.js";

// A point is { x: [x1, x2], c } with c = 1 for a toy and 0 for
// not a toy. All four teachers draw the same kind of line,
// { w: [w1, w2], b }, and score a point the same way:
//   score = w1 * x1 + w2 * x2 + b   (above zero means "toy")
// They differ in one thing only: what they call a good line.
// Three of them add up an "ouch" for every point and look for the
// line with the least; the perceptron just nudges its line after each
// mistake, pass after pass (24 Dec: Gemini noticed the old wording
// said all four add up an ouch). The ouch depends on the point's margin:
//   margin = y * score, with y = +1 for a toy, -1 for not.
// A margin above 0 is the right side; below 0, the wrong side.

export const score = (line, x) =>
  line.w[0] * x[0] + line.w[1] * x[1] + line.b;
export const sign = (p) => (p.c === 1 ? 1 : -1);
export const margin = (line, p) => sign(p) * score(line, p.x);

// The four ouches, for one point with margin m.
export const ouch = {
  // perceptron: only points on the wrong side hurt
  perceptron: (m) => Math.max(0, -m),
  // least squares: (y - score)^2, which is (1 - m)^2. It wants
  // every margin to be exactly 1, so a point far on the RIGHT
  // side hurts too, and more the farther it goes.
  squares: (m) => (1 - m) ** 2,
  // SVM (hinge): hurts inside the street (m < 1), never beyond
  hinge: (m) => Math.max(0, 1 - m),
  // logistic: everything hurts a little; far right, hardly at all
  log: (m) => (m > 0 ? Math.log1p(Math.exp(-m))
    : -m + Math.log1p(Math.exp(m))),
};

// A point's tug: how fast its ouch changes when its margin does.
// A big tug means moving the line would change this point's
// ouch a lot, so the best line has to listen to it.
export const tug = {
  perceptron: (m) => (m <= 0 ? 1 : 0),
  squares: (m) => 2 * Math.abs(1 - m),
  log: (m) => 1 / (1 + Math.exp(m)),
  // (the SVM's tugs come out of its solver below: alpha / C)
};

// ---------- the perceptron: Toy 1.2's rule, from zero ----------
// No ouch to add up: it checks the points in order, nudges on
// each mistake, and stops after the first round with none.
export function perceptron(points, rounds = 1000) {
  const line = { w: [0, 0], b: 0, bias: true };
  for (let r = 1; r <= rounds; r++) {
    if (pass(line, points, 1) === 0) {
      return { w: line.w, b: line.b, settled: true, rounds: r };
    }
  }
  return { w: line.w, b: line.b, settled: false, rounds };
}

// ---------- least squares: solve it in one go ----------
// The best line makes the sum of (y - score)^2 as small as it
// can be. Setting its slope to zero gives three equations in
// three unknowns (w1, w2, b), "the normal equations".
export function leastSquares(points) {
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r = [0, 0, 0];
  for (const p of points) {
    const v = [p.x[0], p.x[1], 1];
    for (let i = 0; i < 3; i++) {
      r[i] += v[i] * sign(p);
      for (let j = 0; j < 3; j++) A[i][j] += v[i] * v[j];
    }
  }
  // fewer than 3 points, or all in a row: many lines tie; a
  // whisper of a penalty picks the one with the smallest numbers
  for (let i = 0; i < 3; i++) A[i][i] += 1e-9;
  const [w1, w2, b] = solve3(A, r);
  return { w: [w1, w2], b };
}

// ---------- logistic regression: Newton's method ----------
// Ouch: the log ouch added up over every point, plus
// lambda/2 * (w1^2 + w2^2), a small penalty on big pulls (the
// mood, b, is free). Without it, on points a line can split,
// the pulls would grow forever and never settle.
export function logistic(points, lambda, steps = 60) {
  if (!bothKinds(points)) return null;
  let t = [0, 0, 0]; // w1, w2, b
  for (let k = 0; k < steps; k++) {
    const g = [lambda * t[0], lambda * t[1], 0];
    const H = [[lambda, 0, 0], [0, lambda, 0], [0, 0, 1e-12]];
    for (const p of points) {
      const v = [p.x[0], p.x[1], 1], y = sign(p);
      const m = y * (t[0] * v[0] + t[1] * v[1] + t[2]);
      const q = tug.log(m), h = q * (1 - q);
      for (let i = 0; i < 3; i++) {
        g[i] -= q * y * v[i];
        for (let j = 0; j < 3; j++) H[i][j] += h * v[i] * v[j];
      }
    }
    const d = solve3(H, g);
    // take the Newton step, halving it while it makes things worse
    let s = 1;
    const now = logOuch(points, t, lambda);
    while (s > 1e-6) {
      const next = t.map((ti, i) => ti - s * d[i]);
      if (logOuch(points, next, lambda) <= now) { t = next; break; }
      s /= 2;
    }
    if (Math.hypot(...g) < 1e-12) break;
  }
  return { w: [t[0], t[1]], b: t[2] };
}
function logOuch(points, t, lambda) {
  let s = 0;
  for (const p of points) {
    s += ouch.log(margin({ w: [t[0], t[1]], b: t[2] }, p));
  }
  return s + (lambda / 2) * (t[0] ** 2 + t[1] ** 2);
}

// ---------- the SVM: the widest street, two points at a time ----------
// The street's edges are where the score is +1 and -1, so it is
// 2 / length(w) wide: a small w means a wide street. Ouch:
//   (w1^2 + w2^2) / 2  +  C * (hinge ouches added up)
// so it widens the street, paying C for each unit a point
// trespasses (Cortes and Vapnik's "soft margin", 1995).
// Solved the classic way (Platt's SMO): give each point a tug,
// alpha, between 0 and C; the line is w = sum of alpha * y * x.
// Repeatedly pick the two points that most break the rules for
// a best line, and fix just those two.
export function svm(points, C, tol = 1e-9) {
  if (!bothKinds(points)) return null;
  const n = points.length;
  const y = points.map(sign), a = new Array(n).fill(0);
  const K = (i, j) => points[i].x[0] * points[j].x[0]
    + points[i].x[1] * points[j].x[1];
  const G = new Array(n).fill(-1); // slope of the solver's ouch
  const up = (t) => (y[t] > 0 ? a[t] < C : a[t] > 0);
  const low = (t) => (y[t] > 0 ? a[t] > 0 : a[t] < C);
  for (let it = 0; it < 100000; it++) {
    let i = -1, j = -1, gi = -Infinity, gj = Infinity;
    for (let t = 0; t < n; t++) {
      const v = -y[t] * G[t];
      if (up(t) && v > gi) { gi = v; i = t; }
      if (low(t) && v < gj) { gj = v; j = t; }
    }
    if (gi - gj < tol) break; // nothing breaks the rules: done
    // move alpha_i and alpha_j along the one direction that keeps
    // sum(alpha * y) = 0, as far as helps, staying in [0, C]
    const q = Math.max(K(i, i) + K(j, j) - 2 * K(i, j), 1e-12);
    let s = (gi - gj) / q;
    s = Math.min(s, y[i] > 0 ? C - a[i] : a[i]);
    s = Math.min(s, y[j] > 0 ? a[j] : C - a[j]);
    a[i] += y[i] * s;
    a[j] -= y[j] * s;
    for (const t of [i, j]) { // land exactly on 0 or C, not a hair off
      if (a[t] < 1e-12 * C) a[t] = 0;
      if (a[t] > C * (1 - 1e-12)) a[t] = C;
    }
    for (let t = 0; t < n; t++) {
      G[t] += y[t] * s * (K(t, i) - K(t, j));
    }
  }
  const w = [0, 0];
  points.forEach((p, t) => {
    w[0] += a[t] * y[t] * p.x[0];
    w[1] += a[t] * y[t] * p.x[1];
  });
  // b: points with 0 < alpha < C sit exactly on an edge
  const edge = points.map((p, t) => t)
    .filter((t) => a[t] > 1e-9 * C && a[t] < C * (1 - 1e-9));
  let b;
  if (edge.length) {
    b = edge.reduce((s, t) => s + y[t] - (w[0] * points[t].x[0]
      + w[1] * points[t].x[1]), 0) / edge.length;
  } else {
    // no point on an edge: any b in the allowed range is best
    let lo = -Infinity, hi = Infinity;
    points.forEach((p, t) => {
      const r = y[t] - (w[0] * p.x[0] + w[1] * p.x[1]);
      if (up(t)) lo = Math.max(lo, r); else hi = Math.min(hi, r);
    });
    b = Number.isFinite(lo) && Number.isFinite(hi) ? (lo + hi) / 2
      : Number.isFinite(lo) ? lo : hi;
  }
  return { w, b, tugs: a.map((v) => v / C) };
}

// ---------- helpers ----------
function bothKinds(points) {
  return points.some((p) => p.c === 1) && points.some((p) => p.c !== 1);
}
// Solve a 3 x 3 system A t = r (Gaussian elimination).
function solve3(A0, r0) {
  const A = A0.map((row, i) => [...row, r0[i]]);
  for (let c = 0; c < 3; c++) {
    let p = c;
    for (let i = c + 1; i < 3; i++) {
      if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    }
    [A[c], A[p]] = [A[p], A[c]];
    for (let i = 0; i < 3; i++) {
      if (i === c) continue;
      const f = A[i][c] / A[c][c];
      for (let k = c; k < 4; k++) A[i][k] -= f * A[c][k];
    }
  }
  return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]];
}
