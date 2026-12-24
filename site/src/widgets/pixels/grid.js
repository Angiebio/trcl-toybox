// widgets/pixels/grid.js · a grid of ink you can draw on, the base of every pixel toy.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: a grid is { cols, rows, v }, where v is a Float32Array of cols × rows values, row
// by row from the top-left, each 0 (paper) to 1 (full ink). Coordinates are in cell units: the
// cell in column c, row r covers x from c to c + 1 and y from r to r + 1, so its centre is at
// (c + 0.5, r + 0.5). Nothing here touches the page, so every function is tested in Node.
//   createGrid(cols, rows)          a blank grid
//   stroke(g, x0, y0, x1, y1, b)    a soft round brush dragged along a line (pen or eraser)
//   fromBits(hexRows, cols)         a 0/1 bitmap packed as hex strings, one per row
//   setCell / getCell / clearGrid / cloneGrid / copyInto / inkTotal / isBlank
// Later toys use the same grid for convolution filters, pooling, Hopfield memories, denoising
// and adversarial pixels: anything that is "a picture made of numbers".
//
// Philosophical: a picture, to a network, is only a list of numbers in a known order. This file
// is where a drawing stops being a drawing and becomes that list, gently: a soft brush leaves
// grey at the edges of a stroke, the way a pen's ink does on a coarse grid, so a few dozen
// squares can still look like handwriting.

export function createGrid(cols, rows, fill = 0) {
  if (!Number.isInteger(cols) || !Number.isInteger(rows) || cols < 1 || rows < 1) {
    throw new Error(`grid.js: a grid needs whole-number sizes, got ${cols} × ${rows}`);
  }
  const v = new Float32Array(cols * rows);
  if (fill) v.fill(fill);
  return { cols, rows, v };
}

export const getCell = (g, c, r) => (c < 0 || r < 0 || c >= g.cols || r >= g.rows ? 0 : g.v[r * g.cols + c]);
export function setCell(g, c, r, value) {
  if (c < 0 || r < 0 || c >= g.cols || r >= g.rows) return;
  g.v[r * g.cols + c] = Math.max(0, Math.min(1, value));
}
export const clearGrid = (g) => { g.v.fill(0); return g; };
export const cloneGrid = (g) => ({ cols: g.cols, rows: g.rows, v: Float32Array.from(g.v) });
export function copyInto(dst, src) {
  if (dst.cols !== src.cols || dst.rows !== src.rows) throw new Error("grid.js: copyInto needs grids of the same size");
  dst.v.set(src.v);
  return dst;
}
export const inkTotal = (g) => g.v.reduce((s, x) => s + x, 0);
export const isBlank = (g, eps = 1e-6) => g.v.every((x) => x <= eps);

// Distance from point (px, py) to the segment from (x0, y0) to (x1, y1).
function segDist(px, py, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0;
  const len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / len2)) : 0;
  return Math.hypot(px - (x0 + t * dx), py - (y0 + t * dy));
}

/**
 * Drag a round brush from (x0, y0) to (x1, y1), in cell units.
 * brush.radius: half the stroke's width, in cells. brush.soft: how many cells the edge takes to
 * fade from full ink to none (0 gives hard-edged, all-or-nothing cells). brush.erase: rub out.
 * Practical: each cell takes the ink of the closest point on the line, so a fast flick still
 * leaves an unbroken stroke. Ink never adds up past 1 (max), and the eraser never below 0 (min).
 * Philosophical: max, not plus, because a pen going over its own line doesn't make it darker.
 */
export function stroke(g, x0, y0, x1, y1, { radius = 2, soft = 1, erase = false } = {}) {
  const reach = radius + soft / 2;
  const c0 = Math.max(0, Math.floor(Math.min(x0, x1) - reach)), c1 = Math.min(g.cols - 1, Math.ceil(Math.max(x0, x1) + reach));
  const r0 = Math.max(0, Math.floor(Math.min(y0, y1) - reach)), r1 = Math.min(g.rows - 1, Math.ceil(Math.max(y0, y1) + reach));
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const d = segDist(c + 0.5, r + 0.5, x0, y0, x1, y1);
      // full ink inside the radius, fading to nothing across the soft edge
      const cover = soft > 0 ? Math.max(0, Math.min(1, (reach - d) / soft)) : d <= radius ? 1 : 0;
      if (!cover) continue;
      const i = r * g.cols + c;
      g.v[i] = erase ? Math.min(g.v[i], 1 - cover) : Math.max(g.v[i], cover);
    }
  }
  return g;
}

/** A dab: the brush put down once without moving. */
export const dab = (g, x, y, brush) => stroke(g, x, y, x, y, brush);

/** Draw a whole polyline of [x, y] points (cell units) with one brush. */
export function polyline(g, pts, brush) {
  if (pts.length === 1) return dab(g, pts[0][0], pts[0][1], brush);
  for (let i = 1; i < pts.length; i++) stroke(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], brush);
  return g;
}

/** A 0/1 bitmap packed as one hex string per row (most significant bit = leftmost pixel). */
export function fromBits(hexRows, cols) {
  const g = createGrid(cols, hexRows.length);
  hexRows.forEach((hex, r) => {
    const bits = hex.split("").map((h) => parseInt(h, 16).toString(2).padStart(4, "0")).join("");
    if (bits.length < cols || /[^01]/.test(bits)) throw new Error(`grid.js: row ${r} isn't ${cols} bits of hex`);
    for (let c = 0; c < cols; c++) g.v[r * cols + c] = bits[bits.length - cols + c] === "1" ? 1 : 0;
  });
  return g;
}

/** A grid's values as a plain array of rows (handy for tests and for showing numbers). */
export const toRows = (g) => Array.from({ length: g.rows }, (_, r) => Array.from(g.v.subarray(r * g.cols, (r + 1) * g.cols)));
