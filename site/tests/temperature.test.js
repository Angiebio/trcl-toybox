// tests/temperature.test.js · the sampler (widgets/bars/sampler.js), Siggy's word table, and every promise
// Toy 12.3 makes.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' catches, tested)
// Philosophical: the page says "always the top falls into a loop", "a 0.3 share owns 0.3 of the
// ruler", "same seed, same sentence", "heat lets long shots win", "a cut keeps them off". Each is a
// claim about code, and the "usually"s are counted over many dice seeds.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { softmax, shares, cut, greedy, draw, pick } from "../src/widgets/bars/sampler.js";
import { WORDS, FIRST, END, CONTEXTS, MAX_WORDS, LONG_SHOT, TEMPS, RANGES, SETTINGS0, HOT, TIDY_WORDS, scoresAfter, pickAfter, longShot, writeSentence, sentenceText, greedySentence, repeats, judge, rateOf, rates, wordCount, finished, seedFor } from "../src/toys/temperature/world.js";
import { STEPS, START_SEED } from "../src/toys/temperature/steps.js";
import { GOAL, temperatureGuide } from "../src/toys/temperature/guide.js";
import { RANGES as SOFTMAX_RANGES } from "../src/toys/softmax/world.js";
import { seeded } from "../src/widgets/plane/mlp.js";

const sum = (a) => a.reduce((x, y) => x + y, 0);
const sh = (after, T = 1) => softmax(scoresAfter(after), T);
const idx = (key) => WORDS.findIndex((w) => w.key === key);

describe("sampler.js", () => {
  it("temperature then softmax: the shares of Toy 1.5", () => {
    expect(shares([2, 1, 3], 0.5)).toEqual(softmax([2, 1, 3], 0.5));
  });
  it("top-k keeps the k biggest shares and shares the whole ruler among them", () => {
    const s = [0.5, 0.2, 0.25, 0.05];
    const c = cut(s, { k: 2 });
    expect(c[0]).toBeCloseTo(0.5 / 0.75, 12);
    expect(c[2]).toBeCloseTo(0.25 / 0.75, 12);
    expect(c[1]).toBe(0); expect(c[3]).toBe(0);
    expect(sum(c)).toBeCloseTo(1, 12);
  });
  it("the nucleus keeps the fewest top words whose shares reach p (not the top p of the words)", () => {
    const s = [0.5, 0.2, 0.25, 0.05];
    expect(cut(s, { p: 0.5 }).filter((v) => v > 0)).toHaveLength(1);  // 0.5 reaches 0.5
    expect(cut(s, { p: 0.6 }).filter((v) => v > 0)).toHaveLength(2);  // 0.5 + 0.25
    expect(cut(s, { p: 0.95 }).filter((v) => v > 0)).toHaveLength(3); // 0.5 + 0.25 + 0.2
    expect(cut(s, { p: 1 }).filter((v) => v > 0)).toHaveLength(4);
    expect(cut(s, {})).toEqual(s);
  });
  it("keeping the top 1 is the same as always the top", () => {
    for (const c of CONTEXTS) for (const T of [0.5, 1, 4]) for (const u of [0.01, 0.5, 0.99]) {
      expect(draw(cut(sh(c, T), { k: 1 }), u)).toBe(greedy(sh(c, T)));
    }
  });
  it("the dart: over an even spread of rolls, each word is hit exactly as often as its share", () => {
    for (const c of ["the", "Siggy", "yarn"]) {
      const s = sh(c, 1.5), N = 20000, hits = new Array(s.length).fill(0);
      for (let k = 0; k < N; k++) hits[draw(s, (k + 0.5) / N)]++;
      hits.forEach((h, i) => expect(Math.abs(h / N - s[i])).toBeLessThan(1.5 / N + 1e-9));
    }
  });
  it("a nucleus of p = 1 keeps every word, even the slivers (the reviews' catch)", () => {
    for (const c of CONTEXTS) for (const T of [0.2, 1]) expect(cut(sh(c, T), { p: 1 }).every((v) => v > 0)).toBe(true);
  });
  it("a cut word never gets the dart, even at the ruler's very end", () => {
    const c = cut(sh("the", 3), { k: 2 });
    for (let k = 0; k < 1000; k++) expect(c[draw(c, k / 1000)]).toBeGreaterThan(0);
    expect(c[draw(c, 1 - 1e-15)]).toBeGreaterThan(0);
  });
  it("greedy takes the first of tied tops; pick() puts it all together", () => {
    expect(greedy([0.4, 0.4, 0.2])).toBe(0);
    const r = pick(scoresAfter("the"), { by: "top", temperature: 2, k: null, p: null }, 0.99);
    expect(r.index).toBe(idx("yarn"));
  });
});

describe("Siggy's word table", () => {
  it("has a row for every word that can come before another, and eleven scores in each", () => {
    for (const w of WORDS) if (w.key !== "end") expect(scoresAfter(w.key)).toHaveLength(WORDS.length);
    expect(scoresAfter(FIRST)).toHaveLength(WORDS.length);
    expect(() => scoresAfter("end")).toThrow(/no row/);
    expect(WORDS).toHaveLength(11);
  });
  it("always the top writes the loop, never reaches the end, and repeats itself", () => {
    const g = greedySentence();
    expect(sentenceText(g.picks)).toBe("Siggy chased the yarn and chased the yarn and chased the yarn and");
    expect(g.finished).toBe(false);
    expect(g.picks).toHaveLength(MAX_WORDS);
    expect(repeats(g.picks)).toBe(true);
  });
  it("after \"and\", chased and napped score 2.4 and 2.1 (the page's near tie)", () => {
    const s = scoresAfter("and");
    expect(s[idx("chased")]).toBe(2.4);
    expect(s[idx("napped")]).toBe(2.1);
  });
  it("after \"and\" at temperature 0.2, napped still gets about 18% (the page's worked number); colder approaches greedy", () => {
    expect(sh("and", 0.2)[idx("napped")]).toBeCloseTo(0.182, 2);
    expect(sh("and", 0.02)[idx("napped")]).toBeLessThan(1e-6); // any gap goes greedy, given cold enough
  });
  it("even at temperature 0.2, sampling often leaves the loop", () => {
    const g = sentenceText(greedySentence().picks);
    let left = 0;
    for (let seed = 1; seed <= 300; seed++) if (sentenceText(writeSentence(seed, { ...SETTINGS0, temperature: 0.2 }).picks) !== g) left++;
    expect(left).toBeGreaterThan(30);
    expect(left).toBeLessThan(300);
  });
  it("long shots: under 0.05 at temperature 1; every row has some, and no row's top word is one", () => {
    for (const c of CONTEXTS) {
      const s = sh(c);
      expect(s.some((v) => v < LONG_SHOT)).toBe(true);
      expect(longShot(c, greedy(s))).toBe(false);
      s.forEach((v, i) => expect(longShot(c, i)).toBe(v < LONG_SHOT));
    }
  });
  it("the nucleus at 0.8 keeps only \"the\" after \"chased\", but three words after \"the\" (temperature 1)", () => {
    expect(cut(sh("chased"), { p: 0.8 }).filter((v) => v > 0)).toHaveLength(1);
    expect(cut(sh("chased"), { p: 0.8 })[idx("the")]).toBe(1);
    const after = cut(sh("the"), { p: 0.8 });
    expect(after.filter((v) => v > 0)).toHaveLength(3);
    for (const k of ["yarn", "mouse", "box"]) expect(after[idx(k)]).toBeGreaterThan(0);
  });
  it("temperature first, then the cut: heat widens the nucleus", () => {
    const n = (T) => cut(sh("the", T), { p: 0.5 }).filter((v) => v > 0).length;
    expect(n(5)).toBeGreaterThan(n(1));
  });
  it("dice seed 7 writes \"Siggy chased the moon.\" at temperature 1 (More to try gives the seed)", () => {
    expect(seedFor("Siggy chased the moon.")).toBe(7);
    expect(sentenceText(writeSentence(7, SETTINGS0).picks)).toBe("Siggy chased the moon.");
  });
});

describe("the dice", () => {
  it("same seed and settings, same sentence; different seeds, usually different sentences", () => {
    for (const T of [0.5, 1, 3]) expect(sentenceText(writeSentence(7, { ...SETTINGS0, temperature: T }).picks)).toBe(sentenceText(writeSentence(7, { ...SETTINGS0, temperature: T }).picks));
    const seen = new Set();
    for (let seed = 1; seed <= 40; seed++) seen.add(sentenceText(writeSentence(seed, SETTINGS0).picks));
    expect(seen.size).toBeGreaterThan(15);
  });
  it("the k-th pick takes the k-th roll, top or dice (so the bench replays writeSentence exactly)", () => {
    const s = { ...SETTINGS0, temperature: 1.5, cut: "p", p: 0.9 };
    const w = writeSentence(11, s), rnd = seeded(11);
    let last = FIRST;
    for (const q of w.picks) {
      const u = rnd();
      expect(q.u).toBe(u);
      expect(pickAfter(last, s, u).index).toBe(q.index);
      last = WORDS[q.index].key;
    }
  });
  it("the starting seed writes a sensible first sentence at temperature 1 (the goal card's 'just right')", () => {
    const r = writeSentence(START_SEED, SETTINGS0);
    expect(r.finished).toBe(true);
    expect(r.longShots).toBe(0);
    expect(sentenceText(r.picks)).toBe("Siggy napped in the yarn.");
  });
});

describe("the challenge and the numbers the page states", () => {
  it("judges the three sentences as the page describes them", () => {
    expect(judge([])).toEqual({ fresh: false, runaway: false, tidy: false });
    const g = greedySentence();
    expect(judge(g.picks)).toEqual({ fresh: false, runaway: false, tidy: false });
    const calm = writeSentence(START_SEED, SETTINGS0);
    expect(judge(calm.picks).fresh).toBe(true);
    expect(judge(calm.picks).tidy).toBe(false); // written at temperature 1, not HOT
    const hot = writeSentence(START_SEED, { ...SETTINGS0, temperature: HOT, cut: "k", k: 2 });
    expect(judge(hot.picks).tidy).toBe(hot.finished && hot.longShots === 0 && wordCount(hot.picks) >= TIDY_WORDS);
  });
  it("a tidy sentence needs every word rolled hot: one cool roll spoils it", () => {
    const hot = writeSentence(START_SEED, { ...SETTINGS0, temperature: HOT, cut: "k", k: 2 });
    if (judge(hot.picks).tidy) {
      const mixed = hot.picks.map((q, i) => (i === 0 ? { ...q, temperature: 1 } : q));
      expect(judge(mixed).tidy).toBe(false);
    }
    expect(wordCount(hot.picks)).toBe(1 + hot.picks.filter((q) => q.index !== END).length);
    expect(finished(hot.picks)).toBe(hot.finished);
  });
  it("over 1,000 seeds: runaways are rare when warm and common when hot; tidy-when-hot needs a cut", () => {
    const R = rates();
    expect(R.warm1.wild).toBeLessThan(0.15);
    expect(R.hotNone.wild).toBeGreaterThan(0.5);
    expect(R.hotNone.tidy).toBeLessThan(0.05);
    expect(R.hotK2.tidy).toBeGreaterThan(0.3);
    expect(rateOf({ ...SETTINGS0, temperature: HOT, cut: "p", p: 0.5 }).tidy).toBeGreaterThan(0.3); // the nucleus works too
  });
  it("every challenge item is reachable (some seed writes each)", () => {
    const got = { fresh: false, runaway: false, tidy: false };
    for (let seed = 1; seed <= 60; seed++) {
      for (const s of [SETTINGS0, { ...SETTINGS0, temperature: 5 }, { ...SETTINGS0, temperature: HOT, cut: "k", k: 2 }]) {
        const j = judge(writeSentence(seed, s).picks);
        for (const k of Object.keys(got)) got[k] ||= j[k];
      }
    }
    expect(got).toEqual({ fresh: true, runaway: true, tidy: true });
  });
  it("the temperature dial stops where Toy 1.5's does, and the tour's temperatures are on it", () => {
    expect(TEMPS).toEqual(SOFTMAX_RANGES.temp.values);
    for (const t of [0.5, 1, HOT, 3, 4, 5]) expect(TEMPS).toContain(t);
    expect(RANGES.k.min).toBe(1);
    expect(RANGES.p.min).toBeLessThanOrEqual(0.5);
  });
});

describe("the tour and the page", () => {
  it("every step starts a fresh sentence from a known place; no preset is a challenge sentence", () => {
    for (const st of STEPS) expect(st.set?.by, st.id).toMatch(/^(top|dice)$/);
    expect(STEPS[0].set.by).toBe("top");
  });
  it("step 1's ask is the goal's first move, and the button says exactly that", () => {
    const page = readFileSync(new URL("../src/pages/temperature.astro", import.meta.url), "utf8");
    expect(GOAL).toContain("Next word");
    expect(GOAL).toContain("Press Start");
    expect(STEPS[0].task).toContain("Next word");
    expect(page).toContain(">Next word</button>");
    expect(page).toContain("goal={GOAL}");
  });
  it("the tour's words match the table: the loop, a 0.3 share, the cut step's settings", () => {
    expect(STEPS.find((s) => s.id === "loop").say.toLowerCase()).toContain("chased the yarn and chased the yarn and");
    const c = STEPS.find((s) => s.id === "cut");
    expect(c.task).toMatch(/temperature 3/);
    expect(c.task).toMatch(/k = 2/);
    expect(c.note).toMatch(/0\.44/); expect(c.note).toMatch(/0\.29/);
    expect(sh("the")[idx("yarn")].toFixed(2)).toBe("0.44");
    expect(sh("the")[idx("mouse")].toFixed(2)).toBe("0.29");
    expect(cut(sh("the"), { p: 0.5 }).filter((v) => v > 0)).toHaveLength(2);
    expect(STEPS.find((s) => s.id === "temp").task).toMatch(/Start over/);
    expect(STEPS[0].say).toMatch(/only looks at my last word/);
    expect(TEMPS).toContain(3);
  });
  it("the AI-helper guide describes this page: goal, tour, table and rates", () => {
    const g = temperatureGuide("// code");
    expect(g.goal).toContain(GOAL);
    expect(g.steps).toBe(STEPS);
    expect(g.world).toContain("chased the yarn and");
    expect(g.world).toContain("| and |");
    expect(g.toy.slug).toBe("temperature");
  });
  it("the tour has 5 to 8 steps, each with words to say and something to try", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) { expect(s.say.length).toBeGreaterThan(40); expect(s.task.length).toBeGreaterThan(20); }
  });
});
