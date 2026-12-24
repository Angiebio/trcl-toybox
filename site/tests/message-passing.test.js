// tests/message-passing.test.js · the promises behind Toy 10.1, "Who Knows Whom".
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
// Philosophical: the page says "after k rounds, every cat within k friendships has heard, and
// nobody farther", "exactly one new friendship gets it there in 3", "they all end up with the same
// opinion", "two cats who only have each other can swap forever". Each is checked here, the strong
// ones exhaustively: every starting cat, every round, every possible friendship and every cut.

import { describe, expect, it } from "vitest";
import { oneRound, runRounds, heardFrom, shares, settlesAt } from "../src/toys/message-passing/listen.js";
import { CATS, N, FRIENDS, SIZE, R, HIT, JOBS, RADIUS, MATCH_ROUNDS, SIGGY, idOf, opinions, newsFrom, jobsNow, settled } from "../src/toys/message-passing/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/message-passing/steps.js";
import { facts, GOAL, messagePassingGuide } from "../src/toys/message-passing/guide.js";
import { friendsOf, hops, farthest, bridges, toggle, groups } from "../src/widgets/graphnet/graph.js";
import { labelBox, topOf } from "../src/widgets/graphnet/view.js";
import { agentsMd } from "../src/lib/agents.js";

const fr = friendsOf(N, FRIENDS);
const f = facts();
const spread = (v) => Math.max(...v) - Math.min(...v);

describe("listen.js", () => {
  it("one round: each cat's new number is the average of its own and its friends' numbers", () => {
    const nums = CATS.map((_, i) => i);
    const next = oneRound(nums, fr);
    CATS.forEach((_, i) => {
      const all = [i, ...fr[i]];
      expect(next[i]).toBeCloseTo(all.reduce((a, b) => a + b, 0) / all.length, 12);
    });
  });
  it("without counting itself, a cat averages only its friends; a cat with no friends keeps its number", () => {
    const next = oneRound([1, 2, 3], [[1, 2], [0], []], false);
    expect(next).toEqual([2.5, 1, 3]);
    expect(oneRound([7], [[]], true)).toEqual([7]);
  });
  it("runRounds starts with round 0 (the starting numbers) and adds one array per round", () => {
    const h = runRounds(newsFrom(SIGGY), fr, 5);
    expect(h).toHaveLength(6);
    expect(h[0]).toEqual(newsFrom(SIGGY));
  });
});

describe("rounds are hops (every starting cat, every round)", () => {
  it("with each cat counting itself, a number isn't 0 exactly when the cat is within that many friendships", () => {
    for (let s = 0; s < N; s++) {
      const d = hops(fr, s), h = runRounds(newsFrom(s), fr, 12);
      for (let k = 0; k <= 12; k++) for (let i = 0; i < N; i++) expect(h[k][i] > 0).toBe(d[i] <= k);
    }
  });
  it("heardFrom(i, k) is exactly the cats within k friendships of i", () => {
    for (let i = 0; i < N; i++) {
      const d = hops(fr, i);
      for (let k = 0; k <= 8; k++) expect(heardFrom(fr, i, k)).toEqual(CATS.map((_, j) => j).filter((j) => d[j] <= k));
    }
  });
  it("with or without counting itself, heardFrom names exactly the cats whose starts have a weight above 0", () => {
    const cut = FRIENDS.filter(([a, b]) => !(CATS[a].name === "Waffle" && CATS[b].name === "Clove"));
    for (const edges of [FRIENDS, cut]) {
      const f2 = friendsOf(N, edges);
      for (const countSelf of [true, false]) for (let i = 0; i < N; i++) for (let k = 0; k <= 8; k++) {
        const w = shares(f2, i, k, countSelf);
        expect(heardFrom(f2, i, k, countSelf)).toEqual(CATS.map((_, j) => j).filter((j) => w[j] > 0));
      }
    }
    // not counting itself, Siggy's own start drops out of her number after one round
    expect(heardFrom(fr, SIGGY, 1, false)).not.toContain(SIGGY);
  });
  it("shares add up to 1, are positive exactly within reach, and rebuild the cat's number", () => {
    const start = opinions(1), h = runRounds(start, fr, 8);
    for (let i = 0; i < N; i++) {
      const d = hops(fr, i);
      for (let k = 0; k <= 8; k++) {
        const s = shares(fr, i, k);
        expect(s.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
        s.forEach((v, j) => expect(v > 0).toBe(d[j] <= k));
        expect(s.reduce((a, v, j) => a + v * start[j], 0)).toBeCloseTo(h[k][i], 10);
      }
    }
  });
});

describe("over-smoothing", () => {
  it("everyone settles on the average with each cat counted once for itself and once per friend", () => {
    for (let set = 1; set <= 20; set++) {
      const start = opinions(set), h = runRounds(start, fr, 900), end = settlesAt(start, fr, CATS.map((_, i) => i));
      for (const v of h[900]) expect(v).toBeCloseTo(end, 8);
    }
  });
  it("the spread never grows from one round to the next (each number is a mix of numbers within the old range)", () => {
    for (let set = 1; set <= 20; set++) {
      const h = runRounds(opinions(set), fr, 200);
      for (let k = 1; k <= 200; k++) expect(spread(h[k])).toBeLessThanOrEqual(spread(h[k - 1]) + 1e-12);
    }
  });
  it("separate groups settle separately", () => {
    const edges = FRIENDS.filter(([a, b]) => !(CATS[a].name === "Luna" && CATS[b].name === "Tofu"));
    const f2 = friendsOf(N, edges), g = groups(f2), start = opinions(1), h = runRounds(start, f2, 900);
    for (const k of new Set(g)) {
      const members = CATS.map((_, i) => i).filter((i) => g[i] === k);
      for (const i of members) expect(h[900][i]).toBeCloseTo(settlesAt(start, f2, members), 8);
    }
  });
  it("without counting themselves, two cats who only have each other swap numbers forever", () => {
    const edges = FRIENDS.filter(([a, b]) => !(CATS[a].name === "Waffle" && CATS[b].name === "Clove"));
    const h = runRounds(opinions(1), friendsOf(N, edges), 60, false), c = idOf("Clove"), p = idOf("Pip");
    expect(h[0][c]).not.toBe(h[0][p]);
    for (let k = 1; k <= 60; k++) { expect(h[k][c]).toBe(h[k - 1][p]); expect(h[k][p]).toBe(h[k - 1][c]); }
  });
  it("the numbers the page states about opinion set 1", () => {
    expect(f.opinions1).toEqual([9, 1, 8, 4, 1, 5, 7, 2, 8, 3, 8, 2]);
    expect(f.under01).toBe(25);
    expect(f.under001).toBe(77);
    expect(f.settle.toFixed(2)).toBe("4.98");
    expect(f.plain.toFixed(2)).toBe("4.83");
    expect(f.weightTotal).toBe(44);
    expect(f.tenAt("Pepper").toFixed(2)).toBe("1.14");
    expect(f.tenAt("Pip").toFixed(2)).toBe("0.45");
    // and those are what the bench really reaches, with a 10 at one cat and 0 elsewhere
    for (const cat of ["Pepper", "Pip"]) {
      const start = CATS.map((c) => (c.name === cat ? 10 : 0));
      expect(runRounds(start, fr, 900)[900][0]).toBeCloseTo(f.tenAt(cat), 8);
    }
  });
});

describe("the web and the jobs (every new friendship, every cut)", () => {
  it("the center reaches everyone in 4 rounds; Siggy needs 7; three cats tie for slowest", () => {
    expect(RADIUS).toBe(4);
    expect(f.centers).toEqual(["Tofu", "Nori", "Olive"]);
    expect(f.siggyFar).toBe(7);
    expect(f.diameter).toBe(7);
    expect(f.slowest).toEqual(["Siggy", "Mochi", "Pip"]);
  });
  it("11 of the 50 possible new friendships get Siggy's news everywhere in 4 rounds; exactly one in 3", () => {
    expect(f.strangers).toBe(50);
    expect(f.matchWays).toHaveLength(11);
    expect(f.threeWays).toEqual(["Siggy\u2013Waffle"]);
  });
  it("exactly three friendships split the web: Luna–Tofu, Waffle–Clove and Clove–Pip", () => {
    expect(f.bridges).toEqual(["Luna\u2013Tofu", "Waffle\u2013Clove", "Clove\u2013Pip"]);
    expect(bridges(N, FRIENDS)).toHaveLength(3);
  });
  it("fastest gossip counts only from a center cat, run until everyone has heard, with the friendships as they were", () => {
    const tofu = idOf("Tofu");
    expect(jobsNow({ edges: FRIENDS, mode: "news", source: tofu, round: 4, nums: [] })).toContain("gossip");
    expect(jobsNow({ edges: FRIENDS, mode: "news", source: tofu, round: 3, nums: [] })).not.toContain("gossip");
    for (let s = 0; s < N; s++) if (!f.centers.includes(CATS[s].name)) expect(jobsNow({ edges: FRIENDS, mode: "news", source: s, round: 50, nums: [] })).not.toContain("gossip");
    expect(jobsNow({ edges: toggle(FRIENDS, 0, idOf("Waffle")), mode: "news", source: tofu, round: 9, nums: [] })).not.toContain("gossip");
  });
  it("matchmaker counts exactly the eleven new friendships, once the rounds have reached everyone", () => {
    let count = 0;
    for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
      if (fr[a].includes(b)) continue;
      const edges = toggle(FRIENDS, a, b), far = farthest(friendsOf(N, edges), SIGGY);
      const ok = jobsNow({ edges, mode: "news", source: SIGGY, round: 30, nums: [] }).includes("match");
      expect(ok).toBe(far <= MATCH_ROUNDS);
      if (ok) { count++; expect(jobsNow({ edges, mode: "news", source: SIGGY, round: far - 1, nums: [] })).not.toContain("match"); }
    }
    expect(count).toBe(11);
  });
  it("two camps counts a bridge cut once both groups have settled, and never a cut with a way around", () => {
    for (const e of FRIENDS) {
      const edges = FRIENDS.filter((x) => x !== e), f2 = friendsOf(N, edges);
      const h = runRounds(opinions(1), f2, 400);
      const ever = h.some((nums, round) => jobsNow({ edges, mode: "opinions", source: SIGGY, round, nums }).includes("camps"));
      expect(ever).toBe(bridges(N, FRIENDS).includes(e));
    }
    for (const c of f.campsAt) { expect(c.opinions).toBeGreaterThan(0); expect(c.news).toBeGreaterThan(0); expect(c.news).toBeLessThanOrEqual(200); }
    expect(settled([1, 1.005, 3], friendsOf(3, [[0, 1]])).calm).toBe(true);
  });
  it("no step's preset does a job, however many rounds it runs", () => {
    for (const s of STEPS) {
      const st = s.set, start = st.mode === "opinions" ? opinions(st.set) : newsFrom(st.source);
      const h = runRounds(start, fr, 200);
      h.forEach((nums, round) => expect(jobsNow({ edges: FRIENDS, mode: st.mode, source: st.source, round, nums })).toEqual([]));
    }
  });
});

describe("what Siggy says at the presets", () => {
  it("round 1 of her news: her three friends hear, and Pepper's number is 100 ÷ 5 = 20", () => {
    expect(f.round1Heard).toEqual(["Mochi", "Pepper", "Biscuit"]);
    expect(f.pepper1).toBe(20);
  });
  it("Pip hears in round 7, with a small number that isn't 0 (and was 0 the round before)", () => {
    expect(f.pipRound).toBe(7);
    expect(f.pipBefore).toBe(0);
    expect(f.pipValue).toBeGreaterThan(0.01);
  });
  it("Pepper's first round of opinions is (8 + 9 + 1 + 4 + 1) ÷ 5 = 4.6", () => {
    expect(f.pepperSum).toEqual([8, 9, 1, 4, 1]);
    expect(f.pepperTalk1).toBeCloseTo(4.6, 12);
  });
  it("after three rounds Pepper's start has the biggest weight in Siggy's number (0.25 to her own 0.23), but her own start adds a hair more", () => {
    const top = f.siggyShares3.indexOf(Math.max(...f.siggyShares3));
    expect(CATS[top].name).toBe("Pepper");
    expect(f.siggyShares3[idOf("Pepper")].toFixed(2)).toBe("0.25");
    expect(f.siggyShares3[SIGGY].toFixed(2)).toBe("0.23");
    expect(f.siggyShares3[idOf("Tofu")].toFixed(2)).toBe("0.03");
    const op = f.opinions1, adds = (j) => f.siggyShares3[j] * op[j];
    expect(adds(SIGGY)).toBeGreaterThan(adds(idOf("Pepper")));
    expect(adds(SIGGY).toFixed(4)).toBe("2.0275");
    expect(adds(idOf("Pepper")).toFixed(4)).toBe("2.0272");
  });
  it("exactly one of the 1,225 pairs of new friendships gets Siggy's news everywhere in 2 rounds", () => {
    expect(f.strangerPairs).toBe(1225);
    expect(f.twoWays).toEqual(["Siggy\u2013Olive and Siggy\u2013Clove"]);
  });
  it("news started at Pepper settles at 11.36, at Pip 4.55 (100 × (friends + 1) ÷ 44)", () => {
    for (const [cat, want] of [["Pepper", "11.36"], ["Pip", "4.55"]]) {
      expect(f.newsAt(cat).toFixed(2)).toBe(want);
      expect(runRounds(newsFrom(idOf(cat)), fr, 900)[900][5].toFixed(2)).toBe(want);
    }
  });
  it("cutting Siggy apart from Pepper doesn't slow her news to Pip (there's a way around)", () => {
    expect(f.afterCutSiggyPepper).toBe(7);
  });
});

describe("the map is readable: nothing on top of anything else", () => {
  const [W, H] = SIZE, top = topOf("cat", R);
  const box = (c) => ({ x: c.x - R, y: c.y - top, w: 2 * R, h: top + R });
  const hit = (a, b) => Math.min(a.x + a.w, b.x + b.w) > Math.max(a.x, b.x) && Math.min(a.y + a.h, b.y + b.h) > Math.max(a.y, b.y);
  it("every cat and its tap target fits in the box, and no two tap targets overlap", () => {
    for (const c of CATS) {
      expect(c.x - HIT).toBeGreaterThanOrEqual(0); expect(c.x + HIT).toBeLessThanOrEqual(W);
      expect(c.y - top - 4).toBeGreaterThanOrEqual(0); expect(c.y + R).toBeLessThanOrEqual(H);
    }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) expect(Math.hypot(CATS[i].x - CATS[j].x, CATS[i].y - CATS[j].y)).toBeGreaterThanOrEqual(2 * HIT);
  });
  it("no name overlaps another name or any cat, and every name stays inside the box", () => {
    const labels = CATS.map((c) => labelBox(c, { r: R, shape: "cat" }));
    labels.forEach((l, i) => {
      expect(l.x).toBeGreaterThanOrEqual(0); expect(l.x + l.w).toBeLessThanOrEqual(W);
      expect(l.y).toBeGreaterThanOrEqual(0); expect(l.y + l.h).toBeLessThanOrEqual(H);
      CATS.forEach((c, j) => { if (j !== i) expect(hit(l, box(c))).toBe(false); });
      labels.forEach((m, j) => { if (j !== i) expect(hit(l, m)).toBe(false); });
    });
  });
});

describe("the tour and the guide", () => {
  it("7 steps, unique ids, the last one the challenge, every shown group a real group", () => {
    expect(STEPS).toHaveLength(7);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(7);
    expect(STEPS.at(-1).id).toBe("jobs");
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    for (const s of STEPS) expect(s.set.edges).toBeUndefined(); // every step starts from the friendships as they were
  });
  it("the guide describes this page: its goal, its jobs, no undefined anywhere", () => {
    const md = agentsMd(messagePassingGuide("// code"));
    expect(md).toContain(GOAL.slice(1, 40));
    for (const j of JOBS) expect(md).toContain(j.name);
    expect(md).not.toMatch(/undefined|NaN/);
    expect(md).toContain("Siggy\u2013Waffle");
  });
});
