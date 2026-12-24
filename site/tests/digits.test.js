// tests/digits.test.js · the reader and every promise the "Draw a Digit" page makes.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: each step's digit matches its task; the quiet neuron's two bounds; nextUnsolved)
// Practical: the browser's forward pass against Python's answers on held-out digits; the eye
// against UCI's own counts; the challenge rules (no tour preset ever earns a tick); and each
// number or claim on the page ("about 97 in 100", "nearly all read as 5", "the quiet neuron").
// Philosophical: the page tells a learner the reader is good with strangers and lost in a corner.
// Both are claims about a program, so both are tested against the program.

import { describe, expect, it } from "vitest";
import { read, softmax } from "../src/toys/digits/reader.js";
import { see, PEN, ERASER } from "../src/toys/digits/eye.js";
import { STEPS, SHOW_ALL } from "../src/toys/digits/steps.js";
import { DIGITS, EXAMPLES, MISREADS, FACTS, MIN_INK, examplesOf, ownDrawing, judge, pin, newProgress, solvedCount, nextUnsolved, pct } from "../src/toys/digits/world.js";
import { digitsGuide } from "../src/toys/digits/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import weights from "../src/toys/digits/reader-weights.json";
import heldout from "./fixtures/digits-heldout.json";
import fx from "./fixtures/digit-strokes.json";
import { createGrid, dab, inkTotal } from "../src/widgets/pixels/grid.js";
import { blockSum } from "../src/widgets/pixels/resample.js";
import { render } from "../src/widgets/pixels/strokes.js";

// A pad as eye.js and world.js see it: the grid, the strokes, and any example underneath.
const padOf = (strokes, base = null) => {
  const grid = createGrid(32, 32);
  if (base) grid.v.set(base.v);
  render(strokes, grid, { pen: PEN, eraser: ERASER });
  return { grid, strokes, base };
};
const moved = (strokes, k, dx, dy) => strokes.map((s) => ({ ...s, pts: s.pts.map(([x, y]) => [16 + (x - 16) * k + dx, 16 + (y - 16) * k + dy]) }));
const readPad = (pad, fit = true) => read(see(pad, fit).counts);
const PLAIN = DIGITS.map(String);

describe("the reader (reader.js)", () => {
  it("gives the same answers as Python on held-out digits, share for share", () => {
    expect(heldout.cases.length).toBe(400);
    for (const c of heldout.cases) {
      const r = read(c.counts);
      expect(r.guess, `digit #${c.i}`).toBe(c.read);
      r.shares.forEach((s, k) => expect(s).toBeCloseTo(c.shares[k], 6));
    }
  });
  it("every held-out mistake is in the fixture, and there are as many as the page says", () => {
    const wrong = heldout.cases.filter((c) => read(c.counts).guess !== c.label);
    expect(wrong.length).toBe(FACTS.test.digits - FACTS.test.right);
  });
  it("shares are positive and add up to 1, even for huge scores", () => {
    const r = read(heldout.cases[0].counts);
    expect(r.shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(softmax([1000, 999, -1000]).every(Number.isFinite)).toBe(true);
    expect(softmax([2, 2])).toEqual([0.5, 0.5]);
  });
  it("is 64 -> 32 -> 10 with the parameter count the page states", () => {
    const [h, o] = weights.layers;
    expect([h.W.length, h.W[0].length, h.b.length, o.W.length, o.W[0].length, o.b.length]).toEqual([32, 64, 32, 10, 32, 10]);
    expect(64 * 32 + 32 + 32 * 10 + 10).toBe(FACTS.model.parameters);
    expect(() => read([1, 2, 3])).toThrow(/64/);
  });
  it("has exactly one quiet neuron that no drawing can light (the science section's claim)", () => {
    // Inputs are counts / 16, so each is in [0, 1]. The largest total any input can give a neuron
    // is its bias plus its positive pulls (full ink there, none where pulls are negative).
    const [h] = weights.layers;
    const best = h.W.map((w, j) => h.b[j] + w.reduce((s, x) => s + Math.max(0, x), 0));
    const quiet = best.flatMap((b, j) => (b < 0 ? [j] : []));
    expect(quiet).toEqual([7]); // the last tile in the top row of Fig. 2
    // the page's simpler bound: 64 pulls, none bigger than max|w|, can't make up the bias
    const maxPull = Math.max(...h.W[7].map(Math.abs));
    expect(64 * maxPull).toBeLessThan(-h.b[7]);
    // and the exact best case really is the best: no random input in [0, 1] beats it
    let seed = 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let t = 0; t < 2000; t++) {
      const x = Array.from({ length: 64 }, rnd);
      expect(h.b[7] + h.W[7].reduce((s, w, i) => s + w * x[i], 0)).toBeLessThanOrEqual(best[7] + 1e-12);
    }
    for (const c of heldout.cases) expect(read(c.counts).hidden[7]).toBe(0);
  });
});

describe("the eye (eye.js) and the strangers' digits", () => {
  it("counts a stranger's 32 × 32 bitmap down to exactly UCI's 8 × 8 numbers", () => {
    for (const e of [...EXAMPLES, ...MISREADS]) {
      expect(Array.from(blockSum(e.grid, 4).v)).toEqual(e.counts);
      expect(see({ grid: e.grid, strokes: [], base: e.grid }).counts).toEqual(e.counts);
    }
  });
  it("examples are read right and misreads are read wrong, as the buttons promise", () => {
    expect(EXAMPLES).toHaveLength(20);
    for (const d of DIGITS) expect(examplesOf(d)).toHaveLength(2);
    for (const e of EXAMPLES) expect(read(e.counts).guess).toBe(e.digit);
    expect(MISREADS.length).toBeGreaterThan(3);
    for (const m of MISREADS) {
      expect(read(m.counts).guess).toBe(m.read);
      expect(m.read).not.toBe(m.digit);
    }
  });
  it("reads all ten plain drawn digits right with sizing on (the play script's strokes)", () => {
    for (const d of PLAIN) expect(readPad(padOf(fx.strokes[d])).guess, `digit ${d}`).toBe(+d);
  });
  it("still reads them small and off in a corner when sizing is on", () => {
    for (const d of PLAIN) {
      for (const [dx, dy] of [[-7, -7], [7, 6]]) expect(readPad(padOf(moved(fx.strokes[d], 0.5, dx, dy))).guess, `digit ${d}`).toBe(+d);
    }
  });
  it("copes with wobbly hands: most shaky, squashed, shifted copies of each digit still read right", () => {
    // A seeded wobble (a smooth random drift along each stroke), random sizes, widths and places:
    // a rough stand-in for real hands. Siggy says "most will be easy, one or two stubborn".
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const wobble = (strokes, k, sx, dx, dy) => strokes.map((s) => {
      const pts = [];
      for (let i = 0; i < s.pts.length - 1; i++) {
        const [a, b] = [s.pts[i], s.pts[i + 1]];
        const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])));
        for (let j = 0; j < n; j++) pts.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
      }
      pts.push(s.pts.at(-1));
      let wx = 0, wy = 0;
      return { ...s, pts: pts.map(([x, y]) => {
        wx = 0.8 * wx + (rnd() - 0.5) * 1.2; wy = 0.8 * wy + (rnd() - 0.5) * 1.2;
        return [16 + (x - 16) * k * sx + dx + wx, 16 + (y - 16) * k + dy + wy];
      }) };
    });
    let total = 0;
    for (const d of PLAIN) {
      let ok = 0;
      for (let t = 0; t < 30; t++) {
        const k = 0.45 + rnd() * 0.55, sx = 0.75 + rnd() * 0.5;
        const dx = (rnd() - 0.5) * 2 * (1 - k) * 14, dy = (rnd() - 0.5) * 2 * (1 - k) * 14;
        if (readPad(padOf(wobble(fx.strokes[d], k, sx, dx, dy))).guess === +d) ok++;
      }
      expect(ok, `digit ${d}`).toBeGreaterThanOrEqual(22); // at least about three in four, every digit
      total += ok;
    }
    expect(total).toBeGreaterThanOrEqual(270); // and nine in ten overall
  });
  it("with sizing off, small digits in the top-left corner are nearly all read as 5 (the page says so)", () => {
    const guesses = PLAIN.map((d) => readPad(padOf(moved(fx.strokes[d], 0.5, -7, -7)), false).guess);
    expect(guesses.filter((g) => g === 5).length).toBeGreaterThanOrEqual(8);
  });
  it("closing a 3's left side turns it into an 8 (step 3's task), and rubbing out a 7's top bar makes a 1", () => {
    const three = fx.strokes["3"];
    expect(readPad(padOf(three)).guess).toBe(3);
    expect(readPad(padOf([...three, { pts: [[9, 7], [9, 25]] }])).guess).toBe(8);
    const seven = [...fx.strokes["7"], { erase: true, pts: [[6, 5], [20, 5]] }, { erase: true, pts: [[6, 7], [19, 7]] }];
    expect(readPad(padOf(seven)).guess).toBe(1);
  });
  it("a heart still gets more than three quarters of the share for one digit (no 'none of these')", () => {
    const r = readPad(padOf(fx.strokes.heart));
    expect(r.shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(Math.max(...r.shares)).toBeGreaterThan(0.75);
  });
});

describe("the challenge (world.js)", () => {
  it("a dab isn't a digit; every drawn digit has well over 100 squares of ink", () => {
    const one = inkTotal(dab(createGrid(32, 32), 16, 16, PEN));
    expect(one).toBeGreaterThan(15);
    expect(one).toBeLessThan(MIN_INK);
    for (const d of PLAIN) expect(inkTotal(padOf(fx.strokes[d]).grid)).toBeGreaterThan(100);
  });
  it("only the learner's own drawing counts: not an example, not a speck, not without a target", () => {
    const seven = padOf(fx.strokes["7"]);
    const p = newProgress();
    expect(ownDrawing(seven)).toBe(true);
    expect(judge(p, seven, null, 7)).toBe(null);
    const ex = examplesOf(7)[0];
    expect(judge(p, { grid: ex.grid, strokes: [], base: ex.grid }, 7, 7)).toBe(null);
    expect(judge(p, padOf(fx.strokes["7"], ex.grid), 7, 7)).toBe(null); // drawing over a stranger's 7
    expect(judge(p, padOf([{ pts: [[16, 16]] }]), 7, 7)).toBe(null);
    expect(judge(p, seven, 7, 1)).toBe("miss");
    expect(judge(p, seven, 7, 7)).toBe("solved");
    expect(judge(p, seven, 7, 7)).toBe("again");
    expect(solvedCount(p)).toBe(1);
  });
  it("pins each mistake once, and only real ones", () => {
    const p = newProgress(), seven = padOf(fx.strokes["7"]);
    expect(pin(p, seven, 7, 7)).toBe(false);
    expect(pin(p, seven, 7, 1)).toBe(true);
    expect(pin(p, seven, 7, 1)).toBe(false);
    expect(pin(p, padOf([], examplesOf(7)[0].grid), 7, 1)).toBe(false);
    expect(p.mistakes).toEqual([{ drawn: 7, read: 1 }]);
  });
  it("nextUnsolved picks the first digit without a tick, counting on and wrapping round", () => {
    const p = newProgress();
    expect(nextUnsolved(p)).toBe(0);
    p.solved[0] = p.solved[1] = true;
    expect(nextUnsolved(p)).toBe(2);
    expect(nextUnsolved(p, 5)).toBe(6);
    p.solved[6] = p.solved[7] = p.solved[8] = p.solved[9] = true;
    expect(nextUnsolved(p, 5)).toBe(2);
    p.solved.fill(true);
    expect(nextUnsolved(p, 4)).toBe(4);
  });
  it("no tour step's presets can earn a tick, whatever digit is picked", () => {
    let pad = padOf([]);
    let target = 0;
    for (const st of STEPS) {
      const set = st.set || {};
      if (set.clear) pad = padOf([]);
      if (set.example) { const e = examplesOf(set.example[0])[set.example[1]]; pad = { grid: e.grid, strokes: [], base: e.grid }; }
      if (set.target !== undefined) target = set.target === "next" ? nextUnsolved(newProgress()) : set.target;
      expect(ownDrawing(pad), st.id).toBe(false);
      for (const t of [target, ...DIGITS]) expect(judge(newProgress(), pad, t, read(see(pad).counts).guess), st.id).toBe(null);
    }
  });
});

describe("the tour and the page's words", () => {
  it("has 5 to 8 steps, each with words, a task, and only known groups and presets", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const st of STEPS) {
      expect(st.id && st.title && st.say && st.task, st.id).toBeTruthy();
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
      if (st.focus) expect(st.show, st.id).toContain(st.focus);
      for (const k of Object.keys(st.set || {})) expect(["clear", "example", "fit", "target"]).toContain(k);
      if (st.set?.target !== undefined) expect(st.set.target === "next" || DIGITS.includes(st.set.target), st.id).toBe(true);
      if (st.set?.example) expect(examplesOf(st.set.example[0])[st.set.example[1]]).toBeTruthy();
    }
    expect(STEPS.at(-1).id).toBe("challenge");
  });
  it("the first move is the goal's first step, and each step's picked digit is the one its task asks for", () => {
    expect(STEPS[0].set.target).toBe(0);
    expect(STEPS[0].task).toMatch(/Draw a big 0/);
    for (const st of STEPS) {
      const t = st.set?.target;
      if (Number.isInteger(t)) expect(st.task, st.id).toMatch(new RegExp(`\\b(a|big|small) ${t}\\b`));
    }
    expect(STEPS.at(-1).set.target).toBe("next");
  });
  it("Siggy's numbers match the reader: 30 writers, about 97 of every 100 strangers' digits", () => {
    const st = STEPS.find((s) => s.id === "strangers");
    expect(st.say).toContain(`${FACTS.train.writers} people`);
    expect(st.say).toContain(`about ${Math.round((100 * FACTS.test.right) / FACTS.test.digits)} of every 100`);
  });
  it("the facts hold together: strangers are harder than its own writers, and the hidden layer helps", () => {
    const w = FACTS.writerCheck;
    expect(w.sameWriters.right / w.sameWriters.digits).toBeGreaterThan(w.newWriters.right / w.newWriters.digits);
    expect(FACTS.test.right).toBeGreaterThan(FACTS.straightLine.right);
    expect(FACTS.test.perDigit.reduce((s, d) => s + d.right, 0)).toBe(FACTS.test.right);
    expect(FACTS.confusion.flat().reduce((a, b) => a + b, 0)).toBe(FACTS.test.digits);
    expect(pct(1739, 1797)).toBe(96.8);
    expect(FACTS.sure.right).toBeLessThanOrEqual(FACTS.sure.n);
  });
  it("the helper's guide is complete (no undefined, the real accuracy, the code)", () => {
    const md = agentsMd(digitsGuide("// code"));
    expect(md).not.toMatch(/undefined|NaN/);
    expect(md).toContain(`${pct(FACTS.test.right, FACTS.test.digits)}%`);
    expect(md).toContain("// code");
  });
});
