// tests/recommend.test.js · matrix factorization and every promise the "Recommend Me a Toy" page
// makes.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2: the rebalanced envelope (high and low ratings), the yardstick's worked square, a guess
//   below 1 paw where Siggy says so, Nova's words.
// Practical: the math (a guess is a dot product; a nudge is the gradient step on the squared miss
// plus the leash; turning keeps every dot product); the stepper makes exactly round()'s nudges; the
// made-up grid and its split (4 training ratings per cat and per toy, one sealed, one never tried);
// the yardstick; the claims about 200 starts; Nova's numbers never move without ratings; each
// number Siggy says; the challenge's judges; no preset earns a tick; the guide stays on the page.
// Philosophical: "not one guess changes" and "it knows nothing about Nova" are strong sentences.
// The first is checked at every setting of the dial; the second is checked as an exact equality.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { K, STEP, LEASH, guess, start, nudge, round, typicalMiss, turn } from "../src/toys/recommend/mf.js";
import {
  CATS, ALL_CATS, NOVA, TOYS, GRID, TRUE_CATS, TRUE_TOYS, SEALED, NEVER, KNOWN, kindOf, trainingSet, TOY_AVERAGE,
  yardstickMiss, newRun, trainModel, guesses, envelopeMiss, DEFAULT_ROUNDS, ROUND_CHOICES, newProgress, solvedCount,
  judgeEnvelope, judgeTurn, judgeNova, TURN_MIN, NOVA_MIN, NOVA_LOVE,
} from "../src/toys/recommend/world.js";
import { atDefaults, fewRounds, turnCheck, coldCheck, STARTS } from "../src/toys/recommend/claims.js";
import { STEPS, SHOW_ALL } from "../src/toys/recommend/steps.js";
import { recommendGuide } from "../src/toys/recommend/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { seeded } from "../src/widgets/fit/rng.js";

const page = readFileSync(new URL("../src/pages/recommend.astro", import.meta.url), "utf8");
const code = readFileSync(new URL("../src/toys/recommend/mf.js", import.meta.url), "utf8");
const byId = (id) => STEPS.find((s) => s.id === id);

describe("matrix factorization (mf.js)", () => {
  it("a guess is the dot product: first × first + second × second", () => {
    expect(guess([1.5, -2], [2, 0.5])).toBeCloseTo(3 - 1, 12);
    expect(K).toBe(2);
  });
  it("a nudge is one gradient step on (miss)² / 2 plus the leash, both vectors from their old values", () => {
    const rand = seeded(4);
    for (let k = 0; k < 50; k++) {
      const m = { cats: [[rand(), rand()]], toys: [[rand(), rand()]] };
      const p = [...m.cats[0]], q = [...m.toys[0]], r = 1 + Math.floor(rand() * 5);
      const e = r - guess(p, q);
      nudge(m, { c: 0, t: 0, r });
      for (let i = 0; i < K; i++) {
        expect(m.cats[0][i]).toBeCloseTo(p[i] + STEP * (e * q[i] - LEASH * p[i]), 12);
        expect(m.toys[0][i]).toBeCloseTo(q[i] + STEP * (e * p[i] - LEASH * q[i]), 12);
      }
      // and it is the gradient: −d/dp of ½e² + ½λ|p|² is e·q − λp (checked by a finite difference)
      const f = (pp) => 0.5 * (r - guess(pp, q)) ** 2 + 0.5 * LEASH * (pp[0] ** 2 + pp[1] ** 2);
      const h = 1e-6, g0 = -(f([p[0] + h, p[1]]) - f([p[0] - h, p[1]])) / (2 * h);
      expect(g0).toBeCloseTo(e * q[0] - LEASH * p[0], 6);
    }
  });
  it("turning every cat and toy by the same angle changes no guess, at every setting of the dial", () => {
    const m = trainModel(1);
    const g = guesses(m);
    for (let deg = -180; deg <= 180; deg += 5) {
      const g2 = guesses(turn(m, deg));
      g.forEach((row, c) => row.forEach((v, t) => expect(Math.abs(v - g2[c][t])).toBeLessThan(1e-12)));
    }
    // while the numbers themselves do change
    expect(Math.abs(turn(m, 90).cats[0][0] - m.cats[0][0])).toBeGreaterThan(0.1);
  });
  it("starting numbers are between 0.1 and 1", () => {
    const m = start(7, 6, seeded(9));
    for (const v of [...m.cats, ...m.toys]) for (const x of v) { expect(x).toBeGreaterThanOrEqual(0.1); expect(x).toBeLessThanOrEqual(1); }
  });
  it("the page's stepper makes exactly the nudges round() makes", () => {
    for (const [seed, nova, rounds] of [[1, {}, 50], [3, { 0: 5, 3: 2 }, 20]]) {
      const run = newRun(seed, nova, rounds);
      while (!run.done) run.next();
      expect(run.m).toEqual(trainModel(seed, nova, rounds));
      expect(run.curve).toHaveLength(rounds + 1);
    }
  });
});

describe("the made-up grid (world.js)", () => {
  it("is 6 cats by 6 toys, whole paws 1 to 5, made from our two hidden tastes", () => {
    expect(GRID).toHaveLength(6);
    for (const row of GRID) { expect(row).toHaveLength(6); for (const r of row) { expect(Number.isInteger(r)).toBe(true); expect(r).toBeGreaterThanOrEqual(1); expect(r).toBeLessThanOrEqual(5); } }
    // every rating is within the noise (±0.4) plus rounding (0.5) of our tastes' dot product, or clipped
    GRID.forEach((row, c) => row.forEach((r, t) => {
      const v = guess(TRUE_CATS[c], TRUE_TOYS[t]);
      expect(Math.abs(Math.max(1, Math.min(5, v)) - r)).toBeLessThanOrEqual(0.9 + 1e-9);
    }));
  });
  it("splits each cat's row 4 to train, 1 sealed, 1 never tried, and gives every toy 4 training ratings", () => {
    expect(KNOWN).toHaveLength(24);
    for (let c = 0; c < CATS.length; c++) {
      expect(KNOWN.filter((x) => x.c === c)).toHaveLength(4);
      expect(SEALED.filter((x) => x.c === c)).toHaveLength(1);
      expect(NEVER.filter((x) => x.c === c)).toHaveLength(1);
    }
    for (let t = 0; t < TOYS.length; t++) expect(KNOWN.filter((x) => x.t === t)).toHaveLength(4);
    for (const x of SEALED) expect(kindOf(x.c, x.t)).toBe("sealed");
    for (const x of NEVER) expect(kindOf(x.c, x.t)).toBe("never");
    expect(kindOf(NOVA, 0)).toBe("nova");
    expect(kindOf(NOVA, 0, { 0: 4 })).toBe("novaRated");
    expect(trainingSet({ 2: 5 })).toHaveLength(25);
  });
  it("the yardstick (each toy's average training rating) misses the envelope by 1.66 paws; for Siggy's bag it guesses 3.5", () => {
    for (let t = 0; t < TOYS.length; t++) expect(TOY_AVERAGE[t]).toBeCloseTo(KNOWN.filter((x) => x.t === t).reduce((a, x) => a + x.r, 0) / 4, 12);
    expect(yardstickMiss().toFixed(2)).toBe("1.66");
    expect(byId("envelope").say).toContain("1.66 paws");
    expect(SEALED.some((x) => x.c === 0 && x.t === TOYS.indexOf("bag"))).toBe(true);
    expect(TOY_AVERAGE[TOYS.indexOf("bag")]).toBe(3.5);
    expect(byId("envelope").say).toContain("For my bag it guesses 3.5");
  });
  it("the envelope holds high and low ratings alike (its average within half a paw of training's)", () => {
    const avg = (xs) => xs.reduce((a, x) => a + x.r, 0) / xs.length;
    expect(Math.abs(avg(SEALED) - avg(KNOWN))).toBeLessThan(0.5);
    expect(Math.min(...SEALED.map((x) => x.r))).toBeLessThanOrEqual(2);
    expect(Math.max(...SEALED.map((x) => x.r))).toBeGreaterThanOrEqual(4);
  });
  it("Siggy's example of a guess below 1 paw holds: Biscuit's laser, trained from start 1", () => {
    const m = trainModel(1);
    expect(guess(m.cats[CATS.indexOf("Biscuit")], m.toys[TOYS.indexOf("laser")])).toBeLessThan(1);
    expect(byId("dot").say).toContain("Biscuit's laser");
    expect(page).toContain("{f2(yard)} paws");
  });
  it("training never uses the envelope or the never-tried squares", () => {
    const keys = new Set(trainingSet().map((x) => `${x.c},${x.t}`));
    for (const x of [...SEALED, ...NEVER]) expect(keys.has(`${x.c},${x.t}`)).toBe(false);
  });
});

describe("the page's claims about many starts (claims.js)", () => {
  const d = atDefaults(), few = fewRounds(), tc = turnCheck(), cold = coldCheck();
  it("most starts beat the yardstick with 300 rounds, few with 10", () => {
    expect(STARTS).toBe(200);
    expect(DEFAULT_ROUNDS).toBe(300);
    expect(d.beat).toBeGreaterThanOrEqual(160);
    expect(few.beat).toBeLessThan(d.beat / 2);
    expect(ROUND_CHOICES).toContain(10);
  });
  it("turning never changes a guess (the biggest change is the computer's rounding)", () => {
    expect(tc.biggest).toBeLessThan(1e-12);
    expect(tc.tried).toBe(20 * 73);
  });
  it("Nova's numbers never move without ratings, so her guesses are her random start's, from below 0 to about 3", () => {
    for (let seed = 1; seed <= 20; seed++) {
      const rand = seeded(seed);
      const m0 = start(ALL_CATS.length, TOYS.length, rand);
      expect(trainModel(seed).cats[NOVA]).toEqual(m0.cats[NOVA]);
    }
    expect(cold.lowest).toBeLessThan(0);
    expect(cold.highest).toBeGreaterThan(2.5);
    expect(cold.highest).toBeLessThan(3.5);
    expect(byId("nova").say).toContain("from below 0 paws to about 3");
    expect(byId("nova").say).toContain("The toys' numbers did learn");
  });
});

describe("the tour (steps.js)", () => {
  it("has 6 to 8 steps showing only parts the page has; presets set a start and nothing of the learner's", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(6);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      for (const g of s.show) expect(SHOW_ALL).toContain(g);
      if (s.focus) expect(s.show).toContain(s.focus);
      if (s.set.keep) expect(s.set).toEqual({ keep: true });
      else expect(Object.keys(s.set).sort()).toEqual(["seed", "trained"]);
    }
    for (const g of SHOW_ALL) expect(page).toMatch(new RegExp(`data-group="${g}"`));
  });
  it("no preset earns a tick: a preset-trained model can't beat for you, an untouched dial can't turn, an empty Nova can't warm", () => {
    const p = newProgress();
    for (const s of STEPS.filter((x) => !x.set.keep)) {
      const m = trainModel(s.set.seed);
      expect(judgeEnvelope(p, { miss: envelopeMiss(m), own: false })).toEqual([]);
      expect(judgeTurn(p, { degrees: 0, trained: true, biggestChange: 0 })).toEqual([]);
      expect(judgeNova(p, { nova: {}, m, trained: true })).toEqual([]);
    }
    expect(solvedCount(p)).toBe(0);
  });
  it("each find is reachable the way the page says", () => {
    const p = newProgress();
    const m = trainModel(1);
    expect(envelopeMiss(m)).toBeLessThan(yardstickMiss());
    expect(judgeEnvelope(p, { miss: envelopeMiss(m), own: true })).toEqual(["beat"]);
    expect(judgeTurn(p, { degrees: TURN_MIN - 5, trained: true, biggestChange: 0 })).toEqual([]);
    expect(judgeTurn(p, { degrees: -TURN_MIN, trained: true, biggestChange: 0 })).toEqual(["turned"]);
    // Nova loves the box and the bag: the tunnel (she hasn't rated it) comes out above 4
    const nova = { 3: 5, 4: 5 };
    expect(Object.keys(nova).length).toBeGreaterThanOrEqual(NOVA_MIN);
    const mn = trainModel(1, nova);
    expect(judgeNova(p, { nova: { 3: 5 }, m: mn, trained: true })).toEqual([]); // one rating isn't enough
    const loves = [0, 1, 2, 5].filter((t) => guess(mn.cats[NOVA], mn.toys[t]) >= NOVA_LOVE);
    // and any two toys at 5 paws do it, from start 1 (all 15 pairs)
    for (let a = 0; a < 6; a++) for (let b2 = a + 1; b2 < 6; b2++) {
      const mm = trainModel(1, { [a]: 5, [b2]: 5 });
      expect([0, 1, 2, 3, 4, 5].filter((t) => t !== a && t !== b2).some((t) => guess(mm.cats[NOVA], mm.toys[t]) >= NOVA_LOVE)).toBe(true);
    }
    expect(loves.length).toBeGreaterThan(0);
    expect(judgeNova(p, { nova, m: mn, trained: true })).toEqual(["warmed"]);
    expect(solvedCount(p)).toBe(3);
  });
  it("step words match the data: Siggy's laser lovers and box lovers sit apart on the tastes map", () => {
    const m = trainModel(1);
    const ang = (v) => Math.atan2(v[1], v[0]);
    const [siggy, mochi, , , luna, tofu] = m.cats;
    // the laser lovers (Siggy, Luna) point within 30° of each other, the box lovers (Mochi, Tofu) too,
    // and the two pairs are at least 40° apart
    const deg = (a, b) => Math.abs(ang(a) - ang(b)) * 180 / Math.PI;
    expect(deg(siggy, luna)).toBeLessThan(30);
    expect(deg(mochi, tofu)).toBeLessThan(30);
    expect(deg(siggy, mochi)).toBeGreaterThan(40);
    expect(GRID[CATS.indexOf("Luna")][TOYS.indexOf("laser")]).toBe(5);
    expect(byId("challenge").say).toContain(`at least ${TURN_MIN} degrees`);
    expect(byId("challenge").say).toContain(`${NOVA_LOVE} paws or more`);
  });
});

describe("the page and the AI-helper guide", () => {
  it("the guide has the goal, the code, the numbers, and names only controls the page has", () => {
    const md = agentsMd(recommendGuide(code));
    expect(md).toContain("Recommend Me a Toy");
    expect(md).toContain("export function nudge");
    expect(md).toContain(`${atDefaults().beat}/${STARTS}`);
    for (const control of ["Train", "Step", "Open the envelope", "New start", "Rounds", "Turn the tastes", "Clear Nova's ratings"]) {
      expect(md).toContain(control);
      expect(page).toContain(control);
    }
    // the never-tried squares stay unknown, even to the helper
    for (const x of NEVER) expect(md).toContain(`${TOYS[x.t]} never tried`);
  });
  it("the page's goal is in plain words and matches the guide", () => {
    const goal = page.match(/goal="([^"]+)"/)[1];
    expect(recommendGuide(code).goal.toLowerCase()).toContain(goal.slice(0, 60).toLowerCase());
    for (const jargon of ["matrix", "factor", "latent", "vector", "dot product"]) expect(goal).not.toContain(jargon);
  });
  it("the code the page shows is short and readable: lines under 72 characters", () => {
    for (const line of code.split(/\r?\n/)) expect(line.length, line).toBeLessThanOrEqual(72);
  });
});
