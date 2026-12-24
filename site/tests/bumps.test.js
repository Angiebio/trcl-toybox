// tests/bumps.test.js · the promises behind Toy 6.1, "Bumps That Bend Space", and the plane widget's
// v0.3 parts under it (rbf.js, rbfModel).
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
// Philosophical: this toy says "can't" three times (no line splits the circle, no single bump splits
// two warm spots, the tour's starting bumps never solve a map) and "can" three times. Every "can't"
// is checked against every line there is (lines.js) or proved with an outline; every "can" with a
// placement that does it.

import { describe, expect, it } from "vitest";
import { closeness, toBumpSpace, score } from "../src/widgets/plane/rbf.js";
import { rbfModel, perceptronModel } from "../src/widgets/plane/models.js";
import * as P from "../src/widgets/plane/perceptron.js";
import { bestLine } from "../src/widgets/plane/lines.js";
import { MAPS, MAP_KEYS, WIDTHS, START_WIDTH, LINE_START, CHALLENGE, HEATER, HEATER2, WINDOW, toSpace, startBumps } from "../src/toys/bumps/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/bumps/steps.js";
import { search, rounds, coverC, coverP } from "../src/toys/bumps/search.js";
import { bumpsGuide, GOAL } from "../src/toys/bumps/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { POINTS as XOR } from "../src/toys/xor/world.js";
import { seeded } from "../src/widgets/fit/rng.js";

const F = search();

describe("rbf.js", () => {
  it("closeness is 1 on the bump and e^(−1/2) one width away, in every direction", () => {
    expect(closeness([0.3, 0.4], [0.3, 0.4], 0.1)).toBe(1);
    for (const [dx, dy] of [[0.1, 0], [0, -0.1], [0.06, 0.08]]) expect(closeness([0.3 + dx, 0.4 + dy], [0.3, 0.4], 0.1)).toBeCloseTo(Math.exp(-0.5), 12);
  });
  it("bump space has two numbers; with no bump B the second is 0 for everyone", () => {
    expect(toBumpSpace([0.5, 0.5], [[0.5, 0.5], null], 0.2)).toEqual([1, 0]);
    expect(toBumpSpace([0.5, 0.5], [[0.5, 0.5], [0.5, 0.7]], 0.2)[1]).toBeCloseTo(Math.exp(-0.5), 12);
  });
  it("the network's score is the perceptron's own score on the closenesses (so both maps count mistakes the same way)", () => {
    const r = seeded(4);
    for (let k = 0; k < 50; k++) {
      const bumps = [[r(), r()], k % 2 ? [r(), r()] : null], line = { w: [4 * r() - 2, 4 * r() - 2], b: r() - 0.5 }, x = [r(), r()], w = 0.05 + 0.4 * r();
      expect(score(x, bumps, w, line)).toBe(P.score(line, toBumpSpace(x, bumps, w)));
    }
  });
});

describe("rbfModel (plane widget v0.3)", () => {
  it("counts the same mistakes on the room map as the perceptron does on the re-plotted spots", () => {
    const r = seeded(9);
    for (const k of MAP_KEYS) {
      for (let t = 0; t < 10; t++) {
        const bumps = [[r(), r()], [r(), r()]], width = WIDTHS[t % WIDTHS.length];
        const cut = perceptronModel({ start: { w: [4 * r() - 2, 4 * r() - 2], b: r() - 0.5 }, bias: true });
        const m = rbfModel({ bumps, width, cut: () => cut.line() });
        expect(m.mistakes(MAPS[k].points)).toBe(cut.mistakes(toSpace(MAPS[k].points, bumps, width)));
      }
    }
  });
  it("offers one handle per bump, and moving a handle moves that bump", () => {
    const m = rbfModel({ bumps: [[0.2, 0.2], null], width: 0.1, cut: () => ({ w: [1, 0], b: -0.5 }) });
    expect(m.handles()).toEqual([{ at: [0.2, 0.2], label: "A" }]);
    m.moveHandle(0, [0.6, 0.4]);
    expect(m.bumps[0]).toEqual([0.6, 0.4]);
    m.bumps[1] = [0.9, 0.9];
    m.moveHandle(1, [0.8, 0.7]);
    expect(m.handles().map((h) => h.label)).toEqual(["A", "B"]);
    expect(m.bumps[1]).toEqual([0.8, 0.7]);
  });
  it("draws a ring at one width and a dashed one at two widths per bump, and the map's landmarks", () => {
    const m = rbfModel({ bumps: [[0.5, 0.5], null], width: 0.1, cut: () => ({ w: [1, 0], b: -0.5 }) });
    m.marks = MAPS.circle.marks;
    const o = m.overlays();
    expect(o.filter((x) => x.kind === "ring")).toHaveLength(2);
    expect(o.filter((x) => x.kind === "image")[0].href).toBe("/art/thing-heater.webp");
  });
  it("fails loud without a cut to read", () => {
    expect(() => rbfModel({ bumps: [null, null] })).toThrow(/cut must be a function/);
  });
  it("has no line(): plane.js would draw a line() as a straight border on the room map (the play-through caught it)", () => {
    const m = rbfModel({ bumps: [[0.5, 0.5], null], width: 0.1, cut: () => ({ w: [1, 0], b: -0.5 }) });
    expect(m.line).toBeUndefined();
    expect(typeof m.score).toBe("function"); // so plane.js draws the border by contour, curved
  });
});

describe("the maps (the page's 'can't's)", () => {
  it("the cozy circle: no straight line does better than calling everything chilly (14 of 22), because every cozy spot is inside the chilly spots' outline", () => {
    expect(F.circle.n).toBe(22);
    expect(F.circle.bestLine).toBe(F.circle.cozy);
    expect(F.circle.cozyInsideChilly).toBe(F.circle.cozy);
  });
  it("two cozy spots: a chilly spot lies exactly between two cozy ones, and every cozy spot is inside the chilly outline, so no single circle (one bump) splits them", () => {
    expect(F.two.between).toBeGreaterThanOrEqual(1);
    expect(F.two.cozyInsideChilly).toBe(F.two.cozy);
    // and in practice: one bump anywhere on a fine grid, at every width, never splits them
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) {
      for (const w of [0.08, 0.13, 0.25]) expect(bestLine(toSpace(MAPS.two.points, [[i / 20, j / 20], null], w)).mistakes).toBeGreaterThan(0);
    }
  });
  it("the fun map is Toy 1.8's XOR, borrowed as it is: the best line gets 9 of 12", () => {
    expect(MAPS.fun.points.map((p) => [p.x, p.c])).toEqual(XOR.map((p) => [p.x, p.c]));
    expect(F.fun.bestLine).toBe(3);
  });
});

describe("the 'can's, and the widths", () => {
  it("bump A on the radiator splits the cozy circle at every width", () => {
    expect(F.circle.solved.every((r) => r.best === 0)).toBe(true);
  });
  it("very narrow bumps make the cut slow: at 0.04 not finished in 5,000 rounds, at 0.06 dozens, from 0.1 one or two", () => {
    const by = Object.fromEntries(F.circle.solved.map((r) => [r.width, r.rounds]));
    expect(by[0.04]).toBeNull();
    expect(by[0.06]).toBeGreaterThan(20);
    for (const w of [0.1, 0.13, 0.16, 0.2]) expect(by[w]).toBeLessThanOrEqual(2);
  });
  it("two bumps on the two warm spots split that map up to width 0.25, not wider; the textbook rule of thumb (0.44) is too wide here", () => {
    expect(F.two.solved.filter((r) => r.best === 0).map((r) => r.width)).toEqual([0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25]);
    expect(F.two.rule.width).toBeGreaterThan(0.4);
    expect(bestLine(toSpace(MAPS.two.points, [HEATER2, WINDOW], 0.4)).mistakes).toBeGreaterThan(0);
  });
  it("on the fun map, bumps on the fun corners split it, and so do bumps on the not-fun corners (as Broomhead and Lowe placed theirs)", () => {
    expect(F.fun.funCorners.every((m) => m === 0)).toBe(true);
    expect(F.fun.dullCorners.every((m) => m === 0)).toBe(true);
  });
  it("the perceptron in bump space finds a cut when one exists (circle, radiator, the starting width)", () => {
    expect(rounds(toSpace(MAPS.circle.points, [HEATER, null], WIDTHS[START_WIDTH]))).not.toBeNull();
  });
});

describe("the tour and the challenge", () => {
  it("has seven steps whose shows name real groups (or the line/hand flags)", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) for (const g of s.show) expect([...SHOW_ALL, "line", "hand"]).toContain(g);
  });
  it("no preset solves a map: at every map's starting bumps and every width, no straight cut in bump space gets every spot", () => {
    for (const k of MAP_KEYS) expect(F[k].preset.every((m) => m > 0)).toBe(true);
    for (const s of STEPS) {
      if (!s.set || s.set.mode !== "bumps") continue;
      const sp = toSpace(MAPS[s.set.map].points, startBumps(s.set.map, s.set.bumps), WIDTHS[s.set.wi]);
      expect(bestLine(sp).mistakes).toBeGreaterThan(0);
    }
  });
  it("the starting cut never splits the circle even with A on the radiator, at any width (so 'too wide' never looks instant)", () => {
    for (const w of WIDTHS) expect(P.mistakes({ ...LINE_START, w: [...LINE_START.w], bias: true }, toSpace(MAPS.circle.points, [HEATER, null], w))).toBeGreaterThan(0);
  });
  it("the starting cut never splits a map at its starting bumps", () => {
    for (const k of MAP_KEYS) for (const w of WIDTHS) {
      expect(P.mistakes({ ...LINE_START, w: [...LINE_START.w], bias: true }, toSpace(MAPS[k].points, startBumps(k, MAPS[k].bumps), w))).toBeGreaterThan(0);
    }
  });
  it("each challenge names its map and bump count, and each is reachable", () => {
    expect(CHALLENGE.map((c) => [c.map, c.bumps])).toEqual([["circle", 1], ["two", 2], ["fun", 2]]);
    expect(bestLine(toSpace(MAPS.circle.points, [HEATER, null], 0.13)).mistakes).toBe(0);
    expect(bestLine(toSpace(MAPS.two.points, [HEATER2, WINDOW], 0.13)).mistakes).toBe(0);
  });
});

describe("Cover's counting formula (the science section's numbers)", () => {
  it("C(N, d) = 2^N when N ≤ d; half the splits at N = 2d; 14 of 16 for four points cut by a line in the plane", () => {
    for (const N of [1, 2, 3, 4, 5]) expect(coverC(N, 5)).toBe(2 ** N);
    for (const d of [2, 3, 5, 10]) expect(coverP(2 * d, d)).toBeCloseTo(0.5, 12);
    expect(coverC(4, 3)).toBe(14);
    expect(F.cover.xor).toEqual({ separable: 14, of: 16 });
  });
});

describe("the guide", () => {
  it("has the page's goal and the page's controls", () => {
    const md = agentsMd(bumpsGuide("// code"));
    expect(md).toContain(GOAL);
    for (const word of ["Fig. 2", "Play", "width", "fun map"]) expect(md).toContain(word);
    expect(HEATER).toEqual(MAPS.circle.marks[0].at);
  });
});
