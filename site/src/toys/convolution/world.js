// world.js · Toy 9.1's little world: Siggy's portrait, the filter drawer, three test squares,
// and the challenge.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: everything the bench, the page and the tests share. The challenge asks for two
// filters: one that lights up on up-and-down lines and says exactly 0 on flat ink and on
// side-to-side lines, and one the other way round. The three test squares make that exact: each
// is a 6 × 6 patch (all ink; one line down column 2; one line along row 2) and a filter "lights
// up" on a patch when the strongest number in its 4 × 4 map isn't 0. Filter numbers are whole
// numbers and the squares are 0 or 1, so "exactly 0" really is exact. None of the drawer's
// filters passes either test (tests/convolution.test.js checks), and credit needs a filter the
// learner changed with their own hands since the last preset.
//
// Philosophical: "it finds edges" is a vague promise; a test square is a specific one. Siggy
// would rather be surprised by a number than reassured by a picture.

import { fromArt, SIGGY, SIGGY_ART } from "../../widgets/pixels/pictures.js";
import { toRows } from "../../widgets/pixels/grid.js";
import { slide } from "./filter.js";

export { SIGGY, SIGGY_ART };
export const SIZE = 16;                 // the picture is 16 × 16
export const K = 3;                     // the filter is 3 × 3
export const RANGE = { min: -4, max: 4 };

// The filter drawer. None of these finds up-and-down or side-to-side lines alone; the learner
// does that. "All edges" is the 4-neighbour Laplacian, scaled to whole numbers.
export const FILTERS = {
  copy: { name: "Copy", rows: [[0, 0, 0], [0, 1, 0], [0, 0, 0]] },
  blur: { name: "Blur", rows: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },
  edges: { name: "All edges", rows: [[0, -1, 0], [-1, 4, -1], [0, -1, 0]] },
  zero: { name: "All zeros", rows: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] },
};
export const copyRows = (rows) => rows.map((r) => r.slice());

// The three test squares: flat ink, an up-and-down line, a side-to-side line.
export const PROBES = [
  { key: "flat", name: "Flat ink", art: ["######", "######", "######", "######", "######", "######"] },
  { key: "updown", name: "Up-and-down line", art: ["..#...", "..#...", "..#...", "..#...", "..#...", "..#..."] },
  { key: "side", name: "Side-to-side line", art: ["......", "......", "######", "......", "......", "......"] },
].map((p) => ({ ...p, rows: toRows(fromArt(p.art)) }));

/** The number with the biggest size in a map (keeping its sign), or 0 if every number is 0. */
export function strongest(map) {
  let best = 0;
  for (const row of map) for (const x of row) if (Math.abs(x) > Math.abs(best)) best = x;
  return best;
}

/** What a filter says on each test square: { flat, updown, side }, each the strongest number. */
export function testSquares(filter) {
  const out = {};
  for (const p of PROBES) out[p.key] = strongest(slide(p.rows, filter));
  return out;
}

/** Which finders this filter is: { updown, side }. */
export function finds(filter) {
  const t = testSquares(filter);
  return {
    updown: t.updown !== 0 && t.flat === 0 && t.side === 0,
    side: t.side !== 0 && t.flat === 0 && t.updown === 0,
  };
}

// The pattern behind it, for the science section (and a test that it's exactly right).
export const rowSums = (f) => f.map((row) => row.reduce((a, b) => a + b, 0));
export const colSums = (f) => f[0].map((_, j) => f.reduce((a, row) => a + row[j], 0));

export const CHALLENGE = [
  { key: "updown", name: "An up-and-down finder", needs: "lights up on the up-and-down line, and says exactly 0 on flat ink and on the side-to-side line" },
  { key: "side", name: "A side-to-side finder, for whiskers", needs: "lights up on the side-to-side line, and says exactly 0 on flat ink and on the up-and-down line" },
];

export const newProgress = () => ({ updown: null, side: null }); // each: the filter that found it

/**
 * After the learner changes a number: record any finder this filter is, if it's theirs.
 * Returns the keys found for the first time (an empty list if nothing new, or not theirs).
 */
export function judge(progress, filter, mine) {
  if (!mine) return [];
  const f = finds(filter);
  const fresh = [];
  for (const c of CHALLENGE) {
    if (f[c.key] && !progress[c.key]) { progress[c.key] = copyRows(filter); fresh.push(c.key); }
  }
  return fresh;
}
export const foundCount = (progress) => CHALLENGE.filter((c) => progress[c.key]).length;

// Spots on the map (row, column) where the window sits on one kind of line and nothing else.
// Siggy's card names them when a finder is found, and tests/convolution.test.js checks, for every
// finder made of −1, 0 and 1, that an up-and-down finder says 0 at every whisker spot and lights
// at least one side-of-head spot, and a side-to-side finder the other way round.
export const SPOTS = {
  // out along her whiskers, left and right of her head: rows 7 to 13, columns 0 to 3 and 12 to 15
  whisker: [7, 8, 9, 10, 11].flatMap((r) => [0, 1, 12, 13].map((c) => [r, c])),
  // on the sides of her head, between her ears and her whiskers: rows 3 to 8
  head: [3, 4, 5, 6].flatMap((r) => [2, 3, 10, 11].map((c) => [r, c])),
};

// For the goal card: which of Siggy's inked squares belong to up-and-down lines and which to
// side-to-side ones (a run of 3 or more ink squares that way). Some sit on both, where a whisker
// crosses the side of her head; slants and dots are neither.
export function lineKinds(art = SIGGY_ART) {
  const at = (r, c) => art[r]?.[c] === "#";
  const run = (r, c, dr, dc) => { let n = 1; for (const s of [1, -1]) { let k = 1; while (at(r + s * k * dr, c + s * k * dc)) { n++; k++; } } return n; };
  return art.map((row, r) => [...row].map((ch, c) => {
    if (ch !== "#") return "";
    const v = run(r, c, 1, 0) >= 3, h = run(r, c, 0, 1) >= 3;
    return v && h ? "both" : v ? "updown" : h ? "side" : "other";
  }));
}
