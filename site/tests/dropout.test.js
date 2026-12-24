// tests/dropout.test.js · Toy 5.5, "Practice with Missing Whiskers": every promise the page makes.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dropout-gemini/): typical misses, the 64,000 turns, the 0.4 → 0.5 example, the
//   cancel ratio as Σ|vh| / |Σvh|, and the parameter counts behind "small is relative".
// Philosophical: dropout is a claim about averages (over masks) and about many runs (over seeds).
// So the masks get enumerated, all 256 of them, and the runs get rerun, all 320 of them, rather
// than trusted.

import { describe, expect, it } from "vitest";
import { dice, fresh, guess, ouch, practice, averageThinned, centered } from "../src/toys/dropout/dropout.js";
import { NEW, ROUNDS, RATE, KEEP, WORLDS, TOUR_SEED, CHALLENGE_SEED, MODES, practiceSlides, trainRun, testOuch, damage, truth } from "../src/toys/dropout/world.js";
import { fastRun, computeStats, cancelRatio } from "../src/toys/dropout/stats.js";
import { STEPS, SAID, typicalMiss } from "../src/toys/dropout/steps.js";
import STATS from "../src/toys/dropout/stats.json";

const masks = (n) => Array.from({ length: 2 ** n }, (_, m) => Array.from({ length: n }, (_, j) => ((m >> j) & 1) === 1));

describe("dropout.js, the code the page shows", () => {
  it("the guess is the mood plus each whisker's pull times its answer (times the scale), for the whiskers that are on", () => {
    const net = fresh(3), x = 0.37, s = centered(x);
    const h = net.w.map((w, j) => Math.tanh(w * s + net.b[j]));
    const on = [true, false, true, true, false, true, true, true];
    const want = net.c + h.reduce((t, a, j) => t + (on[j] ? net.v[j] * a * 1.25 : 0), 0);
    expect(guess(net, x, on, 1.25).y).toBeCloseTo(want, 12);
  });
  it("one practice round with no dropout is a step against the ouch's slope (checked with nudges)", () => {
    const net = fresh(5), data = practiceSlides(5), h = 1e-6, rate = 1e-3;
    const after = practice(net, data, { keep: 1, rate, roll: dice(1) }).net;
    for (const [k, j] of [["w", 2], ["b", 5], ["v", 0]]) {
      const up = { ...net, [k]: net[k].map((v, i) => (i === j ? v + h : v)) }, dn = { ...net, [k]: net[k].map((v, i) => (i === j ? v - h : v)) };
      const slope = (ouch(up, data) - ouch(dn, data)) / (2 * h);
      expect((net[k][j] - after[k][j]) / rate).toBeCloseTo(slope, 5);
    }
    const slopeC = (ouch({ ...net, c: net.c + h }, data) - ouch({ ...net, c: net.c - h }, data)) / (2 * h);
    expect((net.c - after.c) / rate).toBeCloseTo(slopeC, 5);
  });
  it("a whisker that sat out gets no blame: its numbers don't move that round", () => {
    const net = fresh(7), data = [[0.4, 0.6]];
    // find a roll that switches whisker 0 off for this one slide
    for (let seed = 1; seed < 200; seed++) {
      const r = practice(net, data, { keep: 0.5, rate: 0.5, roll: dice(seed) });
      if (!r.on[0]) { expect([r.net.w[0], r.net.b[0], r.net.v[0]]).toEqual([net.w[0], net.b[0], net.v[0]]); return; }
    }
    throw new Error("no roll switched whisker 0 off");
  });
  it("inverted dropout: averaged over all 256 masks (by chance), the practice total equals the full network's", () => {
    const net = trainRun(TOUR_SEED, { keep: 0.8 }).net;
    for (const keep of [0.5, 0.65, 0.8]) for (const x of [0, 0.3, 0.71, 1]) {
      let avg = 0, total = 0;
      for (const on of masks(8)) {
        const k = on.filter(Boolean).length, chance = keep ** k * (1 - keep) ** (8 - k);
        avg += chance * guess(net, x, on, 1 / keep).y; total += chance;
      }
      expect(total).toBeCloseTo(1, 12);
      expect(avg).toBeCloseTo(guess(net, x).y, 12);
      expect(averageThinned(net, x, keep)).toBeCloseTo(guess(net, x).y, 12);
    }
  });
  it("without the 1/keep, the teams' average gives the whiskers only keep times their share (step 6)", () => {
    const net = trainRun(TOUR_SEED, { keep: 0.8 }).net;
    for (const x of [0.2, 0.5, 0.9]) {
      let avg = 0;
      for (const on of masks(8)) { const k = on.filter(Boolean).length; avg += 0.8 ** k * 0.2 ** (8 - k) * guess(net, x, on, 1).y; }
      const share = guess(net, x).y - net.c;
      expect(avg - net.c).toBeCloseTo(0.8 * share, 12);
      expect(Math.abs(avg - guess(net, x).y)).toBeGreaterThan(1e-4);
    }
  });
  it("the 2014 paper's way also matches on average: unscaled teams average to the full network times keep", () => {
    const net = trainRun(TOUR_SEED, { keep: 0.8, mode: "test" }).net;
    let avg = 0;
    for (const on of masks(8)) { const k = on.filter(Boolean).length; avg += 0.8 ** k * 0.2 ** (8 - k) * guess(net, 0.4, on, 1).y; }
    expect(avg).toBeCloseTo(guess(net, 0.4, null, 0.8).y, 12);
    for (const x of [0, 0.4, 1]) expect(averageThinned(net, x, 0.8, false)).toBeCloseTo(guess(net, x, null, 0.8).y, 12);
  });
});

describe("the world", () => {
  it("synthetic slides follow the curve, bumped by at most 0.25; the new slides never change", () => {
    for (const [x, y] of [...practiceSlides(TOUR_SEED), ...NEW]) expect(Math.abs(y - truth(x))).toBeLessThanOrEqual(0.25);
    expect(NEW).toHaveLength(40);
    expect(practiceSlides(TOUR_SEED, "many")).toHaveLength(WORLDS.many);
    expect(MODES.map((m) => m.key)).toEqual(["inverted", "test"]);
  });
  it("the same seed gives the same run, masks and all", () => {
    expect(trainRun(9, { keep: 0.65, rounds: 300 }).net).toEqual(trainRun(9, { keep: 0.65, rounds: 300 }).net);
  });
});

describe("the tour's words match the tour's run", () => {
  const plain = trainRun(TOUR_SEED), drop = trainRun(TOUR_SEED, { keep: KEEP.start });
  const f4 = (v) => (v < 0.00005 ? "under 0.0001" : v.toFixed(4));
  it("steps 1–2: without dropout she nails the practice slides and does much worse on the new ones", () => {
    expect(f4(ouch(plain.net, plain.data))).toBe(SAID.p0);
    expect(f4(testOuch(plain))).toBe(SAID.t0);
    expect(testOuch(plain)).toBeGreaterThan(50 * ouch(plain.net, plain.data));
  });
  it("step 4: with dropout her practice ouch goes up and her new-slide ouch goes down", () => {
    expect(f4(ouch(drop.net, drop.data))).toBe(SAID.p8);
    expect(f4(testOuch(drop))).toBe(SAID.t8);
    expect(ouch(drop.net, drop.data)).toBeGreaterThan(ouch(plain.net, plain.data));
    expect(testOuch(drop)).toBeLessThan(testOuch(plain));
  });
  it("step 5: switching off any one whisker hurts the no-dropout guess more than the dropout guess", () => {
    for (let j = 0; j < 8; j++) expect(damage(plain, j)).toBeGreaterThan(damage(drop, j));
  });
  it("step 5: some removals barely matter and some are huge (not every one wrecks the guess)", () => {
    const d = plain.net.w.map((_, j) => damage(plain, j));
    expect(Math.min(...d)).toBeLessThan(0.001);
    expect(Math.max(...d)).toBeGreaterThan(0.3);
  });
  it("step 5: with dropout the whiskers' pushes stay small (and cancel far less)", () => {
    const size = (n) => n.v.reduce((s, v) => s + Math.abs(v), 0);
    expect(size(drop.net)).toBeLessThan(size(plain.net) / 3);
    expect(cancelRatio(plain)).toBeGreaterThan(5 * cancelRatio(drop));
  });
  it("step 7: here keep 0.5 does worse than no dropout, and with 24 slides keep 0.8 does too", () => {
    expect(testOuch(trainRun(TOUR_SEED, { keep: 0.5 }))).toBeGreaterThan(testOuch(plain));
    expect(f4(testOuch(trainRun(TOUR_SEED, { keep: 0.5 })))).toBe(SAID.t5);
    const m0 = trainRun(TOUR_SEED, { world: "many" }), m8 = trainRun(TOUR_SEED, { keep: 0.8, world: "many" });
    expect(testOuch(m8)).toBeGreaterThan(testOuch(m0));
    expect([f4(testOuch(m0)), f4(testOuch(m8))]).toEqual([SAID.m0, SAID.m8]);
  });
  it("step 3: 1 ÷ 0.8 is 1.25, as Siggy says", () => {
    expect(1 / KEEP.start).toBeCloseTo(1.25, 12);
  });
});

describe("the challenge", () => {
  it("starts with no dropout and nothing practiced (no preset solves a part)", () => {
    const st = STEPS.find((s) => s.id === "challenge").set;
    expect(st).toMatchObject({ seed: CHALLENGE_SEED, keep: 1, trained: false });
  });
  it("on its slides some keep on the slider helps and some keep hurts", () => {
    const p = testOuch(fastRun(CHALLENGE_SEED));
    const outcomes = [];
    for (let k = 0.3; k < 0.99; k += 0.05) outcomes.push(testOuch(fastRun(CHALLENGE_SEED, { keep: +k.toFixed(2) })) < p);
    expect(outcomes.some(Boolean)).toBe(true);
    expect(outcomes.some((b) => !b)).toBe(true);
    expect(testOuch(fastRun(CHALLENGE_SEED, { keep: 0.8 }))).toBeLessThan(p);
    expect(testOuch(fastRun(CHALLENGE_SEED, { keep: 0.65 }))).toBeGreaterThan(p);
  });
  it("one whisker hurts the no-dropout guess the most, by a clear margin over the dropout network's", () => {
    const plain = fastRun(CHALLENGE_SEED), drop = fastRun(CHALLENGE_SEED, { keep: 0.8 });
    const d = plain.net.w.map((_, j) => damage(plain, j));
    const worst = d.indexOf(Math.max(...d));
    expect(d.filter((v) => v === d[worst])).toHaveLength(1);
    expect(d[worst]).toBeGreaterThan(10 * Math.max(...drop.net.w.map((_, j) => damage(drop, j))));
  });
});

describe("the counts the page prints", () => {
  it("the fast trainer is the shown code, number for number, in every mode and world", () => {
    for (const o of [{}, { keep: 0.8 }, { keep: 0.5, world: "many" }, { keep: 0.65, mode: "test" }]) {
      expect(fastRun(11, { ...o, rounds: 1500 }).net).toEqual(trainRun(11, { ...o, rounds: 1500 }).net);
    }
  });
  it("stats.json is exactly what stats.js computes (all 320 runs)", () => {
    expect(computeStats()).toEqual(STATS);
  }, 120000);
  it("the story's shape holds: more dropout isn't more help, and more data leaves less to fix", () => {
    const few = STATS.worlds.few, many = STATS.worlds.many;
    expect(few.keep[0.8].helped).toBeGreaterThan(few.keep[0.5].helped);
    expect(many.keep[0.8].helped).toBeLessThan(few.keep[0.8].helped);
    expect(many.keep[0.5].helped).toBeLessThan(STATS.seeds / 2);
    expect(few.worst.sturdier).toBe(STATS.seeds);
    expect(few.cancel.plain).toBeGreaterThan(5 * few.cancel.dropout);
    expect(STATS.rounds).toBe(ROUNDS);
  });
  it("the cancel ratio is about 1 when whiskers agree and large when they cancel", () => {
    const run = { net: { w: [1, 1], b: [0, 0], v: [0.5, 0.5], c: 0 }, testScale: 1 };
    expect(cancelRatio(run)).toBeCloseTo(1, 12);
    const fight = { net: { w: [1, 1.01], b: [0, 0], v: [5, -5], c: 0 }, testScale: 1 };
    expect(cancelRatio(fight)).toBeGreaterThan(50);
    expect(RATE).toBe(0.2);
  });
});

describe("Gemini's review, answered (24 Dec)", () => {
  it("a typical miss is √(2 × ouch): the tour's 0.0199 is about 0.20, and the caption's 0.02 is 0.2", () => {
    const run = trainRun(TOUR_SEED, { keep: 1 });
    const rms = Math.sqrt(NEW.reduce((s, [x, y]) => s + (guess(run.net, x).y - y) ** 2, 0) / NEW.length);
    expect(typicalMiss(testOuch(run))).toBeCloseTo(rms, 12);
    expect(SAID.miss0).toBe(rms.toFixed(2));
    expect(SAID.miss0).toBe("0.20");
    expect(typicalMiss(0.02)).toBeCloseTo(0.2, 12);
  });
  it("step 6: 8,000 rounds of 8 slides is 64,000 turns, each with its own team", () => {
    expect(SAID.turns).toBe("64,000");
    expect(ROUNDS * WORLDS.few).toBe(64000);
  });
  it("the science example: a whisker adding 0.4 adds 0.5 at keep 0.8 when in, 0 when out, 0.4 on average", () => {
    expect(0.4 / 0.8).toBeCloseTo(0.5, 12);
    expect(0.8 * 0.5 + 0.2 * 0).toBeCloseTo(0.4, 12);
  });
  it("the cancel ratio is Σ|vⱼhⱼ| over |Σvⱼhⱼ| (what the page now says it is), summed over 21 strengths", () => {
    const run = trainRun(TOUR_SEED, { keep: 1 });
    let parts = 0, sum = 0;
    for (let k = 0; k <= 20; k++) {
      const g = guess(run.net, k / 20), pushes = g.h.map((h, j) => run.net.v[j] * h);
      parts += pushes.reduce((s, p) => s + Math.abs(p), 0); sum += Math.abs(pushes.reduce((s, p) => s + p, 0));
    }
    expect(cancelRatio(run)).toBeCloseTo(parts / sum, 12);
  });
  it("small is relative: the 2014 data-size network learns about 4 million numbers, Siggy's 25", () => {
    const L = [784, 1024, 1024, 2048, 10];
    const n = L.slice(1).reduce((s, k, i) => s + k * L[i] + k, 0);
    expect((n / 1e6).toFixed(0)).toBe("4");
    const net = fresh(1);
    expect(net.w.length + net.b.length + net.v.length + 1).toBe(25);
  });
  it("whiskers are tanh: what one sends stays between −1 and 1 (so the old '4 and 5' example couldn't be a signal)", () => {
    for (let seed = 1; seed <= 5; seed++) {
      const net = trainRun(seed, { keep: 0.8 }).net;
      for (let k = 0; k <= 20; k++) expect(guess(net, k / 20).h.every((h) => Math.abs(h) < 1)).toBe(true);
    }
  });
});
