// tests/landscape-ch4.test.js · the landscape widget's Chapter 4 parts: the made-up hills, the six
// racers, the hill handed to an optimizer, and curveAt.
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: three toys stand on these hills. A slope written by hand is a promise, so each one
// answers to a numerical slope; each racer answers to its own paper's formula on a hill small
// enough to work out by hand.

import { describe, expect, it } from "vitest";
import { cliffHill, roundBowl, longValley, linedUp, plateau, bumpyHill, doubleDip, softValley, loopHill } from "../src/widgets/landscape/hills.js";
import { plain, momentum, nesterov, adagrad, rmsprop, adam } from "../src/widgets/landscape/optimizers.js";
import { createWalker } from "../src/widgets/landscape/walker.js";
import { numGrad, numHess, curveAt, eig2 } from "../src/widgets/landscape/surface.js";

const close = (a, b, tol) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol);
const HILLS = { cliff: cliffHill(), round: roundBowl(), valley: longValley(), lined: linedUp(), plateau: plateau(), bumpy: bumpyHill(), dip: doubleDip(), soft: softValley() };

// spots spread over a window, nudged off any grid line
const spots = (h, n = 7) => {
  const { x: [x0, x1], y: [y0, y1] } = h.window, out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push([x0 + ((x1 - x0) * (i + 0.37)) / n, y0 + ((y1 - y0) * (j + 0.61)) / n]);
  return out;
};

describe("every made-up hill's slope is right (analytic vs numerical)", () => {
  for (const [k, h] of Object.entries(HILLS)) {
    it(`${k}: grad() matches a central difference everywhere on the map`, () => {
      for (const w of spots(h)) {
        const a = h.grad(w), n = numGrad(h.loss, w, 1e-5);
        const scale = 1 + Math.hypot(a[0], a[1]);
        close(a[0], n[0], 1e-5 * scale); close(a[1], n[1], 1e-5 * scale);
      }
    });
    it(`${k}: is flat at its goal, the goal sits at the floor, and the paw print is on the map, off the cushion`, () => {
      const g = h.grad(h.goal);
      close(g[0], 0, 1e-9); close(g[1], 0, 1e-9);
      close(h.loss(h.goal), h.floor, 1e-9);
      const { x, y } = h.window;
      expect(x[1] - x[0]).toBeCloseTo(y[1] - y[0], 12); // square, so a round bowl looks round
      expect(h.start[0]).toBeGreaterThan(x[0]); expect(h.start[0]).toBeLessThan(x[1]);
      expect(h.start[1]).toBeGreaterThan(y[0]); expect(h.start[1]).toBeLessThan(y[1]);
      expect(h.loss(h.start)).toBeGreaterThan(h.ring);
      expect(h.about).toMatch(/made-up hill for teaching/);
    });
  }
  for (const k of ["round", "valley", "lined", "dip", "soft"]) {
    it(`${k}: its curvature (hess) matches a numerical one`, () => {
      const h = HILLS[k];
      for (const w of spots(h, 4)) {
        const H = curveAt(h, w), N = numHess(h.grad, w, 1e-4);
        for (const [i, j] of [[0, 0], [0, 1], [1, 1]]) close(H[i][j], N[i][j], 1e-5 * (1 + Math.abs(N[i][j])));
      }
    });
  }
});

describe("the cliff (Toy 4.3)", () => {
  const h = HILLS.cliff;
  it("is a gentle plateau, a face about 45 times steeper, and a valley", () => {
    expect(h.faceSteepness).toBe(45);
    expect(h.part(h.start)).toBe("plateau");
    expect(h.part(h.goal)).toBe("valley");
    const plateauSlope = Math.hypot(...h.grad(h.start));
    expect(plateauSlope).toBeLessThan(2);
    // the steepest spot on the face, found by walking straight across it
    let steepest = 0;
    for (let k = 0; k <= 400; k++) {
      const w = [h.start[0] + (h.goal[0] - h.start[0]) * (k / 400), h.start[1] + (h.goal[1] - h.start[1]) * (k / 400)];
      steepest = Math.max(steepest, Math.hypot(...h.grad(w)));
    }
    expect(steepest).toBeGreaterThan(40);
    expect(steepest).toBeLessThan(47);
  });
  it("the plateau is high ground and the cushion is low: the drop is 30", () => {
    expect(h.loss(h.start)).toBeGreaterThan(30);
    expect(h.loss(h.goal)).toBe(0);
  });
});

describe("the race hills (Toy 4.6)", () => {
  it("the long valley and the lined-up valley are the same shape, turned: curvatures 4 and 0.04", () => {
    for (const h of [HILLS.valley, HILLS.lined]) {
      const e = eig2(h.hess);
      close(e.lmax, 4, 1e-9); close(e.lmin, 0.04, 1e-9);
    }
    // lined up: steep in setting 2, gentle in setting 1
    close(HILLS.lined.hess[0][0], 0.04, 1e-12); close(HILLS.lined.hess[1][1], 4, 1e-12);
    expect(Math.abs(HILLS.valley.hess[0][1])).toBeGreaterThan(1); // the slant couples the settings
  });
  it("the plateau is so flat at the paw print that the slope there is under 0.0001", () => {
    expect(Math.hypot(...HILLS.plateau.grad(HILLS.plateau.start))).toBeLessThan(1e-4);
  });
  it("the bumpy hill's dip is a real low spot: flat, curved up both ways, and higher than the cushion", () => {
    const h = HILLS.bumpy;
    // settle into the dip with tiny plain steps from its own middle
    let w = [...h.dipNear];
    for (let k = 0; k < 4000; k++) { const g = h.grad(w); w = [w[0] - 0.02 * g[0], w[1] - 0.02 * g[1]]; }
    const g = h.grad(w);
    close(g[0], 0, 1e-8); close(g[1], 0, 1e-8);
    const e = eig2(numHess(h.grad, w, 1e-4));
    expect(e.lmin).toBeGreaterThan(0);
    expect(h.loss(w)).toBeGreaterThan(10 * h.ring);
  });
});

describe("Newton's hills (Toy 4.7)", () => {
  it("the double dip has two dips at (0, ±1) and a pass at (0, 0) that curves up one way and down the other", () => {
    const h = HILLS.dip;
    for (const d of h.dips) { const g = h.grad(d); close(g[0], 0, 1e-12); close(g[1], 0, 1e-12); expect(h.loss(d)).toBe(0); }
    const H = h.hess(h.saddle);
    expect(H[0][0]).toBeGreaterThan(0); expect(H[1][1]).toBeLessThan(0);
    expect(h.loss(h.saddle)).toBe(1);
    expect(h.dome([0, 0.5])).toBe(true); expect(h.dome([0, 0.6])).toBe(false); // the band is |y| < 1/√3 ≈ 0.577
  });
  it("the soft valley is a bowl near the bottom and nearly straight far out", () => {
    const h = HILLS.soft;
    close(h.hess([0, 0])[0][0], 1, 1e-12);
    expect(h.hess([3, 0])[0][0]).toBeLessThan(0.01);
    close(h.grad([3, 0])[0], Math.tanh(3), 1e-12);
    expect(Number.isFinite(h.loss([800, -800]))).toBe(true); // log cosh written so it never overflows
  });
});

describe("a real cliff: Pascanu, Mikolov & Bengio's one-neuron loop", () => {
  const h = loopHill();
  it("its slope matches a numerical one away from the wall", () => {
    for (const w of [[5.2, -2.0], [4.6, -2.2], [5.0, -2.8]]) {
      const a = h.grad(w), n = numGrad(h.loss, w, 1e-6);
      close(a[0], n[0], 1e-4 * (1 + Math.abs(a[0]))); close(a[1], n[1], 1e-4 * (1 + Math.abs(a[1])));
    }
  });
  it("has a wall: the steepest spot on a 100 × 100 grid is over 1,000 times the typical steepness", () => {
    const vals = [];
    for (let i = 0; i <= 100; i++) for (let j = 0; j <= 100; j++) vals.push(Math.hypot(...h.grad([4.4 + i / 100, -2.9 + j / 100])));
    vals.sort((a, b) => a - b);
    expect(vals.at(-1) / vals[Math.floor(vals.length / 2)]).toBeGreaterThan(1000);
  });
  it("is a plateau of high error on one side and near-zero error on the other", () => {
    expect(h.loss([4.5, -2.85])).toBeGreaterThan(0.25); // low w, low b: the loop falls to the low answer
    expect(h.loss([4.66, -2.4])).toBeLessThan(1e-3);     // the valley floor beside the wall
  });
});

describe("the six racers (optimizers.js)", () => {
  const H = { loss: ([x, y]) => 0.5 * (x * x + 4 * y * y), grad: ([x, y]) => [x, 4 * y], window: { x: [-9, 9], y: [-9, 9] } };
  const ctx = { slope: H.grad, curve: () => [[1, 0], [0, 4]] };
  const first = (opt, w = [2, 1]) => opt.next(w, H.grad(w), opt.init(w), 0, ctx);
  it("plain: one step is learning rate × slope, straight downhill", () => {
    expect(first(plain({ rate: 0.1 })).w).toEqual([2 - 0.2, 1 - 0.4]);
  });
  it("momentum: speed = keep × old speed − rate × slope; position += speed", () => {
    const o = momentum({ rate: 0.1, keep: 0.9 });
    let s = o.init(), w = [2, 1];
    const r1 = o.next(w, H.grad(w), s, 0, ctx);
    close(r1.state.v[0], -0.2, 1e-12);
    const r2 = o.next(r1.w, H.grad(r1.w), r1.state, 1, ctx);
    close(r2.state.v[0], 0.9 * -0.2 - 0.1 * r1.w[0], 1e-12);
  });
  it("Nesterov feels the slope where coasting would land; with keep = 0 it's plain gradient descent", () => {
    const o = nesterov({ rate: 0.1, keep: 0.9 });
    const r1 = o.next([2, 1], H.grad([2, 1]), o.init(), 0, ctx);
    const ahead = [r1.w[0] + 0.9 * r1.state.v[0], r1.w[1] + 0.9 * r1.state.v[1]];
    const r2 = o.next(r1.w, H.grad(r1.w), r1.state, 1, ctx);
    close(r2.state.v[0], 0.9 * r1.state.v[0] - 0.1 * H.grad(ahead)[0], 1e-12);
    const n0 = nesterov({ rate: 0.1, keep: 0 }), p = plain({ rate: 0.1 });
    expect(first(n0).w).toEqual(first(p).w);
  });
  it("AdaGrad: the first step is the learning rate in each setting, and steps shrink on a steady slope", () => {
    const o = adagrad({ rate: 0.3 });
    const r = first(o);
    close(r.w[0], 2 - 0.3, 1e-7); close(r.w[1], 1 - 0.3, 1e-7);
    const ramp = { grad: () => [1, 1] };
    let s = o.init(), w = [0, 0], last = Infinity;
    for (let t = 0; t < 20; t++) { const q = o.next(w, ramp.grad(), s, t, ctx); const len = Math.abs(q.w[0] - w[0]); expect(len).toBeLessThan(last); last = len; s = q.state; w = q.w; }
    close(last, 0.3 / Math.sqrt(20), 1e-6);
  });
  it("RMSProp: 90% old, 10% new; its first step is rate ÷ √0.1 (no correction for starting at zero)", () => {
    const r = first(rmsprop({ rate: 0.1 }));
    close(2 - r.w[0], 0.1 / Math.sqrt(0.1), 1e-6);
    close(r.state.avg[1], 0.1 * 16, 1e-12);
  });
  it("Adam: the first step is the learning rate in each setting (Kingma & Ba's bias correction), whatever the slope's size", () => {
    for (const k of [0.001, 1, 1000]) {
      const o = adam({ rate: 0.1 });
      const w = [2, 1], r = o.next(w, [k * 2, k * 4], o.init(), 0, ctx);
      close(w[0] - r.w[0], 0.1, 1e-6); close(w[1] - r.w[1], 0.1, 1e-6);
    }
  });
  it("Adam takes the same walk on a hill made 100 times steeper (its steps don't care about the slope's scale)", () => {
    const steep = { ...H, loss: (w) => 100 * H.loss(w), grad: (w) => H.grad(w).map((g) => 100 * g) };
    const a = createWalker({ surface: H, start: [2, 1], optimizer: adam({ rate: 0.1 }), maxSteps: 30, stopOnArrival: false }).run();
    const b = createWalker({ surface: steep, start: [2, 1], optimizer: adam({ rate: 0.1 }), maxSteps: 30, stopOnArrival: false }).run();
    for (let t = 0; t <= 30; t++) { close(a.path[t][0], b.path[t][0], 1e-6); close(a.path[t][1], b.path[t][1], 1e-6); }
  });
  it("every racer reaches the bottom of a gentle bowl", () => {
    for (const o of [plain({ rate: 0.2 }), momentum({ rate: 0.05 }), nesterov({ rate: 0.05 }), adagrad({ rate: 0.5 }), rmsprop({ rate: 0.02 }), adam({ rate: 0.05 })]) {
      const wk = createWalker({ surface: H, start: [2, 1], optimizer: o, ring: 1e-3, maxSteps: 2000 }).run();
      expect(wk.status, o.name).toBe("arrived");
    }
  });
});

describe("the walker hands the hill to an optimizer (v0.2)", () => {
  it("an optimizer can ask the slope anywhere and the curvature where it stands", () => {
    const seen = [];
    const spy = { name: "spy", init: () => ({}), next: (w, g, s, t, hill) => { seen.push([hill.slope([0, 2]), hill.curve(w)]); return { w, state: s, note: "kept" }; } };
    const h = HILLS.dip;
    const wk = createWalker({ surface: h, start: [1, 0.5], optimizer: spy, maxSteps: 1, stopOnArrival: false });
    wk.step();
    expect(seen[0][0]).toEqual(h.grad([0, 2]));
    expect(seen[0][1]).toEqual(h.hess([1, 0.5]));
    expect(wk.strides[0].note).toBe("kept");
  });
  it("curveAt: a bowl's fixed matrix, a hill's own hess(w), or a numerical one", () => {
    expect(curveAt(HILLS.round, [1, 1])).toBe(HILLS.round.hess);
    expect(curveAt(HILLS.dip, [0, 0])).toEqual([[2, 0], [0, -4]]);
    const n = curveAt(HILLS.cliff, [0, 3]); // no hess offered: a central difference of the slope
    close(n[0][0], numHess(HILLS.cliff.grad, [0, 3])[0][0], 1e-12);
  });
});
