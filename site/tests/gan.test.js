// tests/gan.test.js · the promises behind Toy 12.5, "Forger and Detective".
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: the held-out retries of the grid's winners)
// Philosophical: this toy's claims are about one run (where the fakes go, what the detective says,
// when the hops come) and about many runs (how often both humps get covered, and what changes the
// odds). The run is retrained here; the many runs are read from survey.json, and sample runs are
// retrained to prove the file still tells the truth.

import { describe, expect, it } from "vitest";
import { round, score } from "../src/widgets/gan/gan.js";
import { fakesOf, verdict } from "../src/widgets/gan/judge.js";
import {
  DIARY_MIN, DIARY_SIZE, HUMPS, ZONES, SHOWN, REAL_SHARES, RATES_G, RATES_D, TURNS, M, ROUNDS, EVERY, PAGE, PAGE_RUN, BATCH, ODDS_NEED,
  NOTES, notesFor, newGan, judge, runOnce, toX, toNap, settingsKey,
} from "../src/toys/gan/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/gan/steps.js";
import { search, summarize, IDEAL_ONE_HUMP } from "../src/toys/gan/search.js";
import { surveyRun, batchAt, CONTRASTS, RUNS, GRID, HELDOUT, HELD_FROM } from "../src/toys/gan/survey.js";
import survey from "../src/toys/gan/survey.json";
import { ganGuide, GOAL } from "../src/toys/gan/guide.js";
import { agentsMd } from "../src/lib/agents.js";

const F = search();
const S = F.survey;
const T = (k) => S.by[k].t;

describe("Siggy's diary", () => {
  it("has 240 naps, alternating catnap and long nap, all on the paper (0 to 120 minutes)", () => {
    expect(DIARY_MIN).toHaveLength(DIARY_SIZE);
    expect(DIARY_SIZE).toBe(240);
    for (const x of DIARY_MIN) { expect(x).toBeGreaterThan(SHOWN[0]); expect(x).toBeLessThan(SHOWN[1]); }
    const cat = DIARY_MIN.filter((_, i) => i % 2 === 0), lng = DIARY_MIN.filter((_, i) => i % 2 === 1);
    const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
    expect(Math.abs(mean(cat) - HUMPS.catnap.mid)).toBeLessThan(1.5);
    expect(Math.abs(mean(lng) - HUMPS.long.mid)).toBeLessThan(2.5);
  });
  it("about 48% of the real naps fall in each zone (the tour's words)", () => {
    expect(Math.round(100 * REAL_SHARES.catnap)).toBe(48);
    expect(Math.round(100 * REAL_SHARES.long)).toBe(48);
    expect(STEPS.find((s) => s.id === "twenty").note).toContain("about 48% are in each");
  });
  it("the zones are two spreads each side of each hump", () => {
    expect(ZONES.catnap).toEqual([HUMPS.catnap.mid - 2 * HUMPS.catnap.spread, HUMPS.catnap.mid + 2 * HUMPS.catnap.spread]);
    expect(ZONES.long).toEqual([HUMPS.long.mid - 2 * HUMPS.long.spread, HUMPS.long.mid + 2 * HUMPS.long.spread]);
  });
});

describe("the page's run, no. 27 (the tour's narration)", () => {
  const a0 = F.at[0], a30 = F.at[30], a300 = F.at[300], a1500 = F.at[1500];
  it("starts with every fake between the humps (about 45 to 49 minutes), where no real nap is", () => {
    expect(a0.lo).toBeGreaterThan(44); expect(a0.hi).toBeLessThan(49.5);
    expect(DIARY_MIN.some((x) => x >= a0.lo && x <= a0.hi)).toBe(false);
    expect(a0.shares).toEqual({ catnap: 0, long: 0 });
    expect(a0.sMin).toBeGreaterThan(0.25); expect(a0.sMax).toBeLessThan(0.7); // "about 0.3 to 0.7"
  });
  it("+10 rounds three times: by round 30 every fake is in the long-nap zone", () => {
    expect(F.at[10].shares.long).toBe(0);
    expect(a30.shares.long).toBe(1);
  });
  it("round 300: every fake a long nap; the detective scores a catnap 0.90 and a long nap 0.34", () => {
    expect(a300.shares).toEqual({ catnap: 0, long: 1 });
    expect(a300.s20.toFixed(2)).toBe("0.90");
    expect(a300.s80.toFixed(2)).toBe("0.34");
  });
  it("round 300: under the fakes the green line is nearly flat, while across the gap it climbs a lot", () => {
    expect(Math.abs(a300.slopeMid)).toBeLessThan(0.005);
    expect(a300.s30 - a300.s65).toBeGreaterThan(0.4);
  });
  it("from round 300 to the first hop, the score stays low on long naps and rises in the gap", () => {
    const g = newGan(PAGE, PAGE_RUN);
    let gap300 = 0, gapLate = 0, longMax = 0;
    for (let t = 1; t <= 570; t++) {
      round(g);
      if (t === 300) gap300 = score(g, toX(50));
      if (t >= 300) longMax = Math.max(longMax, score(g, toX(80)));
      if (t === 570) gapLate = score(g, toX(50));
    }
    expect(longMax).toBeLessThan(0.4);
    expect(gapLate).toBeGreaterThan(gap300 + 0.05);
  });
  it("three hops, at rounds 600, 1,560 and 2,430; never both humps; ends on catnaps only", () => {
    expect(F.trace.hops).toBe(3);
    expect(F.trace.hopAt).toEqual([600, 1560, 2430]);
    expect(F.trace.states).not.toContain("b");
    expect(F.trace.verdict).toBe("catnap");
    expect(F.trace.end).toEqual({ catnap: 1, long: 0 });
  });
  it("stuck on catnaps, the detective scores like the perfect one would: about 1/3 on catnaps, near 1 on long naps", () => {
    expect(Math.abs(a1500.s20 - 1 / 3)).toBeLessThan(0.05);
    expect(a1500.s80).toBeGreaterThan(0.9);
  });
  it("and its ouches (rounds 1,001–1,500) are near the perfect detective's 0.48 and 1.10", () => {
    expect(IDEAL_ONE_HUMP.ouchD).toBeCloseTo(0.4774, 4);
    expect(IDEAL_ONE_HUMP.ouchG).toBeCloseTo(Math.log(3), 12);
    expect(IDEAL_ONE_HUMP.both).toBeCloseTo(0.6931, 4);
    expect(Math.abs(F.window.ouchD - IDEAL_ONE_HUMP.ouchD)).toBeLessThan(0.06);
    expect(Math.abs(F.window.ouchG - IDEAL_ONE_HUMP.ouchG)).toBeLessThan(0.06);
  });
  it("the 2014 paper's measure prefers both humps: one hump of two scores −log 4 + 2·(¾ log 4/3), worse than −log 4", () => {
    const jsdOne = 0.75 * Math.log(4 / 3);
    expect(-Math.log(4) + 2 * jsdOne).toBeCloseTo(-0.955, 3);
    expect(-Math.log(4) + 2 * jsdOne).toBeGreaterThan(-Math.log(4));
  });
  it("is the run runOnce gives, the run the bench trains in steps", () => {
    const g = newGan(PAGE, PAGE_RUN);
    for (let t = 0; t < ROUNDS; t += 50) for (let i = 0; i < 50; i++) round(g); // the batch's chunks
    expect(judge(g)).toEqual(F.trace.end);
  });
});

describe("survey.json is what training actually gives", () => {
  it("sample runs retrained match the file to the digit", () => {
    const by = Object.fromEntries(survey.contrasts.map((c) => [c.key, c]));
    for (const run of [1, PAGE_RUN, 200]) expect(surveyRun(PAGE, run)).toEqual(by.page.runs[run - 1]);
    for (const [key, run] of [["quickD", 5], ["turns3", 12], ["slowG", 40], ["slowD", 9], ["overkill", 3], ["paperRule", 7]]) {
      const c = CONTRASTS.find((x) => x.key === key);
      expect(surveyRun(c.s, run, c.rule)).toEqual(by[key].runs[run - 1]);
    }
  }, 60000);
  it("the twenty at the page's settings and at one other setting match the grid", () => {
    for (const s of [PAGE, { rateG: 0.01, rateD: 0.5, k: 1 }]) {
      const want = survey.grid.find((g) => settingsKey(g) === settingsKey(s));
      expect(batchAt(s)).toEqual(want);
    }
  }, 60000);
  it("the held-out retries are runs 21 to 220 of the grid's two winners and the one-change setting, as trained", () => {
    const keys = S.grid.bestAt.map((g) => settingsKey(g));
    expect(keys).toEqual(["best1", "best2"].map((k) => settingsKey(HELDOUT.find((h) => h.key === k).s)));
    for (const h of survey.heldout) {
      expect(h.from).toBe(HELD_FROM);
      expect(h.runs).toHaveLength(RUNS);
      expect(h.runs[0][0]).toBe(HELD_FROM);
      const run = HELD_FROM + 37;
      expect(surveyRun(h.settings, run)).toEqual(h.runs[37]);
    }
    expect(S.grid.oneChange).toBeGreaterThanOrEqual(ODDS_NEED);
  }, 60000);
  it("covers every setting on the sliders, 200 runs per contrast, made with the bench's rules", () => {
    expect(survey.grid).toHaveLength(RATES_G.length * RATES_D.length * TURNS.length);
    expect(GRID).toHaveLength(168);
    for (const c of survey.contrasts) expect(c.runs).toHaveLength(RUNS);
    expect([survey.rounds, survey.every, survey.m, survey.batch]).toEqual([ROUNDS, EVERY, M, BATCH]);
  });
});

describe("what the page says about many runs", () => {
  it("at the page's settings most runs don't cover both humps, nearly all hop, and covering both is sticky", () => {
    expect(T("page").b).toBeLessThan(S.n / 2);
    expect(S.hoppedAll).toBeGreaterThan(0.9 * S.n);
    expect(S.medianHops).toBeGreaterThan(F.trace.hops); // run 27 hops less than most: the page says so
    expect(S.keptBoth).toBeGreaterThanOrEqual(S.everBoth - 5);
  });
  it("one change at a time: quicker detective, more turns and a slower forger help; a slower detective hurts; past a point more detective hurts again", () => {
    expect(T("quickD").b).toBeGreaterThan(T("page").b);
    expect(T("turns3").b).toBeGreaterThan(T("page").b);
    expect(T("slowG").b).toBeGreaterThan(T("page").b);
    expect(T("slowD").b).toBeLessThan(T("page").b);
    expect(T("overkill").b).toBeLessThan(T("quickD").b);
  });
  it("the paper's original rule covered both humps more often here than the swap did", () => {
    expect(T("paperRule").b).toBeGreaterThan(T("page").b);
  });
  it("the judge's bar barely matters: a tenth or three tenths relabels only a few endings", () => {
    expect(S.relabel10).toBeLessThanOrEqual(5);
    expect(S.relabel30).toBeLessThanOrEqual(10);
  });
  it("the challenge can be met, with one big change, and the page's settings don't meet it", () => {
    expect(S.grid.reach).toBeGreaterThan(0);
    expect(S.grid.page).toBeLessThan(ODDS_NEED);
    const oneChange = survey.grid.filter((g) => g.both >= ODDS_NEED && (g.rateG !== PAGE.rateG) + (g.rateD !== PAGE.rateD) + (g.k !== PAGE.k) === 1);
    expect(oneChange.length).toBeGreaterThan(0);
    expect(summarize()).toEqual(S);
  });
});

describe("the tour and the field notes", () => {
  it("has seven steps, and every preset is the page's run at the page's settings", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    // toy.js apply(): any step with `set` resets to PAGE and PAGE_RUN; train presets only add rounds
    for (const s of STEPS.filter((x) => x.set)) expect(Object.keys(s.set).every((k) => ["fresh", "train"].includes(k))).toBe(true);
    expect(STEPS[0].set).toEqual({ fresh: true });
    expect(STEPS.find((s) => s.id === "collapse").set).toEqual({ train: 300 });
  });
  it("no preset can earn a note: its run isn't the learner's, and its settings give fewer than 15 of 20", () => {
    expect(notesFor({ own: false, hops: 9, end: "both", batch: { own: false, both: 20 } })).toEqual({ hop: false, both: false, odds: false });
    const pageBatch = survey.grid.find((g) => settingsKey(g) === settingsKey(PAGE));
    expect(pageBatch.both).toBeLessThan(ODDS_NEED);
  });
  it("notes: a hop in a run you chose; a run you chose ending on both; 15 of 20 with settings you chose", () => {
    expect(notesFor({ own: true, hops: 1 })).toEqual({ hop: true, both: false, odds: false });
    expect(notesFor({ own: true, hops: 0, end: "both" })).toEqual({ hop: false, both: true, odds: false });
    expect(notesFor({ own: true, end: "catnap" }).both).toBe(false);
    expect(notesFor({ own: false, batch: { own: true, both: ODDS_NEED } }).odds).toBe(true);
    expect(notesFor({ own: true, batch: { own: true, both: ODDS_NEED - 1 } }).odds).toBe(false);
    expect(NOTES.map((n) => n.key)).toEqual(["hop", "both", "odds"]);
  });
  it("the words match the world: 240 naps, 16 a step, runs 1 to 20, 15 of 20, 3,000 rounds", () => {
    const text = STEPS.map((s) => `${s.say} ${s.task} ${s.note || ""}`).join(" ");
    expect(text).toContain(`${DIARY_SIZE} naps`);
    expect(text).toContain(`${M} real naps and ${M} fakes`);
    expect(text).toContain(`runs 1 to ${BATCH}`);
    expect(text).toContain(`${ODDS_NEED} of ${BATCH}`);
    expect(text).toContain("3,000");
    expect(PAGE.k).toBe(1); // step 2's note describes one detective step per round
  });
  it("the tour's quotes are the sources' words", () => {
    const text = STEPS.map((s) => `${s.say} ${s.note || ""}`).join(" ");
    expect(text).toContain("\u201coften seem to oscillate\u201d");
    expect(text).toContain("\u201cmust not be trained too much without updating\u201d");
  });
});

describe("the AI helper's guide", () => {
  it("describes this page: its goal, its run, its counts, nothing undefined", () => {
    const md = agentsMd(ganGuide("// code"));
    expect(md).toContain(GOAL);
    expect(md).toContain("600, 1,560, 2,430");
    expect(md).toContain(`${T("page").b} ended covering both humps`);
    expect(md).not.toMatch(/undefined|NaN/);
    for (const s of STEPS) expect(md).toContain(s.title);
  });
  it("its goal has no jargon in it", () => {
    for (const w of ["GAN", "generator", "discriminator", "mode collapse", "loss"]) expect(GOAL).not.toContain(w);
  });
});

describe("the forger's fakes as the page draws them", () => {
  it("fakesOf gives 400 nap lengths, judged into the same shares as judge()", () => {
    const g = newGan(PAGE, 3);
    for (let t = 0; t < 400; t++) round(g);
    const f = fakesOf(g, toNap);
    expect(f).toHaveLength(400);
    const sh = judge(g);
    expect(f.filter((x) => x >= ZONES.catnap[0] && x <= ZONES.catnap[1]).length / 400).toBe(sh.catnap);
    expect(verdict(sh)).toMatch(/both|catnap|long|neither/);
  });
  it("runOnce's record has one letter per check", () => {
    const r = runOnce(PAGE, 2, { rounds: 300 });
    expect(r.states).toHaveLength(300 / EVERY);
  });
});
