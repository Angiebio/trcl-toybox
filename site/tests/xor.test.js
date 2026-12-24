// tests/xor.test.js · the promises Toy 1.8's page makes: one line can't, a bend can, no bend can't.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Philosophical: the page's whole argument is three sentences long, and so is the core of this
// file. The rest checks the smaller promises: the two fences, the shrug, the dead ends.

import { describe, expect, it } from "vitest";
import { POINTS, LINE_START, NET, FLAT_STEPS, PATIENCE, SOLVED_LOSS, stuckStats, trainNet } from "../src/toys/xor/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/xor/steps.js";
import { xorGuide } from "../src/toys/xor/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { bestLine, lineMistakes } from "../src/widgets/plane/lines.js";
import { makeNet, step, run, mistakes } from "../src/widgets/plane/mlp.js";
import { lossOf } from "../src/widgets/plane/models.js";

const corner = (p) => `${p.x[0] > 0.5 ? "wiggly" : "still"}-${p.x[1] > 0.5 ? "noisy" : "quiet"}`;

describe("Toy 1.8's world is XOR", () => {
  it("fun exactly when one trick is on, three points per corner, all on the map", () => {
    for (const p of POINTS) {
      expect(p.c).toBe((p.x[0] > 0.5) !== (p.x[1] > 0.5) ? 1 : 0);
      for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
    }
    const counts = {};
    for (const p of POINTS) counts[corner(p)] = (counts[corner(p)] || 0) + 1;
    expect(Object.values(counts)).toEqual([3, 3, 3, 3]);
    expect(POINTS.filter((p) => p.key).map((p) => p.key).sort()).toEqual(["bag", "feather", "sock", "vacuum"]);
  });
  it("one line can't: the best any line can do is 9 of 12 (the heartbreak step)", () => {
    expect(bestLine(POINTS).mistakes).toBe(3);
  });
  it("why 9 is the most: every way of grouping one point per corner into fours makes three little XORs", () => {
    const corners = ["still-quiet", "wiggly-quiet", "still-noisy", "wiggly-noisy"].map((c) => POINTS.filter((p) => corner(p) === c));
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    let groupings = 0;
    for (const a of perms) for (const b of perms) for (const c of perms) {
      const order = [[0, 1, 2], a, b, c];
      for (let g = 0; g < 3; g++) {
        const four = corners.map((pts, k) => pts[order[k][g]]);
        expect(bestLine(four).mistakes).toBeGreaterThanOrEqual(1);
      }
      groupings++;
    }
    expect(groupings).toBe(216);
    // and a line that cuts off just the vacuum's corner gets the other nine right
    expect(lineMistakes([-1, -1], 1.45, POINTS)).toBe(3);
    expect(POINTS.filter((p) => -p.x[0] - p.x[1] + 1.45 <= 0).every((p) => corner(p) === "wiggly-noisy")).toBe(true);
  });
  it("the one line starts worse than its best (6 wrong), so the first tick needs the learner", () => {
    expect(lineMistakes(LINE_START.w, LINE_START.b, POINTS)).toBe(6);
  });
});

describe("a hidden layer with a bend can", () => {
  it("start no. 7 with two tanh helpers solves it", () => {
    const r = trainNet(POINTS, { hidden: 2, seed: NET.seed });
    expect(r.solved).toBe(true);
    expect(mistakes(r.net, POINTS)).toBe(0);
    expect(lossOf(r.net, POINTS)).toBeLessThan(SOLVED_LOSS);
  });
  it("from start no. 7, one helper's zero line runs across the sock's corner and the other's across the vacuum's (the tour says so)", () => {
    const { net } = trainNet(POINTS, { hidden: 2, seed: NET.seed });
    const fenced = net.units.map((u) => {
      const side = (p) => u.w[0] * p.x[0] + u.w[1] * p.x[1] + u.b > 0;
      // which corner sits alone on one side of this helper's line?
      for (const c of ["still-quiet", "wiggly-noisy", "still-noisy", "wiggly-quiet"]) {
        const inside = POINTS.filter((p) => corner(p) === c), outside = POINTS.filter((p) => corner(p) !== c);
        const s = side(inside[0]);
        if (inside.every((p) => side(p) === s) && outside.every((p) => side(p) !== s)) return c;
      }
      return null;
    });
    expect(fenced.sort()).toEqual(["still-quiet", "wiggly-noisy"]);
  });
  it("one bent helper alone still makes a straight border (it takes helpers AND a bend)", () => {
    for (let seed = 1; seed <= 20; seed++) {
      const net = makeNet({ hidden: 1, bend: "tanh", seed });
      for (let t = 0; t < 400; t++) step(net, POINTS, NET.rate);
      const grid = [];
      for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) {
        const x = [i / 12, j / 12];
        grid.push({ x, c: run(net, x).a > 0.5 ? 1 : 0 });
      }
      expect(bestLine(grid).mistakes).toBe(0); // its yes/no answers over the map can be split by one line
    }
  });
  it("start no. 177 misses the 6,000-step deadline but solves later: a deadline can't tell slow from stuck", () => {
    expect(trainNet(POINTS, { hidden: 2, seed: 177 }).solved).toBe(false);
    const late = trainNet(POINTS, { hidden: 2, seed: 177, patience: 4 * PATIENCE });
    expect(late.solved).toBe(true);
    expect(late.steps).toBe(11850);
  });
  it("small networks sometimes miss the deadline, and more helpers miss it less (More to try's numbers)", () => {
    const s = stuckStats();
    expect(s.starts).toBe(200);
    expect(s.patience).toBe(PATIENCE);
    expect(s.stuck[2]).toBeGreaterThan(0);
    expect(s.stuck[3]).toBeLessThanOrEqual(s.stuck[2]);
    expect(s.stuck[4]).toBeLessThanOrEqual(s.stuck[3]);
  }, 30000);
});

describe("the same hidden layer without a bend can't", () => {
  it("after the challenge's steps it has shrugged: log loss ≈ ln 2, every score near one half", () => {
    const net = makeNet({ hidden: NET.hidden, bend: "none", seed: NET.seed });
    for (let t = 0; t < FLAT_STEPS; t++) step(net, POINTS, NET.rate);
    expect(Math.abs(lossOf(net, POINTS) - Math.LN2)).toBeLessThan(0.002);
    for (const p of POINTS) expect(Math.abs(run(net, p.x).a - 0.5)).toBeLessThan(0.05);
  });
  it("never solves it, however long it trains, with any number of helpers", () => {
    for (const hidden of [2, 3, 4]) {
      const net = makeNet({ hidden, bend: "none", seed: 3 });
      for (let t = 0; t < 4000; t++) step(net, POINTS, NET.rate);
      expect(mistakes(net, POINTS)).toBeGreaterThanOrEqual(3);
      expect(lossOf(net, POINTS)).toBeGreaterThan(0.69);
    }
  });
});

describe("Toy 1.8's tour", () => {
  it("has 5 to 8 steps with unique ids and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
  it("no preset trains anything or hands over a tick", () => {
    for (const s of STEPS) {
      const set = s.set || {};
      for (const [k, v] of Object.entries(set)) {
        expect(["points", "mode", "fresh"]).toContain(k);
        if (k === "points") expect(v).toBe("start");
        if (k === "mode") expect(["line", "bend", "flat"]).toContain(v);
        if (k === "fresh") expect(v).toBe(true);
      }
    }
    // a fresh start no. 7 isn't solved before any step
    expect(mistakes(makeNet({ hidden: NET.hidden, bend: "tanh", seed: NET.seed }), POINTS)).toBeGreaterThan(0);
    expect(FLAT_STEPS).toBeGreaterThan(0);
  });
});

describe("Toy 1.8's guide for AI helpers", () => {
  it("states the computed best line and stuck counts", () => {
    const md = agentsMd(xorGuide("// code"));
    const s = stuckStats();
    expect(md).toContain("The XOR Heartbreak");
    expect(md).toContain("9 of 12 right");
    expect(md).toContain(`2 hidden units ${s.stuck[2]}`);
  });
});
