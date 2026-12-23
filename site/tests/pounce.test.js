// tests/pounce.test.js · the maths and the promises behind toy one.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: pull, the breezy sock, the bee, exact ties, presets)
// Philosophical: the page tells learners things ("the slope is at most 0.25", "there's more than
// one right answer", "no setting leaves the bee alone"). Each of those sentences is a claim, and
// each claim gets a test.

import { describe, expect, it } from "vitest";
import { activations, neuron, slopes } from "../src/toys/pounce/neuron.js";
import { CLUES, RANGES, SURPRISE, THINGS } from "../src/toys/pounce/things.js";
import { STEPS } from "../src/toys/pounce/steps.js";
import { search, solves } from "../src/toys/pounce/search.js";
import rig from "../src/toys/pounce/rig.json";

describe("the neuron", () => {
  it("adds each clue times its pull, and the mood", () => {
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
  it("keeps an exact tie a tie (both reviews: 0.8 - 0.9 + 0.1 isn't 0 in floating point)", () => {
    const r = neuron([0.8, 0.9, 0.05], [1, -1, 2], 0, "sigmoid");
    expect(r.total).toBe(0);
    expect(r.pounce).toBe(false);
    expect(r.answer).toBe(0.5);
    expect(neuron([0.4, 0.4, 0.3], [2, 1, -4], 0).total).toBe(0); // GPT's second example
  });
  it("fails loudly on an unknown activation or a missing pull", () => {
    expect(() => neuron([1], [1], 0, "softplus")).toThrow(/softplus/);
    expect(() => neuron([1, 1], [1], 0)).toThrow(/pull/);
  });
});

describe("the activations", () => {
  const s = activations.sigmoid;
  it("sigmoid is 0.5 at zero and symmetric", () => {
    expect(s(0)).toBe(0.5);
    for (const z of [0.3, 1, 2.5, 7]) expect(s(z) + s(-z)).toBeCloseTo(1, 12);
  });
  it("sigmoid's slope peaks at 0.25 and fades on both flat ends (the saturation step's claims)", () => {
    expect(slopes.sigmoid(0)).toBe(0.25);
    for (let z = -8; z <= 8; z += 0.25) expect(slopes.sigmoid(z)).toBeLessThanOrEqual(0.25);
    expect(slopes.sigmoid(4)).toBeLessThan(0.02);
    expect(slopes.sigmoid(-4)).toBeLessThan(0.02);
    expect(slopes.sigmoid(5)).toBeCloseTo(0.00665, 4);
    expect(s(1) - s(0)).toBeCloseTo(0.231, 3); // "lifts my answer by 0.23"
    expect(s(5) - s(4)).toBeCloseTo(0.011, 3); // "by only 0.01"
  });
  it("doubling every pull and the mood keeps decisions but moves the score from 0.91 to 0.99", () => {
    expect(s(2.3)).toBeCloseTo(0.909, 3);
    expect(s(4.6)).toBeCloseTo(0.990, 3);
    for (const t of THINGS) {
      const a = neuron(t.clues, [2, 1, -4], -0.5), b = neuron(t.clues, [4, 2, -8], -1);
      expect(b.pounce).toBe(a.pounce);
    }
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
  const found = search();
  it("every thing has one value per clue, inside the slider range", () => {
    for (const t of [...THINGS, SURPRISE]) {
      expect(t.clues).toHaveLength(CLUES.length);
      for (const v of t.clues) {
        expect(v).toBeGreaterThanOrEqual(RANGES.clue.min);
        expect(v).toBeLessThanOrEqual(RANGES.clue.max);
      }
    }
  });
  it("tries every setting of the sliders", () => {
    expect(found.settings).toBe(25 * 25 * 25 * 17);
  });
  it("has more than one right answer (the try-this card says so)", () => {
    expect(found.solutions).toBeGreaterThan(1);
    expect(solves([3, 1, -6], -1)).toBe(true);
    expect(solves([2, 0, -4], -0.5)).toBe(true);
  });
  it("needs her mood: no solution with mood 0 (Gemini's review: the still sock made bias pointless)", () => {
    expect(found.withoutMood).toBe(0);
  });
  it("no setting that solves the five leaves the bee alone (the bee's paragraph says so)", () => {
    expect(found.beeLeftAlone).toBe(0);
  });
  it("no tour step hands over a solved challenge (GPT's and Gemini's reviews)", () => {
    let pull = [1, 1, 1], mood = 0;
    for (const st of STEPS) {
      if (st.set?.pull) pull = st.set.pull;
      if (st.set?.mood !== undefined) mood = st.set.mood;
      expect(solves(pull, mood), `step ${st.id}`).toBe(false);
    }
  });
  it("the saturation step really starts on the flat end of the S", () => {
    const set = STEPS.find((s) => s.id === "saturate").set;
    const r = neuron(set.clues, set.pull, set.mood);
    expect(r.total).toBeGreaterThan(4);
    expect(r.slope).toBeLessThan(0.02);
  });
  it("every tour step sets only known activations and slider values in range", () => {
    for (const st of STEPS) {
      const set = st.set || {};
      if (set.activation) expect(Object.keys(activations)).toContain(set.activation);
      for (const w of set.pull || []) expect(Math.abs(w)).toBeLessThanOrEqual(RANGES.pull.max);
      for (const x of set.clues || []) expect(x).toBeLessThanOrEqual(RANGES.clue.max);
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
