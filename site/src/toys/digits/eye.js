// eye.js: how your drawing becomes the 64 numbers the reader sees.
// This is the real code the toy runs, shown as it is.

import { standardize } from "../../widgets/pixels/strokes.js";
import { blockSum } from "../../widgets/pixels/resample.js";

// The pad's pen and eraser, measured in squares of the
// 32-by-32 grid: a fat pen, because the scanned digits the
// reader learned from have fat strokes.
export const PEN = { radius: 2.5, soft: 1 };
export const ERASER = { radius: 3, soft: 1 };

// pad: what's on the drawing pad (its grid, strokes, base).
// fit: size and center the drawing first?
export function see(pad, fit = true) {
  // A digit from the forms was already sized by NIST's
  // programs, so it goes straight through. So does your
  // drawing, as it sits, when "size and center" is off.
  let sized = pad.grid;
  if (fit && !pad.base) {
    // Redraw your strokes at one standard height with this
    // same pen, stretch them to fill a 20-by-32 box in the
    // middle, and thin or thicken the lines to match the forms.
    sized = standardize(pad.strokes, pad.grid, {
      padPen: PEN,
      padEraser: ERASER,
      pen: PEN,
    }).grid;
  }

  // Squint: add up the ink in each 4-by-4 block of squares.
  // 32 by 32 becomes 8 by 8, each a whole number, 0 to 16.
  const blocks = blockSum(sized, 4);
  const counts = Array.from(blocks.v, (v) => Math.round(v));
  return { sized, counts };
}
