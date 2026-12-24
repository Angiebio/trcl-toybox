// tests/pooling.test.js · Toy 9.3, "Pool It Down": pooling and every promise its page makes.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
// Practical: pool.js against the widget (pool, shift); the four pictures; the wiggle test and the
// challenge (forgiven, noticed, a whole window; credit only for the learner's own slides); the
// exact tolerance the page states (half and three quarters, by brute force over every dot spot);
// Siggy's own slides; every tour step's words at its presets; the guide.
// Philosophical: "pooling forgives small shifts" is true only with its conditions attached, so
// the conditions are what get tested.

import { describe, expect, it } from "vitest";
import { pool, slideMap } from "../src/toys/pooling/pool.js";
import { STEPS, SHOW_ALL } from "../src/toys/pooling/steps.js";
import { SIZE, SIZES, KINDS, REACH, PICTURES, DOT, EDGES, CHALLENGE, wiggle, judge, newProgress, doneCount, forgiveness, same, ink, changed } from "../src/toys/pooling/world.js";
import { poolingGuide, GOAL } from "../src/toys/pooling/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { pool as widgetPool, kernelOf, correlate, relu } from "../src/widgets/pixels/conv.js";
import { shift } from "../src/widgets/pixels/resample.js";
import { createGrid, toRows } from "../src/widgets/pixels/grid.js";
import { SIGGY } from "../src/widgets/pixels/pictures.js";

const asGrid = (rows) => { const g = createGrid(rows[0].length, rows.length); g.v = Float64Array.from(rows.flat()); return g; };
const ONE = [[1, 0], [-1, 0], [0, 1], [0, -1]];
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

describe("pool.js", () => {
  it("matches the widget's pooling for every picture, kind and size", () => {
    for (const p of Object.values(PICTURES)) for (const kind of KINDS) for (const size of SIZES) {
      const m = p.make();
      const a = pool(m, size, kind), b = toRows(widgetPool(asGrid(m), { size, kind }));
      expect(a.length).toBe(SIZE / size);
      a.flat().forEach((x, i) => expect(x).toBeCloseTo(b.flat()[i], 12));
    }
  });
  it("slideMap matches the widget's shift, losing what falls off", () => {
    const m = PICTURES.siggy.make();
    for (const [dx, dy] of [[1, 0], [-3, 2], [4, -4], [0, 0]]) expect(slideMap(m, dx, dy)).toEqual(toRows(shift(asGrid(m), dx, dy)));
  });
  it("max keeps the biggest, average the mean; they agree when a window is all one value", () => {
    expect(pool([[1, 0], [0, 0]], 2, "max")).toEqual([[1]]);
    expect(pool([[1, 0], [0, 0]], 2, "average")).toEqual([[0.25]]);
    expect(pool([[1, 1], [1, 1]], 2, "average")).toEqual(pool([[1, 1], [1, 1]], 2, "max"));
    expect(pool([[0.5, 0.5], [0.5, 0.5]], 2, "average")).toEqual([[0.5]]);
  });
});

describe("the pictures", () => {
  it("are 16 × 16 with every square between 0 and 1", () => {
    for (const p of Object.values(PICTURES)) {
      const m = p.make();
      expect(m.length).toBe(SIZE);
      expect(m.every((row) => row.length === SIZE && row.every((x) => x >= 0 && x <= 1))).toBe(true);
    }
  });
  it("Siggy's edges is Toy 9.1's all-edges filter, padded, ReLU'd and divided by 4", () => {
    expect(EDGES).toEqual([[0, -1, 0], [-1, 4, -1], [0, -1, 0]]);
    const want = toRows(relu(correlate(SIGGY(), kernelOf(EDGES), { pad: 1 }))).map((row) => row.map((x) => x / 4));
    expect(PICTURES.edges.make()).toEqual(want);
    expect([...new Set(PICTURES.edges.make().flat())].sort()).toEqual([0, 0.25, 0.5, 0.75, 1]);
  });
  it("one dot sits at the top-left square of its 2-by-2 window", () => {
    const m = PICTURES.dot.make();
    expect(ink(m)).toBe(1);
    expect(m[DOT[0]][DOT[1]]).toBe(1);
    expect(DOT.every((x) => x % 2 === 0)).toBe(true);
    expect(ink(PICTURES.draw.make())).toBe(0);
  });
});

describe("the wiggle test and the challenge", () => {
  const dot = PICTURES.dot.make();
  it("2-by-2 max: the dot's right and down slides are forgiven, left and up noticed", () => {
    const res = ONE.map(([dx, dy]) => wiggle(dot, dx, dy, 2, "max").changed);
    expect(res).toEqual([0, 2, 0, 2]);
  });
  it("a whole-window slide, straight, moves the pooled map over by exactly one square", () => {
    for (const size of SIZES) for (const kind of KINDS) for (const [dx, dy] of ONE) {
      const w = wiggle(dot, dx * size, dy * size, size, kind);
      expect(w.moved).toBe(true);
      expect(same(w.pooled, slideMap(w.before, dx, dy))).toBe(true);
    }
    expect(wiggle(dot, 2, 2, 2, "max").moved).toBe(false); // not straight
    expect(wiggle(dot, 1, 0, 2, "max").moved).toBe(false); // not a whole window
  });
  it("a slide that loses ink off the edge never counts as moved", () => {
    const m = PICTURES.siggy.make();
    expect(wiggle(m, 2, 0, 2, "max").lost).toBe(true);
    expect(wiggle(m, 2, 0, 2, "max").moved).toBe(false);
  });
  it("credit only for the learner's own slides, once each", () => {
    const p = newProgress();
    expect(judge(p, dot, 1, 0, 2, "max", false)).toEqual([]);
    expect(judge(p, dot, 1, 0, 2, "max", true)).toEqual(["forgiven"]);
    expect(judge(p, dot, 1, 0, 2, "max", true)).toEqual([]);
    expect(judge(p, dot, -1, 0, 2, "average", true)).toEqual([]); // average doesn't count for the first two
    expect(judge(p, dot, -1, 0, 2, "max", true)).toEqual(["noticed"]);
    expect(judge(p, dot, 0, 2, 2, "average", true)).toEqual(["over"]);
    expect(doneCount(p)).toBe(CHALLENGE.length);
    expect(judge(newProgress(), PICTURES.draw.make(), 1, 0, 2, "max", true)).toEqual([]); // a blank picture earns nothing
  });
  it("the slide buttons' reach is enough for a whole 4-by-4 window", () => expect(REACH).toBeGreaterThanOrEqual(4));
});

describe("how much pooling forgives (the page's numbers)", () => {
  it("over every spot of one window, 2-by-2 forgives 8 of a dot's 16 one-square slides, 4-by-4 48 of 64", () => {
    expect(forgiveness(2)).toEqual({ tried: 16, forgiven: 8, share: 0.5 });
    expect(forgiveness(4)).toEqual({ tried: 64, forgiven: 48, share: 0.75 });
  });
  it("for 0-and-1 pictures, max pooling notices a slide exactly when some window gains its first ink or loses its last", () => {
    for (let t = 0; t < 300; t++) {
      const m = PICTURES.draw.make();
      for (let k = 0; k < 1 + Math.floor(rnd() * 12); k++) m[2 + Math.floor(rnd() * 12)][2 + Math.floor(rnd() * 12)] = 1;
      const [dx, dy] = ONE[Math.floor(rnd() * 4)];
      const before = pool(m, 2, "max"), after = pool(slideMap(m, dx, dy), 2, "max");
      const gainedOrLost = before.flat().some((x, i) => (x > 0) !== (after.flat()[i] > 0));
      expect(wiggle(m, dx, dy, 2, "max").changed > 0).toBe(gainedOrLost);
    }
  });
  it("a whole-window slide that pushes ink off the edge still moves the small map over (clipped), but doesn't count", () => {
    const w = wiggle(PICTURES.siggy.make(), 2, 0, 2, "max");
    expect([w.shifted, w.lost, w.moved]).toEqual([true, true, false]);
    const down = wiggle(PICTURES.siggy.make(), 0, 2, 2, "max");
    expect([down.shifted, down.lost, down.moved]).toEqual([true, false, true]);
  });
  it("and in general (w − 1)/w, checked by hand for each spot in the window", () => {
    for (const w of SIZES) {
      let n = 0, f = 0;
      for (let o = 0; o < w; o++) { n += 2; f += (o < w - 1 ? 1 : 0) + (o > 0 ? 1 : 0); }
      expect(f / n).toBe((w - 1) / w);
    }
  });
  it("Siggy's whole portrait: none of the four one-square slides forgiven with 2-by-2 max, one (up) with 4-by-4", () => {
    const m = PICTURES.siggy.make();
    expect(ONE.filter(([dx, dy]) => wiggle(m, dx, dy, 2, "max").changed === 0)).toEqual([]);
    expect(ONE.filter(([dx, dy]) => wiggle(m, dx, dy, 4, "max").changed === 0)).toEqual([[0, -1]]);
  });
  it("Goodfellow's 'most outputs don't change' holds for the dot: one-square slides change at most 2 of 64 squares", () => {
    for (const [dx, dy] of ONE) expect(wiggle(PICTURES.dot.make(), dx, dy, 2, "max").changed).toBeLessThanOrEqual(2);
  });
  it("More to try: a three-square line can be forgiven by max and noticed by average; a two-square one never", () => {
    const line = (cells) => { const m = PICTURES.draw.make(); for (const [r, c] of cells) m[r][c] = 1; return m; };
    // the example: row 6, columns 5 to 7, slid one square left
    const m = line([[6, 5], [6, 6], [6, 7]]);
    expect(wiggle(m, -1, 0, 2, "max").changed).toBe(0);
    expect(wiggle(m, -1, 0, 2, "average").changed).toBeGreaterThan(0);
    // a two-square line, anywhere, any direction: never forgiven by max yet noticed by average
    for (let r = 1; r < 14; r++) for (let c = 1; c < 14; c++) for (const [a, b] of [[0, 1], [1, 0]]) {
      const q = line([[r, c], [r + a, c + b]]);
      for (const [dx, dy] of ONE) expect(wiggle(q, dx, dy, 2, "max").changed === 0 && wiggle(q, dx, dy, 2, "average").changed > 0).toBe(false);
    }
  });
  it("average pooling forgives a lone dot's slides exactly when max does", () => {
    for (let t = 0; t < 200; t++) {
      const r = 2 + Math.floor(rnd() * 12), c = 2 + Math.floor(rnd() * 12);
      const m = PICTURES.draw.make(); m[r][c] = 1;
      for (const [dx, dy] of ONE) expect(wiggle(m, dx, dy, 2, "average").changed === 0).toBe(wiggle(m, dx, dy, 2, "max").changed === 0);
    }
  });
});

describe("the tour", () => {
  it("has 5 to 8 steps with words, a task and parts of the bench, and no step slides anything", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.say.length).toBeGreaterThan(40);
      expect(s.task.length).toBeGreaterThan(10);
      expect(s.show.every((x) => SHOW_ALL.includes(x))).toBe(true);
      if (s.focus) expect(s.show).toContain(s.focus);
      expect(s.set.dx ?? 0).toBe(0);
      expect(s.set.dy ?? 0).toBe(0);
    }
  });
  it("step 1: 256 numbers become 64, a quarter as many; its spot holds ink", () => {
    expect(STEPS[0].say).toMatch(/blank squares are 0 and purple ink is 1/);
    const m = PICTURES.siggy.make(), p = pool(m, 2, "max");
    expect([p.length, p.length ** 2 / 256]).toEqual([8, 0.25]);
    const [r, c] = STEPS[0].set.spot;
    expect(p[r][c]).toBe(1);
  });
  it("step 2: one inked square out of four averages to 0.25; max says 1", () => {
    expect(pool([[0, 1], [0, 0]], 2, "average")[0][0]).toBe(0.25);
    expect(pool([[0, 1], [0, 0]], 2, "max")[0][0]).toBe(1);
  });
  it("step 3: four windows across and four down, 16 numbers instead of 256", () => {
    const p = pool(PICTURES.siggy.make(), 4, "max");
    expect([p.length, p.length ** 2]).toEqual([4, 16]);
    expect(STEPS[2].say).toMatch(/16 numbers instead of 256/);
  });
  it("step 4's spot is on an edge of the feature map", () => {
    const [r, c] = STEPS[3].set.spot;
    expect(pool(PICTURES.edges.make(), 2, "max")[r][c]).toBeGreaterThan(0);
  });
  it("steps 5 to 7 use the dot with 2-by-2 max pooling, and step 5's spot holds it", () => {
    for (const s of STEPS.slice(4)) expect(s.set).toMatchObject({ picture: "dot", kind: "max", size: 2 });
    const [r, c] = STEPS[4].set.spot;
    expect(pool(PICTURES.dot.make(), 2, "max")[r][c]).toBe(1);
  });
  it("step 7's half and three quarters are the computed shares", () => {
    expect(STEPS[6].say).toMatch(/a 2-by-2 window forgives 8 of the 16, half; a 4-by-4 window forgives 48 of 64, three quarters/);
    expect([forgiveness(2).share, forgiveness(4).share]).toEqual([0.5, 0.75]);
  });
});

describe("the guide for AI helpers", () => {
  it("states the goal, the rule, the honest numbers and the code", () => {
    const md = agentsMd(poolingGuide("export function pool() {}"));
    expect(md).toContain(GOAL);
    expect(md).toContain("export function pool");
    expect(md).toContain("8 of 16 times (50%) with a 2-by-2 window and 48 of 64 (75%) with 4-by-4");
    expect(md).toContain("none of the four one-square slides is forgiven");
    expect(changed([[1]], [[1]])).toBe(0);
  });
});
