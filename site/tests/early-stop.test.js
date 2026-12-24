// tests/early-stop.test.js · the promises behind Toy 5.7, "Know When to Stop".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: a stop by hand counts for the honest score)
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
// Philosophical: this toy's claims are about a run (practice keeps falling, the quiz turns around,
// patience 1 quits too soon) and about many runs (stopping usually beats the end, the kept quiz
// score flatters). The run is retrained here; the many runs are read from survey.json, and sample
// worlds are retrained to prove the file still tells the truth.

import { describe, expect, it } from "vitest";
import { makeNet, guess, miss, step, copy, watcher, look } from "../src/toys/early-stop/net.js";
import { worldOf, startNet, run, realMiss, NOTEBOOK, QUIZ, ENVELOPE, EVERY, MAX_STEPS, PATIENCES, PAGE_WORLD, RULES, NOTES, notesFor, spread } from "../src/toys/early-stop/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/early-stop/steps.js";
import { search, summarize } from "../src/toys/early-stop/search.js";
import { surveyWorld, fixedStep, FIXED } from "../src/toys/early-stop/survey.js";
import survey from "../src/toys/early-stop/survey.json";
import { earlyStopGuide, GOAL } from "../src/toys/early-stop/guide.js";
import { agentsMd } from "../src/lib/agents.js";

const F = search();
const S = F.survey;
const sp = (p) => F.stops.find((s) => s.patience === p);
const half = (net, dots) => 0.5 * miss(net, dots) ** 2; // the quantity step() goes downhill on

describe("net.js", () => {
  it("starts as nearly a flat line at the level it's given", () => {
    const net = makeNet({ helpers: 24, seed: 3, level: 5 });
    for (let h = 0; h <= 24; h += 1) expect(Math.abs(guess(net, h) - 5)).toBeLessThan(1);
  });
  it("its step is gradient descent: the move equals rate × the slope found by tiny nudges", () => {
    const w = worldOf(4), net = startNet(w);
    for (let i = 0; i < 50; i++) step(net, w.practice, 0.1); // somewhere in the middle of training
    const before = copy(net), after = copy(net);
    step(after, w.practice, 0.1);
    const eps = 1e-6;
    for (const [key, j] of [["a", 0], ["b", 5], ["v", 11], ["c", null]]) {
      const plus = copy(before), minus = copy(before);
      if (j === null) { plus.c += eps; minus.c -= eps; } else { plus[key][j] += eps; minus[key][j] -= eps; }
      const slope = (half(plus, w.practice) - half(minus, w.practice)) / (2 * eps);
      const moved = j === null ? before.c - after.c : before[key][j] - after[key][j];
      expect(moved / 0.1).toBeCloseTo(slope, 6);
    }
  });
  it("the watcher keeps the best, resets only on a new best (a tie isn't one), and stops after `patience` checks without one", () => {
    const net = makeNet({ seed: 1 });
    const w = watcher(2);
    net.steps = 10; expect(look(w, net, 1.0)).toBe(false); expect(w.at).toBe(10);
    net.steps = 20; expect(look(w, net, 1.0)).toBe(false); expect(w.since).toBe(1); // a tie
    net.steps = 30; expect(look(w, net, 0.9)).toBe(false); expect(w.at).toBe(30); expect(w.since).toBe(0);
    net.steps = 40; expect(look(w, net, 1.2)).toBe(false);
    net.steps = 50; expect(look(w, net, 0.95)).toBe(true); // second check with no new best
    expect(w.best).toBe(0.9); expect(w.kept.steps).toBe(30);
  });
  it("fails loud if training ever blows up", () => {
    const net = makeNet({ seed: 2 });
    expect(() => { for (let i = 0; i < 1000; i++) step(net, [{ x: 3, y: 5 }, { x: 15, y: 1 }], 1e6); }).toThrow(/blew up/);
  });
});

describe("the worlds", () => {
  it("have 20 practice, 10 quiz and 20 envelope checks, spread one to a slice of the day, the same for everyone", () => {
    const w = worldOf(PAGE_WORLD);
    expect(w.practice).toHaveLength(NOTEBOOK - QUIZ);
    expect(w.quiz).toHaveLength(QUIZ);
    expect(w.envelope).toHaveLength(ENVELOPE);
    expect(worldOf(PAGE_WORLD)).toEqual(w);
    expect(worldOf(PAGE_WORLD + 1).practice).not.toEqual(w.practice);
    const t = spread(NOTEBOOK, 5), sl = 24 / NOTEBOOK;
    t.forEach((x, i) => { expect(x).toBeGreaterThanOrEqual(i * sl - 1e-9); expect(x).toBeLessThan((i + 1) * sl + 0.01); });
  });
  it("training is the same every time: the bench, the page and the tests see one run", () => {
    const a = run(PAGE_WORLD, { until: 500, patiences: [] }), b = run(PAGE_WORLD, { until: 500, patiences: [] });
    expect(a.history).toEqual(b.history);
    expect(a.history.at(-1).t).toBe(500);
    expect(a.history.filter((h) => h.t % EVERY !== 0)).toHaveLength(0);
  });
});

describe("the page's world (the tour's narration)", () => {
  it("practice keeps getting better: it never rises from one check to the next", () => {
    expect(F.practiceRise).toBeLessThanOrEqual(1e-9);
    expect(F.end.practice).toBeLessThan(F.start.practice / 3);
  });
  it("the quiz gets better, then turns around: best at step 3,780, far worse by 20,000 and at the end", () => {
    expect(F.best.at).toBe(3780);
    expect(F.best.quiz).toBeLessThan(F.start.quiz - 1);
    expect(F.q20k - F.best.quiz).toBeGreaterThan(RULES.overBy + 1);
    expect(F.end.quiz).toBeGreaterThan(F.best.quiz + 2);
    expect(F.end.real).toBeGreaterThan(F.best.real + 0.3);
  });
  it("patience 1 quits at step 20 keeping the step-10 curve (nearly flat), and the quiz beats it soon after", () => {
    expect(sp(1).stop).toBe(20); expect(sp(1).at).toBe(10);
    expect(sp(1).beatenAt).not.toBeNull();
    expect(sp(1).real).toBeGreaterThan(F.best.real + 0.5);
    expect(sp(3).at).toBe(10);
  });
  it("patience 10, 30 and 100 all keep the run's best curve; patience 30 stops at 4,080", () => {
    for (const p of [10, 30, 100]) expect(sp(p).at).toBe(F.best.at);
    expect(sp(30).stop).toBe(4080);
  });
  it("the kept curve's quiz score flatters it here; the envelope is near its real miss", () => {
    expect(F.best.quiz).toBeLessThan(F.best.real - 0.3);
    expect(Math.abs(F.best.env - F.best.real)).toBeLessThan(0.1);
  });
});

describe("200 worlds (survey.json)", () => {
  it("is what training actually gives: sample worlds retrained match the file to the digit", () => {
    for (const k of [1, PAGE_WORLD, 77, 200]) expect(surveyWorld(k)).toEqual(survey.worlds[k - 1]);
    for (const k of [2, 150]) expect(fixedStep(k)).toEqual(survey.fixed[k - 1]);
    expect(survey.fixedStep).toBe(FIXED);
    expect(survey.worlds).toHaveLength(200);
  }, 60000);
  it("stopping at the quiz's best beat training to the end in most worlds", () => {
    expect(S.bestBeatsEnd).toBeGreaterThan(180);
    expect(S.bestReal).toBeLessThan(S.endReal - 0.3);
  });
  it("more patience never stops sooner; patience 30 usually keeps the same curve as 3, and when not, usually a better one", () => {
    for (const w of survey.worlds) for (let i = 1; i < PATIENCES.length; i++) expect(w.stops[i].stop).toBeGreaterThanOrEqual(w.stops[i - 1].stop);
    expect(S.p30vs3.same).toBeGreaterThan(S.n / 2);
    expect(S.p30vs3.better).toBeGreaterThan(5 * S.p30vs3.worse);
  });
  it("too little patience costs: patience 1 averages a worse kept curve than 30, and often stops in the first 100 steps", () => {
    const p1 = S.byP[0], p30 = S.byP[3];
    expect(p1.real).toBeGreaterThan(p30.real + 0.05);
    expect(p1.within100).toBeGreaterThan(20);
    expect(p30.within100).toBe(0);
  });
  it("the kept curve's quiz score flatters on average; at a step fixed in advance it doesn't; the envelope is about right", () => {
    expect(S.flatter.meanQuiz).toBeLessThan(S.flatter.meanReal - 0.05);
    expect(S.flatter.meanFixedQuiz).toBeGreaterThan(S.flatter.meanFixedReal);
    expect(Math.abs(S.flatter.meanEnv - S.flatter.meanReal)).toBeLessThan(0.05);
    expect(S.flatter.quiz).toBeGreaterThan(S.flatter.fixedQuiz);
  });
  it("summarize reads the same file the page does", () => {
    expect(summarize(survey)).toEqual(S);
  });
});

describe("the tour and the field notes", () => {
  it("has seven steps whose shows name real groups", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
  it("no preset sets a patience that a note rewards (the learner picks 1, 3, 30 or 100 themselves)", () => {
    for (const s of STEPS) {
      if (!s.set || s.set.pi === undefined) continue;
      const p = PATIENCES[s.set.pi];
      expect(p > RULES.impatient && p < RULES.patient).toBe(true);
    }
  });
  it("the envelope step's preset trains to patience 30's stop, which counts for nothing until the learner acts", () => {
    const s = STEPS.find((x) => x.id === "honest");
    expect(PATIENCES[s.set.train]).toBe(30);
    const stops = [{ patience: 30, stop: 4080, best: F.best.quiz, beatenAfter: false }];
    expect(Object.values(notesFor({ touched: false, steps: 4080, quizNow: 1, quizBest: F.best.quiz, stops, opened: true })).some(Boolean)).toBe(false);
  });
  it("each note asks for what its words say", () => {
    const base = { touched: true, steps: 100, quizNow: 1, quizBest: 1, stops: [], opened: false };
    expect(notesFor({ ...base, steps: 20000, quizNow: 1.3, quizBest: 1 }).over).toBe(true);
    expect(notesFor({ ...base, steps: 19990, quizNow: 2, quizBest: 1 }).over).toBe(false);
    expect(notesFor({ ...base, stops: [{ patience: 3, beatenAfter: true }] }).impatient).toBe(true);
    expect(notesFor({ ...base, stops: [{ patience: 3, beatenAfter: false }] }).impatient).toBe(false);
    expect(notesFor({ ...base, stops: [{ patience: 10, beatenAfter: true }] }).impatient).toBe(false);
    expect(notesFor({ ...base, stops: [{ patience: 30 }] }).patient).toBe(true);
    expect(notesFor({ ...base, stops: [{ patience: 10 }] }).patient).toBe(false);
    expect(notesFor({ ...base, opened: true }).honest).toBe(false); // no stop yet
    expect(notesFor({ ...base, opened: true, stops: [{ patience: 10 }] }).honest).toBe(true);
    // a stop by hand (Stop here) has no patience: not impatient, not patient, but honest once opened
    // (24 Dec: the bench used to drop hand stops, so Stop here then Open earned nothing, silently)
    expect(notesFor({ ...base, stops: [{ patience: null, beatenAfter: true }] }).impatient).toBe(false);
    expect(notesFor({ ...base, stops: [{ patience: null }] }).patient).toBe(false);
    expect(notesFor({ ...base, opened: true, stops: [{ patience: null }] }).honest).toBe(true);
    expect(NOTES.map((n) => n.key)).toEqual(["over", "impatient", "patient", "honest"]);
  });
  it("the page's world can earn every note: training past 20,000 overtrains it, patience 1 is beaten after, 30 is patient", () => {
    expect(F.q20k - F.best.quiz).toBeGreaterThanOrEqual(RULES.overBy);
    expect(sp(1).beatenAt).toBeGreaterThan(sp(1).stop);
    expect(MAX_STEPS).toBeGreaterThan(RULES.overSteps);
  });
  it("the AI helper's guide has the page's goal and the page's controls", () => {
    const md = agentsMd(earlyStopGuide("// code"));
    expect(md).toContain(GOAL);
    for (const word of ["Keep training", "New world", "Stop here", "patience", "envelope"]) expect(md).toContain(word);
    expect(realMiss(startNet(worldOf(PAGE_WORLD)))).toBeGreaterThan(1.5);
  });
});
