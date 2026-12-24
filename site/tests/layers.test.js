// tests/layers.test.js · the promises behind Toy 1.7, "Layers of Whiskers".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "the squeak spotter misses the feather", "the challenge starts
// blank", "without a bend the network is one neuron" and "squeak is optional". Each is a test.

import { describe, expect, it } from "vitest";
import { forward } from "../src/widgets/net/forward.js";
import { THINGS as POUNCE_THINGS } from "../src/toys/pounce/things.js";
import { BLANK, CLUES, NAMES, PARTS, RANGES, SQUEAK_AND_SIZE, THINGS, collapse, judge, net, parts, solved } from "../src/toys/layers/world.js";
import { STEPS } from "../src/toys/layers/steps.js";

const SOLUTION = { pullA: [4, 0, -4], moodA: -2, pullB: [0, 0, 4], moodB: -2, pullS: [4, -4], moodS: -1 };

// replay the tour's presets the way toy.js's apply() does
function* presets() {
  let s = { ...BLANK, bend: "sigmoid" };
  for (const st of STEPS) {
    const set = st.set || {};
    s = { ...s, ...Object.fromEntries(Object.entries(set).filter(([k]) => k !== "thing")) };
    yield [st, s];
  }
}

describe("the world", () => {
  it("uses Toy 1.1's own clues and things, so helper A really is a little Siggy", () => {
    expect(THINGS).toBe(POUNCE_THINGS);
    expect(NAMES[0]).toEqual(CLUES.map((c) => c.key));
    expect(NAMES.map((n) => n.length)).toEqual([3, 2, 1]);
  });
  it("names real things in every part of the challenge", () => {
    for (const p of PARTS) for (const k of p.lightsFor) expect(THINGS.map((t) => t.key)).toContain(k);
    expect(PARTS.find((p) => p.key === "siggy").lightsFor).toEqual(THINGS.filter((t) => t.pounce).map((t) => t.key));
  });
});

describe("the tour's claims", () => {
  it("the squeak spotter and size spotter get four of five, missing only the silent feather (step 5)", () => {
    const rows = judge(net(SQUEAK_AND_SIZE));
    const wrong = rows.filter((r) => r.does !== r.pounce).map((r) => r.key);
    expect(wrong).toEqual(["feather"]);
    const feather = rows.find((r) => r.key === "feather");
    expect(feather.lit[0]).toBe(false); // helper A stays dark for it
    expect(rows.find((r) => r.key === "mouse").lit[0]).toBe(true);
  });
  it("helper B lights for the dog and not the mouse (step 3)", () => {
    const rows = judge(net(SQUEAK_AND_SIZE));
    expect(rows.find((r) => r.key === "dog").lit).toEqual([false, true]);
    expect(rows.find((r) => r.key === "mouse").lit).toEqual([true, false]);
  });
  it("step 2: zeroing the squeak pull turns helper A dark for the mouse, and Siggy stays put", () => {
    const s = { ...SQUEAK_AND_SIZE, pullA: [0, 0, 0] };
    const r = forward(net(s), THINGS.find((t) => t.key === "mouse").clues);
    expect(r.totals[0][0]).toBeLessThan(0);
    expect(r.totals[1][0]).toBeLessThan(0);
  });
  it("Siggy's pulls of +3 and −3 can be changed to pounce on big things (step 4)", () => {
    const rows = judge(net({ ...SQUEAK_AND_SIZE, pullS: [-3, 3] }));
    expect(rows.find((r) => r.key === "dog").does).toBe(true);
  });
});

describe("without a bend, the network is one neuron (step 6 and the science below)", () => {
  it("matches the folded neuron's total for every thing and many made-up clues", () => {
    const s = { ...SQUEAK_AND_SIZE, bend: "none" };
    const one = collapse(net(s));
    expect(one).toEqual({ pull: [0, 12, -12], mood: -1 }); // the numbers the page prints
    const inputs = [...THINGS.map((t) => t.clues)];
    for (let k = 0; k < 40; k++) inputs.push([(k * 7) % 21 / 20, (k * 11) % 21 / 20, (k * 13) % 21 / 20]);
    for (const x of inputs) {
      const r = forward(net(s), x);
      const o = forward([{ pull: [one.pull], mood: [one.mood], bend: "sigmoid" }], x);
      expect(r.totals[1][0]).toBeCloseTo(o.totals[0][0], 9);
    }
  });
  it("with the S on, the shortcut doesn't hold (so the box says there's no shortcut like this)", () => {
    const s = { ...SQUEAK_AND_SIZE, bend: "sigmoid" };
    const one = collapse(net(s));
    const gaps = THINGS.map((t) => Math.abs(forward(net(s), t.clues).totals[1][0] - forward([{ pull: [one.pull], mood: [one.mood], bend: "sigmoid" }], t.clues).totals[0][0]));
    expect(Math.max(...gaps)).toBeGreaterThan(1);
  });
});

describe("the challenge", () => {
  it("can be solved within the sliders' ranges", () => {
    expect(solved(net(SOLUTION))).toBe(true);
    for (const v of [...SOLUTION.pullA, ...SOLUTION.pullB, ...SOLUTION.pullS]) expect(Math.abs(v)).toBeLessThanOrEqual(RANGES.pull.max);
    for (const v of [SOLUTION.moodA, SOLUTION.moodB, SOLUTION.moodS]) expect(Math.abs(v)).toBeLessThanOrEqual(RANGES.mood.max);
  });
  it("can be solved without using squeak at all (More to try; the guide calls it optional)", () => {
    expect(SOLUTION.pullA[1]).toBe(0);
    expect(SOLUTION.pullB[1]).toBe(0);
  });
  it("starts blank, with no part holding (the page and step 7 say so)", () => {
    const start = STEPS.find((s) => s.id === "challenge").set;
    for (const k of ["pullA", "pullB", "pullS"]) expect(start[k].every((v) => v === 0)).toBe(true);
    expect(parts(net(BLANK))).toEqual({ toy: false, danger: false, siggy: false });
  });
  it("no tour step hands over a solved challenge", () => {
    for (const [st, s] of presets()) expect(solved(net(s)), `step ${st.id}`).toBe(false);
  });
  it("every preset stays inside the sliders and names a real thing", () => {
    for (const st of STEPS) {
      const set = st.set || {};
      for (const k of ["pullA", "pullB", "pullS"]) for (const v of set[k] || []) expect(Math.abs(v)).toBeLessThanOrEqual(RANGES.pull.max);
      for (const k of ["moodA", "moodB", "moodS"]) if (set[k] !== undefined) expect(Math.abs(set[k])).toBeLessThanOrEqual(RANGES.mood.max);
      if (set.thing) expect(THINGS.map((t) => t.key)).toContain(set.thing);
      if (set.bend) expect(["sigmoid", "none"]).toContain(set.bend);
    }
  });
  it("with Siggy's mood at zero, an S-bent network can still be tricked by the breezy sock (why the guide says 'usually')", () => {
    const r = judge(net({ ...SOLUTION, moodS: 0 }));
    expect(r.find((x) => x.key === "sock").does).toBe(true);
    expect(solved(net({ ...SOLUTION, pullS: [4, -6], moodS: 0 }))).toBe(false);
  });
});
