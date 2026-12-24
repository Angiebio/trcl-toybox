// tests/graph-conv.test.js · the promises behind Toy 10.2, "Neighborhood Watch".
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
// Philosophical: the page says "adding up never gets past 20 here, over every setting", "the GCN
// won for 112 pairs, tied 112, lost 65", "no two clues keep anyone out of earshot past round 3".
// Each is checked here against every case, not a sample; the slow one gets a long timeout.

import { describe, expect, it } from "vitest";
import { weightsFor, oneLayer, runLayers, guessOf } from "../src/toys/graph-conv/conv.js";
import { KARATE, N, CLUB, F, NODES, SIZE, R, HIT, PAIRS, LEADERS, JOB_PAIR, EARSHOT, JOBS, SWEEP, MAX_ROUND, startScores, judge, tally, sweep, jobsNow } from "../src/toys/graph-conv/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/graph-conv/steps.js";
import { facts, GOAL, graphConvGuide, settingsFor, reachAll } from "../src/toys/graph-conv/guide.js";
import { friendsOf } from "../src/widgets/graphnet/graph.js";
import { labelBox } from "../src/widgets/graphnet/view.js";
import { agentsMd } from "../src/lib/agents.js";

const f = facts();
const ALL = ["sum", "mean", "gcn"];

describe("the karate club data (packet F7.4–F7.7)", () => {
  it("34 members, 78 distinct friendships, friend counts as published", () => {
    expect(N).toBe(34);
    expect(KARATE).toHaveLength(78);
    expect(new Set(KARATE.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`)).size).toBe(78);
    const deg = F.map((x) => x.length);
    expect(deg).toEqual([16, 9, 10, 6, 3, 4, 4, 4, 5, 2, 3, 1, 2, 5, 2, 2, 2, 2, 2, 3, 2, 2, 2, 5, 3, 3, 2, 4, 3, 4, 4, 6, 12, 17]);
    expect(deg.reduce((a, b) => a + b, 0)).toBe(156);
  });
  it("the club each member joined: 17 and 17, as NetworkX's 'club' attribute gives them", () => {
    expect(CLUB.map((c, i) => (c === "hi" ? i + 1 : null)).filter(Boolean)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 22]);
    expect(CLUB.filter((c) => c === "off")).toHaveLength(17);
    expect(PAIRS).toHaveLength(289);
  });
});

describe("conv.js", () => {
  const tiny = friendsOf(3, [[0, 1], [1, 2]]);   // a path: 0 - 1 - 2
  it("adding up: own × s plus each friend × f", () => {
    expect(oneLayer([1, 2, 4], tiny, { how: "sum", self: 0.5, friend: 2 })).toEqual([0.5 + 4, 1 + 10, 2 + 4]);
  });
  it("averaging: friends' scores averaged before the friends' weight", () => {
    expect(oneLayer([1, 2, 4], tiny, { how: "mean", self: 1, friend: 1 })).toEqual([3, 2 + 2.5, 6]);
  });
  it("the GCN: Kipf & Welling's D̃^-1/2 (A+I) D̃^-1/2, times one weight", () => {
    // friends + 1: 2, 3, 2
    const want = [1 / 2 + 2 / Math.sqrt(6), 1 / Math.sqrt(6) + 2 / 3 + 4 / Math.sqrt(6), 2 / Math.sqrt(6) + 4 / 2].map((v) => 2 * v);
    oneLayer([1, 2, 4], tiny, { how: "gcn", self: 9, friend: 2 }).forEach((v, i) => expect(v).toBeCloseTo(want[i], 12));
    // symmetric: what i takes from j is what j takes from i, on the whole club
    for (let i = 0; i < N; i++) for (const [j, c] of weightsFor(i, F, { how: "gcn", friend: 1 }).from) {
      expect(weightsFor(j, F, { how: "gcn", friend: 1 }).from.find(([k]) => k === i)[1]).toBeCloseTo(c, 15);
    }
  });
  it("member 12 hears Mr. Hi at 1 (add up), 1 (average) and 1/√34 ≈ 0.171 (GCN), and itself at 1, 1 and 0.5", () => {
    expect(f.w12).toEqual({ sum: 1, mean: 1, gcn: 1 / Math.sqrt(2 * 17) });
    expect(f.own12).toEqual({ sum: 1, mean: 1, gcn: 0.5 });
  });
  it("member 32 hears both clues of step 5: equal weights adding up or averaging (a tie), member 26's twice Mr. Hi's in the GCN (right)", () => {
    expect(f.w32.sum).toEqual({ hi: 1, m26: 1 });
    expect(f.w32.mean.hi).toBe(f.w32.mean.m26);
    expect(f.w32.gcn.hi).toBeCloseTo(1 / Math.sqrt(7 * 17), 15);
    expect(f.w32.gcn.m26).toBeCloseTo(1 / Math.sqrt(7 * 4), 15);
    expect(f.r32).toEqual({ sum: null, mean: null, gcn: "off" });
    expect(CLUB[31]).toBe("off");
  });
  it("member 9, friends with both leaders: a tie adding up after round 1, Mr. Hi's club (right) with the GCN; the GCN misses members 3 and 9 at round 2", () => {
    expect(f.sum9).toBeNull();
    expect(f.gcn9).toBe("hi");
    const r2 = judge(LEADERS, { how: "gcn", friend: 1 }, 2);
    expect(r2.map((x, i) => (!x.revealed && x.guess && !x.right ? i + 1 : null)).filter(Boolean)).toEqual([3, 9]);
  });
  it("with one number per member, the GCN's one weight never changes a guess (every pair, rounds 1 to 12)", () => {
    for (const p of PAIRS) {
      const a = sweep(p, { how: "gcn", friend: 0.3 }, 12), b = sweep(p, { how: "gcn", friend: 1.7 }, 12);
      a.forEach((t, r) => expect(t).toEqual(b[r]));
    }
  });
  it("a guess is the sign; 0 or a score under a billionth of the biggest is no guess", () => {
    expect(guessOf(0.5, 1)).toBe("hi");
    expect(guessOf(-0.5, 1)).toBe("off");
    expect(guessOf(0, 1)).toBeNull();
    expect(guessOf(1e-12, 1)).toBeNull();
  });
});

describe("judging guesses", () => {
  it("round 0: only the two revealed have scores; everyone else hasn't heard", () => {
    const t = tally(judge(LEADERS, { how: "sum" }, 0));
    expect(t).toEqual({ of: 32, right: 0, wrong: 0, tie: 0, unheard: 32 });
  });
  it("sweep() and judge() agree round by round", () => {
    for (const how of ALL) {
      const s = sweep(JOB_PAIR, { how, self: 0.7, friend: 1.3 }, 8);
      s.forEach((t, r) => expect(t).toEqual(tally(judge(JOB_PAIR, { how, self: 0.7, friend: 1.3 }, r))));
    }
  });
  it("the numbers Siggy says with Mr. Hi and John A. revealed: round 1 has 25 right, 4 ties, 3 unreached; round 2 has 31, and member 9 wrong", () => {
    expect(f.round1).toEqual({ of: 32, right: 25, wrong: 0, tie: 4, unheard: 3 });
    expect(f.ties1).toEqual([9, 14, 20, 32]);
    expect(f.round2.right).toBe(31);
    expect(f.wrong2).toEqual([9]);
  });
  it("adding up with members 1 and 25: the biggest score is 4,189 by round 5", () => {
    expect(f.biggest[5]).toBe(4189);
    const h = runLayers(startScores(JOB_PAIR), F, 5, { how: "sum", self: 1, friend: 1 })[5];
    expect(Math.max(...h.map(Math.abs))).toBe(4189);
  });
  it("talking too long with averaging: right guesses first slip at round 13; from round 63 everyone guesses the officers' club", () => {
    expect(f.long[2]).toBe(31);
    expect(f.firstSlip).toBe(13);
    expect(f.allSame).toBe(63);
    expect(f.allSameSide).toBe("off");
    expect(f.long[MAX_ROUND]).toBe(16);
  });
  it("step 6's halfway averaging keeps every score within ±1 and heads for (16 − 17) ÷ 156 ≈ −0.0064; weights 1 and 1 give the same guesses", () => {
    expect(f.halfBiggest).toBe(1);
    expect(f.halfLimit).toBeCloseTo(-1 / 156, 15);
    expect(f.half100[0]).toBeLessThan(0);
    expect(f.half100[1]).toBeLessThan(0);
    const a = sweep(LEADERS, { how: "mean", self: 0.5, friend: 0.5 }, 100), b = sweep(LEADERS, { how: "mean", self: 1, friend: 1 }, 100);
    a.forEach((t, r) => expect(t).toEqual(b[r]));
    const far = judge(LEADERS, { how: "mean", self: 0.5, friend: 0.5 }, 2000).map((x) => x.score);
    for (const v of far) expect(v).toBeCloseTo(-1 / 156, 9);
  });
});

describe("the jobs, against every case", () => {
  it("Quiet the crowd: with members 1 and 25, adding up and averaging never reach 28 (every setting, every round to 100); the GCN gets 30", () => {
    expect(f.quiet.sum).toMatchObject({ best: 20, ok: 0, total: 44541 });
    expect(f.quiet.mean).toMatchObject({ best: 21, ok: 0, total: 44541 });
    expect(f.quiet.gcn.best).toBe(30);
    expect(f.quiet.gcn.rounds).toEqual([4, 5, 6]);
    expect(f.quiet.gcn.atBest).toEqual([4, 5]);
    expect(tally(judge(JOB_PAIR, { how: "gcn", friend: 1 }, 6)).right).toBe(29);
    expect(jobsNow({ revealed: JOB_PAIR, opts: { how: "gcn", friend: 1 }, round: 4 })).toContain("quiet");
    expect(jobsNow({ revealed: JOB_PAIR, opts: { how: "gcn", friend: 1 }, round: 7 })).not.toContain("quiet");
  });
  it("Within earshot: every pair reaches everyone by round 3; 21 of the 256 non-leader pairs by round 2", () => {
    expect(f.reach).toEqual({ 2: 40, 3: 249 });
    expect(f.quietPairs).toBe(256);
    expect(f.earshot).toHaveLength(21);
    expect(f.earshot).toContainEqual([17, 32]);
    for (const [a, b] of f.earshot) {
      const p = [a - 1, b - 1];
      expect(jobsNow({ revealed: p, opts: { how: "sum" }, round: EARSHOT })).toContain("earshot");
      expect(jobsNow({ revealed: p, opts: { how: "sum" }, round: EARSHOT + 1 })).not.toContain("earshot");
    }
    expect(jobsNow({ revealed: LEADERS, opts: { how: "sum" }, round: 2 })).not.toContain("earshot");
    expect(Math.max(...PAIRS.map(reachAll))).toBe(3);
  });
  it("Perfect score is reachable (members 4 and 24, any rule) and SWEEP's numbers hold over all 289 pairs", () => {
    expect(sweep([3, 23], { how: "sum", self: 1, friend: 1 }, 12).some((t) => t.right === 32)).toBe(true);
    let perfect = 0, better = 0, tied = 0, worse = 0;
    for (const p of PAIRS) {
      const best = {};
      let hit = false;
      for (const how of ALL) {
        let b = 0;
        for (const o of settingsFor(how)) for (const t of sweep(p, o, SWEEP.rounds)) { if (t.right > b) b = t.right; if (t.right === t.of) hit = true; }
        best[how] = b;
      }
      if (hit) perfect++;
      const other = Math.max(best.sum, best.mean);
      if (best.gcn > other) better++; else if (best.gcn === other) tied++; else worse++;
    }
    expect({ perfect, better, tied, worse }).toEqual({ perfect: SWEEP.perfectPairs, better: SWEEP.gcnBetter, tied: SWEEP.gcnTied, worse: SWEEP.gcnWorse });
  }, 240000);
  it("no step's preset does a job, for any round up to 100", () => {
    for (const s of STEPS) {
      const st = s.set;
      for (let r = 0; r <= MAX_ROUND; r++) expect(jobsNow({ revealed: st.revealed, opts: { how: st.how, self: st.self, friend: st.friend }, round: r })).toEqual([]);
    }
  });
});

describe("the map is readable", () => {
  it("every member's tap target fits in the box and no two overlap", () => {
    const [W, H] = SIZE;
    for (const n of NODES) { expect(n.x - HIT).toBeGreaterThanOrEqual(0); expect(n.x + HIT).toBeLessThanOrEqual(W); expect(n.y - HIT).toBeGreaterThanOrEqual(0); expect(n.y + HIT).toBeLessThanOrEqual(H); }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) expect(Math.hypot(NODES[i].x - NODES[j].x, NODES[i].y - NODES[j].y)).toBeGreaterThanOrEqual(2 * HIT);
  });
  it("Mr. Hi's and John A.'s names cover no member and stay in the box", () => {
    const box = (n) => ({ x: n.x - R - 1, y: n.y - R - 1, w: 2 * R + 2, h: 2 * R + 2 });
    const hit = (a, b) => Math.min(a.x + a.w, b.x + b.w) > Math.max(a.x, b.x) && Math.min(a.y + a.h, b.y + b.h) > Math.max(a.y, b.y);
    for (const i of LEADERS) {
      const l = labelBox(NODES[i], { r: R, shape: "dot" });
      expect(l.x).toBeGreaterThanOrEqual(0); expect(l.x + l.w).toBeLessThanOrEqual(SIZE[0]); expect(l.y).toBeGreaterThanOrEqual(0);
      NODES.forEach((n, j) => { if (j !== i) expect(hit(l, box(n))).toBe(false); });
    }
    NODES.forEach((n, i) => { if (!LEADERS.includes(i)) expect(n.label).toBe("none"); });
  });
});

describe("the tour and the guide", () => {
  it("7 steps, unique ids, the last one the challenge, every shown group a real group", () => {
    expect(STEPS).toHaveLength(7);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(7);
    expect(STEPS.at(-1).id).toBe("jobs");
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
  it("the guide describes this page: its goal, its jobs, no undefined anywhere", () => {
    const md = agentsMd(graphConvGuide("// code"));
    expect(md).toContain(GOAL.slice(1, 40));
    for (const j of JOBS) expect(md).toContain(j.name);
    expect(md).not.toMatch(/undefined|NaN/);
    expect(md).toContain("1-2 1-3");
  });
});
