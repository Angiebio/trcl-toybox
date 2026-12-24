// tests/curves.test.js · the curves widget's arithmetic (widgets/curves/sample.js).
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: classify and pin, for Toys 4.4 and 5.5)
// Philosophical: toys will print what this file computes ("flat beyond about 4.6"), so the
// sampler gets the same scrutiny as the toys' own maths.

import { describe, expect, it } from "vitest";
import { classify, clean, extent, flatSpots, grid, isFlatSlope, pin, segments, snap, steepest } from "../src/widgets/curves/sample.js";

const R = { min: -6, max: 6, step: 0.05 };
const sig = (z) => 1 / (1 + Math.exp(-z));
const sigSlope = (z) => sig(z) * (1 - sig(z));
const relu = (z) => Math.max(0, z);
const reluSlope = (z) => (z === 0 ? null : z > 0 ? 1 : 0);

describe("snapping and the grid", () => {
  it("snaps onto the grid and clamps to the ends", () => {
    expect(snap(1.024, R)).toBe(1);
    expect(snap(1.026, R)).toBe(1.05);
    expect(snap(-9, R)).toBe(-6);
    expect(snap(9, R)).toBe(6);
    expect(snap(0.1 + 0.2, { min: 0, max: 1, step: 0.1 })).toBe(0.3);
  });
  it("lays out every grid point exactly, with no drift", () => {
    const g = grid(R);
    expect(g).toHaveLength(241);
    expect(g[0]).toBe(-6);
    expect(g[120]).toBe(0);
    expect(g[240]).toBe(6);
    expect(g.includes(4.6)).toBe(true);
  });
  it("cleans floating-point dust so ties stay ties", () => {
    expect(clean(0.1 + 0.2)).toBe(0.3);
    expect(clean(0.8 - 0.9 + 0.1)).toBe(0);
  });
});

describe("sampling", () => {
  it("cuts a curve at a jump and samples each side from its own side", () => {
    const step = (z) => (z > 0 ? 1 : 0);
    const segs = segments(step, { min: -2, max: 2, n: 40, breaks: [0] });
    expect(segs).toHaveLength(2);
    expect(segs[0].every(([, y]) => y === 0)).toBe(true);
    expect(segs[1].every(([, y]) => y === 1)).toBe(true);
    expect(segs[0].at(-1)[0]).toBeLessThan(0);
    expect(segs[1][0][0]).toBeGreaterThan(0);
  });
  it("ignores breaks outside the range", () => {
    expect(segments(sig, { min: -2, max: 2, breaks: [5] })).toHaveLength(1);
  });
});

describe("flat spots", () => {
  it("finds the sigmoid's two far ends, edges bisected to where the slope crosses 0.01", () => {
    const s = flatSpots(sigSlope, { ...R, eps: 0.01 });
    expect(s).toHaveLength(2);
    expect(s[0].from).toBe(-6);
    expect(s[1].to).toBe(6);
    // σ' = 0.01 exactly where σ = (1 + √0.96) / 2, i.e. z = ln(σ / (1 − σ)) ≈ 4.5849
    const exact = Math.log((1 + Math.sqrt(0.96)) / (1 - Math.sqrt(0.96)));
    expect(s[1].from).toBeCloseTo(exact, 5);
    expect(s[0].to).toBeCloseTo(-exact, 5);
    expect(s.every((r) => !r.exact)).toBe(true);
  });
  it("finds ReLU's flat side exactly, ending at the corner", () => {
    expect(flatSpots(reluSlope, { ...R, eps: 0.01 })).toEqual([{ from: -6, to: 0, exact: true }]);
  });
  it("finds nothing when the slope never gets small", () => {
    expect(flatSpots(() => 0.1, { ...R, eps: 0.01 })).toEqual([]);
  });
  it("treats a missing slope (null) as not flat", () => {
    expect(isFlatSlope(null, 0.01)).toBe(false);
    expect(isFlatSlope(0, 0.01)).toBe(true);
    expect(isFlatSlope(-0.009, 0.01)).toBe(true);
    expect(isFlatSlope(0.01, 0.01)).toBe(false);
  });
});

describe("v0.2: a crowd riding a curve (classify) and dots kept in view (pin)", () => {
  const leakySlope = (z) => (z === 0 ? null : z > 0 ? 1 : 0.1);
  it("calls ReLU's left side exactly flat, its right side sloped, and its corner a corner", () => {
    expect(classify(reluSlope, -0.5)).toEqual({ kind: "flat", slope: 0, exact: true });
    expect(classify(reluSlope, 0.5)).toEqual({ kind: "slope", slope: 1, exact: false });
    expect(classify(reluSlope, 0)).toEqual({ kind: "corner", slope: null, exact: false });
  });
  it("calls a leaky ReLU's left side sloped (0.1 is not under 0.01), so no example of it is ever flat", () => {
    for (const z of [-5, -1, -0.05]) expect(classify(leakySlope, z).kind).toBe("slope");
  });
  it("calls the sigmoid's far ends flat but not exactly flat", () => {
    expect(classify(sigSlope, 6)).toMatchObject({ kind: "flat", exact: false });
    expect(classify(sigSlope, 0).kind).toBe("slope");
  });
  it("pins a value past an edge to the edge and says so", () => {
    expect(pin(3, -1, 2)).toEqual({ v: 2, off: true });
    expect(pin(-4, -1, 2)).toEqual({ v: -1, off: true });
    expect(pin(0.5, -1, 2)).toEqual({ v: 0.5, off: false });
    expect(pin(2, -1, 2)).toEqual({ v: 2, off: false });
  });
});

describe("steepest and extent", () => {
  it("finds the sigmoid's steepest point, 0.25 at 0", () => {
    expect(steepest(sigSlope, R)).toEqual({ slope: 0.25, at: 0 });
  });
  it("reports the first grid point when a slope is steepest all along a stretch", () => {
    expect(steepest(reluSlope, R)).toEqual({ slope: 1, at: 0.05 });
  });
  it("measures the values a curve takes on the grid", () => {
    const e = extent(relu, R);
    expect(e).toEqual({ lo: 0, hi: 6 });
  });
});
