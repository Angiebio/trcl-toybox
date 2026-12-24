// tests/forgetting.test.js · the promises behind Toy 8.3, "The Forgetting Problem".
// v0.1 · 24DEC2026 · Flame Johnson
// Philosophical: "under 1 it must fade", "it explodes only on a knife edge", "she remembers but step 1 is out of
// reach": each is a claim about every setting a learner can reach, so each is checked across the sliders.

import { describe, expect, it } from "vitest";
import { RANGES, START, MISSIONS, SURE, work, meets, lacks } from "../src/toys/forgetting/world.js";
import { STEPS, SAID } from "../src/toys/forgetting/steps.js";
import { forgettingGuide, GOAL } from "../src/toys/forgetting/guide.js";
import { sizeWords } from "../src/widgets/graph/words.js";
import { slope } from "../src/widgets/tape/rnn.js";

const grid = (r) => Array.from({ length: Math.round((r.max - r.min) / r.step) + 1 }, (_, i) => Math.round((r.min + i * r.step) * 100) / 100);
const onGrid = (v, r) => grid(r).some((g) => Math.abs(g - v) < 1e-9);
const at = (s) => work({ ...START, ...s });

describe("the tape's claims", () => {
  it("how much step 1 matters is the product of w × slope over steps 2 to T (and matches a finite difference)", () => {
    const r = at({ length: 12, w: 1.2, first: 0.4 });
    expect(r.first).toBeCloseTo(r.factors.slice(1).reduce((p, f) => p * f, 1), 14);
    const h1 = r.steps[0].h, eps = 1e-6;
    const end = (v) => { let h = v; for (let t = 1; t < 12; t++) h = Math.tanh(1.2 * h); return h; };
    expect(r.first).toBeCloseTo((end(h1 + eps) - end(h1 - eps)) / (2 * eps), 7);
  });
  it("with w under 1, every factor is at most w, for every first sound and length", () => {
    for (const w of grid(RANGES.w).filter((v) => v < 1)) for (const first of grid(RANGES.first)) {
      const r = at({ w, first, length: 30 });
      for (const f of r.factors) expect(Math.abs(f)).toBeLessThanOrEqual(w + 1e-15);
    }
  });
  it("step 1: 10 steps keep 0.0999, 30 keep 0.0105; her memory fades from 0.76 to 0.19", () => {
    expect([SAID.h1, SAID.h10, SAID.ten, SAID.thirty]).toEqual(["0.76", "0.19", "0.0999", "0.0105"]);
  });
  it("step 2: step 2 multiplies by 0.9 × 0.646 = 0.581", () => {
    expect([SAID.slope2, SAID.factor2]).toEqual(["0.646", "0.581"]);
    expect(Number(SAID.slope2) * 0.9).toBeCloseTo(0.5813, 3);
  });
  it("step 3: ten steps keep at most 0.9^9 = 0.387, reached only with a first sound of 0", () => {
    expect(SAID.most10).toBe("0.387");
    let best = 0, bestAt = null;
    for (const first of grid(RANGES.first)) { const v = Math.abs(at({ first }).first); if (v > best) { best = v; bestAt = first; } }
    expect(best).toBeCloseTo(0.9 ** 9, 12);
    expect(bestAt).toBe(0);
  });
  it("step 4: w = 1.5 holds her memory at 0.86 while step 1 falls to 1 in 31 million (slope 0.263, factor 0.394)", () => {
    expect([SAID.holdH, SAID.hold20, SAID.holdSlope, SAID.holdFactor]).toEqual(["0.86", "1 in 31 million", "0.263", "0.394"]);
    const r = at({ w: 1.5, length: 40 });
    expect(Math.abs(r.last)).toBeGreaterThan(SURE);
  });
  it("step 5: on the knife edge every total is 0, each factor is exactly 1.5, and 12 steps give 86.5; 0.05 fizzles by 30", () => {
    const k = at({ w: 1.5, first: 0, length: 12 });
    for (const s of k.steps) expect(s.z).toBe(0);
    for (const f of k.factors) expect(f).toBe(1.5);
    expect(SAID.knife12).toBe("86.5");
    expect(Math.abs(at({ w: 1.5, first: 0.05, length: 30 }).first)).toBeLessThan(1e-6);
  });
  it("the science: w = 1.3 on the knife edge passes 1,000 by 28 steps, but a first sound of 0.05 falls under 1 by 60", () => {
    expect(at({ w: 1.3, first: 0, length: 28 }).first).toBeGreaterThan(1000);
    expect(at({ w: 1.3, first: 0, length: 27 }).first).toBeLessThan(1000);
    expect(at({ w: 1.3, first: 0.05, length: 60 }).first).toBeLessThan(1);
  });
  it("the tape's slope helper agrees with 1 − tanh²", () => {
    for (const z of [-2, -0.3, 0, 0.7, 3]) expect(slope(z)).toBeCloseTo(1 - Math.tanh(z) ** 2, 14);
  });
});

describe("the missions", () => {
  const reach = {
    washed: { length: 20, w: 0.4, first: 1 },
    steady: { length: 30, w: 1, first: 0 },
    boom: { length: 28, w: 1.3, first: 0 },
    latch: { length: 30, w: 1.5, first: 1 },
  };
  it("each can be met with slider values a learner can set", () => {
    for (const m of MISSIONS) {
      const st = reach[m.key];
      expect(meets(st)[m.key], m.key).toBe(true);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(st[k], r), `${m.key}.${k}`).toBe(true);
    }
  });
  it("lacks() is empty exactly when a mission's check passes, over a grid of settings (the verdict line can't drift)", () => {
    for (const length of [2, 10, 19, 20, 29, 30, 45, 60]) for (const w of [0, 0.4, 0.5, 0.9, 0.95, 1, 1.05, 1.3, 1.5, 2, 3]) for (const first of [-1, -0.5, 0, 0.1, 0.5, 1]) {
      const s = { length, w, first }, m = meets(s);
      for (const mm of MISSIONS) expect(lacks(mm.key, s).length === 0, `${mm.key} ${JSON.stringify(s)}`).toBe(m[mm.key]);
    }
    expect(lacks("washed", { length: 10, w: 0.9, first: 1 }).map((x) => x.k)).toEqual(["steps", "signal"]);
    expect(MISSIONS.map((m) => m.chip)).toEqual(["washed out", "steady 30", "blow up", "out of reach"]);
  });
  it("the hints' 'one way' isn't the only way: a small first sound with w = 1 is steady too", () => {
    expect(meets({ length: 30, w: 1, first: 0.1 }).steady).toBe(true);
  });
  it("'remembered, but out of reach' needs her to remember the first sound itself (the sign must match)", () => {
    expect(meets({ length: 30, w: 1.5, first: -1 }).latch).toBe(true);
    expect(meets({ length: 30, w: 1.5, first: 0 }).latch).toBe(false);
  });
  it("no tour step's preset meets any mission, and every preset is on the sliders", () => {
    for (const step of STEPS) {
      const m = meets(step.set);
      for (const k of Object.keys(m)) expect(m[k], `${step.id}: ${k}`).toBe(false);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(step.set[k], r), `${step.id}.${k}`).toBe(true);
      expect(step.set.look).toBeLessThan(step.set.length);
    }
  });
});

describe("the guide", () => {
  it("says the page's goal, names its missions, and quotes the tape's numbers", () => {
    const g = forgettingGuide("// code");
    expect(GOAL).toMatch(/^stretch a long quiet after one squeak/);
    expect(g.goal.toLowerCase().startsWith(GOAL.slice(0, 60).toLowerCase())).toBe(true);
    for (const m of MISSIONS) expect(g.world).toContain(m.title);
    expect(g.world).toContain(sizeWords(at({ length: 30 }).first));
  });
});
