// tests/perceptron.test.js · the promises Toy 1.2's page makes about its world.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder) (v0.2: the street-based squeeze, the start that
//   stays on the map, no ties at the start, and what a nudge really does, after the outside reviews)
// Philosophical: the page says "her first guess makes 9 mistakes", "the starting points take 14
// nudges", "no preset hands you the challenge", "a wrong toy pulls the line toward itself". Each
// sentence is checked here against the code the page runs.

import { describe, expect, it } from "vitest";
import { AXES, NAMES, POINTS, START, RATE, BREAK_ROUNDS, GAP0, SQUEEZE, settle } from "../src/toys/perceptron/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/perceptron/steps.js";
import { perceptronGuide } from "../src/toys/perceptron/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { bestLine, clip, widestGap } from "../src/widgets/plane/lines.js";
import * as P from "../src/widgets/plane/perceptron.js";
import { seeded } from "../src/widgets/plane/mlp.js";

const N0 = settle(POINTS).nudges;

describe("Toy 1.2's world", () => {
  it("every point sits inside the map the widget allows, with a label", () => {
    for (const p of POINTS) {
      for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
      expect([0, 1]).toContain(p.c);
    }
    expect(AXES.x.label).toMatch(/wiggle/);
    expect(NAMES).toHaveLength(2);
  });
  it("the pictured things don't crowd each other on a phone", () => {
    const named = POINTS.filter((p) => p.key);
    for (const a of named) for (const b of named) {
      if (a !== b) expect(Math.hypot(a.x[0] - b.x[0], a.x[1] - b.x[1])).toBeGreaterThan(0.15);
    }
  });
  it("a line can split the starting points", () => {
    expect(bestLine(POINTS).mistakes).toBe(0);
  });
  it("her first guess is backwards: 9 mistakes, all strictly on the wrong side, no ties (step 2's count)", () => {
    expect(P.mistakes({ ...START, bias: true }, POINTS)).toBe(9);
    for (const p of POINTS) expect(P.score(START, p.x)).not.toBe(0);
  });
  it("from her first guess the starting points take 31 nudges to settle (the play-through relies on it)", () => {
    const s = settle(POINTS);
    expect(s.settled).toBe(true);
    expect(s.nudges).toBe(31);
    expect(P.mistakes(s.line, POINTS)).toBe(0);
  });
  it("on the starting map, no nudge throws the line off the map (Gemini's review: 7 of 14 used to)", () => {
    const line = { ...START, w: [...START.w], bias: true };
    let streak = 0, i = 0, nudges = 0;
    while (streak < POINTS.length) {
      if (P.learn(line, POINTS[i++ % POINTS.length], RATE)) { nudges++; streak = 0; expect(clip(line.w, line.b)).not.toBeNull(); } else streak++;
    }
    expect(nudges).toBe(31);
  });
  it("the nudge size is a half (step 4 says 'half of its wiggle')", () => {
    expect(RATE).toBe(0.5);
  });
  it("the starting street is about 0.27 wide, and the play-through's toy halves it (and takes 40 nudges)", () => {
    expect(GAP0).toBeCloseTo(0.2725, 3);
    const pts = [...POINTS, { x: [0.5, 0.28], c: 1 }];
    expect(widestGap(pts)).toBeLessThanOrEqual(SQUEEZE * GAP0);
    expect(widestGap(pts)).toBeGreaterThan(0);
    expect(settle(pts).nudges).toBe(40);
  });
  it("a narrower street usually means more nudges (the page says 'usually', not 'always')", () => {
    let halved = 0, more = 0;
    for (let x = 0.4; x <= 0.95; x += 0.02) for (let y = 0.04; y <= 0.8; y += 0.02) {
      const pts = [...POINTS, { x: [x, y], c: 1 }];
      const g = widestGap(pts);
      if (!(g > 0 && g <= SQUEEZE * GAP0)) continue;
      halved++;
      if (settle(pts).nudges > N0) more++;
    }
    expect(halved).toBeGreaterThan(50); // plenty of places to squeeze
    expect(more / halved).toBeGreaterThan(0.9);
  });
  it("a toy among the not-toys breaks her: no line can split them (the play-through's spot)", () => {
    expect(bestLine([...POINTS, { x: [0.24, 0.62], c: 1 }]).mistakes).toBeGreaterThan(0);
    expect(settle([...POINTS, { x: [0.24, 0.62], c: 1 }], { cap: 500 }).settled).toBe(false);
  });
  it("a nudge moves the missed point's own score toward the right side, and no more is promised (More to try)", () => {
    const rnd = seeded(5);
    for (let k = 0; k < 500; k++) {
      const line = { w: [rnd() * 4 - 2, rnd() * 4 - 2], b: rnd() * 2 - 1, bias: true };
      const p = { x: [rnd(), rnd()], c: rnd() < 0.5 ? 1 : 0 };
      if (!P.isWrong(line, p)) continue;
      const y = P.sign(p);
      const before = y * P.score(line, p.x);
      P.learn(line, p, RATE);
      expect(y * P.score(line, p.x)).toBeGreaterThan(before); // its own score moved its way
    }
    // ...but it isn't always fixed in one nudge, and other points can turn wrong (GPT's example)
    const line = { ...START, w: [...START.w], bias: true };
    let stillWrongAfter = 0, gotWorse = 0, before = P.mistakes(line, POINTS);
    for (let r = 0; r < 12; r++) for (const p of POINTS) {
      if (P.learn(line, p, RATE)) {
        if (P.isWrong(line, p)) stillWrongAfter++;
        const now = P.mistakes(line, POINTS);
        if (now > before) gotWorse++;
        before = now;
      }
    }
    expect(stillWrongAfter).toBeGreaterThan(0);
    expect(gotWorse).toBeGreaterThan(0);
  });
});

describe("Toy 1.2's tour", () => {
  it("has 5 to 8 steps with unique ids, words, and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task).toBeTruthy();
      for (const g of s.show) expect(SHOW_ALL).toContain(g);
      expect(["happy", "puzzled", "blep", "amazed"]).toContain(s.face);
    }
  });
  it("no tour preset hands over the challenge", () => {
    // presets only ever restore the starting points and her first guess
    for (const s of STEPS) {
      const set = s.set || {};
      for (const [k, v] of Object.entries(set)) { expect(["points", "line"]).toContain(k); expect(v).toBe("start"); }
    }
    // settled: her first guess is wrong about the starting points, so training is needed
    expect(P.mistakes({ ...START, bias: true }, POINTS)).toBeGreaterThan(0);
    // squeeze: the starting street is wider than the target
    expect(GAP0).toBeGreaterThan(SQUEEZE * GAP0);
    // broken: the starting points can be split
    expect(bestLine(POINTS).mistakes).toBe(0);
    expect(BREAK_ROUNDS).toBeGreaterThanOrEqual(2);
  });
});

describe("Toy 1.2's guide for AI helpers", () => {
  it("is built from the toy's files and states the computed counts", () => {
    const md = agentsMd(perceptronGuide("// code"));
    expect(md).toContain("Siggy's Perceptron");
    expect(md).toContain(`${N0} nudges`);
    expect(md).toContain(`${(SQUEEZE * GAP0).toFixed(2)} or narrower`);
    expect(md).toContain("about 12 minutes");
    expect(md).toContain("// code");
  });
});
