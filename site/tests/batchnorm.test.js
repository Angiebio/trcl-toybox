// tests/batchnorm.test.js · the batch-norm maths (widgets/bars/batchnorm.js) and every promise Toy 4.8 makes.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' corrections, checked over every possible batch)
// Philosophical: the page says "average 0 and spread 1 whatever the layers before do", "the next
// gives 4 different answers of 6, then 2, then 1", "your dials become the spread and average", "a
// batch of one always comes out as the shift". Each sentence is a claim about code; each gets a test.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { batchStats, normalize, batchNorm, updateRunning, freshRunning, sigmoid, EPS } from "../src/widgets/bars/batchnorm.js";
import { POOL, NEWCOMER, FIRST_BATCH, START, MOMENTS, RANGES, UNDO_TOL, ONE_MOVE, STORM, BATCH_SIZE, NUDGE, totalOf, totalsOf, baseOf, drawBatch, passOn, nextNeuron, distinct, undone, sd, trainedRunning, TRAINED_BATCHES } from "../src/toys/batchnorm/world.js";
import { STEPS } from "../src/toys/batchnorm/steps.js";
import { GOAL, batchnormGuide } from "../src/toys/batchnorm/guide.js";

const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const variance = (a) => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length; };
const first = FIRST_BATCH.map((i) => POOL[i].base);
const at = (L, idx = FIRST_BATCH) => totalsOf(idx, L);
const apartAt = (L, opts) => nextNeuron(passOn(at(L), opts)).apart;
// every batch of six the pool can make (924 of them): the claims below hold for all of them
const ALL_BATCHES = [];
(function pick(a, s) { if (a.length === 6) { ALL_BATCHES.push(a); return; } for (let i = s; i < POOL.length; i++) pick([...a, i], i + 1); })([], 0);
const onGrid = (v, r) => Math.abs((v - r.min) / r.step - Math.round((v - r.min) / r.step)) < 1e-9 && v >= r.min && v <= r.max;

describe("batchnorm.js", () => {
  it("measures a batch the way the 2015 paper's Algorithm 1 does (variance divided by n)", () => {
    const s = batchStats([1, 2, 3, 6]);
    expect(s.mean).toBeCloseTo(3, 12);
    expect(s.variance).toBeCloseTo((4 + 1 + 0 + 9) / 4, 12);
    expect(() => batchStats([])).toThrow(/at least one/);
  });
  it("steadies a batch to average 0 and spread 1 (to within the tiny epsilon)", () => {
    for (const xs of [first, [5, 9, 7, 8], [-4.5, -4.6, -4.35, -4.9, -5.2, -4.75]]) {
      const y = batchNorm(xs);
      expect(mean(y)).toBeCloseTo(0, 12);
      expect(variance(y)).toBeCloseTo(variance(xs) / (variance(xs) + EPS), 12);
      expect(Math.sqrt(variance(y))).toBeCloseTo(1, 3);
    }
  });
  it("ignores any shift and any positive stretch of the whole batch; a negative stretch flips it", () => {
    const base = batchNorm(first);
    for (const [a, c] of [[2, 3], [0.5, -5], [3, 5.5], [10, 0]]) {
      batchNorm(first.map((x) => a * x + c)).forEach((v, i) => expect(v).toBeCloseTo(base[i], 3));
    }
    batchNorm(first.map((x) => -2 * x)).forEach((v, i) => expect(v).toBeCloseTo(-base[i], 3));
  });
  it("her dials become the passed-on batch's average (shift) and spread (stretch)", () => {
    const y = batchNorm(first, 2, 1);
    expect(mean(y)).toBeCloseTo(1, 12);
    expect(Math.sqrt(variance(y))).toBeCloseTo(2, 3);
  });
  it("stretch = the batch's spread and shift = its average gives back the original totals exactly", () => {
    for (const xs of [first, at(MOMENTS[1]), at(MOMENTS[3])]) {
      const s = batchStats(xs);
      normalize(xs, s, Math.sqrt(s.variance + EPS), s.mean).forEach((v, i) => expect(v).toBeCloseTo(xs[i], 12));
    }
  });
  it("a batch of one always comes out as just the shift, whatever its total", () => {
    for (const x of [-10, -1, 0, 0.4, 7.25]) for (const [g, b] of [[1, 0], [2, 1], [0.3, -4.7]]) {
      expect(batchNorm([x], g, b)[0]).toBe(b);
    }
  });
  it("keeps running averages the PyTorch way: each batch counts for 0.1, spread unbiased, starting at 0 and 1", () => {
    expect(freshRunning()).toEqual({ mean: 0, variance: 1, batches: 0 });
    const s = batchStats([1, 2, 3, 6]);
    const r = updateRunning(freshRunning(), s);
    expect(r.mean).toBeCloseTo(0.9 * 0 + 0.1 * 3, 12);
    expect(r.variance).toBeCloseTo(0.9 * 1 + 0.1 * (s.variance * 4 / 3), 12);
    expect(r.batches).toBe(1);
  });
  it("running averages settle near the whole litter's numbers over many batches (many seeds)", () => {
    const all = POOL.map((p) => p.base), popMean = mean(all);
    let r = freshRunning();
    for (let s = 1; s <= 400; s++) r = updateRunning(r, batchStats(drawBatch(s).map((i) => POOL[i].base)));
    expect(Math.abs(r.mean - popMean)).toBeLessThan(0.15);
    expect(Math.abs(Math.sqrt(r.variance) - Math.sqrt(variance(all)))).toBeLessThan(0.2);
  });
  it("the sigmoid is the next neuron's S", () => {
    expect(sigmoid(0)).toBe(0.5);
    expect(sigmoid(5.3)).toBeGreaterThan(0.995);
  });
});

describe("the world and what the page says about it", () => {
  it("draws seeded batches of six different things", () => {
    for (let s = 1; s <= 30; s++) {
      const b = drawBatch(s);
      expect(b).toHaveLength(BATCH_SIZE);
      expect(new Set(b).size).toBe(BATCH_SIZE);
      expect(drawBatch(s)).toEqual(b);
    }
    expect(drawBatch(1)).not.toEqual(drawBatch(2));
  });
  it("at the start, the next neuron tells all six apart, before any training", () => {
    expect(apartAt(START, { steady: false })).toBe(6);
  });
  it("as the layers before her learn, her answers pile up: 4, 2, 1, 6, 1, 5 different of 6 (the guide and page print these)", () => {
    expect(MOMENTS.map((m) => apartAt(m, { steady: false }))).toEqual([4, 2, 1, 6, 1, 5]);
    expect(apartAt(MOMENTS[0], { steady: false })).toBeLessThan(6); // step 1: "pile up on a flat end"
  });
  it("steadied (stretch 1, shift 0), six different answers at every moment; the steadied totals barely move", () => {
    const ref = passOn(at(START), { steady: true });
    for (const m of MOMENTS) {
      expect(apartAt(m, { steady: true })).toBe(6);
      // the shift and stretch cancel; only the small reshuffle comes through ("barely moved")
      passOn(at(m), { steady: true }).forEach((v, i) => expect(Math.abs(v - ref[i])).toBeLessThan(0.2));
    }
    expect(MOMENTS.some((m) => passOn(at(m), { steady: true }).some((v, i) => Math.abs(v - ref[i]) > 0.02))).toBe(true); // …but it does come through
  });
  it("the training moments shift and stretch everything (positively) and reshuffle each thing a little", () => {
    for (const m of MOMENTS) {
      expect(m.stretch).toBeGreaterThan(0);
      expect(m.nudges).toHaveLength(POOL.length + 1);
      for (const n of m.nudges) expect(Math.abs(n)).toBeLessThanOrEqual(NUDGE);
    }
    expect(START.nudges.every((n) => n === 0)).toBe(true);
    // the pool's bases sit 0.2 apart, so a reshuffle of at most NUDGE each can't close a gap
    const b = POOL.map((p) => p.base).sort((x, y) => x - y);
    for (let i = 1; i < b.length; i++) expect(b[i] - b[i - 1]).toBeGreaterThan(2 * NUDGE + 0.1);
  });
  it("storm, checked over all 924 batches: steadied, every moment gives six different answers; unsteadied, no run of three presses does", () => {
    expect(ALL_BATCHES).toHaveLength(924);
    for (const idx of ALL_BATCHES) {
      const ok = MOMENTS.map((m) => { const t = at(m, idx); return nextNeuron(t).apart === distinct(t); });
      for (let k = 0; k < MOMENTS.length; k++) {
        expect([0, 1, 2].every((j) => ok[(k + j) % MOMENTS.length]), `batch ${idx}, from moment ${k}`).toBe(false);
      }
      for (const L of [START, ...MOMENTS]) expect(nextNeuron(passOn(at(L, idx), { steady: true })).apart).toBe(6);
    }
    expect(STORM).toBe(3);
  });
  it("undo: reachable on the sliders' grid for every batch at every moment, within the tolerance", () => {
    for (const idx of ALL_BATCHES) {
      for (const L of [START, ...MOMENTS]) {
        const t = at(L, idx), st = batchStats(t);
        const g = Math.round(Math.sqrt(st.variance) / RANGES.gamma.step) * RANGES.gamma.step;
        const b = Math.round(st.mean / RANGES.beta.step) * RANGES.beta.step;
        expect(g).toBeLessThanOrEqual(RANGES.gamma.max);
        expect(Math.abs(b)).toBeLessThanOrEqual(RANGES.beta.max);
        expect(undone(t, passOn(t, { steady: true, gamma: g, beta: b })), `batch ${idx}`).toBe(true);
      }
    }
    // even the widest batch the ruler allows (three at -10, three at +10: spread 10)
    const wide = [-10, -10, -10, 10, 10, 10];
    expect(undone(wide, passOn(wide, { steady: true, gamma: RANGES.gamma.max, beta: 0 }))).toBe(true);
  });
  it("undo can't be won by swapping the dials at the start: the first batch's spread and average differ", () => {
    const t = at(START), st = batchStats(t);
    const g = Math.round(st.mean * 10) / 10, b = Math.round(sd(st) * 10) / 10;
    expect(Math.abs(sd(st) - st.mean)).toBeGreaterThan(0.15);
    expect(undone(t, passOn(t, { steady: true, gamma: g, beta: b }))).toBe(false);
  });
  it("one pair of dials undoes one batch, not every batch", () => {
    const a = at(START), sa = batchStats(a);
    const g = Math.sqrt(sa.variance + 1e-5), b = sa.mean;
    expect(undone(a, passOn(a, { steady: true, gamma: g, beta: b }))).toBe(true);
    const other = at(START, drawBatch(3));
    expect(undone(other, passOn(other, { steady: true, gamma: g, beta: b }))).toBe(false);
  });
  it("one at a time: impossible with 'this one alone', easy with the running averages", () => {
    const run = trainedRunning();
    expect(run.batches).toBe(TRAINED_BATCHES);
    const alone = [-3, 0, 3].map((x) => sigmoid(passOn([x], { steady: true })[0]));
    expect(Math.max(...alone) - Math.min(...alone)).toBe(0);
    const withRun = [-2, 2].map((x) => sigmoid(normalize([x], run)[0]));
    expect(withRun[1] - withRun[0]).toBeGreaterThan(ONE_MOVE);
  });
  it("turns a dragged total back into a base, and keeps totals on the bar", () => {
    for (const L of MOMENTS) for (const i of [0, 5, 12]) expect(totalOf(baseOf(2.5, L, i), L, i)).toBeCloseTo(2.5, 12);
    expect(totalOf(100, START, 0)).toBe(RANGES.total.max);
  });
});

describe("the tour and the challenge", () => {
  it("no tour preset solves a challenge item", () => {
    for (const st of STEPS) {
      expect(st.set?.reset, st.id).toBe(true); // every step starts from the first batch at the start
      const t = at(START);
      // undo: the preset dials (1, 0) don't give back her totals, steady or not
      expect(undone(t, passOn(t, { steady: true }))).toBe(false);
    }
    expect(STEPS.at(-1).set.steady).toBeUndefined(); // the challenge starts with steadying off
  });
  it("step 2 says average 0 and spread 1 (true to two decimals); step 4 asks for stretch 2 and shift 1, on the sliders", () => {
    const y = passOn(at(MOMENTS[2]), { steady: true });
    expect(mean(y).toFixed(2).replace("-", "")).toBe("0.00");
    expect(Math.sqrt(variance(y)).toFixed(2)).toBe("1.00");
    expect(STEPS.find((s) => s.id === "steady").say).toMatch(/average of 0 and a spread of 1/);
    const dials = STEPS.find((s) => s.id === "dials");
    expect(dials.task).toMatch(/stretch to 2 and the shift to 1/);
    expect(onGrid(2, RANGES.gamma) && onGrid(1, RANGES.beta) && onGrid(1, RANGES.gamma) && onGrid(0, RANGES.beta)).toBe(true);
  });
  it("step 1's ask is the goal's first move, and the button says exactly that", () => {
    const page = readFileSync(new URL("../src/pages/batchnorm.astro", import.meta.url), "utf8");
    expect(GOAL).toContain("The layers before her learn");
    expect(STEPS[0].task).toContain("The layers before her learn");
    expect(page).toContain(">The layers before her learn</button>");
    expect(page).toContain("goal={GOAL}");
  });
  it("the AI-helper guide describes this page: its goal, its tour, its newcomer", () => {
    const g = batchnormGuide("// code");
    expect(g.goal).toContain(GOAL);
    expect(g.steps).toBe(STEPS);
    expect(g.world).toContain(NEWCOMER.label);
    expect(g.world).toContain("4, 2, 1, 6, 1, 5");
    expect(g.goal).not.toMatch(/next neuron/);
    expect(g.toy.slug).toBe("batchnorm");
  });
  it("the tour has 5 to 8 steps, each with words to say and something to try", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) { expect(s.say.length).toBeGreaterThan(40); expect(s.task.length).toBeGreaterThan(20); }
  });
});
