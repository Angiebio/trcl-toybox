// tests/plane.test.js · the plane widget's engines and geometry: every promise the toys lean on.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Philosophical: three toys will say "the perceptron always settles when a line exists", "it
// never settles when none does", "no line can do this", "a hidden layer with no bend is still a
// line". Each sentence is a claim about code, and each claim is tested here against the code.

import { describe, expect, it } from "vitest";
import * as P from "../src/widgets/plane/perceptron.js";
import * as N from "../src/widgets/plane/mlp.js";
import { bestLine, bestPinned, lineMistakes, separable, clip, widestGap } from "../src/widgets/plane/lines.js";
import { halfPlane, contour, toSvg, fromSvg, clampPt, BOX } from "../src/widgets/plane/geometry.js";
import { perceptronModel, mlpModel, lossOf } from "../src/widgets/plane/models.js";

const pt = (x, y, c) => ({ x: [x, y], c });
const area = (poly) => Math.abs(poly.reduce((s, p, i) => {
  const q = poly[(i + 1) % poly.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0)) / 2;
const randomPoints = (rnd, n, grid = false) => Array.from({ length: n }, () => ({
  x: grid ? [Math.round(rnd() * 4) / 4, Math.round(rnd() * 4) / 4] : [rnd(), rnd()],
  c: rnd() < 0.5 ? 1 : 0,
}));

describe("the perceptron rule (perceptron.js)", () => {
  it("changes nothing when the point is on its own side", () => {
    const line = { w: [1, 0], b: -0.5, bias: true };
    expect(P.learn(line, pt(0.9, 0.2, 1), 0.5)).toBe(false);
    expect(line).toEqual({ w: [1, 0], b: -0.5, bias: true });
  });
  it("nudges by rate × answer × feature when wrong, bias included", () => {
    const line = { w: [1, 0], b: -0.5, bias: true };
    expect(P.learn(line, pt(0.9, 0.2, 0), 0.5)).toBe(true); // a not-toy on the toy side
    expect(line.w[0]).toBeCloseTo(1 - 0.45, 12);
    expect(line.w[1]).toBeCloseTo(-0.1, 12);
    expect(line.b).toBeCloseTo(-1, 12);
  });
  it("with no bias, the mood never moves", () => {
    const line = { w: [0, 1], b: 0, bias: false };
    expect(P.learn(line, pt(0.9, 0.2, 0), 1)).toBe(true); // a not-toy on the toy side
    expect(line.b).toBe(0);
    expect(line.w[0]).toBeCloseTo(-0.9, 12);
    expect(line.w[1]).toBeCloseTo(0.8, 12);
  });
  it("counts a point exactly on the line as wrong, for either class (and keeps ties exact)", () => {
    const line = { w: [1, -1], b: 0, bias: true };
    expect(P.isWrong(line, pt(0.3, 0.3, 1))).toBe(true);
    expect(P.isWrong(line, pt(0.3, 0.3, 0))).toBe(true);
    expect(P.score({ w: [1, -1], b: 0.1 }, [0.8, 0.9])).toBe(0); // 0.8 − 0.9 + 0.1 in floating point
  });
  it("settles on any separable set, within Novikoff's bound (R/γ)² from zero", () => {
    const rnd = N.seeded(7);
    let tried = 0;
    for (let k = 0; k < 400 && tried < 60; k++) {
      const pts = randomPoints(rnd, 4 + Math.floor(rnd() * 10));
      const best = bestLine(pts);
      if (best.mistakes !== 0) continue;
      tried++;
      // any separating line gives a (loose) bound: n ≤ R²‖y‖²/θ² with augmented inputs (x, 1)
      const y = [...best.line.w, best.line.b];
      const theta = Math.min(...pts.map((p) => (p.c === 1 ? 1 : -1) * (y[0] * p.x[0] + y[1] * p.x[1] + y[2])));
      const R2 = Math.max(...pts.map((p) => p.x[0] ** 2 + p.x[1] ** 2 + 1));
      const bound = (R2 * (y[0] ** 2 + y[1] ** 2 + y[2] ** 2)) / theta ** 2;
      const line = { w: [0, 0], b: 0, bias: true };
      let nudges = 0, clean = false;
      for (let r = 0; r < 100000 && !clean; r++) { const n = P.pass(line, pts, 1); nudges += n; clean = n === 0; }
      expect(clean).toBe(true);
      expect(nudges).toBeLessThanOrEqual(bound + 1e-6);
      expect(P.mistakes(line, pts)).toBe(0);
    }
    expect(tried).toBeGreaterThanOrEqual(40);
  });
  it("never settles when no line can split the points, and its numbers stay bounded", () => {
    const xor = [pt(0.1, 0.1, 0), pt(0.9, 0.9, 0), pt(0.1, 0.9, 1), pt(0.9, 0.1, 1)];
    const line = { w: [0.2, -0.3], b: 0.1, bias: true };
    let biggest = 0;
    for (let r = 0; r < 10000; r++) {
      expect(P.pass(line, xor, 0.5)).toBeGreaterThan(0); // every round finds a mistake
      biggest = Math.max(biggest, Math.abs(line.w[0]), Math.abs(line.w[1]), Math.abs(line.b));
    }
    expect(biggest).toBeLessThan(10);
  });
});

describe("the best any line can do (lines.js)", () => {
  it("its witness line makes exactly the count it claims, and no random line beats it", () => {
    const rnd = N.seeded(42);
    for (let trial = 0; trial < 160; trial++) {
      const pts = randomPoints(rnd, 3 + Math.floor(rnd() * 9), trial % 3 === 0); // grid: repeats and collinear points
      const B = bestLine(pts), Q = bestPinned(pts);
      expect(lineMistakes(B.line.w, B.line.b, pts)).toBe(B.mistakes);
      expect(lineMistakes(Q.line.w, Q.line.b, pts)).toBe(Q.mistakes);
      expect(Q.line.b).toBe(0);
      let free = Infinity, pinned = Infinity;
      for (let k = 0; k < 1500; k++) {
        const a = rnd() * 2 * Math.PI, w = [Math.cos(a), Math.sin(a)];
        free = Math.min(free, lineMistakes(w, rnd() * 3 - 1.5, pts));
        pinned = Math.min(pinned, lineMistakes(w, 0, pts));
      }
      expect(free).toBeGreaterThanOrEqual(B.mistakes);
      expect(pinned).toBeGreaterThanOrEqual(Q.mistakes);
      expect(Q.mistakes).toBeGreaterThanOrEqual(B.mistakes); // a pinned line is still a line
    }
  });
  it("knows XOR can't be split: the best line misses one corner", () => {
    const xor = [pt(0, 0, 0), pt(1, 1, 0), pt(0, 1, 1), pt(1, 0, 1)];
    expect(separable(xor)).toBe(false);
    expect(bestLine(xor).mistakes).toBe(1);
  });
  it("two different labels on one spot can never both be right", () => {
    expect(bestLine([pt(0.5, 0.5, 1), pt(0.5, 0.5, 0)]).mistakes).toBe(1);
  });
  it("handles points in a row (Gemini's worry): two different points split; toy–not–toy in a row can't", () => {
    expect(bestLine([pt(0.2, 0.2, 1), pt(0.8, 0.8, 0)]).mistakes).toBe(0);
    expect(bestLine([pt(0.2, 0.2, 1), pt(0.5, 0.5, 0), pt(0.8, 0.8, 1)]).mistakes).toBe(1);
    expect(bestLine([pt(0.2, 0.2, 1), pt(0.5, 0.5, 1), pt(0.8, 0.8, 0)]).mistakes).toBe(0);
  });
  it("the widest street: exact for two points, never beaten by any line, and nearly reached by the best", () => {
    expect(widestGap([pt(0.2, 0.2, 1), pt(0.5, 0.6, 0)])).toBeCloseTo(0.5, 12);
    expect(widestGap([pt(0.2, 0.2, 1)])).toBeNull();
    expect(widestGap([pt(0, 0, 0), pt(1, 1, 0), pt(0, 1, 1), pt(1, 0, 1)])).toBe(0);
    const rnd = N.seeded(21);
    let checked = 0;
    for (let trial = 0; trial < 300 && checked < 25; trial++) {
      const pts = randomPoints(rnd, 4 + Math.floor(rnd() * 6));
      const g = widestGap(pts);
      if (!g) continue;
      checked++;
      // for a direction u the best street is (min over toys of u·x − max over not-toys of u·x), either way round
      let widest = 0;
      for (let k = 0; k < 20000; k++) {
        const a = (2 * Math.PI * k) / 20000, u = [Math.cos(a), Math.sin(a)];
        const ups = pts.filter((p) => p.c === 1).map((p) => u[0] * p.x[0] + u[1] * p.x[1]);
        const downs = pts.filter((p) => p.c !== 1).map((p) => u[0] * p.x[0] + u[1] * p.x[1]);
        widest = Math.max(widest, Math.min(...ups) - Math.max(...downs));
      }
      expect(widest).toBeLessThanOrEqual(g + 1e-9);
      expect(widest).toBeGreaterThan(g - 1e-3);
    }
    expect(checked).toBeGreaterThanOrEqual(15);
  });
  it("a point on the origin is always wrong for a pinned line", () => {
    expect(bestPinned([pt(0, 0, 1)]).mistakes).toBe(1);
    expect(bestPinned([pt(0.5, 0.2, 1), pt(0.2, 0.5, 0)]).mistakes).toBe(0);
  });
  it("clips a line to the map, ordered so its left normal is the positive side", () => {
    expect(clip([0, 1], -0.5)).toEqual([[0, 0.5], [1, 0.5]]);
    expect(clip([0, -1], 0.5)).toEqual([[1, 0.5], [0, 0.5]]);
    expect(clip([1, 1], 5)).toBeNull();
    expect(clip([0, 0], 1)).toBeNull();
  });
});

describe("the map's geometry (geometry.js)", () => {
  it("data and SVG coordinates round-trip, with up as up", () => {
    const [sx, sy] = toSvg([0.25, 0.75]);
    expect(sx).toBeCloseTo(BOX.left + 0.25 * BOX.size, 9);
    expect(sy).toBeLessThan(toSvg([0.25, 0.25])[1]);
    const back = fromSvg([sx, sy]);
    expect(back[0]).toBeCloseTo(0.25, 9);
    expect(back[1]).toBeCloseTo(0.75, 9);
  });
  it("keeps points a hair inside the map", () => {
    expect(clampPt([-1, 2])).toEqual([0.02, 0.98]);
  });
  it("the two half-planes of any line tile the map", () => {
    const rnd = N.seeded(3);
    for (let k = 0; k < 200; k++) {
      const w = [rnd() * 2 - 1, rnd() * 2 - 1], b = rnd() * 2 - 1;
      const a1 = halfPlane(w, b, 1), a0 = halfPlane(w, b, 0);
      expect((a1.length >= 3 ? area(a1) : 0) + (a0.length >= 3 ? area(a0) : 0)).toBeCloseTo(1, 9);
    }
  });
  it("marching squares finds a straight boundary where it is", () => {
    const n = 20, field = [];
    for (let j = 0; j <= n; j++) field.push(Array.from({ length: n + 1 }, (_, i) => i / n - 0.37));
    const segs = contour(field, n);
    expect(segs.length).toBe(n);
    for (const [x0, , x1] of segs) { expect(x0).toBeCloseTo(0.37, 9); expect(x1).toBeCloseTo(0.37, 9); }
  });
});

describe("the tiny network (mlp.js)", () => {
  it("the same seed gives the same start; different seeds differ", () => {
    expect(N.makeNet({ seed: 5 })).toEqual(N.makeNet({ seed: 5 }));
    expect(N.makeNet({ seed: 5 })).not.toEqual(N.makeNet({ seed: 6 }));
  });
  it("fails loudly on an unknown bend", () => {
    expect(() => N.makeNet({ bend: "wobble" })).toThrow(/wobble/);
  });
  it("its gradient matches a numerical derivative (the blame is passed back correctly)", () => {
    const pts = [pt(0.1, 0.2, 0), pt(0.8, 0.3, 1), pt(0.4, 0.9, 1), pt(0.7, 0.7, 0)];
    // every weight, as a path into the network: ["units", i, "w", k], ["units", i, "b"], ["v", i], ["c"]
    const paths = (net) => [
      ...net.units.flatMap((_, i) => [["units", i, "w", 0], ["units", i, "w", 1], ["units", i, "b"]]),
      ...net.v.map((_, i) => ["v", i]),
      ["c"],
    ];
    const get = (o, path) => path.reduce((a, k) => a[k], o);
    const set = (o, path, v) => { const last = path[path.length - 1]; get(o, path.slice(0, -1))[last] = v; };
    for (const bend of ["tanh", "none"]) {
      const net = N.makeNet({ hidden: 3, bend, seed: 11 });
      const after = structuredClone(net);
      N.step(after, pts, 1); // with rate 1, each weight moves by exactly −(its gradient)
      const h = 1e-6;
      for (const path of paths(net)) {
        const keep = get(net, path);
        set(net, path, keep + h); const up = lossOf(net, pts);
        set(net, path, keep - h); const down = lossOf(net, pts);
        set(net, path, keep);
        expect(keep - get(after, path)).toBeCloseTo((up - down) / (2 * h), 5);
      }
    }
  });
  it("with no bend, the whole network is one line: v·(Wx + b) + c = (vW)x + (v·b + c)", () => {
    const net = N.makeNet({ hidden: 3, bend: "none", seed: 9 });
    const w = [0, 1].map((k) => net.units.reduce((s, u, i) => s + net.v[i] * u.w[k], 0));
    const b = net.units.reduce((s, u, i) => s + net.v[i] * u.b, net.c);
    const rnd = N.seeded(1);
    for (let k = 0; k < 50; k++) {
      const x = [rnd(), rnd()];
      expect(N.run(net, x).z).toBeCloseTo(w[0] * x[0] + w[1] * x[1] + b, 12);
    }
  });
  it("steps downhill: the loss falls over training on an easy problem", () => {
    const pts = [pt(0.1, 0.1, 0), pt(0.2, 0.3, 0), pt(0.8, 0.9, 1), pt(0.9, 0.7, 1)];
    const net = N.makeNet({ hidden: 2, seed: 3 });
    const first = N.step(net, pts, 1);
    for (let t = 0; t < 300; t++) N.step(net, pts, 1);
    expect(lossOf(net, pts)).toBeLessThan(first / 4);
    expect(N.mistakes(net, pts)).toBe(0);
  });
});

describe("the model adapters (models.js)", () => {
  const four = [pt(0.2, 0.2, 0), pt(0.3, 0.7, 0), pt(0.8, 0.3, 1), pt(0.7, 0.8, 1)];
  it("the perceptron adapter checks one point per beat, round and round, and knows when it's done", () => {
    const m = perceptronModel({ start: { w: [0, 1], b: -0.5 }, rate: 0.5 });
    let beats = 0;
    while (!m.done(four) && beats < 10000) { m.tick(four); beats++; }
    expect(m.done(four)).toBe(true);
    expect(m.mistakes(four)).toBe(0);
    expect(m.checks).toBe(beats);
    expect(m.focus).toBeGreaterThanOrEqual(0);
    m.onPoints([...four, pt(0.75, 0.25, 0)]);
    expect(m.done([...four, pt(0.75, 0.25, 0)])).toBe(false); // new points: prove it again
  });
  it("its hand line respects the pin (no bias: b stays 0)", () => {
    const m = perceptronModel({ start: { w: [1, -1], b: 0 }, bias: false });
    expect(m.pinned).toBe(true);
    m.setLine({ w: [1, 2], b: 0.7 });
    expect(m.line().b).toBe(0);
    m.bias = true;
    m.setLine({ w: [1, 2], b: 0.7 });
    expect(m.line().b).toBe(0.7);
  });
  it("the network adapter is done only when every point is right and the loss is low", () => {
    const m = mlpModel({ hidden: 2, bend: "tanh", seed: 3 });
    expect(m.done(four)).toBe(false);
    for (let t = 0; t < 3000 && !m.done(four); t++) m.tick(four);
    expect(m.done(four)).toBe(true);
    expect(m.overlays()).toHaveLength(2);
  });
});
