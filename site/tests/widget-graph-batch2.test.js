// tests/widget-graph-batch2.test.js · the graph widget's batch-2 pieces: check.js (nudge checks, real
// floating point), chain.js (deep stacks, skips, roads) and words.js (numbers said in words).
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: three toys lean on these files for every number they print. The checks below are the
// promises the pages make, held to the arithmetic of the very engine the browser uses (V8 runs Node and
// Chrome alike; other browsers may differ in the last digits of Math.exp, fact packet F3.3).

import { describe, expect, it } from "vitest";
import { run, blame } from "../src/widgets/graph/graph.js";
import { NUDGES, oneWay, bothWays, gap, verdict, sharedDigits } from "../src/widgets/graph/check.js";
import { BENDS, stack, roadsByLength } from "../src/widgets/graph/chain.js";
import { bigWords, oneIn, sizeWords, gapWords, NUDGE_WORDS, nudgeDecimal } from "../src/widgets/graph/words.js";

const relay = [
  { id: "x", op: "input" }, { id: "w", op: "input" }, { id: "b", op: "input" }, { id: "y", op: "input" },
  { id: "m", op: "mul", args: ["w", "x"] }, { id: "z", op: "add", args: ["m", "b"] },
  { id: "a", op: "sigmoid", args: ["z"] }, { id: "L", op: "ouch", args: ["a", "y"] },
];
const ins = { x: 0.6, w: 3, b: 0, y: 0 };
const truth = blame(relay, run(relay, ins), "L");

describe("check.js: nudge checks", () => {
  it("offers fifteen nudges, a tenth down to a quadrillionth, written as literals", () => {
    expect(NUDGES).toHaveLength(15);
    NUDGES.forEach((h, i) => expect(h).toBe(Number(`1e-${i + 1}`)));
    // the reason they're literals: in JavaScript 10 ** -5 isn't exactly 1e-5 (fact packet F3.3)
    expect(10 ** -5 === 1e-5).toBe(false);
  });
  it("one way's error shrinks about 10x per step; both ways' about 100x (until rounding takes over)", () => {
    for (const id of ["w", "b"]) {
      const one = NUDGES.slice(0, 5).map((h) => gap(oneWay(relay, ins, id, h, "L").slope, truth[id]));
      const both = NUDGES.slice(0, 3).map((h) => gap(bothWays(relay, ins, id, h, "L").slope, truth[id]));
      for (let i = 1; i < one.length; i++) expect(one[i - 1] / one[i]).toBeGreaterThan(8), expect(one[i - 1] / one[i]).toBeLessThan(12);
      for (let i = 1; i < both.length; i++) expect(both[i - 1] / both[i]).toBeGreaterThan(70), expect(both[i - 1] / both[i]).toBeLessThan(130);
    }
  });
  it("too small a nudge drowns in real floating point: the error comes back up", () => {
    for (const id of ["w", "b", "x"]) {
      const both = NUDGES.map((h) => gap(bothWays(relay, ins, id, h, "L").slope, truth[id]));
      const best = Math.min(...both), at = both.indexOf(best);
      expect(at).toBeGreaterThanOrEqual(2); // the bottom is somewhere in the middle, not at either end
      expect(at).toBeLessThanOrEqual(7);
      expect(best).toBeLessThan(1e-9);
      expect(both[14]).toBeGreaterThan(1e-3); // a quadrillionth: far worse than the best
      expect(both[14] / best).toBeGreaterThan(1e5);
    }
  });
  it("at a quadrillionth, a one-way nudge of the pull is lost entirely: the two ouches come out equal", () => {
    const c = oneWay(relay, ins, "w", 1e-15, "L");
    expect(c.up).toBe(c.down);
    expect(c.slope).toBe(0);
    expect(sharedDigits(c.up, c.down)).toBe(16);
  });
  it("both ways is exact on a parabola: the ouch against the answer, at any nudge", () => {
    const g = [{ id: "a", op: "input" }, { id: "y", op: "input" }, { id: "L", op: "ouch", args: ["a", "y"] }];
    for (const h of [0.1, 0.01]) expect(gap(bothWays(g, { a: 0.7, y: 0 }, "a", h, "L").slope, 1.4)).toBeLessThan(1e-13);
  });
  it("gap is the CS231n relative error: |a − b| / max(|a|, |b|), 0 when equal, symmetric", () => {
    expect(gap(1, 1)).toBe(0);
    expect(gap(0, 0)).toBe(0);
    expect(gap(1.1, 1)).toBeCloseTo(0.1 / 1.1, 15);
    expect(gap(1, 1.1)).toBe(gap(1.1, 1));
    expect(gap(-1, 1)).toBe(2);
    expect(gap(0, 0.3)).toBe(1);
  });
  it("verdict follows the notes' thresholds (1e-2, 1e-4, 1e-7)", () => {
    expect(verdict(0.02)).toBe("probably wrong");
    expect(verdict(0.002)).toBe("uncomfortable");
    expect(verdict(2e-6)).toBe("loose for a smooth curve");
    expect(verdict(5e-8)).toBe("happy");
    expect(verdict(0)).toBe("happy");
  });
  it("sharedDigits counts digits of agreement by closeness, so carries and tiny numbers don't fool it", () => {
    expect(sharedDigits(0.7364195950213507, 0.7364195946035028)).toBe(9); // 1 part in 1.8 billion apart
    expect(sharedDigits(0.5, 0.5)).toBe(16);
    expect(sharedDigits(-0.5, 0.5)).toBe(0);
    // the reviewers' cases: across a carry (0.2500… and 0.2499…), and ouches small enough for "e-9" notation
    expect(sharedDigits(0.250000000000125, 0.249999999999875)).toBe(11);
    expect(sharedDigits(0.1000001, 0.0999999)).toBe(5); // 1 part in 500 thousand apart, across a carry
    expect(sharedDigits(2.061153622438558e-9, 2.0611536224385583e-9)).toBeLessThanOrEqual(16);
    for (let i = 0; i < 200; i++) { const a = Math.random(), b = a * (1 + (Math.random() - 0.5) * 1e-6); const n = sharedDigits(a, b); expect(n).toBeGreaterThanOrEqual(5); expect(n).toBeLessThanOrEqual(16); }
  });
  it("the page's floating-point facts: about 16 digits, ε = 2^−52, and 0.1 + 0.2", () => {
    expect(Number.EPSILON).toBe(2 ** -52);
    expect(1 + Number.EPSILON / 2).toBe(1); // half the gap is lost entirely
    expect(0.1 + 0.2).toBe(0.30000000000000004);
    expect(0.1 + 0.2 === 0.3).toBe(false);
    expect((0.1).toPrecision(17)).toBe("0.10000000000000001"); // 0.1 has no exact binary form
  });
});

describe("chain.js: a deep stack and its signal", () => {
  it("the S's slope is at most 0.25 (at a total of 0); ReLU's is 1 on, 0 off, 0 at the corner", () => {
    let best = 0;
    for (let z = -10; z <= 10; z += 0.001) best = Math.max(best, BENDS.S.d(z));
    expect(best).toBeLessThanOrEqual(0.25);
    expect(BENDS.S.d(0)).toBe(0.25);
    expect(BENDS.relu.d(2)).toBe(1);
    expect(BENDS.relu.d(-2)).toBe(0);
    expect(BENDS.relu.d(0)).toBe(0);
  });
  it("matches graph.js's chain rule exactly: the same stack built as a relay, blamed backward", () => {
    for (const [bend, op] of [["S", "sigmoid"], ["relu", "relu"]]) for (const skip of [false, true]) {
      const opts = { depth: 6, bend, pull: 1.5, mood: -0.5, clue: 0.7, skip };
      const s = stack(opts);
      const g = [{ id: "x", op: "input" }, { id: "w", op: "input" }, { id: "b", op: "input" }];
      let prev = "x";
      for (let k = 1; k <= 6; k++) {
        g.push({ id: `m${k}`, op: "mul", args: ["w", prev] }, { id: `z${k}`, op: "add", args: [`m${k}`, "b"] }, { id: `a${k}`, op, args: [`z${k}`] });
        if (skip) g.push({ id: `s${k}`, op: "add", args: [`a${k}`, prev] });
        prev = skip ? `s${k}` : `a${k}`;
      }
      const r = run(g, { x: opts.clue, w: opts.pull, b: opts.mood });
      const bl = blame(g, r, prev);
      expect(r.value[prev]).toBeCloseTo(s.top, 12);
      expect(bl.x).toBeCloseTo(s.signal[0], 12);
      expect(bl[skip ? "s3" : "a3"]).toBeCloseTo(s.signal[3], 12);
    }
  });
  it("each plain S layer passes back pull × slope, so with a pull of 1 at most 0.25 per layer", () => {
    for (const clue of [0, 0.25, 0.5, 1]) for (const mood of [-2, 0, 2]) {
      const s = stack({ depth: 10, bend: "S", pull: 1, mood, clue });
      for (const l of s.layers) expect(l.factor).toBeLessThanOrEqual(0.25);
      expect(s.signal[0]).toBeLessThanOrEqual(0.25 ** 10);
    }
  });
  it("roadsByLength: 2^n roads, sorted by layers passed; the shares add up to the whole signal", () => {
    const s = stack({ depth: 8, bend: "S", pull: 1, mood: 0, clue: 0.5, skip: true });
    const share = roadsByLength(s.layers);
    expect(share).toHaveLength(9);
    expect(share[0]).toBe(1); // the skips alone: 1 × 1 × ... × 1
    expect(share.reduce((t, v) => t + v, 0)).toBeCloseTo(s.signal[0], 12);
    expect(share[8]).toBeCloseTo(s.layers.reduce((p, l) => p * l.road, 1), 15); // the road through every layer
    // with all-ones factors, share[j] is the number of roads through j layers: 1, 8, 28, ... (they add to 2^8)
    const ones = roadsByLength(Array.from({ length: 8 }, () => ({ road: 1 })));
    expect(ones).toEqual([1, 8, 28, 56, 70, 56, 28, 8, 1]);
    expect(ones.reduce((t, v) => t + v, 0)).toBe(256);
  });
  it("only a cancellation leftover snaps to 0: a genuinely tiny total stays itself (GPT's ReLU pull 0.1 example)", () => {
    const s = stack({ depth: 15, bend: "relu", pull: 0.1, mood: 0, clue: 0.5 });
    expect(s.layers[14].total).toBeGreaterThan(0);
    expect(s.signal[0]).toBeCloseTo(0.1 ** 15, 25);
    const c = stack({ depth: 1, bend: "relu", pull: 1.5, mood: -0.3, clue: 0.2 }); // 1.5 × 0.2 − 0.3 in floating point
    expect(c.layers[0].total).toBe(0);
  });
  it("fails loudly on a bend it doesn't know", () => {
    expect(() => stack({ depth: 2, bend: "tanh", pull: 1, mood: 0, clue: 0 })).toThrow(/tanh/);
  });
});

describe("words.js: numbers in words", () => {
  it("says small sizes as 1 in N, never as a fake zero", () => {
    expect(oneIn(3.48e-7)).toBe("1 in 2.87 million");
    expect(oneIn(0.25 ** 10)).toBe("1 in 1.05 million"); // just under a millionth, and it says so
    expect(oneIn(0.0061)).toBe("1 in 164");
    expect(oneIn(3.75e-20)).toBe("1 in 26.7 quintillion");
    expect(sizeWords(0)).toBe("exactly 0");
    expect(sizeWords(0.2350037)).toBe("0.235");
    expect(sizeWords(1)).toBe("1");
    expect(sizeWords(57.665)).toBe("57.7");
    expect(sizeWords(1478)).toBe("1,478");
    expect(sizeWords(191751)).toBe("about 192 thousand");
    expect(sizeWords(-0.5)).toBe("\u22120.5");
    expect(sizeWords(1e-30)).not.toMatch(/^0$/);
  });
  it("says gaps as a percent when big and as 1 part in N when small", () => {
    expect(gapWords(0)).toBe("no gap at all");
    expect(gapWords(0.8)).toBe("off by 80%");
    expect(gapWords(0.017)).toBe("off by 1 part in 59 (1.7%)");
    expect(gapWords(3.04e-11)).toBe("off by 1 part in 32.9 billion");
    expect(gapWords(3e-11)).toBe("off by 1 part in 33.3 billion");
  });
  it("names every nudge, and writes it out with the right number of zeros", () => {
    expect(Object.keys(NUDGE_WORDS)).toHaveLength(15);
    expect(nudgeDecimal(1)).toBe("0.1");
    expect(nudgeDecimal(6)).toBe("0.000001");
    for (let k = 1; k <= 15; k++) expect(Number(nudgeDecimal(k))).toBe(NUDGES[k - 1]);
    expect(bigWords(1.07e9)).toBe("about 1.07 billion");
  });
});
