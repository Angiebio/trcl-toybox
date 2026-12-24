// tests/widget-tape.test.js · the tape widget's math: one recurrent unit and one LSTM cell, forward and back.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: stillWrong, the tapes named in the plain verdict)
// v0.1 · 24DEC2026 · Flame Johnson
// Philosophical: every backward number a toy shows ("how much step 1 still matters", "each copy's share of
// blame") is a derivative, so each one is checked here the slow, honest way: nudge the input, rerun, measure.

import { describe, expect, it } from "vitest";
import { run, back, blame, slope } from "../src/widgets/tape/rnn.js";
import { runCell, backCell } from "../src/widgets/tape/lstm.js";
import { tapeNum, sureNum, stillWrong } from "../src/widgets/tape/tape.js";

describe("stillWrong (the plain verdict's list)", () => {
  it("names the tapes not yet right, by number, the way a person says a list", () => {
    expect(stillWrong([true, false, false, true, false])).toBe("tapes 2, 3 and 5");
    expect(stillWrong([true, true, false, true, true])).toBe("tape 3");
    expect(stillWrong([false, false])).toBe("all 2");
    expect(stillWrong([true, true, true])).toBe("");
    expect(stillWrong([false, true, false])).toBe("tapes 1 and 3");
  });
});

const fd = (f, x, h = 1e-6) => (f(x + h) - f(x - h)) / (2 * h);

describe("rnn.js", () => {
  it("runs h_t = tanh(w h_{t-1} + u x_t + b) from h0", () => {
    const st = run({ w: 0.7, u: 1.3, b: -0.2, h0: 0.1 }, [1, 0, -1]);
    let h = 0.1;
    for (const [i, x] of [1, 0, -1].entries()) {
      const z = 0.7 * h + 1.3 * x - 0.2;
      expect(st[i].before).toBe(h);
      expect(st[i].z).toBeCloseTo(z, 14);
      h = Math.tanh(z);
      expect(st[i].h).toBeCloseTo(h, 14);
    }
  });
  it("tanh's slope is 1 at 0 and never more (checked on a fine grid)", () => {
    expect(slope(0)).toBe(1);
    for (let z = -10; z <= 10; z += 0.001) expect(slope(z)).toBeLessThanOrEqual(1);
  });
  it("back(): d(last h)/d(h_t) and d(last h)/d(x_t) match finite differences", () => {
    const k = { w: 1.2, u: 0.9, b: 0.1 }, xs = [1, 0, 0, -0.5, 0, 0.3];
    const st = run(k, xs), bk = back(k, st);
    for (let t = 0; t < xs.length; t++) {
      const viaX = fd((v) => { const y = [...xs]; y[t] = v; return run(k, y).at(-1).h; }, xs[t]);
      expect(bk.bySound[t]).toBeCloseTo(viaX, 7);
      // a nudge to the memory made at step t: rerun the rest from a nudged h_t
      const viaH = fd((v) => run({ ...k, h0: v }, xs.slice(t + 1)).at(-1)?.h ?? v, st[t].h);
      expect(bk.byMemory[t]).toBeCloseTo(viaH, 7);
    }
    expect(bk.byMemory.at(-1)).toBe(1);
  });
  it("blame(): the gradients of the ouch match finite differences, and each copy's shares add up to w's", () => {
    const k = { w: 0.6, u: 1.1, b: 0 }, xs = [1, 0, 0, 0, -1, 0], target = -1;
    const b = blame(k, xs, target);
    const ouch = (kk) => blame(kk, xs, target).ouch;
    expect(b.w).toBeCloseTo(fd((v) => ouch({ ...k, w: v }), k.w), 7);
    expect(b.u).toBeCloseTo(fd((v) => ouch({ ...k, u: v }), k.u), 7);
    expect(b.b).toBeCloseTo(fd((v) => ouch({ ...k, b: v }), k.b), 7);
    expect(b.perCopy.reduce((s, v) => s + v, 0)).toBeCloseTo(b.w, 14);
    expect(b.perCopy[0]).toBe(0); // the memory before step 1 is 0, so copy 1 can't blame w
  });
});

describe("lstm.js", () => {
  const gates = (x) => (Math.abs(x) === 1 ? { f: 0.2, i: 0.9, o: 0.8 } : { f: 0.97, i: 0.1, o: 0.8 });
  const xs = [1, 0.2, -0.1, 0.3, -1, 0.1, 0.2];
  it("runs c_t = f c_{t-1} + i tanh(u x_t), h_t = o tanh(c_t)", () => {
    const st = runCell(gates, xs, { u: 2 });
    let c = 0;
    st.forEach((s, t) => {
      const g = gates(xs[t]);
      c = g.f * c + g.i * Math.tanh(2 * xs[t]);
      expect(s.c).toBeCloseTo(c, 14);
      expect(s.h).toBeCloseTo(g.o * Math.tanh(c), 14);
    });
  });
  it("backCell(): along the belt each step back multiplies by keep, and nothing else", () => {
    const st = runCell(gates, xs, { u: 2 }), bk = backCell(st, { u: 2 });
    for (let t = 0; t < xs.length; t++) {
      const prod = st.slice(t + 1).reduce((p, s) => p * s.f, 1);
      expect(bk.belt[t]).toBeCloseTo(prod, 14);
    }
    expect(bk.belt.at(-1)).toBe(1);
  });
  it("backCell(): d(last answer)/d(sound at t) matches finite differences (gates fixed by the kind of sound)", () => {
    const st = runCell(gates, xs, { u: 2 }), bk = backCell(st, { u: 2 });
    for (let t = 0; t < xs.length; t++) {
      const kind = gates(xs[t]);
      const viaX = fd((v) => { const y = [...xs]; y[t] = v; return runCell((x) => (x === v ? kind : gates(x)), y, { u: 2 }).at(-1).h; }, xs[t]);
      expect(bk.bySound[t]).toBeCloseTo(viaX, 6);
    }
  });
  it("with keep at 1 and nothing written, the belt carries its number unchanged, and passes back exactly 1", () => {
    const st = runCell((x) => (x === 1 ? { f: 0, i: 1, o: 1 } : { f: 1, i: 0, o: 1 }), [1, ...Array(49).fill(0.3)], { u: 2 });
    for (const s of st) expect(s.c).toBe(st[0].c);
    expect(backCell(st, { u: 2 }).belt[0]).toBe(1);
  });
});

describe("tape.js number formats", () => {
  it("tapeNum: two decimals, a true minus, never −0.00", () => {
    expect(tapeNum(0.7618)).toBe("0.76");
    expect(tapeNum(-0.4)).toBe("\u22120.40");
    expect(tapeNum(-0.001)).toBe("0.00");
  });
  it("sureNum: a value just under the sure line never prints as 0.50", () => {
    expect(sureNum(-0.49989)).toBe("\u22120.4998");
    expect(sureNum(0.4999)).toBe("0.4999");
    expect(sureNum(0.5)).toBe("0.50");
    expect(sureNum(0.494)).toBe("0.49");
    expect(sureNum(0.746)).toBe("0.75");
  });
});
