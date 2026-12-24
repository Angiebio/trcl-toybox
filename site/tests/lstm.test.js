// tests/lstm.test.js · the promises behind Toy 8.4, "Gates for Remembering".
// v0.1 · 24DEC2026 · Flame Johnson
// Philosophical: "nothing fades on the belt", "keep must be exactly 1 over forty steps", "a new noise needs keep
// turned down": each is checked here, the biggest one by trying all four million settings of the dials.

import { describe, expect, it } from "vitest";
import { TAPES, DIALS, DIAL_RANGE, HALF, SURE, SOLUTION_COUNT, verdict, hear, score, allRight, gatesFrom, isSound } from "../src/toys/lstm/world.js";
import { STEPS, SAID } from "../src/toys/lstm/steps.js";
import { lstmGuide, countSolutions, GOAL } from "../src/toys/lstm/guide.js";

const g = Array.from({ length: 21 }, (_, i) => i / 20);
const onGrid = (v) => g.some((x) => Math.abs(x - v) < 1e-9);
const GOOD = { kS: 0, kR: 1, wS: 1, wR: 0, o: 1 };

describe("the world", () => {
  it("five tapes, forty steps each; each answer is the last squeak or woof; rustles are small", () => {
    for (const t of TAPES) {
      expect(t.sounds.length).toBe(40);
      const last = [...t.sounds].reverse().find(isSound);
      expect(t.want).toBe(last === 1 ? "squeak" : "woof");
      for (const x of t.sounds) if (!isSound(x)) expect(Math.abs(x)).toBeLessThanOrEqual(0.3);
    }
  });
  it("the step positions in the tapes' titles are right", () => {
    expect(TAPES[2].sounds[19]).toBe(-1);
    expect(TAPES[3].sounds[11]).toBe(1);
    expect(TAPES[4].sounds[15]).toBe(1);
  });
  it("gates come from the dials by the kind of sound", () => {
    const d = { kS: 0.1, kR: 0.9, wS: 0.8, wR: 0.2, o: 0.7 };
    expect(gatesFrom(d)(1)).toEqual({ f: 0.1, i: 0.8, o: 0.7 });
    expect(gatesFrom(d)(-0.2)).toEqual({ f: 0.9, i: 0.2, o: 0.7 });
  });
});

describe("the tour's words match the numbers", () => {
  it("step 1: half-open gates lose the squeak (0.48 on, −0.32 at the end, all rustle)", () => {
    expect([SAID.half1, SAID.halfEnd]).toEqual(["0.48", "\u22120.32"]);
    const r = hear(TAPES[0], HALF);
    expect(r.says).toBe("unsure");
    expect(Math.abs(r.belt[0])).toBeLessThan(1e-9); // nothing of step 1 is left on the belt
  });
  it("step 2: keep at 1 lets the rustles pile up: −4.56, and an answer of −0.4998 (she almost says woof)", () => {
    expect([SAID.keepEnd, SAID.keepAns]).toEqual(["\u22124.56", "\u22120.4998"]);
    expect(hear(TAPES[0], { ...HALF, kR: 1 }).says).toBe("unsure");
  });
  it("step 3: rustles shut out, the squeak rides at 0.48 and the answer is 0.22", () => {
    expect([SAID.shut1, SAID.shutEnd, SAID.shutAns]).toEqual(["0.48", "0.48", "0.22"]);
  });
  it("step 4: open write and show: 0.75, a squeak; step 1 matters exactly 1; Toy 8.3's held memory: 1 in 3.76 quadrillion", () => {
    expect([SAID.goodAns, SAID.goodMatters, SAID.held40]).toEqual(["0.75", "1", "1 in 3.76 quadrillion"]);
    expect(hear(TAPES[0], { kS: 0.5, kR: 1, wS: 1, wR: 0, o: 1 }).belt[0]).toBe(1);
  });
  it("step 5: keep 0.95 leaves 0.135 of step 1 and an unsure 0.13; with keep 1 on a woof, the belt goes 0.96 → 0.00", () => {
    expect([SAID.leakMatters, SAID.leakAns]).toEqual(["0.135", "0.13"]);
    expect([SAID.bothBefore, SAID.bothAfter]).toEqual(["0.96", "0.00"]);
    expect(hear(TAPES[2], { ...GOOD, kS: 1 }).says).toBe("unsure");
    expect(hear(TAPES[2], GOOD).says).toBe("woof");
  });
  it("show at 0.5 never makes her sure on any tape, whatever the other dials (tanh stays under 1 for every belt here)", () => {
    const q = [0, 0.25, 0.5, 0.75, 1];
    let biggest = 0;
    for (const kS of q) for (const kR of q) for (const wS of q) for (const wR of q) for (const t of TAPES) {
      const r = hear(t, { kS, kR, wS, wR, o: 0.5 });
      expect(r.says).toBe("unsure");
      for (const s of r.steps) biggest = Math.max(biggest, Math.abs(s.c));
    }
    expect(biggest).toBeLessThan(19); // past about 19, floating-point tanh rounds to exactly 1
    expect(verdict(0.5 * Math.tanh(18))).toBe("unsure");
    expect(SURE).toBe(0.5);
  });
});

describe("the challenge", () => {
  it("can be solved, and the page's claims about near-misses hold", () => {
    expect(score(GOOD)).toBe(5);
    expect(score({ ...GOOD, kR: 0.95 })).toBeLessThan(5);
    expect(score({ ...GOOD, wR: 0.05 })).toBeLessThan(5);
    expect(score({ ...GOOD, kS: 1 })).toBeLessThan(5);
  });
  it("no tour step's preset solves it, and every preset is on the dials", () => {
    for (const s of STEPS) {
      const d = Object.fromEntries(DIALS.map((k) => [k, s.set[k]]));
      expect(score(d), s.id).toBeLessThan(5);
      for (const k of DIALS) expect(onGrid(s.set[k]), `${s.id}.${k}`).toBe(true);
    }
    expect(DIAL_RANGE).toEqual({ min: 0, max: 1, step: 0.05 });
  });
  it("every setting of the five dials, counted: the page's number, and every solution has keep 1 and write 0 on a rustle", () => {
    let n = 0, all = 0, strict = true;
    for (const kS of g) for (const kR of g) for (const wS of g) for (const wR of g) for (const o of g) {
      all++;
      if (allRight({ kS, kR, wS, wR, o })) { n++; if (kR !== 1 || wR !== 0) strict = false; }
    }
    expect({ solutions: n, settings: all }).toEqual(SOLUTION_COUNT);
    expect(strict).toBe(true);
    expect(countSolutions()).toEqual(SOLUTION_COUNT);
  }, 240000);
});

describe("the guide", () => {
  it("says the page's goal and names every tape", () => {
    const gd = lstmGuide("// code");
    expect(GOAL).toMatch(/^set the three gates on Siggy's memory belt/);
    expect(gd.goal).toContain("Set the three gates on Siggy's memory belt");
    for (const t of TAPES) expect(gd.world).toContain(t.title);
    expect(gd.tutoring.join(" ")).toContain(String(SOLUTION_COUNT.solutions));
  });
});
