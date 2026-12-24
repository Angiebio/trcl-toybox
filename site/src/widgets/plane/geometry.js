// geometry.js · where the plane widget's map sits in its SVG, shared by Plane.astro and plane.js.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2: clipPoly (any convex polygon cut by a half-plane, for the softmax's exact territories),
//   hull and insideHull (the rubber band around a kind, and whether a point sits inside it).
//
// Practical: the map's data live in [0,1]²; the plot is a square BOX.size wide inside a
// BOX.view-wide viewBox (BOX.extra more at the bottom for the axis words). Up is up: y is flipped.
// Philosophical: one ruler for everyone. If the markup and the script measured the map
// differently, a point would land a few pixels from where the learner tapped, and trust goes first.

export const BOX = { view: 400, extra: 10, left: 44, top: 30, size: 348 };

/** Data to SVG. */
export const toSvg = ([x, y]) => [BOX.left + x * BOX.size, BOX.top + (1 - y) * BOX.size];
/** SVG to data (not clamped). */
export const fromSvg = ([sx, sy]) => [(sx - BOX.left) / BOX.size, 1 - (sy - BOX.top) / BOX.size];

/** Keep a point on the map, a hair in from the edges (and off the origin's axes). */
export const LIMIT = 0.02;
export const clampPt = ([x, y]) => [
  Math.min(1 - LIMIT, Math.max(LIMIT, x)),
  Math.min(1 - LIMIT, Math.max(LIMIT, y)),
];

/**
 * The part of the map [0,1]² where w·x + b > 0 (side = 1) or ≤ 0 (side = 0), as a polygon in data
 * coordinates (Sutherland–Hodgman against one edge). [] when that side misses the map.
 */
export function halfPlane(w, b, side) {
  const box = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const f = (p) => (w[0] * p[0] + w[1] * p[1] + b) * (side === 1 ? 1 : -1);
  const out = [];
  for (let i = 0; i < box.length; i++) {
    const p = box[i], q = box[(i + 1) % box.length];
    const fp = f(p), fq = f(q);
    if (fp >= 0) out.push(p);
    if ((fp >= 0) !== (fq >= 0)) {
      const t = fp / (fp - fq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

/**
 * Marching squares: line segments where a sampled field crosses zero. `field` is a (n+1)×(n+1)
 * array of values on the grid i/n, j/n (field[j][i], j up). Returns [[x0, y0, x1, y1], …] in data
 * coordinates. Saddle cells are split by the cell's center value.
 */
export function contour(field, n) {
  const segs = [];
  const lerp = (a, b) => a / (a - b);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const v = [field[j][i], field[j][i + 1], field[j + 1][i + 1], field[j + 1][i]];
      const k = (v[0] > 0 ? 1 : 0) | (v[1] > 0 ? 2 : 0) | (v[2] > 0 ? 4 : 0) | (v[3] > 0 ? 8 : 0);
      if (k === 0 || k === 15) continue;
      const x0 = i / n, y0 = j / n, s = 1 / n;
      // crossing points on the four edges: bottom, right, top, left
      const e = [
        [x0 + s * lerp(v[0], v[1]), y0],
        [x0 + s, y0 + s * lerp(v[1], v[2])],
        [x0 + s * lerp(v[3], v[2]), y0 + s],
        [x0, y0 + s * lerp(v[0], v[3])],
      ];
      const pairs = {
        1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 6: [[0, 2]], 7: [[3, 2]],
        8: [[2, 3]], 9: [[0, 2]], 11: [[1, 2]], 12: [[1, 3]], 13: [[0, 1]], 14: [[3, 0]],
      };
      let use = pairs[k];
      if (k === 5 || k === 10) {
        const center = (v[0] + v[1] + v[2] + v[3]) / 4 > 0;
        use = (k === 5) === center ? [[3, 2], [0, 1]] : [[3, 0], [1, 2]];
      }
      for (const [a, b] of use) segs.push([e[a][0], e[a][1], e[b][0], e[b][1]]);
    }
  }
  return segs;
}

/**
 * Keep the part of a convex polygon where w·x + b ≥ 0 (Sutherland–Hodgman against one edge).
 * halfPlane() above is this, applied to the whole map.
 */
export function clipPoly(poly, w, b) {
  const f = (p) => w[0] * p[0] + w[1] * p[1] + b;
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const fp = f(p), fq = f(q);
    if (fp >= 0) out.push(p);
    if ((fp >= 0) !== (fq >= 0)) {
      const t = fp / (fp - fq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

/** The convex hull of some points (Andrew's monotone chain), counter-clockwise, no repeats. */
export function hull(xs) {
  const p = [...xs].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

/**
 * Is x strictly inside the convex hull `h` (counter-clockwise, at least 3 corners)? On the rubber
 * band itself counts as outside, so "inside" is never a rounding accident.
 */
export function insideHull(h, x, eps = 1e-9) {
  if (h.length < 3) return false;
  for (let i = 0; i < h.length; i++) {
    const a = h[i], b = h[(i + 1) % h.length];
    if ((b[0] - a[0]) * (x[1] - a[1]) - (b[1] - a[1]) * (x[0] - a[0]) <= eps) return false;
  }
  return true;
}
