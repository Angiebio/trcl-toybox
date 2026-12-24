// tests/pixels-memory.test.js · the pixel widget's batch-3 pieces: codes.js and smudge.js.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: pure functions only. marks.js draws on a canvas and is exercised end to end by the
// play scripts for Toys 7.1 and 7.2. The original widget's contract lives in tests/pixels.test.js.
// Philosophical: Toys 7.1, 7.2 and 5.8 all say "this many squares changed" and "a smudge like
// this"; those words rest on the functions checked here.

import { describe, expect, it } from "vitest";
import { createGrid, setCell, inkTotal } from "../src/widgets/pixels/grid.js";
import { fromArt, toArt, fromLevels, toSpins, fromSpins, toBits, fromBits01, squaresOff, differ, nearest } from "../src/widgets/pixels/codes.js";
import { flip, specks, rubOut, strayStrokes, keepWindow } from "../src/widgets/pixels/smudge.js";
import { seeded } from "../src/widgets/fit/rng.js";

describe("codes.js", () => {
  it("reads pixel art and writes it back", () => {
    const art = ["#..", ".#.", "..#"];
    const g = fromArt(art);
    expect([g.cols, g.rows, inkTotal(g)]).toEqual([3, 3, 3]);
    expect(toArt(g)).toEqual(art);
    expect(() => fromArt(["#.", "#"])).toThrow(/same length/);
    expect(() => fromArt(["#x"])).toThrow();
  });
  it("reads grey levels written as digits", () => {
    const g = fromLevels("0124", 2);
    expect(Array.from(g.v)).toEqual([0, 0.25, 0.5, 1]);
    expect(() => fromLevels("012", 2)).toThrow();
  });
  it("turns ink into +1 and paper into -1, or 1 and 0, and back", () => {
    const g = fromArt(["#.", ".#"]);
    expect(toSpins(g)).toEqual([1, -1, -1, 1]);
    expect(toBits(g)).toEqual([1, 0, 0, 1]);
    expect(toArt(fromSpins([1, -1, -1, 1], 2))).toEqual(["#.", ".#"]);
    expect(Array.from(fromBits01([0.2, 1, 0, 1.5], 2).v)).toEqual([0.2, 1, 0, 1].map(Math.fround));
  });
  it("a soft stroke's half-inked edge counts as paper; more than half counts as ink", () => {
    const g = createGrid(3, 1);
    setCell(g, 0, 0, 0.5); setCell(g, 1, 0, 0.51);
    expect(toSpins(g)).toEqual([-1, 1, -1]);
  });
  it("counts differences two ways: squares' worth of ink, and positions", () => {
    expect(squaresOff(fromLevels("04", 2), fromLevels("22", 2))).toBeCloseTo(1, 12);
    expect(differ([1, -1, 1], [1, 1, -1])).toBe(2);
    expect(() => differ([1], [1, 1])).toThrow();
    expect(nearest([[1, 1], [-1, -1], [1, -1]], [1, -1])).toEqual({ index: 2, dist: 0 });
  });
});

describe("smudge.js", () => {
  const blank = () => createGrid(16, 16);
  const art = fromArt(["##########", "#........#", "#........#", "#........#", "#........#", "#........#", "#........#", "#........#", "#........#", "##########"]);
  it("flip turns exactly k squares to their opposite, and the same seed picks the same ones", () => {
    const a = flip(art, 20, seeded(1)), b = flip(art, 20, seeded(1)), c = flip(art, 20, seeded(2));
    expect(differ(toSpins(a), toSpins(art))).toBe(20);
    expect(toArt(a)).toEqual(toArt(b));
    expect(toArt(a)).not.toEqual(toArt(c));
    expect(toArt(art)[1]).toBe("#........#"); // the original is untouched
  });
  it("specks sets about the share asked for to paper or ink, over many seeds", () => {
    let changed = 0;
    for (let s = 1; s <= 200; s++) changed += differ(toBits(specks(blank(), 0.2, seeded(s))), toBits(blank()));
    // a speck lands on paper half the time, so about 10% of squares turn to ink
    expect(changed / (200 * 256)).toBeGreaterThan(0.09);
    expect(changed / (200 * 256)).toBeLessThan(0.11);
  });
  it("rubOut only removes ink and strayStrokes only adds it", () => {
    const full = createGrid(16, 16, 1);
    for (let s = 1; s <= 30; s++) {
      const r = rubOut(full, 2, seeded(s));
      expect(inkTotal(r)).toBeLessThan(256);
      expect(Math.max(...r.v)).toBeLessThanOrEqual(1);
      const p = strayStrokes(blank(), 2, seeded(s));
      expect(inkTotal(p)).toBeGreaterThan(5);
      expect(Math.min(...p.v)).toBeGreaterThanOrEqual(0);
    }
  });
  it("keepWindow keeps one part of a picture and blanks the rest", () => {
    const k = keepWindow(art, (c) => c < 5);
    expect(toArt(k)[0]).toBe("#####.....");
    expect(toArt(k)[1]).toBe("#.........");
  });
});
