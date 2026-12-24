// widgets/pixels/conv.js · sliding a small filter over a grid, with padding and strides, and pooling.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: pure functions from grids to grids (grid.js has the shape: { cols, rows, v }). A
// filter (a "kernel") is a grid too, with any numbers in it, negative included.
//   outSize(n, k, p, s)                 floor((n + 2p − k) / s) + 1: how many spots a k-wide window
//                                       stops at across n squares with p of padding, s at a time
//   padGrid(g, p, value)                a ring p squares wide around the picture (zeros by default)
//   correlate(g, kernel, { pad, stride, padValue })   the feature map: at every spot, multiply
//                                       each square by the filter number on top of it, add them up
//   spot(g, kernel, row, col, opts)     one spot of that, laid out: the window, nine products, the sum
//   windowOf(row, col, k, { pad, stride })            where that spot's window sits (padded coords)
//   visits(n, k, p, s)                  how many spots look at each square of an n × n picture
//   pool(g, { size, stride, kind })     max or average over each window (any size and stride)
//   relu(g) · scaleBy(g, x) · sameGrid(a, b) · kernelOf(rows) · reach(kernel)
// Like most deep-learning libraries this slides the filter without flipping it (cross-correlation,
// which the field calls convolution; Goodfellow, Bengio & Courville 2016, §9.1). With learned
// filters the flip makes no difference. With hand-set ones it depends: a 180-degree turn leaves a
// symmetric filter alone, swaps the sign of a left-minus-right one, and can reshape others.
// Shared by Toys 9.1 (Sliding Filters), 9.2 (Padding and Strides) and 9.3 (Pool It Down), and
// written for 9.4 and 9.5 to stand on.
//
// Philosophical: one small window, the same nine numbers everywhere. The whole trick of a
// convolutional network is that it asks the same little question at every spot of a picture,
// so it can find a whisker wherever the whisker is. This file asks the question; the toys let
// a learner choose it.

import { createGrid } from "./grid.js";

/** How many spots a window k wide stops at across n squares, with p padding on each side, s at a time. */
export function outSize(n, k, p = 0, s = 1) {
  for (const [name, x] of [["n", n], ["k", k], ["p", p], ["s", s]]) {
    if (!Number.isInteger(x) || x < (name === "p" ? 0 : 1)) throw new Error(`conv.js: ${name} must be a whole number${name === "p" ? "" : " above 0"}, got ${x}`);
  }
  if (k > n + 2 * p) throw new Error(`conv.js: a ${k}-wide window doesn't fit in ${n} squares with ${p} of padding`);
  return Math.floor((n + 2 * p - k) / s) + 1;
}

/** The picture with a ring of `value` p squares wide around it (zeros: "pretend paper"). */
export function padGrid(g, p, value = 0) {
  if (!p) return { cols: g.cols, rows: g.rows, v: Float32Array.from(g.v) };
  const out = createGrid(g.cols + 2 * p, g.rows + 2 * p, value);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) out.v[(r + p) * out.cols + c + p] = g.v[r * g.cols + c];
  }
  return out;
}

// A plain number grid (Float64, not Float32): filter totals like 0.1 + 0.2 should stay as exact
// as JavaScript's own arithmetic, so a test can compare the map with a hand calculation.
const numGrid = (cols, rows) => ({ cols, rows, v: new Float64Array(cols * rows) });

/** Turn rows of numbers ([[1, 0, -1], ...]) into a filter grid. */
export function kernelOf(rows) {
  if (!rows.length || rows.some((r) => r.length !== rows[0].length)) throw new Error("conv.js: a filter needs rows of equal length");
  const g = numGrid(rows[0].length, rows.length);
  rows.forEach((row, r) => row.forEach((x, c) => { g.v[r * g.cols + c] = x; }));
  return g;
}

/** Where the window for map square (row, col) sits, in the padded picture's coordinates. */
export const windowOf = (row, col, k, { pad = 0, stride = 1 } = {}) =>
  ({ r0: row * stride, c0: col * stride, r1: row * stride + k - 1, c1: col * stride + k - 1, pad });

/**
 * The feature map. At each spot, lay the filter on the (padded) picture, multiply each square by
 * the filter number on top of it, and add the products up. Square kernels or not, any stride.
 */
export function correlate(g, kernel, { pad = 0, stride = 1, padValue = 0 } = {}) {
  const src = padGrid(g, pad, padValue);
  // each axis has its own size, so a non-square picture or kernel works too
  const cols = outSize(g.cols, kernel.cols, pad, stride), rows = outSize(g.rows, kernel.rows, pad, stride);
  const out = numGrid(cols, rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let sum = 0;
      for (let i = 0; i < kernel.rows; i++) {
        for (let j = 0; j < kernel.cols; j++) sum += src.v[(r * stride + i) * src.cols + c * stride + j] * kernel.v[i * kernel.cols + j];
      }
      out.v[r * cols + c] = sum;
    }
  }
  return out;
}

/** One spot laid out for showing: the window's squares, the filter numbers, each product, the sum. */
export function spot(g, kernel, row, col, { pad = 0, stride = 1, padValue = 0 } = {}) {
  const src = padGrid(g, pad, padValue);
  const w = windowOf(row, col, kernel.cols, { pad, stride });
  if (w.r0 + kernel.rows > src.rows || w.c0 + kernel.cols > src.cols || row < 0 || col < 0) throw new Error(`conv.js: no spot at row ${row}, column ${col}`);
  const cells = [];
  let sum = 0;
  for (let i = 0; i < kernel.rows; i++) {
    for (let j = 0; j < kernel.cols; j++) {
      const ink = src.v[(w.r0 + i) * src.cols + w.c0 + j], weight = kernel.v[i * kernel.cols + j];
      // padded squares are outside the real picture: the toy can show them as pretend paper
      const padded = w.r0 + i < pad || w.c0 + j < pad || w.r0 + i >= pad + g.rows || w.c0 + j >= pad + g.cols;
      cells.push({ i, j, ink, weight, product: ink * weight, padded });
      sum += ink * weight;
    }
  }
  return { window: w, cells, sum };
}

/** For each square of an n × n picture: how many of the window's stops include it. */
export function visits(n, k, p = 0, s = 1) {
  const m = outSize(n, k, p, s);
  const out = numGrid(n, n);
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < m; c++) {
      for (let i = 0; i < k; i++) {
        for (let j = 0; j < k; j++) {
          const y = r * s + i - p, x = c * s + j - p; // back in the picture's own coordinates
          if (x >= 0 && y >= 0 && x < n && y < n) out.v[y * n + x] += 1;
        }
      }
    }
  }
  return out;
}

/** Max or average pooling over size × size windows, `stride` apart (no padding, as is usual for pooling). */
export function pool(g, { size = 2, stride = size, kind = "max" } = {}) {
  if (kind !== "max" && kind !== "average") throw new Error(`conv.js: no pooling called "${kind}"`);
  const cols = outSize(g.cols, size, 0, stride), rows = outSize(g.rows, size, 0, stride);
  const out = numGrid(cols, rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let best = -Infinity, sum = 0;
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          const x = g.v[(r * stride + i) * g.cols + c * stride + j];
          if (x > best) best = x;
          sum += x;
        }
      }
      out.v[r * cols + c] = kind === "max" ? best : sum / (size * size);
    }
  }
  return out;
}

/** ReLU on every square: negatives become 0 (Aggarwal §9.2.3's layer). */
export function relu(g) {
  const out = numGrid(g.cols, g.rows);
  g.v.forEach((x, i) => { out.v[i] = x > 0 ? x : 0; });
  return out;
}

/** Every square times x (e.g. to bring a map back into 0..1). */
export function scaleBy(g, x) {
  const out = numGrid(g.cols, g.rows);
  g.v.forEach((y, i) => { out.v[i] = y * x; });
  return out;
}

/** Same size and every square equal (within eps). */
export const sameGrid = (a, b, eps = 1e-9) =>
  a.cols === b.cols && a.rows === b.rows && a.v.every((x, i) => Math.abs(x - b.v[i]) <= eps);

/**
 * The most a filter can say, either way, for squares between 0 and 1: [lowest, highest]. The
 * lowest is every negative number with full ink under it; the highest, every positive one.
 * The toys colour a map against this, so a weak filter looks as weak as it is.
 */
export function reach(kernel) {
  let lo = 0, hi = 0;
  kernel.v.forEach((w) => { if (w < 0) lo += w; else hi += w; });
  return [lo, hi];
}
