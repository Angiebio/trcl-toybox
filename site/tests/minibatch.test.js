// tests/minibatch.test.js · the promises behind Toy 2.4, "A Few at a Time".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: a noisy walk can get lucky, so this page's claims are rates over many shuffles.
// These tests hold the rates to what the page says, and hold the tour to never handing over a solve.

import { describe, expect, it } from "vitest";
import { HILL, PAW, STEP_SIZES, BATCH_SIZES, RULES, FULL, walkFrom, settleCheck, lookedAt } from "../src/toys/minibatch/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/minibatch/steps.js";
import { search, trial } from "../src/toys/minibatch/search.js";
import { minibatchGuide } from "../src/toys/minibatch/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { walkFrom as downhillWalk } from "../src/toys/downhill/world.js";
import { search as downhillSearch } from "../src/toys/downhill/search.js";

const SLOW = 90_000; // the full search walks 32,000 noisy walks; once per file, then cached

describe("the dealer and the walk", () => {
  it("replays: the same settings and shuffle walk the same path", () => {
    const a = walkFrom({ size: 0.1, batch: 4, decay: true, seed: 7 }).run();
    const b = walkFrom({ size: 0.1, batch: 4, decay: true, seed: 7 }).run();
    expect(a.path).toEqual(b.path);
    const c = walkFrom({ size: 0.1, batch: 4, decay: true, seed: 8 }).run();
    expect(c.path).not.toEqual(a.path);
  });
  it("a batch of all 36 is Toy 2.3's walk exactly: no noise at all", () => {
    const mb = walkFrom({ size: 0.1, batch: 36, decay: false, seed: 3 });
    const dh = downhillWalk(PAW, 0.1);
    for (let k = 0; k < 10; k++) { mb.step(); dh.step(); }
    for (let k = 0; k <= 10; k++) {
      expect(mb.path[k][0]).toBeCloseTo(dh.path[k][0], 9);
      expect(mb.path[k][1]).toBeCloseTo(dh.path[k][1], 9);
    }
  });
  it("counts the weigh-ins looked at: batch size × steps", () => {
    const w = walkFrom({ size: 0.05, batch: 4, decay: false, seed: 1 });
    w.run(13);
    expect(lookedAt(w)).toBe(52);
  });
  it("keeps the handful and the whole litter's slope for each step (the two arrows)", () => {
    const w = walkFrom({ size: 0.1, batch: 3, decay: false, seed: 2 });
    w.step();
    const s = w.strides[0];
    expect(s.info.hand).toHaveLength(3);
    expect(s.info.whole).toEqual(HILL.grad(PAW));
  });
  it("shrinking steps halve by step 10", () => {
    const w = walkFrom({ size: 0.12, batch: 4, decay: true, seed: 1 }).run();
    expect(w.strides[0].size).toBe(0.12);
    expect(w.strides[10].size).toBeCloseTo(0.06, 12);
  });
  it("batch sizes all divide 36, and fail loudly off the slider", () => {
    for (const b of BATCH_SIZES) expect(36 % b).toBe(0);
    expect(() => walkFrom({ size: 0.1, batch: 5, decay: false, seed: 1 })).toThrow(/batch size 5/);
  });
});

describe("the challenge check", () => {
  it("needs a small batch, the cushion at step 20, and every step after through 80", () => {
    const w = walkFrom({ size: 0.11, batch: 4, decay: true, seed: 1 }).run();
    const c = settleCheck(w, 4);
    expect(c.finished).toBe(true);
    if (c.solved) { expect(c.reached).toBe(true); expect(c.stay).toBe(true); }
    expect(settleCheck(w, 6).solved).toBe(false);
    const early = walkFrom({ size: 0.11, batch: 4, decay: true, seed: 1 }).run(10);
    expect(settleCheck(early, 4).reached).toBeNull();
  });
  it("search.js's early-stopping trial agrees with walking all 80 steps", () => {
    for (const [size, batch, decay] of [[0.12, 4, false], [0.11, 4, true], [0.05, 4, false], [0.2, 1, true]]) {
      for (let seed = 1; seed <= 25; seed++) {
        const full = settleCheck(walkFrom({ size, batch, decay, seed }).run(), batch).solved;
        expect(trial({ size, batch, decay, seed }), `${size} ${batch} ${decay} #${seed}`).toBe(full);
      }
    }
  });
});

describe("what we found (the page's rates)", () => {
  it("shrinking steps settle most shuffles; no constant step does better than a few in ten", () => {
    const f = search();
    expect(f.shuffles).toBe(200);
    expect(f.rows).toHaveLength(STEP_SIZES.length * 4 * 2);
    expect(f.bestShrinking.rate).toBeGreaterThanOrEqual(0.9);
    expect(f.bestConstant.rate).toBeLessThanOrEqual(0.2);
    expect(f.bestShrinking.batch).toBeLessThanOrEqual(RULES.maxBatch);
  }, SLOW);
  it("the full batch needs 288 weigh-ins to reach the cushion; four at a time with shrinking steps, far fewer", () => {
    const f = search();
    expect(FULL.steps).toBe(downhillSearch().fewest);
    expect(f.fullFewestLooks).toBe(288);
    expect(f.thrifty.median).toBeLessThan(f.fullFewestLooks / 3);
    expect(f.thrifty.arrived).toBeGreaterThan(190);
  }, SLOW);
});

describe("the tour", () => {
  const preset = (id) => STEPS.find((s) => s.id === id).set;
  const walkOf = (set) => walkFrom({ size: set.size, batch: set.batch, decay: set.decay, seed: set.seed }).run();
  it("never hands over the challenge: no preset meets it on its own shuffle", () => {
    for (const st of STEPS) expect(settleCheck(walkOf(st.set), st.set.batch).solved, st.id).toBe(false);
  });
  it("no preset throws her off the map (a tour step should show its idea, not a crash)", () => {
    for (const st of STEPS) expect(walkOf(st.set).status, st.id).not.toBe("flew");
  });
  it("'Two ideas of downhill' asks for a batch of 1 at a step size where one weigh-in can't throw her off", () => {
    const set = preset("arrows");
    for (let seed = 1; seed <= 50; seed++) expect(walkFrom({ size: set.size, batch: 1, decay: false, seed }).run().status).not.toBe("flew");
  });
  it("but a batch of 1 at 0.1 usually does fly off (the More to try question, and the science's 'small handfuls want small steps')", () => {
    let flew = 0;
    for (let seed = 1; seed <= 50; seed++) if (walkFrom({ size: 0.1, batch: 1, decay: false, seed }).run().status === "flew") flew++;
    expect(flew).toBeGreaterThan(40);
  });
  it("sets only values on the sliders and shows only known groups", () => {
    for (const st of STEPS) {
      expect(STEP_SIZES).toContain(st.set.size);
      expect(BATCH_SIZES).toContain(st.set.batch);
      expect(Number.isInteger(st.set.seed)).toBe(true);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
    }
  });
  it("'Cheap steps' reaches the cushion with fewer weigh-ins than any full-batch walk can", () => {
    const w = walkOf(preset("cheap"));
    expect(w.arrivedAt).not.toBeNull();
    expect(lookedAt({ strides: w.strides.slice(0, w.arrivedAt) })).toBeLessThan(FULL.looks);
    expect(STEPS.find((s) => s.id === "cheap").task).toContain("288");
  });
  it("'The jitters' really jitters: she reaches the cushion, then hops off it", () => {
    const w = walkOf(preset("jitters"));
    expect(w.arrivedAt).not.toBeNull();
    expect(w.onRing.slice(w.arrivedAt).some((on) => !on)).toBe(true);
  });
  it("'Shrinking steps' settles, but with a batch of 6, so it isn't a solve", () => {
    const set = preset("shrink");
    const c = settleCheck(walkOf(set), set.batch);
    expect(c.reached).toBe(true);
    expect(c.stay).toBe(true);
    expect(set.batch).toBeGreaterThan(RULES.maxBatch);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, with the rates and no blanks", () => {
    const md = agentsMd(minibatchGuide("// code"));
    expect(md).toContain("A Few at a Time");
    expect(md).toContain("shrinking");
    expect(md).toContain("288");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  }, SLOW);
});

describe("v0.2: the fairness claim, exactly as the page now states it", () => {
  it("at a fixed spot, one handful's slope averaged over many shuffles is the whole litter's slope", async () => {
    const { seeded, dealer, batchSlope } = await import("../src/widgets/landscape/batch.js");
    const w = [500, 20], full = HILL.grad(w), N = 20000;
    const mean = [0, 0];
    for (let seed = 1; seed <= N; seed++) {
      const g = batchSlope(w, HILL.points, dealer(36, 4, seeded(seed))());
      mean[0] += g[0] / N; mean[1] += g[1] / N;
    }
    expect(Math.hypot(mean[0] - full[0], mean[1] - full[1]) / Math.hypot(...full)).toBeLessThan(0.02);
  });
  it("the tour never says the learning rate is a distance", () => {
    for (const st of STEPS) expect(`${st.say} ${st.task}`).not.toMatch(/step size|how far each step/i);
  });
});
