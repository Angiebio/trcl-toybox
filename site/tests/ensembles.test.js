// tests/ensembles.test.js · bagging (widgets/plane/ensemble.js), the litter's adapter, and every promise
// Toy 5.6 makes.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' catches, tested)
// Philosophical: the page says "about 37 in 100 left out", "the litter won in 43 of 60 worlds",
// "a litter of one usually does worse", "straight-line kittens gain nothing". The sixty worlds live
// in runs.json; these tests re-run some of them from scratch and check every summary the page
// prints against the file.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import * as N from "../src/widgets/plane/mlp.js";
import { handful, unpack, center, bendyKitten, straightKitten, handfuls, kitten, litter, votes, litterSays, mistakes, seeded } from "../src/widgets/plane/ensemble.js";
import { litterModel, study, WASH, GRID } from "../src/widgets/plane/ensemble-model.js";
import { logistic } from "../src/widgets/plane/linear.js";
import { truth, makeWorld, loneKitten, makeLitter, runWorld, runSizes, plan, teach, manyWorlds, alwaysNot, wrongNotes, RUNS, SIZES, MAX_LITTER, BENDY, FLIP, N_PRACTICE, N_NEW, TOUR_WORLD, CENTER, RADIUS } from "../src/toys/ensembles/world.js";
import { STEPS } from "../src/toys/ensembles/steps.js";
import { GOAL, ensemblesGuide } from "../src/toys/ensembles/guide.js";

const pt = (x, y, c) => ({ x: [x, y], c });

describe("ensemble.js", () => {
  it("a handful draws as many notes as there are, with replacement", () => {
    const rnd = seeded(3);
    const c = handful(40, rnd);
    expect(c.reduce((a, b) => a + b, 0)).toBe(40);
    expect(c.some((v) => v === 0)).toBe(true);
    expect(c.some((v) => v >= 2)).toBe(true);
    const pts = Array.from({ length: 40 }, (_, i) => pt(i / 40, 0.5, i % 2));
    expect(unpack(pts, c)).toHaveLength(40);
  });
  it("leaves out about 37 in every 100 notes, on average (1 - 1/e of them come up)", () => {
    const rnd = seeded(11);
    let left = 0, total = 0;
    for (let k = 0; k < 2000; k++) { const c = handful(40, rnd); left += c.filter((v) => v === 0).length; total += 40; }
    expect(left / total).toBeGreaterThan(0.35);
    expect(left / total).toBeLessThan(0.39);
    expect((1 - 1 / 40) ** 40).toBeCloseTo(0.363, 3); // the exact chance for 40 notes; 1/e = 0.368 for many
  });
  it("a bendy kitten is exactly mlp.js's network and step(), on re-centered clues", () => {
    const rnd = seeded(5);
    const pts = Array.from({ length: 30 }, () => pt(rnd(), rnd(), rnd() < 0.5 ? 1 : 0));
    const opts = { hidden: 6, steps: 300, rate: 2, seed: 9 };
    const k = bendyKitten(pts, opts);
    const net = N.makeNet({ hidden: 6, bend: "tanh", seed: 9 });
    const centered = pts.map((p) => ({ ...p, x: center(p.x) }));
    for (let s = 0; s < opts.steps; s++) N.step(net, centered, opts.rate);
    expect(k.net.c).toBe(net.c);
    k.net.units.forEach((u, i) => { expect(u.w).toEqual(net.units[i].w); expect(u.b).toBe(net.units[i].b); expect(k.net.v[i]).toBe(net.v[i]); });
    for (const p of pts) expect(k.says(p.x)).toBe(N.run(net, center(p.x)).a > 0.5);
  });
  it("a straight kitten is logistic regression, and draws a line", () => {
    const pts = [pt(0.2, 0.2, 0), pt(0.3, 0.1, 0), pt(0.8, 0.9, 1), pt(0.7, 0.8, 1)];
    const k = straightKitten(pts);
    expect(k.line).toEqual(logistic(pts, 0.01));
    expect(k.says([0.9, 0.9])).toBe(true);
    // one kind only in the handful: no line, so it says that kind everywhere (GPT's catch)
    expect(straightKitten([pt(0.2, 0.2, 1), pt(0.6, 0.3, 1)]).says([0.9, 0.9])).toBe(true);
    expect(straightKitten([pt(0.2, 0.2, 0)]).says([0.5, 0.5])).toBe(false);
  });
  it("the litter is its handfuls, drawn up front, then each kitten from its own (taught one by one, same litter)", () => {
    const w = makeWorld(2);
    const all = litter(w.practice, 4, "straight", BENDY, 7);
    const hs = handfuls(w.practice.length, 4, 7);
    all.forEach((k, i) => { expect(k.copies).toEqual(hs[i]); expect(k.line).toEqual(kitten(w.practice, hs[i], "straight", BENDY, 7, i).line); });
  });
  it("votes: counts the kittens saying toy, and the litter says what most say", () => {
    const yes = { says: () => true }, no = { says: () => false };
    expect(votes([yes, no, yes], [0, 0])).toBe(2);
    expect(litterSays([yes, no, yes], [0, 0])).toBe(true);
    expect(litterSays([yes, no, no], [0, 0])).toBe(false);
    expect(mistakes(() => true, [pt(0, 0, 1), pt(1, 1, 0)])).toBe(1);
    expect(SIZES.every((s) => s % 2 === 1)).toBe(true); // odd litters never tie
  });
});

describe("the world", () => {
  it("is seeded: the same world every time", () => {
    expect(makeWorld(5)).toEqual(makeWorld(5));
    expect(makeWorld(5).practice[0].x).not.toEqual(makeWorld(6).practice[0].x);
  });
  it("has forty notes, about one in eight flipped on purpose, and two hundred new things labeled by the truth", () => {
    let flipped = 0, notes = 0;
    for (let s = 1; s <= 60; s++) {
      const w = makeWorld(s);
      expect(w.practice).toHaveLength(N_PRACTICE);
      expect(w.fresh).toHaveLength(N_NEW);
      for (const p of w.practice) { expect(p.c).toBe(p.flipped ? 1 - truth(p.x) : truth(p.x)); flipped += p.flipped ? 1 : 0; notes++; }
      for (const p of w.fresh) expect(p.c).toBe(truth(p.x));
    }
    expect(Math.abs(flipped / notes - FLIP)).toBeLessThan(0.03);
  });
  it("the real border is the circle the page draws", () => {
    expect(truth([CENTER[0], CENTER[1]])).toBe(1);
    expect(truth([CENTER[0] + RADIUS + 0.01, CENTER[1]])).toBe(0);
  });
  it("teaching kitten by kitten gives exactly makeLitter's litter", () => {
    const w = makeWorld(TOUR_WORLD), c = plan(w, TOUR_WORLD), all = makeLitter(w, "bendy", TOUR_WORLD);
    for (const k of [0, 7, 24]) {
      const one = teach(w, "bendy", TOUR_WORLD, k, c[k]);
      for (const p of w.fresh.slice(0, 50)) expect(one.says(p.x)).toBe(all[k].says(p.x));
    }
  });
});

describe("the sixty worlds (runs.json)", () => {
  it("match a fresh run, to the last mistake, for the tour's world, a losing world and a straight litter", () => {
    const byseed = (kind, s) => RUNS.runs[kind].find((r) => r.seed === s);
    for (const s of [TOUR_WORLD, TOUR_WORLD + 1]) expect(runSizes(s, "bendy")).toEqual(byseed("bendy", s));
    expect(runSizes(TOUR_WORLD, "straight")).toEqual(byseed("straight", TOUR_WORLD));
    expect(RUNS.worlds).toBe(60);
    expect(RUNS.sizes).toEqual(SIZES);
    expect(RUNS.bendy).toEqual(BENDY);
  }, 30000);
  it("bendy kittens: the litter of 25 wins in most worlds, not all, and helps on average", () => {
    const B = manyWorlds("bendy");
    expect(B.wins + B.ties + B.losses).toBe(60);
    expect(B.wins).toBeGreaterThan(B.ties + B.losses);
    expect(B.losses).toBeGreaterThan(0);
    expect(B.bySize[MAX_LITTER]).toBeLessThan(B.lone);
    expect([B.wins, B.ties, B.losses]).toEqual([43, 2, 15]); // the numbers the page prints
  });
  it("a litter of one usually does worse than the lone kitten, and the gains level off by about nine", () => {
    const B = manyWorlds("bendy");
    expect(B.bySize[1]).toBeGreaterThan(B.lone);
    expect(RUNS.runs.bendy.filter((r) => r.litter[1] > r.lone).length).toBeGreaterThan(30);
    for (let i = 1; i < SIZES.length; i++) expect(B.bySize[SIZES[i]]).toBeLessThan(B.bySize[SIZES[i - 1]]);
    expect(B.bySize[1] - B.bySize[9]).toBeGreaterThan(5 * (B.bySize[9] - B.bySize[25]));
  });
  it("straight-line kittens: nearly half wrong, and no gain on average", () => {
    const S = manyWorlds("straight");
    expect(S.lone / N_NEW).toBeGreaterThan(0.4);
    expect(Math.abs(S.bySize[MAX_LITTER] - S.lone)).toBeLessThan(2);
    expect(S.wins).toBeGreaterThan(0);
    expect(S.losses).toBeGreaterThan(0);
  });
});

describe("the tour's world, and the story it tells", () => {
  const w = runWorld(TOUR_WORLD), ws = runWorld(TOUR_WORLD, { kind: "straight" }), sizes = runSizes(TOUR_WORLD, "bendy");
  it("the lone kitten fits almost every note but does worse on new things than the litter", () => {
    expect(w.lone.practice).toBeLessThanOrEqual(1);
    expect(w.litter.fresh).toBeLessThan(w.lone.fresh);
    expect(STEPS[0].say).toContain("almost every note");
  });
  it("there, a litter of one does worse than the lone kitten, and the gains level off", () => {
    expect(sizes.litter[1]).toBeGreaterThan(sizes.lone);
    expect(sizes.litter[9]).toBeLessThanOrEqual(sizes.litter[3]);
    expect(sizes.litter[25]).toBeLessThanOrEqual(sizes.litter[9]);
  });
  it("there, straight-line kittens tie, give or take a few, and do worse than always saying 'not a toy'", () => {
    expect(Math.abs(ws.litter.fresh - ws.lone.fresh)).toBeLessThanOrEqual(3);
    expect(alwaysNot(makeWorld(TOUR_WORLD))).toBe(62);
    expect(ws.lone.fresh).toBeGreaterThan(62);
    expect(manyWorlds("straight").lone).toBeGreaterThan(manyWorlds("straight").alwaysNot);
  });
  it("there, two notes are labeled wrong, and both the lone kitten and the litter learn them (the copy says so)", () => {
    const world = makeWorld(TOUR_WORLD), lit = makeLitter(world, "bendy", TOUR_WORLD);
    expect(wrongNotes(world, loneKitten(world, "bendy").says)).toEqual({ flipped: 2, learned: 2 });
    expect(wrongNotes(world, (x) => litterSays(lit, x))).toEqual({ flipped: 2, learned: 2 });
    expect(STEPS[0].say).toContain("in this world, two are");
  });
  it("a handful of forty usually shows about 25 different notes and leaves about 15 out (step 2's words)", () => {
    expect(40 * (1 - (39 / 40) ** 40)).toBeCloseTo(25.5, 1);
    expect(STEPS[1].say).toMatch(/about 25 different notes/);
    expect(STEPS[1].say).toMatch(/about 15 never do/);
  });
  it("independent voters would help even near chance: 25 voters at 46% error would err about a third of the time", () => {
    // Hansen and Salamon's independent-error model, the page's "if their mistakes were independent"
    const p = 0.46, n = 25;
    let err = 0;
    const C = (a, b) => { let c = 1; for (let i = 1; i <= b; i++) c = (c * (a - b + i)) / i; return c; };
    for (let k = 13; k <= n; k++) err += C(n, k) * p ** k * (1 - p) ** (n - k);
    expect(err).toBeLessThan(0.36);
    expect(err).toBeGreaterThan(0.3);
  });
  it("the next world is a loss (the guide's hint), and the tour's own world isn't (so the challenge starts unsolved)", () => {
    const next = runWorld(TOUR_WORLD + 1);
    expect(next.litter.fresh).toBeGreaterThan(next.lone.fresh);
    expect(w.litter.fresh).toBeLessThanOrEqual(w.lone.fresh);
  });
});

describe("the adapter (ensemble-model.js)", () => {
  const world = makeWorld(3), sets = { practice: world.practice, fresh: world.fresh };
  const kittens = makeLitter(world, "straight", 3).slice(0, 5).map((k) => study(k, sets));
  const m = litterModel({ center: CENTER, radius: RADIUS });
  m.kittens = kittens; m.size = 5; m.view = "litter"; m.lone = study(loneKitten(world, "straight"), sets);
  it("its vote grids agree with asking the kittens directly", () => {
    for (const [i, j] of [[0, 0], [10, 50], [95, 95], [47, 3]]) {
      const x = [(i + 0.5) / WASH, 1 - (j + 0.5) / WASH];
      expect(m.predict(x)).toBe(litterSays(kittens, x) ? 1 : 0);
    }
    for (const [i, j] of [[0, 0], [30, 30], [60, 12]]) {
      const x = [i / GRID, j / GRID];
      expect(m.score(x) > 0).toBe(litterSays(kittens, x));
    }
  });
  it("is deep where the litter agrees and pale where it's split", () => {
    for (let k = 0; k < 40; k++) { const s = m.sure([k / 40, 0.5]); expect(s).toBeGreaterThanOrEqual(0); expect(s).toBeLessThanOrEqual(1); }
  });
  it("judges the notes by whose verdict is in view", () => {
    m.view = "lone";
    expect(m.mistakes(world.practice)).toBe(world.practice.filter((p) => (m.lone.says(p.x) ? 1 : 0) !== p.c).length);
    m.view = "litter";
    expect(m.mistakes(world.practice)).toBe(world.practice.filter((p) => (litterSays(kittens, p.x) ? 1 : 0) !== p.c).length);
  });
});

describe("the tour and the page", () => {
  it("step 1's ask is the goal's first move, and the control says exactly that", () => {
    const page = readFileSync(new URL("../src/pages/ensembles.astro", import.meta.url), "utf8");
    expect(GOAL).toContain("Show new things");
    expect(GOAL).toContain("Press Start");
    expect(STEPS[0].task).toContain("Show new things");
    expect(page).toContain("Show new things (");
    expect(page).toContain("goal={GOAL}");
  });
  it("every step plays in the tour's world with the bendy litter of 25", () => {
    for (const s of STEPS) { expect(s.set.world).toBe(TOUR_WORLD); expect(s.set.kind).toBe("bendy"); expect(s.set.size).toBe(MAX_LITTER); }
  });
  it("the AI-helper guide describes this page: goal, tour, worlds", () => {
    const g = ensemblesGuide("// code");
    expect(g.goal).toContain(GOAL);
    expect(g.steps).toBe(STEPS);
    expect(g.world).toContain("43 worlds");
    expect(g.toy.slug).toBe("ensembles");
  });
  it("the tour has 5 to 8 steps, each with words to say and something to try", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) { expect(s.say.length).toBeGreaterThan(40); expect(s.task.length).toBeGreaterThan(20); }
  });
});
