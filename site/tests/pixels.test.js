// tests/pixels.test.js · the pixel widget's promises: the brush, the squint, the sizing.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: pure functions only (grid.js, resample.js, strokes.js). The DOM pieces (pad, bars,
// paint) are exercised end to end by tests/e2e/play_digits.py.
// Philosophical: later toys (convolution, pooling, Hopfield, denoising, adversarial pixels) will
// stand on these functions, so each one's contract is written down here as a test.

import { describe, expect, it } from "vitest";
import { createGrid, getCell, setCell, stroke, dab, polyline, fromBits, toRows, inkTotal, isBlank, cloneGrid, copyInto, clearGrid } from "../src/widgets/pixels/grid.js";
import { bbox, sample, fitInto, blockSum, blockMean, blockMax, shift, centerOfMass, erode, dilate, inkFraction, normalizeInk } from "../src/widgets/pixels/resample.js";
import { render, standardize } from "../src/widgets/pixels/strokes.js";
import fx from "./fixtures/digit-strokes.json";

const PEN = { radius: 2.5, soft: 1 }, ERASER = { radius: 3, soft: 1 };
const drawn = (strokes) => render(strokes, createGrid(32, 32), { pen: PEN, eraser: ERASER });
const moved = (strokes, k, dx, dy) => strokes.map((s) => ({ ...s, pts: s.pts.map(([x, y]) => [16 + (x - 16) * k + dx, 16 + (y - 16) * k + dy]) }));

describe("grid.js", () => {
  it("makes blank grids of whole-number sizes, and refuses anything else", () => {
    const g = createGrid(4, 3);
    expect(g.v).toHaveLength(12);
    expect(isBlank(g)).toBe(true);
    expect(() => createGrid(2.5, 3)).toThrow(/whole-number/);
    expect(() => createGrid(0, 3)).toThrow();
  });
  it("keeps every cell between 0 and 1, and ignores cells off the edge", () => {
    const g = createGrid(3, 3);
    setCell(g, 1, 1, 7); setCell(g, 0, 0, -2); setCell(g, 9, 9, 1);
    expect(getCell(g, 1, 1)).toBe(1);
    expect(getCell(g, 0, 0)).toBe(0);
    expect(getCell(g, 9, 9)).toBe(0);
  });
  it("a hard brush inks exactly the cells whose centres are within its radius", () => {
    const g = dab(createGrid(9, 9), 4.5, 4.5, { radius: 2, soft: 0 });
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      expect(getCell(g, c, r)).toBe(Math.hypot(c - 4, r - 4) <= 2 ? 1 : 0);
    }
  });
  it("a soft brush fades at its edge (grey cells), and is full ink in the middle", () => {
    const g = dab(createGrid(11, 11), 5.5, 5.5, { radius: 2.5, soft: 1 });
    expect(getCell(g, 5, 5)).toBe(1);
    const greys = Array.from(g.v).filter((v) => v > 0 && v < 1);
    expect(greys.length).toBeGreaterThan(8);
  });
  it("a fast stroke leaves no gaps: every cell on its line is inked", () => {
    const g = stroke(createGrid(32, 32), 2, 3, 29, 28, { radius: 1, soft: 1 });
    for (let t = 0; t <= 1; t += 0.01) {
      const x = 2 + 27 * t, y = 3 + 25 * t;
      expect(getCell(g, Math.floor(x), Math.floor(y))).toBeGreaterThan(0.5);
    }
  });
  it("going over a line doesn't darken it past 1, and the eraser rubs out", () => {
    const g = createGrid(10, 10);
    for (let i = 0; i < 5; i++) stroke(g, 1, 5, 8, 5, PEN);
    expect(Math.max(...g.v)).toBe(1);
    stroke(g, 1, 5, 8, 5, { radius: 3, soft: 0, erase: true });
    expect(isBlank(g)).toBe(true);
  });
  it("reads 0/1 bitmaps packed as hex rows (the UCI bitmaps' format)", () => {
    const g = fromBits(["80000001", "0000ffff"], 32);
    expect(toRows(g)[0][0]).toBe(1);
    expect(toRows(g)[0][31]).toBe(1);
    expect(toRows(g)[0].slice(1, 31).every((v) => v === 0)).toBe(true);
    expect(inkTotal(g)).toBe(18);
    expect(() => fromBits(["zz"], 32)).toThrow();
  });
  it("copies, clones and clears without sharing storage", () => {
    const a = dab(createGrid(8, 8), 4, 4, PEN), b = cloneGrid(a);
    clearGrid(a);
    expect(inkTotal(b)).toBeGreaterThan(0);
    copyInto(a, b);
    expect(inkTotal(a)).toBe(inkTotal(b));
    expect(() => copyInto(createGrid(2, 2), b)).toThrow(/same size/);
  });
});

describe("resample.js", () => {
  it("finds the ink's bounding box, or null when there's none", () => {
    const g = createGrid(10, 10);
    expect(bbox(g)).toBe(null);
    setCell(g, 2, 3, 1); setCell(g, 7, 5, 1);
    expect(bbox(g)).toEqual({ c0: 2, r0: 3, c1: 7, r1: 5, w: 6, h: 3 });
  });
  it("samples exactly a cell's value at its centre, and blends between centres", () => {
    const g = createGrid(4, 4);
    setCell(g, 1, 1, 1);
    expect(sample(g, 1.5, 1.5)).toBe(1);
    expect(sample(g, 2, 1.5)).toBeCloseTo(0.5, 12);
    expect(sample(g, -3, -3)).toBe(0);
  });
  it("stretches the ink to fill a 20 × 32 box in the middle, shape not kept (NIST's way)", () => {
    const g = createGrid(32, 32);
    for (let r = 2; r < 8; r++) for (let c = 2; c < 8; c++) setCell(g, c, r, 1); // a small square, top left
    const { grid } = fitInto(g, { box: [20, 32] });
    expect(bbox(grid, 0.5)).toMatchObject({ c0: 6, c1: 25, r0: 0, r1: 31 });
  });
  it("keepAspect scales both ways alike (MNIST's way)", () => {
    const g = createGrid(32, 32);
    for (let r = 2; r < 8; r++) for (let c = 2; c < 8; c++) setCell(g, c, r, 1);
    const b = bbox(fitInto(g, { box: [20, 20], keepAspect: true }).grid, 0.5);
    expect(b.w).toBe(20);
    expect(b.h).toBe(20);
  });
  it("maxStretch stops a thin line being smeared sideways into a slab", () => {
    const g = createGrid(32, 32);
    for (let r = 2; r < 30; r++) for (let c = 15; c < 17; c++) setCell(g, c, r, 1); // 2 wide, 28 tall
    const free = bbox(fitInto(g, { box: [20, 32] }).grid, 0.5);
    const capped = bbox(fitInto(g, { box: [20, 32], maxStretch: 2 }).grid, 0.5);
    expect(free.w).toBe(20);
    expect(capped.w).toBeLessThanOrEqual(6); // 2 wide × (32/28) × 2, give or take a blended edge
  });
  it("blockSum turns 32 × 32 ink into 8 × 8 counts from 0 to 16 (the UCI recipe)", () => {
    const full = createGrid(32, 32, 1);
    const s = blockSum(full, 4);
    expect([s.cols, s.rows]).toEqual([8, 8]);
    expect(Array.from(s.v).every((v) => v === 16)).toBe(true);
    const g = createGrid(32, 32);
    setCell(g, 0, 0, 1); setCell(g, 3, 3, 1); setCell(g, 4, 0, 1);
    expect(toRows(blockSum(g, 4))[0].slice(0, 2)).toEqual([2, 1]);
    expect(() => blockSum(createGrid(10, 10), 4)).toThrow(/blocks/);
  });
  it("blockMean averages and blockMax keeps the strongest (the two kinds of pooling)", () => {
    const g = createGrid(4, 4);
    setCell(g, 0, 0, 1); setCell(g, 1, 0, 0.5);
    expect(blockMean(g, 2).v[0]).toBeCloseTo(0.375, 12);
    expect(blockMax(g, 2).v[0]).toBe(1);
  });
  it("shift slides the picture over and loses what falls off", () => {
    const g = createGrid(4, 4);
    setCell(g, 0, 0, 1); setCell(g, 3, 3, 1);
    const s = shift(g, 1, 1);
    expect(getCell(s, 1, 1)).toBe(1);
    expect(inkTotal(s)).toBe(1);
  });
  it("finds where the ink balances", () => {
    const g = createGrid(4, 4);
    setCell(g, 0, 0, 1); setCell(g, 2, 0, 1);
    expect(centerOfMass(g)).toMatchObject({ x: 1.5, y: 0.5 });
    expect(centerOfMass(createGrid(2, 2))).toBe(null);
  });
  it("erode thins and dilate thickens", () => {
    const g = drawn([{ pts: [[4, 16], [28, 16]] }]);
    expect(inkFraction(erode(g))).toBeLessThan(inkFraction(g));
    expect(inkFraction(dilate(g))).toBeGreaterThan(inkFraction(g));
  });
  it("normalizeInk lands a too-heavy or too-light picture inside the range", () => {
    const heavy = createGrid(32, 32);
    for (let r = 4; r < 28; r++) for (let c = 6; c < 26; c++) setCell(heavy, c, r, 1); // 47% ink
    const light = drawn([{ pts: [[16, 4], [16, 28]] }]);
    for (const g of [heavy, light]) {
      const f = inkFraction(normalizeInk(g, { lo: 0.25, hi: 0.39 }));
      expect(f).toBeGreaterThanOrEqual(0.25 - 1e-6);
      expect(f).toBeLessThanOrEqual(0.39 + 1e-6);
    }
  });
});

describe("strokes.js", () => {
  const three = fx.strokes["3"];
  it("render draws strokes in order, pen then eraser", () => {
    const g = drawn([{ pts: [[4, 16], [28, 16]] }, { erase: true, pts: [[16, 10], [16, 22]] }]);
    expect(getCell(g, 5, 15)).toBe(1);
    expect(getCell(g, 16, 15)).toBe(0);
  });
  it("standardize gives a blank pad a blank grid", () => {
    const s = standardize([], createGrid(32, 32));
    expect(s.box).toBe(null);
    expect(isBlank(s.grid)).toBe(true);
  });
  it("standardize lands every drawing in the forms' range of ink", () => {
    for (const strokes of Object.values(fx.strokes)) {
      const f = inkFraction(standardize(strokes, drawn(strokes), { padPen: PEN, padEraser: ERASER }).grid);
      expect(f).toBeGreaterThanOrEqual(0.25 - 1e-6);
      expect(f).toBeLessThanOrEqual(0.39 + 1e-6);
    }
  });
  const std = (ss) => standardize(ss, drawn(ss), { padPen: PEN, padEraser: ERASER }).grid;
  const gap = (a, b) => a.v.reduce((s, v, i) => s + Math.abs(v - b.v[i]), 0) / a.v.length;
  it("a tiny drawing in a corner and a big one in the middle come out nearly the same (the page's promise)", () => {
    // "Nearly the same" measured against how different two different digits are.
    for (const d of ["2", "3", "5", "8"]) {
      const big = std(fx.strokes[d]), tiny = std(moved(fx.strokes[d], 0.45, -7, -7));
      const others = ["0", "1", "4", "6", "7", "9"].map((o) => gap(big, std(fx.strokes[o])));
      expect(gap(big, tiny), d).toBeLessThan(0.4 * Math.min(...others));
    }
  });
  it("an eraser stroke rubs out the same part of the drawing at any size", () => {
    const cross = (k, dx, dy) => std(moved([{ pts: [[6, 16], [26, 16]] }, { pts: [[16, 4], [16, 28]] }, { erase: true, pts: [[16, 20], [16, 28]] }], k, dx, dy));
    const plus = std([{ pts: [[6, 16], [26, 16]] }, { pts: [[16, 4], [16, 28]] }]);
    const a = cross(1, 0, 0), b = cross(0.5, -6, -6);
    expect(gap(a, b)).toBeLessThan(0.5 * gap(a, plus)); // closer to each other than to the unerased cross
    expect(getCell(b, 16, 29)).toBeLessThan(0.2);        // the rubbed-out bottom stays rubbed out
  });
});
