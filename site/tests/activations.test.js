// tests/activations.test.js · the maths and the promises behind toy 1.4, "Pick Your Activation".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says things like "four times as steep", "flat beyond about ±4.6" and
// "one of them never goes flat". Each is a claim, and each claim gets a test.

import { describe, expect, it } from "vitest";
import { activations, slopes, isFlat, LEAK, FLAT } from "../src/toys/activations/activations.js";
import { ACTS, KEYS, LINE, NEVER, RANGE, describeSpots, describeSteepest, judgeDot, judgeNever, profile } from "../src/toys/activations/shapes.js";
import { STEPS } from "../src/toys/activations/steps.js";
import { activations as pounceActs, slopes as pounceSlopes } from "../src/toys/pounce/neuron.js";
import { grid } from "../src/widgets/curves/sample.js";

const G = grid(RANGE);

describe("the seven shapes", () => {
  it("agree with Toy 1.1's neuron on the four they share", () => {
    for (const k of ["step", "sigmoid", "tanh", "relu"]) {
      for (const z of [-5, -1.3, -0.05, 0, 0.05, 0.7, 4]) {
        expect(activations[k](z)).toBe(pounceActs[k](z));
        if (z !== 0) expect(slopes[k](z)).toBeCloseTo(pounceSlopes[k](z), 12);
      }
    }
  });
  it("have the ranges the specimen labels say", () => {
    const wide = grid({ min: -30, max: 30, step: 0.25 });
    expect(new Set(wide.map(activations.step))).toEqual(new Set([0, 1]));
    expect(new Set(wide.map(activations.sign))).toEqual(new Set([-1, 0, 1]));
    expect(activations.sign(0)).toBe(0); // "and 0 at exactly zero"
    for (const z of wide) {
      expect(activations.sigmoid(z)).toBeGreaterThan(0);
      expect(activations.sigmoid(z)).toBeLessThan(1); // never quite reaching either
    }
    for (const z of grid({ min: -15, max: 15, step: 0.25 })) {
      expect(Math.abs(activations.tanh(z))).toBeLessThan(1);
    }
    expect(activations.hardtanh(1)).toBe(1); // "and it gets there"
    expect(activations.hardtanh(-3)).toBe(-1);
    expect(activations.relu(-4)).toBe(0);
    expect(activations.relu(1e6)).toBe(1e6); // no ceiling
    expect(activations.leaky(-2)).toBeLessThan(0); // gentle below zero
    expect(activations.leaky(-2)).toBeCloseTo(-2 * LEAK, 12);
  });
  it("tanh is four times as steep as the sigmoid in the middle: 1 against 0.25", () => {
    expect(slopes.sigmoid(0)).toBe(0.25);
    expect(slopes.tanh(0)).toBe(1);
    expect(slopes.tanh(0)).toBe(4 * slopes.sigmoid(0));
    expect(STEPS.find((s) => s.id === "s-curves").say).toMatch(/four times as steep.*1 where the sigmoid's is 0\.25/);
  });
  it("slopes match a numerical derivative wherever they exist", () => {
    for (const k of [...KEYS, "line"]) {
      for (const z of [-4.3, -1.7, -0.4, 0.3, 0.6, 2.2, 5.1]) {
        const h = 1e-6, m = slopes[k](z);
        const num = (activations[k](z + h) - activations[k](z - h)) / (2 * h);
        expect(m, `${k} at ${z}`).not.toBeNull();
        expect(m).toBeCloseTo(num, 5);
      }
    }
  });
  it("says 'no single slope' exactly at the jumps and corners", () => {
    for (const k of ["step", "sign", "relu", "leaky"]) expect(slopes[k](0)).toBeNull();
    expect(slopes.hardtanh(1)).toBeNull();
    expect(slopes.hardtanh(-1)).toBeNull();
    for (const k of ["sigmoid", "tanh", "line"]) expect(slopes[k](0)).not.toBeNull();
  });
  it("step and sign change only at the jump: slope 0 at every other point on the graph", () => {
    for (const k of ["step", "sign"]) for (const z of G) if (z !== 0) expect(slopes[k](z)).toBe(0);
  });
  it("hard tanh and tanh agree at exactly one total on the graph, 0 (a More to try question)", () => {
    expect(G.filter((z) => activations.hardtanh(z) === activations.tanh(z))).toEqual([0]);
  });
  it("fails loudly on an unknown shape", () => {
    expect(() => isFlat("softplus", 0)).toThrow(/softplus/);
  });
});

describe("the specimen labels (computed, then checked here)", () => {
  const spot = (k) => describeSpots(profile(k).spots);
  it("say where each shape goes flat", () => {
    expect(spot("step")).toBe("everywhere except at 0");
    expect(spot("sign")).toBe("everywhere except at 0");
    expect(spot("sigmoid")).toBe("beyond about \u00b14.6");
    expect(spot("tanh")).toBe("beyond about \u00b13");
    expect(spot("hardtanh")).toBe("beyond \u00b11");
    expect(spot("relu")).toBe("below 0");
    expect(spot("leaky")).toBe("never, anywhere");
  });
  it("the sigmoid's flat edge really is near 4.6, and tanh's near 3", () => {
    const sig = profile("sigmoid").spots[1].from, th = profile("tanh").spots[1].from;
    expect(sig).toBeGreaterThan(4.55); expect(sig).toBeLessThan(4.65);
    expect(th).toBeGreaterThan(2.95); expect(th).toBeLessThan(3.05);
    expect(isFlat("sigmoid", 4.6)).toBe(true);
    expect(isFlat("sigmoid", 4.55)).toBe(false);
  });
  it("say each shape's steepest slope", () => {
    expect(describeSteepest(profile("sigmoid"))).toBe("0.25, at 0");
    expect(describeSteepest(profile("tanh"))).toBe("1, at 0");
    expect(describeSteepest(profile("hardtanh"))).toBe("1, everywhere from \u22121 to 1");
    expect(describeSteepest(profile("relu"))).toBe("1, everywhere above 0");
    expect(describeSteepest(profile("step"))).toMatch(/^0 wherever/);
  });
});

describe("the hunt", () => {
  it("has seven shapes, and exactly one never goes flat: leaky ReLU (the page refuses to build otherwise)", () => {
    expect(KEYS).toHaveLength(7);
    expect(NEVER).toEqual(["leaky"]);
    expect(judgeNever("leaky")).toBe(true);
    for (const k of KEYS.filter((x) => x !== "leaky")) expect(judgeNever(k)).toBe(false);
  });
  it("six of them have a flat spot the marker can reach on the graph's own grid", () => {
    const reachable = KEYS.filter((k) => G.some((z) => judgeDot(k, z)));
    expect(reachable).toHaveLength(6);
    expect(reachable).not.toContain("leaky");
  });
  it("leaky ReLU's smallest slope is the leak, far above the flat line", () => {
    expect(Math.min(...G.map((z) => slopes.leaky(z)).filter((m) => m !== null))).toBe(LEAK);
    expect(LEAK).toBeGreaterThan(FLAT);
  });
  it("the straight line (the bonus) is not one of the seven, and never goes flat either", () => {
    expect(KEYS).not.toContain(LINE.key);
    expect(G.some((z) => isFlat("line", z))).toBe(false);
  });
  it("no tour step parks the marker on a flat spot of its own shape (no preset hands over a find)", () => {
    let a = "sigmoid", z = 0;
    for (const st of STEPS) {
      if (st.set?.act) a = st.set.act;
      if (st.set?.z !== undefined) z = st.set.z;
      expect(isFlat(a, z), `step ${st.id}: ${a} at ${z}`).toBe(false);
    }
  });
  it("every tour preset names a real shape and a total on the graph's grid", () => {
    for (const st of STEPS) {
      if (st.set?.act) expect(KEYS).toContain(st.set.act);
      if (st.set?.z !== undefined) expect(G).toContain(st.set.z);
    }
  });
  it("the tour's words use the toy's own numbers", () => {
    const flat = STEPS.find((s) => s.id === "flat");
    expect(flat.say).toContain(`under ${FLAT}`);
    expect(STEPS.find((s) => s.id === "cousins").note).toContain(`slope of ${LEAK}`);
  });
  it("every specimen has words for its look, its range and a hint (but the one that never goes flat needs no hint)", () => {
    for (const a of ACTS) {
      expect(a.looks.length).toBeGreaterThan(5);
      expect(a.range.length).toBeGreaterThan(5);
      if (a.key !== "leaky") expect(a.hint.length).toBeGreaterThan(5);
    }
  });
});
