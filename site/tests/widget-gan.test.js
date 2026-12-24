// tests/widget-gan.test.js · the GAN widget's engine, judge and drawing helpers.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
// Philosophical: the page says the forger "never sees a nap" and that each step goes "downhill".
// Those are promises about code, so the code is checked here: the slopes against tiny nudges, and
// the forger's step against a diary that explodes if anyone touches it.

import { describe, expect, it } from "vitest";
import { makeGan, round, detectiveStep, forgerStep, fake, score } from "../src/widgets/gan/gan.js";
import { ZS, shares, verdict, hopCounter, ENOUGH } from "../src/widgets/gan/judge.js";
import { bins, runsOf } from "../src/widgets/gan/draw.js";
import { DIARY, PAGE, M, newGan, judge, ROUNDS } from "../src/toys/gan/world.js";

const copyNet = (n) => ({ a: [...n.a], b: [...n.b], v: [...n.v], c: n.c, h: new Array(n.a.length) });
/** A random-number source that replays a fixed list, so a step can be redone with nudged weights. */
const replay = (list) => { let i = 0; return () => list[i++ % list.length]; };
const fixedList = (n, seed = 3) => { let s = seed; return Array.from({ length: n }, () => ((s = (s * 16807) % 2147483647) / 2147483647)); };
const sq = (s) => 1 / (1 + Math.exp(-s));
const fwd = (n, x) => n.c + n.a.reduce((y, a, j) => y + n.v[j] * Math.tanh(a * x + n.b[j]), 0);

function midTraining(run = 5, rounds = 120) {
  const g = newGan(PAGE, run);
  for (let t = 0; t < rounds; t++) round(g);
  return g;
}

describe("gan.js: each step is gradient descent on its own ouch", () => {
  it("the forger's step moves each number by rate × the slope of −mean log(score), found by tiny nudges", () => {
    const g = midTraining();
    const list = fixedList(M);
    const zs = list.map((u) => 2 * u - 1);
    const ouch = (G) => -zs.reduce((s, z) => s + Math.log(sq(fwd(g.D, fwd(G, z)))), 0) / M;
    const before = copyNet(g.G);
    g.r = replay(list);
    forgerStep(g);
    const eps = 1e-6;
    for (const [key, j] of [["a", 0], ["b", 3], ["v", 5], ["c", null]]) {
      const plus = copyNet(before), minus = copyNet(before);
      if (j === null) { plus.c += eps; minus.c -= eps; } else { plus[key][j] += eps; minus[key][j] -= eps; }
      const slope = (ouch(plus) - ouch(minus)) / (2 * eps);
      const moved = j === null ? before.c - g.G.c : before[key][j] - g.G[key][j];
      expect(moved / g.rateG).toBeCloseTo(slope, 6);
    }
  });
  it("the detective's step moves each number by rate × the slope of its log loss over m real naps and m fakes", () => {
    const g = midTraining(8);
    const list = fixedList(2 * M, 11);
    const pairs = Array.from({ length: M }, (_, i) => ({ x: DIARY[Math.floor(list[2 * i] * DIARY.length)], z: 2 * list[2 * i + 1] - 1 }));
    const ouch = (D) => -pairs.reduce((s, { x, z }) => s + Math.log(sq(fwd(D, x))) + Math.log(1 - sq(fwd(D, fwd(g.G, z)))), 0) / (2 * M);
    const before = copyNet(g.D);
    g.r = replay(list);
    detectiveStep(g);
    const eps = 1e-6;
    for (const [key, j] of [["a", 1], ["b", 6], ["v", 2], ["c", null]]) {
      const plus = copyNet(before), minus = copyNet(before);
      if (j === null) { plus.c += eps; minus.c -= eps; } else { plus[key][j] += eps; minus[key][j] -= eps; }
      const slope = (ouch(plus) - ouch(minus)) / (2 * eps);
      const moved = j === null ? before.c - g.D.c : before[key][j] - g.D[key][j];
      expect(moved / g.rateD).toBeCloseTo(slope, 6);
    }
  });
  it("the paper's original rule goes downhill on mean log(1 − score) instead", () => {
    const g = midTraining(4);
    g.rule = "paper";
    const list = fixedList(M, 21);
    const zs = list.map((u) => 2 * u - 1);
    const ouch = (G) => zs.reduce((s, z) => s + Math.log(1 - sq(fwd(g.D, fwd(G, z)))), 0) / M;
    const before = copyNet(g.G);
    g.r = replay(list);
    forgerStep(g);
    const eps = 1e-6;
    const plus = copyNet(before), minus = copyNet(before);
    plus.c += eps; minus.c -= eps;
    expect((before.c - g.G.c) / g.rateG).toBeCloseTo((ouch(plus) - ouch(minus)) / (2 * eps), 6);
  });
});

describe("gan.js: who sees what", () => {
  it("the forger's step never touches the diary; the detective's does", () => {
    const g = midTraining();
    const boom = new Proxy([], { get() { throw new Error("someone read the diary"); } });
    g.diary = boom;
    expect(() => forgerStep(g)).not.toThrow();
    expect(() => detectiveStep(g)).toThrow(/read the diary/);
  });
  it("the forger's step passes blame through the detective without changing it, and vice versa", () => {
    const g = midTraining();
    const D = JSON.stringify([g.D.a, g.D.b, g.D.v, g.D.c]);
    forgerStep(g);
    expect(JSON.stringify([g.D.a, g.D.b, g.D.v, g.D.c])).toBe(D);
    const G = JSON.stringify([g.G.a, g.G.b, g.G.v, g.G.c]);
    detectiveStep(g);
    expect(JSON.stringify([g.G.a, g.G.b, g.G.v, g.G.c])).toBe(G);
  });
  it("a round is k detective steps then one forger step (counted by the random numbers each uses)", () => {
    for (const k of [1, 2, 3, 5]) {
      const g = newGan({ ...PAGE, k }, 2);
      let used = 0;
      const r = g.r;
      g.r = () => { used++; return r(); };
      round(g);
      expect(used).toBe(k * 2 * M + M);
      expect(g.rounds).toBe(1);
    }
  });
  it("fails loud if training ever blows up (a broken number anywhere stops the run)", () => {
    const g = makeGan(DIARY, { rateG: 0.05, rateD: 0.05, k: 1, m: M, run: 1 });
    g.D.v[2] = NaN;
    expect(() => round(g)).toThrow(/blew up/);
  });
  it("even absurd learning rates stay finite (tanh and the sigmoid keep every slope bounded)", () => {
    const g = makeGan(DIARY, { rateG: 1e6, rateD: 1e6, k: 1, m: M, run: 1 });
    for (let i = 0; i < 200; i++) round(g);
    expect(Number.isFinite(g.G.c + g.D.c)).toBe(true);
  });
});

describe("gan.js: runs are seeded and replayable", () => {
  it("the same run number gives the same run; another number gives another", () => {
    const a = midTraining(9, 200), b = midTraining(9, 200), c = midTraining(10, 200);
    expect(a.G).toEqual(b.G);
    expect(a.D).toEqual(b.D);
    expect(c.G.c).not.toBe(a.G.c);
  });
  it("a nudge of one part in a trillion to a starting weight changes nothing the page shows (so browsers' last-digit differences in tanh can't either)", () => {
    for (let run = 1; run <= 5; run++) {
      const g1 = newGan(PAGE, run), g2 = newGan(PAGE, run);
      g2.D.a[0] *= 1 + 1e-12;
      let worst = 0;
      for (let t = 0; t < ROUNDS; t++) { round(g1); round(g2); worst = Math.max(worst, Math.abs(g1.G.c - g2.G.c)); }
      expect(worst).toBeLessThan(1e-6);
      expect(verdict(judge(g2))).toBe(verdict(judge(g1)));
    }
  }, 30000);
});

describe("judge.js", () => {
  it("judges on 400 random numbers spread evenly and symmetrically across −1 to 1", () => {
    expect(ZS).toHaveLength(400);
    expect(ZS[0]).toBeGreaterThan(-1);
    expect(ZS[399]).toBeLessThan(1);
    for (let i = 0; i < 200; i++) expect(ZS[i]).toBeCloseTo(-ZS[399 - i], 12);
    for (let i = 1; i < 400; i++) expect(ZS[i] - ZS[i - 1]).toBeCloseTo(0.005, 12);
  });
  it("counts shares with the zone's ends included", () => {
    const z = { catnap: [10, 30], long: [60, 100] };
    expect(shares([10, 30, 30.01, 60, 100, 100.01, 45, 0], z)).toEqual({ catnap: 2 / 8, long: 2 / 8 });
  });
  it("a hump is covered at a fifth or more; the verdicts are exhaustive", () => {
    expect(ENOUGH).toBe(0.2);
    expect(verdict({ catnap: 0.2, long: 0.2 })).toBe("both");
    expect(verdict({ catnap: 0.2, long: 0.1999 })).toBe("catnap");
    expect(verdict({ catnap: 0.19, long: 0.9 })).toBe("long");
    expect(verdict({ catnap: 0.1, long: 0.1 })).toBe("neither");
    expect(verdict({ catnap: 0.15, long: 0.15 }, 0.1)).toBe("both");
  });
  it("a hop is one hump only, then the other only; 'between' doesn't break it, 'both' does", () => {
    const count = (seq) => { const h = hopCounter(); seq.forEach((v, i) => h.see(v, (i + 1) * 30)); return h; };
    expect(count(["catnap", "neither", "long"]).hops).toBe(1);
    expect(count(["catnap", "both", "long"]).hops).toBe(0);
    expect(count(["catnap", "catnap", "long", "long", "catnap"]).hops).toBe(2);
    expect(count(["neither", "long", "long"]).hops).toBe(0);
    expect(count(["long", "catnap"]).at).toEqual([60]);
  });
});

describe("draw.js helpers", () => {
  it("bins: the shares on the paper plus those past each edge add up to the whole", () => {
    const v = [-5, 0, 3.9, 4, 119.9, 120, 130, 60];
    const b = bins(v, [0, 120], 4);
    expect(b.shares).toHaveLength(30);
    expect(b.below).toBe(1 / 8);
    expect(b.above).toBe(1 / 8);
    expect(b.shares[0]).toBe(2 / 8);
    expect(b.shares[29]).toBe(2 / 8); // 119.9 and exactly 120
    expect(b.shares.reduce((a, c) => a + c, 0) + b.below + b.above).toBeCloseTo(1, 12);
  });
  it("runsOf: one stretch per unbroken run of a letter", () => {
    expect(runsOf("lllccn")).toEqual([{ v: "l", from: 0, to: 2 }, { v: "c", from: 3, to: 4 }, { v: "n", from: 5, to: 5 }]);
    expect(runsOf("")).toEqual([]);
  });
});

describe("fake() and score() are the networks the steps train", () => {
  it("score is the sigmoid of the detective's answer; fake is the forger's answer", () => {
    const g = midTraining();
    for (const x of [-1.2, 0, 0.7]) expect(score(g, x)).toBeCloseTo(sq(fwd(g.D, x)), 14);
    for (const z of [-0.9, 0.1, 0.99]) expect(fake(g, z)).toBeCloseTo(fwd(g.G, z), 14);
  });
});
