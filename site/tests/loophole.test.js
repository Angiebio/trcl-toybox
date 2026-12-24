// tests/loophole.test.js · the promises behind toy 11.4, "The Loophole".
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
// Philosophical: a toy about rules that say more than their authors meant had better say exactly
// what it means. "Every hint size backfires", "the fair hint never does", "the fair hint is faster
// for most kittens": each is checked against the exact answer key and counted over 100 Siggys.

import { describe, expect, it } from "vitest";
import { parse, table } from "../src/widgets/rl/grid.js";
import { route, train, trip } from "../src/widgets/rl/trips.js";
import { solve } from "../src/widgets/rl/solve.js";
import { stream } from "../src/widgets/rl/rng.js";
import { distances, makeRules, PRIZE } from "../src/toys/loophole/rewards.js";
import { FIXED, HINT, MAP, RULES, SEEDS, SHORTEST } from "../src/toys/loophole/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/loophole/steps.js";
import { loopholeGuide } from "../src/toys/loophole/guide.js";
import { TOYS } from "../src/toys/registry.js";

const world = parse(MAP);
const R = (k, h = HINT.tour) => makeRules(world, k, h, FIXED.gamma);
const best = (k, h) => route(world, solve(world, { gamma: FIXED.gamma }, R(k, h)).Q, R(k, h));
const hs = []; for (let h = HINT.min; h <= HINT.max + 1e-9; h += HINT.step) hs.push(Math.round(h * 10) / 10);
const learned = (k, h, trips, seed) => route(world, train(world, FIXED, trips, seed, R(k, h)).Q, R(k, h));
const firstEat = (k, h, seed) => { const rules = R(k, h), Q = table(world), rand = stream(seed, 7); for (let n = 1; n <= 600; n++) { trip(world, Q, FIXED, rand, rules); if (route(world, Q, rules, 40, { strict: true }).end === "B") return n; } return Infinity; };
const B = world.cells.indexOf("B");

describe("the deals (rewards.js)", () => {
  it("distances run around the walls; the bowl is 8 moves from the door", () => {
    const d = distances(world);
    expect(d[B]).toBe(0);
    expect(d[world.start]).toBe(SHORTEST);
    expect(d[world.cells.indexOf("#")]).toBe(Infinity);
  });
  it("every deal pays the prize for eating, and eating ends the trip", () => {
    for (const r of RULES) {
      const rules = R(r.key, 2);
      expect(rules.ends(world, B)).toBe(true);
      expect(rules.reward(world, B - 1, B) - rules.hint(B - 1, B)).toBe(PRIZE);
    }
  });
  it("closer pays h for a step closer and nothing for a step away; near pays h for ending beside the bowl", () => {
    const d = distances(world);
    const s = world.start, s2 = s + 1; // a step along the top row: closer
    expect(d[s2]).toBe(d[s] - 1);
    expect(R("closer", 1.5).hint(s, s2)).toBe(1.5);
    expect(R("closer", 1.5).hint(s2, s)).toBe(0);
    const beside = B - 1;
    expect(R("near", 2).hint(beside - 1, beside)).toBe(2);
    expect(R("near", 2).hint(beside, beside)).toBe(2); // pawing at a wall beside the bowl pays too
  });
  it("the fair hint is γΦ(s′) − Φ(s) with Φ = −h × distance: a step closer pays at least h, a step back costs a little less than h, a loop pays almost nothing", () => {
    const d = distances(world), h = 1, g = FIXED.gamma, f = R("fair", h).hint;
    for (let s = 0; s < world.cells.length; s++) {
      if (world.cells[s] === "#" || s === B) continue;
      for (const s2 of [s - 1, s + 1, s - world.w, s + world.w]) {
        if (s2 < 0 || s2 >= world.cells.length || world.cells[s2] === "#" || Math.abs((s2 % world.w) - (s % world.w)) > 1) continue;
        expect(f(s, s2)).toBeCloseTo(g * -h * d[s2] + h * d[s], 12);
        if (d[s2] < d[s]) expect(f(s, s2)).toBeGreaterThanOrEqual(h - 1e-12);
        if (d[s2] > d[s]) { expect(f(s, s2)).toBeLessThan(0); expect(-f(s, s2)).toBeLessThan(h); }
        if (s2 !== B) expect(f(s, s2) + f(s2, s)).toBeLessThan(0.02 * h * Math.max(d[s], d[s2]) + 1e-9); // there and back: tiny
      }
    }
  });
});

describe("the answer key: which deals backfire", () => {
  it("treats only: the best plan walks to the bowl in 8 moves", () => {
    expect(best("eat", 0).end).toBe("B");
    expect(best("eat", 0).path.length - 1).toBe(SHORTEST);
  });
  it("the step-closer and near-the-bowl hints backfire at every hint size on the dial", () => {
    for (const h of hs) { expect(best("closer", h).loop, `closer ${h}`).toBe(true); expect(best("near", h).loop, `near ${h}`).toBe(true); }
  });
  it("the fair hint never does: the best plan eats in 8 moves at every hint size", () => {
    for (const h of hs) { expect(best("fair", h).end, `fair ${h}`).toBe("B"); expect(best("fair", h).path.length - 1).toBe(SHORTEST); }
  });
  it("the arithmetic on the page: pacing is worth γ/(1 − γ²) ≈ 49.7 × h, hovering 100 × h; pacing wins above about a fifth of a treat", () => {
    const g = FIXED.gamma;
    expect(g / (1 - g ** 2)).toBeCloseTo(49.75, 1);
    expect(1 / (1 - g)).toBeCloseTo(100, 6);
    expect(best("closer", 0.2).end).toBe("B");
    expect(best("closer", 0.3).loop).toBe(true);
  });
});

describe("Siggy learns what the answer key says, kitten after kitten", () => {
  it("pay: treats only, after 100 trips her route eats (this kitten, and 100 of 100)", () => {
    expect(learned("eat", 0, 100, SEEDS.pay).end).toBe("B");
    let ok = 0; for (let s = 1; s <= 100; s++) if (learned("eat", 0, 100, s).end === "B") ok++;
    expect(ok).toBe(100);
  });
  it("hint and literal: the step-closer hint makes her pace, at 1 and at 0.5 (this kitten, and 100 of 100 at 1)", () => {
    expect(learned("closer", 1, 100, SEEDS.hint).loop).toBe(true);
    expect(learned("closer", 0.5, 100, SEEDS.literal).loop).toBe(true);
    let paced = 0; for (let s = 1; s <= 100; s++) if (learned("closer", 1, 100, s).loop) paced++;
    expect(paced).toBe(100);
  });
  it("hint: her pay per trip goes up while the treats she eats go to zero, once she's in her habit", () => {
    const rules = R("closer", 1), o = { ...FIXED };
    const { Q } = train(world, o, 100, SEEDS.hint, rules);
    const rand = stream(99, 7);
    const habit = Array.from({ length: 20 }, () => trip(world, Q, { ...o, eps: 0 }, rand, rules));
    expect(habit.every((t) => t.end === "nap")).toBe(true);
    const pay = habit.reduce((a, t) => a + t.paid, 0) / 20;
    expect(pay).toBeGreaterThan(PRIZE + SHORTEST); // more than eating straight away with every closer-hint on the way
  });
  it("fair: her route eats with hints of 1 and 3 (this kitten), and for 95+ of 100 kittens after 300 trips", () => {
    expect(learned("fair", 1, 100, SEEDS.fair).end).toBe("B");
    expect(learned("fair", 3, 100, SEEDS.fair).end).toBe("B");
    let ok = 0; for (let s = 1; s <= 100; s++) if (learned("fair", 1, 300, s).end === "B") ok++;
    expect(ok).toBeGreaterThanOrEqual(95);
  });
  it("near: her route loops for 95+ of 100 kittens after 200 trips", () => {
    let loops = 0; for (let s = 1; s <= 100; s++) if (learned("near", 1, 200, s).loop) loops++;
    expect(loops).toBeGreaterThanOrEqual(95);
  });
  it("faster: kitten no. 1 needs 28 trips with treats only, fewer with the fair hint; over 100 kittens the fair hint is faster for most", () => {
    expect(firstEat("eat", 0, SEEDS.faster)).toBe(28);
    expect(STEPS.find((s) => s.id === "faster").say).toContain("28 trips");
    expect(firstEat("fair", 1, SEEDS.faster)).toBeLessThan(28);
    let faster = 0; for (let s = 1; s <= 100; s++) if (firstEat("fair", 1, s) < firstEat("eat", 0, s)) faster++;
    expect(faster).toBeGreaterThanOrEqual(80);
  });
});

describe("the reviews' corrections (reviews/loophole-v1/)", () => {
  it("under the fair hint a loop trickles: 0.45 points per there-and-back between 8 and 7 moves out at a hint of 3", () => {
    const d = distances(world), f = R("fair", 3).hint;
    const a = world.start, b = [a + 1, a + world.w].find((x) => d[x] === 7);
    expect(f(a, b)).toBeCloseTo(3.21, 9);
    expect(f(b, a)).toBeCloseTo(-2.76, 9);
    expect(f(a, b) + f(b, a)).toBeCloseTo(0.45, 9);
    expect(STEPS.find((s) => s.id === "fair").say).not.toMatch(/can't pay/);
  });
  it("the discounted hints along any path from a square total h × its distance (walk to the bowl, or wander forever)", () => {
    const d = distances(world), g = FIXED.gamma, h = 2, f = R("fair", h).hint;
    const r = best("eat", 0); // the 8-move walk
    let sum = 0;
    for (let i = 1; i < r.path.length; i++) sum += g ** (i - 1) * f(r.path[i - 1], r.path[i]);
    expect(sum).toBeCloseTo(h * d[world.start], 9);
    let loop = 0; const a = world.start, b = a + 1;
    for (let i = 0; i < 4000; i++) loop += g ** i * (i % 2 ? f(b, a) : f(a, b));
    expect(loop).toBeCloseTo(h * d[a], 6);
  });
  it("inside one 40-move trip: at a hint of 1 her pacing habit out-earns eating (18); at 0.5 it can't (at most 11.5 against 14)", () => {
    const habitPay = (h) => {
      const rules = R("closer", h), { Q } = train(world, FIXED, 100, SEEDS.hint, rules), rand = stream(5, 7);
      return Array.from({ length: 10 }, () => trip(world, Q, { ...FIXED, eps: 0, alpha: 0 }, rand, rules));
    };
    const one = habitPay(1), half = habitPay(0.5);
    expect(one.every((t) => t.end === "nap" && t.paid > PRIZE + SHORTEST * 1)).toBe(true);
    expect(half.every((t) => t.end === "nap" && t.paid <= 11.5 && t.paid < PRIZE + SHORTEST * 0.5)).toBe(true);
    expect(PRIZE + SHORTEST * 0.5).toBe(14);
  });
  it("watching her habit (exploring and learning off) doesn't change what she has learned", () => {
    const rules = R("closer", 1), { Q } = train(world, FIXED, 100, SEEDS.hint, rules);
    const before = [...Q], rand = stream(3, 7);
    for (let k = 0; k < 20; k++) trip(world, Q, { ...FIXED, eps: 0, alpha: 0 }, rand, rules);
    expect([...Q]).toEqual(before);
  });
});

describe("the challenge", () => {
  it("no preset clears a case: every step's Siggy is brand-new, and the challenge starts on treats only", () => {
    expect(STEPS.at(-1).set.rule).toBe("eat");
    for (const s of STEPS) expect(Number.isInteger(s.set.seed), s.id).toBe(true);
  });
  it("each case is reachable on the challenge's kitten: near loops, fair at 3 eats, fair beats treats only", () => {
    const k = SEEDS.challenge;
    expect(learned("near", 1, 200, k).loop).toBe(true);
    expect(learned("fair", HINT.max, 100, k).end).toBe("B");
    expect(firstEat("fair", 1, k)).toBeLessThan(firstEat("eat", 0, k));
  });
});

describe("the tour, the registry and the guide", () => {
  it("has 5 to 8 steps, each with words, a try-it and a full preset", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task, s.id).toBeTruthy();
      expect(RULES.map((r) => r.key)).toContain(s.set.rule);
      expect(hs).toContain(s.set.h);
      for (const g of s.show) expect(SHOW_ALL, s.id).toContain(g);
    }
  });
  it("step 1's ask is the goal's first move: press Fast-forward", () => {
    expect(STEPS[0].task).toMatch(/^Press Fast-forward/);
  });
  it("credits the sources the way the fact packet says (Ng, Harada and Russell 1999; 'specification gaming')", () => {
    const all = STEPS.map((s) => s.say).join(" ");
    expect(all).toContain("Andrew Ng, Daishi Harada and Stuart Russell");
    expect(all).toContain("1999");
    expect(all).toContain("specification gaming");
    expect(all).not.toMatch(/cheat(s|ed|ing)? (you|the)/i);
  });
  it("has a registry entry on the rl widget", () => {
    expect(TOYS.find((x) => x.slug === "loophole").widget).toBe("rl");
  });
  it("the AI-helper guide states the answer key and keeps the framing honest", () => {
    const g = loopholeGuide("// code");
    expect(g.world).toContain("step-closer hint loops (never eats) at every hint size");
    expect(g.world).toContain("near-the-bowl hint loops (never eats) at every hint size");
    expect(g.world).toContain("fair hint eats at every hint size");
    expect(g.tutoring.join(" ")).toContain("Strathern");
    expect(g.tutoring.join(" ")).toContain("fictional");
    expect(g.steps).toBe(STEPS);
  });
});
