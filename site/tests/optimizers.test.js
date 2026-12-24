// tests/optimizers.test.js · the promises behind Toy 4.6, "The Optimizer Race".
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/optimizers-gemini/): GD loses most races on exactly three of the other four hills
//   (it wins most on the bumpy hill, so "elsewhere" was wrong); an upset can be measured against a
//   tour race; the exact formulas' claims (momentum's twice, AdaGrad's longer step, Adam's start-up
//   correction from t = 1); the limits section's shrinking learning rate.
// Philosophical: the page says "no racer wins everywhere", "turning the hill changes nothing for GD,
// Mo and Ne", "GD gets caught in the dip". A race is an experiment; each sentence about it is a
// result, and each result gets a test.

import { describe, expect, it } from "vitest";
import { HILLS, RACERS, RULES, TROPHIES, hillOf, race, winnerOf, trophiesFor, endWords, counts } from "../src/toys/optimizers/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/optimizers/steps.js";
import { search, shrinkingRate, SHRINK } from "../src/toys/optimizers/search.js";
import { plain, momentum, adagrad, adam } from "../src/widgets/landscape/optimizers.js";
import { optimizersGuide } from "../src/toys/optimizers/guide.js";
import { agentsMd } from "../src/lib/agents.js";

const found = search();
const paw = (h, r) => found.paw[h].racers[r];
const results = Object.fromEntries(HILLS.map((h) => [h.key, race(h, h.start)]));
const res = (h, r) => results[h].find((x) => x.key === r);

describe("the race's rules", () => {
  it("finishing means on the cushion from that step to the end; the earliest finish wins; a tie names no one", () => {
    for (const rs of Object.values(results)) for (const r of rs) {
      if (r.settle === null) continue;
      const L = r.walk.losses, ring = hillOf(Object.keys(results).find((k) => results[k] === rs)).ring;
      for (let t = r.settle; t < L.length; t++) expect(L[t]).toBeLessThanOrEqual(ring);
      if (r.settle > 0) expect(L[r.settle - 1]).toBeGreaterThan(ring);
      expect(r.touch).toBeLessThanOrEqual(r.settle);
    }
    const fake = (k, settle) => ({ key: k, settle });
    expect(winnerOf([fake("plain", 5), fake("adam", 9)])).toBe("plain");
    expect(winnerOf([fake("plain", 5), fake("adam", 5)])).toBeNull();
    expect(winnerOf([fake("plain", null)])).toBeNull();
  });
  it("six racers, five hills, 300 steps; no racer flies off any hill from its paw print", () => {
    expect(RACERS).toHaveLength(6); expect(HILLS).toHaveLength(5); expect(RULES.maxSteps).toBe(300);
    for (const rs of Object.values(results)) for (const r of rs) expect(r.flew).toBe(false);
  });
});

describe("what the tour says happens, from each paw print", () => {
  it("round bowl: plain wins; momentum reaches the cushion, swings out, and settles later", () => {
    expect(found.paw.round.winner).toBe("plain");
    const mo = res("round", "momentum");
    expect(mo.touch).toBeLessThan(mo.settle);
    expect(mo.walk.turns).toBeGreaterThan(2);
  });
  it("long valley: Nesterov wins; plain reaches the floor in a few strides, then crawls; momentum's pushes pile up", () => {
    expect(found.paw.valley.winner).toBe("nesterov");
    const h = hillOf("valley"), plainWalk = res("valley", "plain").walk;
    // across the valley (the steep direction) plain is within 0.01 of the floor after 5 strides
    const steep = [Math.cos(0.6), Math.sin(0.6)];
    const across = (w) => Math.abs(w[0] * steep[0] + w[1] * steep[1]);
    expect(across(plainWalk.path[5])).toBeLessThan(0.01);
    expect(paw("valley", "plain").settle).toBeGreaterThan(60);
    // momentum's longest stride is several times plain's longest stride after it reached the floor
    const longest = (w, from) => Math.max(...w.strides.slice(from).map((s) => Math.hypot(...s.move)));
    expect(longest(res("valley", "momentum").walk, 5)).toBeGreaterThan(3 * longest(plainWalk, 5));
    expect(paw("valley", "plain").settle).toBeGreaterThan(paw("valley", "nesterov").settle);
  });
  it("lined-up valley: the same hill turned, so GD, Mo and Ne take exactly the same steps; AdaGrad and Adam do much better", () => {
    for (const k of ["plain", "momentum", "nesterov"]) expect(paw("lined", k).settle, k).toBe(paw("valley", k).settle);
    expect(found.paw.lined.winner).toBe("nesterov");
    expect(paw("valley", "adagrad").settle).toBeNull();
    expect(paw("lined", "adagrad").settle).not.toBeNull();
    expect(paw("lined", "adam").settle).toBeLessThan(paw("valley", "adam").settle / 3);
  });
  it("plateau: the slope at the paw print is under 0.0001; GD, Mo and Ne hardly move; AdaGrad wins; RMSProp arrives but never settles", () => {
    const h = hillOf("plateau");
    expect(Math.hypot(...h.grad(h.start))).toBeLessThan(1e-4);
    for (const k of ["plain", "momentum", "nesterov"]) expect(endWords(res("plateau", k))).toBe("hardly moved: the ground felt flat");
    expect(found.paw.plateau.winner).toBe("adagrad");
    const rp = res("plateau", "rmsprop");
    expect(rp.touch).not.toBeNull(); expect(rp.settle).toBeNull();
    expect(paw("plateau", "rmsprop").touch).toBeLessThan(paw("plateau", "adagrad").settle); // "gets there first"
  });
  it("RMSProp's steps stay about one learning rate long at the bottom (the note's reason it can't settle)", () => {
    const moves = res("plateau", "rmsprop").walk.strides.slice(-50).map((s) => s.move);
    for (const [dx, dy] of moves) { expect(Math.abs(dx)).toBeGreaterThan(0.05); expect(Math.abs(dx)).toBeLessThan(0.15); expect(Math.abs(dy)).toBeGreaterThan(0.05); }
  });
  it("bumpy hill: GD, AdaGrad and RMSProp are caught in the dip and never get out; Mo, Ne and Adam roll through; Nesterov wins", () => {
    const h = hillOf("bumpy");
    for (const k of ["plain", "adagrad", "rmsprop"]) {
      const r = res("bumpy", k);
      expect(endWords(r), k).toBe("caught short of the cushion");
      expect(r.touch, k).toBeNull();
      for (const [x, y] of r.walk.path.slice(-150)) expect(Math.hypot(x - h.dipNear[0], y - h.dipNear[1]), k).toBeLessThan(0.45);
    }
    for (const k of ["momentum", "nesterov", "adam"]) expect(res("bumpy", k).settle, k).not.toBeNull();
    expect(found.paw.bumpy.winner).toBe("nesterov");
  });
  it("the tour's numbers are the races' numbers", () => {
    const say = (id) => STEPS.find((s) => s.id === id).after;
    expect(say("round")).toContain(`home at step ${paw("round", "plain").settle}`);
    expect(say("valley")).toContain(`wins at step ${paw("valley", "nesterov").settle}`);
    expect(say("lined")).toContain(`instead of ${paw("valley", "adam").settle}`);
    expect(say("plateau")).toContain(`at step ${paw("plateau", "rmsprop").touch} but never settles`);
    expect(say("bumpy")).toContain(`wins at step ${paw("bumpy", "nesterov").settle}`);
  });
});

describe("the tour asks before it tells (v0.2)", () => {
  it("steps 2 to 6 hold their results back for after the race: no step number before it", () => {
    for (const st of STEPS.filter((x) => x.after)) {
      expect(st.say, st.id).not.toMatch(/step \d/);
      expect(st.say, st.id).toMatch(/\?/);
      expect(st.after, st.id).toMatch(/step \d/);
    }
    expect(STEPS.filter((x) => x.after)).toHaveLength(5);
  });
});

describe("no racer always wins (the page's 'What we found')", () => {
  it("the paw-print winners differ: at least three different racers win a hill", () => {
    expect(new Set(HILLS.map((h) => found.paw[h.key].winner)).size).toBeGreaterThanOrEqual(3);
  });
  it("from 81 starts per map: every racer wins somewhere, and none wins most races on every hill", () => {
    for (const r of RACERS) {
      expect(HILLS.some((h) => found.grid[h.key].wins[r.key] > 0), r.key).toBe(true);
      expect(HILLS.every((h) => found.grid[h.key].wins[r.key] > found.grid[h.key].n / 2), r.key).toBe(false);
    }
  });
  it("plain gradient descent wins every round-bowl race we ran, and loses most of its races on three of the other four hills", () => {
    const g = found.grid;
    expect(g.round.wins.plain).toBe(g.round.n);
    const others = HILLS.filter((h) => h.key !== "round");
    expect(others).toHaveLength(4);
    expect(others.filter((h) => g[h.key].wins.plain < g[h.key].n / 2).map((h) => h.key)).toEqual(["valley", "lined", "plateau"]);
    expect(g.bumpy.wins.plain).toBeGreaterThan(g.bumpy.n / 2); // why the page can't say "lost most races elsewhere"
  });
});

describe("the trophies", () => {
  it("a tour preset never counts: the preset picks the hill and the paw print, not the learner", () => {
    expect(counts({})).toBe(false);
    expect(counts({ pickedHill: true })).toBe(true);
    expect(counts({ tappedStart: true })).toBe(true);
    for (const st of STEPS) for (const g of st.show) expect(SHOW_ALL).toContain(g);
    expect(STEPS.length).toBeGreaterThanOrEqual(5); expect(STEPS.length).toBeLessThanOrEqual(8);
  });
  it("every trophy can be won from starts on the maps", () => {
    const all = HILLS.flatMap((h) => found.grid[h.key].starts.map((s) => ({ hill: h.key, start: s.start, winner: s.winner })));
    const got = new Set();
    const log = [];
    for (const r of all) { for (const k of trophiesFor(r, log)) got.add(k); log.push(r); }
    for (const t of TROPHIES) expect(got.has(t.key), t.key).toBe(true);
  });
  it("an upset can be measured against a tour race she watched, though the tour race itself earns nothing (v0.2)", () => {
    // the bumpy hill: Nesterov wins from the paw print (the tour's race); a start where GD wins is on the grid
    const tour = { hill: "bumpy", start: hillOf("bumpy").start, winner: found.paw.bumpy.winner, mine: false };
    expect(tour.winner).toBe("nesterov");
    const gdStart = found.grid.bumpy.starts.find((s) => s.winner === "plain");
    expect(gdStart).toBeTruthy();
    expect(trophiesFor({ hill: "bumpy", start: gdStart.start, winner: "plain" }, [tour])).toEqual(["plain", "upset"]);
    expect(counts({})).toBe(false); // the tour's preset race never asks trophiesFor at all
    expect(TROPHIES.find((t) => t.key === "upset").says).toMatch(/already seen/);
  });
  it("an upset needs the same hill, a different start and a different winner", () => {
    const a = { hill: "valley", start: [0, 1], winner: "plain" };
    expect(trophiesFor({ hill: "valley", start: [1, 1], winner: "nesterov" }, [a])).toEqual(["momentum", "upset"]);
    expect(trophiesFor({ hill: "valley", start: [0, 1], winner: "nesterov" }, [a])).toEqual(["momentum"]); // same start
    expect(trophiesFor({ hill: "round", start: [1, 1], winner: "nesterov" }, [a])).toEqual(["momentum"]); // another hill
    expect(trophiesFor({ hill: "valley", start: [1, 1], winner: null }, [a])).toEqual([]); // a tie wins nothing
  });
});

describe("the guide for AI helpers", () => {
  it("builds, and names the goal, the races and the code", () => {
    const md = agentsMd(optimizersGuide("// code"));
    expect(md).toContain("The Optimizer Race");
    expect(md).toContain("four trophies");
    expect(md).toContain("Nesterov");
    expect(md).toContain("// code");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
});

describe("the exact formulas and the limits (v0.2)", () => {
  it("momentum on a steady slope: steps grow toward rate × slope ÷ (1 − keep), twice plain's step here", () => {
    const g = [1, 0], mo = momentum({ rate: 0.06, keep: 0.9 }), pl = plain({ rate: 0.3 });
    let s = mo.init(), w = [0, 0], move = 0;
    for (let t = 0; t < 400; t++) { const r = mo.next(w, g, s); move = Math.abs(r.w[0] - w[0]); w = r.w; s = r.state; }
    const plainMove = Math.abs(pl.next([0, 0], g, {}).w[0]);
    expect(move).toBeCloseTo(0.06 / (1 - 0.9), 9);
    expect(move / plainMove).toBeCloseTo(2, 9);
  });
  it("AdaGrad's multiplier only shrinks, but a much steeper slope can still make a longer step", () => {
    const ag = adagrad({ rate: 0.25 });
    let s = ag.init(), w = [0, 0];
    const moves = [], mults = [];
    for (const g of [1, 1, 10]) { const r = ag.next(w, [g, 0], s); moves.push(Math.abs(r.w[0] - w[0])); mults.push(Math.abs(r.w[0] - w[0]) / g); w = r.w; s = r.state; }
    expect(mults[1]).toBeLessThan(mults[0]); expect(mults[2]).toBeLessThan(mults[1]);
    expect(moves[2]).toBeGreaterThan(moves[1]);
  });
  it("Adam's start-up correction counts steps from t = 1: its very first step is the learning rate long, setting by setting, downhill", () => {
    const ad = adam({ rate: 0.1 });
    const r = ad.next([0, 0], [3, -0.5], ad.init(), 0); // the walker's first call has t = 0, i.e. step 1
    expect(r.w[0]).toBeCloseTo(-0.1, 6); expect(r.w[1]).toBeCloseTo(0.1, 6);
  });
  it("with a learning rate that shrinks, RMSProp settles on the plateau; with its fixed rate it never does", () => {
    const sh = shrinkingRate();
    expect(SHRINK).toEqual({ rate: 0.1, T: 20, keep: 0.9, hill: "plateau" });
    expect(sh.settle).toBe(14);
    expect(found.paw.plateau.racers.rmsprop.settle).toBeNull();
    expect(found.paw.plateau.racers.rmsprop.touch).not.toBeNull();
  });
});
