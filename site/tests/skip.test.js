// tests/skip.test.js · the promises behind Toy 4.5, "Skip the Queue".
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/skip-gemini/): step 6's blocks aren't "ten such" (their factors climb from 0.6068 to
//   0.9117); the thirty-layer S stack's flat upper layers; the block's branch can only add.
// Philosophical: the toy's central sentence is "a block passes back 1 + the layer's own road". The tests hold
// it to the chain rule (graph.js's roads), to the deep stack, and to the ways it fails, so the page can say
// "a road, not a promise" and mean every word.

import { describe, expect, it } from "vitest";
import { RANGES, START, MISSIONS, BLOCK_LOOK, work, block, meets } from "../src/toys/skip/world.js";
import { STEPS, SAID } from "../src/toys/skip/steps.js";
import { skipGuide } from "../src/toys/skip/guide.js";
import { sizeWords } from "../src/widgets/graph/words.js";

const grid = (r) => { const out = []; for (let i = 0; r.min + i * r.step <= r.max + 1e-9; i++) out.push(Math.round((r.min + i * r.step) * 100) / 100); return out; };
const onGrid = (v, r) => grid(r).some((g) => Math.abs(g - v) < 1e-9);
const at = (s) => work({ ...START, ...s });

describe("one block: two roads that add", () => {
  it("the drawn block has exactly two roads, the skip (slope 1) and the layer (pull × slope), and they add to the stack's factor", () => {
    for (const bend of ["S", "relu"]) for (const pull of [-4, -1, 0, 0.5, 1, 3]) for (const mood of [-2, 0, 1.5]) {
      const s = { ...START, bend, pull, mood };
      const w = work(s), input = w.skip.layers[0].input, b = block(s, input);
      expect(b.roads).toHaveLength(2);
      const skip = b.roads.find((r) => r.path.length === 2), layer = b.roads.find((r) => r.path.length > 2);
      expect(skip.product).toBe(1);
      expect(layer.product).toBeCloseTo(w.skip.layers[0].road, 12);
      expect(skip.product + layer.product).toBeCloseTo(w.skip.layers[0].factor, 12);
      expect(b.run.value.o).toBeCloseTo(w.skip.layers[0].out, 12);
    }
    for (const id of ["s", "m", "z", "a", "o"]) expect(BLOCK_LOOK[id].atN).toHaveLength(2);
  });
  it("step 3: block 1 at the start passes back 1 + 0.235 = 1.235", () => {
    expect([SAID.skipRoad, SAID.layerRoad, SAID.blockSum]).toEqual(["1", "0.235", "1.235"]);
  });
});

describe("the deep stack", () => {
  it("steps 1 and 2: through ten S layers, plain passes 1 in 2.87 million, with skips 1.79", () => {
    expect(SAID.plain10).toBe("1 in 2.87 million");
    expect(SAID.skip10).toBe("1.79");
  });
  it("step 2's task: from 2 to 30 layers the plain line keeps sinking while the skip line hardly moves", () => {
    const p = [2, 10, 20, 30].map((d) => Math.abs(at({ depth: d }).plainBottom));
    const s = [2, 10, 20, 30].map((d) => at({ depth: d }).skipBottom);
    for (let i = 1; i < p.length; i++) expect(p[i]).toBeLessThan(p[i - 1] / 1000);
    for (const v of s) { expect(v).toBeGreaterThan(1); expect(v).toBeLessThan(2); }
  });
  it("step 4: every block passes back exactly 1 + its own road", () => {
    for (const l of at({}).skip.layers) expect(l.factor).toBe(1 + l.road);
  });
  it("step 5: 1,024 roads; skips alone carry 1, one-layer roads 0.631 together, the all-layer road 1 in 41.5 quintillion", () => {
    const w = at({});
    expect(2 ** START.depth).toBe(1024);
    expect(SAID.share0).toBe("1");
    expect(SAID.share1).toBe("0.631");
    expect(SAID.shareAll).toBe(sizeWords(w.skip.layers.reduce((p, l) => p * l.road, 1)));
    // most of the signal travels the short roads: the first three bars carry more than 99% of it
    expect((w.share[0] + w.share[1] + w.share[2]) / w.skipBottom).toBeGreaterThan(0.99);
  });
  it("step 6: with a pull of −2, every block passes back less than 1, and ten of them pass 0.127", () => {
    const w = at({ pull: -2 });
    for (const l of w.skip.layers) expect(l.factor).toBeLessThan(1);
    expect(SAID.neg).toBe("0.127");
  });
  it("the +1 is no promise: a layer road of exactly −1 cancels its block to exactly 0 (S and ReLU)", () => {
    const s = at({ pull: -4, mood: 2 }), r = at({ bend: "relu", pull: -1, mood: 1 });
    expect(s.skip.layers[0].road).toBe(-1);
    expect(s.skipBottom).toBe(0);
    expect(r.skip.layers[0].road).toBe(-1);
    expect(r.skipBottom).toBe(0);
  });
  it("and it can grow: ReLU with a pull of 1 doubles the signal at every block (1,024 roads, each carrying 1)", () => {
    const w = at({ bend: "relu", pull: 1 });
    expect(w.skipBottom).toBe(1024);
    for (const [j, v] of w.share.entries()) expect(v).toBe([1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1][j]);
  });
});

describe("v0.2: what GPT's review caught", () => {
  it("step 6: with a pull of −2, layer 1's bend slope 0.1966 makes its road −0.3932 and the block passes back 0.6068", () => {
    expect([SAID.negSlope, SAID.negRoad, SAID.negFactor]).toEqual(["0.1966", "\u22120.3932", "0.6068"]);
    expect(STEPS[5].say).toContain("1 \u2212 0.3932 = 0.6068");
  });
  it("short roads carry most only for these settings: with ReLU and a pull of 2, roads through 7 layers carry the most", () => {
    const share = at({ bend: "relu", pull: 2 }).share;
    expect(share.indexOf(Math.max(...share))).toBe(7);
    const s0 = at({}).share;
    expect(s0.indexOf(Math.max(...s0))).toBe(0);
  });
  it("mission 3 is by size: a signal of −3 doesn't count as 'less than 1/1000'", () => {
    const w = at({ bend: "relu", pull: -4, mood: 4, clue: 0.5 });
    expect(w.skipBottom).toBe(-3);
    expect(meets({ ...START, bend: "relu", pull: -4, mood: 4, clue: 0.5 }).cancel).toBe(false);
  });
  it("the step-5 claim: the all-layer road is fainter than the plain stack at the same settings", () => {
    const w = at({});
    expect(Math.abs(w.share[10])).toBeLessThan(Math.abs(w.plainBottom));
  });
});

describe("the missions", () => {
  const reach = {
    thirty: { ...START, depth: 30 },
    alone: { ...START, pull: 0, depth: 5 },
    cancel: { ...START, pull: -4, mood: 2, depth: 10 },
    boom: { ...START, bend: "relu", pull: 1, depth: 10 },
  };
  it("each can be met with slider values a learner can set", () => {
    for (const m of MISSIONS) {
      const st = reach[m.key];
      expect(meets(st)[m.key], m.key).toBe(true);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(st[k], r), `${m.key}.${k}`).toBe(true);
    }
  });
  it("'only the skip road' really is only the skips: the plain stack passes exactly 0 at the same setting", () => {
    expect(at({ pull: 0, depth: 5 }).plainBottom).toBe(0);
  });
  it("no tour step's preset meets any mission, and every preset is on the sliders", () => {
    for (const step of STEPS) {
      const m = meets(step.set);
      for (const k of Object.keys(m)) expect(m[k], `${step.id}: ${k}`).toBe(false);
      for (const [k, r] of Object.entries(RANGES)) expect(onGrid(step.set[k], r), `${step.id}.${k}`).toBe(true);
      expect(["stack", "block"]).toContain(step.set.view);
    }
  });
});

describe("the guide", () => {
  it("says the page's goal, names the missions, and quotes the stack's numbers", () => {
    const g = skipGuide("// code");
    expect(g.goal).toMatch(/^Compare a tall stack with the same stack with a shortcut around every layer/);
    for (const m of MISSIONS) expect(g.world).toContain(m.title);
    expect(g.world).toContain(SAID.plain10);
    expect(g.toy.slug).toBe("skip");
  });
});

describe("Gemini's review, answered (24 Dec)", () => {
  const at = (o) => work({ ...START, ...o });
  it("step 6: the ten blocks aren't alike: factors climb from 0.6068 to 0.9117 as the inputs grow, and 0.6068¹⁰ would be far below 0.127", () => {
    const w = at({ pull: -2 }), f = w.skip.layers.map((l) => l.factor);
    for (let k = 1; k < f.length; k++) expect(f[k]).toBeGreaterThan(f[k - 1]);
    for (let k = 1; k < f.length; k++) expect(w.skip.layers[k].input).toBeGreaterThan(w.skip.layers[k - 1].input);
    expect(SAID.negFactor).toBe("0.6068");
    expect(SAID.negTop).toBe("0.9117");
    expect(SAID.negDepth).toBe(10);
    expect(f[0] ** 10).toBeLessThan(0.01);
    expect(w.skipBottom.toPrecision(3)).toBe("0.127");
  });
  it("the thirty-layer S stack: totals climb past 20 and more than 20 of 30 layers have their own road under 0.01", () => {
    const w = at({ depth: 30 });
    expect(w.skip.layers.at(-1).total).toBeGreaterThan(20);
    expect(w.skip.layers.at(-1).total.toFixed(1)).toBe("28.6");
    expect(w.skip.layers.filter((l) => l.road < 0.01).length).toBe(25);
    // and mission 1 is still met there: the signal gets past them on the skips
    expect(meets({ ...START, depth: 30 }).thirty).toBe(true);
  });
  it("the block's branch ends in the bend, so with the S or ReLU it only ever adds to its input (F ≥ 0)", () => {
    for (const bend of ["S", "relu"]) for (const pull of [-4, -1, 0, 1, 4]) for (const mood of [-2, 0, 2]) {
      const w = at({ bend, pull, mood });
      for (const l of w.skip.layers) expect(l.out - l.input).toBeGreaterThanOrEqual(0);
    }
  });
  it("step 3's four slopes on the layer's road are pull, 1, the S's slope, 1", () => {
    const b = block(START, START.clue), layer = b.roads.find((r) => r.path.length > 2);
    expect(layer.path).toEqual(["s", "m", "z", "a", "o"]);
    expect(layer.slopes[0]).toBe(START.pull);
    expect(layer.slopes[1]).toBe(1);
    expect(layer.slopes[3]).toBe(1);
    const sig = 1 / (1 + Math.exp(-(START.pull * START.clue + START.mood)));
    expect(layer.slopes[2]).toBeCloseTo(sig * (1 - sig), 12);
  });
});
