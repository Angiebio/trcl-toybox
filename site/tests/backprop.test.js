// tests/backprop.test.js · the promises behind Toy 2.2, "Backprop by Hand".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: this toy asks learners to multiply the numbers Siggy says and get the number she
// says next. So these tests do exactly that, with the rounded numbers on the card, and they check
// her numbers against the slow honest method (a nudge) rather than against backprop itself.

import { describe, expect, it } from "vitest";
import { forward } from "../src/widgets/net/forward.js";
import { backward, nudgeCheck, ouch, step } from "../src/widgets/net/backprop.js";
import { BLANKS, CHALLENGE, RANGES, TOUR, closeEnough, net, readNumber, solveOf } from "../src/toys/backprop/world.js";
import { SAID, STEPS } from "../src/toys/backprop/steps.js";

const n = (s) => Number(s);
// a mood's or a total's blame, the slow way: nudge the mood
function nudgeMood(layers, x, y, l, j, h = 1e-5) {
  const t = (d) => layers.map((L, k) => (k !== l ? L : { ...L, mood: L.mood.map((m, jj) => (jj === j ? m + d : m)) }));
  return (ouch(forward(t(h), x).out, y) - ouch(forward(t(-h), x).out, y)) / (2 * h);
}

describe("what Siggy says on the walk backward", () => {
  const L = net(TOUR.start), x = TOUR.x, y = TOUR.y;
  it("her numbers match a nudge, not just backprop", () => {
    expect(n(SAID.dOut)).toBeCloseTo(nudgeMood(L, x, y, 1, 0), 3);
    expect(n(SAID.dV1)).toBeCloseTo(nudgeCheck(L, x, y, 1, 0, 0), 3);
    expect(n(SAID.dA)).toBeCloseTo(nudgeMood(L, x, y, 0, 0), 3);
    expect(n(SAID.dW11)).toBeCloseTo(nudgeCheck(L, x, y, 0, 0, 0), 3);
  });
  it("step 1: her answer and ouch, and the card's ½ × answer² rounds to the ouch it states", () => {
    const b = solveOf(TOUR);
    expect(SAID.o).toBe(b.out[0].toFixed(2));
    expect((0.5 * n(SAID.o) ** 2).toFixed(2)).toBe(SAID.L);
    expect(b.out[0]).toBeGreaterThan(0.5); // she leans toward pouncing on the vacuum: a real mistake
  });
  it("each multiplication on the card, done with the card's own rounded numbers, lands on the card's next number", () => {
    const near = (a, b) => expect(Math.abs(a - b)).toBeLessThanOrEqual(0.0015);
    near(n(SAID.miss) * n(SAID.slopeO), n(SAID.dOut));
    near(n(SAID.dOut) * n(SAID.hA), n(SAID.dV1));
    near(n(SAID.dOut) * n(SAID.vA), n(SAID.toA));
    near(n(SAID.toA) * n(SAID.slopeA), n(SAID.dA));
    near(n(SAID.dA) * n(SAID.x1), n(SAID.dW11));
  });
  it("step 4: helper A gets more blame than B, because Siggy's pull from A is bigger", () => {
    const b = solveOf(TOUR);
    expect(b.blameTotal[0][0]).toBeGreaterThan(b.blameTotal[0][1]);
    expect(TOUR.start.v[0]).toBeGreaterThan(TOUR.start.v[1]);
  });
  it("the tour walks back one stage per step, in order, and only then checks and steps", () => {
    const stages = STEPS.filter((s) => s.set.example === "tour").map((s) => s.set.stage);
    expect(stages).toEqual([0, 1, 2, 3, 4, 4, 4]);
  });
});

describe("one step downhill", () => {
  it("at the starting learning rate lowers the vacuum's ouch (the page quotes before and after)", () => {
    const b = solveOf(TOUR);
    const after = backward(step(net(TOUR.start), b, RANGES.rate.start), TOUR.x, TOUR.y).loss;
    expect(after).toBeLessThan(b.loss);
  });
  it("lowers the ouch at every learning rate the slider offers, for both examples", () => {
    for (const ex of [TOUR, CHALLENGE]) {
      const b = solveOf(ex);
      for (let r = RANGES.rate.min; r <= RANGES.rate.max + 1e-9; r += 0.5) {
        expect(backward(step(net(ex.start), b, r), ex.x, ex.y).loss).toBeLessThan(b.loss);
      }
    }
  });
});

describe("the challenge", () => {
  it("is a different thing with different starting pulls from the tour", () => {
    expect(CHALLENGE.x).not.toEqual(TOUR.x);
    expect(CHALLENGE.start).not.toEqual(TOUR.start);
    expect(CHALLENGE.y).toEqual([0]); // all four blanks come out positive: no minus sign to type
    const b = solveOf(CHALLENGE);
    for (const bk of BLANKS) expect(bk.of(b)).toBeGreaterThan(0);
  });
  it("no tour step shows its blame (the challenge step starts with the walk at stage 0)", () => {
    for (const s of STEPS) if (s.set.example === "challenge") expect(s.set.stage).toBe(0);
    // and no blank's answer is a number the tour says
    const said = new Set(Object.values(SAID));
    for (const bk of BLANKS) expect(said.has(bk.of(solveOf(CHALLENGE)).toFixed(3))).toBe(false);
  });
  it("each blank's answer matches a nudge", () => {
    const L = net(CHALLENGE.start), x = CHALLENGE.x, y = CHALLENGE.y, b = solveOf(CHALLENGE);
    expect(BLANKS[0].of(b)).toBeCloseTo(nudgeMood(L, x, y, 1, 0), 7);
    expect(BLANKS[1].of(b)).toBeCloseTo(nudgeCheck(L, x, y, 1, 0, 0), 7);
    expect(BLANKS[2].of(b)).toBeCloseTo(nudgeMood(L, x, y, 0, 0), 7);
    expect(BLANKS[3].of(b)).toBeCloseTo(nudgeCheck(L, x, y, 0, 0, 0), 7);
  });
  it("can be done by hand from the numbers on screen (3-decimal answers, 2-decimal pulls), rounding at every step", () => {
    const b = solveOf(CHALLENGE), r3 = (v) => Math.round(v * 1000) / 1000;
    const o = r3(b.out[0]), hA = r3(b.answers[1][0]), v1 = CHALLENGE.start.v[0], x1 = CHALLENGE.x[0];
    const d1 = r3(o * r3(o * (1 - o)));
    const d2 = r3(d1 * hA);
    const d3 = r3(r3(d1 * v1) * r3(hA * (1 - hA)));
    const d4 = r3(d3 * x1);
    [d1, d2, d3, d4].forEach((d, i) => expect(closeEnough(d, BLANKS[i].of(b)), BLANKS[i].key).toBe(true));
  });
  it("starts unhalved, and needs at least one step to halve at the starting rate", () => {
    let L = net(CHALLENGE.start);
    const start = backward(L, CHALLENGE.x, CHALLENGE.y).loss;
    let k = 0, cur = start;
    while (cur > start / 2 && k < 50) { L = step(L, backward(L, CHALLENGE.x, CHALLENGE.y), RANGES.rate.start); cur = backward(L, CHALLENGE.x, CHALLENGE.y).loss; k++; }
    expect(k).toBeGreaterThanOrEqual(2);
    expect(k).toBeLessThan(10);
  });
});

describe("reading answers", () => {
  it("accepts the ways people type decimals, and refuses junk", () => {
    expect(readNumber("0.148")).toBe(0.148);
    expect(readNumber(" .148 ")).toBe(0.148);
    expect(readNumber("0,148")).toBe(0.148);
    expect(readNumber("\u22120.5")).toBe(-0.5);
    expect(readNumber("abc")).toBe(null);
    expect(readNumber("0.1.2")).toBe(null);
    expect(readNumber("")).toBe(null);
  });
  it("close enough is within 4% or 0.002, whichever is looser", () => {
    expect(closeEnough(0.150, 0.148)).toBe(true);
    expect(closeEnough(0.160, 0.148)).toBe(false);
    expect(closeEnough(0.029, 0.027)).toBe(true); // 0.002 absolute on a small number
    expect(closeEnough(0.032, 0.027)).toBe(false);
  });
});
