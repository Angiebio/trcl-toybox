// tests/widget-conv.test.js · the pixel widget's Chapter 9 pieces: conv.js and pictures.js.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
// Practical: the size rule against brute-force counting of spots; the feature map against a
// hand calculation and against `spot`; padding, visits, pooling (and that it matches the
// v0.1 blockMax/blockMean where both apply); the worked examples in the fact packet
// (research/toy-9.1-9.2-9.3-facts.md, F-C2 and F-C3); Siggy's portrait.
// Philosophical: three toys and two more to come will stand on these few functions, so their
// contracts are written down here first, as tests, before any page says anything about them.

import { describe, expect, it } from "vitest";
import { createGrid, setCell, getCell, toRows } from "../src/widgets/pixels/grid.js";
import { blockMax, blockMean, shift } from "../src/widgets/pixels/resample.js";
import { outSize, padGrid, kernelOf, correlate, spot, windowOf, visits, pool, relu, scaleBy, sameGrid, reach } from "../src/widgets/pixels/conv.js";
import { fromArt, SIGGY, SIGGY_ART } from "../src/widgets/pixels/pictures.js";

// Count the spots by walking a window across, the slow honest way.
const countSpots = (n, k, p, s) => { let c = 0; for (let x = 0; x + k <= n + 2 * p; x += s) c++; return c; };

describe("outSize: floor((n + 2p − k) / s) + 1", () => {
  it("matches walking the window across, for every small case", () => {
    for (let n = 1; n <= 20; n++) for (let k = 1; k <= 7; k++) for (let p = 0; p <= 3; p++) for (let s = 1; s <= 4; s++) {
      if (k > n + 2 * p) { expect(() => outSize(n, k, p, s)).toThrow(/fit/); continue; }
      expect(outSize(n, k, p, s), `n${n} k${k} p${p} s${s}`).toBe(countSpots(n, k, p, s));
    }
  });
  it("gives the fact packet's worked examples (Dumoulin & Visin, Relationship 6)", () => {
    const table = [[5, 3, 0, 1, 3], [5, 3, 1, 1, 5], [5, 3, 2, 1, 7], [7, 3, 0, 2, 3], [6, 3, 1, 2, 3], [5, 3, 1, 2, 3], [16, 5, 2, 2, 8]];
    for (const [n, k, p, s, o] of table) expect(outSize(n, k, p, s)).toBe(o);
  });
  it("half padding keeps the size for odd filters at stride 1; full padding grows it by k − 1", () => {
    for (let n = 3; n <= 16; n++) for (const k of [1, 3, 5, 7]) {
      if (k <= n) expect(outSize(n, k, (k - 1) / 2, 1)).toBe(n);
      expect(outSize(n, k, k - 1, 1)).toBe(n + k - 1);
    }
  });
  it("refuses sizes that aren't whole numbers", () => {
    expect(() => outSize(5.5, 3)).toThrow(/whole/);
    expect(() => outSize(5, 3, -1)).toThrow(/whole/);
    expect(() => outSize(5, 3, 0, 0)).toThrow(/whole/);
  });
});

describe("correlate and spot", () => {
  const pic = fromArt(["#..", ".#.", "..#", "#.."]);
  it("multiplies each square by the filter number on top of it and adds up (no flip)", () => {
    const k = kernelOf([[1, 2], [3, 4]]);
    const m = correlate(pic, k);
    expect([m.cols, m.rows]).toEqual([2, 3]);
    // top-left spot: 1·1 + 0·2 + 0·3 + 1·4 = 5; the one right of it: 0·1 + 0·2 + 1·3 + 0·4 = 3
    expect(toRows(m)).toEqual([[5, 3], [2, 5], [3, 2]]);
  });
  it("spot lays out the same sum, square by square", () => {
    const k = kernelOf([[1, 0, -1], [2, 0, -2], [1, 0, -1]]);
    const g = SIGGY();
    const m = correlate(g, k);
    for (let r = 0; r < m.rows; r++) for (let c = 0; c < m.cols; c++) {
      const s = spot(g, k, r, c);
      expect(s.sum).toBe(m.v[r * m.cols + c]);
      expect(s.cells.reduce((a, x) => a + x.product, 0)).toBe(s.sum);
      expect(s.cells).toHaveLength(9);
    }
    expect(() => spot(g, k, 14, 0)).toThrow(/no spot/);
  });
  it("pads with pretend paper (zeros) by default, or any value asked for", () => {
    const one = createGrid(1, 1, 1);
    expect(toRows(padGrid(one, 1))).toEqual([[0, 0, 0], [0, 1, 0], [0, 0, 0]]);
    expect(toRows(padGrid(one, 1, -1))[0]).toEqual([-1, -1, -1]);
    const s = spot(one, kernelOf([[1, 1, 1], [1, 1, 1], [1, 1, 1]]), 0, 0, { pad: 1 });
    expect(s.cells.filter((x) => x.padded)).toHaveLength(8);
    expect(s.sum).toBe(1);
  });
  it("a stride of s keeps every s-th spot of the stride-1 map (Dumoulin & Visin §1.1)", () => {
    const k = kernelOf([[1, -1, 0], [0, 2, 0], [1, 0, -1]]);
    const g = SIGGY();
    for (const p of [0, 1, 2]) for (const s of [2, 3]) {
      const full = correlate(g, k, { pad: p }), step = correlate(g, k, { pad: p, stride: s });
      for (let r = 0; r < step.rows; r++) for (let c = 0; c < step.cols; c++) expect(step.v[r * step.cols + c]).toBe(full.v[r * s * full.cols + c * s]);
    }
  });
  it("windowOf says where a spot's window sits", () => {
    expect(windowOf(2, 3, 3, { stride: 2 })).toMatchObject({ r0: 4, c0: 6, r1: 6, c1: 8 });
  });
  it("reach is the lowest and highest a filter can say for squares between 0 and 1", () => {
    expect(reach(kernelOf([[1, 0, -1], [2, 0, -2], [1, 0, -1]]))).toEqual([-4, 4]);
    expect(reach(kernelOf([[1, 1], [1, 1]]))).toEqual([0, 4]);
  });
});

describe("visits: how often each square is looked at", () => {
  it("5 × 5, a 3-wide filter: corner once and centre nine times; padding evens it out (F-C3)", () => {
    const at = (g, c, r) => g.v[r * g.cols + c];
    expect([at(visits(5, 3, 0), 0, 0), at(visits(5, 3, 0), 2, 2)]).toEqual([1, 9]);
    expect([at(visits(5, 3, 1), 0, 0), at(visits(5, 3, 1), 2, 2)]).toEqual([4, 9]);
    expect(Array.from(visits(5, 3, 2).v).every((x) => x === 9)).toBe(true);
  });
  it("with a big stride some squares are never looked at, and the total is spots × window", () => {
    const v = visits(8, 3, 0, 2);
    expect(Array.from(v.v).some((x) => x === 0)).toBe(true);
    expect(v.v.reduce((a, b) => a + b, 0)).toBe(outSize(8, 3, 0, 2) ** 2 * 9);
  });
});

describe("pool", () => {
  it("matches blockMax and blockMean where windows tile the grid", () => {
    const g = SIGGY();
    setCell(g, 5, 5, 0.4);
    for (const n of [2, 4]) {
      expect(sameGrid(pool(g, { size: n, kind: "max" }), blockMax(g, n))).toBe(true);
      expect(sameGrid(pool(g, { size: n, kind: "average" }), blockMean(g, n), 1e-6)).toBe(true);
    }
  });
  it("overlapping windows (3 wide, 2 apart) follow the same size rule", () => {
    const m = pool(SIGGY(), { size: 3, stride: 2 });
    expect([m.cols, m.rows]).toEqual([outSize(16, 3, 0, 2), outSize(16, 3, 0, 2)]);
  });
  it("a whole-window slide moves the pooled map over by exactly one square", () => {
    const g = createGrid(16, 16);
    setCell(g, 6, 7, 1); setCell(g, 9, 4, 0.5);
    for (const kind of ["max", "average"]) for (const n of [2, 4]) {
      expect(sameGrid(pool(shift(g, n, 0), { size: n, kind }), shift(pool(g, { size: n, kind }), 1, 0))).toBe(true);
    }
  });
  it("refuses a kind it doesn't know", () => expect(() => pool(SIGGY(), { kind: "median" })).toThrow(/median/));
});

describe("relu, scaleBy, sameGrid", () => {
  it("relu sets negatives to 0 and leaves the rest", () => {
    expect(Array.from(relu(kernelOf([[-2, 0, 3]])).v)).toEqual([0, 0, 3]);
    expect(Array.from(scaleBy(kernelOf([[2, -4]]), 0.25).v)).toEqual([0.5, -1]);
    expect(sameGrid(kernelOf([[1]]), kernelOf([[1, 1]]))).toBe(false);
  });
});

describe("pictures.js", () => {
  it("reads '.' and '#' rows, and refuses ragged or odd rows", () => {
    expect(toRows(fromArt(["#.", ".#"]))).toEqual([[1, 0], [0, 1]]);
    expect(() => fromArt(["#.", "#"])).toThrow();
    expect(() => fromArt(["#x"])).toThrow();
  });
  it("Siggy is 16 × 16, all 0s and 1s, symmetric left to right, with lines every way", () => {
    const g = SIGGY();
    expect([g.cols, g.rows]).toEqual([16, 16]);
    expect(Array.from(g.v).every((x) => x === 0 || x === 1)).toBe(true);
    SIGGY_ART.forEach((row) => expect(row).toBe([...row].reverse().join("")));
    // her head's sides run up and down; her whiskers side to side; her ears on a slant
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].every((r) => getCell(g, 4, r) === 1 && getCell(g, 11, r) === 1)).toBe(true);
    expect([0, 1, 2, 3].every((c) => getCell(g, c, 9) === 1 && getCell(g, c, 11) === 1)).toBe(true);
    expect([[5, 2], [6, 3]].every(([c, r]) => getCell(g, c, r) === 1) && getCell(g, 5, 3) === 0).toBe(true);
  });
});
