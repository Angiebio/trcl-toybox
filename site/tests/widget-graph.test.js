// tests/widget-graph.test.js · the graph widget's maths: run, blame (fast), roads (slow), feel (nudge).
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the graph widget's whole promise is that three ways of asking "how much does the
// end feel this?" agree: the backward sweep, every road multiplied out, and an actual nudge. Later
// toys (2.5 gradient checking, 4.2 the fading signal, 4.5 skip connections) build on that promise.

import { describe, expect, it } from "vitest";
import { OPS, blame, feel, roads, run } from "../src/widgets/graph/graph.js";

const relay = [
  { id: "x", op: "input" }, { id: "w", op: "input" }, { id: "b", op: "input" }, { id: "y", op: "input" },
  { id: "m", op: "mul", args: ["w", "x"] },
  { id: "z", op: "add", args: ["m", "b"] },
  { id: "a", op: "sigmoid", args: ["z"] },
  { id: "L", op: "ouch", args: ["a", "y"] },
];
const fork = [
  { id: "s", op: "input" },
  { id: "i", op: "times", k: 2, args: ["s"] },
  { id: "f", op: "square", args: ["s"] },
  { id: "u", op: "sub", args: ["i", "f"] },
];
const ins = { x: 0.9, w: 2, b: -1, y: 0 };

describe("run", () => {
  it("works every step out in order", () => {
    const { value } = run(relay, ins);
    expect(value.m).toBeCloseTo(1.8, 12);
    expect(value.z).toBeCloseTo(0.8, 12);
    expect(value.a).toBeCloseTo(1 / (1 + Math.exp(-0.8)), 12);
    expect(value.L).toBeCloseTo(value.a ** 2, 12);
  });
  it("fails loudly on a missing input, an unknown step, or a step that reads ahead", () => {
    expect(() => run(relay, { x: 1, w: 1, b: 0 })).toThrow(/y/);
    expect(() => run([{ id: "x", op: "input" }, { id: "q", op: "cube", args: ["x"] }], { x: 1 })).toThrow(/cube/);
    expect(() => run([{ id: "q", op: "square", args: ["x"] }, { id: "x", op: "input" }], { x: 1 })).toThrow(/early/);
  });
  it("every step's local slopes match a numerical slope", () => {
    const pts = [[0.7, -1.3], [2, 0.5], [-0.4, 0.9]];
    for (const [name, op] of Object.entries(OPS)) {
      for (const p of pts) {
        const args = ["square", "sigmoid", "tanh", "relu", "times", "plus"].includes(name) ? [p[0]] : p;
        const k = 3;
        const d = op.d(args, k);
        args.forEach((_, idx) => {
          const h = 1e-6;
          const up = args.map((v, j) => (j === idx ? v + h : v)), dn = args.map((v, j) => (j === idx ? v - h : v));
          expect(d[idx], `${name} input ${idx} at ${args}`).toBeCloseTo((op.f(up, k) - op.f(dn, k)) / (2 * h), 6);
        });
      }
    }
  });
});

describe("blame, roads and feel agree", () => {
  it("on the relay: one road each, the product of the local slopes", () => {
    const r = run(relay, ins);
    const b = blame(relay, r, "L");
    for (const id of ["x", "w", "b", "y", "m", "z", "a"]) {
      const rd = roads(relay, r, id, "L");
      expect(rd).toHaveLength(1);
      expect(rd[0].product).toBeCloseTo(b[id], 12);
      expect(feel(relay, ins, id, 1e-6, "L").perNudge).toBeCloseTo(b[id], 5);
    }
    const a = r.value.a;
    expect(b.w).toBeCloseTo(2 * a * a * (1 - a) * 0.9, 12); // 2(a − y) · σ'(z) · x
    expect(b.L).toBe(1);
  });
  it("on the fork: two roads that add, and cancel exactly at s = 1", () => {
    for (const s of [0, 0.4, 1, 1.7]) {
      const r = run(fork, { s });
      const rd = roads(fork, r, "s", "u");
      expect(rd).toHaveLength(2);
      const sum = rd.reduce((t, x) => t + x.product, 0);
      expect(sum).toBeCloseTo(2 - 2 * s, 12);
      expect(blame(fork, r, "u").s).toBeCloseTo(sum, 12);
    }
    expect(blame(fork, run(fork, { s: 1 }), "u").s).toBe(0);
  });
  it("a value used twice in one step (x·x) gets both roads: x + x = 2x", () => {
    const g = [{ id: "x", op: "input" }, { id: "q", op: "mul", args: ["x", "x"] }];
    const r = run(g, { x: 1.5 });
    expect(roads(g, r, "x", "q")).toHaveLength(2);
    expect(blame(g, r, "q").x).toBe(3);
  });
  it("a nudge reaches only the steps after it", () => {
    const { moved } = feel(relay, ins, "w", 0.1, "L");
    expect(moved.x).toBe(0);
    expect(moved.b).toBe(0);
    expect(moved.y).toBe(0);
    expect(moved.w).toBeCloseTo(0.1, 12);
    for (const id of ["m", "z", "a", "L"]) expect(Math.abs(moved[id])).toBeGreaterThan(0);
  });
  it("a big nudge drifts from the blame; a small one matches it (why the toy offers 0.1, 0.01 and 0.001)", () => {
    const r = run(relay, ins), b = blame(relay, r, "L").w;
    const gap = (by) => Math.abs(feel(relay, ins, "w", by, "L").perNudge - b);
    expect(gap(0.1)).toBeGreaterThan(gap(0.01));
    expect(gap(0.01)).toBeGreaterThan(gap(0.001));
    expect(gap(0.001) / Math.abs(b)).toBeLessThan(0.01);
  });
});
