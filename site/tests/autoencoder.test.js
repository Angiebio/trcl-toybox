// tests/autoencoder.test.js · the promises Toy 3.3's page and tour make, checked against its code.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Philosophical: "it learns PCA" is the kind of sentence that's true in a textbook and false in a
// careless toy. Here it's a measured fact about this network, this start, this step size and these
// points, and the masking story is a measurement too: three odd things don't swing it, four do.

import { describe, expect, it } from "vitest";
import { AXES, POINTS, BOX, START, RATE, CAP, CLOSE_DEG, SWING_DEG, lineAngle, pearson, worst, misses, bestOuch, startNumber, STARTS } from "../src/toys/autoencoder/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/autoencoder/steps.js";
import { facts, settle, autoencoderGuide, GOAL, CROWD } from "../src/toys/autoencoder/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { rebuild, squeeze, pca } from "../src/widgets/plane/autoencoder.js";
import { autoencoderModel } from "../src/widgets/plane/models.js";

const f = facts();
const P0 = pearson(POINTS);
const reach = (x, pts) => pts.every((p) => Math.hypot(p.x[0] - x[0], p.x[1] - x[1]) - (p.key ? 12 / 348 : 0) > 20 / 348);

describe("Toy 3.3's world", () => {
  it("twelve things on the map, one box, spaced for fingers", () => {
    expect(POINTS).toHaveLength(12);
    expect(POINTS[BOX].key).toBe("box");
    for (const p of POINTS) for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
    for (let i = 0; i < POINTS.length; i++) for (let j = i + 1; j < POINTS.length; j++) {
      expect(Math.hypot(POINTS[i].x[0] - POINTS[j].x[0], POINTS[i].x[1] - POINTS[j].x[1])).toBeGreaterThanOrEqual(POINTS[i].key || POINTS[j].key ? 0.1 : 0.065);
    }
    expect(AXES.y.label).toBe("how heavy it is");
  });
  it("step 1: mostly, bigger things weigh more; the box is big but light", () => {
    const others = POINTS.filter((p, i) => i !== BOX);
    for (const p of others) expect(Math.abs(p.x[1] - p.x[0])).toBeLessThan(0.03);
    expect(POINTS[BOX].x[0]).toBeGreaterThan(0.7); expect(POINTS[BOX].x[1]).toBeLessThan(0.3);
  });
});

describe("step 2: the first guess keeps the size and guesses a middling weight", () => {
  it("rebuilds every thing as (its size, 0.5), and the big dog and the toy mouse worst", () => {
    for (const p of POINTS) { const r = rebuild(START, p.x); expect(r[0]).toBeCloseTo(p.x[0], 12); expect(r[1]).toBeCloseTo(0.5, 12); }
    expect(f.firstWorst.map((i) => POINTS[i].key).sort()).toEqual(["dog", "mouse"]);
    expect(misses(START, POINTS)[BOX]).toBeLessThan(misses(START, POINTS)[f.firstWorst[1]]); // the box isn't the worst yet
  });
});

describe("steps 3 and 4: it settles on Pearson's line", () => {
  it("from the toy's start, trained as the toy trains it, it settles within a tenth of a degree of PCA's line", () => {
    expect(f.settled).toBe(true);
    expect(f.angle).toBeLessThan(0.1);
    expect(f.angle).toBeLessThan(CLOSE_DEG);
    expect(f.steps).toBeLessThan(CAP);
  });
  it("and rebuilds each thing at the foot of its straight-across line to Pearson's line", () => {
    const m = settle(POINTS);
    for (let t = 0; t < 3000; t++) m.tick(POINTS); // past "settled": the feet sharpen further
    for (const p of POINTS) {
      const u = [p.x[0] - P0.mean[0], p.x[1] - P0.mean[1]];
      const k = u[0] * P0.dir[0] + u[1] * P0.dir[1];
      const r = rebuild(m.ae, p.x);
      expect(Math.hypot(r[0] - (P0.mean[0] + k * P0.dir[0]), r[1] - (P0.mean[1] + k * P0.dir[1]))).toBeLessThan(1e-4);
    }
  });
  it("Pearson's line keeps the share of the spread the page prints", () => {
    expect(pca(POINTS).kept).toBeCloseTo(f.kept, 12);
    expect(f.kept).toBeGreaterThan(0.85);
  });
});

describe("settled isn't proof (GPT's review): a saddle start is caught, and a turned start escapes it", () => {
  const STACK = [{ x: [0.5, 0.25] }, { x: [0.5, 0.75] }];
  it("two things stacked one above the other, from the flat first guess: every slope is zero, it 'settles' 90° off, and its misses are well above the best", () => {
    const m = autoencoderModel({ start: START, rate: RATE, cap: CAP });
    m.onPoints(STACK);
    let t = 0;
    while (!m.done(STACK) && t < 100) { m.tick(STACK); t++; }
    expect(m.settled).toBe(true);
    expect(lineAngle(m.ae.d, [0, 1])).toBeCloseTo(90, 6);
    expect(m.avgOuch(STACK)).toBeGreaterThan(bestOuch(STACK) + 0.01); // the toy calls this "Stuck"
  });
  it("from the next first guess (turned 25°) it settles on the vertical line with nothing left to miss", () => {
    const m = autoencoderModel({ start: startNumber(1), rate: RATE, cap: CAP });
    m.onPoints(STACK);
    let t = 0;
    while (!m.done(STACK) && t < 4 * CAP) { m.tick(STACK); t++; }
    expect(m.done(STACK)).toBe(true);
    expect(m.avgOuch(STACK)).toBeLessThan(bestOuch(STACK) + 1e-6);
  });
  it("the first guesses turn 25° at a time and come back to flat on the seventh", () => {
    expect(startNumber(0)).toEqual(START);
    expect(lineAngle(startNumber(1).d, START.d)).toBeCloseTo(25, 9);
    expect(startNumber(STARTS)).toEqual(START);
    expect(STARTS).toBe(7);
  });
  it("bestOuch is the average squared straight-across distance to Pearson's line", () => {
    const d2 = POINTS.map((p) => ((p.x[0] - P0.mean[0]) * P0.dir[1] - (p.x[1] - P0.mean[1]) * P0.dir[0]) ** 2);
    expect(bestOuch(POINTS)).toBeCloseTo(d2.reduce((a, v) => a + v, 0) / POINTS.length, 12);
    const m = settle(POINTS);
    expect(m.avgOuch(POINTS)).toBeLessThan(bestOuch(POINTS) * 1.001); // the starting things aren't stuck
  });
  it("at the moment it says Settled, every rebuild is within a thousandth of its perpendicular foot", () => {
    const m = settle(POINTS);
    for (const p of POINTS) {
      const u = [p.x[0] - P0.mean[0], p.x[1] - P0.mean[1]];
      const k = u[0] * P0.dir[0] + u[1] * P0.dir[1];
      const r = rebuild(m.ae, p.x);
      expect(Math.hypot(r[0] - (P0.mean[0] + k * P0.dir[0]), r[1] - (P0.mean[1] + k * P0.dir[1]))).toBeLessThan(0.001);
    }
  });
});

describe("step 5: the odd one out", () => {
  it("after settling, the box is rebuilt worst, several times worse than anything else", () => {
    expect(f.worst).toBe(BOX);
    expect(f.ratio).toBeGreaterThan(5);
  });
});

describe("step 6: a crowd can hide", () => {
  it("every crowd spot is a fingertip from every thing (a tap adds, it doesn't grab)", () => {
    for (const x of CROWD) expect(reach(x, POINTS)).toBe(true);
  });
  it("three odd things barely swing the line; four swing it over, and an ordinary thing becomes the worst rebuilt", () => {
    expect(f.crowd3.swing).toBeLessThan(SWING_DEG);
    expect(f.crowd3.worstIsOriginal).toBe(false);
    expect(f.crowd4.settled).toBe(true);
    expect(f.crowd4.swing).toBeGreaterThan(SWING_DEG);
    expect(f.crowd4.worstIsOriginal).toBe(true);
    expect(f.crowd4.worst).not.toBe(BOX);
  });
});

describe("the challenge", () => {
  it("a new odd one is doable with one tap: a thing in the top-left corner ends up rebuilt worst", () => {
    const pts = [...POINTS, { x: [0.05, 0.95], mine: true }];
    expect(reach([0.05, 0.95], POINTS)).toBe(true);
    const m = settle(pts);
    expect(m.settled).toBe(true);
    expect(worst(m.ae, pts).index).toBe(pts.length - 1);
  });
  it("no preset trains, and the starting points tick nothing by themselves", () => {
    for (const s of STEPS) {
      for (const [k, v] of Object.entries(s.set || {})) {
        expect(["points", "fresh", "brush", "pca"]).toContain(k);
        if (k === "points") expect(v).toBe("start");
        if (k === "fresh") expect(v).toBe(true);
      }
    }
    const m = autoencoderModel({ start: START, rate: RATE, cap: CAP });
    m.onPoints(POINTS);
    expect(m.settled).toBe(false); // a fresh squeezer hasn't settled: tick 1 needs the learner's Play
    expect(lineAngle(START.d, P0.dir)).toBeGreaterThan(40); // its first line is far from Pearson's
    expect(POINTS.some((p) => p.mine)).toBe(false); // tick 2 needs a thing the learner placed
  });
  it("the tour has 5 to 8 steps with unique ids and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
});

describe("the read-out's footnote: the one number's size means nothing on its own", () => {
  it("doubling the squeezer and halving the rebuilder doubles the one number and moves no rebuild", () => {
    const m = settle(POINTS);
    const twin = { e: m.ae.e.map((v) => 2 * v), c: 2 * m.ae.c, d: m.ae.d.map((v) => v / 2), a: [...m.ae.a] };
    for (const p of POINTS) {
      expect(squeeze(twin, p.x)).toBeCloseTo(2 * squeeze(m.ae, p.x), 12);
      const [r, s] = [rebuild(m.ae, p.x), rebuild(twin, p.x)];
      expect(s[0]).toBeCloseTo(r[0], 12); expect(s[1]).toBeCloseTo(r[1], 12);
    }
  });
});

describe("Toy 3.3's guide for AI helpers", () => {
  it("says the page's goal and the computed numbers, and its own checks pass", () => {
    const g = autoencoderGuide("// code");
    expect(Object.values(g._checks).every(Boolean)).toBe(true);
    const md = agentsMd(g);
    expect(md).toContain("Squeeze and Rebuild");
    expect(GOAL).toContain("odd one out");
    expect(md).toContain(`${f.steps} steps`);
    expect(md).toContain(`${f.ratio.toFixed(1)} times`);
  });
});
