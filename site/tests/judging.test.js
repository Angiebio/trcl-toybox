// tests/judging.test.js · the promises behind toy 5.3, "Judging a Model".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: nearMiss, the words after each attempt)
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "every count is a whole cat", "sensitivity and specificity stay
// put", "the curve doesn't move", "honest at Siggy's clinic and nowhere else", "875 of 1,000",
// "390 of the 450", "88.5%". Each is a claim a clinician could check by counting, so each one
// is checked here first, at every setting the bench allows.

import { describe, expect, it } from "vitest";
import { auc, calibration, confusion, measures, pairs, roc } from "../src/widgets/judge/judge.js";
import { pct, score } from "../src/widgets/judge/display.js";
import { CATS, CLINIC, COMMON, SHOW, SPREAD, clinic, scoreOf } from "../src/toys/judging/world.js";
import { CASES, LEVELS, NEXT, START, casesOf, cutoffText, judge, nearMiss, placeName } from "../src/toys/judging/cases.js";
import { STEPS, SHOW_ALL } from "../src/toys/judging/steps.js";
import { judgingGuide } from "../src/toys/judging/guide.js";
import { TOYS } from "../src/toys/registry.js";

const PLACES = [];
for (let c = COMMON.min; c <= COMMON.max; c += COMMON.step) PLACES.push(c);
const CUTS = Array.from({ length: LEVELS + 1 }, (_, i) => i);
const share = ({ n, d }) => n / d;
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

describe("the synthetic cats", () => {
  it("spread over the levels in fiftieths of each group", () => {
    expect(SPREAD.reduce((a, p) => a + p[0], 0)).toBe(50);
    expect(SPREAD.reduce((a, p) => a + p[1], 0)).toBe(50);
    for (const [s, h] of SPREAD) { expect(s).toBeGreaterThan(0); expect(h).toBeGreaterThan(0); }
  });
  it("every count is a whole cat, and every place holds exactly 1,000, at every 5% step", () => {
    for (const c of PLACES) {
      const lv = clinic(c);
      let sick = 0, healthy = 0;
      for (const l of lv) {
        expect(Number.isInteger(l.sick), `${c}%`).toBe(true);
        expect(Number.isInteger(l.healthy), `${c}%`).toBe(true);
        sick += l.sick; healthy += l.healthy;
      }
      expect(sick).toBe((CATS * c) / 100);
      expect(sick + healthy).toBe(CATS);
    }
  });
  it("refuses a place the slider can't reach", () => {
    expect(() => clinic(7)).toThrow(/no clinic/);
    expect(() => clinic(0)).toThrow(/no clinic/);
    expect(() => clinic(100)).toThrow(/no clinic/);
  });
  it("the higher the level, the likelier a cat there is sick (the scores truly rank)", () => {
    for (let i = 1; i < SPREAD.length; i++) {
      expect(SPREAD[i][0] / SPREAD[i][1]).toBeGreaterThan(SPREAD[i - 1][0] / SPREAD[i - 1][1]);
      expect(scoreOf(SPREAD[i])).toBeGreaterThan(scoreOf(SPREAD[i - 1]));
      expect(scoreOf(SPREAD[i], true)).toBeGreaterThan(scoreOf(SPREAD[i - 1], true));
    }
  });
  it("each score is the sigmoid of a raw score, log(sick ÷ healthy), doubled by the update", () => {
    for (const p of SPREAD) for (const up of [false, true]) {
      expect(scoreOf(p, up)).toBeCloseTo(sigmoid((up ? 2 : 1) * Math.log(p[0] / p[1])), 12);
    }
    expect(score(scoreOf(SPREAD[0]))).toBe("0.10"); // exactly 1/10, not a hair under
  });
  it("no two levels print the same score, as tuned or after the update", () => {
    for (const up of [false, true]) {
      const printed = SPREAD.map((p) => score(scoreOf(p, up)));
      expect(new Set(printed).size, printed.join(" ")).toBe(SPREAD.length);
    }
  });
});

describe("the cutoff's words", () => {
  it("print a number strictly between the two score groups the cutoff separates, at every cut, tuned or updated", () => {
    for (const up of [false, true]) {
      const lv = clinic(CLINIC, up);
      expect(cutoffText(lv, 0)).toBe("flags every cat");
      expect(cutoffText(lv, LEVELS)).toBe("flags no cat");
      for (let cut = 1; cut < LEVELS; cut++) {
        const x = Number(cutoffText(lv, cut).replace("flags scores above ", ""));
        expect(x, `cut ${cut}`).toBeGreaterThan(lv[cut - 1].score);
        expect(x, `cut ${cut}`).toBeLessThan(lv[cut].score);
      }
    }
    expect(cutoffText(clinic(CLINIC), START.cut)).toBe("flags scores above 0.63"); // GPT: not "0.67 and up", which skipped the 2/3s
  });
});

describe("what stays put when only the mix changes", () => {
  it("sensitivity and specificity are exactly the same at every place, for every cutoff", () => {
    for (const cut of CUTS) {
      const base = measures(confusion(clinic(CLINIC), cut));
      for (const c of PLACES) {
        const m = measures(confusion(clinic(c), cut));
        expect(share(m.sensitivity)).toBe(share(base.sensitivity));
        expect(share(m.specificity)).toBe(share(base.specificity));
      }
    }
  });
  it("so the ROC curve and its area never move, with or without the update", () => {
    const base = roc(clinic(CLINIC)), area = auc(clinic(CLINIC));
    for (const c of PLACES) for (const up of [false, true]) {
      expect(roc(clinic(c, up))).toEqual(base);
      expect(auc(clinic(c, up))).toBeCloseTo(area, 14);
    }
  });
  it("the area is 2213/2500 = 0.8852: higher 86.6% of the time, tied 3.8%, ties half (GPT's review: say the ties)", () => {
    expect(auc(clinic(CLINIC))).toBeCloseTo(2213 / 2500, 14);
    const pr = pairs(clinic(CLINIC));
    expect((pr.higher * 100).toFixed(1)).toBe("86.6");
    expect((pr.tied * 100).toFixed(1)).toBe("3.8");
    const say = STEPS.find((s) => s.id === "roc").say;
    for (const bit of ["86.6%", "3.8%", "0.885"]) expect(say).toContain(bit);
  });
});

describe("what moves with the base rate", () => {
  it("PPV by Bayes' theorem (Altman & Bland's formula) equals the count, exactly, everywhere", () => {
    for (const cut of CUTS.slice(0, LEVELS)) for (const c of PLACES) {
      const m = measures(confusion(clinic(c), cut)), p = c / 100;
      const sens = share(m.sensitivity), spec = share(m.specificity);
      const bayes = (sens * p) / (sens * p + (1 - spec) * (1 - p));
      expect(share(m.ppv)).toBeCloseTo(bayes, 12);
    }
  });
  it("PPV falls and NPV rises as the illness gets rarer (same cutoff)", () => {
    for (let i = 1; i < PLACES.length; i++) {
      const a = judge({ ...START, common: PLACES[i - 1] }).m, b = judge({ ...START, common: PLACES[i] }).m;
      expect(share(b.ppv)).toBeGreaterThan(share(a.ppv));
      expect(share(b.npv)).toBeLessThan(share(a.npv));
    }
  });
  it("accuracy is prevalence × sensitivity + (1 − prevalence) × specificity (Alberg et al.)", () => {
    for (const cut of CUTS) for (const c of PLACES) {
      const m = measures(confusion(clinic(c), cut)), p = c / 100;
      expect(share(m.accuracy)).toBeCloseTo(p * share(m.sensitivity) + (1 - p) * share(m.specificity), 12);
    }
  });
});

describe("calibration", () => {
  it("is exact at Siggy's clinic, where the test was tuned: every bin on the diagonal", () => {
    for (const b of calibration(clinic(CLINIC)).filter((x) => x.cats)) expect(b.said).toBeCloseTo(b.really, 12);
  });
  it("overstates the risk wherever the illness is rarer, and understates it where it's commoner", () => {
    for (const c of PLACES.filter((x) => x !== CLINIC)) {
      for (const b of calibration(clinic(c)).filter((x) => x.cats)) {
        if (c < CLINIC) expect(b.said, `${c}%`).toBeGreaterThan(b.really);
        else expect(b.said, `${c}%`).toBeLessThan(b.really);
      }
    }
  });
  it("retuning for a new place is one shift of every raw score: log(p ÷ (1 − p)), a new bias", () => {
    for (const c of PLACES) {
      const p = c / 100, lv = clinic(c);
      SPREAD.forEach(([s, h], i) => {
        expect(sigmoid(Math.log(s / h) + Math.log(p / (1 - p)))).toBeCloseTo(lv[i].sick / (lv[i].sick + lv[i].healthy), 12);
      });
    }
  });
  it("the update doubles each raw score: the same order, every score further from 0.5", () => {
    for (const p of SPREAD) {
      const a = scoreOf(p), b = scoreOf(p, true);
      expect(Math.abs(b - 0.5)).toBeGreaterThan(Math.abs(a - 0.5));
      expect(b).toBeCloseTo(p[0] ** 2 / (p[0] ** 2 + p[1] ** 2), 12);
    }
  });
  it("after the update, at Siggy's clinic, the top bin promises too much and the bottom bin too little", () => {
    const live = calibration(clinic(CLINIC, true)).filter((b) => b.cats);
    expect(live[0].said).toBeLessThan(live[0].really);
    expect(live.at(-1).said).toBeGreaterThan(live.at(-1).really);
  });
});

describe("the numbers Siggy says, at each step's preset", () => {
  const step = (id) => STEPS.find((s) => s.id === id);
  it("meet: 1,000 cats at Siggy's clinic, half of them sick", () => {
    expect(step("meet").say).toContain("1,000 cats");
    const { box } = judge(step("meet").set);
    expect(box).toEqual({ caught: 390, falseAlarm: 60, missed: 110, cleared: 440 });
  });
  it("trade: exactly one cutoff has both sensitivity and specificity at 80% or more", () => {
    const both = CUTS.filter((cut) => {
      const m = judge({ ...START, cut }).m;
      return share(m.sensitivity) >= 0.8 && share(m.specificity) >= 0.8;
    });
    expect(both).toEqual([7]);
  });
  it("roc: at the tour's cutoff, 0.78 up and 0.12 across, as Siggy says", () => {
    const pt = roc(clinic(CLINIC)).find((p) => p.cut === START.cut);
    expect(pt.y).toBeCloseTo(0.78, 12);
    expect(pt.x).toBeCloseTo(0.12, 12);
    expect(step("roc").say).toContain("0.78 up");
    expect(step("roc").say).toContain("0.12 across");
  });
  it("trap: the cat show has 50 sick cats; the test is right about 875 (87.5%); flagging none, 950 and no sick cat found", () => {
    const s = step("trap");
    expect(s.set.common).toBe(SHOW);
    const { box, m } = judge(s.set);
    expect(box.caught + box.missed).toBe(50);
    expect(m.accuracy).toEqual({ n: 875, d: 1000 });
    expect(s.say).toContain("50 of them");
    expect(s.say).toContain("875 of the 1,000");
    expect(s.say).toContain(pct(875, 1000));
    const lazy = judge({ ...s.set, cut: LEVELS });
    expect(lazy.m.accuracy.n).toBe(950);
    expect(lazy.box.caught).toBe(0);
  });
  it("positive: 390 of the 450 flagged cats (86.7%) at the clinic; 39 of 153 at the cat show, caught and cleared unchanged", () => {
    const s = step("positive");
    const here = judge(s.set), there = judge({ ...s.set, common: SHOW });
    expect(here.m.ppv).toEqual({ n: 390, d: 450 });
    expect(s.say).toContain("390 of the 450");
    expect(s.say).toContain(pct(390, 450));
    expect(there.m.ppv).toEqual({ n: 39, d: 153 });
    // "three in four positives are false alarms" at the cat show (What just happened)
    expect(there.box.falseAlarm / (there.box.caught + there.box.falseAlarm)).toBeCloseTo(0.745, 3);
    expect(share(there.m.sensitivity)).toBe(share(here.m.sensitivity));
    expect(share(there.m.specificity)).toBe(share(here.m.specificity));
  });
  it("cal: the 230 cats scoring above 0.9 average 0.913 and 210 (91.3%) have it, as Siggy says; at the cat show 21 of 59", () => {
    const top = (c) => calibration(clinic(c)).at(-1);
    expect(top(CLINIC)).toMatchObject({ cats: 230, sick: 210 });
    expect(score(top(CLINIC).said)).toBe("0.913");
    for (const bit of ["230 cats", "0.913", "210 of them", pct(210, 230)]) expect(step("cal").say).toContain(bit);
    expect(top(CLINIC).really).toBeGreaterThan(0.85);
    expect(top(CLINIC).really).toBeLessThan(0.95);
    expect(top(SHOW)).toMatchObject({ sick: 21, cats: 59 });
    expect(clinic(CLINIC).filter((l) => l.score > 0.9).length).toBe(2); // the top bin is "above 0.9"
    expect(clinic(CLINIC).filter((l) => l.score >= 0.9 && l.score <= 0.9).length).toBe(0);
  });
  it("update: a fixed number would not: '0.9 and up' flags 230 cats as tuned and 390 after, as Siggy says", () => {
    const flagged = (up) => clinic(CLINIC, up).filter((l) => l.score >= 0.9).reduce((a, l) => a + l.sick + l.healthy, 0);
    expect(flagged(false)).toBe(230);
    expect(flagged(true)).toBe(390);
    const say = STEPS.find((s) => s.id === "update").say;
    expect(say).toContain("390 cats");
    expect(say).toContain("not 230");
  });
  it("update: the cutoff flags exactly the same cats before and after, at every place", () => {
    for (const c of PLACES) for (const cut of CUTS) expect(judge({ common: c, cut, update: true }).box).toEqual(judge({ common: c, cut, update: false }).box);
  });
});

describe("the tour", () => {
  it("has 5 to 8 steps, each with a title, words, a try-it and a full preset", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task, s.id).toBeTruthy();
      expect(Object.keys(s.set).sort(), s.id).toEqual(["common", "cut", "update"]);
      for (const g of s.show) expect(SHOW_ALL, s.id).toContain(g);
    }
  });
  it("no preset solves a case", () => {
    for (const s of STEPS) expect(casesOf(s.set), s.id).toEqual([]);
  });
  it("step 1's ask is the goal's first move: drag the cutoff", () => {
    expect(STEPS[0].task).toMatch(/^Drag the cutoff/);
  });
  it("reveals the base-rate slider before asking anyone to slide it, and the update before using it", () => {
    const first = (g) => STEPS.findIndex((s) => s.show.includes(g));
    expect(first("common")).toBe(STEPS.findIndex((s) => s.id === "positive"));
    expect(first("update")).toBe(STEPS.findIndex((s) => s.id === "update"));
    expect(first("cal")).toBe(STEPS.findIndex((s) => s.id === "cal"));
  });
});

describe("the three cases", () => {
  it("catch 9 in 10 has one answer, the same at every place: scores of 0.20 and up", () => {
    for (const c of PLACES) {
      const ok = CUTS.filter((cut) => casesOf({ common: c, cut, update: false }).includes("catch"));
      expect(ok, `${c}%`).toEqual([5]);
    }
    expect(cutoffText(clinic(CLINIC), 5)).toBe("flags scores above 0.18");
  });
  it("a coin-flip positive is within reach from 12 of the 13 working cutoffs, including the tour's", () => {
    const reach = CUTS.filter((cut) => PLACES.some((c) => casesOf({ common: c, cut, update: false }).includes("coin")));
    expect(reach.length).toBeGreaterThanOrEqual(12);
    expect(reach).toContain(START.cut);
    // e.g. the tour's cutoff at 15%: 117 caught, 102 false alarms
    expect(judge({ ...START, common: 15 }).m.ppv).toEqual({ n: 117, d: 219 });
  });
  it("the panicky test (the tour's lazy test, mirrored) needs the commonest place and a cutoff that flags every cat", () => {
    const ok = [];
    for (const c of PLACES) for (const cut of CUTS) if (casesOf({ common: c, cut, update: false }).includes("panicky")) ok.push([c, cut]);
    expect(ok).toEqual([[COMMON.max, 0]]);
    expect(judge({ common: COMMON.max, cut: 0, update: false }).m.accuracy).toEqual({ n: 950, d: 1000 });
  });
  it("the tour's lazy test is not a case any more (Gemini: step 3 had walked through it)", () => {
    expect(CASES.map((c) => c.key)).toEqual(["catch", "coin", "panicky"]);
  });
  it("the update never changes a case (they're about counts, not scores)", () => {
    for (const c of PLACES) for (const cut of CUTS) expect(casesOf({ common: c, cut, update: true })).toEqual(casesOf({ common: c, cut, update: false }));
  });
});

describe("accuracy at the cutoff where caught and cleared shares are equal (More to try; GPT v2)", () => {
  it("is 84% at every place, because there sensitivity = specificity = 84%", () => {
    for (const c of PLACES) expect(judge({ common: c, cut: 7, update: false }).m.accuracy, `${c}%`).toEqual({ n: 840, d: 1000 });
    const m = judge({ ...START, cut: 7 }).m;
    expect(share(m.sensitivity)).toBe(0.84);
    expect(share(m.specificity)).toBe(0.84);
  });
});

describe("choosing a cutoff (the science below)", () => {
  const errors = (common, cut) => { const b = judge({ common, cut, update: false }).box; return b.missed + b.falseAlarm; };
  it("sensitivity + specificity − 1 (Youden, Peirce) peaks at the cutoff of 0.60 and up, at every place", () => {
    const j = (cut) => { const m = judge({ ...START, cut }).m; return share(m.sensitivity) + share(m.specificity) - 1; };
    const best = CUTS.reduce((b, c) => (j(c) > j(b) + 1e-12 ? c : b), 0);
    expect(best).toBe(7);
    expect(j(7)).toBeCloseTo(0.68, 12);
    expect(cutoffText(clinic(CLINIC), 7)).toBe("flags scores above 0.50");
  });
  it("the fewest mistakes: the same cutoff at Siggy's clinic, 'flag no cat' (50 mistakes) at the cat show", () => {
    const fewest = (c) => CUTS.reduce((b, cut) => (errors(c, cut) < errors(c, b) ? cut : b), 0);
    expect(fewest(CLINIC)).toBe(7);
    expect(fewest(SHOW)).toBe(LEVELS);
    expect(errors(SHOW, LEVELS)).toBe(50);
  });
  it("Youden's cutoff makes the fewest mistakes from 40% to 60% (tied with a neighbor at 40% and 60%), not beyond; 'flag every cat' wins from 90% up", () => {
    const min = (c) => Math.min(...CUTS.map((cut) => errors(c, cut)));
    for (const c of PLACES) {
      expect(errors(c, 7) === min(c), `${c}%`).toBe(c >= 40 && c <= 60);
      expect(errors(c, 0) === min(c), `${c}%`).toBe(c >= 90);
    }
    for (const c of [40, 60]) expect(CUTS.filter((cut) => errors(c, cut) === min(c)), `${c}%`).toHaveLength(2);
    expect(CUTS.filter((cut) => errors(90, cut) === min(90))).toEqual([0, 1]); // 'flag every cat' ties at 90%
    expect(CUTS.filter((cut) => errors(95, cut) === min(95))).toEqual([0]);    // and wins outright at 95%
    for (const c of [45, 50, 55]) expect(CUTS.filter((cut) => errors(c, cut) === min(c)), `${c}%`).toEqual([7]);
  });
});

describe("the names and the guide", () => {
  it("names the two places", () => {
    expect(placeName(CLINIC)).toBe("Siggy's clinic");
    expect(placeName(SHOW)).toBe("the cat show");
    expect(placeName(25)).toBe("a clinic");
  });
  it("has a registry entry, a planned widget called judge, and Aggarwal's §5.3", () => {
    const t = TOYS.find((x) => x.slug === "judging");
    expect(t).toBeTruthy();
    expect(t.widget).toBe("judge");
    expect(t.book).toBe("§5.3");
  });
  it("the AI-helper guide describes this page's controls and its true numbers", () => {
    const g = judgingGuide("// code");
    expect(g.goal).toMatch(/cutoff/);
    expect(g.goal).toContain("Siggy's clinic");
    for (const c of CASES) expect(g.goal).toContain(c.want);
    expect(g.tutoring.join(" ")).toContain("21 of 59");
    expect(g.world).toContain("PPV 39 of 153 (25.5%)");
    expect(g.world).toContain("accuracy 950 of 1000 (95%)");
    expect(g.world).toContain(auc(clinic(CLINIC)).toFixed(4));
    expect(g.world).toContain("flags scores above 0.63");
    expect(g.goal).toContain("1,000 cats");
    // no control the page doesn't have
    expect(g.tutoring.join(" ") + g.goal).not.toMatch(/temperature|button for each|dropdown/i);
    expect(g.steps).toBe(STEPS);
  });
});

describe("the words after each attempt (verdict fixer vC, 24 Dec: a near miss gets a reason)", () => {
  const FOUND = [[], ["catch"], ["coin"], ["panicky"], ["catch", "coin"], ["catch", "panicky"], ["coin", "panicky"]];
  it("never names a case the settings on the bench solve, or one already found, at any setting", () => {
    for (const common of PLACES) for (const cut of CUTS) for (const update of [false, true]) {
      const s = { common, cut, update };
      for (const f of FOUND) for (const last of ["cut", "common", "update"]) {
        const miss = nearMiss(s, new Set(f), last);
        if (!miss) { expect(CASES.every((c) => f.includes(c.key) || c.test(s)), JSON.stringify({ s, f })).toBe(true); continue; }
        expect(f.includes(miss.key), JSON.stringify({ s, f, miss })).toBe(false);
        expect(CASES.find((c) => c.key === miss.key).test(s), JSON.stringify({ s, f, miss })).toBe(false);
        expect(miss.text.endsWith(".")).toBe(false);
      }
    }
  });
  it("says the tables' own numbers: 94% caught at cutoff 3, when one notch higher still catches 9 in 10", () => {
    const s = { common: CLINIC, cut: 3, update: false };
    const { m } = judge(s);
    expect(nearMiss(s, new Set(), "cut").text).toBe(`${pct(m.sensitivity.n, m.sensitivity.d)} caught, but a higher cutoff still catches 9 in 10`);
    expect(pct(m.sensitivity.n, m.sensitivity.d)).toBe("94%");
    expect(share(judge({ ...s, cut: 4 }).m.sensitivity)).toBeGreaterThanOrEqual(0.9);
    const s2 = { common: 15, cut: 5, update: false };
    const m2 = judge(s2).m;
    expect(nearMiss(s2, new Set(["catch"]), "common").text).toBe(`${pct(m2.ppv.n, m2.ppv.d)} of flagged cats are sick; a coin flip is 45% to 55%`);
    const s3 = { common: CLINIC, cut: 0, update: false };
    expect(nearMiss(s3, new Set(["coin"]), "cut").text).toBe(`every cat flagged, ${pct(judge(s3).m.accuracy.n, judge(s3).m.accuracy.d)} right; case 3 needs 95%: more cats with wilt`);
  });
  it("is silent once every case is found, and has a few words for each case's Next", () => {
    expect(nearMiss(START, new Set(CASES.map((c) => c.key)))).toBe(null);
    for (const c of CASES) expect(NEXT[c.key]).toBeTruthy();
  });
});
