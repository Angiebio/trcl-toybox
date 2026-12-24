// fit.js: fit a curve to dots. This is the real code the
// Chapter 5 toys run, shown as it is, with no libraries (svd.js
// beside it does the matrix arithmetic). A curve is a starting
// level plus a WEIGHT times each of a few TERMS.

import { solve, polish, balanced } from "./svd.js";
import { lassoPath, onPath } from "./path.js";

const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

// A polynomial's terms: u, u², u³, ... up to its degree. u is the
// hour squeezed to run from −1 to 1, so no term starts out huge.
export function polyTerms(degree, [lo, hi]) {
  const names = [];
  for (let k = 1; k <= degree; k++) names.push(k === 1 ? "u" : `u^${k}`);
  return {
    degree,
    names,
    of(x) {
      const u = (2 * (x - lo)) / (hi - lo) - 1;
      const t = [];
      for (let k = 1; k <= degree; k++) t.push(u ** k);
      return t;
    },
  };
}

// The L1 leash, one weight at a time. rho is how much this term
// could still explain. If that's no more than the leash, lam, the
// weight becomes exactly zero. That is why L1 drops whole terms.
export function soft(rho, lam) {
  if (Math.abs(rho) <= lam) return 0;
  return rho > 0 ? rho - lam : rho + lam;
}

// One sweep through the weights. r holds the misses left over.
function sweepL1(Z, r, w, lam) {
  const N = Z.length;
  let moved = 0;
  for (let j = 0; j < w.length; j++) {
    let rho = 0, size = 0;
    for (let i = 0; i < N; i++) {
      rho += Z[i][j] * (r[i] + Z[i][j] * w[j]);
      size += Z[i][j] * Z[i][j];
    }
    if (!size) continue;
    const nw = soft(rho / N, lam) / (size / N);
    for (let i = 0; i < N; i++) r[i] -= Z[i][j] * (nw - w[j]);
    moved = Math.max(moved, Math.abs(nw - w[j]));
    w[j] = nw;
  }
  return moved;
}

// A curve this delicate can't be trusted: a hair's nudge to one
// dot could swing it wildly, and past NONSENSE the computer's
// own rounding would swamp the answer.
export const SHAKY = 1e6, NONSENSE = 1e11;

// leash: "none", "l2" (a gentle pull on every weight) or "l1".
// lam: how strong the leash is. start: weights to begin from.
export function fitCurve(dots, { terms, leash = "none", lam = 0,
  start = null }) {
  const N = dots.length, p = terms.names.length;
  if (!N) return { ok: false, status: "empty" };
  const level = mean(dots.map((d) => d.y));
  const y = dots.map((d) => d.y - level);
  // Rescale every term to average 0 and typical size 1 on these
  // dots, so a leash pulls on each one equally. The starting
  // level is never leashed.
  const raw = dots.map((d) => terms.of(d.x));
  const mu = [], sd = [];
  for (let j = 0; j < p; j++) {
    mu.push(mean(raw.map((t) => t[j])));
    sd.push(Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  }
  const Z = raw.map((t) =>
    t.map((v, j) => (sd[j] > 1e-12 ? (v - mu[j]) / sd[j] : 0)));

  let w, status = "ok", cond = 1;
  if (leash === "l1" && lam > 0) {
    // Start from the exact path (path.js: loosen the leash from
    // "all zero" to here), then check it the honest way: a sweep
    // of soft-thresholding must leave every weight where it is.
    const path = lassoPath(Z, y, { lamMin: lam }).corners;
    w = onPath(path, lam) ?? (start ? start.slice() : Z[0].map(() => 0));
    const r = y.map((v, i) =>
      v - Z[i].reduce((a, z, j) => a + z * w[j], 0));
    const still = 1e-9 * Math.max(1, ...w.map(Math.abs));
    let moved = sweepL1(Z, r, w, lam);
    for (let s = 1; s <= 20000 && moved > still; s++) {
      moved = sweepL1(Z, r, w, lam);
      const exact = s % 25 === 0 && polish(Z, y, lam, w);
      if (exact) { w = exact; moved = 0; }
    }
    if (!balanced(Z, y, w, lam, 1e-6)) status = "slow";
  } else {
    const ridge = leash === "l2" ? lam : 0;
    const fit = solve(Z, y, { ridge });
    if (!fit.unique) return { ok: false, status: "too-few", p, N };
    w = fit.w;
    if (!ridge) cond = fit.cond;
    if (cond > NONSENSE) return { ok: false, status: "too-few", p, N };
    if (cond > SHAKY) status = "shaky";
  }
  const predict = (x) => {
    const t = terms.of(x);
    let v = level;
    for (let j = 0; j < p; j++) {
      if (w[j] && sd[j] > 1e-12) v += (w[j] * (t[j] - mu[j])) / sd[j];
    }
    return v;
  };
  const used = w.filter((v) => v !== 0).length;
  return { ok: true, status, predict, weights: w, level, used, cond,
    p, N, leash, lam };
}

// The typical miss: the square root of the average squared miss,
// in the same units as the dots.
export function miss(predict, dots) {
  if (!dots.length) return NaN;
  return Math.sqrt(mean(dots.map((d) => (predict(d.x) - d.y) ** 2)));
}
