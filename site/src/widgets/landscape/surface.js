// widgets/landscape/surface.js · the engine room under every hill: what a surface is, its shape
// (curvature, the bottom, how stretched the valley is), and the contour lines a map draws.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (Toys 4.3, 4.6, 4.7): curveAt() reads the curvature of any hill (a bowl's fixed matrix, a
//   hill's own hess(w), or a numerical one); the made-up hills themselves live in hills.js.
// v0.1: the bowl, its shape, contours.
//
// Practical: a SURFACE is any hill over two weights, as a plain object:
//   { loss(w), grad(w), labels: { x, y }, window: { x: [lo, hi], y: [lo, hi] },
//     quadratic?: true, hess?: [[a, b], [b, c]] or (w) => [[a, b], [b, c]], best?: [x, y],
//     floor?: number, goal?: [x, y] }
// `loss` and `grad` are all a walker needs. A quadratic surface (a bowl, like a straight-line fit
// scored by squared error) also carries its exact curvature (hess), its bottom (best) and the ouch
// there (floor), so maps can draw exact ellipses and pages can state exact settling limits.
// Later toys bring other surfaces through the same door: cliffs (Toy 4.3) and saddles (Toy 4.7)
// are non-quadratic, so they leave `quadratic` off and the map traces contours numerically
// (marching squares, below); Newton's method (4.7) reads `hess(w)` if the surface offers one.
//
// The window should span the same distance on both axes. Then one unit of weight is the same
// length both ways on screen, a round bowl looks round, and the downhill direction looks
// perpendicular to the contour lines, as it truly is. A test checks every toy's windows.
//
// Philosophical: the learner sees a map; this file is the surveyor. It never guesses: the bowl's
// shape comes from the data by algebra, and anything the page claims about the hill (where it
// flies off, how stretched it is) is read from here.

import { ouch, slope } from "./hill.js";

// ---------- small linear algebra for 2 × 2 ----------
/** Eigenvalues and unit eigenvectors of a symmetric 2 × 2 matrix, smallest first. */
export function eig2([[a, b], [, c]]) {
  const tr = a + c, det = a * c - b * b;
  const disc = Math.sqrt(Math.max(0, (tr * tr) / 4 - det));
  const lmax = tr / 2 + disc, lmin = tr / 2 - disc;
  // No coupling (b = 0): the axes are the eigenvectors. Assigned by role, not by comparing the
  // eigenvalues, so a perfectly round bowl (λmin = λmax) still gets two different directions.
  if (Math.abs(b) < 1e-12) {
    const [vmax, vmin] = a >= c ? [[1, 0], [0, 1]] : [[0, 1], [1, 0]];
    return { lmin, lmax, vmin, vmax, kappa: lmax / lmin };
  }
  // otherwise the eigenvector for λ is (b, λ − a), normalized
  const vec = (l) => { const v = [b, l - a], n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; };
  return { lmin, lmax, vmin: vec(lmin), vmax: vec(lmax), kappa: lmax / lmin };
}

/** Central-difference gradient: the check every analytic slope must pass. */
export function numGrad(f, [x, y], h = 1e-4) {
  return [(f([x + h, y]) - f([x - h, y])) / (2 * h), (f([x, y + h]) - f([x, y - h])) / (2 * h)];
}

/** Central-difference Hessian of a gradient function. */
export function numHess(grad, [x, y], h = 1e-4) {
  const gx1 = grad([x + h, y]), gx0 = grad([x - h, y]), gy1 = grad([x, y + h]), gy0 = grad([x, y - h]);
  const a = (gx1[0] - gx0[0]) / (2 * h), b1 = (gx1[1] - gx0[1]) / (2 * h);
  const b2 = (gy1[0] - gy0[0]) / (2 * h), c = (gy1[1] - gy0[1]) / (2 * h);
  return [[a, (b1 + b2) / 2], [(b1 + b2) / 2, c]];
}

/**
 * The curvature (the Hessian) of any surface at w: a bowl's one fixed matrix, a hill's own hess(w),
 * or, for a hill that offers neither, a central difference of its slope. Newton's method reads this.
 */
export function curveAt(surface, w) {
  if (typeof surface.hess === "function") return surface.hess(w);
  if (Array.isArray(surface.hess)) return surface.hess;
  return numHess(surface.grad, w);
}

// ---------- the straight-line hill ----------
/**
 * The hill for fitting `grams = base + gain × x` to weigh-ins, where `x` is the age already measured
 * with whatever ruler the toy uses (measure.js). Loss and slope are hill.js's own functions, the
 * code the page shows; the curvature and the bottom are exact (the normal equations).
 */
export function lineSurface(points, { labels, window, ruler = null } = {}) {
  if (!points.length) throw new Error("lineSurface: no weigh-ins");
  const n = points.length;
  let sx = 0, sxx = 0, sy = 0, sxy = 0;
  for (const p of points) { sx += p.x; sxx += p.x * p.x; sy += p.grams; sxy += p.x * p.grams; }
  const det = n * sxx - sx * sx;
  if (Math.abs(det) < 1e-12) throw new Error("lineSurface: every weigh-in has the same x; no slope to find");
  const best = [(sxx * sy - sx * sxy) / det, (n * sxy - sx * sy) / det];
  // ouch(w) = (1/n) Σ (base + gain·x − y)², so its curvature is (2/n) [[n, Σx], [Σx, Σx²]]
  const hess = [[2, (2 * sx) / n], [(2 * sx) / n, (2 * sxx) / n]];
  const surface = {
    loss: (w) => ouch(w, points),
    grad: (w) => slope(w, points),
    labels, window, ruler, points,
    quadratic: true, hess, best,
  };
  surface.floor = surface.loss(best);
  return surface;
}

/** Shape facts a page can state: the settling limit 2/λmax, the best fixed learning rate, the stretch κ. */
export function shape(surface) {
  if (!surface.quadratic) throw new Error("shape: only a bowl has one fixed shape");
  const e = eig2(surface.hess);
  return {
    ...e,
    flyOff: 2 / e.lmax, // a fixed learning rate settles from every start only below this (0 < η < 2/λmax)
    zigzag: 1 / e.lmax, // above this she overshoots the valley floor (and turns back)
    bestFixed: 2 / (e.lmin + e.lmax), // the single fixed learning rate that is fastest over many steps
    leftPerStep: (e.kappa - 1) / (e.kappa + 1), // at bestFixed, each step multiplies the slowest error by this
  };
}

// ---------- contours ----------
/** Contour levels for a bowl: the floor plus a base gap, doubling outward (a topographic look). */
export function levels(floor, gap, count = 14) {
  return Array.from({ length: count }, (_, k) => floor + gap * 2 ** k);
}

/** An exact contour of a quadratic surface: the ellipse where loss = level, as points. */
export function ellipse(surface, level, nPts = 160) {
  const extra = level - surface.floor;
  if (extra <= 0) return [];
  const { lmin, lmax, vmin, vmax } = eig2(surface.hess);
  // loss − floor = ½ (w − best)ᵀ H (w − best), so along an eigenvector the radius is √(2·extra/λ)
  const r1 = Math.sqrt((2 * extra) / lmin), r2 = Math.sqrt((2 * extra) / lmax);
  const [bx, by] = surface.best;
  return Array.from({ length: nPts + 1 }, (_, k) => {
    const t = (2 * Math.PI * k) / nPts, c = Math.cos(t) * r1, s = Math.sin(t) * r2;
    return [bx + vmin[0] * c + vmax[0] * s, by + vmin[1] * c + vmax[1] * s];
  });
}

/** Sample a surface's loss on an (n+1) × (n+1) grid over its window. */
export function sample(surface, n = 120) {
  const { x: [x0, x1], y: [y0, y1] } = surface.window;
  const z = [];
  for (let j = 0; j <= n; j++) {
    const row = [];
    for (let i = 0; i <= n; i++) row.push(surface.loss([x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * j) / n]));
    z.push(row);
  }
  return { z, n, x: [x0, x1], y: [y0, y1] };
}

/**
 * Marching squares: line segments where the sampled loss crosses `level`, in weight coordinates.
 * The general way to draw contours of any surface (cliffs, saddles); bowls use ellipse() instead.
 */
export function marchingSquares({ z, n, x: [x0, x1], y: [y0, y1] }, level) {
  const segs = [];
  const X = (i) => x0 + ((x1 - x0) * i) / n, Y = (j) => y0 + ((y1 - y0) * j) / n;
  const lerp = (a, b, va, vb) => a + ((level - va) / (vb - va)) * (b - a);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const v = [z[j][i], z[j][i + 1], z[j + 1][i + 1], z[j + 1][i]]; // corners: bl, br, tr, tl
    const code = (v[0] > level ? 1 : 0) | (v[1] > level ? 2 : 0) | (v[2] > level ? 4 : 0) | (v[3] > level ? 8 : 0);
    if (code === 0 || code === 15) continue;
    // where the level crosses each edge: bottom, right, top, left
    const e = [
      [lerp(X(i), X(i + 1), v[0], v[1]), Y(j)],
      [X(i + 1), lerp(Y(j), Y(j + 1), v[1], v[2])],
      [lerp(X(i), X(i + 1), v[3], v[2]), Y(j + 1)],
      [X(i), lerp(Y(j), Y(j + 1), v[0], v[3])],
    ];
    const cut = (k) => (v[k] > level) !== (v[(k + 1) % 4] > level); // corner k to k+1 is edge k
    const edges = [0, 1, 2, 3].filter(cut);
    if (edges.length === 2) segs.push([e[edges[0]], e[edges[1]]]);
    else if (edges.length === 4) { segs.push([e[0], e[1]]); segs.push([e[2], e[3]]); } // a saddle cell
  }
  return segs;
}
