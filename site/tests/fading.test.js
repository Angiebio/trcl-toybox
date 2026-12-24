// tests/fading.test.js · the promises behind Toy 4.2, "The Fading Signal".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: "at most a quarter", "a bigger pull makes it worse", "it explodes, but only on a knife
// edge": each is a claim about every setting a learner can reach, so each is checked across the sliders.

import { describe, expect, it } from "vitest";
import { RANGES, START, MISSIONS, work, meets } from "../src/toys/fading/world.js";
import { STEPS, SAID } from "../src/toys/fading/steps.js";
import { fadingGuide } from "../src/toys/fading/guide.js";
import { sizeWords } from "../src/widgets/graph/words.js";

const grid = (r) => { const out = []; for (let i = 0; r.min + i * r.step <= r.max + 1e-9; i++) out.push(Math.round((r.min + i * r.step) * 100) / 100); return out; };
const onGrid = (v, r) => grid(r).some((g) => Math.abs(g - v) < 1e-9);
const at = (s) => work({ ...START, ...s });

describe("the stack's claims", () => {
  it("with the S and a pull of 1, no mood or clue gets more than a quarter per layer, or a millionth through ten", () => {
    for (const mood of grid(RANGES.mood)) for (const clue of grid(RANGES.clue)) {
      const w = at({ depth: 10, mood, clue });
      for (const l of w.layers) expect(l.factor).toBeLessThanOrEqual(0.25);
      expect(Math.abs(w.bottom)).toBeLessThan(1e-6);
    }
    expect(0.25 ** 10).toBeLessThan(1e-6);
  });
  it("step 1 and the goal card: 3, 10 and 30 S layers pass 0.0120, 1 in 2.87 million, 1 in 26.7 quintillion", () => {
    expect(SAID.three).toBe("0.012");
    expect(sizeWords(at({ depth: 10 }).bottom)).toBe("1 in 2.87 million");
    expect(sizeWords(at({ depth: 30 }).bottom)).toMatch(/^1 in [\d.]+ quintillion$/);
  });
  it("step 2: layer 1 passes down 1 × 0.235 = 0.235", () => {
    expect(SAID.slope1).toBe("0.235");
    expect(at({}).layers[0].factor).toBeCloseTo(0.2350037, 6);
  });
  it("step 3: a quarter, ten times, is 1 in 1.05 million at best (just under a millionth)", () => {
    expect(SAID.quarter10).toBe("1 in 1.05 million");
    expect(SAID.ten).toBe("1 in 2.87 million");
  });
  it("step 4: a pull of 6 is worse than a pull of 1, and layer 2's total sits far out on the flat end", () => {
    const big = at({ pull: 6, depth: 6 }), one = at({ depth: 6 });
    expect(Math.abs(big.bottom)).toBeLessThan(Math.abs(one.bottom));
    expect(big.layers[1].total).toBeGreaterThan(5);
    expect(big.layers[1].road / 6).toBeLessThan(0.005);
    expect(STEPS[3].say).toContain(`${SAID.big6total}, where the slope is just ${SAID.big6slope}`);
  });
  it("step 5: on the knife edge every total is exactly 0, each layer passes 1.5, and eight layers give 25.6", () => {
    const k = at({ pull: 6, mood: -3, depth: 8 });
    for (const l of k.layers) { expect(l.total).toBe(0); expect(l.factor).toBe(1.5); }
    expect(k.bottom).toBe(1.5 ** 8);
    expect(SAID.knife8).toBe("25.6");
  });
  it("step 5's task: move the clue to 0.55 and it grows for a few layers, then fades (under 1/1000 by 20 layers)", () => {
    const off = at({ pull: 6, mood: -3, clue: 0.55, depth: 20 });
    expect(off.layers[0].factor).toBeGreaterThan(1);
    expect(off.layers[19].factor).toBeLessThan(1);
    expect(Math.abs(off.bottom)).toBeLessThan(1e-3);
    expect(STEPS[5].say).toContain(SAID.off20);
  });
  it("step 6: ReLU passes exactly its pull when on; a pull of 1.5 grows to 57.7 at ten layers; 1 keeps it at 1", () => {
    const r = at({ bend: "relu", pull: 1.5, depth: 10 });
    for (const l of r.layers) expect(l.factor).toBe(1.5);
    expect(SAID.relu10).toBe("57.7");
    expect(at({ bend: "relu", pull: 1, depth: 30 }).bottom).toBe(1);
  });
  it("ReLU's corner is a corner even when floating point misses 0 by a hair (the reviewer's 1.5 × 0.2 − 0.3)", () => {
    const w = work({ depth: 1, bend: "relu", pull: 1.5, mood: -0.3, clue: 0.2 });
    expect(1.5 * 0.2 - 0.3).not.toBe(0); // the hair
    expect(w.layers[0].total).toBe(0);
    expect(w.bottom).toBe(0);
  });
  it("step 6 compares the bends at the same settings: the S passes far less than ReLU's 57.7", () => {
    expect(Math.abs(at({ pull: 1.5, depth: 10 }).bottom)).toBeLessThan(1e-4);
    expect(STEPS[5].say).toContain(SAID.s15);
  });
  it("the hints say 'one way': other settings also win (the reviewers' examples)", () => {
    expect(meets({ ...START, depth: 20, pull: 8, mood: -3, clue: 0.2 }).steadyS).toBe(true); // off-center, still steady
  });
  it("an off ReLU passes back exactly nothing", () => {
    const r = at({ bend: "relu", pull: 1, mood: -1, depth: 5 });
    expect(r.layers.some((l) => l.total < 0)).toBe(true);
    expect(r.bottom).toBe(0);
  });
});

describe("the missions", () => {
  const reach = {
    steadyS: { ...START, depth: 20, pull: 4, mood: -2, clue: 0.5 },
    steadyR: { ...START, bend: "relu", depth: 20, pull: 1 },
    off: { ...START, bend: "relu", mood: -1, depth: 3 },
    boom: { ...START, pull: 8, mood: -4, clue: 0.5, depth: 10 },
  };
  it("each can be met with slider values a learner can set", () => {
    for (const m of MISSIONS) {
      const st = reach[m.key];
      expect(meets(st)[m.key], m.key).toBe(true);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(st[k], r), `${m.key}.${k}`).toBe(true);
    }
  });
  it("'steady with an S' needs the knife edge: a pull of 1 or 2 can't do it", () => {
    for (const pull of [1, 2]) for (const mood of grid(RANGES.mood)) for (const clue of grid(RANGES.clue)) expect(meets({ ...START, depth: 20, pull, mood, clue }).steadyS).toBe(false);
  });
  it("'switch one off' doesn't count the corner (a total of exactly 0): it needs a total below 0", () => {
    expect(meets({ ...START, bend: "relu", pull: 1, mood: 0, clue: 0, depth: 3 }).off).toBe(false);
  });
  it("no tour step's preset meets any mission, and every preset is on the sliders", () => {
    for (const step of STEPS) {
      const m = meets(step.set);
      for (const k of Object.keys(m)) expect(m[k], `${step.id}: ${k}`).toBe(false);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(step.set[k], r), `${step.id}.${k}`).toBe(true);
      expect(step.set.layer).toBeGreaterThanOrEqual(1);
      expect(step.set.layer).toBeLessThanOrEqual(step.set.depth);
    }
  });
});

describe("the guide", () => {
  it("says the page's goal, names its missions, and quotes the stack's numbers", () => {
    const g = fadingGuide("// code");
    expect(g.goal).toMatch(/^Send a learning signal down a tall stack of layers/);
    for (const m of MISSIONS) expect(g.world).toContain(m.title);
    expect(g.world).toContain(sizeWords(at({ depth: 10 }).bottom));
    expect(g.toy.slug).toBe("fading");
  });
});
