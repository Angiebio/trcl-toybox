// tests/widget-net.test.js · the net widget's maths: forward, backward, a step, and the checks.
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the net widget will carry several toys (1.7 layers, 2.2 backprop, 2.7 init, 5.5
// dropout). Each of them will lean on these numbers without re-checking them, so this file checks
// them against the slowest, dumbest method there is: nudging every number and watching the ouch.

import { describe, expect, it } from "vitest";
import { bends, forward, lit } from "../src/widgets/net/forward.js";
import { backward, nudgeCheck, ouch, slopes, step } from "../src/widgets/net/backprop.js";

// a little deterministic randomness (mulberry32), so a failure can be replayed
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const randNet = (sizes, r, bend = "sigmoid") => sizes.slice(1).map((n, l) => ({
  pull: Array.from({ length: n }, () => Array.from({ length: sizes[l] }, () => r() * 4 - 2)),
  mood: Array.from({ length: n }, () => r() * 2 - 1),
  bend: Array.isArray(bend) ? bend[l] : bend,
}));

// the mood's blame, the slow way (nudgeCheck covers pulls; moods are pulls on a constant 1)
function nudgeMood(layers, x, y, l, j, h = 1e-5) {
  const t = (d) => layers.map((L, k) => (k !== l ? L : { ...L, mood: L.mood.map((b, jj) => (jj === j ? b + d : b)) }));
  return (ouch(forward(t(h), x).out, y) - ouch(forward(t(-h), x).out, y)) / (2 * h);
}

describe("forward", () => {
  it("does what Toy 1.1's neuron did, one layer at a time", () => {
    const layers = [{ pull: [[2, 1, -4]], mood: [0.5], bend: "sigmoid" }];
    const r = forward(layers, [0.8, 0.9, 0.05]);
    expect(r.totals[0][0]).toBeCloseTo(2.8, 12);
    expect(r.out[0]).toBeCloseTo(1 / (1 + Math.exp(-2.8)), 12);
  });
  it("feeds each layer's answers to the next as its inputs", () => {
    const layers = [
      { pull: [[1, 0], [0, 1]], mood: [0, 0], bend: "none" },
      { pull: [[2, 3]], mood: [1], bend: "none" },
    ];
    const r = forward(layers, [0.5, -1]);
    expect(r.answers).toEqual([[0.5, -1], [0.5, -1], [-1]]);
  });
  it("keeps an exact tie a tie, so 'lights up' is never decided by float dust", () => {
    const r = forward([{ pull: [[1, -1, 2]], mood: [0], bend: "sigmoid" }], [0.8, 0.9, 0.05]);
    expect(r.totals[0][0]).toBe(0);
    expect(lit(r.totals[0][0])).toBe(false);
    expect(r.out[0]).toBe(0.5);
  });
  it("fails loudly on an unknown bend or a missing pull", () => {
    expect(() => forward([{ pull: [[1]], mood: [0], bend: "softplus" }], [1])).toThrow(/softplus/);
    expect(() => forward([{ pull: [[1]], mood: [0], bend: "none" }], [1, 2])).toThrow(/pull/);
  });
  it("two layers with no bend fold into one neuron (the linear-collapse claim)", () => {
    const r = rng(7);
    for (let trial = 0; trial < 20; trial++) {
      const net = randNet([3, 2, 1], r, ["none", "sigmoid"]);
      const [h, o] = net;
      // the one neuron that does the same job: pulls v·W, mood v·b + c
      const pull = [0, 1, 2].map((i) => h.pull[0][i] * o.pull[0][0] + h.pull[1][i] * o.pull[0][1]);
      const mood = h.mood[0] * o.pull[0][0] + h.mood[1] * o.pull[0][1] + o.mood[0];
      const x = [r(), r(), r()];
      const one = forward([{ pull: [pull], mood: [mood], bend: "sigmoid" }], x);
      expect(forward(net, x).out[0]).toBeCloseTo(one.out[0], 10);
    }
  });
});

describe("backward", () => {
  it("matches a nudge on every pull and mood, in several shapes of network", () => {
    const r = rng(42);
    for (const sizes of [[2, 2, 1], [3, 2, 1], [3, 4, 2], [2, 3, 3, 1]]) {
      for (let trial = 0; trial < 5; trial++) {
        const net = randNet(sizes, r);
        const x = Array.from({ length: sizes[0] }, () => r());
        const y = Array.from({ length: sizes.at(-1) }, () => (r() > 0.5 ? 1 : 0));
        const b = backward(net, x, y);
        net.forEach((L, l) => L.pull.forEach((row, j) => row.forEach((_, i) => {
          expect(b.blamePull[l][j][i]).toBeCloseTo(nudgeCheck(net, x, y, l, j, i), 7);
        })));
        net.forEach((L, l) => L.mood.forEach((_, j) => {
          expect(b.blameMood[l][j]).toBeCloseTo(nudgeMood(net, x, y, l, j), 7);
        }));
      }
    }
  });
  it("works with a straight-line (no bend) layer too", () => {
    const net = randNet([3, 2, 1], rng(3), ["none", "sigmoid"]);
    const b = backward(net, [0.2, 0.5, 0.9], [1]);
    expect(b.blamePull[0][1][2]).toBeCloseTo(nudgeCheck(net, [0.2, 0.5, 0.9], [1], 0, 1, 2), 7);
  });
  it("starts from the miss: with half the squared miss, the end's blame is answer − want", () => {
    const net = randNet([2, 2, 1], rng(5));
    const b = backward(net, [0.3, 0.7], [0]);
    const o = b.out[0];
    expect(b.loss).toBeCloseTo(0.5 * o * o, 14);
    expect(b.blameTotal[1][0]).toBeCloseTo(o * (1 - o) * (o - 0), 14);
  });
  it("the S's slope is a(1 − a), and matches a numerical slope", () => {
    for (const z of [-3, -0.5, 0, 1.2, 4]) {
      const a = bends.sigmoid(z), h = 1e-6;
      expect(slopes.sigmoid(z, a)).toBeCloseTo((bends.sigmoid(z + h) - bends.sigmoid(z - h)) / (2 * h), 8);
    }
    expect(slopes.none(5, 5)).toBe(1);
  });
});

describe("a step downhill", () => {
  it("lowers the ouch for a small enough rate, on many random networks", () => {
    const r = rng(11);
    for (let trial = 0; trial < 50; trial++) {
      const net = randNet([2, 2, 1], r);
      const x = [r(), r()], y = [r() > 0.5 ? 1 : 0];
      const b = backward(net, x, y);
      const after = backward(step(net, b, 0.5), x, y).loss;
      expect(after).toBeLessThan(b.loss);
    }
  });
  it("moves each number by rate × blame, against the blame, and leaves the bends alone", () => {
    const net = randNet([2, 2, 1], rng(9));
    const b = backward(net, [1, 0.5], [1]);
    const s = step(net, b, 2);
    expect(s[0].pull[1][0]).toBeCloseTo(net[0].pull[1][0] - 2 * b.blamePull[0][1][0], 14);
    expect(s[1].mood[0]).toBeCloseTo(net[1].mood[0] - 2 * b.blameMood[1][0], 14);
    expect(s.map((L) => L.bend)).toEqual(net.map((L) => L.bend));
    expect(net[0].pull[1][0]).not.toBe(s[0].pull[1][0]); // the original is untouched
  });
});

describe("nudgeCheck on moods (v0.2: the page's nudge check uses the shown code for moods too)", () => {
  it("matches backward's mood blame in several shapes", () => {
    const r = rng(77);
    for (const sizes of [[2, 2, 1], [3, 4, 2], [2, 3, 3, 1]]) {
      const net = randNet(sizes, r);
      const x = Array.from({ length: sizes[0] }, () => r()), y = Array.from({ length: sizes.at(-1) }, () => (r() > 0.5 ? 1 : 0));
      const b = backward(net, x, y);
      net.forEach((L, l) => L.mood.forEach((_, j) => expect(nudgeCheck(net, x, y, l, j, "mood")).toBeCloseTo(b.blameMood[l][j], 7)));
    }
  });
});
