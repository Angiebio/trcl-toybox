// tests/widget-words.test.js · the words widget: skip-gram with negative sampling (sgns.js), the
// corpus helper, a training session, and the map's label placer.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
// Philosophical: sgns.js says each nudge is "one small step downhill on log loss". That's a claim
// about calculus, so a test takes the derivative the slow way and compares.

import { describe, expect, it } from "vitest";
import { words, pairs, start, noiseTable, draw, nudge, pass, cosine, nearest, dot, sigmoid } from "../src/widgets/words/sgns.js";
import { makeCorpus, company } from "../src/widgets/words/corpus.js";
import { createSession } from "../src/widgets/words/session.js";
import { placeLabels, shapePath } from "../src/widgets/words/map.js";
import { seeded } from "../src/widgets/fit/rng.js";

const LITTLE = new Set(["i", "the", "and"]);

describe("sgns.js", () => {
  it("splits lines into words, lower case, leaving out the little ones", () => {
    expect(words("I ate the Tuna, and the cream!", LITTLE)).toEqual(["ate", "tuna", "cream"]);
    expect(words("", LITTLE)).toEqual([]);
  });
  it("lists every pair within the window, both ways round", () => {
    const P = pairs([[0, 1, 2, 3]], 2);
    expect(P).toHaveLength(10); // 0:2, 1:3, 2:3, 3:2
    for (const [a, b] of P) expect(P.some(([x, y]) => x === b && y === a)).toBe(true);
    expect(pairs([[0, 1, 2, 3]], 1)).toHaveLength(6);
    expect(pairs([[5]], 2)).toEqual([]);
  });
  it("starts word arrows at random spots within the spread, and company arrows at zero", () => {
    const m = start(50, seeded(3), 2);
    for (const v of m.word) for (const x of v) expect(Math.abs(x)).toBeLessThanOrEqual(2);
    expect(m.ctx.every((v) => v[0] === 0 && v[1] === 0)).toBe(true);
  });
  it("draws random words by count to the power 3/4", () => {
    const counts = [16, 1, 0, 81];
    const t = noiseTable(counts);
    expect(t.at(-1)).toBeCloseTo(1, 12);
    const p = counts.map((c) => c ** 0.75), Z = p.reduce((a, b) => a + b, 0);
    expect(t[0]).toBeCloseTo(p[0] / Z, 12);
    expect(t[2] - t[1]).toBe(0); // a word with count 0 is never drawn
    const rand = seeded(9), hits = [0, 0, 0, 0];
    for (let i = 0; i < 40000; i++) hits[draw(t, rand)]++;
    expect(hits[2]).toBe(0);
    expect(hits[3] / 40000).toBeCloseTo(p[3] / Z, 2);
    expect(hits[0] / hits[3]).toBeCloseTo(8 / 27, 1); // (16/81)^(3/4), not 16/81
  });
  it("one nudge is one step up the log-likelihood (down the log loss), checked by finite differences", () => {
    const m = { word: [[0.4, -0.3], [0, 0], [0, 0], [0, 0]], ctx: [[0, 0], [0.7, 0.2], [-0.5, 0.9], [0.3, 0.3]] };
    const L = (v, u) => Math.log(sigmoid(dot(v, u[1]))) + Math.log(sigmoid(-dot(v, u[2]))) + Math.log(sigmoid(-dot(v, u[3])));
    const v0 = [...m.word[0]], u0 = m.ctx.map((u) => [...u]);
    const h = 1e-6, grad = [0, 1].map((d) => { const a = [...v0], b = [...v0]; a[d] += h; b[d] -= h; return (L(a, u0) - L(b, u0)) / (2 * h); });
    const rate = 0.05;
    const move = nudge(m, 0, 1, [2, 3], rate);
    expect(move[0]).toBeCloseTo(rate * grad[0], 8);
    expect(move[1]).toBeCloseTo(rate * grad[1], 8);
    // and the company arrows each took their own step, using the word arrow from before the nudge
    const gu1 = rate * (1 - sigmoid(dot(v0, u0[1])));
    expect(m.ctx[1][0]).toBeCloseTo(u0[1][0] + gu1 * v0[0], 12);
  });
  it("a small nudge always improves the total, but a single score can move the wrong way (pulls and pushes fight)", () => {
    const rand = seeded(4);
    let realUp = 0, randDown = 0, wrongWay = 0;
    const T = 2000;
    for (let t = 0; t < T; t++) {
      const m = { word: [[rand() * 2 - 1, rand() * 2 - 1], [0, 0], [0, 0], [0, 0]], ctx: [0, 1, 2, 3].map(() => [rand() * 2 - 1, rand() * 2 - 1]) };
      const s = (o) => sigmoid(dot(m.word[0], m.ctx[o]));
      const total = () => Math.log(s(1)) + Math.log(1 - s(2)) + Math.log(1 - s(3));
      const before = [1, 2, 3].map(s), t0 = total();
      nudge(m, 0, 1, [2, 3], 0.01);
      const after = [1, 2, 3].map(s);
      expect(total()).toBeGreaterThan(t0); // one small step up the total log-likelihood
      if (after[0] > before[0]) realUp++;
      for (const j of [1, 2]) if (after[j] < before[j]) randDown++;
      if (after[0] < before[0] || after[1] > before[1] || after[2] > before[2]) wrongWay++;
    }
    expect(realUp / T).toBeGreaterThan(0.8);       // usually up
    expect(randDown / (2 * T)).toBeGreaterThan(0.6); // mostly down
    expect(wrongWay).toBeGreaterThan(0);             // but not every time: the page says so
  });
  it("turning every arrow by the same angle changes no score (the directions mean nothing)", () => {
    const m = start(8, seeded(2), 2);
    m.ctx = start(8, seeded(5), 2).word;
    const th = 1.234, R = ([x, y]) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
    const F = ([x, y]) => [x, -y]; // and a mirror
    for (const T of [R, F]) for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) {
      expect(dot(T(m.word[a]), T(m.ctx[b]))).toBeCloseTo(dot(m.word[a], m.ctx[b]), 12);
      expect(cosine(T(m.word[a]), T(m.word[b]))).toBeCloseTo(cosine(m.word[a], m.word[b]), 12);
    }
  });
  it("cosine: 1 same way, 0 square on, −1 opposite, length ignored, none at the middle", () => {
    expect(cosine([1, 0], [5, 0])).toBeCloseTo(1, 12);
    expect(cosine([1, 0], [0, 3])).toBeCloseTo(0, 12);
    expect(cosine([1, 1], [-2, -2])).toBeCloseTo(-1, 12);
    expect(cosine([0, 0], [1, 0])).toBeNull();
  });
  it("nearest: most alike first, skipping itself, words at the middle and anything skipped", () => {
    const m = { word: [[1, 0], [2, 0.1], [0, 1], [0, 0], [-1, 0]], ctx: [] };
    expect(nearest(m, 0, 4).map((n) => n.i)).toEqual([1, 2, 4]);
    expect(nearest(m, 0, 2, (i) => i === 1).map((n) => n.i)).toEqual([2, 4]);
  });
  it("one pass trains every pair once", () => {
    const m = start(3, seeded(1), 1);
    const before = JSON.stringify(m);
    pass(m, [[0, 1], [1, 0]], { k: 2, rate: 0.05, table: noiseTable([1, 1, 1]), rand: seeded(1) });
    expect(JSON.stringify(m)).not.toBe(before);
  });
});

describe("corpus.js", () => {
  it("keeps the given word numbers, adds new words at the end, counts and pairs", () => {
    const c = makeCorpus(["I ate the tuna", "I ate the blorp"], { little: LITTLE, window: 2, vocab: ["tuna", "ate", "salmon"] });
    expect(c.vocab).toEqual(["tuna", "ate", "salmon", "blorp"]);
    expect(c.counts).toEqual([1, 2, 0, 1]);
    expect(c.pairs).toHaveLength(4);
    const comp = company(c);
    expect(comp[1].get(0)).toBe(1);
    expect(comp[2].size).toBe(0);
  });
  it("refuses a missing word list or a silly window, loudly", () => {
    expect(() => makeCorpus([], { window: 2 })).toThrow(/little/);
    expect(() => makeCorpus([], { little: LITTLE, window: 0 })).toThrow(/window/);
  });
});

describe("session.js", () => {
  const base = { lines: ["I ate the tuna", "I ate the salmon", "I chased the mouse"], little: LITTLE, vocab: ["ate", "tuna", "salmon", "chased", "mouse", "blorp"], atMiddle: ["blorp"] };
  it("replays exactly: the same seed gives the same run", () => {
    const a = createSession({ ...base, seed: 7 }), b = createSession({ ...base, seed: 7 });
    for (let i = 0; i < 20; i++) { a.pass(); b.pass(); }
    expect(a.m).toEqual(b.m);
    const c = createSession({ ...base, seed: 8 });
    expect(c.m.word).not.toEqual(createSession({ ...base, seed: 7 }).m.word);
  });
  it("puts a new word at the very middle, and nothing moves it without lines", () => {
    const s = createSession({ ...base, seed: 1 });
    for (let i = 0; i < 30; i++) s.pass();
    expect(s.m.word[5]).toEqual([0, 0]);
    s.setLines([...base.lines, "I ate the blorp"]);
    s.pass();
    expect(Math.hypot(...s.m.word[5])).toBeGreaterThan(0);
  });
  it("refuses a line with a word the map doesn't have", () => {
    const s = createSession({ ...base, seed: 1 });
    expect(() => s.setLines(["I ate the pizza"])).toThrow(/pizza/);
  });
  it("one nudge reports the scores before and after", () => {
    const s = createSession({ ...base, seed: 3 });
    for (let i = 0; i < 10; i++) s.pass();
    const n = s.nudgeOnce();
    expect(n.randoms.length).toBeLessThanOrEqual(5);
    expect(n.before.randoms).toHaveLength(n.randoms.length);
    expect(n.after.real).not.toBe(n.before.real);
    expect(n.randoms).not.toContain(n.c);
  });
  it("keeps trails, and restart resets the pass count", () => {
    const s = createSession({ ...base, seed: 1, trail: 5 });
    for (let i = 0; i < 9; i++) s.pass();
    expect(s.trails[0]).toHaveLength(5);
    s.restart(2);
    expect(s.passes).toBe(0);
    expect(s.seed).toBe(2);
  });
});

describe("map.js helpers", () => {
  it("label placement pulls a pile of labels at one spot apart", () => {
    const items = ["box", "basket", "napped", "sunbeam", "curled", "slept", "sofa"].map((text, i) => ({ i, ax: 170 + i * 0.3, ay: 170, text }));
    const L = placeLabels(items);
    for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) {
      const A = L[a], B = L[b];
      const ox = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
      const oy = Math.min(A.y + A.h / 2, B.y + B.h / 2) - Math.max(A.y - A.h / 2, B.y - B.h / 2);
      expect(ox > 0.5 && oy > 0.5, `${A.text} overlaps ${B.text}`).toBe(false);
    }
  });
  it("draws all four shapes", () => {
    for (const s of ["circle", "square", "triangle", "diamond"]) expect(shapePath(s, 10, 10, 5)).toMatch(/^M/);
  });
});
