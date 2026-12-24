// widgets/pixels/resample.js · moving, resizing and squinting at a grid.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: pure functions from grids to grids (see grid.js for the shape of a grid).
//   bbox(g, threshold)            the smallest box holding all the ink, or null if blank
//   sample(g, x, y)               the ink at any point, blended from the four nearest cells
//   fitInto(g, opts)              crop to the ink and stretch it into a box (NIST's sizing step)
//   blockSum(g, n) / blockMean    add up (or average) each n × n block: a coarse view
//   shift(g, dx, dy)              slide everything over, ink falling off the edges
//   centerOfMass(g)               where the ink balances
// Toy 1.9 uses fitInto then blockSum(…, 4): a 32 × 32 drawing becomes 8 × 8 counts from 0 to 16,
// the recipe of the UCI handwritten-digits data. Pooling (9.3), strides (9.2) and augmentation
// (9.4) reuse blockSum, blockMean and shift.
//
// Philosophical: every model sees the world through someone's preprocessing. Writing those steps
// down, small and testable, is how a toy can say honestly "this is what the reader was shown".

import { createGrid } from "./grid.js";

export function bbox(g, threshold = 0.1) {
  let c0 = Infinity, r0 = Infinity, c1 = -1, r1 = -1;
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      if (g.v[r * g.cols + c] > threshold) {
        if (c < c0) c0 = c;
        if (c > c1) c1 = c;
        if (r < r0) r0 = r;
        if (r > r1) r1 = r;
      }
    }
  }
  return c1 < 0 ? null : { c0, r0, c1, r1, w: c1 - c0 + 1, h: r1 - r0 + 1 };
}

/** Bilinear ink at (x, y) in cell units; cell centres sit at +0.5; outside the grid is paper. */
export function sample(g, x, y) {
  const fx = x - 0.5, fy = y - 0.5;
  const c = Math.floor(fx), r = Math.floor(fy);
  const tx = fx - c, ty = fy - r;
  const at = (cc, rr) => (cc < 0 || rr < 0 || cc >= g.cols || rr >= g.rows ? 0 : g.v[rr * g.cols + cc]);
  return (at(c, r) * (1 - tx) + at(c + 1, r) * tx) * (1 - ty) + (at(c, r + 1) * (1 - tx) + at(c + 1, r + 1) * tx) * ty;
}

/**
 * Crop to the ink and stretch it into a box centred in a new grid.
 * opts.cols, opts.rows: the new grid's size. opts.box: [width, height] the ink is stretched to
 * fill. By default it fills the box exactly, shape and all (NIST's way, which the UCI digits used:
 * "the aspect ratio of the original character is not preserved"). opts.keepAspect scales both
 * ways by the same amount instead (MNIST's way). opts.maxStretch caps the sideways scale at that
 * many times the up-and-down scale, so a thin drawing (a plain 1) isn't smeared into a slab.
 * opts.threshold: what counts as ink when finding the box. opts.k: samples per cell side.
 * Returns { grid, box }, box being the ink's bounding box in the source (null if blank).
 */
export function fitInto(g, { cols = 32, rows = 32, box = [20, 32], keepAspect = false, maxStretch = Infinity, threshold = 0.1, k = 4 } = {}) {
  const out = createGrid(cols, rows);
  const b = bbox(g, threshold);
  if (!b) return { grid: out, box: null };
  let [bw, bh] = box;
  const sy = bh / b.h; // the up-and-down scale
  if (keepAspect) {
    const s = Math.min(bw / b.w, bh / b.h);
    bw = b.w * s; bh = b.h * s;
  } else if (bw / b.w > sy * maxStretch) {
    bw = b.w * sy * maxStretch;
  }
  const ox = (cols - bw) / 2, oy = (rows - bh) / 2;
  const scaleX = b.w / bw, scaleY = b.h / bh;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let sum = 0;
      // k × k sample points spread evenly inside the destination cell
      for (let j = 0; j < k; j++) {
        for (let i = 0; i < k; i++) {
          const x = c + (i + 0.5) / k, y = r + (j + 0.5) / k;
          if (x < ox || x > ox + bw || y < oy || y > oy + bh) continue;
          sum += sample(g, b.c0 + (x - ox) * scaleX, b.r0 + (y - oy) * scaleY);
        }
      }
      out.v[r * cols + c] = Math.min(1, sum / (k * k));
    }
  }
  return { grid: out, box: b };
}

/** Add up each n × n block. A 32 × 32 grid of 0..1 becomes 8 × 8 counts of 0..16 when n is 4. */
export function blockSum(g, n) {
  if (g.cols % n || g.rows % n) throw new Error(`resample.js: ${g.cols} × ${g.rows} doesn't split into ${n} × ${n} blocks`);
  const out = createGrid(g.cols / n, g.rows / n);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) out.v[Math.floor(r / n) * out.cols + Math.floor(c / n)] += g.v[r * g.cols + c];
  }
  return out;
}

/** Average each n × n block (values stay 0..1). Average pooling, in Chapter 9's words. */
export function blockMean(g, n) {
  const s = blockSum(g, n);
  s.v.forEach((x, i) => { s.v[i] = x / (n * n); });
  return s;
}

/** The biggest value in each n × n block. Max pooling. */
export function blockMax(g, n) {
  if (g.cols % n || g.rows % n) throw new Error(`resample.js: ${g.cols} × ${g.rows} doesn't split into ${n} × ${n} blocks`);
  const out = createGrid(g.cols / n, g.rows / n);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const i = Math.floor(r / n) * out.cols + Math.floor(c / n);
      out.v[i] = Math.max(out.v[i], g.v[r * g.cols + c]);
    }
  }
  return out;
}

/** Slide the picture dx columns right and dy rows down (whole cells); ink off the edge is lost. */
export function shift(g, dx, dy) {
  const out = createGrid(g.cols, g.rows);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const sc = c - dx, sr = r - dy;
      if (sc >= 0 && sr >= 0 && sc < g.cols && sr < g.rows) out.v[r * g.cols + c] = g.v[sr * g.cols + sc];
    }
  }
  return out;
}

/** Where the ink balances, in cell units, or null for a blank grid. */
export function centerOfMass(g) {
  let m = 0, sx = 0, sy = 0;
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const v = g.v[r * g.cols + c];
      m += v; sx += v * (c + 0.5); sy += v * (r + 0.5);
    }
  }
  return m ? { x: sx / m, y: sy / m, mass: m } : null;
}

// ---------- stroke width: thinning and thickening ----------
// The four neighbours that share an edge with a cell (a "plus" shape).
const PLUS = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
function morph(g, pick) {
  const out = createGrid(g.cols, g.rows);
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      let v = pick === Math.min ? 1 : 0;
      for (const [dc, dr] of PLUS) {
        const cc = c + dc, rr = r + dr;
        const x = cc < 0 || rr < 0 || cc >= g.cols || rr >= g.rows ? 0 : g.v[rr * g.cols + cc];
        v = pick(v, x);
      }
      out.v[r * g.cols + c] = v;
    }
  }
  return out;
}
/** Thin every stroke by about one cell on each side (morphological erosion). */
export const erode = (g) => morph(g, Math.min);
/** Thicken every stroke by about one cell on each side (morphological dilation). */
export const dilate = (g) => morph(g, Math.max);
export const inkFraction = (g) => g.v.reduce((s, x) => s + x, 0) / g.v.length;

/**
 * Thin or thicken strokes until the share of the grid that's ink lands between lo and hi.
 * NIST's normalizer did this with its own thresholds ("if the pixel content of a character image
 * is significantly high, then the image is eroded"); ours are the range the training bitmaps
 * actually span. Whole steps first, then a blend for the last part so it lands on the edge.
 */
export function normalizeInk(g, { lo = 0.25, hi = 0.39, maxSteps = 8 } = {}) {
  let cur = g;
  for (let step = 0; step < maxSteps; step++) {
    const f = inkFraction(cur);
    if (f === 0 || (f >= lo && f <= hi)) break;
    const target = f > hi ? hi : lo;
    const next = f > hi ? erode(cur) : dilate(cur);
    const fn = inkFraction(next);
    if ((f > hi && fn >= hi) || (f < lo && fn <= lo)) { cur = next; continue; }
    // the whole step overshoots: blend between cur and next to land on the target
    const a = (target - f) / (fn - f);
    const mix = createGrid(cur.cols, cur.rows);
    cur.v.forEach((x, i) => { mix.v[i] = x + (next.v[i] - x) * a; });
    cur = mix;
    break;
  }
  return cur;
}
