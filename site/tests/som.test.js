// tests/som.test.js · the self-organizing map and every promise the "A Map That Sorts Itself" page
// makes.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2: squares start at the crayons' green; hurrying to 20 steps sorts none of 200; the
//   challenge step keeps the learner's map; the caveat that identical squares score zero.
// Practical: the map's math (best two, the step, the schedule, what touches, what's twisted); the
// stepper makes exactly train()'s draws; the crayon box; how a layout is read (all eight turnings
// and flippings of a perfect map read as eight different layouts); the challenge's judge; each
// number Siggy and the page say, against claims.js; that no tour preset earns a tick; and that
// the AI-helper guide names only controls the page has.
// Philosophical: "it sorts itself", "eight right answers", "rushing twists it". Each is a sentence
// about a program run 200 times, so each is checked against those 200 runs.

import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  SIDE, N, FINE, PULL, randomMap, gap2, bestTwo, schedule, nearness, step, train, touch, twisted,
} from "../src/toys/som/som.js";
import {
  BOX, BOX_SIZE, GREEN, DEFAULTS, START, ORDER_CHOICES, TWIST_MIN, newRun, trainMap, homes,
  layoutOf, layoutKey, verdict, newProgress, judge, solvedCount, totalSteps,
} from "../src/toys/som/world.js";
import { atDefaults, hurried20, hurried10, startSmall, MAPS } from "../src/toys/som/claims.js";
import { STEPS, SHOW_ALL } from "../src/toys/som/steps.js";
import { somGuide } from "../src/toys/som/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { seeded } from "../src/widgets/fit/rng.js";

const page = readFileSync(new URL("../src/pages/som.astro", import.meta.url), "utf8");
const code = readFileSync(new URL("../src/toys/som/som.js", import.meta.url), "utf8");
const byId = (id) => STEPS.find((s) => s.id === id);

// a perfectly sorted map: red grows across, blue grows down, green fixed like the box
const lattice = () => Array.from({ length: N }, (_, i) => [(i % SIDE) / (SIDE - 1), GREEN / 255, Math.floor(i / SIDE) / (SIDE - 1)]);
// the eight ways to turn or flip a square grid: square i of the new map takes the old map's square f(i)
const SYMS = [
  (r, c) => [r, c], (r, c) => [c, SIDE - 1 - r], (r, c) => [SIDE - 1 - r, SIDE - 1 - c], (r, c) => [SIDE - 1 - c, r],
  (r, c) => [r, SIDE - 1 - c], (r, c) => [SIDE - 1 - r, c], (r, c) => [c, r], (r, c) => [SIDE - 1 - c, SIDE - 1 - r],
];
const transform = (map, f) => Array.from({ length: N }, (_, i) => { const [r, c] = f(Math.floor(i / SIDE), i % SIDE); return [...map[r * SIDE + c]]; });

describe("the map (som.js)", () => {
  it("finds the best match and the runner-up, the same as sorting every square by distance", () => {
    for (let s = 1; s <= 30; s++) {
      const rand = seeded(s), map = randomMap(rand, 0.5), x = [rand(), 0.5, rand()];
      const order = map.map((m, i) => [gap2(m, x), i]).sort((a, b) => a[0] - b[0]);
      const { best, second, gap } = bestTwo(map, x);
      expect(best).toBe(order[0][1]);
      expect(second).toBe(order[1][1]);
      expect(gap).toBeCloseTo(Math.sqrt(order[0][0]), 12);
    }
  });
  it("a step moves the best match exactly `pull` of the way, a square `reach` away exp(−½) ≈ 0.61 as far, and farther squares less", () => {
    const rand = seeded(5), map = randomMap(rand, 0.5), before = map.map((c) => [...c]);
    const x = [0.9, 0.5, 0.1], reach = 3, pull = 0.4;
    const best = step(map, x, reach, pull);
    const moved = (i) => (map[i][0] - before[i][0]) / (x[0] - before[i][0]);
    expect(moved(best)).toBeCloseTo(pull, 12);
    const br = Math.floor(best / SIDE), bc = best % SIDE;
    // a square exactly 3 squares away along a row or column, if the grid has one
    const away = [[br, bc + 3], [br, bc - 3], [br + 3, bc], [br - 3, bc]].find(([r, c]) => r >= 0 && r < SIDE && c >= 0 && c < SIDE);
    expect(moved(away[0] * SIDE + away[1])).toBeCloseTo(pull * Math.exp(-0.5), 12);
    expect(Math.exp(-0.5).toFixed(2)).toBe("0.61");
    for (let i = 0; i < N; i++) expect(nearness(i, best, reach)).toBeLessThanOrEqual(1);
    expect(nearness(best, best, reach)).toBe(1);
  });
  it("the schedule: reach from the starting reach to 1 over the ordering time, pull 0.50 → 0.05 → 0.01, never rising", () => {
    for (const start of [1, 3, 5, 7]) for (const order of ORDER_CHOICES) {
      const dials = { start, order };
      expect(schedule(0, dials)).toEqual({ reach: start, pull: PULL[0] });
      expect(schedule(order, dials).reach).toBe(1);
      expect(schedule(order, dials).pull).toBeCloseTo(PULL[1], 12);
      expect(schedule(order + FINE, dials).pull).toBeCloseTo(PULL[2], 12);
      let prev = schedule(0, dials);
      for (let t = 1; t < order + FINE; t += 7) {
        const now = schedule(t, dials);
        expect(now.reach).toBeLessThanOrEqual(prev.reach + 1e-12);
        expect(now.pull).toBeLessThanOrEqual(prev.pull + 1e-12);
        expect(now.reach).toBeGreaterThanOrEqual(1);
        prev = now;
      }
    }
    expect(PULL).toEqual([0.5, 0.05, 0.01]);
    expect(FINE).toBe(2000);
  });
  it("touching means one of the eight squares around, never itself", () => {
    const c = 4 * SIDE + 4;
    const touching = [...Array(N).keys()].filter((j) => touch(c, j));
    expect(touching.sort((a, b) => a - b)).toEqual([33, 34, 35, 43, 45, 53, 54, 55]);
    expect(touch(0, 0)).toBe(false);
    expect(touch(0, 11)).toBe(true);
    expect(touch(0, 2)).toBe(false);
    expect(touch(9, 10)).toBe(false); // end of one row, start of the next: far apart on the grid
  });
  it("a perfectly sorted map has no twisted crayons, in any of its eight turnings; swapping two far squares twists some", () => {
    for (const f of SYMS) expect(twisted(transform(lattice(), f), BOX)).toEqual([]);
    const m = lattice();
    [m[0], m[99]] = [m[99], m[0]];
    expect(twisted(m, BOX).length).toBeGreaterThan(0);
  });
  it("the page's caveat holds: a map of 100 identical squares scores zero too (ties go to squares 0 and 1)", () => {
    const flat = Array.from({ length: N }, () => [0.5, GREEN / 255, 0.5]);
    expect(twisted(flat, BOX)).toEqual([]);
  });
  it("the messy start has the crayons' green in every square", () => {
    const run = newRun(3, DEFAULTS);
    for (const c of run.map) expect(c[1] * 255).toBeCloseTo(GREEN, 9);
  });
  it("the page's stepper makes exactly the draws train() makes", () => {
    for (const [seed, dials] of [[1, DEFAULTS], [4, { start: 5, order: 20 }], [9, { start: 1, order: 100 }]]) {
      const run = newRun(seed, dials);
      while (!run.done) run.next();
      expect(run.t).toBe(totalSteps(dials));
      const rand = seeded(seed);
      const direct = train(randomMap(rand, GREEN / 255), BOX, dials, rand);
      expect(run.map).toEqual(direct);
      expect(trainMap(seed, dials)).toEqual(direct);
    }
  });
});

describe("the crayon box and the layouts (world.js)", () => {
  it("holds 200 crayons, all with green 128, red and blue whole numbers out of 255, spread over all four corners", () => {
    expect(BOX).toHaveLength(BOX_SIZE);
    expect(BOX_SIZE).toBe(200);
    for (const [r, g, b] of BOX) {
      expect(g * 255).toBeCloseTo(128, 9);
      expect(Number.isInteger(Math.round(r * 255 * 1e6) / 1e6)).toBe(true);
      expect(Number.isInteger(Math.round(b * 255 * 1e6) / 1e6)).toBe(true);
    }
    for (const [hiR, hiB] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      expect(BOX.some(([r, , b]) => (hiR ? r > 0.85 : r < 0.15) && (hiB ? b > 0.85 : b < 0.15))).toBe(true);
    }
  });
  it("reads the eight turnings and flippings of a perfect map as eight different layouts", () => {
    const keys = SYMS.map((f) => { const L = layoutOf(transform(lattice(), f)); expect(L.ok).toBe(true); return layoutKey(L); });
    expect(new Set(keys).size).toBe(8);
    const L = layoutOf(lattice());
    expect(L.corners.map((c) => `${c.name} ${c.where}`)).toEqual(["green top left", "orange top right", "sky blue bottom left", "pink bottom right"]);
  });
  it("counts each crayon's home once", () => {
    const h = homes(trainMap(1, DEFAULTS));
    expect(h.reduce((a, b) => a + b, 0)).toBe(BOX_SIZE);
  });
  it("the challenge counts only maps the learner made, and needs the same map number to untwist", () => {
    const p = newProgress();
    expect(judge(p, { seed: 3, count: 40, key: "a", own: false })).toEqual([]);
    expect(judge(p, { seed: 3, count: 0, key: "a", own: false })).toEqual([]);
    expect(judge(p, { seed: 3, count: TWIST_MIN - 1, key: "a", own: true })).toEqual([]);
    expect(judge(p, { seed: 3, count: TWIST_MIN, key: "a", own: true })).toEqual(["twisted"]);
    expect(judge(p, { seed: 4, count: 0, key: "a", own: true })).toEqual([]);           // a different map number
    expect(judge(p, { seed: 3, count: 1, key: "a", own: true })).toEqual([]);           // not quite tidy
    expect(judge(p, { seed: 3, count: 0, key: "a", own: true })).toEqual(["untwisted"]);
    expect(judge(p, { seed: 5, count: 0, key: "b", layoutOk: false, own: true })).toEqual([]); // no layout to compare
    expect(judge(p, { seed: 6, count: 0, key: "b", own: true })).toEqual(["two"]);
    expect(solvedCount(p)).toBe(3);
  });
});

describe("the page's claims about many maps (claims.js)", () => {
  const d = atDefaults(), h20 = hurried20(), h10 = hurried10(), small = startSmall();
  it("with the usual dials, all 200 maps come out with no twisted crayons, all laid out by corners, all eight layouts showing", () => {
    expect(MAPS).toBe(200);
    expect(d.tidy).toBe(200);
    expect(d.laidOut).toBe(200);
    expect(d.layouts).toHaveLength(8);
    const counts = d.layouts.map(([, c]) => c);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(200);
    expect(Math.min(...counts)).toBeGreaterThanOrEqual(10); // "equally probable", roughly: no layout is rare
  });
  it("hurrying or starting small twists most maps (the numbers Siggy and the page give)", () => {
    expect(h20.tidy).toBe(0);                 // step "hurry": "not one came out with no twisted crayons"
    expect(h10.tidy).toBe(0);
    expect(small.tidy).toBeLessThanOrEqual(20);
    expect(h10.twistedMaps).toBeGreaterThan(150);
    expect(small.twistedMaps).toBeGreaterThan(80);
  });
  it("the textbook's edge-only count scores half the sorted default maps above zero", () => {
    expect(d.edgeOnlyHalf).toBeGreaterThan(0);
    expect(d.tidy).toBe(d.n); // while not one has a twisted crayon with corners counted
  });
  it("every map number from 1 to 40 can be twisted by the dials and untwisted by the usual ones", () => {
    for (let seed = 1; seed <= 40; seed++) {
      const twistable = [{ start: 5, order: 10 }, { start: 1, order: 1000 }, { start: 1, order: 10 }]
        .some((dials) => verdict(trainMap(seed, dials)).count >= TWIST_MIN);
      expect(twistable, `map ${seed}`).toBe(true);
      expect(verdict(trainMap(seed, DEFAULTS)).count, `map ${seed}`).toBe(0);
    }
  }, 60000); // 160 maps: about a second alone, longer on a busy machine
});

describe("the tour (steps.js)", () => {
  it("has 6 to 8 steps, each showing only parts the page has, and no preset changes the dials", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(6);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      for (const g of s.show) expect(SHOW_ALL).toContain(g);
      if (s.set.keep) expect(s.set).toEqual({ keep: true });   // the challenge keeps the learner's map
      else expect(Object.keys(s.set).sort()).toEqual(["seed", "trained"]);
      if (s.focus) expect(s.show).toContain(s.focus);
    }
    // "net" shows the net picture (toy.js sets data-net on the bench); the rest are page parts
    for (const g of SHOW_ALL) expect(page).toMatch(g === "net" ? /class="som-viewbox som-nt"/ : new RegExp(`data-(group|show)="${g}"`));
  });
  it("no preset earns a tick: a preset's map is never the learner's own", () => {
    const p = newProgress();
    for (const s of STEPS.filter((x) => !x.set.keep)) {
      const v = verdict(trainMap(s.set.seed, DEFAULTS));
      expect(judge(p, { seed: s.set.seed, count: v.count, key: v.key, layoutOk: v.layoutOk, own: false })).toEqual([]);
    }
    expect(solvedCount(p)).toBe(0);
  });
  it("step words match the code: the box, the schedule, map no. 1's corners and map no. 2's", () => {
    expect(byId("mess").say).toContain("200 crayons");
    expect(byId("mess").say).toContain("100 squares");
    const wide = byId("wide").say;
    expect(DEFAULTS).toEqual({ start: 5, order: 1000 });
    for (const w of ["about 5 squares", "first 1,000 steps", "shrinks to 1 square", "(0.50)", "(0.05)", "2,000 gentle steps"]) expect(wide).toContain(w);
    const m1 = trainMap(1, DEFAULTS), v1 = verdict(m1);
    expect(v1.count).toBe(0);                                        // step "check": "none of my 200 crayons is twisted"
    expect(byId("check").set).toEqual({ seed: 1, trained: true });
    const orange1 = v1.layout.corners.find((c) => c.name === "orange").where;
    expect(orange1).toBe("top right");
    expect(byId("many").say).toContain("Map no. 1 put orange toward its top-right corner");
    expect(byId("many").set).toEqual({ seed: 1, trained: true });
    const orange2 = verdict(trainMap(2, DEFAULTS)).layout.corners.find((c) => c.name === "orange").where;
    expect(orange2).not.toBe(orange1);                               // New map from no. 1 is no. 2: orange moves
    expect(byId("hurry").say).toContain("not one came out");
    expect(byId("step").task).toContain("about 61% as large a share of its way");
    expect(byId("challenge").set).toEqual({ keep: true });
    expect(byId("hurry").say).toContain("Of 200 maps");
    expect(byId("challenge").say).toContain(`at least ${TWIST_MIN} crayons`);
  });
  it("the hurry step's map twists when hurried or started small, and is tidy with the usual dials", () => {
    const seed = byId("hurry").set.seed;
    expect(verdict(trainMap(seed, DEFAULTS)).count).toBe(0);
    expect(verdict(trainMap(seed, { start: 5, order: 20 })).count).toBeGreaterThanOrEqual(TWIST_MIN);
    expect(verdict(trainMap(seed, { start: 5, order: 10 })).count).toBeGreaterThanOrEqual(TWIST_MIN);
    expect(verdict(trainMap(seed, { start: 1, order: 1000 })).count).toBeGreaterThanOrEqual(TWIST_MIN);
  });
});

describe("the page and the AI-helper guide", () => {
  it("the dials on the page match the world's", () => {
    expect(page).toContain('id="start" min={START.min} max={START.max} step={START.step}');
    expect(START).toEqual({ min: 1, max: 7, step: 0.5 });
    expect(ORDER_CHOICES).toContain(DEFAULTS.order);
  });
  it("the guide has the goal, the code, the numbers, and only controls the page has", () => {
    const md = agentsMd(somGuide(code));
    expect(md).toContain("A Map That Sorts Itself");
    expect(md).toContain("export function step");
    expect(md).toContain(`${atDefaults().tidy}/${MAPS}`);
    for (const control of ["Train", "Step", "New map", "Starting reach", "Ordering time", "Names on the squares", "Show twists"]) {
      expect(md).toContain(control);
      expect(page).toContain(control);
    }
  });
  it("the page's goal is the guide's goal, in plain words", () => {
    const goal = page.match(/goal="([^"]+)"/)[1];
    expect(somGuide(code).goal.toLowerCase()).toContain(goal.slice(0, 60).toLowerCase());
    for (const jargon of ["self-organizing", "neuron", "vector", "Kohonen"]) expect(goal).not.toContain(jargon);
  });
  it("the code the page shows is short and readable: lines under 72 characters", () => {
    for (const line of code.split(/\r?\n/)) expect(line.length, line).toBeLessThanOrEqual(72);
  });
});
