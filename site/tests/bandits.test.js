// tests/bandits.test.js · the promises behind toy 11.1, "Which Treat Jar?", and the rl widget's jars.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
// Philosophical: the page says "greedy gets stuck", "curiosity rescues her", "the long summer wants
// less curiosity", "UCB1 explores less and less". Each is about luck, so each is checked on fixed
// kittens (seeds), and every "usually" is a count over 200 of them.

import { describe, expect, it } from "vitest";
import { choose, cost, dip, doubt, fresh, guess, kitten, makeJars, run } from "../src/widgets/rl/bandit.js";
import { seeded, stream } from "../src/widgets/rl/rng.js";
import { BEST, CHALLENGE_KITTEN, EPS, GOALS, JARS, KITTENS, RATES, SHORT_RUN, STORY, SUMMERS, favorite } from "../src/toys/bandits/world.js";
import { kittens, kittensAsync } from "../src/toys/bandits/kittens.js";
import { STEPS, SHOW_ALL } from "../src/toys/bandits/steps.js";
import { banditsGuide } from "../src/toys/bandits/guide.js";
import { TOYS } from "../src/toys/registry.js";

const stops = [];
for (let e = EPS.min; e <= EPS.max + 1e-9; e += EPS.step) stops.push(Math.round(e * 100) / 100);

describe("the rl widget's chance", () => {
  it("replays: the same seed gives the same numbers, different streams differ", () => {
    const a = seeded(5), b = seeded(5);
    for (let i = 0; i < 50; i++) expect(a()).toBe(b());
    const s0 = stream(53, 0), s1 = stream(53, 1);
    expect(s0()).not.toBe(s1());
  });
});

describe("the jars and the rules (bandit.js)", () => {
  it("each jar has its own luck: the k-th dip into a jar turns out the same whichever rule got there", () => {
    const outcomes = (rule, eps) => {
      const kit = kitten(RATES, STORY), seen = RATES.map(() => []);
      for (let i = 0; i < 300; i++) { const e = dip(kit, rule, eps); seen[e.j].push(e.treat); }
      return seen;
    };
    const a = outcomes("greedy", 0), b = outcomes("ucb", 0), c = outcomes("epsilon", 0.25);
    for (let j = 0; j < RATES.length; j++) {
      for (const other of [b, c]) {
        const k = Math.min(a[j].length, other[j].length);
        expect(other[j].slice(0, k)).toEqual(a[j].slice(0, k));
      }
    }
  });
  it("every rule tastes each jar once first, in order", () => {
    for (const rule of ["greedy", "epsilon", "ucb"]) {
      const kit = kitten(RATES, 3);
      const first = [0, 1, 2, 3].map(() => dip(kit, rule, 0.3).j);
      expect(first, rule).toEqual([0, 1, 2, 3]);
    }
  });
  it("with the dial at 0, curious is exactly greedy (no coin is flipped)", () => {
    for (let s = 1; s <= 40; s++) expect(run(RATES, "epsilon", 300, s, 0)).toEqual(run(RATES, "greedy", 300, s, 0));
  });
  it("UCB1 picks the biggest average + √(2 ln n ÷ n_j), Auer et al.'s Figure 1", () => {
    const b = fresh(4);
    b.tries = [10, 3, 5, 2]; b.treats = [6, 2, 4, 1]; b.t = 20;
    const score = (j) => b.treats[j] / b.tries[j] + Math.sqrt((2 * Math.log(20)) / b.tries[j]);
    const want = [0, 1, 2, 3].reduce((m, j) => (score(j) > score(m) ? j : m), 0);
    expect(choose(b, "ucb", seeded(1))).toBe(want);
    expect(doubt(b, 3)).toBeCloseTo(Math.sqrt((2 * Math.log(20)) / 2), 12);
    expect(guess(b, 2)).toBe(0.8);
  });
  it("missed treats add up each dip's gap to the best jar (regret, Auer et al. p. 236)", () => {
    const kit = kitten(RATES, 9);
    let sum = 0;
    for (let i = 0; i < 200; i++) { const e = dip(kit, "epsilon", 0.2); sum += Math.max(...RATES) - RATES[e.j]; }
    expect(kit.missed).toBeCloseTo(sum, 10);
    expect(cost(RATES, BEST)).toBe(0);
    expect(cost(RATES, 3)).toBeCloseTo(0.15, 12); // "the heart jar instead of the moon jar costs 0.15"
  });
  it("the bench's dip-by-dip kitten is the same as run(), dip for dip", () => {
    const kit = kitten(RATES, STORY);
    for (let i = 0; i < SHORT_RUN; i++) dip(kit, "ucb", 0);
    expect(kit.beliefs).toEqual(run(RATES, "ucb", SHORT_RUN, STORY).beliefs);
  });
  it("a jar's long-run share of treats is its chance (the luck is fair)", () => {
    const jars = makeJars(RATES, 77);
    for (let j = 0; j < RATES.length; j++) {
      let t = 0; for (let i = 0; i < 20000; i++) t += jars.open(j);
      expect(Math.abs(t / 20000 - RATES[j]), JARS[j].key).toBeLessThan(0.015);
    }
  });
});

describe("the story kitten and the challenge kitten", () => {
  it(`kitten no. ${STORY}: the moon jar is empty on her first taste and greedy never goes back`, () => {
    const g = run(RATES, "greedy", SHORT_RUN, STORY, 0).beliefs;
    expect(g.tries[BEST]).toBe(1);
    expect(g.treats[BEST]).toBe(0);
    expect(favorite(g)).toBe(3); // the heart jar
    expect(JARS[favorite(g)].key).toBe("heart");
  });
  it(`kitten no. ${STORY}, curious at ${EPS.tour} (a quarter of the time): the moon jar becomes her favorite`, () => {
    expect(EPS.tour).toBe(0.25);
    expect(STEPS.find((s) => s.id === "curious").say).toContain("a quarter of the time");
    expect(favorite(run(RATES, "epsilon", SHORT_RUN, STORY, EPS.tour).beliefs)).toBe(BEST);
  });
  it(`the challenge starts on kitten no. ${CHALLENGE_KITTEN}, whose greedy run does NOT get stuck`, () => {
    expect(favorite(run(RATES, "greedy", SHORT_RUN, CHALLENGE_KITTEN, 0).beliefs)).toBe(BEST);
  });
  it("a stuck greedy kitten is easy to find with Next kitten: at least one in four of kittens 2 to 41", () => {
    let stuck = 0;
    for (let s = CHALLENGE_KITTEN + 1; s <= CHALLENGE_KITTEN + 40; s++) if (favorite(run(RATES, "greedy", SHORT_RUN, s, 0).beliefs) !== BEST) stuck++;
    expect(stuck).toBeGreaterThanOrEqual(10);
  });
});

describe(`${KITTENS} kittens`, () => {
  const gS = kittens("greedy", SUMMERS.short), uS = kittens("ucb", SUMMERS.short), eS = kittens("epsilon", SUMMERS.short, EPS.tour);
  const gL = kittens("greedy", SUMMERS.long), uL = kittens("ucb", SUMMERS.long), eL = kittens("epsilon", SUMMERS.long, EPS.tour);
  it("greedy often ends up favoring a worse jar (more than a quarter of kittens); curiosity rarely; UCB1 almost never", () => {
    expect(1 - gS.bestShare).toBeGreaterThan(0.25);
    expect(1 - eS.bestShare).toBeLessThan(0.05);
    expect(uS.bestShare).toBeGreaterThan(0.95);
  });
  it("over 1,000 dips, curiosity at 0.25 misses fewer treats than greedy (the tour's 'does it pay?')", () => {
    expect(eS.mean).toBeLessThan(gS.mean);
  });
  it("a fixed curiosity pays the same per dip forever; UCB1's cost per dip keeps falling", () => {
    expect(Math.abs(eL.lastStretch - eS.lastStretch) / eS.lastStretch).toBeLessThan(0.1);
    expect(uL.lastStretch).toBeLessThan(uS.lastStretch / 4);
    // and greedy's stuck kittens keep losing: its late cost doesn't fall either
    expect(Math.abs(gL.lastStretch - gS.lastStretch) / gS.lastStretch).toBeLessThan(0.1);
  });
  it("by the end of the long summer, UCB1's last stretch is the cheapest of the three rules at the tour's settings", () => {
    expect(uL.lastStretch).toBeLessThan(eL.lastStretch);
    expect(uL.lastStretch).toBeLessThan(gL.lastStretch);
  });
  it("the async version (the bench's) gives exactly the same numbers", async () => {
    const a = await kittensAsync("epsilon", SUMMERS.short, 0.07);
    expect(a).toEqual(kittens("epsilon", SUMMERS.short, 0.07));
  });
});

describe("the challenge: two summers, a band of settings each", () => {
  const means = { short: stops.map((e) => kittens("epsilon", SUMMERS.short, e, { points: 1 }).mean), long: stops.map((e) => kittens("epsilon", SUMMERS.long, e, { points: 1 }).mean) };
  const ok = (s) => stops.filter((_, i) => means[s][i] < GOALS[s]);
  it("each line is cleared by a run of neighboring settings, not by 0 (greedy) and not by the tour's 0.25", () => {
    for (const s of ["short", "long"]) {
      const xs = ok(s);
      expect(xs.length, s).toBeGreaterThan(0);
      for (let i = 1; i < xs.length; i++) expect(xs[i] - xs[i - 1]).toBeCloseTo(EPS.step, 9);
      expect(xs).not.toContain(0);
      expect(xs).not.toContain(EPS.tour);
    }
  });
  it("the long summer wants less curiosity than the short one", () => {
    expect(ok("long").at(-1)).toBeLessThan(ok("short").at(-1));
    expect(ok("long")[0]).toBeLessThan(ok("short")[0]);
  });
  it("UCB1 clears neither line, and the best dial setting beats it in both summers (no rule wins every summer)", () => {
    expect(kittens("ucb", SUMMERS.short).mean).toBeGreaterThanOrEqual(GOALS.short);
    expect(kittens("ucb", SUMMERS.long).mean).toBeGreaterThanOrEqual(GOALS.long);
    expect(Math.min(...means.short)).toBeLessThan(kittens("ucb", SUMMERS.short).mean);
    expect(Math.min(...means.long)).toBeLessThan(kittens("ucb", SUMMERS.long).mean);
  });
});

describe("the tour", () => {
  it("has 5 to 8 steps, each with a title, words, a try-it and a full preset", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task, s.id).toBeTruthy();
      for (const k of ["rule", "eps", "lids", "summer"]) expect(s.set, `${s.id}.${k}`).toHaveProperty(k);
      if (!s.set.keep) expect(Number.isInteger(s.set.seed), s.id).toBe(true);
      for (const g of s.show) expect(SHOW_ALL, s.id).toContain(g);
    }
  });
  it("step 1's ask is the goal's first move: tap the jars", () => {
    expect(STEPS[0].task).toMatch(/^Tap the jars/);
    expect(STEPS[0].set.rule).toBe("you");
  });
  it("no preset clears a challenge: greedy isn't stuck on the challenge's kitten, and the tour's dial clears no summer", () => {
    const last = STEPS.at(-1);
    expect(last.set.rule).toBe("greedy");
    expect(favorite(run(RATES, "greedy", SHORT_RUN, last.set.seed, 0).beliefs)).toBe(BEST);
    for (const s of STEPS) {
      expect(kittens("epsilon", SUMMERS.short, s.set.eps, { points: 1 }).mean, s.id).toBeGreaterThanOrEqual(GOALS.short);
      expect(kittens("epsilon", SUMMERS.long, s.set.eps, { points: 1 }).mean, s.id).toBeGreaterThanOrEqual(GOALS.long);
    }
  });
  it("the words match the world: 200 kittens, 1,000 and 10,000 dips, the two lines, UCB1's authors", () => {
    const all = STEPS.map((s) => s.say + s.task + (s.note || "")).join(" ");
    for (const bit of ["200 kittens", "1,000 dips", "10,000 dips", `fewer than ${GOALS.short}`, `fewer than ${GOALS.long}`, "0.15 of a treat", "UCB1", "Auer", "2002"]) expect(all).toContain(bit);
  });
  it("reveals the dial before asking anyone to move it, and the kittens before running them", () => {
    const first = (g) => STEPS.findIndex((s) => s.show.includes(g));
    expect(first("eps")).toBe(STEPS.findIndex((s) => s.id === "curious"));
    expect(first("kittens")).toBe(STEPS.findIndex((s) => s.id === "kittens"));
    expect(first("lids")).toBe(STEPS.findIndex((s) => s.id === "lids"));
  });
});

describe("the reviews' corrections (reviews/bandits-v1/)", () => {
  const step = (id) => STEPS.find((s) => s.id === id);
  it("a random check picks from all four jars; UCB1's bonus creeps up for jars left alone; stretches cost the same only on average", () => {
    expect(step("curious").say).toContain("from all four");
    expect(step("doubt").say).toMatch(/creep up/);
    expect(step("doubt").say).toMatch(/not a chance/);
    expect(step("summer").say).toMatch(/on average/);
  });
  it("missed treats are said as expected, not counted: a worse jar adds its gap even when it gives a treat", () => {
    expect(step("kittens").say).toContain("whether or not that dip happened to give a treat");
    expect(step("kittens").say).not.toMatch(/fewer treats a kitten got/);
  });
  it("all three rules meet one kitten before the 200 kittens", () => {
    const i = (id) => STEPS.findIndex((s) => s.id === id);
    expect(i("doubt")).toBeLessThan(i("kittens"));
    expect(STEPS.slice(0, i("kittens")).some((s) => s.show.includes("kittens"))).toBe(false);
  });
});

describe("the registry and the guide", () => {
  it("has a registry entry on the rl widget", () => {
    const t = TOYS.find((x) => x.slug === "bandits");
    expect(t).toBeTruthy();
    expect(t.widget).toBe("rl");
    expect(t.book).toBe("§11.2");
  });
  it("the AI-helper guide describes this page's controls and its true numbers", () => {
    const g = banditsGuide("// code");
    expect(g.goal).toContain("four treat jars");
    expect(g.goal).toContain(`fewer than ${GOALS.short}`);
    expect(g.goal).toContain(`fewer than ${GOALS.long}`);
    expect(g.world).toContain(`kitten is no. ${STORY}`);
    expect(g.world).toContain(kittens("greedy", SUMMERS.short).mean.toFixed(1));
    expect(g.tutoring.join(" ")).toMatch(/it depends/);
    expect(g.tutoring.join(" ") + g.goal).not.toMatch(/temperature|dropdown|slider for each jar/i);
    expect(g.steps).toBe(STEPS);
  });
});
