// tests/widget-graphnet.test.js · the graphnet widget's pure parts: the graph ruler and the number printer.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
// Philosophical: the toys lean on breadth-first search for every "within k friendships" and on
// format.js for every number a learner reads. If either lies, every claim built on it does.

import { describe, expect, it } from "vitest";
import { friendsOf, hops, farthest, groups, groupCount, bridges, toggle, sameEdges, changes, edgeKey } from "../src/widgets/graphnet/graph.js";
import { small, num, percents, decimals, big } from "../src/widgets/graphnet/format.js";
import { catHead, labelBox, nearestInDirection, topOf } from "../src/widgets/graphnet/view.js";

// a path 0-1-2-3, a triangle 4-5-6, and 7 alone
const E = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [4, 6]];
const F = friendsOf(8, E);

describe("graph.js", () => {
  it("friends are listed both ways, sorted; a bad friendship throws", () => {
    expect(F[1]).toEqual([0, 2]);
    expect(F[7]).toEqual([]);
    expect(() => friendsOf(3, [[0, 0]])).toThrow();
    expect(() => friendsOf(3, [[0, 3]])).toThrow();
  });
  it("hops counts friendships away, Infinity across groups", () => {
    expect(hops(F, 0)).toEqual([0, 1, 2, 3, Infinity, Infinity, Infinity, Infinity]);
    expect(farthest(F, 1)).toBe(Infinity);
    expect(farthest(friendsOf(4, E.slice(0, 3)), 1)).toBe(2);
  });
  it("groups and bridges: the path's three friendships are bridges, the triangle's aren't", () => {
    expect(groupCount(F)).toBe(3);
    expect(groups(F).slice(4, 7)).toEqual([1, 1, 1]);
    expect(bridges(8, E).map(([a, b]) => edgeKey(a, b))).toEqual(["0-1", "1-2", "2-3"]);
  });
  it("toggle joins strangers and cuts friends; changes reports both", () => {
    const more = toggle(E, 3, 4);
    expect(more).toHaveLength(7);
    expect(toggle(more, 4, 3)).toHaveLength(6);
    expect(sameEdges(toggle(more, 4, 3), E)).toBe(true);
    expect(toggle(E, 2, 2)).toBe(E);
    expect(changes(E, toggle(toggle(E, 0, 1), 3, 7))).toEqual({ added: ["3-7"], cut: ["0-1"] });
  });
});

describe("format.js", () => {
  it("small(): four characters at most from 0 to 100, and a non-zero value never prints as 0", () => {
    // every step of 0.0005 from 0.0005 to 100; failures collected, then checked once (an expect per
    // value made this the slowest test in the suite, and it timed out under load)
    const bad = [];
    for (let k = 1; k <= 200000; k++) {
      const v = k / 2000;
      const s = small(v);
      if (s.length > 4 || s === "0" || Number(s.replace("<", "")) === 0) bad.push([v, s]);
    }
    expect(bad).toEqual([]);
    expect(small(0)).toBe("0");
    expect(small(0.004)).toBe("<.01");
    expect(small(100)).toBe("100");
    expect(small(9.996)).toBe("10.0");
    expect(small(0.0293)).toBe("0.03");
  });
  it("num(): two decimals, and a tiny non-zero value keeps two significant figures", () => {
    expect(num(4.6)).toBe("4.60");
    expect(num(0.0012)).toBe("0.0012");
    expect(num(-0.5)).toBe("\u22120.50");
    expect(num(0)).toBe("0.00");
  });
  it("percents(): whole percents adding up to 100, with 'a trace' for a share too small to show", () => {
    const p = percents([0.5, 0.3, 0.196, 0.004]);
    expect(p).toEqual(["50%", "30%", "20%", "a trace"]);
    const q = percents([1 / 3, 1 / 3, 1 / 3]);
    expect(q.map((x) => parseInt(x, 10)).reduce((a, b) => a + b, 0)).toBe(100);
    expect(() => percents([0.5, 0.4])).toThrow();
  });
  it("decimals(): weights to two decimals adding up to exactly 1.00, with 'a trace' for a tiny one", () => {
    expect(decimals([0.5, 0.3, 0.198, 0.002])).toEqual(["0.50", "0.30", "0.20", "a trace"]);
    const d = decimals([1 / 3, 1 / 3, 1 / 3]);
    expect(d.reduce((a, x) => a + Number(x), 0)).toBeCloseTo(1, 12);
    expect(() => decimals([0.5])).toThrow();
  });
  it("big() names big numbers", () => {
    expect(big(2.34e6)).toBe("2.34 million");
    expect(big(-5.1e9)).toBe("\u22125.10 billion");
    expect(big(56700)).toBe("56.7 thousand");
    expect(big(12.5)).toBe("12.50");
    expect(big(4189)).toBe("4,189");
    expect(big(3.2e118)).toBe("3.20 \u00d7 10\u00b9\u00b9\u2078");
    expect(big(Infinity)).toBe("too big to hold");
  });
});

describe("view.js geometry", () => {
  it("a cat's head is one closed outline reaching 1.36 r above its center", () => {
    const d = catHead(17);
    expect(d.startsWith("M")).toBe(true);
    expect(d.endsWith("Z")).toBe(true);
    expect(topOf("cat", 17)).toBeCloseTo(23.12, 2);
    expect(topOf("dot", 11)).toBe(11);
  });
  it("label boxes sit where they say: below by default, beside on request, none when asked", () => {
    const b = labelBox({ name: "Pip", x: 100, y: 100 }, { r: 17, shape: "cat" });
    expect(b.y).toBeGreaterThan(100 + 17);
    const r = labelBox({ name: "June", x: 100, y: 100, label: "right" }, { r: 17, shape: "cat" });
    expect(r.x).toBeGreaterThan(117);
    expect(labelBox({ name: "1", x: 0, y: 0, label: "none" }, { r: 10, shape: "dot" })).toBeNull();
  });
  it("arrow keys move to the nearest member in that direction, or nowhere", () => {
    const nodes = [{ x: 0, y: 0 }, { x: 10, y: 1 }, { x: 30, y: 0 }, { x: 0, y: 20 }];
    expect(nearestInDirection(nodes, 0, [1, 0])).toBe(1);
    expect(nearestInDirection(nodes, 1, [1, 0])).toBe(2);
    expect(nearestInDirection(nodes, 0, [0, 1])).toBe(3);
    expect(nearestInDirection(nodes, 0, [-1, 0])).toBe(-1);
  });
});
