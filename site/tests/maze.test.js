// tests/maze.test.js · the promises behind toy 11.2, "Siggy's Maze", and the rl widget's grid.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
// Philosophical: the page says "news travels backward", "with little exploring she keeps going back
// to the door treat", "wandering at random still teaches the route", "below 0.75 the treat wins",
// "a learning rate of 1 flickers on a slippery floor". Each is checked against the exact answer key
// (value iteration) or counted over many Siggys, never trusted to one lucky run.

import { describe, expect, it } from "vitest";
import { basic, choose, learn, move, parse, slide, stepOnce, table, MOVES, PAYS } from "../src/widgets/rl/grid.js";
import { CAP, changed, favorites, reachable, route, train, trip } from "../src/widgets/rl/trips.js";
import { solve } from "../src/widgets/rl/solve.js";
import { seeded, stream } from "../src/widgets/rl/rng.js";
import { DIALS, MAP, ROUTE_AROUND, ROUTE_SHORT, SEEDS, SLIP, START } from "../src/toys/maze/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/maze/steps.js";
import { mazeGuide } from "../src/toys/maze/guide.js";
import { TOYS } from "../src/toys/registry.js";

const world = parse(MAP);
const at = (r, c) => r * world.w + c;
const opt = (gamma, slip = 0) => route(world, solve(world, { gamma, slip }).Q);
const moves = (r) => r.path.length - 1;
const gammas = []; for (let g = 0.01; g <= 0.99 + 1e-9; g = Math.round((g + 0.01) * 100) / 100) gammas.push(g);
const steadiness = (log) => log.slice(-20).reduce((a, t) => a + t.flick, 0) / 20;
// trips with the bench's flicker bookkeeping (toy.js does exactly this after each trip)
function trainLogged(o, trips, seed, Q = table(world), rand = stream(seed, 7)) {
  let favs = favorites(world, Q);
  const log = [];
  for (let k = 0; k < trips; k++) {
    const t = trip(world, Q, o, rand);
    const now = favorites(world, Q);
    log.push({ ...t, flick: changed(now, favs) });
    favs = now;
  }
  return { Q, log, rand };
}

describe("the grid (grid.js)", () => {
  it("parses the room: 7 × 5, the door at row 2, column 0", () => {
    expect([world.w, world.h]).toEqual([7, 5]);
    expect(world.start).toBe(at(2, 0));
    expect(world.cells[at(4, 0)]).toBe("t");
    expect(world.cells[at(2, 6)]).toBe("B");
    expect(world.cells[at(3, 3)]).toBe("V");
  });
  it("walls and edges leave her where she was", () => {
    expect(move(world, world.start, 3)).toBe(world.start);          // left: the edge
    expect(move(world, at(2, 1), 0)).toBe(at(2, 1));                 // up into the wall at (1,1)
    expect(move(world, world.start, 1)).toBe(at(2, 1));              // right: open floor
  });
  it("on a mopped floor, a share `slip` of moves slide to one side, never backward", () => {
    const r = seeded(1);
    let slid = 0;
    for (let i = 0; i < 20000; i++) {
      const a = slide(0, SLIP, r);
      expect(a).not.toBe(2);
      if (a !== 0) slid++;
    }
    expect(Math.abs(slid / 20000 - SLIP)).toBeLessThan(0.01);
    expect(slide(1, 0, seeded(2))).toBe(1);
  });
  it("learning blends the old guess with the new evidence (Watkins 1989; Watkins & Dayan eq. 1)", () => {
    const Q = table(world), s = at(2, 4), s2 = at(2, 5);
    Q[s * 4 + 1] = 2; Q[s2 * 4 + 1] = 8;
    learn(Q, s, 1, 0, s2, false, 0.25, 0.9);
    expect(Q[s * 4 + 1]).toBeCloseTo(0.75 * 2 + 0.25 * (0 + 0.9 * 8), 12);
    learn(Q, s2, 1, PAYS.B, at(2, 6), true, 0.5, 0.9);   // a trip's end has no "later"
    expect(Q[s2 * 4 + 1]).toBeCloseTo(0.5 * 8 + 0.5 * 10, 12);
  });
  it("with exploring at 0 she always takes her favorite move; ties are broken fairly", () => {
    const Q = table(world);
    Q[world.start * 4 + 1] = 1;
    const r = seeded(3);
    for (let i = 0; i < 500; i++) expect(choose(Q, world.start, 0, r)).toBe(1);
    const tie = table(world), seen = [0, 0, 0, 0];
    for (let i = 0; i < 4000; i++) seen[choose(tie, world.start, 0, r)]++;
    for (const n of seen) expect(Math.abs(n / 4000 - 0.25)).toBeLessThan(0.03);
  });
  it("what each square pays: the door treat 3, the bowl 10, the vacuum −10; everything else 0", () => {
    expect(PAYS).toEqual({ t: 3, B: 10, V: -10 });
    expect(basic.reward(world, world.start, at(2, 1))).toBe(0);
    expect(basic.ends(world, at(4, 0)) && basic.ends(world, at(2, 6)) && basic.ends(world, at(3, 3))).toBe(true);
  });
  it("the bench's move-by-move learning is exactly train(), trip for trip", () => {
    const o = { alpha: 0.5, gamma: 0.9, eps: 0.3, slip: SLIP };
    const a = train(world, o, 30, 9);
    const Q = table(world), rand = stream(9, 7);
    for (let k = 0; k < 30; k++) {
      let s = world.start;
      for (let m = 0; m < CAP; m++) { const e = stepOnce(world, Q, s, o, rand); s = e.s2; if (e.done) break; }
    }
    expect([...Q]).toEqual([...a.Q]);
  });
});

describe("what the board shows (GPT's and Gemini's reviews)", () => {
  it("seven floor squares can never be reached (the bottom corridor and the square below the bowl): the board hatches them", () => {
    const r = reachable(world);
    const out = world.cells.map((c, s) => s).filter((s) => ".S".includes(world.cells[s]) && !r.has(s));
    expect(out.length).toBe(7);
    expect(out).toContain(at(3, 6));
    for (let c = 1; c <= 6; c++) expect(out).toContain(at(4, c));
  });
  it("the bench's route stops where she has no favorite move; a trained Siggy's route is the same either way", () => {
    expect(route(world, table(world), undefined, CAP, { strict: true })).toMatchObject({ end: "undecided", path: [world.start] });
    const { Q } = train(world, { ...START, eps: 1 }, 150, SEEDS.wander);
    expect(route(world, Q, undefined, CAP, { strict: true })).toEqual(route(world, Q));
  });
  it("the steady-floor line is said as a count: fewer than 10 arrow changes in 20 trips (an average below 0.5)", () => {
    expect(STEPS.at(-1).say).toContain("fewer than 10 arrow changes");
    expect(mazeGuide("").goal).toContain("fewer than 10 arrow changes");
  });
});

describe("the answer key (value iteration) on this room", () => {
  it("the door treat is 2 moves away; the bowl 6 straight past the vacuum, 8 around it", () => {
    expect(moves(opt(0.5))).toBe(2);
    expect(moves(opt(0.9))).toBe(ROUTE_SHORT);
    expect(opt(0.9).path).toContain(at(2, 3)); // past the square above the vacuum
    expect(moves(opt(0.95, SLIP))).toBe(ROUTE_AROUND);
    expect(opt(0.95, SLIP).path.some((s) => Math.floor(s / world.w) === 1)).toBe(true); // through the top passage
  });
  it("its values are the treats discounted by patience: 3γ for the door treat, 10γ⁵ for the bowl", () => {
    for (const g of [0.6, 0.9]) {
      const { V } = solve(world, { gamma: g });
      expect(V[world.start]).toBeCloseTo(Math.max(3 * g, 10 * g ** 5), 9);
    }
  });
  it("dry floor: the treat wins at every patience below 0.75, the bowl (6 moves) from 0.75 up", () => {
    for (const g of gammas) {
      const r = opt(g);
      if (g < 0.75) expect(r.end, `γ ${g}`).toBe("t");
      else { expect(r.end, `γ ${g}`).toBe("B"); expect(moves(r)).toBe(ROUTE_SHORT); }
    }
  });
  it("mopped floor: the bowl wins from 0.84, and from 0.90 the best route goes around the vacuum", () => {
    const first = (ok) => gammas.find((g) => ok(opt(g, SLIP)));
    expect(first((r) => r.end === "B")).toBe(0.84);
    expect(first((r) => r.end === "B" && moves(r) === ROUTE_AROUND)).toBe(0.9);
  });
});

describe("the tour's kittens do what Siggy says", () => {
  const step = (id) => STEPS.find((s) => s.id === id);
  it("first: her very first trip ends at something, so triangles change", () => {
    const t = trip(world, table(world), step("first").set, stream(SEEDS.first, 7));
    expect(["t", "B", "V"]).toContain(t.end);
  });
  it("spread: after 20 trips, colored squares sit next to an ending (news travels backward from it)", () => {
    const { Q } = train(world, START, 20, SEEDS.first);
    const lit = world.cells.map((_, s) => [0, 1, 2, 3].some((a) => Math.abs(Q[s * 4 + a]) > 1e-9));
    const nextTo = (s, end) => MOVES.some((_, a) => world.cells[move(world, s, a)] === end && move(world, s, a) !== s);
    expect(lit.some((l, s) => l && (nextTo(s, "t") || nextTo(s, "V") || nextTo(s, "B")))).toBe(true);
  });
  it("trap: exploring one move in ten, her route still goes to the door treat after 200 trips: this kitten, and 95+ of 100", () => {
    expect(step("trap").set.eps).toBe(0.1);
    expect(step("trap").say).toContain("one move in ten");
    expect(route(world, train(world, step("trap").set, 200, SEEDS.trap).Q).end).toBe("t");
    let stuck = 0;
    for (let s = 1; s <= 100; s++) if (route(world, train(world, { ...START, eps: 0.1 }, 200, s).Q).end === "t") stuck++;
    expect(stuck).toBeGreaterThanOrEqual(95);
  });
  it("wander: at 100% exploring her route reaches the bowl in 6 moves within about 100 trips: this kitten, and 85+ of 100 within 150", () => {
    const o = { ...step("wander").set, eps: 1 };
    const { Q } = train(world, o, 100, SEEDS.wander);
    expect(route(world, Q).end).toBe("B");
    expect(moves(route(world, Q))).toBe(ROUTE_SHORT);
    let ok = 0;
    for (let s = 1; s <= 100; s++) { const r = route(world, train(world, { ...START, eps: 1 }, 150, s).Q); if (r.end === "B" && moves(r) === ROUTE_SHORT) ok++; }
    expect(ok).toBeGreaterThanOrEqual(85);
  });
  it("patience: at 0.60 her route goes to the door treat within 50 trips; the words' numbers are right", () => {
    const s = step("patience");
    expect(route(world, train(world, { ...s.set, gamma: 0.6 }, 50, SEEDS.patience).Q).end).toBe("t");
    for (const bit of ["worth 10", "six moves away", "worth 3", "two moves away", "0.60"]) expect(s.say + s.task).toContain(bit);
  });
  it("rate: on the mopped floor a learning rate of 1 keeps flipping arrows; 0.20 settles (this kitten, and on average over 40)", () => {
    const s = step("rate").set;
    expect(s.slip).toBe(SLIP);
    expect(step("rate").say).toContain("one move in five");
    const wild = trainLogged(s, 200, SEEDS.rate).log.slice(100);
    const calm = trainLogged({ ...s, alpha: 0.2 }, 200, SEEDS.rate).log.slice(100);
    const avg = (log) => log.reduce((a, t) => a + t.flick, 0) / log.length;
    expect(avg(wild)).toBeGreaterThan(1);
    expect(avg(calm)).toBeLessThan(0.5);
    let w = 0, c = 0;
    for (let seed = 1; seed <= 40; seed++) {
      w += avg(trainLogged(s, 200, seed).log.slice(100));
      c += avg(trainLogged({ ...s, alpha: 0.2 }, 200, seed).log.slice(100));
    }
    expect(w / 40).toBeGreaterThan(1.5);
    expect(c / 40).toBeLessThan(0.3);
  });
});

describe("the challenge", () => {
  it("no preset clears a case: a fresh Siggy has no route at all (the bench draws none), and at the challenge's patience the door treat isn't the best bet", () => {
    for (const s of STEPS) expect(route(world, table(world), undefined, CAP, { strict: true }).end, s.id).toBe("undecided");
    const last = STEPS.at(-1).set;
    expect(opt(last.gamma, last.slip).end).toBe("B"); // so a Siggy stuck at the door doesn't count as short-sighted
    expect(last.slip).toBe(0);
  });
  it("case 1 is reachable: exploring at 100% teaches the 6-move route (see 'wander')", () => {
    const r = route(world, train(world, { ...START, eps: 1 }, 150, SEEDS.challenge).Q);
    expect(r.end === "B" && moves(r) === ROUTE_SHORT).toBe(true);
  });
  it("case 2 is reachable: at patience 0.60 the answer key and her route both pick the door treat", () => {
    expect(opt(0.6).end).toBe("t");
    expect(route(world, train(world, { ...START, gamma: 0.6, eps: 1 }, 50, SEEDS.challenge).Q).end).toBe("t");
  });
  it("case 3 is reachable: mopped floor, learning rate 0.20, exploring 100%, 400 trips: route to the bowl and steady arrows for most Siggys", () => {
    let ok = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const { Q, log } = trainLogged({ alpha: 0.2, gamma: 0.9, eps: 1, slip: SLIP }, 400, seed);
      if (route(world, Q).end === "B" && steadiness(log) < 0.5) ok++;
    }
    expect(ok).toBeGreaterThanOrEqual(24);
  });
  it("case 3 is not handed out by a high learning rate: at 1, most Siggys fail it", () => {
    let ok = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const { Q, log } = trainLogged({ alpha: 1, gamma: 0.9, eps: 1, slip: SLIP }, 400, seed);
      if (route(world, Q).end === "B" && steadiness(log) < 0.5) ok++;
    }
    expect(ok).toBeLessThanOrEqual(3);
  });
});

describe("the tour, the registry and the guide", () => {
  it("has 5 to 8 steps, each with words, a try-it and a full preset", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.title && s.say && s.task, s.id).toBeTruthy();
      for (const k of ["alpha", "gamma", "eps", "slip"]) expect(typeof s.set[k], `${s.id}.${k}`).toBe("number");
      if (!s.set.keep) expect(Number.isInteger(s.set.seed), s.id).toBe(true);
      for (const g of s.show) expect(SHOW_ALL, s.id).toContain(g);
      for (const k of ["alpha", "gamma", "eps"]) { expect(s.set[k]).toBeGreaterThanOrEqual(DIALS[k].min); expect(s.set[k]).toBeLessThanOrEqual(DIALS[k].max); }
    }
  });
  it("step 1's ask is the goal's first move: press Step", () => {
    expect(STEPS[0].task).toMatch(/^Press Step/);
  });
  it("reveals each dial before asking anyone to move it", () => {
    const first = (g) => STEPS.findIndex((s) => s.show.includes(g));
    expect(first("eps")).toBeLessThanOrEqual(STEPS.findIndex((s) => s.id === "wander"));
    expect(first("gamma")).toBe(STEPS.findIndex((s) => s.id === "patience"));
    expect(first("alpha")).toBe(STEPS.findIndex((s) => s.id === "rate"));
  });
  it("has a registry entry on the rl widget", () => {
    const t = TOYS.find((x) => x.slug === "maze");
    expect(t && t.widget).toBe("rl");
  });
  it("the AI-helper guide states the room, the thresholds and the cases as the page does", () => {
    const g = mazeGuide("// code");
    expect(g.goal).toContain(`${ROUTE_SHORT} moves`);
    expect(g.world).toContain("from patience 0.75");
    expect(g.world).toContain("from 0.84");
    expect(g.world).toContain("from 0.90");
    expect(g.tutoring.join(" ")).toMatch(/stuck/);
    expect(g.steps).toBe(STEPS);
  });
});
