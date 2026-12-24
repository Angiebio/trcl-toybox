// tests/convolution.test.js · Toy 9.1, "Sliding Filters": the filter and every promise its page makes.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
// Practical: filter.js against the widget's own convolution (two separate implementations that
// must agree); the test squares and the challenge rule; the row rule the science section states
// (every filter of −1, 0 and 1, and thousands of random ones from −4 to 4); Siggy's card lines
// about her whiskers and the sides of her head; the drawer never solving; every tour step's
// words against the numbers at that step's presets; the guide.
// Philosophical: "it finds up-and-down lines" is a claim about a program, so it's tested against
// the program, every way we could think of, before a kitten says it out loud.

import { describe, expect, it } from "vitest";
import { slide, oneSpot } from "../src/toys/convolution/filter.js";
import { STEPS, SHOW_ALL } from "../src/toys/convolution/steps.js";
import { SIGGY, SIZE, K, RANGE, FILTERS, PROBES, SPOTS, CHALLENGE, strongest, testSquares, finds, rowSums, colSums, judge, newProgress, foundCount, copyRows, lineKinds } from "../src/toys/convolution/world.js";
import { convolutionGuide, GOAL } from "../src/toys/convolution/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { toRows } from "../src/widgets/pixels/grid.js";
import { correlate, kernelOf } from "../src/widgets/pixels/conv.js";

const portrait = toRows(SIGGY());
const PREWITT_V = [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]];
const T = (f) => f[0].map((_, j) => f.map((row) => row[j])); // on its side: rows become columns
const allSmall = () => Array.from({ length: 3 ** 9 }, (_, code) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => (Math.floor(code / 3 ** (i * 3 + j)) % 3) - 1)));
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const randomFilter = () => [0, 1, 2].map(() => [0, 1, 2].map(() => Math.floor(rnd() * 9) - 4));

describe("filter.js", () => {
  it("makes the same map as the widget's convolution, for the drawer and for random filters", () => {
    const filters = [...Object.values(FILTERS).map((f) => f.rows), ...Array.from({ length: 200 }, randomFilter)];
    for (const f of filters) {
      const a = slide(portrait, f), b = toRows(correlate(SIGGY(), kernelOf(f)));
      expect(a).toEqual(b);
    }
  });
  it("the map is 14 × 14: a 3-wide filter fits 16 − 3 + 1 times", () => {
    const m = slide(portrait, PREWITT_V);
    expect([m.length, m[0].length]).toEqual([SIZE - K + 1, SIZE - K + 1]);
    expect(m.length).toBe(14);
  });
  it("oneSpot is the sum of nine products, and the map is made of them", () => {
    const f = randomFilter(), m = slide(portrait, f);
    for (let r = 0; r < 14; r++) for (let c = 0; c < 14; c++) {
      let s = 0;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += portrait[r + i][c + j] * f[i][j];
      expect(oneSpot(portrait, f, r, c)).toBe(s);
      expect(m[r][c]).toBe(s);
    }
  });
  it("every number on the map is a whole number (the page promises sums a kid can check)", () => {
    for (let t = 0; t < 50; t++) expect(slide(portrait, randomFilter()).flat().every(Number.isInteger)).toBe(true);
  });
});

describe("the test squares and the challenge", () => {
  it("the three test squares are flat ink, a line down a column, a line along a row", () => {
    const [flat, ud, side] = PROBES;
    expect(flat.rows.flat().every((x) => x === 1)).toBe(true);
    expect(ud.rows.every((row) => row.join("") === "001000")).toBe(true);
    expect(side.rows.map((row) => row.join(""))).toEqual(["000000", "000000", "111111", "000000", "000000", "000000"]);
  });
  it("strongest keeps the sign of the biggest number, and is 0 for an all-zero map", () => {
    expect(strongest([[1, -3], [2, 0]])).toBe(-3);
    expect(strongest([[0, 0]])).toBe(0);
  });
  it("a classic up-and-down filter passes, and on its side it finds whiskers", () => {
    expect(finds(PREWITT_V)).toEqual({ updown: true, side: false });
    expect(finds(T(PREWITT_V))).toEqual({ updown: false, side: true });
    expect(testSquares(PREWITT_V)).toEqual({ flat: 0, updown: 3, side: 0 });
  });
  it("no filter in Siggy's drawer passes either test (presets never pre-solve)", () => {
    for (const f of Object.values(FILTERS)) expect(finds(f.rows)).toEqual({ updown: false, side: false });
  });
  it("the drawer fits the editor's range", () => {
    for (const f of Object.values(FILTERS)) expect(f.rows.flat().every((x) => x >= RANGE.min && x <= RANGE.max && Number.isInteger(x))).toBe(true);
  });
  it("credit only for the learner's own filter, once per finder, and it keeps a copy", () => {
    const p = newProgress();
    expect(judge(p, PREWITT_V, false)).toEqual([]);
    expect(foundCount(p)).toBe(0);
    const mine = copyRows(PREWITT_V);
    expect(judge(p, mine, true)).toEqual(["updown"]);
    mine[0][0] = 4; // changing the bench afterwards doesn't change what was recorded
    expect(p.updown[0][0]).toBe(-1);
    expect(judge(p, PREWITT_V, true)).toEqual([]);
    expect(judge(p, T(PREWITT_V), true)).toEqual(["side"]);
    expect(foundCount(p)).toBe(CHALLENGE.length);
  });
});

describe("the science section's row rule", () => {
  const rule = (f) => rowSums(f).every((s) => s === 0) && colSums(f).some((s) => s !== 0);
  it("is exactly right for all 19,683 filters of −1, 0 and 1", () => {
    let n = 0;
    for (const f of allSmall()) {
      expect(finds(f).updown, JSON.stringify(f)).toBe(rule(f));
      expect(finds(f).side).toBe(rule(T(f)));
      if (rule(f)) n++;
    }
    expect(n).toBe(312);
  });
  it("holds for 20,000 random filters from −4 to 4, and for filters built to pass", () => {
    for (let t = 0; t < 20000; t++) {
      const f = randomFilter();
      expect(finds(f).updown).toBe(rule(f));
    }
    for (let t = 0; t < 2000; t++) {
      // three rows that each add to 0 (a, b, −a−b, kept in range)
      const f = [0, 1, 2].map(() => { const a = Math.floor(rnd() * 5) - 2, b = Math.floor(rnd() * 5) - 2; return [a, b, -a - b]; });
      expect(finds(f).updown).toBe(colSums(f).some((s) => s !== 0));
    }
  });
  it("a slant finder can say 0 on all three test squares and still light up on a slanted line (More to try)", () => {
    const slant = [[1, 0, -1], [0, 0, 0], [-1, 0, 1]];
    expect(testSquares(slant)).toEqual({ flat: 0, updown: 0, side: 0 });
    const diag = [0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4, 5].map((c) => (r === c ? 1 : 0)));
    expect(strongest(slide(diag, slant))).not.toBe(0);
  });
});

describe("what Siggy says when a finder is found", () => {
  it("every up-and-down finder (of −1, 0, 1) says 0 out along her whiskers and lights the sides of her head", () => {
    for (const f of allSmall().filter((f) => finds(f).updown)) {
      const m = slide(portrait, f);
      expect(SPOTS.whisker.every(([r, c]) => m[r][c] === 0)).toBe(true);
      expect(SPOTS.head.some(([r, c]) => m[r][c] !== 0)).toBe(true);
    }
  });
  it("every side-to-side finder lights her whiskers and says 0 along the sides of her head", () => {
    for (const f of allSmall().filter((f) => finds(f).side)) {
      const m = slide(portrait, f);
      expect(SPOTS.head.every(([r, c]) => m[r][c] === 0)).toBe(true);
      expect(SPOTS.whisker.some(([r, c]) => m[r][c] !== 0)).toBe(true);
    }
  });
  it("and the same for random finders from −4 to 4", () => {
    let checked = 0;
    for (let t = 0; t < 60000 && checked < 300; t++) {
      const f = randomFilter();
      const k = finds(f);
      if (!k.updown && !k.side) continue;
      checked++;
      const m = slide(portrait, f);
      const zeroAt = (spots) => spots.every(([r, c]) => m[r][c] === 0), litAt = (spots) => spots.some(([r, c]) => m[r][c] !== 0);
      if (k.updown) expect(zeroAt(SPOTS.whisker) && litAt(SPOTS.head)).toBe(true);
      if (k.side) expect(zeroAt(SPOTS.head) && litAt(SPOTS.whisker)).toBe(true);
    }
    expect(checked).toBeGreaterThan(20);
  });
  it("the spots really are on her whiskers and on the sides of her head, with nothing else in the window", () => {
    const only = (r, c, test) => [0, 1, 2].every((i) => [0, 1, 2].every((j) => !portrait[r + i][c + j] || test(r + i, c + j)));
    for (const [r, c] of SPOTS.whisker) expect(only(r, c, (y, x) => (y === 9 || y === 11) && (x <= 3 || x >= 12))).toBe(true);
    for (const [r, c] of SPOTS.head) expect(only(r, c, (y, x) => x === 4 || x === 11)).toBe(true);
  });
});

describe("the goal card", () => {
  it("sorts her lines: the sides of her head up and down, the whiskers side to side", () => {
    const k = lineKinds();
    expect(k[5][4]).toBe("updown");
    expect(k[9][0]).toBe("side");
    expect(k[9][4]).toBe("both");
    expect(k[13][7]).toBe("side");
    expect(k[2][5]).toBe("other"); // an ear's slant
  });
});

describe("the tour", () => {
  it("has 5 to 8 steps, each with words, a task and a show list from the bench's parts", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.say.length).toBeGreaterThan(40);
      expect(s.task.length).toBeGreaterThan(10);
      expect(s.show.every((x) => SHOW_ALL.includes(x))).toBe(true);
      if (s.focus) expect(s.show).toContain(s.focus);
      if (s.set.filter) expect(FILTERS[s.set.filter]).toBeTruthy();
    }
  });
  it("no step's preset is a finder, and the challenge steps keep the learner's own filter", () => {
    for (const s of STEPS) if (s.set.filter) expect(finds(FILTERS[s.set.filter].rows)).toEqual({ updown: false, side: false });
    expect(STEPS.find((s) => s.id === "updown").set.filter).toBeUndefined();
    expect(STEPS.find((s) => s.id === "whiskers").set.filter).toBeUndefined();
    expect(STEPS.at(-1)).toMatchObject({ id: "challenge", title: "Your turn" });
    expect(STEPS.at(-1).set.filter).toBeUndefined();
  });
  it("step 1 starts from Siggy with the map not yet built, and asks for Slide (the goal's first move)", () => {
    const s = STEPS[0];
    expect(s.set).toMatchObject({ picture: "siggy", slid: false, filter: "copy" });
    expect(s.task).toMatch(/Slide/);
  });
  it("step 2: with the copy filter the map is the picture, two squares smaller, and its spot shows a 1", () => {
    const m = slide(portrait, FILTERS.copy.rows);
    expect(m).toEqual(portrait.slice(1, 15).map((row) => row.slice(1, 15)));
    expect(m.flat()).toContain(0);
    const [r, c] = STEPS[1].set.spot;
    expect(m[r][c]).toBe(1);
  });
  it("step 3: blur adds up the ink under the window (its biggest total is more than the 1 a single square gives)", () => {
    const m = slide(portrait, FILTERS.blur.rows);
    expect(Math.max(...m.flat())).toBeGreaterThan(1);
    expect(Math.min(...m.flat())).toBe(0);
  });
  it("step 4: the all-edges filter adds up to 0, says 0 on flat ink and lights up on both lines", () => {
    const f = FILTERS.edges.rows;
    expect(f.flat().reduce((a, b) => a + b, 0)).toBe(0);
    const t = testSquares(f);
    expect(t.flat).toBe(0);
    expect(t.updown).not.toBe(0);
    expect(t.side).not.toBe(0);
    expect(STEPS[3].say).toMatch(/4 in the middle, −1 above, below and on each side, and 0 in the corners/);
    expect(f).toEqual([[0, -1, 0], [-1, 4, -1], [0, -1, 0]]);
  });
  it("the whisker hint is right: a finder on its side finds whiskers", () => {
    for (const f of allSmall().filter((f) => finds(f).updown)) expect(finds(T(f)).side).toBe(true);
  });
});

describe("the outside reviews' catches (reviews/convolution-v1/)", () => {
  it("centered on each side of Siggy's head, the window holds the same nine squares, so any filter gives the same total", () => {
    // her head's sides are columns 4 and 11; windows centered on them start at columns 3 and 10
    for (const r of [3, 4, 5, 6]) {
      const left = [0, 1, 2].map((i) => portrait[r + i].slice(3, 6).join(""));
      const right = [0, 1, 2].map((i) => portrait[r + i].slice(10, 13).join(""));
      expect(left).toEqual(["010", "010", "010"]);
      expect(right).toEqual(left);
      for (let t = 0; t < 50; t++) { const f = randomFilter(); const m = slide(portrait, f); expect(m[r][3]).toBe(m[r][10]); }
    }
  });
  it("on a solid block an up-and-down finder colors the two edges oppositely (the replacement bonus)", () => {
    const block = [0, 1, 2, 3, 4, 5, 6, 7].map(() => [0, 0, 1, 1, 1, 1, 0, 0]);
    const m = slide(block, PREWITT_V);
    expect(Math.sign(m[2][0])).toBe(-Math.sign(m[2][4]));
    expect(m[2][0]).not.toBe(0);
  });
  it("a 180-degree turn: symmetric filters unchanged, [−1 0 1] rows swap sign, others can reshape", () => {
    const turn = (f) => f.slice().reverse().map((row) => row.slice().reverse());
    expect(turn(FILTERS.blur.rows)).toEqual(FILTERS.blur.rows);
    expect(turn(FILTERS.edges.rows)).toEqual(FILTERS.edges.rows);
    expect(turn(PREWITT_V)).toEqual(PREWITT_V.map((row) => row.map((x) => -x || 0)));
    const top = [[-1, 0, 1], [0, 0, 0], [0, 0, 0]];
    expect(slide(portrait, turn(top))).not.toEqual(slide(portrait, top).map((row) => row.map((x) => -x)));
  });
  it("some winning filters say 0 with the window centered on the line and light up beside it", () => {
    const centered = slide(PROBES[1].rows, PREWITT_V).map((row) => row[1]);
    expect(centered.every((x) => x === 0)).toBe(true);
    expect(testSquares(PREWITT_V).updown).not.toBe(0);
  });
  it("the all-edges filter ignores a lone corner square (its corners are 0)", () => {
    const corner = [[1, 0, 0], [0, 0, 0], [0, 0, 0]];
    expect(slide(corner, FILTERS.edges.rows)[0][0]).toBe(0);
  });
  it("50,176 → 1,764 → 9", () => expect([256 * 196, 196 * 9]).toEqual([50176, 1764]));
});

describe("the guide for AI helpers", () => {
  it("states the page's goal, the drawer, the test squares and the code", () => {
    const md = agentsMd(convolutionGuide("export function slide() {}"));
    expect(md).toContain(GOAL);
    expect(md).toContain("export function slide");
    expect(md).toContain("All edges [0 -1 0 / -1 4 -1 / 0 -1 0]");
    expect(md).toMatch(/each of its three rows adds up to 0/);
    expect(md).toContain("50,176");
    expect(256 * 196).toBe(50176);
  });
});
