// tests/init.test.js · Toy 2.7, "Don't Start as Twins": every promise the page and its guide make.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/init-gemini/): why three things land on 0.67 (pooled, 2/3), the flat-end comparison
//   group, the Glorot slope argument's direction, the two-player clue, and the plateau grid.
// Philosophical: the page says "twins stay twins, forever" and "one nudge is enough". Forever can't
// be tested, but its reason can (identical numbers in, identical numbers out, exactly), and "one
// nudge" is tested for every number it could be.

import { describe, expect, it } from "vitest";
import { twins, random, glorot, twinGap, trainStep, dice } from "../src/toys/init/init.js";
import { THINGS, RATE, BATCH, PATIENCE, TOUR, GLOROT, judge, rightCount, flatAnswers, changes, clone, numbers } from "../src/toys/init/world.js";
import { spreadStats, solveWithin, flat, unflat, fastStep, trainOn } from "../src/toys/init/stats.js";
import { STEPS, SAID } from "../src/toys/init/steps.js";
import STATS from "../src/toys/init/stats.json";
import { backward, step } from "../src/widgets/net/backprop.js";

const trainN = (net, n) => { for (let i = 0; i < n; i++) net = trainStep(net, THINGS, RATE).net; return net; };
const HELPER_NUMBERS = ["a1", "a2", "b1", "b2", "ma", "mb", "va", "vb"];
const nudged = (net, k, by) => { const f = flat(net); f[k] += by; return unflat(f); };

describe("the starts", () => {
  it("twins: every pull the same, every mood 0, and a twin gap of exactly 0", () => {
    for (const v of [0.1, 0.5, 1, 2]) {
      const n = twins(v);
      expect(numbers(n)).toEqual([v, v, v, v, 0, 0, v, v, 0]);
      expect(twinGap(n)).toBe(0);
    }
  });
  it("random: pulls within ±spread, moods 0, the same seed always rolls the same start", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const n = random([1.5, 0.7], seed);
      const [h, o] = n;
      expect([...h.pull.flat()].every((w) => Math.abs(w) <= 1.5)).toBe(true);
      expect(o.pull[0].every((w) => Math.abs(w) <= 0.7)).toBe(true);
      expect([...h.mood, ...o.mood]).toEqual([0, 0, 0]);
      expect(numbers(random([1.5, 0.7], seed))).toEqual(numbers(n));
    }
    expect(numbers(random(1, 1))).not.toEqual(numbers(random(1, 2)));
  });
  it("Glorot's spreads are √(6/(2+2)) ≈ 1.22 and √(6/(2+1)) ≈ 1.41, as the page prints", () => {
    expect(GLOROT[0]).toBeCloseTo(Math.sqrt(1.5), 12);
    expect(GLOROT[1]).toBeCloseTo(Math.sqrt(2), 12);
    expect(GLOROT.map((g) => g.toFixed(2))).toEqual(["1.22", "1.41"]);
    expect(glorot(2, 2)).toBe(GLOROT[0]);
  });
  it("the dice give numbers in [0, 1) and repeat for a seed", () => {
    const a = dice(7), b = dice(7);
    for (let i = 0; i < 100; i++) { const x = a(); expect(x).toBe(b()); expect(x >= 0 && x < 1).toBe(true); }
  });
});

describe("trainStep is backprop's blame added over the four things, then one step", () => {
  it("matches summing the widget's backward() by hand", () => {
    const n = random(2, 11);
    const r = trainStep(n, THINGS, RATE);
    const bs = THINGS.map((t) => backward(n, t.clues, [t.want]));
    const sum = { blamePull: bs[0].blamePull.map((L, l) => L.map((row, j) => row.map((_, i) => bs.reduce((s, b) => s + b.blamePull[l][j][i], 0)))), blameMood: bs[0].blameMood.map((L, l) => L.map((_, j) => bs.reduce((s, b) => s + b.blameMood[l][j], 0))) };
    expect(r.ouch).toBeCloseTo(bs.reduce((s, b) => s + b.loss, 0), 14);
    expect(numbers(r.net).map((v) => +v.toFixed(12))).toEqual(numbers(step(n, sum, RATE)).map((v) => +v.toFixed(12)));
  });
  it("lowers the ouch from a twin start (a twin start doesn't stop all learning)", () => {
    const n = twins(0.5);
    expect(trainStep(trainN(n, PATIENCE), THINGS, RATE).ouch).toBeLessThan(trainStep(n, THINGS, RATE).ouch);
  });
});

describe("twins stay twins", () => {
  it("for every shared value on the slider, 2,000 steps keep the twin gap at exactly 0 and at most 3 of 4 right", () => {
    for (let k = 1; k <= 20; k++) {
      const v = k / 10;
      const n = trainN(twins(v), PATIENCE);
      expect(twinGap(n)).toBe(0);
      expect(rightCount(n)).toBeLessThanOrEqual(3);
    }
  });
  it("from the tour's twin start, 20,000 steps never get all four (the fast trainer, checked equal below)", () => {
    const r = solveWithin(twins(TOUR.twins), 20000);
    expect(r.at).toBe(null);
    expect(twinGap(r.net)).toBe(0);
  });
  it("any twin network can get at most 3 of 4: its fun region is one side of one straight line", () => {
    const roll = dice(99);
    for (let trial = 0; trial < 3000; trial++) {
      const u = () => (roll() * 2 - 1) * 10;
      const a = [u(), u()], m = u(), v = u();
      const n = [{ pull: [a, [...a]], mood: [m, m], bend: "sigmoid" }, { pull: [[v, v]], mood: [u()], bend: "sigmoid" }];
      expect(rightCount(n)).toBeLessThanOrEqual(3);
    }
  });
  it("learning from a few things at a time (mini-batches) doesn't break the tie", () => {
    const roll = dice(5);
    let n = twins(0.7);
    for (let s = 0; s < 1500; s++) {
      const batch = THINGS.filter(() => roll() < 0.5);
      if (batch.length) n = trainStep(n, batch, RATE).net;
    }
    expect(twinGap(n)).toBe(0);
  });
  it("randomness that differs between helpers does (dropout: one step with helper B switched off for one thing)", () => {
    const n = twins(0.5);
    // the vacuum's blame with helper B dropped: its answer counts as 0, so it gets no blame
    const masked = [n[0], { ...n[1], pull: [[n[1].pull[0][0], 0]] }];
    const b = backward(masked, THINGS[3].clues, [0]);
    b.blamePull[1][0][1] = 0; b.blamePull[0][1] = [0, 0]; b.blameMood[0][1] = 0;
    const after = step(n, b, RATE);
    expect(twinGap(after)).toBeGreaterThan(0);
  });
  it("changing Siggy's own mood leaves them twins (it belongs to neither helper)", () => {
    for (const by of [-1, -0.05, 0.05, 0.3, 2]) {
      const n = trainN(nudged(twins(0.5), "c", by), PATIENCE);
      expect(twinGap(n)).toBe(0);
      expect(rightCount(n)).toBeLessThanOrEqual(3);
    }
  });
  it("all zeros: every blame is exactly 0, so nothing moves (the page's science section)", () => {
    const r = trainStep(twins(0), THINGS, RATE);
    expect([...r.blame.blamePull.flat(2), ...r.blame.blameMood.flat()].every((g) => g === 0)).toBe(true);
    expect(numbers(r.net)).toEqual(numbers(twins(0)));
  });
});

describe("the challenge", () => {
  it("one number: every helper number nudged by ±0.05 from the twin start gets all four within one Train press (500 steps)", () => {
    for (const k of HELPER_NUMBERS) for (const by of [-0.05, 0.05]) {
      const r = solveWithin(nudged(twins(TOUR.twins), k, by), BATCH);
      expect(r.at, `${k} ${by}`).not.toBe(null);
    }
  });
  it("bigger nudges of ±0.1 and ±0.2 work too, on every helper number", () => {
    for (const k of HELPER_NUMBERS) for (const by of [-0.2, -0.1, 0.1, 0.2]) {
      expect(solveWithin(nudged(twins(TOUR.twins), k, by), PATIENCE).at, `${k} ${by}`).not.toBe(null);
    }
  });
  it("a nudge after the twins have settled on their plateau doesn't get out within 5,000 steps (the guide's warning)", () => {
    const plateau = trainN(twins(TOUR.twins), PATIENCE);
    for (const k of ["a1", "ma", "va"]) for (const by of [-0.5, -0.05, 0.05, 0.5]) {
      expect(solveWithin(nudged(plateau, k, by), 5000).at, `${k} ${by}`).toBe(null);
    }
  });
  it("copying helper A into helper B after a solve makes twins that stay twins, at 3 of 4 or fewer", () => {
    const solved = solveWithin(random(TOUR.random.spread, TOUR.random.seed)).net;
    expect(rightCount(solved)).toBe(4);
    const n = clone(solved);
    n[0].pull[1] = [...n[0].pull[0]]; n[0].mood[1] = n[0].mood[0]; n[1].pull[0][1] = n[1].pull[0][0];
    const after = trainN(n, BATCH);
    expect(twinGap(after)).toBe(0);
    expect(rightCount(after)).toBeLessThanOrEqual(3);
  });
  it("changes() finds exactly the one number that differs, by how much", () => {
    const n = nudged(twins(0.5), "va", 0.05);
    const d = changes(twins(0.5), n);
    expect(d).toHaveLength(1);
    expect(d[0].name).toBe("A → Siggy");
    expect(d[0].by).toBeCloseTo(0.05, 12);
    expect(changes(twins(0.5), twins(0.5))).toHaveLength(0);
  });
  it("no tour step's start is one helper number away from twins (no preset solves part 1 or 2)", () => {
    for (const st of STEPS) {
      const s = st.set;
      const n = s.start === "twins" ? twins(s.value) : s.start === "glorot" ? random(GLOROT, s.seed) : random(s.spread, s.seed);
      const d = changes(twins(TOUR.twins), n);
      expect(d.length === 1, st.id).toBe(false);
    }
  });
});

describe("the tour's words match the tour's numbers", () => {
  it("step 1–2: twins reach 3 of 4 and call the vacuum fun at 0.67", () => {
    const n = trainN(twins(TOUR.twins), PATIENCE);
    expect(rightCount(n)).toBe(SAID.twinRight);
    expect(SAID.twinRight).toBe(3);
    const vac = judge(n).find((r) => r.key === "vacuum");
    expect(vac.right).toBe(false);
    expect(vac.score.toFixed(2)).toBe(SAID.vacuum);
  });
  it("step 4: the tour's random start gets all four within one Train press", () => {
    const r = solveWithin(random(TOUR.random.spread, TOUR.random.seed));
    expect(r.at).toBe(SAID.rndAt);
    expect(r.at).toBeLessThanOrEqual(BATCH);
  });
  it("step 5: the tiny start's helpers differ by at most 0.03 and it isn't solved within 2,000 steps", () => {
    const n = random(TOUR.small.spread, TOUR.small.seed);
    expect(twinGap(n).toFixed(2)).toBe(SAID.smallGap);
    expect(SAID.smallGap).toBe("0.03");
    expect(solveWithin(n).at).toBe(null);
  });
  it("step 6: the big start has 5 of 8 helper answers on a flat end and isn't solved within 2,000 steps", () => {
    const n = random(TOUR.big.spread, TOUR.big.seed);
    expect(flatAnswers(n)).toBe(5);
    expect(SAID.bigFlat).toBe(5);
    expect(solveWithin(n).at).toBe(null);
  });
  it("step 7: Glorot's start with dice roll 1 gets all four (so the step's first try succeeds)", () => {
    expect(solveWithin(random(GLOROT, 1)).at).not.toBe(null);
  });
  it("a flat end means the S's slope is under 0.01: |total| above about 4.6", () => {
    const n = [{ pull: [[4.7, 0], [4.5, 0]], mood: [0, 0], bend: "sigmoid" }, { pull: [[1, 1]], mood: [0], bend: "sigmoid" }];
    // the feather and the vacuum put helper A at 4.7 (flat) and helper B at 4.5 (not quite)
    expect(flatAnswers(n)).toBe(2);
  });
});

describe("the counts the page prints", () => {
  it("the fast trainer is the shown code, step for step (same solve step, same numbers)", () => {
    for (const [s, seed] of [[0.5, 3], [1, 1], [8, 7], [2, 19], [GLOROT, 4]]) {
      let n = random(s, seed), at = null;
      for (let t = 1; t <= PATIENCE; t++) { n = trainStep(n, THINGS, RATE).net; if (rightCount(n) === 4) { at = t; break; } }
      const f = solveWithin(random(s, seed));
      expect(f.at).toBe(at);
      expect(numbers(f.net)).toEqual(numbers(n));
    }
    const a = flat(twins(0.5)); fastStep(a);
    expect(numbers(unflat(a))).toEqual(numbers(trainStep(twins(0.5), THINGS, RATE).net));
  });
  it("stats.json is exactly what stats.js computes", () => {
    expect(spreadStats()).toEqual(STATS);
  });
  it("every unfinished spread-8 start ended with at least 4 of 8 helper answers on a flat end (step 6's note)", () => {
    const r8 = STATS.spreads.find((r) => r.spread === 8);
    expect(r8.stuckFlat).toBe(STATS.seeds - r8.solved);
    expect(SAID.bigStuckFlat).toBe(SAID.bigStuck);
  });
  it("no unfinished tiny start (spread 0.1) had a single helper answer on a flat end (the science section)", () => {
    let unfinished = 0;
    for (let seed = 1; seed <= STATS.seeds; seed++) {
      const r = solveWithin(random(0.1, seed));
      if (r.at) continue;
      unfinished++;
      expect(flatAnswers(r.net), `seed ${seed}`).toBe(0);
    }
    expect(unfinished).toBe(STATS.seeds - STATS.spreads.find((r) => r.spread === 0.1).solved);
  });
  it("the shape of the story holds: twins never, tiny rarely, middling usually, big less often", () => {
    const by = Object.fromEntries(STATS.spreads.map((r) => [r.spread, r.solved]));
    expect(by[0.1]).toBeLessThan(by[0.5] / 4);
    expect(by[0.5]).toBeGreaterThan(STATS.seeds * 0.8);
    expect(by[8]).toBeLessThan(by[0.5] / 2);
    expect(STATS.spreads.find((r) => r.spread === 8).median).toBeLessThan(STATS.spreads.find((r) => r.spread === 0.5).median);
  });
});

describe("Gemini's review, answered (24 Dec)", () => {
  const fastN = (net, n) => { const f = flat(net); for (let i = 0; i < n; i++) fastStep(f); return unflat(f); };
  it("three things land on 0.67 because the twins can't tell them apart: helpers near 1, Siggy's score their average, 2/3", () => {
    const rows = judge(fastN(twins(TOUR.twins), PATIENCE));
    const three = rows.filter((r) => r.key !== "sock");
    for (const r of three) {
      expect(r.helpers.every((h) => h > 0.99), r.key).toBe(true);
      expect(Math.abs(r.score - 2 / 3), r.key).toBeLessThan(0.002);
      expect(r.score.toFixed(2)).toBe(SAID.vacuum);
    }
    // the mean of the three targets (1, 1, 0) is the single score with the smallest squared misses
    const sq = (o) => three.reduce((s, r) => s + (o - r.want) ** 2, 0);
    for (const o of [0.6, 0.65, 0.66, 0.67, 0.7]) expect(sq(2 / 3)).toBeLessThanOrEqual(sq(o));
  });
  it("twins with unequal positive clue pulls find the same cut (0.67 on three); mixed signs find a 1/3 cut; none gets four", () => {
    const tw = (p, q) => [{ pull: [[p, q], [p, q]], mood: [0, 0], bend: "sigmoid" }, { pull: [[0.5, 0.5]], mood: [0], bend: "sigmoid" }];
    for (const [p, q] of [[0.4, 0.6], [0.3, 0.9], [1, 0.2]]) {
      const rows = judge(fastN(tw(p, q), PATIENCE));
      for (const r of rows.filter((x) => x.key !== "sock")) expect(r.score.toFixed(2), `${p},${q} ${r.key}`).toBe("0.67");
    }
    const mixed = judge(fastN(tw(-0.5, 0.8), PATIENCE));
    expect(mixed.filter((r) => r.score.toFixed(2) === "0.33")).toHaveLength(3);
    expect(mixed.filter((r) => r.right)).toHaveLength(3);
  });
  it("the comparison group: of the spread-8 starts that finished, trained on to 2,000 steps, under half ended with half their answers flat", () => {
    const r8 = STATS.spreads.find((r) => r.spread === 8);
    expect(SAID.bigDone).toBe(r8.solved);
    expect(SAID.bigDoneFlat).toBe(r8.doneFlat);
    expect(r8.doneFlat * 2).toBeLessThan(r8.solved);
    expect(r8.doneFlat).toBe(6);
    // trainOn really lands on step 2,000: same numbers as training the shown code straight through
    const n = random(8, 1), r = solveWithin(n);
    expect(r.at).not.toBe(null);
    expect(numbers(trainOn(r.net, r.at))).toEqual(numbers(fastN(n, PATIENCE)));
  });
  it("Glorot: a gentler slope asks for a WIDER spread (×4, from the variance sum), and wider did worse here", () => {
    // in the S's straight middle a change in the total comes out × σ′(0) = 1/4; keeping the size of a
    // signal through n inputs needs n · Var(w) · σ′(0)² = 1, so the spread grows by 1/σ′(0) = 4
    const slope = 0.25;
    expect(1 / slope).toBe(4);
    expect((4 * GLOROT[0]).toFixed(1)).toBe("4.9");
    expect((4 * GLOROT[1]).toFixed(1)).toBe("5.7");
    const by = Object.fromEntries(STATS.spreads.map((r) => [r.spread, r.solved]));
    expect(by[4]).toBe(SAID.wideSolved);
    expect(by[4]).toBeLessThan(STATS.glorot.solved);
    expect(by[8]).toBeLessThan(STATS.glorot.solved);
    expect(by[0.5]).toBeGreaterThan(STATS.glorot.solved);
  });
  it("the two-player clue: big starts with four or more flat answers finished far less often than those with none or one", () => {
    const c = STATS.clue;
    expect(c.many + c.few).toBeLessThanOrEqual(STATS.seeds);
    expect(c.manyDone / c.many).toBeLessThan(c.fewDone / c.few / 2);
  });
  it("after the twin plateau, no single change to any helper number (±0.05, and ±0.5 to ±8 by 0.5) gets out within 2,000 steps", () => {
    const plateau = fastN(twins(TOUR.twins), PATIENCE);
    const sizes = [-0.05, 0.05];
    for (let k = 1; k <= 16; k++) sizes.push(k / 2, -k / 2);
    for (const key of HELPER_NUMBERS) for (const by of sizes) {
      expect(solveWithin(nudged(plateau, key, by), PATIENCE).at, `${key} ${by}`).toBe(null);
    }
  });
  it("the guide's caveat: only a cut of 5.5 or more to a helper's pull out to Siggy gets out within 20,000 steps, after 3,900 or more", () => {
    const plateau = fastN(twins(TOUR.twins), PATIENCE);
    for (const key of ["va", "vb"]) {
      const out = solveWithin(nudged(plateau, key, -5.5), 20000).at, far = solveWithin(nudged(plateau, key, -8), 20000).at;
      expect(out).not.toBe(null); expect(far).not.toBe(null);
      expect(Math.min(out, far)).toBeGreaterThan(3900);
      expect(solveWithin(nudged(plateau, key, -5), 20000).at).toBe(null);
    }
  });
});
