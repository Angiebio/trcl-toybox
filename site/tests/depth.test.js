// tests/depth.test.js · the math and the promises behind Toy 4.1, "Why Go Deep?".
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
// Philosophical: the page says "every fold doubles", "one wide layer needs a neuron for every
// straight piece", "20 against 1,024" and "jiggle no. 1 left 35". Each is a claim, so each is a
// test, and the strongest ones are counted over every case rather than spot-checked.

import { describe, expect, it } from "vitest";
import { relu, tent, stack, run, wide } from "../src/toys/depth/fold.js";
import { at, bend, census, miss, mix, netLine, strip, tidy, wideLine } from "../src/toys/depth/pieces.js";
import {
  BILL, CHALLENGE, MAX_FOLDS, PEGS, SURVEY_N, TARGETS, deepCount, jiggle, jiggledLine, judgeChallenge, judgeGuess,
  judgeWide, newProgress, survey, wideNeeds, widePlan, zigzag,
} from "../src/toys/depth/world.js";
import { STEPS } from "../src/toys/depth/steps.js";
import { foldFrame, yRange } from "../src/toys/depth/view.js";
import { depthGuide, GOAL, BLURB } from "../src/toys/depth/guide.js";
import { seeded, gauss } from "../src/widgets/fit/rng.js";
import foldSrc from "../src/toys/depth/fold.js?raw";

const compose = (k) => (x) => { let a = x; for (let i = 0; i < k; i++) a = tent(a); return a; };
const spots = Array.from({ length: 1001 }, (_, i) => i / 1000);

describe("the tent and the stack (fold.js)", () => {
  it("one fold is a tent: up from 0 to 1 at slope 2, then back down", () => {
    expect(tent(0)).toBe(0); expect(tent(0.25)).toBe(0.5); expect(tent(0.5)).toBe(1); expect(tent(0.75)).toBe(0.5); expect(tent(1)).toBe(0);
    for (const x of spots) expect(tent(x)).toBeCloseTo(x <= 0.5 ? 2 * x : 2 - 2 * x, 12);
  });
  it("the stack, run as a real network, is the tent applied again and again", () => {
    for (let k = 0; k <= MAX_FOLDS; k++) {
      const net = stack(k), f = compose(k);
      expect(net.layers.length).toBe(k);
      for (const L of net.layers) expect(L.pull.length).toBe(2); // two neurons a fold
      for (const x of spots) expect(run(net, x)).toBeCloseTo(f(x), 9);
    }
  });
  it("the page's code stays readable: lines under 72 characters", () => {
    for (const line of foldSrc.split("\n")) expect(line.length).toBeLessThanOrEqual(72);
  });
});

describe("the exact lines (pieces.js) agree with the network spot by spot", () => {
  it("netLine matches run() everywhere, at 1,001 spots and at every corner", () => {
    for (const k of [0, 1, 2, 3, 5, 8, 10]) {
      const line = netLine(stack(k));
      for (const x of [...spots, ...line.xs]) expect(at(line, x)).toBeCloseTo(run(stack(k), x), 9);
    }
  });
  it("so do jiggled networks", () => {
    for (const seed of [1, 2, 7]) {
      const net = jiggle(stack(6), seed), line = netLine(net);
      for (const x of spots) expect(at(line, x)).toBeCloseTo(run(net, x), 9);
    }
  });
  it("bend() adds a corner where a line crosses zero, and tidy() drops corners that aren't", () => {
    const l = bend(mix([strip()], [2], -1)); // relu(2x - 1)
    expect(l.xs).toEqual([0, 0.5, 1]);
    expect(l.ys).toEqual([0, 0, 1]);
    expect(tidy({ xs: [0, 0.25, 0.5, 1], ys: [0, 0.25, 0.5, 1] }).xs).toEqual([0, 1]);
  });
});

describe("every fold doubles (the counts the page and the bill print)", () => {
  it("k folds: 2^(k−1) teeth, 2^k straight pieces, 2^k − 1 corners at the multiples of 1/2^k", () => {
    for (let k = 0; k <= MAX_FOLDS; k++) {
      const c = census(zigzag(k));
      expect(c.pieces).toBe(2 ** k);
      expect(c.corners).toBe(2 ** k - 1);
      expect(c.teeth).toBe(k === 0 ? 0 : 2 ** (k - 1));
      expect(c.corner).toEqual(Array.from({ length: 2 ** k - 1 }, (_, j) => (j + 1) / 2 ** k)); // exact, no rounding
    }
  });
  it("its slopes are ±2^k and its answers at the corners are exactly 0 or 1", () => {
    for (let k = 1; k <= MAX_FOLDS; k++) {
      const { xs, ys } = zigzag(k);
      for (let i = 0; i + 1 < xs.length; i++) expect(Math.abs((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]))).toBe(2 ** k);
      for (const y of ys) expect(y === 0 || y === 1).toBe(true);
    }
  });
  it("the bill: 2 neurons a fold stacked, 2^k for one wide layer; tied at 1 and 2 folds, then the stack wins", () => {
    expect(BILL.length).toBe(MAX_FOLDS);
    for (const b of BILL) {
      expect(b.deep).toBe(2 * b.folds);
      expect(b.pieces).toBe(2 ** b.folds);
      expect(b.wide).toBe(b.pieces);
      expect(b.deep < b.wide).toBe(b.folds >= 3);
    }
    expect([BILL[0].deep, BILL[0].wide, BILL[1].deep, BILL[1].wide, BILL[2].deep, BILL[2].wide]).toEqual([2, 2, 4, 4, 6, 8]);
    expect([BILL[9].deep, BILL[9].wide, BILL[9].teeth]).toEqual([20, 1024, 512]);
  });
  it("the fold animation starts at the old zigzag and lands exactly on the new one", () => {
    for (let k = 0; k < 6; k++) {
      const from = zigzag(k), to = zigzag(k + 1);
      for (const [x, y] of foldFrame(from, 0)) expect(y).toBeCloseTo(at(from, x), 12);
      for (const [x, y] of foldFrame(from, 1)) expect(y).toBeCloseTo(at(to, x), 12);
      // and every new corner is a point of the frame, so no frame cuts a corner
      const fx = foldFrame(from, 0.7).map(([x]) => x);
      for (const c of census(to).corner) expect(fx.some((x) => Math.abs(x - c) < 1e-12)).toBe(true);
    }
  });
});

describe("one wide layer pays a neuron for every straight piece", () => {
  it("m neurons side by side never make more than m + 1 straight pieces (2,000 random wide layers)", () => {
    const rand = seeded(41);
    for (let trial = 0; trial < 2000; trial++) {
      const m = 1 + Math.floor(rand() * 12);
      const parts = [], pulls = [];
      for (let i = 0; i < m; i++) {
        const w = 3 * gauss(rand), b = 2 * gauss(rand);
        parts.push(bend(mix([strip()], [w], b))); // any ReLU(w·x + b), facing either way
        pulls.push(gauss(rand));
      }
      expect(census(mix(parts, pulls, gauss(rand))).pieces).toBeLessThanOrEqual(m + 1);
    }
  });
  it("the proof's last step, counted: one neuron per corner can never start the climb at slope 2^k", () => {
    for (let k = 1; k <= 4; k++) {
      const corners = 2 ** k - 1;
      let ways = 0;
      for (let mask = 0; mask < 2 ** corners; mask++) {
        let slope0 = 0;
        for (let j = 0; j < corners; j++) if ((mask >> j) & 1) slope0 -= (j % 2 === 0 ? -1 : 1) * 2 ** (k + 1);
        if (slope0 === 2 ** k) ways++;
      }
      expect(ways).toBe(0);
    }
  });
  it("and 2^k neurons do copy the k-fold zigzag exactly, at every fold count", () => {
    for (let k = 1; k <= MAX_FOLDS; k++) {
      const neurons = [{ at: 0, pull: 2 ** k }];
      for (let j = 1; j < 2 ** k; j++) neurons.push({ at: j / 2 ** k, pull: (j % 2 ? -1 : 1) * 2 ** (k + 1) });
      expect(neurons.length).toBe(wideNeeds(k));
      expect(miss(wideLine(neurons), zigzag(k))).toBeLessThan(1e-9); // a thousand pulls of size 2^11: rounding dust only
      for (const x of [0.1, 0.37, 0.9]) expect(wide(neurons, x)).toBeCloseTo(compose(k)(x), 9);
    }
  });
  it("the builder: every one of the 256 peg choices tried; the fewest that copy are unique", () => {
    const fewest = {};
    for (const t of TARGETS) {
      const ways = [];
      for (let m = 0; m < 256; m++) {
        const on = PEGS.map((_, j) => Boolean((m >> j) & 1));
        if (judgeWide(on, t).copied) ways.push(on);
      }
      const k = Math.min(...ways.map((w) => w.filter(Boolean).length));
      fewest[t] = ways.filter((w) => w.filter(Boolean).length === k).map((w) => w.map(Number).join(""));
      expect(k).toBe(wideNeeds(t));
    }
    expect(fewest).toEqual({ 1: ["10001000"], 2: ["10101010"], 3: ["11111111"] });
  });
  it("a neuron on a straight stretch gets a pull of exactly 0; no neuron at 0 means a flat start", () => {
    const r = judgeWide([true, false, true, false, true, false, false, false], 1);
    expect(r.copied).toBe(true);
    expect(r.idle).toEqual([2]);
    const flat = judgeWide([false, false, false, false, true, false, false, false], 1);
    expect(flat.flatStart).toBe(true);
    expect(flat.copied).toBe(false);
    expect(at(flat.line, 0.25)).toBe(0);
  });
  it("the wide layer's pulls put its line through the zigzag at every later neuron and at the end", () => {
    const on = [true, true, false, true, false, false, true, false];
    const neurons = widePlan(on, 3), line = wideLine(neurons), z = zigzag(3);
    for (const n of neurons.slice(1)) expect(at(line, n.at)).toBeCloseTo(at(z, n.at), 12);
    expect(at(line, 1)).toBeCloseTo(at(z, 1), 12);
  });
});

describe("the jiggle", () => {
  it("the plot's scale stays 0 to 1 unless a jiggled line leaves it, then grows to fit it whole", () => {
    expect(yRange([zigzag(6)])).toEqual({ lo: 0, hi: 1 });
    for (const seed of [1, 2, 3, 4, 5]) {
      const line = jiggledLine(6, seed), r = yRange([line, zigzag(6)]);
      for (const y of line.ys) { expect(y).toBeGreaterThanOrEqual(r.lo); expect(y).toBeLessThanOrEqual(r.hi); }
      expect(r.lo).toBeLessThanOrEqual(0); expect(r.hi).toBeGreaterThanOrEqual(1);
    }
  });
  it("is replayable: jiggle no. 3 is the same jiggle every time", () => {
    expect(jiggledLine(6, 3)).toEqual(jiggledLine(6, 3));
    expect(census(jiggledLine(6, 3)).pieces).not.toBe(census(jiggledLine(6, 4)).pieces + 1000);
  });
  it("jiggle no. 1 at 6 folds leaves 35 of 64 straight pieces (what Siggy says)", () => {
    expect(census(jiggledLine(6, 1)).pieces).toBe(35);
    expect(STEPS.find((s) => s.id === "jiggle").say).toContain("64 straight pieces became 35");
  });
  it("the survey: what the page says about 101 jiggles holds", () => {
    expect(SURVEY_N % 2).toBe(1);
    const all = Array.from({ length: MAX_FOLDS }, (_, i) => survey(i + 1));
    for (const s of all.slice(1)) expect(s.counts[3]).toBe(1); // "jiggle no. 4: from 2 folds up, a single straight piece"
    expect(all[0].median).toBeGreaterThan(all[0].full); // "at one or two folds a jiggle often adds a corner"
    expect(all[1].median).toBeGreaterThan(all[1].full);
    for (const s of all.slice(3)) expect(s.median).toBeLessThan(s.full); // "with more folds the losses swamp that"
    expect(all[9].median).toBeLessThan(all[9].full / 2);
    // "the one jiggle at 6 folds with 64 pieces or more has 65"
    expect(all[5].keptAll).toBe(1);
    expect(all[5].most).toBe(65);
    // shares lost grow with folds
    for (let k = 3; k < MAX_FOLDS; k++) expect(all[k].median / all[k].full).toBeLessThan(all[k - 1].median / all[k - 1].full);
  });
});

describe("the tour says what the bench shows", () => {
  it("16 teeth takes 5 folds and 10 neurons", () => {
    expect(STEPS.find((s) => s.id === "double").task).toContain("16 teeth");
    const c = deepCount(5);
    expect([c.teeth, c.neurons]).toEqual([16, 10]);
  });
  it("three folds of paper: 7 creases, every eighth of the way, at the zigzag's corners", () => {
    const say = STEPS.find((s) => s.id === "paper").say;
    expect(say).toContain("7 creases");
    expect(census(zigzag(3)).corner).toEqual([1, 2, 3, 4, 5, 6, 7].map((j) => j / 8));
  });
  it("the bill step's numbers", () => {
    const say = STEPS.find((s) => s.id === "bill").say;
    expect(say).toContain("both ways cost 2 neurons, and for two teeth, 4");
    expect(say).toContain("my stack spends 6, and one wide layer needs 8");
    expect(say).toContain("20 neurons against 1,024");
    expect([deepCount(1).neurons, wideNeeds(1), deepCount(2).neurons, wideNeeds(2), deepCount(3).neurons, wideNeeds(3)]).toEqual([2, 2, 4, 4, 6, 8]);
  });
  it("no step's presets tick anything in Your turn, and every wide step starts with no pegs", () => {
    for (const s of STEPS) {
      if (s.set.on) expect(s.set.on.every((v) => v === false)).toBe(true);
      if (s.set.mode === "wide") {
        expect(s.set.on).toBeDefined();
        const p = newProgress();
        const { fresh } = judgeChallenge(p, s.set.on, s.set.target);
        expect(fresh).toEqual([]);
      }
    }
  });
  it("6 to 8 steps, American spelling", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(6);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    const text = JSON.stringify(STEPS) + GOAL + BLURB;
    for (const w of ["colour", "centre", "neighbour", "favourite", "labelled", "realise", "behaviour"]) expect(text.includes(w)).toBe(false);
  });
});

describe("Your turn", () => {
  it("the two copies need the learner's own pegs, and tick once", () => {
    const p = newProgress();
    expect(judgeChallenge(p, [true, false, true, false, true, false, true, true], 2).fresh).toEqual([]); // copied, but a spare
    expect(judgeChallenge(p, [true, false, true, false, true, false, true, false], 2).fresh).toEqual(["lean"]);
    expect(judgeChallenge(p, [true, false, true, false, true, false, true, false], 2).fresh).toEqual([]);
    expect(judgeChallenge(p, PEGS.map(() => true), 3).fresh).toEqual(["four"]);
    expect(CHALLENGE.map((c) => c.key)).toEqual(["lean", "four", "guess"]);
  });
  it("the 12-fold prediction: 4,096, and the usual slips get their own nudge", () => {
    expect(judgeGuess("4096").ok).toBe(true);
    expect(judgeGuess("4,096").ok).toBe(true);
    expect(judgeGuess("4095").kind).toBe("corners");
    expect(judgeGuess("24").kind).toBe("deep");
    expect(judgeGuess("2048").kind).toBe("teeth");
    expect(judgeGuess("12").kind).toBe("folds");
    expect(judgeGuess("").kind).toBe("empty");
    expect(judgeGuess("100").kind).toBe("low");
  });
});

describe("the AI-helper guide", () => {
  it("builds, uses the page's goal, and states the computed numbers", () => {
    const g = depthGuide(foldSrc);
    expect(g.toy.blurb).toBe(BLURB);
    expect(g.world).toContain("| 10 | 20 | 512 | 1,024 | 1,024 |");
    expect(g.world).toContain(`the middle jiggle keeps ${survey(6).median}`);
    expect(g.code).toBe(foldSrc);
    expect(relu(-1)).toBe(0);
  });
});
