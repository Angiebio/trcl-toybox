// widgets/pixels/strokes.js · a drawing kept as the strokes that made it, and redrawn neatly.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the pad (pad.js) remembers each stroke as { erase, pts: [[x, y], ...] } in cell
// units, as well as the pixels it left. Keeping the strokes lets us undo, replay, and redraw a
// learner's digit the way a form-reading pipeline would have seen it:
//   render(strokes, grid, { pen, eraser })   draw strokes, in order, onto a grid
//   standardize(strokes, padGrid, opts)       Toy 1.9's sizing step (below)
// standardize does what NIST's normalizer did to the forms behind the UCI digits, in our own
// small version: (1) redraw the strokes at one standard height with one standard pen, so a tiny
// drawing and a big one end up with the same stroke width, as if both had been written in the
// same box with the same pen; (2) stretch the ink's box to fill 20 × 32 and center it in 32 × 32,
// shape not kept, as NISTIR 5469 describes; (3) thin or thicken strokes until the share of ink
// matches the range of the real training bitmaps. NIST also straightened slanted characters by
// shearing; we don't (yet), and the page says so.
//
// Philosophical: a reader trained on tidy forms only knows tidy forms. We can't make the reader
// wiser, but we can hand it a drawing tidied the same way its lessons were, and say exactly how.

import { bbox, fitInto, normalizeInk } from "./resample.js";
import { createGrid, polyline } from "./grid.js";

export function render(strokes, grid, { pen, eraser }) {
  for (const s of strokes) polyline(grid, s.pts, s.erase ? { ...eraser, erase: true } : pen);
  return grid;
}

/**
 * Redraw a pad's strokes the way the training digits were prepared.
 * padGrid: the pad's own pixels (to find where the ink is, after any erasing).
 * opts.padPen: the pad's pen, so we can find the line down the middle of its strokes.
 * opts.padEraser: the pad's eraser. opts.pen: the standard pen for the redraw.
 * opts.cols/rows/box/maxStretch: as fitInto. opts.ink: [lo, hi] share of ink to land in.
 * Returns { grid, box, scale }: the standardized grid, the ink's box on the pad, and how much the
 * drawing was scaled in step 1 (null box and an empty grid for a blank pad).
 */
export function standardize(strokes, padGrid, {
  padPen = { radius: 2.5, soft: 1 }, padEraser = { radius: 3, soft: 1 }, pen = { radius: 3, soft: 1 },
  cols = 32, rows = 32, box = [20, 32], maxStretch = 2, ink = [0.25, 0.39], maxScale = 8,
} = {}) {
  const b = bbox(padGrid);
  if (!b) return { grid: createGrid(cols, rows), box: null, scale: 0 };
  // the line down the middle of the strokes: the ink's box, less the pen's reach on each side
  const reach = padPen.radius + padPen.soft / 2;
  const mid = (a, z) => (z >= a ? [a, z] : [(a + z) / 2, (a + z) / 2]);
  const [x0, x1] = mid(b.c0 + reach, b.c1 + 1 - reach);
  const [y0, y1] = mid(b.r0 + reach, b.r1 + 1 - reach);
  // (1) one standard height for the middle line, so the standard pen fills `rows` exactly
  const penReach = pen.radius + pen.soft / 2;
  const wide = cols * 3; // room for a wide drawing before step 2 squeezes it
  const scale = Math.min(maxScale, (rows - 2 * penReach) / Math.max(y1 - y0, 1e-9), (wide - 2 * penReach) / Math.max(x1 - x0, 1e-9));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const at = ([x, y]) => [wide / 2 + (x - cx) * scale, rows / 2 + (y - cy) * scale];
  const tall = createGrid(wide, rows);
  for (const s of strokes) {
    // the pen is standard; an eraser rubs out the same part of the drawing, so it scales with it
    const brush = s.erase ? { radius: padEraser.radius * scale, soft: padEraser.soft * scale, erase: true } : pen;
    polyline(tall, s.pts.map(at), brush);
  }
  // (2) NIST's box: stretch to fill 20 × 32, centered; (3) stroke width into the training range
  const fitted = fitInto(tall, { cols, rows, box, maxStretch }).grid;
  return { grid: normalizeInk(fitted, { lo: ink[0], hi: ink[1] }), box: b, scale };
}
