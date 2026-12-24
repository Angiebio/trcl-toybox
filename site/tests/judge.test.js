// tests/judge.test.js · the judge widget's counting (judge.js) and printing (display.js).
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the widget promises that every measure is two whole counts, one over the other,
// and that the area under the curve is "every sick cat against every healthy cat". So the tests
// do it the slow way too, cat by cat, and demand the same answers.

import { describe, expect, it } from "vitest";
import { auc, calibration, confusion, measures, pairs, roc } from "../src/widgets/judge/judge.js";
import { between, count, pct, score } from "../src/widgets/judge/display.js";

// A tiny crowd: three levels, lowest score first.
const tiny = [
  { sick: 1, healthy: 6, score: 0.1 },
  { sick: 2, healthy: 2, score: 0.5 },
  { sick: 5, healthy: 1, score: 0.85 },
];

// One cat at a time: the slow, obvious version of everything.
const cats = (levels) => levels.flatMap((lv, i) => [
  ...Array(lv.sick).fill({ level: i, sick: true, score: lv.score }),
  ...Array(lv.healthy).fill({ level: i, sick: false, score: lv.score }),
]);

describe("confusion: the four boxes", () => {
  it("counts every cat exactly once, cat by cat", () => {
    for (let cut = 0; cut <= tiny.length; cut++) {
      const b = confusion(tiny, cut);
      const slow = { caught: 0, falseAlarm: 0, missed: 0, cleared: 0 };
      for (const c of cats(tiny)) {
        const flagged = c.level >= cut;
        slow[c.sick ? (flagged ? "caught" : "missed") : (flagged ? "falseAlarm" : "cleared")]++;
      }
      expect(b).toEqual(slow);
      expect(b.caught + b.falseAlarm + b.missed + b.cleared).toBe(17);
    }
  });
  it("cut 0 flags every cat; cut = levels flags none", () => {
    expect(confusion(tiny, 0)).toEqual({ caught: 8, falseAlarm: 9, missed: 0, cleared: 0 });
    expect(confusion(tiny, 3)).toEqual({ caught: 0, falseAlarm: 0, missed: 8, cleared: 9 });
  });
});

describe("measures: each a count out of a count", () => {
  it("matches the textbook definitions", () => {
    const m = measures({ caught: 390, falseAlarm: 60, missed: 110, cleared: 440 });
    expect(m.sensitivity).toEqual({ n: 390, d: 500 });
    expect(m.specificity).toEqual({ n: 440, d: 500 });
    expect(m.ppv).toEqual({ n: 390, d: 450 });
    expect(m.npv).toEqual({ n: 440, d: 550 });
    expect(m.accuracy).toEqual({ n: 830, d: 1000 });
  });
  it("Altman & Bland's liver-scan example comes out right (and its NPV is 0.67, not the printed 0.59)", () => {
    const m = measures({ caught: 231, falseAlarm: 32, missed: 27, cleared: 54 });
    expect(m.sensitivity.n / m.sensitivity.d).toBeCloseTo(0.9, 2);
    expect(m.specificity.n / m.specificity.d).toBeCloseTo(0.63, 2);
    expect(m.ppv.n / m.ppv.d).toBeCloseTo(0.88, 2);
    expect(m.npv).toEqual({ n: 54, d: 81 });
    expect(m.npv.n / m.npv.d).toBeCloseTo(0.67, 2);
  });
  it("a test that flags no cat has no PPV to give (0 of 0), and says so", () => {
    const m = measures(confusion(tiny, 3));
    expect(m.ppv).toEqual({ n: 0, d: 0 });
    expect(pct(m.ppv.n, m.ppv.d)).toBe("no cats");
  });
});

describe("roc and auc", () => {
  it("runs from (1, 1) at 'flag every cat' to (0, 0) at 'flag none'", () => {
    const pts = roc(tiny);
    expect(pts).toHaveLength(4);
    expect(pts[0]).toMatchObject({ cut: 0, x: 1, y: 1 });
    expect(pts.at(-1)).toMatchObject({ cut: 3, x: 0, y: 0 });
  });
  it("the area is every sick cat against every healthy cat, ties counting half (Hanley & McNeil)", () => {
    const all = cats(tiny), sick = all.filter((c) => c.sick), well = all.filter((c) => !c.sick);
    let wins = 0;
    for (const s of sick) for (const h of well) wins += s.score > h.score ? 1 : s.score === h.score ? 0.5 : 0;
    expect(auc(tiny)).toBeCloseTo(wins / (sick.length * well.length), 14);
  });
  it("...and equals the trapezoid area under the straight-line ROC curve, exactly", () => {
    const pts = [...roc(tiny)].sort((a, b) => a.x - b.x);
    let area = 0;
    for (let i = 1; i < pts.length; i++) area += (pts[i].x - pts[i - 1].x) * (pts[i].y + pts[i - 1].y) / 2;
    expect(auc(tiny)).toBeCloseTo(area, 14);
  });
  it("pairs splits the area into wins and ties, cat by cat", () => {
    const all = cats(tiny), sick = all.filter((c) => c.sick), well = all.filter((c) => !c.sick);
    let hi = 0, tie = 0;
    for (const s of sick) for (const h of well) { if (s.score > h.score) hi++; else if (s.score === h.score) tie++; }
    const pr = pairs(tiny);
    expect(pr.higher).toBeCloseTo(hi / (sick.length * well.length), 14);
    expect(pr.tied).toBeCloseTo(tie / (sick.length * well.length), 14);
    expect(auc(tiny)).toBeCloseTo(pr.higher + pr.tied / 2, 14);
  });
  it("a useless test (same mix at every score) gets 0.5, a coin toss", () => {
    expect(auc([{ sick: 2, healthy: 4, score: 0.2 }, { sick: 1, healthy: 2, score: 0.7 }])).toBeCloseTo(0.5, 14);
  });
});

describe("calibration", () => {
  it("bins by score and sets the average score beside the share who really have it", () => {
    const bins = calibration(tiny);
    expect(bins).toHaveLength(10);
    expect(bins[1]).toMatchObject({ cats: 7, sick: 1 });
    expect(bins[1].said).toBeCloseTo(0.1, 14);
    expect(bins[1].really).toBeCloseTo(1 / 7, 14);
    expect(bins[5]).toMatchObject({ cats: 4, sick: 2 });
    expect(bins[8]).toMatchObject({ cats: 6, sick: 5 });
    expect(bins[0]).toMatchObject({ cats: 0, said: null, really: null });
  });
  it("puts a score of exactly 1 in the top bin, and scores on a bin edge in the bin above", () => {
    const bins = calibration([{ sick: 1, healthy: 0, score: 1 }, { sick: 1, healthy: 4, score: 0.2 }, { sick: 3, healthy: 2, score: 0.6 }]);
    expect(bins[9].cats).toBe(1);
    expect(bins[2].cats).toBe(5);
    expect(bins[6].cats).toBe(5);
  });
});

describe("display", () => {
  it("prints a percent whole when it's exact, else to one decimal", () => {
    expect(pct(390, 500)).toBe("78%");
    expect(pct(39, 153)).toBe("25.5%");
    expect(pct(390, 450)).toBe("86.7%");
    expect(pct(875, 1000)).toBe("87.5%");
  });
  it("never prints 0% for a share above zero, or 100% for one below it", () => {
    expect(pct(1, 3000)).toBe("<0.1%");   // 0.033%
    expect(pct(1, 2000)).toBe("0.1%");    // 0.05% rounds up, honestly
    expect(pct(2999, 3000)).toBe(">99.9%");
    expect(pct(0, 50)).toBe("0%");
    expect(pct(50, 50)).toBe("100%");
  });
  it("prints scores with two decimals in the middle and three near the ends", () => {
    expect(score(0.1)).toBe("0.10");
    expect(score(2 / 3)).toBe("0.67");
    expect(score(1 / 82)).toBe("0.012");
    expect(score(10 / 11)).toBe("0.909");
    expect(() => score(1.2)).toThrow(/0 to 1/);
  });
  it("prints a cutoff strictly between two scores, with as few digits as it can", () => {
    expect(between(0.6, 2 / 3)).toBe("0.63");
    expect(between(0.1, 1 / 9)).toBe("0.11");
    expect(between(10 / 11, 11 / 12)).toBe("0.91");
    const t = between(0.5, 0.505);
    expect(t).toMatch(/^0\.50\d$/);
    expect(Number(t)).toBeGreaterThan(0.5);
    expect(Number(t)).toBeLessThan(0.505);
    expect(() => between(0.5, 0.5)).toThrow(/no number between/);
  });
  it("counts with a thousands comma", () => {
    expect(count(1000)).toBe("1,000");
    expect(count(950)).toBe("950");
  });
});
