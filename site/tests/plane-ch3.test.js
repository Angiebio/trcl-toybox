// tests/plane-ch3.test.js · the plane widget's Chapter 3 engines: four line-drawers, softmax,
// the multiclass perceptron and the linear autoencoder, plus the geometry they draw with.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Philosophical: "the SVM ignores that point", "least squares chases it", "the autoencoder finds
// Pearson's line" are claims about code. Each solver is checked against its own optimality
// conditions (not against a picture that looks right), and against an independent answer where
// one exists: the exact widest street from lines.js, PCA from an eigenvector.

import { describe, expect, it } from "vitest";
import * as Lin from "../src/widgets/plane/linear.js";
import * as SM from "../src/widgets/plane/softmax.js";
import * as AE from "../src/widgets/plane/autoencoder.js";
import { seeded } from "../src/widgets/plane/mlp.js";
import { bestLine, widestGap } from "../src/widgets/plane/lines.js";
import { clipPoly, hull, insideHull } from "../src/widgets/plane/geometry.js";
import { fourLinesModel, softmaxModel, mcPerceptronModel, autoencoderModel, territories, borders, TEACHERS } from "../src/widgets/plane/models.js";

const pt = (x, y, c) => ({ x: [x, y], c });
const area = (poly) => Math.abs(poly.reduce((s, p, i) => {
  const q = poly[(i + 1) % poly.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0)) / 2;
const randomPoints = (rnd, n) => Array.from({ length: n }, () => ({ x: [rnd(), rnd()], c: rnd() < 0.5 ? 1 : 0 }));
// a tidy separable world (the shape of Toy 3.1's)
const TIDY = [
  pt(0.62, 0.34, 1), pt(0.66, 0.52, 1), pt(0.72, 0.40, 1), pt(0.54, 0.28, 1), pt(0.60, 0.46, 1), pt(0.78, 0.50, 1),
  pt(0.34, 0.42, 0), pt(0.42, 0.62, 0), pt(0.34, 0.72, 0), pt(0.28, 0.56, 0), pt(0.24, 0.44, 0), pt(0.44, 0.52, 0),
];
const lsLoss = (l, pts) => pts.reduce((s, p) => s + Lin.ouch.squares(Lin.margin(l, p)), 0);
const logLoss = (l, pts, lam) => pts.reduce((s, p) => s + Lin.ouch.log(Lin.margin(l, p)), 0) + (lam / 2) * (l.w[0] ** 2 + l.w[1] ** 2);
const svmLoss = (l, pts, C) => (l.w[0] ** 2 + l.w[1] ** 2) / 2 + C * pts.reduce((s, p) => s + Lin.ouch.hinge(Lin.margin(l, p)), 0);
const nudge = (l, rnd, h) => ({ w: [l.w[0] + h * (rnd() - 0.5), l.w[1] + h * (rnd() - 0.5)], b: l.b + h * (rnd() - 0.5) });

describe("the four ouches and tugs (linear.js)", () => {
  it("match the table the page prints, margin by margin", () => {
    // margin: [perceptron, squares, hinge, log]
    const table = { "-1": [1, 4, 2, 1.3133], 0: [0, 1, 1, 0.6931], 1: [0, 0, 0, 0.3133], 3: [0, 4, 0, 0.0486] };
    for (const [m, [p, s, h, l]] of Object.entries(table)) {
      expect(Lin.ouch.perceptron(+m)).toBe(p);
      expect(Lin.ouch.squares(+m)).toBe(s);
      expect(Lin.ouch.hinge(+m)).toBe(h);
      expect(Lin.ouch.log(+m)).toBeCloseTo(l, 4);
    }
    expect(Lin.ouch.log(-800)).toBeCloseTo(800, 9); // no overflow far on the wrong side
  });
  it("each tug is the slope of its ouch (a numerical derivative agrees)", () => {
    for (const m of [-2.3, -0.4, 0.5, 1.7, 4]) {
      const d = (f) => Math.abs((f(m + 1e-6) - f(m - 1e-6)) / 2e-6);
      expect(Lin.tug.squares(m)).toBeCloseTo(d(Lin.ouch.squares), 5);
      expect(Lin.tug.log(m)).toBeCloseTo(d(Lin.ouch.log), 5);
      expect(Lin.tug.perceptron(m)).toBeCloseTo(d(Lin.ouch.perceptron), 5);
    }
  });
  it("past a margin of 1, the hinge ignores a point, log loss nearly does, and squares grows", () => {
    for (const m of [2, 3, 5, 10]) {
      expect(Lin.ouch.hinge(m)).toBe(0);
      expect(Lin.ouch.log(m)).toBeLessThan(Lin.ouch.log(1));
      expect(Lin.ouch.squares(m)).toBeGreaterThan(Lin.ouch.squares(m - 0.5));
    }
  });
});

describe("least squares (linear.js)", () => {
  it("is at the bottom: its slope is zero (Σ(y − s)·x = 0, Σ(y − s) = 0) and nudges only raise the ouch", () => {
    const rnd = seeded(5);
    for (let k = 0; k < 30; k++) {
      const pts = randomPoints(rnd, 4 + Math.floor(rnd() * 12));
      const l = Lin.leastSquares(pts);
      const r = pts.map((p) => Lin.sign(p) - Lin.score(l, p.x));
      expect(Math.abs(r.reduce((s, v) => s + v, 0))).toBeLessThan(1e-6);
      expect(Math.abs(r.reduce((s, v, i) => s + v * pts[i].x[0], 0))).toBeLessThan(1e-6);
      const best = lsLoss(l, pts);
      for (let j = 0; j < 40; j++) expect(lsLoss(nudge(l, rnd, 0.05), pts)).toBeGreaterThanOrEqual(best - 1e-9);
    }
  });
  it("a far point on the RIGHT side drags its line (Bishop's 'too correct')", () => {
    const base = Lin.leastSquares(TIDY);
    const far = Lin.leastSquares([...TIDY, pt(0.97, 0.03, 1)]);
    const dir = (l) => Math.atan2(l.w[1], l.w[0]);
    expect(Math.abs(dir(far) - dir(base)) + Math.abs(far.b / Math.hypot(...far.w) - base.b / Math.hypot(...base.w))).toBeGreaterThan(0.05);
  });
});

describe("logistic regression (linear.js)", () => {
  it("is at the bottom of its own ouch, penalty included, and stays finite on splittable points", () => {
    const rnd = seeded(8);
    for (const lam of [0.1, 1]) {
      for (const pts of [TIDY, randomPoints(rnd, 9), randomPoints(rnd, 14)]) {
        const l = Lin.logistic(pts, lam);
        const g = [lam * l.w[0], lam * l.w[1], 0];
        for (const p of pts) {
          const q = Lin.tug.log(Lin.margin(l, p)), y = Lin.sign(p);
          g[0] -= q * y * p.x[0]; g[1] -= q * y * p.x[1]; g[2] -= q * y;
        }
        for (const v of g) expect(Math.abs(v)).toBeLessThan(1e-8);
        const best = logLoss(l, pts, lam);
        for (let j = 0; j < 40; j++) expect(logLoss(nudge(l, rnd, 0.1), pts, lam)).toBeGreaterThanOrEqual(best - 1e-9);
        expect(Number.isFinite(Math.hypot(...l.w))).toBe(true);
      }
    }
    expect(Lin.logistic([pt(0.2, 0.2, 1)], 0.1)).toBeNull(); // one kind only: no line to find
  });
});

describe("the SVM (linear.js, SMO with the maximal violating pair)", () => {
  it("meets every optimality (KKT) condition, and no nudge beats it", () => {
    const rnd = seeded(13);
    for (const C of [1, 100]) {
      for (const pts of [TIDY, randomPoints(rnd, 8), randomPoints(rnd, 15), randomPoints(rnd, 20)]) {
        const s = Lin.svm(pts, C);
        if (!s) continue;
        const a = s.tugs.map((t) => t * C);
        expect(Math.abs(a.reduce((sum, v, i) => sum + v * Lin.sign(pts[i]), 0))).toBeLessThan(1e-6 * C);
        const w = [0, 1].map((k) => a.reduce((sum, v, i) => sum + v * Lin.sign(pts[i]) * pts[i].x[k], 0));
        expect(w[0]).toBeCloseTo(s.w[0], 9); expect(w[1]).toBeCloseTo(s.w[1], 9);
        pts.forEach((p, i) => {
          const m = Lin.margin(s, p);
          expect(a[i]).toBeGreaterThanOrEqual(0); expect(a[i]).toBeLessThanOrEqual(C);
          if (a[i] === 0) expect(m).toBeGreaterThan(1 - 1e-5);           // beyond the street: no tug
          else if (a[i] === C) expect(m).toBeLessThan(1 + 1e-5);         // in the street or wrong side: full tug
          else expect(Math.abs(m - 1)).toBeLessThan(1e-5);               // on an edge
        });
        const best = svmLoss(s, pts, C);
        for (let j = 0; j < 60; j++) expect(svmLoss(nudge(s, rnd, 0.02), pts, C)).toBeGreaterThanOrEqual(best - 1e-6 * Math.max(1, best));
      }
    }
  });
  it("on splittable points with a big C, its street is exactly the widest one (lines.js widestGap)", () => {
    const rnd = seeded(21);
    let checked = 0;
    for (let k = 0; k < 200 && checked < 20; k++) {
      const pts = randomPoints(rnd, 4 + Math.floor(rnd() * 8));
      const g = widestGap(pts);
      if (!g || g < 0.05) continue;
      checked++;
      const s = Lin.svm(pts, 1e6);
      expect(2 / Math.hypot(...s.w)).toBeCloseTo(g, 6);
    }
    expect(checked).toBeGreaterThanOrEqual(15);
    expect(2 / Math.hypot(...Lin.svm(TIDY, 100).w)).toBeCloseTo(widestGap(TIDY), 9);
  });
  it("a point beyond the street can move anywhere beyond it and the line doesn't budge", () => {
    const s0 = Lin.svm(TIDY, 100);
    const free = TIDY.map((p, i) => i).filter((i) => s0.tugs[i] === 0);
    expect(free.length).toBeGreaterThan(5);
    for (const i of free) {
      const moved = TIDY.map((p, j) => (j === i ? { ...p, x: p.c === 1 ? [0.97, 0.03] : [0.03, 0.97] } : p));
      const s1 = Lin.svm(moved, 100);
      expect(s1.w[0]).toBeCloseTo(s0.w[0], 7); expect(s1.w[1]).toBeCloseTo(s0.w[1], 7); expect(s1.b).toBeCloseTo(s0.b, 7);
    }
  });
});

describe("the perceptron, from zero (linear.js)", () => {
  it("settles on splittable points with no mistakes, and reports when it can't", () => {
    const p = Lin.perceptron(TIDY);
    expect(p.settled).toBe(true);
    expect(TIDY.filter((q) => Lin.margin(p, q) <= 0)).toHaveLength(0);
    const xor = [pt(0.1, 0.1, 0), pt(0.9, 0.9, 0), pt(0.1, 0.9, 1), pt(0.9, 0.1, 1)];
    expect(Lin.perceptron(xor, 200).settled).toBe(false);
  });
});

describe("the four-lines adapter (models.js)", () => {
  it("fits all four, swaps the teacher in focus, and draws each other line, the street and the halos", () => {
    const m = fourLinesModel({ C: 100, lambda: 0.1 });
    m.fit(TIDY);
    for (const t of TEACHERS) { m.teacher = t; expect(m.mistakes(TIDY)).toBe(0); expect(m.edgeClass).toBe(`t-${t}`); }
    expect(() => { m.teacher = "oracle"; }).toThrow(/oracle/);
    m.teacher = "svm"; m.street = true; m.tugs = true;
    const ov = m.overlays();
    expect(ov.filter((o) => o.kind === "line" && o.cls?.startsWith("teacher"))).toHaveLength(3);
    expect(ov.filter((o) => o.kind === "text" && o.text === "SVM")).toHaveLength(1); // the inked line's own label
    expect(ov.filter((o) => o.cls === "street")).toHaveLength(2);
    // the SVM's halos sit only on points with a tug (two support vectors here)
    expect(ov.filter((o) => o.kind === "dot").length).toBe(m.fits.svm.tugs.filter((t) => t > 0).length);
    m.teacher = "squares";
    expect(m.overlays().filter((o) => o.kind === "dot").length).toBe(TIDY.length); // least squares hears everyone
    expect(m.overlays().filter((o) => o.kind === "arrow").length).toBe(TIDY.filter((p) => Lin.margin(m.lineOf("squares"), p) > 1).length);
    expect(m.focus).toBe(-1); // never confuses the plane's judged-point marker
  });
  it("a perceptron that can't settle wanders one round at a time", () => {
    const m = fourLinesModel();
    const xor = [pt(0.1, 0.1, 0), pt(0.9, 0.9, 0), pt(0.1, 0.9, 1), pt(0.9, 0.1, 1)];
    m.fit(xor);
    expect(m.fits.perceptron.settled).toBe(false);
    const r = m.fits.perceptron.rounds;
    expect(m.wander(xor)).toBe(true);
    expect(m.fits.perceptron.rounds).toBe(r + 1);
  });
});

describe("softmax and its territories (softmax.js, models.js)", () => {
  const K3 = [pt(0.1, 0.1, 0), pt(0.2, 0.2, 0), pt(0.7, 0.2, 1), pt(0.8, 0.1, 1), pt(0.4, 0.8, 2), pt(0.6, 0.9, 2)];
  it("shares add to 1, keep the scores' order, and with two kinds are the sigmoid of the difference", () => {
    const rnd = seeded(2);
    for (let k = 0; k < 50; k++) {
      const s = [rnd() * 20 - 10, rnd() * 20 - 10, rnd() * 20 - 10];
      const q = SM.shares(s);
      expect(q.reduce((a, v) => a + v, 0)).toBeCloseTo(1, 12);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (s[i] > s[j]) expect(q[i]).toBeGreaterThan(q[j]);
      const [a, b] = [s[0], s[1]];
      expect(SM.shares([a, b])[0]).toBeCloseTo(1 / (1 + Math.exp(-(a - b))), 12);
    }
    expect(SM.shares([1000, 0, -1000])[0]).toBe(1); // no overflow
  });
  it("its gradient matches a numerical derivative of the average ouch (penalty included)", () => {
    const c = SM.makeClassifier(3);
    const rnd = seeded(4);
    c.w = c.w.map(() => [rnd() * 2 - 1, rnd() * 2 - 1]); c.b = c.b.map(() => rnd() - 0.5);
    const lam = 0.01;
    const J = (cc) => K3.reduce((s, p) => s + SM.ouch(cc, p), 0) / K3.length + (lam / 2) * cc.w.flat().reduce((s, v) => s + v * v, 0);
    const after = structuredClone(c);
    SM.step(after, K3, 1, lam); // rate 1: each number moves by exactly −(its slope)
    for (let k = 0; k < 3; k++) {
      for (const path of [["w", k, 0], ["w", k, 1], ["b", k]]) {
        const get = (o) => path.reduce((a, key) => a[key], o);
        const set = (o, v) => { const last = path[path.length - 1]; path.slice(0, -1).reduce((a, key) => a[key], o)[last] = v; };
        const keep = get(c), h = 1e-6;
        set(c, keep + h); const up = J(c); set(c, keep - h); const down = J(c); set(c, keep);
        expect(keep - get(after)).toBeCloseTo((up - down) / (2 * h), 6);
      }
    }
  });
  it("the territories tile the map, each one is where its kind's score wins, and borders are ties", () => {
    const m = softmaxModel();
    for (let t = 0; t < 50; t++) m.tick(K3);
    const regs = territories(m.c);
    expect(regs).toHaveLength(3);
    expect(regs.reduce((s, r) => s + area(r.poly), 0)).toBeCloseTo(1, 9);
    const rnd = seeded(6);
    for (let k = 0; k < 400; k++) {
      const x = [rnd(), rnd()];
      const win = SM.winner(m.c, x);
      const inside = regs.filter((r) => insideHull(hull(r.poly), x, -1e-12)).map((r) => r.c);
      expect(inside).toContain(win);
    }
    for (const [a, b] of borders(regs)) {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const s = SM.scores(m.c, mid).sort((u, v) => v - u);
      expect(s[0] - s[1]).toBeLessThan(1e-9); // the top two scores tie on a border
    }
    expect(territories(SM.makeClassifier(3))).toHaveLength(0); // all zeros: a dead heat, no territories yet
  });
  it("trains the easy world to every point right, and the model knows when it's done", () => {
    const m = softmaxModel();
    let t = 0;
    while (!m.done(K3) && t < 2000) { m.tick(K3); t++; }
    expect(m.done(K3)).toBe(true);
    expect(m.mistakes(K3)).toBe(0);
  });
  it("a point inside another kind's rubber band can't be right with the rest: training never fixes it", () => {
    // a nap point (0) inside the chase points' (1) rubber band
    const pts = [pt(0.6, 0.1, 1), pt(0.9, 0.1, 1), pt(0.75, 0.4, 1), pt(0.75, 0.2, 0), pt(0.1, 0.1, 0), pt(0.2, 0.3, 0), pt(0.4, 0.9, 2), pt(0.6, 0.85, 2)];
    expect(insideHull(hull(pts.filter((p) => p.c === 1).map((p) => p.x)), [0.75, 0.2])).toBe(true);
    const m = softmaxModel();
    for (let t = 0; t < 5000; t++) m.tick(pts);
    expect(m.mistakes(pts)).toBeGreaterThanOrEqual(1);
  });
  it("the multiclass perceptron raises the true kind and lowers the wrong winner, and settles", () => {
    const c = SM.makeClassifier(3);
    expect(SM.perceptronLearn(c, pt(0.5, 0.5, 2))).toBe(true); // a three-way tie is a mistake
    expect(c.b[2]).toBe(1); expect(c.b.filter((v) => v === -1)).toHaveLength(1);
    expect(SM.perceptronLearn(c, pt(0.5, 0.5, 2))).toBe(false);
    const m = mcPerceptronModel();
    let beats = 0;
    while (!m.done(K3) && beats < 10000) { m.tick(K3); beats++; }
    expect(m.done(K3)).toBe(true);
    expect(m.mistakes(K3)).toBe(0);
  });
});

describe("the linear autoencoder (autoencoder.js)", () => {
  const CLOUD = [[0.14, 0.18], [0.22, 0.2], [0.3, 0.34], [0.36, 0.3], [0.44, 0.46], [0.5, 0.44], [0.56, 0.58], [0.64, 0.6], [0.7, 0.72], [0.78, 0.74], [0.84, 0.86], [0.8, 0.22]].map((x) => ({ x }));
  const deg = (u, v) => Math.acos(Math.min(1, Math.abs(u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v))) * 180 / Math.PI;
  const randomAE = (seed) => { const r = seeded(seed), v = () => 2 * r() - 1; return { e: [v(), v()], c: v(), d: [v(), v()], a: [v(), v()] }; };
  it("its gradient matches a numerical derivative", () => {
    const ae = randomAE(3);
    const J = (a) => CLOUD.reduce((s, p) => s + AE.ouch(a, p.x), 0) / CLOUD.length;
    const after = structuredClone(ae);
    AE.step(after, CLOUD, 1);
    for (const path of [["e", 0], ["e", 1], ["c"], ["d", 0], ["d", 1], ["a", 0], ["a", 1]]) {
      const get = (o) => path.reduce((a, k) => a[k], o);
      const set = (o, v) => { const last = path[path.length - 1]; path.slice(0, -1).reduce((a, k) => a[k], o)[last] = v; };
      const keep = get(ae), h = 1e-6;
      set(ae, keep + h); const up = J(ae); set(ae, keep - h); const down = J(ae); set(ae, keep);
      expect(keep - get(after)).toBeCloseTo((up - down) / (2 * h), 6);
    }
  });
  it("PCA: the direction of most spread, through the middle; a round cloud keeps about half", () => {
    const P = AE.pca([{ x: [0, 0] }, { x: [1, 1] }, { x: [2, 2] }]);
    expect(deg(P.dir, [1, 1])).toBeLessThan(1e-5);
    expect(P.kept).toBeCloseTo(1, 12);
    expect(P.mean).toEqual([1, 1]);
    const ring = Array.from({ length: 12 }, (_, k) => ({ x: [Math.cos(k * Math.PI / 6), Math.sin(k * Math.PI / 6)] }));
    expect(AE.pca(ring).kept).toBeCloseTo(0.5, 9);
  });
  it("trained from a wrong start, it lands on PCA's line and rebuilds each point at its perpendicular foot", () => {
    const ae = { e: [1, 0], c: -0.5, d: [1, 0], a: [0.5, 0.5] }; // a flat line: drop the height
    for (let t = 0; t < 3000; t++) AE.step(ae, CLOUD, 0.5);
    const P = AE.pca(CLOUD);
    expect(deg(ae.d, P.dir)).toBeLessThan(0.01);
    for (const p of CLOUD) {
      const u = [p.x[0] - P.mean[0], p.x[1] - P.mean[1]];
      const k = u[0] * P.dir[0] + u[1] * P.dir[1];
      const foot = [P.mean[0] + k * P.dir[0], P.mean[1] + k * P.dir[1]];
      const r = AE.rebuild(ae, p.x);
      expect(Math.hypot(r[0] - foot[0], r[1] - foot[1])).toBeLessThan(1e-6);
      // so its ouch is the squared distance to the line
      expect(AE.ouch(ae, p.x)).toBeCloseTo((u[0] * P.dir[1] - u[1] * P.dir[0]) ** 2, 9);
    }
  });
  it("its weights aren't unique, its rebuilds are: double the squeeze, halve the rebuild, same points", () => {
    const ae = randomAE(9);
    const twin = { e: ae.e.map((v) => 2 * v), c: 2 * ae.c, d: ae.d.map((v) => v / 2), a: [...ae.a] };
    for (const p of CLOUD) {
      const [r, s] = [AE.rebuild(ae, p.x), AE.rebuild(twin, p.x)];
      expect(s[0]).toBeCloseTo(r[0], 12); expect(s[1]).toBeCloseTo(r[1], 12);
    }
  });
  it("the adapter draws a line, a gap and a dot per point, and settles by itself", () => {
    const m = autoencoderModel({ start: { e: [1, 0], c: -0.5, d: [1, 0], a: [0.5, 0.5] } });
    m.onPoints(CLOUD);
    expect(m.overlays().filter((o) => o.cls === "rebuild")).toHaveLength(CLOUD.length);
    let t = 0;
    while (!m.done(CLOUD) && t < 20000) { m.tick(CLOUD); t++; }
    expect(m.done(CLOUD)).toBe(true);
    expect(t).toBeLessThan(2000);
    expect(deg(m.ae.d, AE.pca(CLOUD).dir)).toBeLessThan(0.1); // "settled" means on Pearson's line
    expect(m.wash).toBe(false); expect(m.unlabeled).toBe(true);
  });
});

describe("geometry for territories and rubber bands (geometry.js)", () => {
  it("clipPoly cuts a square in two halves that tile it", () => {
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const a = clipPoly(sq, [1, -1], 0.1), b = clipPoly(sq, [-1, 1], -0.1);
    expect(area(a) + area(b)).toBeCloseTo(1, 12);
  });
  it("hull wraps the outside points; insideHull is strict", () => {
    const h = hull([[0, 0], [1, 0], [1, 1], [0, 1], [0.5, 0.5], [0.2, 0.7]]);
    expect(h).toHaveLength(4);
    expect(insideHull(h, [0.5, 0.5])).toBe(true);
    expect(insideHull(h, [1, 0.5])).toBe(false); // on the band
    expect(insideHull(h, [1.2, 0.5])).toBe(false);
    expect(bestLine([pt(0, 0, 1)]).mistakes).toBe(0); // (lines.js still in reach)
  });
});
