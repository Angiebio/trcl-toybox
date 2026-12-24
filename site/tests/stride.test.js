// tests/stride.test.js · Toy 9.2, "Padding and Strides": the size rule and every promise its page makes.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
// Practical: size.js against the widget (outSize, correlate) for every setting the bench can make;
// the picture crop; the rounds (each try belongs to its round, a miss always brings a different
// answer, credit only before the map is shown); every number in Siggy's tour at its presets; the
// page's corner, center and 1989 numbers; the guide.
// Philosophical: a toy that asks for predictions had better be right itself, every time.

import { describe, expect, it } from "vitest";
import { startSpots, mapSize, slide } from "../src/toys/stride/size.js";
import { STEPS, SHOW_ALL } from "../src/toys/stride/steps.js";
import { N, KS, PS, SS, ROUNDS, ALL_SETTINGS, picture, explain, tryOf, judge, newProgress, doneCount, nextRound } from "../src/toys/stride/world.js";
import { strideGuide, GOAL } from "../src/toys/stride/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { outSize, visits, correlate, kernelOf } from "../src/widgets/pixels/conv.js";
import { toRows, createGrid } from "../src/widgets/pixels/grid.js";
import { SIGGY_ART } from "../src/widgets/pixels/pictures.js";

const ones = (k) => kernelOf(Array.from({ length: k }, () => Array(k).fill(1)));
const asGrid = (rows) => { const g = createGrid(rows.length, rows.length); g.v.set(rows.flat()); return g; };

describe("size.js", () => {
  it("counting the starting spots and the one-line rule agree with the widget, for every setting", () => {
    expect(ALL_SETTINGS.length).toBe((N.max - N.min + 1) * KS.length * PS.length * SS.length);
    for (const { n, k, p, s } of ALL_SETTINGS) {
      expect(startSpots(n, k, p, s).length).toBe(mapSize(n, k, p, s));
      expect(mapSize(n, k, p, s)).toBe(outSize(n, k, p, s));
    }
  });
  it("the slide counts the ink under the window, as the widget's all-ones convolution does", () => {
    for (const { n, k, p, s } of ALL_SETTINGS) {
      const pic = picture(n);
      const m = slide(pic, k, p, s);
      expect(m.length).toBe(mapSize(n, k, p, s));
      expect(m).toEqual(toRows(correlate(asGrid(pic), ones(k), { pad: p, stride: s })));
    }
  });
  it("the window never hangs past the padding: the last spot ends inside", () => {
    for (const { n, k, p, s } of ALL_SETTINGS) {
      const sp = startSpots(n, k, p, s);
      expect(sp[0]).toBe(0);
      expect(sp[sp.length - 1] + k).toBeLessThanOrEqual(n + 2 * p);
      expect(sp[sp.length - 1] + s + k).toBeGreaterThan(n + 2 * p);
    }
  });
});

describe("the picture and the explanation", () => {
  it("is the middle n × n of Siggy's portrait, and only widths the slider offers", () => {
    for (let n = N.min; n <= N.max; n++) {
      const pic = picture(n);
      expect(pic.length).toBe(n);
      expect(pic.every((row) => row.length === n && row.every((x) => x === 0 || x === 1))).toBe(true);
      expect(pic.flat().some((x) => x === 1)).toBe(true);
    }
    expect(picture(12)[0].join("")).toBe([...SIGGY_ART[1].slice(2, 14)].map((ch) => (ch === "#" ? 1 : 0)).join(""));
    expect(() => picture(4)).toThrow();
    expect(() => picture(13)).toThrow();
  });
  it("explain's room, whole steps and leftover add up to the size", () => {
    for (const x of ALL_SETTINGS) {
      const e = explain(x);
      expect(e.room).toBe(x.n + 2 * x.p - x.k);
      expect(e.steps * x.s + e.left).toBe(e.room);
      expect(e.left).toBeLessThan(x.s);
      expect(e.steps + 1).toBe(e.size);
    }
  });
});

describe("the prediction rounds", () => {
  it("every written try belongs to its round and fits the controls", () => {
    for (const r of ROUNDS) for (const x of r.tries) {
      expect(r.test(x)).toBe(true);
      expect(ALL_SETTINGS.some((y) => y.n === x.n && y.k === x.k && y.p === x.p && y.s === x.s)).toBe(true);
    }
  });
  it("round 4's settings really have a step that doesn't fit; round 3's fit exactly", () => {
    for (let t = 0; t < 12; t++) {
      expect(explain(tryOf(3, t)).left).toBeGreaterThan(0);
      expect(explain(tryOf(2, t)).left).toBe(0);
    }
  });
  it("after a miss, the next try is a different setting of the same kind with a different answer", () => {
    ROUNDS.forEach((r, i) => {
      for (let t = 1; t < 40; t++) {
        const a = tryOf(i, t - 1), b = tryOf(i, t);
        expect(r.test(b)).toBe(true);
        expect(mapSize(b.n, b.k, b.p, b.s)).not.toBe(mapSize(a.n, a.k, a.p, a.s));
      }
    });
  });
  it("credit only for a fresh prediction: right ticks, wrong moves on, a shown map earns nothing", () => {
    const p = newProgress();
    const x = tryOf(0, 0), right = mapSize(x.n, x.k, x.p, x.s);
    expect(judge(p, 0, right, false)).toBeNull();
    expect(judge(p, 0, 3.5, true)).toBeNull();
    expect(judge(p, null, right, true)).toBeNull();
    expect(judge(p, 0, right + 1, true)).toBe("wrong");
    expect(p.tries[0]).toBe(1);
    const y = tryOf(0, 1);
    expect(judge(p, 0, right, true)).toBe(mapSize(y.n, y.k, y.p, y.s) === right ? "right" : "wrong");
    const q = newProgress();
    expect(judge(q, 1, mapSize(...Object.values(tryOf(1, 0))), true)).toBe("right");
    expect(judge(q, 1, mapSize(...Object.values(tryOf(1, 0))), true)).toBe("again");
    expect(doneCount(q)).toBe(1);
    expect(nextRound(q)).toBe(0);
    expect(nextRound(q, 0)).toBe(2);
  });
  it("tryOf's settings are in the order mapSize expects (n, k, p, s)", () => {
    expect(Object.keys(tryOf(0, 0))).toEqual(["n", "k", "p", "s"]);
  });
});

describe("the tour", () => {
  const at = (step) => ({ n: 8, k: 3, p: 0, s: 1, ...step.set });
  it("has 5 to 8 steps with words, a task and parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.say.length).toBeGreaterThan(40);
      expect(s.task.length).toBeGreaterThan(10);
      expect(s.show.every((x) => SHOW_ALL.includes(x))).toBe(true);
      if (s.focus) expect(s.show).toContain(s.focus);
    }
  });
  it("only the last step starts a round, and no step answers one", () => {
    STEPS.forEach((s, i) => expect(s.set.round !== undefined).toBe(i === STEPS.length - 1));
    for (const s of STEPS) expect(s.set.guess).toBeUndefined();
  });
  it("step 1: Siggy's 16-wide portrait made a 14-wide map in Toy 9.1; her question is the goal's", () => {
    expect(mapSize(16, 3, 0, 1)).toBe(14);
    expect(STEPS[0].say).toMatch(/how wide will the map be/);
    expect(STEPS[0].say).toMatch(/one square of a new grid, the map/);
  });
  it("step 2: 8 − 3 = 5 squares of room, plus the first: 6", () => {
    const x = at(STEPS[1]);
    expect([x.n - x.k, mapSize(x.n, x.k, x.p, x.s)]).toEqual([5, 6]);
  });
  it("step 3: one ring and a 3-wide window keep the width; a 5-wide window needs exactly 2 rings", () => {
    const x = at(STEPS[2]);
    expect(mapSize(x.n, x.k, x.p, x.s)).toBe(x.n);
    expect(PS.filter((p) => mapSize(8, 5, p, 1) === 8)).toEqual([2]);
  });
  it("step 4: no padding, a corner once and the middle nine times; only 2 rings make every square the same", () => {
    const x = at(STEPS[3]);
    const v = visits(x.n, x.k, x.p, x.s);
    expect(v.v[0]).toBe(1);
    expect(v.v[4 * 8 + 4]).toBe(9);
    expect(PS.filter((p) => new Set(visits(8, 3, p, 1).v).size === 1)).toEqual([2]);
  });
  it("step 5: steps of 2 on a 9-wide picture make a map about half as wide", () => {
    const x = at(STEPS[4]);
    expect(mapSize(x.n, x.k, x.p, x.s)).toBe(4);
  });
  it("step 6: 5 squares of room, 2 whole steps of 2 and 1 left over; the last column is never looked at", () => {
    const x = at(STEPS[5]);
    const e = explain(x);
    expect([e.room, e.steps, e.left]).toEqual([5, 2, 1]);
    const v = visits(x.n, x.k, x.p, x.s);
    for (let r = 0; r < 8; r++) expect(v.v[r * 8 + 7]).toBe(0);
    expect(Array.from({ length: N.max - N.min + 1 }, (_, i) => N.min + i).some((n) => explain({ n, k: 3, p: 0, s: 2 }).left === 0)).toBe(true);
  });
});

describe("the outside reviews' catches (reviews/stride-v1/)", () => {
  it("leftover room can land in the padding, leaving every picture square read", () => {
    const x = ALL_SETTINGS.find((y) => y.p > 0 && explain(y).left > 0 && Array.from(visits(y.n, y.k, y.p, y.s).v).every((v) => v > 0));
    expect(x).toBeTruthy();
  });
  it("a step wider than the window skips squares in the middle even when the steps fit exactly", () => {
    expect(explain({ n: 7, k: 1, p: 0, s: 2 }).left).toBe(0);
    const v = visits(7, 1, 0, 2);
    expect(v.v[1]).toBe(0); // the second square of the top row
  });
  it("step 6: the last column and the bottom row, 8 + 8 − 1 = 15 squares, never looked at", () => {
    expect(Array.from(visits(8, 3, 0, 2).v).filter((x) => x === 0).length).toBe(15);
  });
  it("a step of 2 keeps every other row and column of the step-1 stops: 9 of 36 here", () => {
    expect([mapSize(8, 3, 0, 1) ** 2, mapSize(8, 3, 0, 2) ** 2]).toEqual([36, 9]);
  });
  it("step 7's worked example (Rummage's network): 20 across, 15 of room, 7 steps, 8", () => {
    expect(STEPS[6].say).toMatch(/16 wide plus two rings is 20; a 5-wide window leaves 15 of room; 7 whole steps of 2; plus the first spot, 8/);
    expect(16 + 4).toBe(20);
    expect(explain({ n: 16, k: 5, p: 2, s: 2 })).toMatchObject({ room: 15, steps: 7, size: 8 });
    expect(16).toBeGreaterThan(N.max); // so it can never be a challenge round's numbers
  });
});

describe("the page's numbers", () => {
  it("5 × 5 and a 3-wide window: corner 1, 4, 9 with 0, 1, 2 rings; center 9", () => {
    expect([0, 1, 2].map((p) => visits(5, 3, p).v[0])).toEqual([1, 4, 9]);
    expect(visits(5, 3, 0).v[12]).toBe(9);
  });
  it("Rummage's check: 16 wide, a 5-wide window, two rings, steps of 2 make 8", () => {
    expect(mapSize(16, 5, 2, 2)).toBe(8);
    expect(explain({ n: 16, k: 5, p: 2, s: 2 })).toMatchObject({ room: 15, steps: 7 });
  });
  it("More to try: a 4-wide window has no padding here that keeps the size; a 5-wide one does", () => {
    expect(PS.filter((p) => mapSize(8, 4, p, 1) === 8)).toEqual([]);
    expect(PS.filter((p) => mapSize(8, 5, p, 1) === 8)).toEqual([2]);
    expect(mapSize(5, 1, 2, 1)).toBeGreaterThan(5);
  });
});

describe("the guide for AI helpers", () => {
  it("states the goal, the rule as a count, the rounds and the code", () => {
    const md = agentsMd(strideGuide("export function mapSize() {}"));
    expect(md).toContain(GOAL);
    expect(md).toContain("export function mapSize");
    expect(md).toContain("floor((n + 2p − k) / s) + 1");
    for (const r of ROUNDS) expect(md).toContain(r.name.toLowerCase());
  });
});
