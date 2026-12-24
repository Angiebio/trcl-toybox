// tests/multiclass.test.js · the promises Toy 3.2's page and tour make, checked against its code.
// v0.2 · 24DEC2026 · Flame Johnson (plane builder) (v0.2: Gemini's review; the last block)
// Philosophical: "a third each where the borders meet", "no island inside a rubber band": small
// sentences, each a theorem about this code or a measurement of it. Both kinds get a test.

import { describe, expect, it } from "vitest";
import { AXES, NAMES, POINTS, NET, SOLVED_LOSS, WATCH_STEPS, TIE, TIE_MAX, trainSoftmax, junction, percents } from "../src/toys/multiclass/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/multiclass/steps.js";
import { facts, multiclassGuide, GOAL } from "../src/toys/multiclass/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { makeClassifier, scores, shares, step, mistakes } from "../src/widgets/plane/softmax.js";
import { territories, borders, softmaxModel, deadHeat } from "../src/widgets/plane/models.js";
import { hull, insideHull } from "../src/widgets/plane/geometry.js";
import { bestLine } from "../src/widgets/plane/lines.js";

const key = (k) => POINTS.find((p) => p.key === k);
const HIDE = [0.2, 0.2]; // where the tour and the play script hide a chase toy among the nap things

describe("Toy 3.2's world", () => {
  it("twelve things, four of each kind, all on the map, spaced for fingers", () => {
    expect(POINTS).toHaveLength(12);
    for (const k of [0, 1, 2]) expect(POINTS.filter((p) => p.c === k)).toHaveLength(4);
    for (const p of POINTS) for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
    for (let i = 0; i < POINTS.length; i++) for (let j = i + 1; j < POINTS.length; j++) {
      expect(Math.hypot(POINTS[i].x[0] - POINTS[j].x[0], POINTS[i].x[1] - POINTS[j].x[1])).toBeGreaterThanOrEqual(0.1);
    }
    expect(NAMES).toEqual(["nap on it", "chase it", "run away"]);
    expect(AXES.x.label).toBe("how much it moves");
  });
  it("step 1: the laser pointer and the robot vacuum both move a lot, and one is silent, one loud", () => {
    expect(key("laser").x[0]).toBeGreaterThan(0.7); expect(key("vacuum").x[0]).toBeGreaterThan(0.7);
    expect(key("laser").x[1]).toBeLessThan(0.15); expect(key("vacuum").x[1]).toBeGreaterThan(0.7);
    expect(key("laser").c).toBe(1); expect(key("vacuum").c).toBe(2);
  });
});

describe("step 2: all zeros is a three-way tie everywhere", () => {
  it("every spot gets a third for every kind, and nothing is marked wrong yet", () => {
    const c = makeClassifier(3);
    for (const x of [[0, 0], [0.5, 0.5], [0.9, 0.1], [0.2, 0.8]]) for (const q of shares(scores(c, x))) expect(q).toBeCloseTo(1 / 3, 12);
    expect(deadHeat(c)).toBe(true);
    const m = softmaxModel();
    for (const p of POINTS) expect(m.isWrong(p)).toBe(false);
    expect(territories(c)).toHaveLength(0);
  });
});

describe("step 3: softmax learns three ways at once", () => {
  it("from zeros, the toy's settings solve the starting points (the page prints the count)", () => {
    const r = trainSoftmax(POINTS);
    expect(r.solved).toBe(true);
    expect(r.steps).toBe(facts().soft.steps);
    expect(mistakes(r.c, POINTS)).toBe(0);
    // and the model the toy runs agrees, step for step
    const m = softmaxModel({ kinds: 3, rate: NET.rate, lambda: NET.lambda, solvedLoss: SOLVED_LOSS });
    let t = 0;
    while (!m.done(POINTS) && t < 5000) { m.tick(POINTS); t++; }
    expect(t).toBe(r.steps);
  });
});

describe("steps 4 and 5: borders are ties, and where they meet it's a third each", () => {
  const { c } = trainSoftmax(POINTS);
  it("three territories, three straight borders, all meeting at one spot on the map", () => {
    const regs = territories(c);
    expect(regs.map((r) => r.c).sort()).toEqual([0, 1, 2]);
    const bs = borders(regs);
    expect(bs).toHaveLength(3);
    const j = junction(c);
    expect(j).not.toBeNull();
    for (const seg of bs) expect(seg.some((e) => Math.hypot(e[0] - j[0], e[1] - j[1]) < 1e-9)).toBe(true);
  });
  it("exactly where they meet, each kind gets a third", () => {
    for (const q of shares(scores(c, junction(c)))) expect(q).toBeCloseTo(1 / 3, 9);
  });
  it("there is a near-tie spot by the meeting point, every kind between a quarter and 40% (and it isn't tiny)", () => {
    const j = junction(c);
    let n = 0;
    for (let i = -40; i <= 40; i++) for (let k = -40; k <= 40; k++) {
      const q = shares(scores(c, [j[0] + i * 0.002, j[1] + k * 0.002]));
      if (Math.min(...q) >= TIE && Math.max(...q) <= TIE_MAX) n++;
    }
    const area = n * 0.002 ** 2;
    expect(Math.sqrt(area / Math.PI)).toBeGreaterThan(0.02); // findable by dragging
    expect(Math.max(0.5, 0.25, 0.25)).toBeGreaterThan(TIE_MAX); // a clear winner (50/25/25) doesn't count
  });
  it("deep inside a territory the share gets close to 100%", () => {
    expect(shares(scores(c, [0.98, 0.02]))[1]).toBeGreaterThan(0.95); // the laser's corner: chase
    expect(shares(scores(c, [0.02, 0.02]))[0]).toBeGreaterThan(0.95); // the box's corner: nap
    expect(shares(scores(c, [0.6, 0.98]))[2]).toBeGreaterThan(0.95);  // up by the dog: run away
  });
});

describe("step 3: every thing right long before solved", () => {
  it("all right after a handful of steps, solved (low ouch too) much later, as Siggy explains", () => {
    const f = facts();
    expect(f.firstRight).toBeGreaterThan(0);
    expect(f.firstRight).toBeLessThan(20);
    expect(f.soft.steps).toBeGreaterThan(10 * f.firstRight);
  });
});

describe("step 6: no island", () => {
  it("the hiding spot is inside the nap things' rubber band, and a fingertip from every thing", () => {
    expect(insideHull(hull(POINTS.filter((p) => p.c === 0).map((p) => p.x)), HIDE)).toBe(true);
    for (const p of POINTS) expect(Math.hypot(p.x[0] - HIDE[0], p.x[1] - HIDE[1]) - (p.key ? 12 / 348 : 0)).toBeGreaterThan(20 / 348);
  });
  it("a chase toy hidden there stays wrong after the challenge's steps, and long after", () => {
    const pts = [...POINTS, { x: HIDE, c: 1 }];
    const c = makeClassifier(3);
    for (let t = 0; t < WATCH_STEPS; t++) step(c, pts, NET.rate, NET.lambda);
    expect(mistakes(c, pts)).toBeGreaterThanOrEqual(1);
    for (let t = 0; t < 5000; t++) step(c, pts, NET.rate, NET.lambda);
    expect(mistakes(c, pts)).toBeGreaterThanOrEqual(1);
    expect(scores(c, HIDE).indexOf(Math.max(...scores(c, HIDE)))).not.toBe(1);
  });
});

describe("no island means something stays wrong, not always the hidden thing (GPT's counterexample)", () => {
  it("with the vacuum moved to (0.70, 0.10), the mouse inside run-away's band can end up right while something else is wrong", () => {
    const pts = POINTS.map((p) => (p.key === "vacuum" ? { ...p, x: [0.7, 0.1] } : p));
    const band = hull(pts.filter((p) => p.c === 2).map((p) => p.x));
    expect(insideHull(band, key("mouse").x)).toBe(true);
    const c = makeClassifier(3);
    for (let t = 0; t < WATCH_STEPS; t++) step(c, pts, NET.rate, NET.lambda);
    expect(mistakes(c, pts)).toBeGreaterThanOrEqual(1); // convexity: something is wrong
    const win = (x) => { const s = scores(c, x); return s.indexOf(Math.max(...s)); };
    expect(win(key("mouse").x)).toBe(1);                  // ...but here it isn't the hidden mouse
  });
});

describe("More to try: erasing a kind doesn't make a two-score model", () => {
  it("with every run-away thing erased, run away keeps a whisper of share and no territory", () => {
    const pts = POINTS.filter((p) => p.c !== 2);
    const c = makeClassifier(3);
    for (let t = 0; t < 2000; t++) step(c, pts, NET.rate, NET.lambda);
    expect(territories(c).map((r) => r.c).sort()).toEqual([0, 1]);
    for (const x of [[0, 0], [1, 1], [0, 1], [1, 0], [0.5, 0.5]]) {
      const q = shares(scores(c, x))[2];
      expect(q).toBeGreaterThan(0);
      expect(q).toBeLessThan(0.01);
    }
  });
});

describe("step 7: the multiclass perceptron", () => {
  it("settles on the starting points (the page prints its nudges and rounds)", () => {
    const f = facts();
    expect(f.perc.settled).toBe(true);
    expect(f.perc.nudges).toBeGreaterThan(0);
    expect(f.perc.rounds).toBeGreaterThan(0);
  });
});

describe("the challenge and the tour", () => {
  it("no preset trains, and a fresh brain solves nothing", () => {
    for (const s of STEPS) {
      for (const [k, v] of Object.entries(s.set || {})) {
        expect(["points", "brain", "fresh", "brush", "bands"]).toContain(k);
        if (k === "points") expect(v).toBe("start");
        if (k === "brain") expect(["softmax", "perceptron"]).toContain(v);
        if (k === "fresh") expect(v).toBe(true);
        if (k === "brush") expect(["probe", "1", "0", "2", "erase"]).toContain(v);
      }
    }
    const m = softmaxModel();
    expect(m.done(POINTS)).toBe(false); // so the sort tick, and the tie tick (which needs "solved"), wait for the learner
  });
  it("has 5 to 8 steps with unique ids and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
});

describe("percents(): shares shown so they add up", () => {
  it("always totals exactly 100.0, and a tiny share never shows as 0.0", () => {
    const sum = (a) => a.reduce((s, v) => s + (v === "<0.1" ? 0 : Number(v)), 0);
    expect(percents([1 / 3, 1 / 3, 1 / 3]).map(Number).sort()).toEqual([33.3, 33.3, 33.4]); // (the toy prints "1/3" for an exact tie)
    expect(sum(percents([1 / 3, 1 / 3, 1 / 3]))).toBeCloseTo(100, 9);
    expect(sum(percents([0.666666, 0.333333, 0.000001]))).toBeCloseTo(100, 9);
    expect(percents([0.9996, 0.0003, 0.0001])[2]).toBe("<0.1");
    const rnd = (() => { let s = 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
    for (let k = 0; k < 200; k++) {
      const raw = [rnd(), rnd(), rnd()], t = raw[0] + raw[1] + raw[2];
      const p = percents(raw.map((v) => v / t));
      const shown = p.map((v) => (v === "<0.1" ? 0 : Number(v)));
      expect(Math.round(shown.reduce((s, v) => s + v, 0) * 10)).toBe(1000);
    }
  });
});

describe("Toy 3.2's guide for AI helpers", () => {
  it("says the page's goal and the computed numbers, and its own checks pass", () => {
    const g = multiclassGuide("// code");
    expect(Object.values(g._checks).every(Boolean)).toBe(true);
    const md = agentsMd(g);
    expect(md).toContain("More Than Two Kinds");
    expect(g.goal.toLowerCase()).toContain("sort things three ways");
    expect(GOAL).toContain("three ways");
    expect(md).toContain(`${facts().soft.steps} steps`);
    expect(md).toContain(`${Math.round(TIE * 100)}%`);
  });
});

describe("v0.3: what Gemini's review asked us to make true", () => {
  const trainUntilDone = (c, pts, cap = 20000) => {
    let t = 0;
    const avg = () => pts.reduce((a, p) => a - Math.log(shares(scores(c, p.x))[p.c]), 0) / pts.length;
    while (!(mistakes(c, pts) === 0 && avg() < SOLVED_LOSS) && t < cap) { step(c, pts, NET.rate, NET.lambda); t++; }
    return t;
  };
  it("erasing the run-away things from a fresh start: a whisper of share everywhere, and no territory", () => {
    const eight = POINTS.filter((p) => p.c !== 2);
    const r = trainSoftmax(eight);
    expect(r.solved).toBe(true);
    expect(territories(r.c).map((t) => t.c)).not.toContain(2);
    let lo = 1, hi = 0;
    for (let i = 0; i <= 50; i++) for (let j = 0; j <= 50; j++) { const q = shares(scores(r.c, [i / 50, j / 50]))[2]; lo = Math.min(lo, q); hi = Math.max(hi, q); }
    expect(lo).toBeGreaterThan(0);
    expect(hi).toBeLessThan(0.01);
  });
  it("…but without Reset, a brain trained on all twelve keeps the run-away territory (so the page says press Reset)", () => {
    const c = trainSoftmax(POINTS).c;
    const eight = POINTS.filter((p) => p.c !== 2);
    expect(trainUntilDone(c, eight)).toBeLessThan(100);
    expect(territories(c).map((t) => t.c)).toContain(2);
  });
  it("every brain starts at an average ouch of ln 3, which the page prints as 1.10", () => {
    const m = softmaxModel({ kinds: 3, rate: NET.rate, lambda: NET.lambda, solvedLoss: SOLVED_LOSS });
    expect(m.avgOuch(POINTS)).toBeCloseTo(Math.log(3), 12);
    expect(Math.log(3).toFixed(2)).toBe("1.10");
    expect(Math.round(100 * Math.exp(-SOLVED_LOSS))).toBe(86);
  });
  it("three strips, chase between nap and run away: no straight line splits chase from the rest, and softmax sorts all nine", () => {
    const pts = [];
    for (const [c, x] of [[0, 0.15], [1, 0.5], [2, 0.85]]) for (const y of [0.2, 0.5, 0.8]) pts.push({ x: [x + (y - 0.5) * 0.1, y], c });
    expect(bestLine(pts.map((p) => ({ x: p.x, c: p.c === 1 ? 1 : 0 }))).mistakes).toBeGreaterThanOrEqual(1);
    const r = trainSoftmax(pts);
    expect(mistakes(r.c, pts)).toBe(0); // every thing sorted (the strips need big numbers to get sure, so "solved" takes longer)
  });
  it("the tour: shares are estimates, not scores; the hidden thing can't be reached by an island or a bay; step 7 restores the points", () => {
    expect(STEPS.find((s) => s.id === "shares").say).toMatch(/an estimate, not a promise/);
    expect(STEPS.find((s) => s.id === "shares").say).not.toMatch(/a score, not a promise/);
    expect(STEPS.find((s) => s.id === "island").say).toMatch(/bay/);
    const p = STEPS.find((s) => s.id === "perceptron");
    expect(p.set).toMatchObject({ points: "start", brain: "perceptron", fresh: true });
    expect(p.task).toMatch(/starting points back/);
    expect(STEPS.find((s) => s.id === "challenge").set).toMatchObject({ brain: "softmax", fresh: true });
  });
});
