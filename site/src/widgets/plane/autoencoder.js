// autoencoder.js: squeeze two numbers into one and rebuild
// them. The code behind "Squeeze and Rebuild". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2] }. The network has two halves:
//   squeeze (encoder):  h = e1 * x1 + e2 * x2 + c
//   rebuild (decoder):  x1' = d1 * h + a1,  x2' = d2 * h + a2
// One number, h, is all that gets through the middle. Every
// rebuilt point lands on one line: the point (a1, a2) plus
// h steps of (d1, d2). Training moves that line to rebuild the
// points as closely as it can. No bends anywhere: it's linear.

import { seeded } from "./mlp.js";

export function makeAutoencoder(seed = 1) {
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  return { e: [r(), r()], c: r(), d: [r(), r()], a: [r(), r()] };
}

export const squeeze = (ae, x) =>
  ae.e[0] * x[0] + ae.e[1] * x[1] + ae.c;
export const unsqueeze = (ae, h) =>
  [ae.d[0] * h + ae.a[0], ae.d[1] * h + ae.a[1]];
export const rebuild = (ae, x) => unsqueeze(ae, squeeze(ae, x));

// Ouch: the squared distance from a point to its rebuild.
export function ouch(ae, x) {
  const y = rebuild(ae, x);
  return (y[0] - x[0]) ** 2 + (y[1] - x[1]) ** 2;
}

// One step downhill on the average ouch, every point at once.
export function step(ae, points, rate = 0.5) {
  const n = points.length;
  if (n === 0) return NaN;
  const g = { e: [0, 0], c: 0, d: [0, 0], a: [0, 0] };
  let loss = 0;
  for (const p of points) {
    const h = squeeze(ae, p.x), y = unsqueeze(ae, h);
    const r = [y[0] - p.x[0], y[1] - p.x[1]]; // rebuild minus truth
    loss += r[0] ** 2 + r[1] ** 2;
    // blame on the rebuild half, then passed back through h
    for (let k = 0; k < 2; k++) { g.d[k] += 2 * r[k] * h; g.a[k] += 2 * r[k]; }
    const gh = 2 * (r[0] * ae.d[0] + r[1] * ae.d[1]);
    g.e[0] += gh * p.x[0]; g.e[1] += gh * p.x[1]; g.c += gh;
  }
  for (let k = 0; k < 2; k++) {
    ae.e[k] -= (rate * g.e[k]) / n;
    ae.d[k] -= (rate * g.d[k]) / n;
    ae.a[k] -= (rate * g.a[k]) / n;
  }
  ae.c -= (rate * g.c) / n;
  return loss / n; // the average ouch before this step
}

// ---------- PCA, the statisticians' answer, for comparison ----------
// Karl Pearson's line of closest fit (1901): through the middle
// of the points, along the direction they spread the most.
// Returns its middle, its direction, and the share of the
// spread that lies along it (1 = a perfect line, 0.5 = round).
export function pca(points) {
  const n = points.length;
  const m = [0, 1].map((k) => points.reduce((s, p) => s + p.x[k], 0) / n);
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of points) {
    const u = p.x[0] - m[0], v = p.x[1] - m[1];
    sxx += u * u; sxy += u * v; syy += v * v;
  }
  // the bigger eigenvalue of [[sxx, sxy], [sxy, syy]], and its vector
  const half = (sxx + syy) / 2;
  const root = Math.hypot((sxx - syy) / 2, sxy);
  const big = half + root;
  const ang = Math.atan2(2 * sxy, sxx - syy) / 2;
  const kept = sxx + syy > 0 ? big / (sxx + syy) : 1;
  return { mean: m, dir: [Math.cos(ang), Math.sin(ang)], kept };
}
