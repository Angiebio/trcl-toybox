// widgets/pixels/pictures.js · small pictures made of squares, drawn by hand as text.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: fromArt(rows) turns rows of "." (paper) and "#" (ink) into a grid (grid.js), so a
// picture can be read, and edited, right here in the source. SIGGY is a 16 × 16 line drawing of
// the toy box's guide: two pointed ears, a head, two tall eyes, a nose, and two whiskers on each
// side. Its lines run up and down (the sides of her head), side to side (the top of her
// head, her chin, her whiskers) and on a slant (her ears), which is what the Chapter 9 toys need
// a picture to have: something for an up-and-down filter, a side-to-side filter and neither.
// Every line is one square thick and every square is 0 or 1, so the toys' sums stay whole numbers
// a learner can check in their head.
//
// Philosophical: Siggy can't sit for a photo at 16 by 16, so this is a sketch, the way a lab
// notebook would hold one. It's honest about being made of squares, which is the point.

import { createGrid } from "./grid.js";

/** Rows of "." and "#" (any other character is an error) to a grid of 0s and 1s. */
export function fromArt(rows) {
  const cols = rows[0].length;
  const g = createGrid(cols, rows.length);
  rows.forEach((row, r) => {
    if (row.length !== cols || /[^.#]/.test(row)) throw new Error(`pictures.js: row ${r} isn't ${cols} of "." and "#"`);
    for (let c = 0; c < cols; c++) g.v[r * cols + c] = row[c] === "#" ? 1 : 0;
  });
  return g;
}

// Siggy, 16 by 16. Ears at the top, a head 8 squares wide (columns 4 to 11), tall eyes on rows 5
// and 6, her nose on row 8, then two whiskers on each side (rows 9 and 11) that reach four squares
// past her head, so a 3-wide window can sit on a whisker with nothing else under it. Then her jaw
// and chin.
export const SIGGY_ART = [
  "................",
  "....#......#....",
  "....##....##....",
  "....#.####.#....",
  "....#......#....",
  "....#.#..#.#....",
  "....#.#..#.#....",
  "....#......#....",
  "....#..##..#....",
  "#####......#####",
  "....#......#....",
  "#####......#####",
  ".....#....#.....",
  "......####......",
  "................",
  "................",
];
export const SIGGY = () => fromArt(SIGGY_ART);
