// tests/policy.test.js · the promises behind toy 11.3, "Learn the Habit", and the rl widget's new files
// (gradient.js, odds.js, squares.js).
// v0.2 · 24DEC2026 · Flame Johnson (policy builder) (v0.2: unpicked bars usually, not always, move the other way;
//   ">99%"; from the reviews, reviews/policy-v1/)
// Philosophical: the page says "the average nudge is the same either way", "her usual makes the 4
// points harmless", "big nudges commit early", "no setting against 0 clears the lines". The first
// two are mathematics, so they're checked exactly, from a thousand random spots and on every one of
// 200 kittens; the rest are about luck, so they're counts over fixed kittens, and every nudge size
// on the slider is tried. If one stops being true, this file says which.

import { describe, expect, it } from "vitest";
import { dip, kitten, nudge, odds, roll } from "../src/widgets/rl/gradient.js";
import { kitten as valueKitten, dip as valueDip } from "../src/widgets/rl/bandit.js";
import { seeded } from "../src/widgets/rl/rng.js";
import { moved, percents, pctText, signed } from "../src/widgets/rl/odds.js";
import { tally } from "../src/widgets/rl/squares.js";
import { habitOf, life, litter, litterAsync, nextNudge } from "../src/toys/policy/litter.js";
import { BEST, BIG_KITTEN, BONUS, CHALLENGE_KITTEN, DIPS, GOALS, HABIT, JARS, KITTENS, NOISE, RATES, STOPS, STORY, TOUR, stopOf } from "../src/toys/policy/world.js";
import { RATES as RATES11 } from "../src/toys/bandits/world.js";
import { kittens } from "../src/toys/bandits/kittens.js";
import { STEPS, SHOW_ALL } from "../src/toys/policy/steps.js";
import { policyGuide } from "../src/toys/policy/guide.js";
import { TOYS } from "../src/toys/registry.js";

const SLOW = 120000;

describe("odds, a roll and a nudge (gradient.js)", () => {
  it("odds add up to 1, only the gaps between leanings matter (Toy 1.5), and huge leanings stay finite", () => {
    const r = seeded(4);
    for (let i = 0; i < 200; i++) {
      const lean = [0, 1, 2, 3].map(() => (r() - 0.5) * 20);
      const p = odds(lean);
      expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
      const q = odds(lean.map((h) => h + 1000));
      p.forEach((v, j) => expect(q[j]).toBeCloseTo(v, 12));
    }
    expect(odds([800, 0, 0, 0]).every(Number.isFinite)).toBe(true);
  });
  it("she picks each jar about as often as her odds say", () => {
    const p = [0.1, 0.2, 0.6, 0.1], r = seeded(11), c = [0, 0, 0, 0];
    for (let i = 0; i < 40000; i++) c[roll(p, r)] += 1;
    c.forEach((k, j) => expect(Math.abs(k / 40000 - p[j])).toBeLessThan(0.01));
  });
  it("the nudge is Sutton and Barto's (2.12), and it never changes the sum of her leanings", () => {
    const lean = [0.3, -0.2, 0.5, 0], p = odds(lean), step = 0.4, s = 0.7, j = 1;
    const out = nudge(lean, p, j, s, step);
    expect(out[j]).toBeCloseTo(lean[j] + step * s * (1 - p[j]), 14);
    for (const a of [0, 2, 3]) expect(out[a]).toBeCloseTo(lean[a] - step * s * p[a], 14);
    expect(out.reduce((x, y) => x + y, 0)).toBeCloseTo(lean.reduce((x, y) => x + y, 0), 12);
  });
  it("an unpicked jar's bar usually moves the other way, but not always (the tour says both)", () => {
    // the leanings of unpicked jars always move against the surprise; their odds usually do, but softmax
    // shares odds out from all four at once (GPT's review, reviews/policy-v1/)
    let nudges = 0, allAgainst = 0, nine = null;
    for (let s = 1; s <= KITTENS; s++) {
      const kit = kitten(RATES, s);
      for (let t = 1; t <= 100; t++) {
        const e = dip(kit, { step: TOUR.step });
        if (e.surprise === 0) continue;
        const p = odds(kit.lean), others = [0, 1, 2, 3].filter((k) => k !== e.j);
        const against = others.every((k) => (e.surprise > 0 ? p[k] < e.before[k] : p[k] > e.before[k]));
        nudges += 1; allAgainst += against ? 1 : 0;
        if (s === STORY && t === 11) nine = against;
      }
    }
    expect(allAgainst / nudges).toBeGreaterThan(0.5);
    expect(allAgainst).toBeLessThan(nudges);
    expect(nine).toBe(false); // kitten 9, dip 11: an empty fish dip, and the star jar's odds fell too
  });
  it("her first dip is its own usual (no nudge); after that her usual is the average pay so far", () => {
    const kit = kitten(RATES, STORY);
    const e1 = dip(kit, { step: 0.8 });
    expect(e1.surprise).toBe(0);
    expect(kit.lean).toEqual([0, 0, 0, 0]);
    let pays = [e1.pay];
    for (let t = 2; t <= 50; t++) {
      const before = pays.reduce((a, b) => a + b, 0) / pays.length;
      const e = dip(kit, { step: 0.8 });
      expect(e.against).toBeCloseTo(before, 12);
      pays.push(e.pay);
    }
    expect(kit.usual).toBeCloseTo(pays.reduce((a, b) => a + b, 0) / pays.length, 12);
  });
  it("against 0 means against 0, even on the first dip; the 4 points are added to every pay", () => {
    const kit = kitten(RATES, 5);
    for (let t = 0; t < 30; t++) {
      const e = dip(kit, { step: 0.5, compare: false, bonus: BONUS });
      expect(e.against).toBe(0);
      expect(e.pay).toBe(e.treat + BONUS);
    }
  });
  it("the jars are Toy 11.1's, with the same luck: the k-th dip into a jar turns out the same in both toys", () => {
    expect(RATES).toBe(RATES11);
    const mine = kitten(RATES, BIG_KITTEN), theirs = valueKitten(RATES, BIG_KITTEN);
    const a = RATES.map(() => []), b = RATES.map(() => []);
    for (let t = 0; t < 400; t++) { const e = dip(mine, { step: 0.3 }); a[e.j].push(e.treat); }
    for (let t = 0; t < 400; t++) { const e = valueDip(theirs, "epsilon", 0.5); b[e.j].push(e.treat); }
    for (let j = 0; j < 4; j++) { const k = Math.min(a[j].length, b[j].length); expect(a[j].slice(0, k)).toEqual(b[j].slice(0, k)); }
  });
});

describe("same direction, less noise: the exact next nudge (litter.js nextNudge)", () => {
  it("the average nudge is the same whatever she compares with, from a thousand random spots, and it is the slope of her expected pay", () => {
    const r = seeded(21);
    for (let i = 0; i < 1000; i++) {
      const p = odds([0, 1, 2, 3].map(() => (r() - 0.5) * 8)), step = 0.05 + r() * 3, bonus = r() < 0.5 ? 0 : BONUS;
      const a = nextNudge(p, RATES, step, bonus, 0), b = nextNudge(p, RATES, step, bonus, r() * 5), c = nextNudge(p, RATES, step, bonus, bonus + 0.6);
      expect(b.mean).toBeCloseTo(a.mean, 12);
      expect(c.mean).toBeCloseTo(a.mean, 12);
      // d/dH_moon of Σ π_x q_x = π_moon (q_moon − Σ π_x q_x)
      const avg = p.reduce((s, v, x) => s + v * RATES[x], 0);
      expect(a.mean).toBeCloseTo(step * p[BEST] * (RATES[BEST] - avg), 12);
    }
  });
  it("the exact readout agrees with a brute-force count of every (jar, treat) outcome", () => {
    const p = [0.1, 0.2, 0.5, 0.2], step = 0.8, usual = 0.62;
    let m = 0, sq = 0;
    for (let j = 0; j < 4; j++) for (const t of [0, 1]) {
      const w = p[j] * (t ? RATES[j] : 1 - RATES[j]);
      const v = nudge([0, 0, 0, 0], p, j, t - usual, step)[BEST];
      m += w * v; sq += w * v * v;
    }
    const x = nextNudge(p, RATES, step, 0, usual);
    expect(x.mean).toBeCloseTo(m, 12);
    expect(x.sd).toBeCloseTo(Math.sqrt(sq - m * m), 12);
  });
});

describe("printing odds honestly (odds.js)", () => {
  it("whole percents always add up to 100, and never show 90% before it's reached (or less after)", () => {
    const r = seeded(8);
    for (let i = 0; i < 20000; i++) {
      const top = 0.88 + r() * 0.04; // crowd the habit line
      const rest = [r(), r(), r()], s = rest.reduce((a, b) => a + b, 0);
      const p = [top, ...rest.map((v) => (v / s) * (1 - top))];
      const k = i % 4; [p[0], p[k]] = [p[k], p[0]];
      const out = percents(p, HABIT);
      expect(out.reduce((a, b) => a + b, 0)).toBe(100);
      out.forEach((v, j) => expect(v >= 90).toBe(p[j] >= HABIT));
    }
  });
  it("small odds print as <1%, never 0%; tiny moves and leanings can't pass for zero", () => {
    expect(pctText(0, 0.003)).toBe("<1%");
    expect(pctText(100, 0.9998)).toBe(">99%");
    expect(pctText(25, 0.25)).toBe("25%");
    expect(moved(0.30001, 0.3).text).toBe("\u25B2<0.1");
    expect(moved(0.3, 0.3).text).toBe("");
    expect(signed(0.001)).toBe("+<0.01");
    expect(signed(-0.4)).toBe("\u22120.40");
    expect(signed(0)).toBe("0.00");
  });
});

describe("the story kittens (the tour's words)", () => {
  it(`kitten no. ${STORY} at ${TOUR.step}: the first dips the tour narrates, then a moon habit at dip 39, never a worse jar`, () => {
    const seen = [];
    const r = life(STORY, { step: TOUR.step, compare: true }, DIPS, { watch: (t, e, kit) => { if (t <= 5) seen.push({ j: e.j, treat: e.treat, s: e.surprise, p: odds(kit.lean) }); } });
    expect(seen[0]).toMatchObject({ j: 0, treat: 0, s: 0 });            // fish, empty, no nudge
    expect(seen[1]).toMatchObject({ j: 3, treat: 1, s: 1 });            // heart, a treat, +1 against a usual of 0
    expect(percents(seen[1].p)[3]).toBe(43);
    expect(seen[3]).toMatchObject({ j: 3, treat: 0 });                  // heart, empty: worse than usual
    expect(seen[3].s).toBeLessThan(0);
    expect(seen[4]).toMatchObject({ j: 1, treat: 1 });                  // star, a treat: its odds go up
    expect(seen[4].p[1]).toBeGreaterThan(seen[3].p[1]);
    expect(r.first).toEqual({ t: 39, j: BEST });
    expect(r.firstWrong).toBeNull();
  });
  it(`kitten no. ${STORY} against 0: a heart habit at dip 34, and she climbs out by the end`, () => {
    const r = life(STORY, { step: TOUR.step, compare: false });
    expect(r.firstWrong).toEqual({ t: 34, j: 3 });
    expect(r.end).toBe(BEST);
  });
  it(`kitten no. ${STORY} against 0 with ${BONUS} points: an empty fish dip sends the fish jar to 89%`, () => {
    let after1 = null;
    life(STORY, { step: TOUR.step, compare: false, bonus: BONUS }, 3, { watch: (t, e, kit) => { if (t === 1) after1 = { j: e.j, treat: e.treat, p: odds(kit.lean) }; } });
    expect(after1.j).toBe(0);
    expect(after1.treat).toBe(0);
    expect(after1.p[0]).toBeGreaterThan(0.885);
    expect(after1.p[0]).toBeLessThan(HABIT);
    expect(percents(after1.p)[0]).toBe(89);
  });
  it(`with her usual, the ${BONUS} points change nothing: kittens 1 to ${KITTENS}, dip for dip, at ${TOUR.step} and ${TOUR.big}`, () => {
    for (const step of [TOUR.step, TOUR.big]) {
      for (let s = 1; s <= KITTENS; s++) {
        const a = kitten(RATES, s), b = kitten(RATES, s);
        for (let t = 0; t < DIPS; t++) {
          const x = dip(a, { step }), y = dip(b, { step, bonus: BONUS });
          if (x.j !== y.j) throw new Error(`kitten ${s} parted at dip ${t + 1}`);
        }
        a.lean.forEach((h, j) => expect(Math.abs(h - b.lean[j])).toBeLessThan(1e-9));
      }
    }
  }, SLOW);
  it(`kitten no. ${BIG_KITTEN} at ${TOUR.big}: a heart habit at dip 6 that she keeps, trying the moon jar once`, () => {
    const r = life(BIG_KITTEN, { step: TOUR.big, compare: true });
    expect(r.firstWrong).toEqual({ t: 6, j: 3 });
    expect(r.end).toBe(3);
    expect(r.kit.tries[BEST]).toBe(1);
    expect(JARS[3].key).toBe("heart");
  });
  it(`the challenge starts on kitten no. ${CHALLENGE_KITTEN} at ${TOUR.step}, who never forms a worse-jar habit`, () => {
    expect(life(CHALLENGE_KITTEN, { step: TOUR.step, compare: true }).firstWrong).toBeNull();
  });
});

describe(`litters of ${KITTENS} kittens, every nudge size, three ways`, () => {
  const W = { usual: { compare: true, bonus: 0 }, zero: { compare: false, bonus: 0 }, zero4: { compare: false, bonus: BONUS } };
  let ALL;
  const all = () => (ALL ??= Object.fromEntries(Object.entries(W).map(([k, w]) => [k, STOPS.map((step) => litter({ step, ...w }))])));
  const at = (k, step) => all()[k][stopOf(step)];
  it("comparing with her usual: far fewer worse-jar habits, and calmer nudges on the same dips at every nudge size", () => {
    const U = at("usual", TOUR.step), Z = at("zero", TOUR.step), Z4 = at("zero4", TOUR.step);
    expect(U.wrong).toBeLessThan(Z.wrong);
    expect(Z.wrong).toBeLessThan(Z4.wrong);
    for (const r of all().usual) expect(r.check.mine.sd).toBeLessThan(r.check.other.sd);
    // the same dips scored two ways: the averages land close together (equal in expectation)
    for (const r of all().usual) expect(Math.abs(r.check.mine.mean - r.check.other.mean)).toBeLessThan(5 * r.check.other.sd / Math.sqrt(r.check.other.n));
    expect(U.check.mine.n).toBe(KITTENS * (NOISE.to - NOISE.from + 1));
  }, SLOW);
  it("bigger nudges form habits sooner and lock onto worse jars more often; some climb out", () => {
    const U = all().usual;
    for (let i = 1; i < U.length; i++) {
      expect(U[i].wrong).toBeGreaterThanOrEqual(U[i - 1].wrong);
      expect(U[i].firstMedian).toBeLessThan(U[i - 1].firstMedian);
    }
    const B = at("usual", TOUR.big);
    expect(B.ever).toBeGreaterThan(B.wrong);
    expect(B.climbed).toBe(B.ever - B.wrong); // every kitten stuck at the end had a worse-jar habit at some point
    expect(B.climbed).toBeGreaterThan(0);
    expect(U[0].good).toBeLessThan(KITTENS / 2); // too small: most kittens haven't decided in 1,000 dips
  }, SLOW);
  it("the challenge: each line is cleared by a run of neighboring nudge sizes, the two runs don't overlap, and no preset clears either", () => {
    const U = all().usual, target = at("usual", TOUR.step).missed;
    const good = STOPS.filter((_, i) => U[i].good >= GOALS.good), thrifty = STOPS.filter((_, i) => U[i].missed < target);
    for (const xs of [good, thrifty]) {
      expect(xs.length).toBeGreaterThan(1);
      for (let i = 1; i < xs.length; i++) expect(stopOf(xs[i])).toBe(stopOf(xs[i - 1]) + 1);
    }
    expect(good.some((x) => thrifty.includes(x))).toBe(false);
    for (const s of STEPS) if (s.set.compare) {
      expect(good, s.id).not.toContain(s.set.step);
      expect(thrifty, s.id).not.toContain(s.set.step);
    }
    // against 0, with or without the 4 points, nothing clears either line
    for (const r of [...all().zero, ...all().zero4]) {
      expect(r.good).toBeLessThan(GOALS.good);
      expect(r.missed).toBeGreaterThanOrEqual(target);
    }
    // and no reachable average sits where rounding to one decimal could disagree with the line
    for (const r of [...all().usual, ...all().zero, ...all().zero4]) expect(r.missed < target - 0.05 || r.missed >= target).toBe(true);
  }, SLOW);
  it("against Toy 11.1's rules on the same kittens: fewer missed treats over 1,000 dips at the tour's nudge, not over the first 100", () => {
    const U = at("usual", TOUR.step);
    let best = Infinity;
    for (let e = 0; e <= 0.3 + 1e-9; e += 0.01) best = Math.min(best, kittens("epsilon", DIPS, Math.round(e * 100) / 100, { points: 1 }).mean);
    expect(U.missed).toBeLessThan(best);
    expect(U.missed).toBeLessThan(kittens("greedy", DIPS).mean);
    expect(U.missed).toBeLessThan(kittens("ucb", DIPS).mean);
    expect(kittens("greedy", 100, 0, { points: 1 }).mean).toBeLessThan(U.missed100);
    expect(kittens("ucb", DIPS).bestShare).toBe(1);
    expect(U.wrong).toBeGreaterThan(0);
  }, SLOW);
  it("the squares count the same kittens the summary does", () => {
    const r = at("usual", TOUR.step);
    expect(tally(r.cells, BEST)).toEqual({ good: r.good, wrong: r.wrong, deciding: r.deciding });
    expect(r.cells).toHaveLength(KITTENS);
  }, SLOW);
  it("the async litter (the bench's) gives exactly the same numbers", async () => {
    const o = { step: 0.4, compare: false, bonus: 0 };
    expect(await litterAsync(o)).toEqual(litter(o));
  }, SLOW);
});

describe("habits", () => {
  it("a habit is odds of 90% or more for one jar", () => {
    expect(habitOf([0.9, 0.05, 0.03, 0.02])).toBe(0);
    expect(habitOf([0.8999, 0.05, 0.03, 0.0201])).toBe(-1);
  });
});

describe("the tour", () => {
  it("has 5 to 8 steps, each with a title, words, a try-it and a full preset", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task, s.id).toBeTruthy();
      for (const k of ["step", "compare", "bonus", "lids"]) expect(s.set, `${s.id}.${k}`).toHaveProperty(k);
      expect(STOPS, s.id).toContain(s.set.step);
      if (!s.set.keep) expect(Number.isInteger(s.set.seed), s.id).toBe(true);
      for (const g of s.show) expect(SHOW_ALL, s.id).toContain(g);
    }
  });
  it("step 1's ask is the goal's first move: press Step", () => {
    expect(STEPS[0].task).toMatch(/^Press Step/);
  });
  it("reveals each control before asking anyone to use it", () => {
    const first = (g) => STEPS.findIndex((s) => s.show.includes(g));
    expect(first("compare")).toBe(STEPS.findIndex((s) => s.id === "zero"));
    expect(first("kittens")).toBe(STEPS.findIndex((s) => s.id === "litter"));
    expect(first("nudge")).toBeLessThan(STEPS.findIndex((s) => s.id === "challenge"));
    expect(first("lids")).toBe(STEPS.findIndex((s) => s.id === "usual"));
  });
  it("the words match the world", () => {
    const all = STEPS.map((s) => s.say + s.task + (s.note || "")).join(" ");
    for (const bit of ["200 kittens", "1,000 dips", "90%", `at least ${GOALS.good}`, "Toy 11.1", `kitten no. ${BIG_KITTEN}`, `${TOUR.big}`, "4 points"]) expect(all).toContain(bit);
    expect(STEPS.find((s) => s.id === "big").set.seed).toBe(BIG_KITTEN);
    expect(STEPS[0].set.seed).toBe(STORY);
    expect(STEPS.at(-1).set.seed).toBe(CHALLENGE_KITTEN);
  });
  it("is honest about the baseline and about climbing out", () => {
    const say = (id) => STEPS.find((s) => s.id === id).say;
    expect(say("litter")).toMatch(/on average/);
    expect(say("litter")).toMatch(/noise/);
    expect(say("big")).not.toMatch(/forever|never escape/i);
    expect(STEPS.map((s) => s.say).join(" ")).not.toMatch(/colour|behaviour|favour|labell/i);
  });
});

describe("the registry and the guide", () => {
  it("has a registry entry on the rl widget at §11.6", () => {
    const t = TOYS.find((x) => x.slug === "policy");
    expect(t).toBeTruthy();
    expect(t.widget).toBe("rl");
    expect(t.book).toMatch(/^§11\.6/);
  });
  it("the AI-helper guide describes this page's controls, its lines and its true numbers", () => {
    const g = policyGuide("// code");
    for (const bit of ["nudge size", "her usual", `${BONUS} extra points`, `at least ${GOALS.good}`, "worse jar"]) expect(g.goal).toContain(bit);
    const U = litter({ step: TOUR.step, compare: true });
    expect(g.world).toContain(U.missed.toFixed(1));
    expect(g.world).toContain(`kitten no. ${BIG_KITTEN}`);
    expect(g.tutoring.join(" ")).toMatch(/it depends/);
    expect(g.tutoring.join(" ")).toMatch(/forever/);
    expect(g.tutoring.join(" ") + g.goal).not.toMatch(/temperature|dropdown|curiosity dial/i);
    expect(g.steps).toBe(STEPS);
  }, SLOW);
});
