// tests/rnn.test.js · the promises behind Toy 8.1, "Remember the Last Squeak".
// v0.1 · 24DEC2026 · Flame Johnson
// Philosophical: "past 1 it holds", "a big pull can't let go", "no memory pull works with an ear pull of 1",
// "learning finds it": each is a claim about the whole bench, so each is checked across the sliders.

import { describe, expect, it } from "vitest";
import { TAPES, SOUNDS, RANGES, LEARN, SURE, verdict, hear, score, lesson, ouchAt, shares } from "../src/toys/rnn/world.js";
import { STEPS, SAID } from "../src/toys/rnn/steps.js";
import { rnnGuide, countSolutions, GOAL } from "../src/toys/rnn/guide.js";

const grid = (r) => Array.from({ length: Math.round((r.max - r.min) / r.step) + 1 }, (_, i) => Math.round((r.min + i * r.step) * 100) / 100);
const onGrid = (v, r) => grid(r).some((g) => Math.abs(g - v) < 1e-9);
const mem = (t, k) => hear(TAPES[t], k).steps.map((s) => s.h);

describe("the world", () => {
  it("a squeak is +1, a woof -1, quiet 0; she's sure past ±0.5", () => {
    expect([SOUNDS.squeak.x, SOUNDS.woof.x, SOUNDS.quiet.x]).toEqual([1, -1, 0]);
    expect(SURE).toBe(0.5);
    expect([verdict(0.5), verdict(-0.5), verdict(0.4999), verdict(-0.2)]).toEqual(["squeak", "woof", "unsure", "unsure"]);
  });
  it("each tape's answer is its last squeak-or-woof", () => {
    for (const t of TAPES) {
      const last = [...t.sounds].reverse().find((k) => k !== "quiet");
      expect(t.want).toBe(last);
    }
  });
});

describe("the tour's words match the numbers", () => {
  it("step 1-2: with no memory pull she forgets at once (0.76, then 0.00)", () => {
    expect(SAID.first).toBe("0.76");
    expect(SAID.firstAfter).toBe("0.00");
    expect(mem(0, { w: 0, u: 1 }).slice(1).every((h) => h === 0)).toBe(true);
    expect(STEPS[1].say).toContain(`${SAID.first}, and one quiet step later it was ${SAID.firstAfter}`);
  });
  it("step 4: with 0.8 the memory shrinks every quiet step (0.76, 0.54, 0.41 ... 0.12)", () => {
    expect(SAID.eight).toEqual(["0.76", "0.54", "0.41"]);
    expect(SAID.eightLast).toBe("0.12");
    const m = mem(0, { w: 0.8, u: 1 });
    for (let i = 1; i < m.length; i++) expect(m[i]).toBeLessThanOrEqual(0.8 * m[i - 1]); // "at least a fifth" smaller
  });
  it("step 5: 1.5 holds at 0.86; 2.5 with an ear pull of 1.5 is stuck on the squeak (0.99 → 0.75 → 0.99)", () => {
    expect(SAID.hold).toBe("0.86");
    expect([SAID.stuckBefore, SAID.stuckAfter, SAID.stuckLast]).toEqual(["0.99", "0.75", "0.99"]);
    expect(hear(TAPES[2], { w: 2.5, u: 1.5 }).says).toBe("squeak");
    // the task: raising the ear pull makes the woof win
    expect(hear(TAPES[2], { w: 2.5, u: 3 }).says).toBe("woof");
  });
  it("the science: with w = 1.5 the memory settles where tanh(1.5h) = h, about 0.859", () => {
    const h = mem(0, { w: 1.5, u: 2 }).at(-1);
    expect(Math.abs(Math.tanh(1.5 * h) - h)).toBeLessThan(1e-3);
    expect(h.toFixed(3)).toBe("0.859");
  });
  it("past about 1.1 a held memory stays above 0.5: the smallest memory pull that solves all five is 1.1", () => {
    const ws = grid(RANGES.w).filter((w) => grid(RANGES.u).some((u) => score({ w, u }) === 5));
    expect(Math.min(...ws)).toBe(1.1);
    expect(Math.atanh(0.5) / 0.5).toBeGreaterThan(1.05); // the fixed point passes 0.5 at w ≈ 1.0986
    expect(Math.atanh(0.5) / 0.5).toBeLessThan(1.1);
  });
});

describe("the challenge", () => {
  it("with an ear pull of 1, no memory pull gets more than two tapes (the guide's hint and the page's 'More to try')", () => {
    expect(SAID.bestAtU1).toBe(2);
    for (const w of grid(RANGES.w)) expect(score({ w, u: 1 })).toBeLessThanOrEqual(2);
  });
  it("it can be solved with slider values, and the guide's count is right", () => {
    expect(score({ w: 1.5, u: 3 })).toBe(5);
    const c = countSolutions();
    expect(c.settings).toBe(grid(RANGES.w).length * grid(RANGES.u).length);
    expect(c.solutions).toBeGreaterThan(100);
    expect(rnnGuide("// code").tutoring.join(" ")).toContain(c.solutions.toLocaleString("en-US"));
  });
  it("no tour step's preset solves it, and every preset is on the sliders", () => {
    for (const s of STEPS) {
      expect(score({ w: s.set.w, u: s.set.u }), s.id).toBeLessThan(5);
      expect(onGrid(s.set.w, RANGES.w) && onGrid(s.set.u, RANGES.u), s.id).toBe(true);
      expect(s.set.tape).toBeGreaterThanOrEqual(0);
      expect(s.set.tape).toBeLessThan(TAPES.length);
    }
  });
});

describe("learning", () => {
  it("from w = 0.5, u = 0.5 it starts slowly, the ouch falls every lesson, and it gets all five within 30 lessons", () => {
    let k = { ...LEARN.start }, prev = ouchAt(k), n = 0;
    const first = lesson(k);
    expect(Math.abs(first.w - k.w)).toBeLessThan(0.05); // barely moves at first
    while (score(k) < 5 && n < 30) {
      k = lesson(k); n++;
      const now = ouchAt(k);
      expect(now).toBeLessThan(prev);
      prev = now;
    }
    expect(score(k)).toBe(5);
    expect(n).toBeLessThanOrEqual(30);
  });
  it("each copy's share of blame on w adds up to w's blame for that tape", () => {
    const sh = shares(TAPES[2], { w: 1.2, u: 1.4 });
    expect(sh.perCopy.reduce((a, b) => a + b, 0)).toBeCloseTo(sh.total, 14);
  });
  it("lessons stay on the sliders' ranges and on hundredths", () => {
    let k = { w: 2.9, u: 3.9 };
    for (let i = 0; i < 20; i++) {
      k = lesson(k, 2);
      expect(k.w).toBeGreaterThanOrEqual(RANGES.w.min); expect(k.w).toBeLessThanOrEqual(RANGES.w.max);
      expect(k.u).toBeGreaterThanOrEqual(RANGES.u.min); expect(k.u).toBeLessThanOrEqual(RANGES.u.max);
      expect(Math.round(k.w * 100) / 100).toBe(k.w);
    }
  });
});

describe("the guide", () => {
  it("says the page's goal and names every tape", () => {
    const g = rnnGuide("// code");
    expect(GOAL).toMatch(/^help Siggy remember the last noise she heard/);
    expect(g.goal).toContain("remember the last noise she heard, a squeak or a woof, even after a long quiet");
    for (const t of TAPES) expect(g.world).toContain(t.title);
    expect(g.steps).toBe(STEPS);
  });
});
