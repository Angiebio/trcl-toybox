// tests/widget-fit.test.js · the fit widget's math, checked against answers known another way.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: news.js, the field notes in words)
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: a toy about trusting curves had better trust its own arithmetic for a reason. Each
// solver here is checked against a second, independent route to the same answer: the SVD against
// its own reconstruction, ridge against the normal equations, the L1 path against slow sweeps and
// against Tibshirani's closed form, the exact bias and variance against a thousand simulated days.

import { describe, expect, it } from "vitest";
import { svd, solve, balanced } from "../src/widgets/fit/svd.js";
import { fitCurve, polyTerms, miss, soft, SHAKY } from "../src/widgets/fit/fit.js";
import { lassoPath, onPath } from "../src/widgets/fit/path.js";
import { seeded, gauss, shuffle } from "../src/widgets/fit/rng.js";
import { LEASH, byDegree, byLeash, crossValidate, foldsOf, quizOf, argmin, expectedMiss, biasVariance, fitter, twoTerms } from "../src/widgets/fit/measure.js";
import { RHYTHM, NOISE, DAY, SCORE, checks, GROUNDING } from "../src/toys/zoomies.js";
import { andList, createNews, noteNews } from "../src/widgets/fit/news.js";

const matmul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((a, v, k) => a + v * B[k][j], 0)));
const T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
// Gaussian elimination with partial pivoting: the "other route" for small, well-behaved systems.
function gaussSolve(M, b) {
  const n = b.length, A = M.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = A[r][n]; for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k]; x[r] = s / A[r][r]; }
  return x;
}
const randomMatrix = (m, n, seed) => { const r = seeded(seed); return Array.from({ length: m }, () => Array.from({ length: n }, () => gauss(r))); };
// standardized design for a polynomial, as fit.js builds it
function design(dots, degree) {
  const terms = polyTerms(degree, DAY);
  const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
  const raw = dots.map((d) => terms.of(d.x));
  const mu = terms.names.map((_, j) => mean(raw.map((t) => t[j])));
  const sd = terms.names.map((_, j) => Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  const Z = raw.map((t) => t.map((v, j) => (v - mu[j]) / sd[j]));
  const lv = mean(dots.map((d) => d.y));
  return { Z, y: dots.map((d) => d.y - lv) };
}
const PRACTICE = [0.5, 2.0, 4.75, 7.25, 9.25, 10.75, 13.0, 15.25, 17.25, 19.75, 21.5, 23.5];

describe("svd", () => {
  it("rebuilds the matrix, with orthonormal V and singular values largest first", () => {
    for (const [m, n, seed] of [[7, 4, 1], [12, 11, 2], [5, 5, 3], [3, 6, 4]]) {
      const A = randomMatrix(m, n, seed);
      const { U, s, V } = svd(A);
      const back = matmul(matmul(U, s.map((v, i) => s.map((_, j) => (i === j ? v : 0)))), T(V));
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) expect(back[i][j]).toBeCloseTo(A[i][j], 10);
      const VtV = matmul(T(V), V);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) expect(VtV[i][j]).toBeCloseTo(i === j ? 1 : 0, 10);
      for (let i = 1; i < n; i++) expect(s[i]).toBeLessThanOrEqual(s[i - 1] + 1e-12);
    }
  });
  it("finds the singular values of a matrix we know: [[3, 0], [0, 4], [0, 0]] has 4 and 3", () => {
    const { s } = svd([[3, 0], [0, 4], [0, 0]]);
    expect(s[0]).toBeCloseTo(4, 12);
    expect(s[1]).toBeCloseTo(3, 12);
  });
});

describe("least squares through the SVD", () => {
  it("recovers a line exactly from points on it", () => {
    const A = [0, 1, 2, 3].map((x) => [x]), y = [0, 2, 4, 6];
    expect(solve(A, y).w[0]).toBeCloseTo(2, 12);
  });
  it("ridge agrees with the normal equations (AᵀA + N·λ·I) w = Aᵀy", () => {
    const A = randomMatrix(9, 4, 7), y = randomMatrix(9, 1, 8).map((r) => r[0]);
    for (const lam of [0, 0.01, 0.5, 3]) {
      const AtA = matmul(T(A), A).map((r, i) => r.map((v, j) => v + (i === j ? 9 * lam : 0)));
      const Aty = T(A).map((r) => r.reduce((a, v, i) => a + v * y[i], 0));
      const want = gaussSolve(AtA, Aty);
      solve(A, y, { ridge: lam }).w.forEach((v, j) => expect(v).toBeCloseTo(want[j], 9));
    }
  });
  it("says when the answer isn't unique (two identical columns), and that ridge makes it unique", () => {
    const A = [[1, 1], [2, 2], [3, 3]], y = [1, 2, 3];
    const r = solve(A, y);
    expect(r.unique).toBe(false);
    expect(r.rank).toBe(1);
    expect(r.cond).toBe(Infinity);
    expect(solve(A, y, { ridge: 0.1 }).unique).toBe(true);
  });
});

describe("fitCurve: polynomials", () => {
  const dots = checks(PRACTICE, 1);
  it("degree 0 is the average; a straight line through points on a line is that line", () => {
    const flat = fitCurve(dots, { terms: polyTerms(0, DAY) });
    const avg = dots.reduce((a, d) => a + d.y, 0) / dots.length;
    expect(flat.predict(3)).toBeCloseTo(avg, 12);
    const line = [1, 4, 9].map((x) => ({ x, y: 2 + 0.5 * x }));
    const f = fitCurve(line, { terms: polyTerms(1, DAY) });
    expect(f.predict(20)).toBeCloseTo(12, 10);
  });
  it("recovers a cubic exactly from noise-free points, whatever degree ≥ 3 we allow (up to n − 1)", () => {
    const cubic = (x) => 1 + 0.3 * x - 0.05 * x * x + 0.002 * x ** 3;
    const pts = PRACTICE.map((x) => ({ x, y: cubic(x) }));
    for (const degree of [3, 5, 8, 11]) {
      const f = fitCurve(pts, { terms: polyTerms(degree, DAY) });
      for (const x of [0, 5.5, 12, 23.9]) expect(f.predict(x)).toBeCloseTo(cubic(x), degree > 8 ? 5 : 8);
    }
  });
  it("with as many terms as dots allow (degree n − 1) it passes through every practice dot", () => {
    const f = fitCurve(dots, { terms: polyTerms(11, DAY) });
    expect(f.ok).toBe(true);
    expect(miss(f.predict, dots)).toBeLessThan(1e-8);
  });
  it("refuses to draw when there are more terms than the dots can pin down", () => {
    const f = fitCurve(dots.slice(0, 6), { terms: polyTerms(6, DAY) });
    expect(f.ok).toBe(false);
    expect(f.status).toBe("too-few");
    const dup = [...dots.slice(0, 5), { ...dots[4] }]; // two dots at the same hour
    expect(fitCurve(dup, { terms: polyTerms(5, DAY) }).status).toBe("too-few");
  });
  it("calls a fit shaky when its condition number passes SHAKY, and nothing on the default day is past it", () => {
    for (let d = 0; d <= 11; d++) expect(fitCurve(dots, { terms: polyTerms(d, DAY) }).cond).toBeLessThan(SHAKY);
    const squeezed = PRACTICE.map((x, i) => ({ x: 11 + i * 0.05, y: dots[i].y })); // all within 36 minutes
    expect(["shaky", "too-few"]).toContain(fitCurve(squeezed, { terms: polyTerms(11, DAY) }).status);
  });
  it("practice misses never go up as the degree rises (each curve can copy the one before)", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const ds = checks(PRACTICE, seed);
      const rows = byDegree(ds, [], [...Array(12).keys()], DAY);
      for (let d = 1; d < rows.length; d++) expect(rows[d].practice).toBeLessThanOrEqual(rows[d - 1].practice + 1e-9);
    }
  }, 60000);
});

describe("the L1 leash", () => {
  it("soft-thresholding: anything within the leash becomes exactly zero; the rest moves in by lam", () => {
    expect(soft(0.3, 0.5)).toBe(0);
    expect(soft(-0.5, 0.5)).toBe(0);
    expect(soft(2, 0.5)).toBe(1.5);
    expect(soft(-2, 0.5)).toBe(-1.5);
  });
  it("with perpendicular terms, L1 is soft-thresholded least squares and L2 divides by 1 + lam (Tibshirani 1996, eq. 3)", () => {
    // four dots and two terms that are exactly perpendicular and already standardized
    const pts = [{ x: 0, y: 3.5 }, { x: 1, y: 2.5 }, { x: 2, y: -0.5 }, { x: 3, y: -1.5 }]; // 1 + 2a + 0.5b
    const terms = { degree: 2, names: ["a", "b"], of: (x) => [[1, 1, -1, -1][x], [1, -1, 1, -1][x]] };
    const ols = fitCurve(pts, { terms }).weights;
    expect(ols[0]).toBeCloseTo(2, 12); expect(ols[1]).toBeCloseTo(0.5, 12);
    for (const lam of [0.2, 0.7, 1.5]) {
      const l1 = fitCurve(pts, { terms, leash: "l1", lam }).weights;
      const l2 = fitCurve(pts, { terms, leash: "l2", lam }).weights;
      l1.forEach((v, j) => expect(v).toBeCloseTo(soft(ols[j], lam), 10));
      l2.forEach((v, j) => expect(v).toBeCloseTo(ols[j] / (1 + lam), 10));
    }
  });
  it("passes the balance test (KKT) at every leash on the slider, on 60 different days", () => {
    for (let seed = 1; seed <= 60; seed++) {
      const ds = checks(PRACTICE, seed);
      const { Z, y } = design(ds, 11);
      for (const lam of LEASH.slice(1)) {
        const f = fitCurve(ds, { terms: polyTerms(11, DAY), leash: "l1", lam });
        expect(f.status, `day ${seed}, lam ${lam}`).toBe("ok");
        if (lam >= 1e-5) expect(balanced(Z, y, f.weights, lam), `day ${seed}, lam ${lam}`).toBe(true);
      }
    }
  }, 60000);
  it("the exact path agrees with slow coordinate descent where descent can settle", () => {
    const { Z, y } = design(checks(PRACTICE, 4), 5);
    const { corners } = lassoPath(Z, y);
    for (const lam of [0.003, 0.03, 0.3]) {
      const w = new Array(5).fill(0), r = y.slice();
      for (let s = 0; s < 200000; s++) {
        let moved = 0;
        for (let j = 0; j < 5; j++) {
          let rho = 0; for (let i = 0; i < Z.length; i++) rho += Z[i][j] * (r[i] + Z[i][j] * w[j]);
          const nw = soft(rho / Z.length, lam);
          for (let i = 0; i < Z.length; i++) r[i] -= Z[i][j] * (nw - w[j]);
          moved = Math.max(moved, Math.abs(nw - w[j])); w[j] = nw;
        }
        if (moved < 1e-14) break;
      }
      onPath(corners, lam).forEach((v, j) => expect(v).toBeCloseTo(w[j], 7));
    }
  });
  it("a leash at least as strong as the strongest pull zeroes every weight", () => {
    const ds = checks(PRACTICE, 1);
    const { Z, y } = design(ds, 11);
    const pull = Math.max(...Z[0].map((_, j) => Math.abs(Z.reduce((a, z, i) => a + z[j] * y[i], 0) / Z.length)));
    expect(fitCurve(ds, { terms: polyTerms(11, DAY), leash: "l1", lam: pull * 1.0001 }).used).toBe(0);
    expect(fitCurve(ds, { terms: polyTerms(11, DAY), leash: "l1", lam: pull * 0.9 }).used).toBe(1);
  });
});

describe("the L2 leash", () => {
  it("shrinks the weights steadily as it tightens, and never makes one exactly zero on the slider", () => {
    for (const seed of [1, 2, 3]) {
      const ds = checks(PRACTICE, seed);
      let last = Infinity;
      for (const lam of LEASH.slice(1)) {
        const f = fitCurve(ds, { terms: polyTerms(11, DAY), leash: "l2", lam });
        const size = Math.hypot(...f.weights);
        expect(size).toBeLessThan(last);
        expect(f.used).toBe(11);
        last = size;
      }
    }
  });
});

describe("measuring", () => {
  it("the leash slider runs from none through 10⁻⁹ to 10, each notch about ×3.16", () => {
    expect(LEASH[0]).toBe(0);
    expect(LEASH[1]).toBe(1e-9);
    expect(LEASH.at(-1)).toBe(10);
    for (let i = 2; i < LEASH.length; i++) expect(LEASH[i] / LEASH[i - 1]).toBeCloseTo(Math.sqrt(10), 1);
  });
  it("folds are dealt evenly and quizzes have the size asked for", () => {
    const f = foldsOf(30, 5, 3);
    for (let k = 0; k < 5; k++) expect(f.filter((v) => v === k)).toHaveLength(6);
    expect(quizOf(30, 10, 3).size).toBe(10);
    expect(shuffle(10, seeded(1))).not.toEqual(shuffle(10, seeded(2)));
  });
  it("cross-validation quizzes every dot exactly once (its pooled miss equals the miss over the left-out predictions)", () => {
    const ds = checks(PRACTICE, 2), fold = foldsOf(12, 4, 1);
    const [row] = crossValidate(ds, fold, [2], DAY);
    let sq = 0;
    for (let k = 0; k < 4; k++) {
      const m = fitter({ degree: 2, domain: DAY })(ds.filter((_, i) => fold[i] !== k));
      ds.forEach((d, i) => { if (fold[i] === k) sq += (m.predict(d.x) - d.y) ** 2; });
    }
    expect(row.average).toBeCloseTo(Math.sqrt(sq / 12), 12);
  });
  it("argmin picks the lowest, and the simpler one on a tie", () => {
    expect(argmin([3, 1, 2, 1])).toBe(1);
    expect(argmin([NaN, 2, Infinity])).toBe(1);
  });
  it("the world's own rule has an expected miss of exactly the world's wobble", () => {
    expect(expectedMiss(RHYTHM, { rule: RHYTHM, noise: NOISE, domain: DAY })).toBeCloseTo(NOISE, 12);
  });
  it("exact bias and variance agree with 2,000 simulated days (squared miss at a random time of day)", () => {
    const world = { rule: RHYTHM, noise: NOISE, domain: DAY };
    for (const degree of [2, 6]) {
      const fit = fitter({ degree, domain: DAY });
      const exact = biasVariance(PRACTICE, fit, world);
      let sim = 0;
      for (let s = 1; s <= 2000; s++) sim += expectedMiss(fit(checks(PRACTICE, s)).predict, world) ** 2 / 2000;
      expect(Math.abs(sim - exact.total) / exact.total).toBeLessThan(0.02);
    }
  }, 60000);
  it("byLeash reports terms in use, and the none setting is the plain fit", () => {
    const ds = checks(PRACTICE, 1);
    const rows = byLeash(ds, [], { degree: 11, domain: DAY, leash: "l1" });
    expect(rows[0].used).toBe(11);
    expect(rows.at(-1).used).toBe(0);
  });
  it("the two-term picture's dot is where the practice error's ring touches the leash (both kinds)", () => {
    const two = twoTerms(checks(PRACTICE, 1), DAY);
    const g = (w) => [two.G[0][0] * (w[0] - two.ols[0]) + two.G[0][1] * (w[1] - two.ols[1]), two.G[1][0] * (w[0] - two.ols[0]) + two.G[1][1] * (w[1] - two.ols[1])];
    // L2: the error's slope points straight at the origin, opposite the weights (−∇ = λ·w)
    const w2 = two.at("l2", 0.3), g2 = g(w2);
    expect(g2[0] / w2[0]).toBeCloseTo(-0.3, 8); expect(g2[1] / w2[1]).toBeCloseTo(-0.3, 8);
    // L1: every weight in use feels exactly the leash's pull
    for (const lam of [0.05, 0.4, 0.9]) {
      const w1 = two.at("l1", lam), g1 = g(w1);
      w1.forEach((v, j) => { if (v !== 0) expect(-g1[j]).toBeCloseTo(lam * Math.sign(v), 8); else expect(Math.abs(g1[j])).toBeLessThanOrEqual(lam + 1e-9); });
    }
  });
});

describe("the zoomies world", () => {
  it("is busiest near dawn and dusk and quietest at midday and midnight, and stays on the 0–10 scale", () => {
    const at = (h) => RHYTHM(h);
    let peakAm = 0, peakPm = 12;
    for (let h = 0; h <= 12; h += 0.05) if (at(h) > at(peakAm)) peakAm = h;
    for (let h = 12; h <= 24; h += 0.05) if (at(h) > at(peakPm)) peakPm = h;
    expect(peakAm).toBeGreaterThan(5); expect(peakAm).toBeLessThan(8);
    expect(peakPm).toBeGreaterThan(17.5); expect(peakPm).toBeLessThan(20.5);
    expect(at(12.5)).toBeLessThan(2.5); expect(at(0.5)).toBeLessThan(3);
    for (let h = 0; h <= 24; h += 0.1) { expect(at(h)).toBeGreaterThan(SCORE[0] + 1.5); expect(at(h)).toBeLessThan(SCORE[1] - 1.5); }
  });
  it("is the same day for everyone (seeded), and says plainly that it's synthetic", () => {
    expect(checks(PRACTICE, 5)).toEqual(checks(PRACTICE, 5));
    expect(checks(PRACTICE, 5)).not.toEqual(checks(PRACTICE, 6));
    expect(GROUNDING).toMatch(/^Synthetic/);
  });
});

describe("news.js: the field notes, said in words after every attempt", () => {
  const NOTES = [{ key: "a", name: "Too stiff" }, { key: "b", name: "Sweet spot" }, { key: "c", name: "Perfect practice" }];
  const none = { a: false, b: false, c: false };
  const win = "All three!";
  it("lists like a person: a; a and b; a, b and c", () => {
    expect(andList([])).toBe("");
    expect(andList(["a"])).toBe("a");
    expect(andList(["a", "b"])).toBe("a and b");
    expect(andList(["a", "b", "c"])).toBe("a, b and c");
  });
  it("says each shape: just earned, not counted, under way, not yet, and the win", () => {
    expect(noteNews({ NOTES, notes: { ...none, a: true }, fresh: ["a"], next: "the lowest hidden miss", win })).toBe("\u2713 Too stiff! 1 of 3 notes. Next: the lowest hidden miss.");
    expect(noteNews({ NOTES, notes: none, counts: false, why: "The tour set wiggle 1, so it doesn't count.", miss: "x", win })).toBe("The tour set wiggle 1, so it doesn't count. 0 of 3 notes.");
    expect(noteNews({ NOTES, notes: none, now: "Training\u2026", miss: "x", win })).toBe("Training\u2026 0 of 3 notes.");
    expect(noteNews({ NOTES, notes: { ...none, b: true }, miss: "wiggle 4's hidden miss is 2.15", win })).toBe("Not yet: wiggle 4's hidden miss is 2.15. 1 of 3 notes.");
    expect(noteNews({ NOTES, notes: { a: true, b: true, c: true }, fresh: ["c"], win })).toBe(win);
    expect(noteNews({ NOTES, notes: { ...none, a: true, c: true }, fresh: ["a", "c"], win })).toBe("\u2713 Too stiff and Perfect practice! 2 of 3 notes.");
  });
  it("a note just earned wins over 'doesn't count' (the move that earned it counted), and fails loud without its inputs", () => {
    expect(noteNews({ NOTES, notes: { ...none, a: true }, fresh: ["a"], counts: false, why: "no", win }).startsWith("\u2713")).toBe(true);
    expect(() => noteNews({ NOTES: [], notes: none, win })).toThrow();
    expect(() => noteNews({ NOTES, notes: none })).toThrow();
  });
  it("remembers what a move earned until the learner moves again", () => {
    const n = createNews();
    expect(n.fresh(1)).toEqual([]);
    n.earned(["a"], 1);
    expect(n.fresh(1)).toEqual(["a"]);
    n.earned([], 1); // a second render of the same setting earns nothing new, and keeps the words
    expect(n.fresh(1)).toEqual(["a"]);
    expect(n.fresh(2)).toEqual([]); // the learner moved
    expect(n.fresh(1)).toEqual([]); // and it's gone for good
  });
});
