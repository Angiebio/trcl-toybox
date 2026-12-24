// tests/too-good.test.js · the promises behind Toy 5.1, "Too Good to Be True".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: Gemini's review; the last block)
// Philosophical: the page says "perfect practice, bad hidden", "usually worse than a flat line",
// "bias falls while variance rises". Each sentence is a claim, and each claim gets a test, counted
// over a thousand days where the page says "usually".

import { describe, expect, it } from "vitest";
import { DEGREES, FIRST_DAY, PRACTICE_HOURS, HIDDEN_HOURS, RULES, NOTES, dayOf, notesFor, DAY } from "../src/toys/too-good/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/too-good/steps.js";
import { search } from "../src/toys/too-good/search.js";
import { tooGoodGuide, GOAL } from "../src/toys/too-good/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { fitter, byDegree } from "../src/widgets/fit/measure.js";
import { checks, RHYTHM, NOISE } from "../src/toys/zoomies.js";

const F = search();
const d1 = F.day1;
const at = (degree) => fitter({ degree, domain: DAY })(dayOf(FIRST_DAY).practice);

describe("day 1 and the thousand days (the page's numbers)", () => {
  it("has 12 practice and 12 hidden checks at different hours, and wiggles 0 to 11", () => {
    expect(PRACTICE_HOURS).toHaveLength(12);
    expect(HIDDEN_HOURS).toHaveLength(12);
    for (const h of HIDDEN_HOURS) expect(PRACTICE_HOURS).not.toContain(h);
    expect(DEGREES).toEqual([...Array(12).keys()]);
  }, 30000);
  it("on day 1 the wiggle-11 curve is perfect on practice (0.00) and worse on the hidden dots than a flat line", () => {
    expect(d1[11].practice).toBeLessThan(RULES.perfect);
    expect(d1[11].hidden).toBeGreaterThan(d1[0].hidden);
  });
  it("on day 1 the hidden miss is lowest at wiggle 6, and the sweet spot (within 10%) is 6, 7 and 8", () => {
    expect(F.best1).toBe(6);
    const sweet = d1.filter((r) => r.hidden <= d1[6].hidden * RULES.sweet).map((r) => r.degree);
    expect(sweet).toEqual([6, 7, 8]);
  });
  it("day 1 is a typical day, not a lucky one: its perfect-vs-best ratio sits in the middle half of 1,000 days", () => {
    expect(F.day1Ratio).toBeGreaterThan(F.ratioQuartiles[0]);
    expect(F.day1Ratio).toBeLessThan(F.ratioQuartiles[2]);
    expect(F.bestCount.indexOf(Math.max(...F.bestCount))).toBe(F.best1); // its best wiggle is the commonest best
  });
  it("over 1,000 days the perfect curve loses to a flat line on most of them, and 6–8 usually wins", () => {
    expect(F.days).toBe(1000);
    expect(F.perfectWorseThanFlat).toBe(933);
    expect(F.perfectWorstOfAll).toBe(868);
    expect(F.bestCount[6] + F.bestCount[7] + F.bestCount[8]).toBe(776);
    expect(F.bestCount.slice(0, 4).reduce((a, b) => a + b, 0)).toBe(5);
  });
  it("practice misses never rise with the wiggle, on 1,000 days (so practice can't choose the wiggle)", () => {
    for (let s = 1; s <= 1000; s += 37) {
      const d = dayOf(s);
      const rows = byDegree(d.practice, d.hidden, DEGREES, DAY);
      for (let k = 1; k < rows.length; k++) expect(rows[k].practice).toBeLessThanOrEqual(rows[k - 1].practice + 1e-9);
    }
  }, 30000);
});

describe("the tour says what the demo shows", () => {
  it("'too stiff': at wiggle 1 the practice and hidden misses are about equal (within 10%)", () => {
    expect(Math.abs(d1[1].hidden - d1[1].practice) / d1[1].practice).toBeLessThan(0.1);
  });
  it("'bendy enough': going from wiggle 3 to 4, both misses drop", () => {
    expect(d1[4].practice).toBeLessThan(d1[3].practice);
    expect(d1[4].hidden).toBeLessThan(d1[3].hidden);
  });
  it("'too good to be true': the wiggle-11 curve leaves the paper between checks", () => {
    const m = at(11);
    let lo = Infinity, hi = -Infinity;
    for (let x = 0; x <= 24; x += 0.02) { lo = Math.min(lo, m.predict(x)); hi = Math.max(hi, m.predict(x)); }
    expect(hi > 10 || lo < 0).toBe(true);
    expect(STEPS.find((s) => s.id === "perfect").say).toContain("worse than my flat line from step 1");
    expect(STEPS[0].set.degree).toBe(0); // step 1's line is the flat one it compares against
  });
  it("'the practice score can't tell': the hidden miss falls to its lowest, then climbs and shoots up at 11", () => {
    const h = d1.map((r) => r.hidden);
    for (let k = 0; k < 11; k++) expect(h[11]).toBeGreaterThan(h[k]);
    for (const k of [4, 5, 6]) for (const j of [0, 1, 2, 3]) expect(h[k]).toBeLessThan(h[j]);
    expect(Math.min(...h)).toBe(h[6]);
    expect(d1[6].practice).toBeGreaterThan(d1[11].practice); // the best hidden isn't the best practice
  });
  it("'bias and variance': bias² falls from wiggle 3 to 8 while variance rises at every step; the total is lowest at 6", () => {
    for (let k = 4; k <= 8; k++) expect(F.bv[k].bias2).toBeLessThan(F.bv[k - 1].bias2);
    for (let k = 1; k < F.bv.length; k++) expect(F.bv[k].variance).toBeGreaterThan(F.bv[k - 1].variance);
    expect(F.bvBest).toBe(6);
    for (const k of [9, 10, 11]) expect(F.bv[k].bias2).toBeGreaterThan(F.bv[8].bias2); // "past 8 the bias creeps up"
  });
  it("a wiggle of d can turn at most d − 1 times: wiggle 3 or less never makes two peaks on the paper", () => {
    for (let s = 1; s <= 50; s++) for (const degree of [0, 1, 2, 3]) {
      const m = fitter({ degree, domain: DAY })(dayOf(s).practice);
      let turns = 0, prev = null;
      for (let x = 0.01; x <= 24; x += 0.01) {
        const slope = Math.sign(m.predict(x + 0.005) - m.predict(x - 0.005));
        if (prev !== null && slope !== 0 && slope !== prev) turns++;
        if (slope !== 0) prev = slope;
      }
      expect(turns).toBeLessThanOrEqual(Math.max(0, degree - 1));
    }
  });
});

describe("the tour and the challenge", () => {
  it("has 5–8 steps, each showing known groups, the last showing everything", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    expect(STEPS.at(-1).show).toEqual(SHOW_ALL);
  });
  it("never hands over a note: no preset earns one (credit needs the learner's own move)", () => {
    for (const s of STEPS) {
      const d = dayOf(FIRST_DAY);
      const m = fitter({ degree: s.set.degree, domain: DAY })(d.practice);
      const rows = byDegree(d.practice, d.hidden, DEGREES, DAY);
      const best = Math.min(...rows.map((r) => r.hidden));
      const fit = { ok: true, practice: rows[s.set.degree].practice, hidden: rows[s.set.degree].hidden, best };
      const earned = notesFor({ touched: false, degree: s.set.degree, fit, seen: { stiff: false, wild: false } });
      expect(Object.values(earned).some(Boolean), s.id).toBe(false);
      expect(m.ok).toBe(true);
    }
  });
  it("every note can be earned by a learner's own settings", () => {
    const d = dayOf(FIRST_DAY);
    const rows = byDegree(d.practice, d.hidden, DEGREES, DAY);
    const best = Math.min(...rows.map((r) => r.hidden));
    const fitAt = (k) => ({ ok: true, practice: rows[k].practice, hidden: rows[k].hidden, best });
    expect(notesFor({ touched: true, degree: 11, fit: fitAt(11), seen: {} }).perfect).toBe(true);
    expect(notesFor({ touched: true, degree: 2, fit: fitAt(2), seen: {} }).stiff).toBe(true);
    expect(notesFor({ touched: true, degree: 6, fit: fitAt(6), seen: {} }).sweet).toBe(true);
    expect(notesFor({ touched: true, degree: 6, fit: fitAt(6), seen: { stiff: true, wild: true } }).days).toBe(true);
    expect(NOTES.map((n) => n.key)).toEqual(["perfect", "stiff", "sweet", "days"]);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, names the same goal as the page, the code, and no undefined", () => {
    const md = agentsMd(tooGoodGuide("// code"));
    expect(md).toContain("Too Good to Be True");
    expect(md).toContain(GOAL);
    expect(md).toContain("// code");
    expect(md).toContain("about 12 minutes");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
  it("describes only controls the page has", () => {
    const md = agentsMd(tooGoodGuide(""));
    for (const word of ["New day", "Ten days", "wiggle"]) expect(md).toContain(word);
    expect(md).not.toMatch(/dropout|learning rate|penalty slider/i);
  });
});

describe("v0.2: what GPT's review asked us to make true", () => {
  it("checks aren't clipped to 0–10, so Fig. 3's exact arithmetic describes the toy's real days", () => {
    let past = 0, n = 0;
    for (let s = 1; s <= 400; s++) for (const d of checks(PRACTICE_HOURS, s)) { n++; if (d.y < 0 || d.y > 10) past++; }
    expect(past).toBeGreaterThan(0);          // it happens...
    expect(past / n).toBeLessThan(0.02);     // ...rarely
    const d = checks([12], 7)[0];
    expect(d.y).toBeCloseTo(RHYTHM(12) + (d.y - RHYTHM(12)), 12);
  });
  it("the 11:45 pm hidden check sits past the last practice check (the page says the curve guesses beyond it)", () => {
    expect(Math.max(...HIDDEN_HOURS)).toBeGreaterThan(Math.max(...PRACTICE_HOURS));
    expect(Math.max(...HIDDEN_HOURS)).toBe(23.75);
    expect(Math.max(...PRACTICE_HOURS)).toBe(23.5);
  });
  it("the tour defines bias by the average curve, not by 'wrong the same way every day'", () => {
    const say = STEPS.find((s) => s.id === "bias").say;
    expect(say).toMatch(/average/);
    expect(say).not.toMatch(/same way every day/);
    expect(STEPS.find((s) => s.id === "chart").say).toMatch(/never goes up/);
    expect(STEPS.find((s) => s.id === "chart").note).toMatch(/quiz/);
  });
});

describe("v0.2: what Gemini's review asked us to make true", () => {
  it("past a wiggle of 8 the bias grows again, and most of it sits within two hours of a midnight", () => {
    expect(F.bv[9].bias2).toBeGreaterThan(F.bv[8].bias2);
    for (const d of [9, 10, 11]) expect(F.bv[d].endsShare, String(d)).toBeGreaterThan(0.75);
    // …even though the end gaps between practice checks are no wider than the day's (sparseness isn't why)
    const gaps = PRACTICE_HOURS.slice(1).map((h, i) => h - PRACTICE_HOURS[i]);
    expect(Math.max(gaps[0], gaps.at(-1))).toBeLessThan(Math.max(...gaps));
  });
  it("wiggle 11 rarely beats day 1's best wiggle (6) on the hidden dots: the page's count, under 1 in 20 days", () => {
    expect(F.best1).toBe(6);
    expect(F.topBeatsBest1).toBeGreaterThan(0);
    expect(F.topBeatsBest1 / F.days).toBeLessThan(0.05);
  });
  it("the noise term is σ² in squared points (σ = 1 here, so both print as 1)", () => {
    expect(NOISE).toBe(1);
    for (const r of F.bv) expect(r.noise2).toBe(NOISE * NOISE);
  });
  it("the tour says who the hidden dots are hidden from, that sliding refits the faint days, and calls the average a dotted curve", () => {
    expect(STEPS[0].say).toMatch(/only ever practices on the filled ones/);
    expect(STEPS.find((s) => s.id === "days").task).toMatch(/refits those same days/);
    for (const s of STEPS) expect(`${s.say} ${s.task}`, s.id).not.toMatch(/purple dots/);
    expect(STEPS.find((s) => s.id === "bias").say).toMatch(/dotted purple curve/);
  });
});
