// tests/attention.test.js · the attention widget's maths (attention.js) and the promises behind Toy 12.1.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the verdict's "make the arrow longer" hint, checked on every grid aim)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
// Philosophical: the page says "the same softmax as Toy 1.5", "doubling the query is halving the
// temperature", "the mix always lands inside the values' outline", "no starting aim meets a target".
// Each is a claim, and each claim gets a test.

import { describe, expect, it } from "vitest";
import { dot, attend, times, selfAttend } from "../src/widgets/attention/attention.js";
import { softmax } from "../src/widgets/bars/softmax.js";
import { WORDS, ENDINGS, LOOKER, SIGGY, MOUSE, RANGE, START_QUERY, TARGETS, look, shown, hits } from "../src/toys/attention/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/attention/steps.js";
import { facts, GOAL, attentionGuide } from "../src/toys/attention/guide.js";

const sum = (a) => a.reduce((x, y) => x + y, 0);
const grid = [];
for (let v = -30; v <= 30; v++) grid.push(+(v / 10).toFixed(1));

describe("attention.js", () => {
  it("dot multiplies matching numbers and adds them, and refuses mismatched lengths", () => {
    expect(dot([1, 2], [3, 4])).toBe(11);
    expect(dot([1, 0], [0, 5])).toBe(0);
    expect(dot([1, 1], [-1, -1])).toBe(-2);
    expect(() => dot([1, 2], [1, 2, 3])).toThrow(/as many numbers/);
  });
  it("attend: scores are dot products, shares are Toy 1.5's softmax of them, the mix is the weighted average", () => {
    const q = [1.2, 2], keys = [[-1, 1.7], [1, 1.7], [0, -1.2]], vals = [[-1, 1], [1, 1], [0, -1]];
    const r = attend(q, keys, vals);
    expect(r.scores).toEqual(keys.map((k) => dot(q, k)));
    softmax(r.scores).forEach((v, i) => expect(r.shares[i]).toBe(v));
    expect(sum(r.shares)).toBeCloseTo(1, 12);
    expect(r.mix[0]).toBeCloseTo(sum(r.shares.map((s, i) => s * vals[i][0])), 12);
  });
  it("scale divides every score first", () => {
    const r1 = attend([2, 2], [[1, 0], [0, 1], [1, 1]], [[1], [2], [3]], 2);
    expect(r1.scores).toEqual([1, 1, 2]);
  });
  it("doubling the query does exactly what halving the temperature does", () => {
    for (const e of ENDINGS) for (const q of [[1.2, 2], [-0.7, 0.4], [0.1, -2.9]]) {
      const r = look(e.key, q);
      const d = attend(q.map((v) => 2 * v), r.keys, r.values).shares;
      softmax(r.scores, 0.5).forEach((v, i) => expect(d[i]).toBeCloseTo(v, 12));
    }
  });
  it("the mix always lands inside the values' outline (every share is above 0 and they add to 1)", () => {
    for (const e of ENDINGS) for (const x of [-3, -1.5, 0, 1.5, 3]) for (const y of [-3, -1, 0, 1, 3]) {
      const r = look(e.key, [x, y]);
      for (const s of r.shares) expect(s).toBeGreaterThan(0);
      for (const j of [0, 1]) {
        expect(r.mix[j]).toBeGreaterThanOrEqual(Math.min(...r.values.map((v) => v[j])) - 1e-12);
        expect(r.mix[j]).toBeLessThanOrEqual(Math.max(...r.values.map((v) => v[j])) + 1e-12);
      }
    }
  });
  it("times and selfAttend: one recipe for every word, each row a softmax over every word", () => {
    expect(times([[1, 2], [0, 1]], [3, 4])).toEqual([11, 4]);
    const xs = [[1, 0], [0, 1], [1, 1]];
    const I = [[1, 0], [0, 1]];
    const out = selfAttend(xs, { q: I, k: I, v: I });
    expect(out.scale).toBeCloseTo(Math.SQRT2, 12);
    expect(out.rows).toHaveLength(3);
    for (const r of out.rows) expect(sum(r.shares)).toBeCloseTo(1, 12);
    expect(out.rows[0].scores[0]).toBeCloseTo(1 / Math.SQRT2, 12);
    expect(selfAttend(xs, { q: I, k: I, v: I, scaled: false }).scale).toBe(1);
  });
});

describe("Toy 12.1's world", () => {
  it("keys and values sit on the 0.1 grid, so every hand calculation is exact to two decimals", () => {
    for (const w of Object.values(WORDS)) for (const x of [...w.key, ...w.value]) expect(Math.abs(x * 10 - Math.round(x * 10))).toBeLessThan(1e-9);
    // a worked score prints the same as the sum of the printed products
    for (const e of ENDINGS) for (const q of [[1.2, 2], [-0.7, 0.4], [0.5, -0.5]]) {
      const r = look(e.key, q);
      r.keys.forEach((k, i) => {
        const byHand = Math.round((q[0] * k[0]) * 100) + Math.round((q[1] * k[1]) * 100);
        expect(Math.round(r.scores[i] * 100)).toBe(byHand);
      });
    }
  });
  it("'it' is the looker, Siggy and the mouse are where the targets say", () => {
    for (const e of ENDINGS) {
      expect(e.words[LOOKER]).toBe("it");
      expect(e.words[SIGGY]).toBe("Siggy");
      expect(e.words[MOUSE]).toBe("mouse");
    }
  });
  it("Siggy's and the mouse's keys are mirror images (why the split needs the query straight between them)", () => {
    expect(WORDS.Siggy.key[0]).toBe(-WORDS.mouse.key[0]);
    expect(WORDS.Siggy.key[1]).toBe(WORDS.mouse.key[1]);
  });
  it("on its own, 'it' carries almost nothing: its value is near the middle", () => {
    expect(Math.hypot(...WORDS.it.value)).toBeLessThan(0.2);
  });
  it("when 'it' gives the mouse 0.70 or more, what it takes away is nearest the mouse's value", () => {
    let checked = 0;
    for (const e of ENDINGS) for (const x of grid) for (const y of grid) {
      const r = look(e.key, [x, y]);
      if (r.shares[MOUSE] < 0.7) continue;
      const d = r.values.map((v) => Math.hypot(v[0] - r.mix[0], v[1] - r.mix[1]));
      expect(d.indexOf(Math.min(...d))).toBe(MOUSE);
      checked++;
    }
    expect(checked).toBeGreaterThan(100);
  });
  it("printed shares always add up to exactly 1.00", () => {
    for (const e of ENDINGS) for (const x of grid.filter((_, i) => i % 3 === 0)) for (const y of grid.filter((_, i) => i % 3 === 0)) {
      expect(Math.round(sum(shown(look(e.key, [x, y]).shares)) * 100)).toBe(100);
    }
  });
});

describe("the tour and the challenge", () => {
  const f = facts();
  it("has five to eight steps, each with a try-it, using only known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) { expect(s.task).toBeTruthy(); for (const g of s.show) expect(SHOW_ALL).toContain(g); }
  });
  it("no preset meets a target: the starting query meets none, in any ending", () => {
    for (const e of ENDINGS) expect(hits(e.key, START_QUERY)).toBe(false);
    expect(Object.values(f.start).some(Boolean)).toBe(false);
  });
  it("every target can be met on the slider grid; the split is the narrowest", () => {
    for (const t of TARGETS) expect(f.count[t.key], t.key).toBeGreaterThan(0);
    expect(f.count.fast).toBeLessThan(f.count.squeaked);
    expect(f.count.fast).toBeLessThan(f.count.hungry);
    expect(f.settings).toBe(61 * 61);
  });
  it("the split needs the query to point (almost) straight between Siggy and the mouse", () => {
    for (const x of grid) for (const y of grid) if (hits("fast", [x, y])) expect(Math.abs(x)).toBeLessThanOrEqual(0.3);
  });
  it("step 3's answer: making the mouse's score the biggest gives it the most, never all", () => {
    const r = look("squeaked", [1.2, 2]);
    expect(r.scores.indexOf(Math.max(...r.scores))).toBe(MOUSE);
    expect(r.shares[MOUSE]).toBeLessThan(1);
  });
  it("the 'look at itself' puzzle: possible past half in 'hungry', not in 'squeaked' (a longer key points nearly the same way)", () => {
    const best = (k) => { let b = 0; for (const x of grid) for (const y of grid) b = Math.max(b, look(k, [x, y]).shares[LOOKER]); return b; };
    expect(best("hungry")).toBeGreaterThan(0.5);
    expect(best("squeaked")).toBeLessThan(0.5);
  });
  it("step 2's claim: a long key pointing almost your way can beat a short key pointing exactly your way", () => {
    const itKey = WORDS.it.key, r = look("squeaked", itKey);
    const sq = r.words.indexOf("squeaked");
    expect(r.scores[sq]).toBeGreaterThan(r.scores[LOOKER]);
  });
  it("step 4's claim: doubling the query sends negative scores further down", () => {
    const a = look("squeaked", START_QUERY), b = look("squeaked", START_QUERY.map((v) => 2 * v));
    a.scores.forEach((s, i) => { if (s < 0) expect(b.scores[i]).toBeLessThan(s); if (s > 0) expect(b.scores[i]).toBeGreaterThan(s); });
  });
  it("the doubling example on the page fits the sliders", () => {
    for (const v of [0.6, 1.0, 1.2, 2.0]) expect(Math.abs(v)).toBeLessThanOrEqual(RANGE.max);
  });
  it("step 2's answer: pointing opposite the mouse's key gives it a score below zero", () => {
    expect(look("squeaked", [-1, -1.7]).scores[MOUSE]).toBeLessThan(0);
  });
  it("the slider range covers the targets' settings", () => {
    expect(RANGE).toEqual({ min: -3, max: 3, step: 0.1 });
  });
});

describe("the verdict's hints (toy.js verdict())", () => {
  it("when the wanted word already has the biggest share, a longer query the same way raises it (so 'make the arrow longer' is true)", () => {
    let checked = 0;
    for (const [key, i] of [["squeaked", MOUSE], ["hungry", SIGGY]]) {
      for (const x of grid) for (const y of grid) {
        const p = look(key, [x, y]).shares;
        if (p[i] < Math.max(...p) || p[i] >= 0.7) continue;
        const longer = look(key, [x * 1.1, y * 1.1]).shares;
        expect(longer[i], `${key} (${x}, ${y})`).toBeGreaterThanOrEqual(p[i]);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(100);
  });
});

describe("the guide for AI helpers", () => {
  it("states the page's goal and keeps the history straight", () => {
    const g = attentionGuide("// code");
    expect(g.goal.startsWith(GOAL[0].toUpperCase() + GOAL.slice(1))).toBe(true);
    const text = JSON.stringify(g);
    expect(text).toMatch(/additive attention/);
    expect(text).toMatch(/Don't say attention was invented in 2017/);
    expect(g.steps).toBe(STEPS);
  });
});
