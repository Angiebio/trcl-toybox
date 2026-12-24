// tests/landscape.test.js · the landscape widget: the hill's maths, the walker, the dealer.
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: three toys (and later the optimizer race, the cliffs and Newton's shortcut) stand
// on this hill. If the slope were wrong, every walk on every page would be a confident lie, so the
// analytic slope answers to a numerical one, and every shape fact answers to the data.

import { describe, expect, it } from "vitest";
import { guess, ouch, slope, step, shrink } from "../src/widgets/landscape/hill.js";
import { ruler, rewrite, unwrite } from "../src/widgets/landscape/measure.js";
import { seeded, shuffle, dealer, batchSlope } from "../src/widgets/landscape/batch.js";
import { eig2, numGrad, numHess, shape, ellipse, sample, marchingSquares, levels, lineSurface } from "../src/widgets/landscape/surface.js";
import { createWalker, gd } from "../src/widgets/landscape/walker.js";
import { AGES, KITTENS, WEIGH_INS, VIEWS, hill, FIRST_LINE, CUSHION } from "../src/toys/litter.js";

const HILLS = Object.fromEntries(Object.keys(VIEWS).map((v) => [v, hill(v)]));
const close = (a, b, tol) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol);

describe("the litter (synthetic)", () => {
  it("is four kittens weighed weekly from 4 to 12 weeks: 36 weigh-ins", () => {
    expect(KITTENS).toHaveLength(4);
    expect(AGES).toEqual([4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(WEIGH_INS).toHaveLength(36);
    for (const k of KITTENS) expect(k.grams).toHaveLength(9);
  });
  it("stays inside the ranges vets give: each kitten gains 50–100 g a week, and her line meets birth at 90–110 g", () => {
    for (const k of KITTENS) {
      const pts = k.grams.map((g, i) => ({ age: AGES[i], grams: g }));
      const s = lineSurface(pts, { window: { x: [0, 1], y: [0, 1] } });
      expect(s.best[1], k.name).toBeGreaterThanOrEqual(50);
      expect(s.best[1], k.name).toBeLessThanOrEqual(100);
      expect(s.best[0], k.name).toBeGreaterThanOrEqual(90);
      expect(s.best[0], k.name).toBeLessThanOrEqual(110);
    }
  });
});

describe("the hill's slope is right (analytic vs numerical)", () => {
  const spots = [[450, 0], [700, 90], [120, 300], [-20, -150], [880, 410]];
  for (const [v, h] of Object.entries(HILLS)) {
    it(`slope() matches a central difference on the ${v} hill`, () => {
      for (const w of spots) {
        const a = h.grad(w), n = numGrad(h.loss, w, 1e-3);
        // relative to the slope's own size: the loss is in grams², so slopes run to the thousands
        const scale = 1 + Math.hypot(a[0], a[1]);
        close(a[0], n[0], 1e-6 * scale);
        close(a[1], n[1], 1e-6 * scale);
      }
    });
    it(`the curvature is exact on the ${v} hill`, () => {
      const H = numHess(h.grad, [500, 50], 1e-2);
      for (const [i, j] of [[0, 0], [0, 1], [1, 1]]) close(H[i][j], h.hess[i][j], 1e-6 * (1 + Math.abs(h.hess[i][j])));
    });
  }
  it("is flat at the bottom", () => {
    for (const h of Object.values(HILLS)) {
      const g = h.grad(h.best);
      close(g[0], 0, 1e-8); close(g[1], 0, 1e-8);
    }
  });
  it("hill.js does what its comments say", () => {
    expect(guess([100, 80], 4)).toBe(420);
    expect(ouch([0, 0], [{ age: 1, grams: 3 }, { age: 2, grams: -1 }])).toBe(5);
    expect(slope([0, 0], [{ age: 2, grams: 1 }])).toEqual([-2, -4]);
    expect(step([1, 1], [2, -4], 0.5)).toEqual([0, 3]);
    expect(shrink(0.2, 0)).toBe(0.2);
    expect(shrink(0.2, 10)).toBeCloseTo(0.1, 12); // "half size by step 10"
    expect(shrink(0.3, 20)).toBeCloseTo(0.1, 12); // "a third by step 20"
  });
});

describe("one litter, four rulers, four hills", () => {
  it("every hill has the same best line and the same lowest ouch (a ruler can't change the answer)", () => {
    const birth = HILLS.birth;
    for (const h of Object.values(HILLS)) {
      const line = unwrite(h.best, h.ruler);
      close(line[0], birth.best[0], 1e-9);
      close(line[1], birth.best[1], 1e-9);
      close(h.floor, birth.floor, 1e-6);
    }
    close(Math.sqrt(birth.floor), 45.57, 0.01); // the best line's typical miss
    close(birth.best[0], 100.57, 0.01);
    close(birth.best[1], 81.34, 0.01);
  });
  it("rewriting a line for a new ruler changes no guess about any kitten", () => {
    for (const h of Object.values(HILLS)) {
      const w = rewrite([300, 55], h.ruler);
      for (const p of h.points) close(guess(w, p.age), guess([300, 55], p.weeks), 1e-9);
      const back = unwrite(w, h.ruler);
      close(back[0], 300, 1e-9); close(back[1], 55, 1e-9);
    }
  });
  it("the first guess (a flat 450 g line) sits at (450, 0) on all four hills", () => {
    for (const h of Object.values(HILLS)) expect(h.first).toEqual(FIRST_LINE);
  });
  it("is stretched 768 to 1 from birth, 6.7 centered, about 133 scaled, and perfectly round standardized", () => {
    close(shape(HILLS.birth).kappa, 768.4, 0.1);
    close(shape(HILLS.centered).kappa, 20 / 3, 1e-9);
    close(shape(HILLS.scaled).kappa, 132.6, 0.1);
    close(shape(HILLS.both).kappa, 1, 1e-9);
    // standardized: the curvature is exactly 2 in every direction (H = 2I)
    const H = HILLS.both.hess;
    close(H[0][0], 2, 1e-12); close(H[1][1], 2, 1e-9); close(H[0][1], 0, 1e-9);
  });
  it("on the centered hill the fly-off line is exactly 0.15 (2 ÷ the steepest curvature)", () => {
    close(shape(HILLS.centered).flyOff, 0.15, 1e-12);
    close(shape(HILLS.both).flyOff, 1, 1e-9);
  });
  it("every map window spans the same distance both ways, and holds the start and the bottom", () => {
    for (const [v, h] of Object.entries(HILLS)) {
      const { x, y } = h.window;
      expect(x[1] - x[0], v).toBe(y[1] - y[0]);
      for (const w of [h.first, h.best]) {
        expect(w[0]).toBeGreaterThan(x[0]); expect(w[0]).toBeLessThan(x[1]);
        expect(w[1]).toBeGreaterThan(y[0]); expect(w[1]).toBeLessThan(y[1]);
      }
    }
  });
});

describe("contours", () => {
  it("eig2 finds eigenvalues and eigenvectors", () => {
    const e = eig2([[2, 1], [1, 2]]);
    close(e.lmin, 1, 1e-12); close(e.lmax, 3, 1e-12);
    close(Math.abs(e.vmax[0]), Math.SQRT1_2, 1e-12);
    const d = eig2([[5, 0], [0, 2]]);
    expect([d.lmin, d.lmax]).toEqual([2, 5]);
    expect(d.vmax).toEqual([1, 0]);
  });
  it("the cushion ring drawn as an ellipse is exactly where the ouch is 60²", () => {
    for (const h of Object.values(HILLS)) for (const w of ellipse(h, CUSHION, 40)) close(h.loss(w), CUSHION, 1e-6 * CUSHION);
  });
  it("marching squares traces the same level (the general way, for hills that aren't bowls)", () => {
    const h = HILLS.centered;
    const lv = levels(h.floor, 1449, 6)[3];
    const segs = marchingSquares(sample(h, 80), lv);
    expect(segs.length).toBeGreaterThan(20);
    for (const [a, b] of segs) for (const w of [a, b]) close(h.loss(w) / lv, 1, 0.02);
  });
  it("marching squares draws a saddle's crossing lines (ready for Toy 4.7)", () => {
    const saddle = { loss: ([x, y]) => x * x - y * y, grad: ([x, y]) => [2 * x, -2 * y], window: { x: [-1, 1], y: [-1, 1] } };
    const segs = marchingSquares(sample(saddle, 40), 0.25);
    expect(segs.length).toBeGreaterThan(10);
    for (const [a] of segs) close(saddle.loss(a), 0.25, 0.02);
  });
});

describe("the walker", () => {
  const h = HILLS.centered;
  it("a gd step is hill.js's step against the slope", () => {
    const w = createWalker({ surface: h, start: h.first, optimizer: gd({ size: 0.05 }) });
    w.step();
    expect(w.path[1]).toEqual(step(h.first, h.grad(h.first), 0.05));
    expect(w.strides[0].size).toBe(0.05);
  });
  it("on the round bowl, a step of 1/λ lands on the bottom in one step", () => {
    const b = HILLS.both;
    const w = createWalker({ surface: b, start: b.first, optimizer: gd({ size: 0.5 }), ring: b.floor + 1e-6 });
    w.step();
    close(w.at[0], b.best[0], 1e-9); close(w.at[1], b.best[1], 1e-9);
    expect(w.status).toBe("arrived");
  });
  it("just under the fly-off line she settles; just over it she leaves the map", () => {
    const { flyOff } = shape(h);
    const under = createWalker({ surface: h, start: h.first, optimizer: gd({ size: flyOff * 0.97 }), ring: CUSHION, maxSteps: 2000 }).run();
    expect(under.status).toBe("arrived");
    const over = createWalker({ surface: h, start: h.first, optimizer: gd({ size: flyOff * 1.08 }), ring: CUSHION, maxSteps: 2000 }).run();
    expect(over.status).toBe("flew");
  });
  it("counts a turn when a step points back against the one before", () => {
    const zig = createWalker({ surface: h, start: h.first, optimizer: gd({ size: 0.14 }), ring: CUSHION }).run();
    expect(zig.turns).toBeGreaterThan(3);
    const calm = createWalker({ surface: h, start: h.first, optimizer: gd({ size: 0.05 }), ring: CUSHION }).run();
    expect(calm.turns).toBe(0);
  });
  it("shrinking steps shrink as 1/(1 + 0.1 t)", () => {
    const w = createWalker({ surface: h, start: h.first, optimizer: gd({ size: 0.12, decay: 0.1 }), stopOnArrival: false, maxSteps: 21 }).run();
    expect(w.strides[0].size).toBe(0.12);
    close(w.strides[10].size, 0.06, 1e-12);
    expect(w.status).toBe("tired");
  });
  it("takes any optimizer with init and next (a heavy-ball sketch, the shape Toy 4.6 will use)", () => {
    const heavy = { name: "heavy", init: () => ({ v: [0, 0] }), next: (w, g, s) => {
      const v = [0.5 * s.v[0] - 0.05 * g[0], 0.5 * s.v[1] - 0.05 * g[1]];
      return { w: [w[0] + v[0], w[1] + v[1]], state: { v }, size: 0.05 };
    } };
    const a = createWalker({ surface: h, start: h.first, optimizer: heavy, ring: CUSHION }).run();
    const b = createWalker({ surface: h, start: h.first, optimizer: gd({ size: 0.05 }), ring: CUSHION }).run();
    expect(a.status).toBe("arrived");
    expect(b.status).toBe("arrived");
    expect(a.arrivedAt).not.toBe(b.arrivedAt); // two walkers, one hill, separate records
  });
  it("fails loudly without a surface, an optimizer, or a positive step", () => {
    expect(() => createWalker({ start: [0, 0], optimizer: gd({ size: 1 }) })).toThrow(/surface/);
    expect(() => createWalker({ surface: h, start: [0, 0] })).toThrow(/optimizer/);
    expect(() => gd({ size: 0 })).toThrow(/above zero/);
  });
});

describe("the dealer (mini-batches)", () => {
  it("replays: the same seed deals the same hands", () => {
    const a = dealer(36, 4, seeded(3)), b = dealer(36, 4, seeded(3));
    for (let k = 0; k < 30; k++) expect(a()).toEqual(b());
    expect(shuffle(36, seeded(1))).not.toEqual(shuffle(36, seeded(2)));
  });
  it("deals every weigh-in exactly once per pass through the deck", () => {
    for (const size of [1, 2, 3, 4, 6, 9, 12, 18, 36]) {
      const deal = dealer(36, size, seeded(7));
      for (let pass = 0; pass < 3; pass++) {
        const seen = [];
        for (let k = 0; k < 36 / size; k++) seen.push(...deal());
        expect(seen.sort((x, y) => x - y)).toEqual([...Array(36).keys()]);
      }
    }
  });
  it("a batch slope is right on average: one pass of hands averages to the whole litter's slope", () => {
    const h = HILLS.centered, w = [500, 20];
    for (const size of [1, 4, 9]) {
      const deal = dealer(36, size, seeded(11));
      let sum = [0, 0];
      const k = 36 / size;
      for (let i = 0; i < k; i++) { const g = batchSlope(w, h.points, deal()); sum = [sum[0] + g[0] / k, sum[1] + g[1] / k]; }
      const full = h.grad(w);
      close(sum[0], full[0], 1e-9); close(sum[1], full[1], 1e-9);
    }
  });
  it("a batch of all 36 is exactly the whole litter's slope (no noise at all)", () => {
    const h = HILLS.centered, w = [600, 40];
    const g = batchSlope(w, h.points, dealer(36, 36, seeded(5))());
    const full = h.grad(w);
    close(g[0], full[0], 1e-9); close(g[1], full[1], 1e-9);
  });
});

describe("measure.js", () => {
  it("standardizing gives ages with average 0 and spread 1", () => {
    const r = ruler(WEIGH_INS.map((p) => p.age), { center: true, scale: true });
    const z = WEIGH_INS.map((p) => r.measure(p.age));
    close(z.reduce((s, x) => s + x, 0) / z.length, 0, 1e-12);
    close(Math.sqrt(z.reduce((s, x) => s + x * x, 0) / z.length), 1, 1e-12);
    expect(r.from).toBe(8);
    close(r.unit, Math.sqrt(20 / 3), 1e-12); // about 2.58 weeks
  });
});
