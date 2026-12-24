// tests/gradcheck.test.js · the promises behind Toy 2.5, "Check Your Homework".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: Siggy's homework has an answer key, and the key has to be true at every setting a learner
// can reach, not just at the start. So does every sentence she says about her checks. Each is a test here.

import { describe, expect, it } from "vitest";
import { NUDGES, gap, verdict } from "../src/widgets/graph/check.js";
import { gapWords } from "../src/widgets/graph/words.js";
import { RELAY, LOOK, RANGES, START, HOMEWORK, CHECKABLE, MISSIONS, work, check, valley, rightHere, meets } from "../src/toys/gradcheck/homework.js";
import { STEPS, SAID } from "../src/toys/gradcheck/steps.js";
import { gradcheckGuide } from "../src/toys/gradcheck/guide.js";

const grid = (r) => { const out = []; for (let i = 0; Math.round(r.min / r.step) + i <= Math.round(r.max / r.step); i++) out.push(Math.round((r.min + i * r.step) * 100) / 100); return out; };
const ALL = [];
for (const x of grid(RANGES.x)) for (const w of grid(RANGES.w)) for (const b of grid(RANGES.b)) for (const y of [0, 1]) ALL.push({ x, w, b, y });
const onGrid = (v, r) => grid(r).some((g) => Math.abs(g - v) < 1e-9);

describe("the relay and its homework", () => {
  it("is Toy 2.1's vacuum relay: the ouch is (σ(w·x + b) − y)², starting on the robot vacuum", () => {
    const { x, w, b, y } = START;
    expect(work(START).value.L).toBeCloseTo((1 / (1 + Math.exp(-(w * x + b))) - y) ** 2, 12);
    expect(START).toEqual({ x: 0.6, w: 3, b: 0, y: 0 });
    for (const n of RELAY) expect(LOOK[n.id]?.atN, n.id).toHaveLength(2);
  });
  it("the answer key: answer and mood are right at every reachable setting", () => {
    for (const s of ALL) { const wk = work(s); for (const id of ["a", "b"]) expect(rightHere(wk, id), `${id} ${JSON.stringify(s)}`).toBe(true); }
    expect(HOMEWORK.a.right && HOMEWORK.b.right).toBe(true);
  });
  it("the clue's answer is wrong: it's right only where the clue equals the pull or the slope is 0", () => {
    let wrongSomewhere = 0;
    for (const s of ALL) {
      const wk = work(s);
      if (rightHere(wk, "x")) expect(s.x === s.w || Math.abs(wk.truth.x) < 1e-12, JSON.stringify(s)).toBe(true);
      else wrongSomewhere++;
    }
    expect(wrongSomewhere).toBeGreaterThan(ALL.length / 2);
    expect(HOMEWORK.x.right).toBe(false);
  });
  it("the pull's slope hides its bug exactly where the S's slope comes out the same: mood 0, clue 0, or mood −2·w·x", () => {
    let hidden = 0, shown = 0;
    for (const s of ALL) {
      const wk = work(s);
      const hides = s.b === 0 || s.x === 0 || Math.abs(s.b + 2 * s.w * s.x) < 1e-9;
      if (hides) { expect(rightHere(wk, "w"), JSON.stringify(s)).toBe(true); hidden++; }
      else { expect(rightHere(wk, "w"), JSON.stringify(s)).toBe(false); shown++; }
    }
    expect(rightHere(work({ x: 0.5, w: 2, b: -2, y: 0 }), "w")).toBe(true); // the mirror spot GPT and Gemini found
    expect(hidden).toBeGreaterThan(0);
    expect(shown).toBeGreaterThan(0.8 * ALL.length);
    expect(rightHere(work(START), "w")).toBe(true); // so the starting setting can't tell
    expect(rightHere(work({ ...START, b: -1 }), "w")).toBe(false);
    expect(HOMEWORK.w.right).toBe(false);
  });
  it("the true slopes the key uses agree with a good nudge (graph.js's blame, checked both ways)", () => {
    for (const id of CHECKABLE) expect(gap(check(START, id, 4, "both").slope, work(START).truth[id])).toBeLessThan(1e-9);
  });
});

describe("what Siggy says on the tour", () => {
  const c2 = check(START, "b", 2, "one");
  it("step 2: a hundredth, one way, on the mood: the ouch moves 0.002083 and measures 0.2083 against 0.2089, 0.0006 apart", () => {
    expect(SAID.diff2).toBe("0.0006");
    expect(SAID.moved).toBe(c2.moved.toFixed(6));
    expect(SAID.moved).toBe("0.002083");
    expect((c2.moved / 0.01).toPrecision(4)).toBe(SAID.measured2);
    expect(SAID.hw).toBe("0.2089");
    expect(SAID.gap2).toBe(gapWords(c2.gap));
    expect(c2.gap).toBeGreaterThan(1e-3); // "close, but": not a match by the rule of thumb
  });
  it("step 3: a tenth, one way, says 'probably wrong' about the mood, and each step smaller is about 10x closer", () => {
    const v = valley(START, "b");
    expect(verdict(v.oneWay[0])).toBe("probably wrong");
    for (let i = 1; i < 6; i++) expect(v.oneWay[i - 1] / v.oneWay[i]).toBeGreaterThan(8);
    expect(STEPS[2].say).toContain(SAID.gapTenth);
  });
  it("step 4: both ways with a hundredth, and each step smaller about 100x closer", () => {
    const v = valley(START, "b");
    expect(SAID.gapBoth2).toBe(gapWords(v.bothWays[1]));
    for (let i = 1; i < 3; i++) expect(v.bothWays[i - 1] / v.bothWays[i]).toBeGreaterThan(70);
  });
  it("step 5: both ways does best around a ten-thousandth, within 1 in 10 billion; one way at a quadrillionth is more than 10% off", () => {
    const v = valley(START, "b");
    expect(v.bothWays[3]).toBeLessThan(1e-10);
    const best = v.bothWays.indexOf(Math.min(...v.bothWays)) + 1;
    expect([4, 5]).toContain(best);
    expect(v.oneWay[14]).toBeGreaterThan(0.1);
    expect(STEPS[4].say).toContain("within 1 part in 10 billion");
  });
  it("step 6: the clue's answer stays at least 78% off at every nudge, either way", () => {
    const v = valley(START, "x");
    expect(Math.min(...v.oneWay, ...v.bothWays)).toBeGreaterThanOrEqual(SAID.clueLeast / 100);
    expect(SAID.clueLeast).toBe(78);
    expect(STEPS[5].say).toContain("at least 78% off");
  });
  it("the tour never vouches for the pull (its bug hides at the start): no step before the challenge picks it", () => {
    for (const s of STEPS.slice(0, -1)) expect(s.set?.picked).not.toBe("w");
  });
});

describe("the missions", () => {
  const S = (inputs, picked, k, way, verdicts = {}) => ({ inputs, picked, k, way, verdicts });
  const reach = {
    big: S(START, "b", 1, "one"),
    small: S(START, "b", 12, "one"),
    sweet: S(START, "b", 4, "both"),
    grade: S(START, null, 2, "one", { a: "right", b: "right", x: "wrong", w: "wrong" }),
  };
  it("each can be met with settings a learner can make", () => {
    for (const m of MISSIONS) {
      const st = reach[m.key];
      expect(meets(st)[m.key], m.key).toBe(true);
      for (const [k, v] of Object.entries(st.inputs)) if (RANGES[k]) expect(onGrid(v, RANGES[k]), `${m.key}.${k}`).toBe(true);
    }
  });
  it("missions 1 to 3 don't count on a wrong answer, or on a zero one", () => {
    expect(meets(S(START, "x", 1, "one")).big).toBe(false); // the clue's answer is wrong here
    expect(meets(S(START, "w", 4, "both")).sweet).toBe(false); // mission 3 is the mood's alone (the pull's bug hides at the start)
    expect(meets(S({ ...START, x: 0 }, "w", 4, "both")).big).toBe(false); // a zero slope measured as zero
  });
  it("'too small' needs a tiny nudge: a big one-way nudge that lands far off doesn't count", () => {
    expect(meets(S(START, "b", 3, "one")).small).toBe(false);
  });
  it("grading needs all four right: marking the pull right (as the start suggests) fails", () => {
    expect(meets(S(START, null, 2, "one", { a: "right", b: "right", x: "wrong", w: "right" })).grade).toBe(false);
    expect(meets(S(START, null, 2, "one", { a: "right", b: "right", x: "wrong" })).grade).toBe(false);
  });
  it("no tour step's preset meets any mission (the tour never does them for you)", () => {
    for (const step of STEPS) {
      const set = step.set;
      const m = meets(S(set.inputs, set.picked, set.k, set.way));
      for (const k of Object.keys(m)) expect(m[k], `${step.id}: ${k}`).toBe(false);
      for (const [k, v] of Object.entries(set.inputs)) if (RANGES[k]) expect(onGrid(v, RANGES[k])).toBe(true);
      expect(set.k).toBeGreaterThanOrEqual(1);
      expect(set.k).toBeLessThanOrEqual(NUDGES.length);
    }
  });
});

describe("the page and its guide say the same thing", () => {
  it("the guide's goal matches the page's goal and missions, and names the four answers at the start", () => {
    const g = gradcheckGuide("// code");
    expect(g.goal).toMatch(/^Check Siggy's homework/);
    for (const m of MISSIONS) expect(g.world).toContain(m.title);
    const hw = work(START).hw;
    for (const id of CHECKABLE) expect(g.world).toContain(`${LOOK[id].name} ${Number(hw[id].toPrecision(4))}`);
    expect(LOOK.a.name).toBe("score"); // not "answer": the homework items are the answers
    expect(g.toy.minutes).toBeGreaterThan(0);
    expect(g.toy.slug).toBe("gradcheck");
  });
});
