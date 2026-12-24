// tests/bias.test.js · the promises Toy 1.3's page makes about its playroom.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Philosophical: "the pinned line's best is 3", "training with the pin never settles here", "a
// bias is a weight on an input that's always 1", "a pinned line only sees directions". Each one is
// a sentence on the page, and each one is checked here.

import { describe, expect, it } from "vitest";
import { POINTS, START, RATE, MIN_EACH } from "../src/toys/bias/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/bias/steps.js";
import { biasGuide } from "../src/toys/bias/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { bestLine, bestPinned, lineMistakes } from "../src/widgets/plane/lines.js";
import * as P from "../src/widgets/plane/perceptron.js";
import { seeded } from "../src/widgets/plane/mlp.js";

const run = (bias, cap = 3000) => {
  const line = { w: [...START.w], b: 0, bias };
  for (let r = 1; r <= cap; r++) if (P.pass(line, POINTS, RATE) === 0) return { settled: true, rounds: r, line };
  return { settled: false, line };
};

describe("Toy 1.3's playroom", () => {
  it("every point sits inside the map, and both kinds are there", () => {
    for (const p of POINTS) for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
    expect(POINTS.filter((p) => p.c === 1).length).toBeGreaterThanOrEqual(MIN_EACH);
    expect(POINTS.filter((p) => p.c === 0).length).toBeGreaterThanOrEqual(MIN_EACH);
  });
  it("the room's rule matches its data: toys wiggle more than halfway, not-toys less (GPT's review)", () => {
    for (const p of POINTS) expect(p.c === 1 ? p.x[0] > 0.5 : p.x[0] < 0.5).toBe(true);
  });
  it("Fig. 3's argument: in direction order the things run toy, not-toy, toy three times, matching the best stuck line", () => {
    const order = [...POINTS].sort((a, b) => Math.atan2(a.x[1], a.x[0]) - Math.atan2(b.x[1], b.x[0]));
    expect(order.slice(0, 9).map((p) => p.c)).toEqual([1, 0, 1, 1, 0, 1, 1, 0, 1]);
    // every single cut through the order, either way round, makes at least one mistake in each run
    for (let cut = 0; cut <= order.length; cut++) for (const flatIsToy of [true, false]) {
      let wrongInEveryRun = true;
      for (const r of [0, 3, 6]) {
        const wrong = [r, r + 1, r + 2].filter((i) => ((i < cut) === flatIsToy) !== (order[i].c === 1)).length;
        if (wrong < 1) wrongInEveryRun = false;
      }
      expect(wrongInEveryRun).toBe(true);
    }
    expect(bestPinned(POINTS).mistakes).toBe(3);
  });
  it("a free line can split it; a pinned line can't do better than 3 wrong", () => {
    expect(bestLine(POINTS).mistakes).toBe(0);
    expect(bestPinned(POINTS).mistakes).toBe(3);
  });
  it("her starting line is pinned and worse than the pinned best (6 wrong)", () => {
    expect(START.b).toBe(0);
    expect(lineMistakes(START.w, 0, POINTS)).toBe(6);
  });
  it("training with the pin never settles here; with the mood on it does", () => {
    expect(run(false).settled).toBe(false);
    const free = run(true);
    expect(free.settled).toBe(true);
    expect(free.line.b).not.toBe(0);
    expect(P.mistakes(free.line, POINTS)).toBe(0);
  });
  it("erasing the play-through's three points makes a room where the pin doesn't matter", () => {
    const gone = [[0.64, 0.86], [0.34, 0.1], [0.44, 0.3]];
    const left = POINTS.filter((p) => !gone.some((g) => g[0] === p.x[0] && g[1] === p.x[1]));
    expect(left).toHaveLength(POINTS.length - 3);
    expect(bestPinned(left).mistakes).toBe(0);
    // and pinned training settles there
    const line = { w: [...START.w], b: 0, bias: false };
    let settled = false;
    for (let r = 0; r < 3000 && !settled; r++) settled = P.pass(line, left, RATE) === 0;
    expect(settled).toBe(true);
  });
  it("a bias is a weight on an input that's always 1 (the science section)", () => {
    const rnd = seeded(8);
    const pts = Array.from({ length: 12 }, () => ({ x: [rnd(), rnd()], c: rnd() < 0.5 ? 1 : 0 }));
    const withBias = { w: [0.2, -0.4], b: 0.3, bias: true };
    let w3 = [0.2, -0.4, 0.3]; // the same line as three pulls on (x1, x2, 1), no bias
    for (let r = 0; r < 50; r++) for (const p of pts) {
      P.learn(withBias, p, RATE);
      const x3 = [p.x[0], p.x[1], 1], y = p.c === 1 ? 1 : -1;
      const s = Math.round((w3[0] * x3[0] + w3[1] * x3[1] + w3[2]) * 1e9) / 1e9;
      if (y * s <= 0) w3 = w3.map((v, i) => v + RATE * y * x3[i]);
      expect(withBias.w[0]).toBeCloseTo(w3[0], 9);
      expect(withBias.w[1]).toBeCloseTo(w3[1], 9);
      expect(withBias.b).toBeCloseTo(w3[2], 9);
    }
  });
  it("a pinned line only sees each point's direction from the corner (More to try)", () => {
    const rnd = seeded(4);
    for (let k = 0; k < 300; k++) {
      const w = [rnd() * 2 - 1, rnd() * 2 - 1], x = [rnd(), rnd()], t = 0.05 + rnd() * 3;
      expect(Math.sign(P.score({ w, b: 0 }, x))).toBe(Math.sign(P.score({ w, b: 0 }, [t * x[0], t * x[1]])));
    }
  });
});

describe("Toy 1.3's tour", () => {
  it("has 5 to 8 steps with unique ids and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
  it("no preset hands over the challenge: the mood is never switched on, the points and line are only ever reset", () => {
    for (const s of STEPS) {
      const set = s.set || {};
      for (const [k, v] of Object.entries(set)) {
        expect(["points", "line", "bias"]).toContain(k);
        if (k === "bias") expect(v).toBe(false);
        else expect(v).toBe("start");
      }
    }
    // pinned best: the starting line isn't already at it
    expect(lineMistakes(START.w, 0, POINTS)).toBeGreaterThan(bestPinned(POINTS).mistakes);
    // no pin needed: the starting room needs the pin pulled
    expect(bestPinned(POINTS).mistakes).toBeGreaterThan(0);
  });
});

describe("Toy 1.3's guide for AI helpers", () => {
  it("states the computed pinned best and the starting mistakes", () => {
    const md = agentsMd(biasGuide("// code"));
    expect(md).toContain("Why Bias?");
    expect(md).toContain("down to 3 mistakes");
    expect(md).toContain("it makes 6 mistakes");
  });
});
