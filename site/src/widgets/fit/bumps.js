// bumps.js: a curve built from bumps. This is the real code
// "Connect the Bumps" runs, shown as it is, with no libraries
// (svd.js beside it does the matrix arithmetic). Each bump is a
// bell shape sitting on a CENTER; the curve is a WEIGHT times
// each bump, all added up. Fitting means choosing the weights.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { solve } from "./svd.js";
import { SHAKY, NONSENSE } from "./fit.js";

// One bump: exactly 1 at its center, fading as you walk away.
// sigma is its width (Aggarwal writes it σ): how far it reaches.
export const bump = (x, center, sigma) =>
  Math.exp(-((x - center) ** 2) / (2 * sigma * sigma));

// Centers spread evenly over [lo, hi], one in the middle of
// each of k equal slices (for "a few bumps", not one per dot).
export const spaced = (k, [lo, hi]) =>
  Array.from({ length: k }, (_, j) => lo + ((j + 0.5) * (hi - lo)) / k);

// Find the weights. centers: where the bumps sit (one on every
// dot, or fewer). leash: 0 to pass through the dots exactly when
// the bumps can; more to trade closeness for calmer weights.
export function fitBumps(dots, { centers, sigma, leash = 0 }) {
  const N = dots.length, k = centers.length;
  if (!N || !k) return { ok: false, status: "empty", N, k };
  // two bumps in the same place can't be told apart
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      if (Math.abs(centers[i] - centers[j]) < 1e-9) {
        return { ok: false, status: "twins", N, k };
      }
    }
  }
  // A has one row per dot and one column per bump: how much
  // of each bump reaches each dot
  const A = dots.map((d) => centers.map((c) => bump(d.x, c, sigma)));
  const y = dots.map((d) => d.y);
  // rankTol 1e-16: let the condition number speak for itself
  const fit = solve(A, y, { ridge: leash, rankTol: 1e-16 });
  // how shaky: how much a nudge to one dot can be magnified in
  // the weights (with a leash, of the leashed problem)
  const s = fit.s, big = s[0], small = s[k - 1] ?? 0;
  const extra = N * leash;
  const cond = Math.sqrt((big * big + extra)
    / (small * small + extra));
  if (!fit.unique || !(cond <= NONSENSE)) {
    return { ok: false, status: k > N && !leash ? "too-many"
      : "nonsense", N, k, cond };
  }
  const w = fit.w;
  const predict = (x) =>
    centers.reduce((v, c, j) => v + w[j] * bump(x, c, sigma), 0);
  // each bump times its weight, for drawing the curve's parts
  const part = (j) => (x) => w[j] * bump(x, centers[j], sigma);
  return { ok: true, status: cond > SHAKY ? "shaky" : "ok",
    predict, part, weights: w, centers, sigma, leash, cond, N, k };
}
