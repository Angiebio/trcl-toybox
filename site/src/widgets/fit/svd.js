// widgets/fit/svd.js · the matrix arithmetic under every curve fit: a singular value
// decomposition, and least squares (with or without a gentle L2 leash) solved through it.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: an optional rankTol for Toy 6.2; defaults unchanged)
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: svd(A) is the one-sided Jacobi method (Hestenes 1958): rotate pairs of columns until
// every pair is perpendicular; the column lengths are then the singular values. It is slow for big
// matrices and exactly right for ours (a few dozen dots, a dozen terms), and it is accurate even
// when the columns are nearly parallel, which is the whole problem with high-degree polynomials.
// solve(A, y, { ridge }) minimizes  ½·mean((y − A·w)²) + ½·ridge·|w|²  and reports how trustworthy
// the answer is: the rank (how many directions the dots really pin down) and the condition number
// (how much a tiny nudge to a dot can be magnified in the weights).
//
// We solve through the SVD instead of the textbook "normal equations" (AᵀA)w = Aᵀy because forming
// AᵀA squares the condition number: a fit that is merely wobbly becomes numerically meaningless.
//
// Philosophical: a curve that passes through every dot can be balanced on a knife's edge. This file
// measures the edge, so the page can say "shaky" out loud instead of drawing nonsense quietly.

/**
 * Singular value decomposition of an m × n matrix (array of rows).
 * Returns { U (m × n, columns of unit length or zero), s (n values, largest first), V (n × n) }
 * with A = U · diag(s) · Vᵀ.
 */
export function svd(A) {
  const m = A.length, n = m ? A[0].length : 0;
  const U = A.map((row) => row.slice());
  const V = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 80; sweep++) {
    let off = 0;
    for (let p = 0; p < n - 1; p++) {
      for (let q = p + 1; q < n; q++) {
        let a = 0, b = 0, g = 0;
        for (let i = 0; i < m; i++) { const up = U[i][p], uq = U[i][q]; a += up * up; b += uq * uq; g += up * uq; }
        if (a === 0 || b === 0) continue;
        const cos = Math.abs(g) / Math.sqrt(a * b);
        if (cos < 1e-15) continue;
        off = Math.max(off, cos);
        // the rotation that makes columns p and q perpendicular
        const zeta = (b - a) / (2 * g);
        const t = (zeta >= 0 ? 1 : -1) / (Math.abs(zeta) + Math.sqrt(1 + zeta * zeta));
        const c = 1 / Math.sqrt(1 + t * t), s = c * t;
        for (let i = 0; i < m; i++) { const up = U[i][p], uq = U[i][q]; U[i][p] = c * up - s * uq; U[i][q] = s * up + c * uq; }
        for (let i = 0; i < n; i++) { const vp = V[i][p], vq = V[i][q]; V[i][p] = c * vp - s * vq; V[i][q] = s * vp + c * vq; }
      }
    }
    if (off < 1e-15) break;
  }
  const s = [];
  for (let j = 0; j < n; j++) {
    let len = 0;
    for (let i = 0; i < m; i++) len += U[i][j] * U[i][j];
    len = Math.sqrt(len);
    s.push(len);
    if (len > 0) for (let i = 0; i < m; i++) U[i][j] /= len;
  }
  // largest first, columns of U and V moved with their values
  const order = s.map((v, j) => j).sort((x, y) => s[y] - s[x]);
  return {
    U: U.map((row) => order.map((j) => row[j])),
    s: order.map((j) => s[j]),
    V: V.map((row) => order.map((j) => row[j])),
  };
}

// A direction counts as pinned down when its singular value is above this share of the largest.
export const RANK_TOL = 1e-10;

/**
 * Least squares through the SVD: minimize ½·mean((y − A w)²) + ½·ridge·|w|².
 * With ridge = 0 and fewer pinned-down directions than unknowns, there is no single answer:
 * `unique` is false (w is then the shortest of the many equally good answers, for tests only).
 * Returns { w, rank, cond, unique, s }. cond is largest ÷ smallest singular value (Infinity when
 * some direction isn't pinned down at all).
 * rankTol (v0.2, 24DEC2026, for Toy 6.2's bumps): the share of the largest singular value below
 * which a direction counts as not pinned down. The default keeps every Chapter 5 toy exactly as it
 * was; bumps.js passes a much smaller one and applies its own NONSENSE cut on the condition number,
 * so "how shaky" can be measured right up to the edge of what double precision can hold.
 */
export function solve(A, y, { ridge = 0, rankTol = RANK_TOL } = {}) {
  const N = A.length, p = N ? A[0].length : 0;
  if (!p) return { w: [], rank: 0, cond: 1, unique: true, s: [] };
  const { U, s, V } = svd(A);
  const tol = (s[0] || 0) * rankTol * Math.max(N, p);
  const rank = s.filter((v) => v > tol).length;
  const w = new Array(p).fill(0);
  for (let j = 0; j < p; j++) {
    // ridge shrinks each direction by s² / (s² + N·ridge): weakly pinned directions shrink most
    const sj = s[j];
    let f;
    if (ridge > 0) f = sj / (sj * sj + N * ridge);
    else f = sj > tol ? 1 / sj : 0;
    if (!f) continue;
    let uy = 0;
    for (let i = 0; i < N; i++) uy += U[i][j] * y[i];
    for (let k = 0; k < p; k++) w[k] += V[k][j] * f * uy;
  }
  const smin = s[p - 1] ?? 0;
  const cond = rank < p || smin <= 0 ? Infinity : s[0] / smin;
  return { w, rank, cond, unique: ridge > 0 || rank === p, s };
}

const dot = (a, b) => { let t = 0; for (let k = 0; k < a.length; k++) t += a[k] * b[k]; return t; };

/**
 * The L1 leash's balance test (its KKT conditions) for ½·mean((y − Z w)²) + lam·Σ|w|:
 * every weight in use feels a pull from the dots exactly equal to the leash, and every weight at
 * zero feels a pull no stronger than the leash. True means w is the answer, not just close to it.
 */
export function balanced(Z, y, w, lam, tol = 1e-9 + 1e-7 * lam) {
  const N = Z.length;
  const r = y.map((v, i) => v - dot(Z[i], w));
  for (let j = 0; j < w.length; j++) {
    let g = 0;
    for (let i = 0; i < N; i++) g += Z[i][j] * r[i];
    g /= N;
    if (w[j] !== 0 ? Math.abs(g - lam * Math.sign(w[j])) > tol : Math.abs(g) > lam + tol) return false;
  }
  return true;
}

/**
 * Finish an L1 fit exactly. Coordinate descent (fit.js) finds which weights are in use and their
 * signs long before their values settle; given those, the answer solves one small linear system.
 * Returns the exact weights if they keep the signs and pass the balance test, else null (keep
 * sweeping).
 */
export function polish(Z, y, lam, w) {
  const N = Z.length, p = w.length;
  const A = [...w.keys()].filter((j) => w[j] !== 0);
  const out = new Array(p).fill(0);
  if (A.length) {
    const ZA = Z.map((row) => A.map((j) => row[j]));
    const { s, V } = svd(ZA);
    if (!(s[A.length - 1] > s[0] * RANK_TOL * Math.max(N, A.length))) return null;
    // (Z_Aᵀ Z_A) w_A = Z_Aᵀ y − N·lam·signs, solved as V · S⁻² · Vᵀ · (right-hand side)
    const rhs = A.map((j) => { let t = 0; for (let i = 0; i < N; i++) t += Z[i][j] * y[i]; return t - N * lam * Math.sign(w[j]); });
    const vr = A.map((_, c) => { let t = 0; for (let a = 0; a < A.length; a++) t += V[a][c] * rhs[a]; return t / (s[c] * s[c]); });
    for (let a = 0; a < A.length; a++) {
      let t = 0;
      for (let c = 0; c < A.length; c++) t += V[a][c] * vr[c];
      if (Math.sign(t) !== Math.sign(w[A[a]])) return null;
      out[A[a]] = t;
    }
  }
  return balanced(Z, y, out, lam) ? out : null;
}
