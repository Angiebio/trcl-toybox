// widgets/fit/measure.js · how good is a curve? Misses on practice and hidden dots, misses at every
// wiggle and every leash strength (the error-versus-complexity charts), hold-out quizzes and k-fold
// cross-validation, the exact bias and variance of a fit, and the miss you'd expect on a new day.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: everything here is built on fit.js's fitCurve and miss. A FITTER is any function
// dots → model (with .ok and .predict); the polynomial one is fitter({ degree, domain, leash, lam }).
// Later toys bring their own: radial bumps (Toy 6.2) through the same fitCurve with other terms, a
// small network trained step by step (Toy 5.7) as any object with .predict. Charts only need numbers.
//
// Philosophical: a curve can't grade itself on the dots it learned from. Every function in this
// file is a different way of asking it about dots it didn't see, and the last one asks the only
// judge who can't be fooled: the world's own rule, which we know because we made the world up.

import { fitCurve, polyTerms, miss } from "./fit.js";
import { seeded, shuffle } from "./rng.js";

/** A polynomial fitter: dots → fitted model. */
export const fitter = ({ degree, domain, leash = "none", lam = 0 }) => {
  const terms = polyTerms(degree, domain);
  return (dots) => fitCurve(dots, { terms, leash, lam });
};

/** The leash strengths on every Chapter 5 slider: none, then 10⁻⁹ to 10, each notch ×√10 (about 3.16). */
export const LEASH = [0, ...Array.from({ length: 21 }, (_, i) => Number((10 ** (-9 + i / 2)).toPrecision(2)))];

/** Practice and hidden misses at each degree (the classic error-versus-complexity chart). */
export function byDegree(practice, hidden, degrees, domain, opts = {}) {
  return degrees.map((degree) => {
    const m = fitter({ degree, domain, ...opts })(practice);
    return m.ok
      ? { degree, ok: true, status: m.status, practice: miss(m.predict, practice), hidden: hidden.length ? miss(m.predict, hidden) : NaN, model: m }
      : { degree, ok: false, status: m.status, practice: NaN, hidden: NaN, model: m };
  });
}

/** Practice and hidden misses at each leash strength, for one degree and one kind of leash. */
export function byLeash(practice, hidden, { degree, domain, leash, lams = LEASH }) {
  return lams.map((lam) => {
    const m = fitter({ degree, domain, leash: lam ? leash : "none", lam })(practice);
    return m.ok
      ? { lam, ok: true, status: m.status, practice: miss(m.predict, practice), hidden: hidden.length ? miss(m.predict, hidden) : NaN, used: m.used, model: m }
      : { lam, ok: false, status: m.status, practice: NaN, hidden: NaN, used: NaN, model: m };
  });
}

/** Which dots are in the quiz: `count` of n, chosen by a seeded shuffle. Returns a Set of indexes. */
export function quizOf(n, count, seed) {
  return new Set(shuffle(n, seeded(seed)).slice(0, count));
}

/** Deal n dots into k folds, as evenly as possible, by a seeded shuffle. Returns each dot's fold. */
export function foldsOf(n, k, seed) {
  const fold = new Array(n);
  shuffle(n, seeded(seed)).forEach((idx, r) => { fold[idx] = r % k; });
  return fold;
}

/**
 * k-fold cross-validation at each degree: each fold takes a turn as the quiz while the curve
 * practices on the rest. `average` pools every quiz miss (each dot is quizzed exactly once);
 * `perFold` keeps each turn's own typical miss, for the faint lines on the chart.
 */
export function crossValidate(dots, fold, degrees, domain) {
  const k = Math.max(...fold) + 1;
  return degrees.map((degree) => {
    const fit = fitter({ degree, domain });
    let total = 0, ok = true;
    const perFold = [];
    for (let f = 0; f < k; f++) {
      const quiz = dots.filter((_, i) => fold[i] === f), rest = dots.filter((_, i) => fold[i] !== f);
      const m = fit(rest);
      if (!m.ok) { ok = false; perFold.push(NaN); continue; }
      const sq = quiz.reduce((a, d) => a + (m.predict(d.x) - d.y) ** 2, 0);
      total += sq;
      perFold.push(Math.sqrt(sq / quiz.length));
    }
    return { degree, ok, average: ok ? Math.sqrt(total / dots.length) : NaN, perFold };
  });
}

/** The lowest finite value's index (ties go to the simpler, earlier one). */
export function argmin(values) {
  let best = -1;
  values.forEach((v, i) => { if (Number.isFinite(v) && (best < 0 || v < values[best])) best = i; });
  return best;
}

/**
 * A curve with just two terms (powers `pick` of u, default u and u²), on the same dots and
 * rescaled exactly as fit.js rescales: small enough to draw every possible answer on a flat map.
 * Returns { G, c, ols, names, at(kind, lam) → weights, budget(kind, w) } where the practice error
 * is ½·(w − ols)ᵀ G (w − ols) plus a constant.
 */
export function twoTerms(dots, domain, pick = [1, 2]) {
  const deg = Math.max(...pick);
  const all = polyTerms(deg, domain);
  const terms = { degree: deg, names: pick.map((k) => all.names[k - 1]), of: (x) => { const t = all.of(x); return pick.map((k) => t[k - 1]); } };
  const N = dots.length;
  const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
  const raw = dots.map((d) => terms.of(d.x));
  const mu = [0, 1].map((j) => mean(raw.map((t) => t[j])));
  const sd = [0, 1].map((j) => Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  const Z = raw.map((t) => t.map((v, j) => (v - mu[j]) / sd[j]));
  const ybar = mean(dots.map((d) => d.y));
  const G = [0, 1].map((j) => [0, 1].map((k) => Z.reduce((a, z) => a + z[j] * z[k], 0) / N));
  const c = [0, 1].map((j) => Z.reduce((a, z, i) => a + z[j] * (dots[i].y - ybar), 0) / N);
  const at = (kind, lam) => fitCurve(dots, { terms, leash: lam ? kind : "none", lam }).weights;
  const ols = at("none", 0);
  const budget = (kind, w) => (kind === "l1" ? Math.abs(w[0]) + Math.abs(w[1]) : Math.hypot(w[0], w[1]));
  // the practice error, up to a constant: ½ (w − ols)ᵀ G (w − ols)
  const err = (w) => { const a = w[0] - ols[0], b = w[1] - ols[1]; return 0.5 * (G[0][0] * a * a + 2 * G[0][1] * a * b + G[1][1] * b * b); };
  /**
   * The leash as a length (Tibshirani's own way of writing it: "subject to Σ|w| ≤ t"): the best pair
   * of weights whose size fits within `len`. L1: the lowest error on the diamond's four edges (each a
   * straight segment, so the best point on it has a closed form). L2: the point on the circle where
   * (G + μI) w = G·ols, found by halving μ until |w| = len. Exact up to rounding.
   */
  const within = (kind, len) => {
    if (len <= 0) return [0, 0];
    if (budget(kind, ols) <= len) return ols.slice();
    const Gols = [G[0][0] * ols[0] + G[0][1] * ols[1], G[1][0] * ols[0] + G[1][1] * ols[1]];
    if (kind === "l1") {
      const corners = [[len, 0], [0, len], [-len, 0], [0, -len]];
      let best = null;
      for (let k = 0; k < 4; k++) {
        const A = corners[k], B = corners[(k + 1) % 4], d = [B[0] - A[0], B[1] - A[1]];
        const Gd = [G[0][0] * d[0] + G[0][1] * d[1], G[1][0] * d[0] + G[1][1] * d[1]];
        const t = Math.max(0, Math.min(1, -(Gd[0] * (A[0] - ols[0]) + Gd[1] * (A[1] - ols[1])) / (Gd[0] * d[0] + Gd[1] * d[1])));
        // land exactly on a corner when the best point is one (so a zero is exactly zero)
        const w = t === 0 ? A.slice() : t === 1 ? B.slice() : [A[0] + t * d[0], A[1] + t * d[1]];
        if (!best || err(w) < err(best)) best = w;
      }
      return best;
    }
    const solveMu = (mu) => {
      const a = G[0][0] + mu, b = G[0][1], dd = G[1][1] + mu, det = a * dd - b * b;
      return [(dd * Gols[0] - b * Gols[1]) / det, (a * Gols[1] - b * Gols[0]) / det];
    };
    let lo = 0, hi = 1;
    while (Math.hypot(...solveMu(hi)) > len) hi *= 2;
    for (let k = 0; k < 200; k++) { const mid = (lo + hi) / 2; if (Math.hypot(...solveMu(mid)) > len) lo = mid; else hi = mid; }
    return solveMu(hi);
  };
  return { G, c, names: terms.names, ols, at, within, budget, err };
}

/** Evenly spaced points across a domain, for averaging over "any time of day". */
export const grid = ([lo, hi], n = 480) => Array.from({ length: n }, (_, i) => lo + ((i + 0.5) / n) * (hi - lo));

/**
 * The typical miss you'd expect at a random time on a brand-new day: the world's wobble plus how
 * far the curve sits from the world's true rule, averaged over the whole domain.
 * √(noise² + average over x of (curve(x) − rule(x))²)
 */
export function expectedMiss(predict, { rule, noise, domain }) {
  const xs = grid(domain);
  const off = xs.reduce((a, x) => a + (predict(x) - rule(x)) ** 2, 0) / xs.length;
  return Math.sqrt(noise * noise + off);
}

/**
 * Bias and variance of a fitter, exactly, for checks at fixed hours with fresh wobble each day.
 * A least-squares fit is a weighted sum of the dots' heights, so its average over all possible
 * days is the fit to the rule itself, and its day-to-day spread is noise² × Σ(weight²). Averaged
 * over the domain: { bias2, variance, noise2, total = bias2 + variance + noise2 } (squared misses).
 * Exact only for fitters that are linear in the heights (plain least squares, or with an L2 leash);
 * an L1 leash or a stopping rule is not, and needs a simulation instead. Every caller today is plain.
 */
export function biasVariance(hours, fit, { rule, noise, domain }) {
  const mean = fit(hours.map((x) => ({ x, y: rule(x) })));
  if (!mean.ok) return null;
  const unit = hours.map((_, i) => fit(hours.map((x, k) => ({ x, y: k === i ? 1 : 0 }))));
  const xs = grid(domain);
  let bias2 = 0, variance = 0;
  for (const x of xs) {
    bias2 += (mean.predict(x) - rule(x)) ** 2;
    variance += noise * noise * unit.reduce((a, m) => a + m.predict(x) ** 2, 0);
  }
  bias2 /= xs.length; variance /= xs.length;
  return { bias2, variance, noise2: noise * noise, total: bias2 + variance + noise * noise, mean };
}
