// tests/perceptron.test.js · the promises Toy 1.2's page makes about its world.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Philosophical: the page says "her first guess makes 9 mistakes", "the starting points take 14
// nudges", "no preset hands you the challenge", "a wrong toy pulls the line toward itself". Each
// sentence is checked here against the code the page runs.

import { describe, expect, it } from "vitest";
import { AXES, NAMES, POINTS, START, RATE, BREAK_ROUNDS, settle } from "../src/toys/perceptron/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/perceptron/steps.js";
import { perceptronGuide } from "../src/toys/perceptron/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { bestLine } from "../src/widgets/plane/lines.js";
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
  it("her first guess is backwards: 9 mistakes (step 2's count)", () => {
    expect(P.mistakes({ ...START, bias: true }, POINTS)).toBe(9);
  });
  it("from her first guess the starting points take 14 nudges to settle (the play-through relies on it)", () => {
    const s = settle(POINTS);
    expect(s.settled).toBe(true);
    expect(s.nudges).toBe(14);
    expect(P.mistakes(s.line, POINTS)).toBe(0);
  });
  it("the nudge size is a half (step 4 says 'half of its wiggle')", () => {
    expect(RATE).toBe(0.5);
  });
  it("a toy added near the purple squares can squeeze her to 2× (the play-through's spot)", () => {
    const s = settle([...POINTS, { x: [0.55, 0.45], c: 1 }]);
    expect(s.settled).toBe(true);
    expect(s.nudges).toBe(40);
    expect(s.nudges).toBeGreaterThanOrEqual(2 * N0);
  });
  it("adding a toy somewhere near the not-toys often squeezes her to 2× (so the hunt is fair)", () => {
    let fit = 0, big = 0;
    for (let x = 0.4; x <= 0.9; x += 0.02) for (let y = 0.05; y <= 0.75; y += 0.02) {
      const s = settle([...POINTS, { x: [x, y], c: 1 }]);
      if (!s.settled) continue;
      fit++;
      if (s.nudges >= 2 * N0) big++;
    }
    expect(big / fit).toBeGreaterThan(0.3);
  });
  it("a toy among the not-toys breaks her: no line can split them (the play-through's spot)", () => {
    expect(bestLine([...POINTS, { x: [0.24, 0.62], c: 1 }]).mistakes).toBeGreaterThan(0);
    expect(settle([...POINTS, { x: [0.24, 0.62], c: 1 }], { cap: 500 }).settled).toBe(false);
  });
  it("a wrong toy always pulls the line toward itself (More to try)", () => {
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
    // squeeze: the starting points alone are below 2×
    expect(settle(POINTS).nudges).toBeLessThan(2 * N0);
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
    expect(md).toContain(`at least ${2 * N0} nudges`);
    expect(md).toContain("about 12 minutes");
    expect(md).toContain("// code");
  });
});
