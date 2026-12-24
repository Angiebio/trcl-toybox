// tests/softmax.test.js · the bars widget's maths (softmax.js) and the promises behind toy 1.5.
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "only the gaps matter", "doubling every score does exactly what
// halving the temperature does", "her favorite never changes" and "a 64% chance". Each is a
// claim, and each claim gets a test.

import { describe, expect, it } from "vitest";
import { softmax, favorites } from "../src/widgets/bars/softmax.js";
import { roundShares } from "../src/widgets/bars/display.js";
import { BOX, MOODS, RANGES, START, THINGS, FEATHER, moodsOf, shown } from "../src/toys/softmax/world.js";
import { STEPS } from "../src/toys/softmax/steps.js";
import { grid } from "../src/widgets/curves/sample.js";

const sum = (a) => a.reduce((x, y) => x + y, 0);
const s0 = START.scores.slice(0, THINGS.length);

describe("softmax", () => {
  it("gives positive shares that add up to 1", () => {
    for (const z of [[2, 1, 3, 0], [-8, 8, 0, 0], [5], [0, 0, 0, 0]]) {
      const p = softmax(z);
      expect(sum(p)).toBeCloseTo(1, 12);
      for (const v of p) expect(v).toBeGreaterThan(0);
    }
  });
  it("matches the textbook formula e^z / sum(e^z)", () => {
    const z = [2, 1, 3, 0], e = z.map(Math.exp);
    softmax(z).forEach((v, i) => expect(v).toBeCloseTo(e[i] / sum(e), 14));
  });
  it("only the gaps matter: adding the same amount to every score changes nothing", () => {
    for (const c of [-5, -1, 1, 3.25]) {
      softmax(s0.map((s) => s + c)).forEach((v, i) => expect(v).toBeCloseTo(softmax(s0)[i], 14));
    }
  });
  it("doubling every score does exactly what halving the temperature does", () => {
    for (const T of [0.4, 1, 2.6]) {
      softmax(s0.map((s) => 2 * s), T).forEach((v, i) => expect(v).toBeCloseTo(softmax(s0, T / 2)[i], 14));
    }
  });
  it("temperature never changes the favorite, at any setting of the slider", () => {
    for (const T of RANGES.temp.values) {
      const p = softmax(s0, T);
      expect(p.indexOf(Math.max(...p))).toBe(favorites(s0)[0]);
    }
  });
  it("hot evens the shares toward a quarter each; cold hands the favorite nearly everything", () => {
    const hot = softmax(s0, 1e6), cold = softmax(s0, 0.01);
    for (const v of hot) expect(v).toBeCloseTo(0.25, 5);
    expect(Math.max(...cold)).toBeCloseTo(1, 12);
  });
  it("never gives a share of exactly zero, even at the slider's extremes", () => {
    const p = softmax([-8, 8, 8, 8], RANGES.temp.min);
    expect(p[0]).toBeGreaterThan(0);
  });
  it("doesn't overflow on big scores (it takes the top score away first)", () => {
    const p = softmax([1000, 999]);
    expect(p.every(Number.isFinite)).toBe(true);
    expect(p[0]).toBeCloseTo(1 / (1 + Math.exp(-1)), 12);
  });
  it("with two options it is the sigmoid of the difference over T (GPT's review: T was missing)", () => {
    for (const T of [0.5, 1, 3]) for (const [a, b] of [[2, 1], [-1, 3], [0.5, 0.5], [1, 0]]) {
      expect(softmax([a, b], T)[0]).toBeCloseTo(1 / (1 + Math.exp(-(a - b) / T)), 14);
    }
    expect(softmax([1, 0], 0.5)[0]).toBeCloseTo(0.88, 2); // not the T = 1 answer, 0.73
  });
  it("cooling can't break a tie: tied leaders head to an even split", () => {
    const p = softmax([3, 1, 3, 0], 0.01);
    expect(p[0]).toBeCloseTo(0.5, 12);
    expect(p[2]).toBeCloseTo(0.5, 12);
    expect(softmax([2, 2, 2, 2], 0.2).every((v) => Math.abs(v - 0.25) < 1e-12)).toBe(true);
  });
  it("refuses a temperature of zero or below, loudly", () => {
    expect(() => softmax([1, 2], 0)).toThrow(/temperature/);
    expect(() => softmax([1, 2], -1)).toThrow(/temperature/);
  });
  it("finds every favorite, ties included", () => {
    expect(favorites([2, 1, 3, 0])).toEqual([2]);
    expect(favorites([3, 1, 3, 0])).toEqual([0, 2]);
  });
});

describe("the numbers the page states", () => {
  const laser = THINGS.findIndex((t) => t.key === "laser");
  it("starts with the laser dot at 0.64: Siggy's '64% chance' warning", () => {
    expect(Math.round(softmax(s0)[laser] * 100)).toBe(64);
    expect(STEPS.find((s) => s.id === "chances").say).toContain("64%");
  });
  it("doubled scores give the laser 0.865, the same as halving the temperature", () => {
    expect(softmax(s0.map((s) => 2 * s))[laser]).toBeCloseTo(0.865, 3);
    expect(softmax(s0, 0.5)[laser]).toBeCloseTo(0.865, 3);
  });
  it("the box keeps every ratio between old toys (2.72 for laser over mouse at T = 1)", () => {
    for (const T of [0.3, 1, 4]) {
      const a = softmax(s0, T), b = softmax(START.scores, T);
      expect(b[laser] / b[0]).toBeCloseTo(a[laser] / a[0], 12);
      expect(b[laser]).toBeLessThan(a[laser]); // and it takes share from each
    }
    expect((softmax(s0)[laser] / softmax(s0)[0]).toFixed(2)).toBe("2.72");
    expect(START.scores).toHaveLength(THINGS.length + 1);
    expect(BOX.key).toBe("box");
  });
  it("the temperature slider runs 0.2 to 5 with 1.0 near the middle of the track", () => {
    const v = RANGES.temp.values;
    expect(v[0]).toBe(RANGES.temp.min);
    expect(v.at(-1)).toBe(RANGES.temp.max);
    expect(Math.abs(v.indexOf(1) / (v.length - 1) - 0.5)).toBeLessThan(0.1);
    for (let i = 1; i < v.length; i++) expect(v[i]).toBeGreaterThan(v[i - 1]);
  });
  it("the temperatures the tour mentions sit on the slider", () => {
    const T = RANGES.temp.values;
    for (const t of [0.3, 0.5, 1, 4]) expect(T).toContain(t);
  });
});

describe("the four moods", () => {
  it("no tour preset hands over a mood", () => {
    for (const st of STEPS) {
      expect(st.set?.reset, st.id).toBe(true); // every step starts from START
    }
    expect(moodsOf(s0, START.temperature)).toEqual([]);
  });
  it("each mood can be reached with the sliders (a search over a coarse grid of settings)", () => {
    const seen = new Set();
    const S = grid({ min: RANGES.score.min, max: RANGES.score.max, step: 1 });
    for (const T of [0.2, 1, 5]) for (const a of S) for (const b of S) for (const c of S) for (const d of S) {
      for (const m of moodsOf([a, b, c, d], T)) seen.add(m);
      if (seen.size === MOODS.length) break;
    }
    expect([...seen].sort()).toEqual(MOODS.map((m) => m.key).sort());
  });
  it("decisive two ways: with only the temperature, and with only the scores", () => {
    expect(moodsOf(s0, 0.2)).toContain("decisive");
    expect(moodsOf([2, 1, 6, 0], 1)).toContain("decisive");
  });
  it("the worked examples behave as the copy says", () => {
    expect(moodsOf([3, 1, 3, 0], 1)).toContain("torn");      // mouse up to tie the laser
    expect(moodsOf([2, 5, 3, 0], 1)).toContain("feather");   // feather to 5
    expect(moodsOf([1, 1, 1, 0.75], 1)).toContain("dithery");
    expect(moodsOf([1, 1, 1.25, 0.75], 1)).not.toContain("dithery"); // top share 0.32: close, not quite
    expect(moodsOf([3, 3, 3, 0], 1)).not.toContain("torn");  // three-way ties aren't "torn"
  });
  it("printed shares always add up to exactly 1.00, each within a hundredth of the truth", () => {
    const S = grid({ min: RANGES.score.min, max: RANGES.score.max, step: 2 });
    let checked = 0;
    for (const T of [0.2, 0.7, 1, 2.5, 5]) for (const a of S) for (const b of S) for (const c of S) for (const d of [-3, 0, 4]) {
      const p = softmax([a, b, c, d], T), q = shown(p);
      expect(Math.round(sum(q) * 100)).toBe(100);
      q.forEach((v, i) => expect(Math.abs(v - p[i])).toBeLessThan(0.01 + 1e-12));
      checked++;
    }
    expect(checked).toBeGreaterThan(5000);
    // the example GPT caught: T = 0.3 from the start printed 0.03 + 0.00 + 0.96 + 0.00 = 0.99
    expect(Math.round(sum(shown(softmax(s0, 0.3))) * 100)).toBe(100);
    expect(shown([1 / 3, 1 / 3, 1 / 3]).map((v) => v.toFixed(2))).toEqual(["0.34", "0.33", "0.33"]);
    expect(() => roundShares([0.5, 0.4])).toThrow(/add up to 1/);
  });
  it("moods are judged on the shares as printed", () => {
    expect(shown([0.8996, 0.0504, 0.03, 0.02])[0]).toBe(0.9);
  });
  it("Torn's band stops at 0.50, because two equal leaders can't pass a half", () => {
    const torn = MOODS.find((m) => m.key === "torn");
    expect(torn.want).toContain("0.45 and 0.50");
    for (const T of [0.2, 1, 5]) for (const lo of [-8, -2, 0]) {
      const p = softmax([3, lo, 3, lo], T);
      expect(p[0]).toBeLessThanOrEqual(0.5 + 1e-12);
    }
  });
  it("each mood's little picture really has that mood", () => {
    for (const m of MOODS) {
      const p = m.picture;
      expect(sum(p)).toBeCloseTo(1, 9);
      const top = Math.max(...p), tops = p.filter((v) => v === top).length;
      if (m.key === "decisive") expect(top).toBeGreaterThanOrEqual(0.9);
      if (m.key === "dithery") expect(top).toBeLessThanOrEqual(0.3);
      if (m.key === "feather") { expect(p.indexOf(top)).toBe(FEATHER); expect(tops).toBe(1); expect(top).toBeGreaterThanOrEqual(0.7); }
      if (m.key === "torn") { expect(tops).toBe(2); expect(top).toBeGreaterThanOrEqual(0.45); expect(top).toBeLessThanOrEqual(0.5); }
    }
  });
  it("fails loudly if asked to judge moods on the wrong number of toys", () => {
    expect(() => moodsOf(START.scores, 1)).toThrow(/four toys/);
  });
});
