// tests/pounce.test.js · the maths and the promises behind toy one.
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page tells learners things ("the slope is at most 0.25", "there's more than
// one right answer"). Each of those sentences is a claim, and each claim gets a test.

import { describe, expect, it } from "vitest";
import { activations, neuron, slopes } from "../src/toys/pounce/neuron.js";
import { CLUES, RANGES, THINGS } from "../src/toys/pounce/things.js";
import { STEPS } from "../src/toys/pounce/steps.js";
import rig from "../src/toys/pounce/rig.json";

describe("the neuron", () => {
  it("adds weighted clues and the mood", () => {
    const r = neuron([0.8, 0.9, 0.05], [2, 1, -4], 0.5, "sigmoid");
    expect(r.parts).toEqual([1.6, 0.9, -0.2]);
    expect(r.total).toBeCloseTo(2.8, 12);
  });
  it("pounces exactly when the total is above zero, whatever the activation", () => {
    for (const act of Object.keys(activations)) {
      expect(neuron([1], [1], -1, act).pounce).toBe(false); // total 0
      expect(neuron([1], [1], -0.99, act).pounce).toBe(true);
    }
  });
  it("fails loudly on an unknown activation or a missing trust", () => {
    expect(() => neuron([1], [1], 0, "softplus")).toThrow(/softplus/);
    expect(() => neuron([1, 1], [1], 0)).toThrow(/trust/);
  });
});

describe("the activations", () => {
  const s = activations.sigmoid;
  it("sigmoid is 0.5 at zero and symmetric", () => {
    expect(s(0)).toBe(0.5);
    for (const z of [0.3, 1, 2.5, 7]) expect(s(z) + s(-z)).toBeCloseTo(1, 12);
  });
  it("sigmoid's slope peaks at 0.25 and fades on the flat ends (the saturation step's claim)", () => {
    expect(slopes.sigmoid(0)).toBe(0.25);
    for (let z = -8; z <= 8; z += 0.25) expect(slopes.sigmoid(z)).toBeLessThanOrEqual(0.25);
    expect(slopes.sigmoid(4)).toBeLessThan(0.02);
    expect(slopes.sigmoid(5)).toBeCloseTo(0.00665, 4);
  });
  it("slopes match a numerical derivative", () => {
    for (const act of ["sigmoid", "tanh", "relu"]) {
      for (const z of [-3, -0.7, 0.4, 2.2]) {
        const h = 1e-6;
        const num = (activations[act](z + h) - activations[act](z - h)) / (2 * h);
        expect(slopes[act](z)).toBeCloseTo(num, 5);
      }
    }
  });
  it("tanh is a stretched sigmoid: tanh(z) = 2σ(2z) − 1", () => {
    for (const z of [-2, -0.5, 0, 1.3]) expect(activations.tanh(z)).toBeCloseTo(2 * s(2 * z) - 1, 12);
  });
  it("step and ReLU do what the page says", () => {
    expect([activations.step(-0.1), activations.step(0), activations.step(0.1)]).toEqual([0, 0, 1]);
    expect([activations.relu(-3), activations.relu(2.5)]).toEqual([0, 2.5]);
  });
});

describe("the world and the challenge", () => {
  const solves = (trust, mood) => THINGS.every((t) => neuron(t.clues, trust, mood).pounce === t.pounce);
  it("every thing has one value per clue, inside the slider range", () => {
    for (const t of THINGS) {
      expect(t.clues).toHaveLength(CLUES.length);
      for (const v of t.clues) expect(v).toBeGreaterThanOrEqual(RANGES.clue.min), expect(v).toBeLessThanOrEqual(RANGES.clue.max);
    }
  });
  it("the challenge can be solved with the sliders as they are", () => {
    expect(solves([3, 1, -6], -1)).toBe(true);
  });
  it("has more than one right answer (the try-this card says so)", () => {
    expect(solves([2, 0, -4], -0.5)).toBe(true);
    expect(solves([1, 1, -3], -0.5)).toBe(true);
  });
  it("starts unsolved when the tour hands it over", () => {
    const set = STEPS.find((s) => s.id === "challenge").set;
    expect(solves(set.trust, set.mood)).toBe(false);
  });
  it("the saturation step really starts on the flat end of the S", () => {
    const set = STEPS.find((s) => s.id === "saturate").set;
    const r = neuron(set.clues, set.trust, set.mood);
    expect(r.total).toBeGreaterThan(4);
    expect(r.slope).toBeLessThan(0.02);
  });
  it("every tour step sets only known activations and slider values in range", () => {
    for (const st of STEPS) {
      const set = st.set || {};
      if (set.activation) expect(Object.keys(activations)).toContain(set.activation);
      for (const w of set.trust || []) expect(Math.abs(w)).toBeLessThanOrEqual(RANGES.trust.max);
      if (set.mood !== undefined) expect(Math.abs(set.mood)).toBeLessThanOrEqual(RANGES.mood.max);
    }
  });
});

describe("Siggy's rig", () => {
  it("has three whisker rows a side, a chest, two feet of beans and a tail", () => {
    expect(rig.whiskers.left).toHaveLength(3);
    expect(rig.whiskers.right).toHaveLength(3);
    expect(rig.chest).toHaveLength(3);
    expect(rig.beans).toHaveLength(2);
    expect(rig.tailPts.length).toBeGreaterThan(8);
  });
});
