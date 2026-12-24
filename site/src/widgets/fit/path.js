// widgets/fit/path.js · the L1 leash's whole path: every answer from "leash so tight every weight
// is zero" to "no leash at all", worked out exactly.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: lassoPath(Z, y) is the homotopy (LARS–lasso) method of Osborne, Presnell & Turlach
// (2000) and Efron, Hastie, Johnstone & Tibshirani (2004). As the leash loosens, the best weights
// move in straight lines; they only change direction when a term joins (its pull from the dots
// reaches the leash) or leaves (its weight crosses zero). So the whole path is a handful of corners,
// and the answer at any strength is a straight-line blend of the two corners around it (onPath).
// fit.js uses this for a starting point and then checks it with one sweep of soft-thresholding: an
// exact answer is one that sweep doesn't move.
//
// Why not just sweep? Coordinate descent (fit.js) is the clearest way to see why L1 makes exact
// zeros, but with polynomial terms that are nearly copies of each other (u, u³, u⁵ ...) it can take
// millions of sweeps to settle when the leash is loose. The path gets there in a dozen exact steps.
//
// Philosophical: loosening a leash a little at a time, and noticing the moment each term is let
// back in. The path is the story of the fit; any single answer is one frame of it.

import { svd, RANK_TOL } from "./svd.js";

/**
 * The exact L1 path for ½·mean((y − Z w)²) + lam·Σ|w|.
 * Returns corners [{ lam, w }], from the tightest (lam_max, all zero) down to lamMin, and
 * `complete`: false if it had to stop early (more terms in use than the dots can pin down).
 */
export function lassoPath(Z, y, { lamMin = 0 } = {}) {
  const N = Z.length, p = N ? Z[0].length : 0;
  const corr = (w) => {
    const r = y.map((v, i) => v - Z[i].reduce((a, z, j) => a + z * w[j], 0));
    return Array.from({ length: p }, (_, j) => { let t = 0; for (let i = 0; i < N; i++) t += Z[i][j] * r[i]; return t / N; });
  };
  const G = Array.from({ length: p }, (_, j) => Array.from({ length: p }, (_, k) => {
    let t = 0; for (let i = 0; i < N; i++) t += Z[i][j] * Z[i][k]; return t / N;
  }));
  let w = new Array(p).fill(0);
  let c = corr(w);
  let lam = Math.max(0, ...c.map(Math.abs));
  const corners = [{ lam, w: w.slice() }];
  if (!(lam > 0)) return { corners, complete: true };
  let A = [c.map(Math.abs).indexOf(lam)];
  for (let step = 0; step < 20 * (p + 1); step++) {
    const s = A.map((j) => (w[j] !== 0 ? Math.sign(w[j]) : Math.sign(c[j])));
    // direction: G_AA d = s, solved through the SVD of Z_A (so it stays accurate when terms are
    // nearly copies of each other)
    const ZA = Z.map((row) => A.map((j) => row[j]));
    const { s: sv, V } = svd(ZA);
    if (!(sv[A.length - 1] > sv[0] * RANK_TOL * Math.max(N, A.length))) return { corners, complete: false };
    const vs = A.map((_, q) => { let t = 0; for (let a = 0; a < A.length; a++) t += V[a][q] * s[a]; return (N * t) / (sv[q] * sv[q]); });
    const d = A.map((_, a) => { let t = 0; for (let q = 0; q < A.length; q++) t += V[a][q] * vs[q]; return t; });
    // how far the leash can loosen (Δ) before something changes
    let best = lam - lamMin, event = null;
    const tiny = 1e-14 * Math.max(1, lam);
    for (let j = 0; j < p; j++) {
      if (A.includes(j)) continue;
      const a = A.reduce((t, k, q) => t + G[j][k] * d[q], 0);
      for (const [num, den] of [[lam - c[j], 1 - a], [lam + c[j], 1 + a]]) {
        if (den > 1e-12) { const D = num / den; if (D > tiny && D < best) { best = D; event = { join: j }; } }
      }
    }
    A.forEach((k, q) => {
      if (w[k] !== 0 && d[q] !== 0) { const D = -w[k] / d[q]; if (D > tiny && D < best) { best = D; event = { drop: k }; } }
    });
    A.forEach((k, q) => { w[k] += best * d[q]; });
    lam = event ? lam - best : lamMin; // reaching the floor lands on it exactly
    if (event?.drop !== undefined) { w[event.drop] = 0; A = A.filter((k) => k !== event.drop); }
    if (event?.join !== undefined) A.push(event.join);
    corners.push({ lam: Math.max(lam, lamMin), w: w.slice() });
    c = corr(w); // recomputed from the misses each time, so rounding can't drift
    if (!event || lam <= lamMin + tiny || !A.length) break;
  }
  return { corners, complete: true };
}

/** The weights at strength lam: a straight-line blend of the two corners around it. */
export function onPath(corners, lam) {
  if (lam >= corners[0].lam) return corners[0].w.map(() => 0);
  for (let k = 1; k < corners.length; k++) {
    const hi = corners[k - 1], lo = corners[k];
    if (lam >= lo.lam) {
      const t = hi.lam === lo.lam ? 1 : (hi.lam - lam) / (hi.lam - lo.lam);
      return hi.w.map((v, j) => {
        const x = v + t * (lo.w[j] - v);
        // a weight at zero on both corners is exactly zero, not 1e-17
        return hi.w[j] === 0 && lo.w[j] === 0 ? 0 : x;
      });
    }
  }
  const last = corners[corners.length - 1];
  if (lam >= last.lam * (1 - 1e-9)) return last.w.slice(); // rounding at the floor
  return null; // looser than the path reached
}
