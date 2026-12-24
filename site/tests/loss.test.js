// tests/loss.test.js · the maths and the promises behind toy 1.6, "The Ouch Meter".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "hinge stops caring at 1", "log loss is cross-entropy", "a share of
// 0.01 costs 4.61" and "on a raw lean, squared grows fastest". Each is a claim, and each claim
// gets a test, including the one that corrects the brief.

import { describe, expect, it } from "vitest";
import { howRight, losses, shareFor, slopes } from "../src/toys/loss/ouch.js";
import { LEAN, LOSSES, MAIN, READINGS, TRUTHS, curvesFor, readingsOf } from "../src/toys/loss/world.js";
import { STEPS } from "../src/toys/loss/steps.js";
import { grid } from "../src/widgets/curves/sample.js";

const G = grid(LEAN);

describe("the losses", () => {
  it("squared on how-right is the same as (truth − lean)², for either truth", () => {
    for (const y of [1, -1]) for (const lean of [-3.2, -0.5, 0, 1.7, 4]) {
      expect(losses.squared(howRight(lean, y))).toBeCloseTo((y - lean) ** 2, 12);
    }
  });
  it("log loss is minus the log of her share for the truth (cross-entropy)", () => {
    for (const m of [-4, -1, 0, 0.3, 2.5]) expect(losses.log(m)).toBeCloseTo(-Math.log(shareFor(m)), 12);
  });
  it("on the fence: squared and hinge say 1, log loss says ln 2 = 0.69, squared-on-share 0.25", () => {
    expect(losses.squared(0)).toBe(1);
    expect(losses.hinge(0)).toBe(1);
    expect(losses.log(0)).toBeCloseTo(Math.LN2, 14);
    expect(losses.log(0).toFixed(2)).toBe("0.69");
    expect(losses.share(0)).toBe(0.25);
  });
  it("hinge is zero exactly from how-right 1 on; squared is zero only at 1, and back to 1 at 2", () => {
    for (const m of G) {
      expect(losses.hinge(m) === 0).toBe(m >= 1);
      expect(losses.squared(m) === 0).toBe(m === 1);
    }
    expect(losses.squared(2)).toBe(1);
  });
  it("log loss never reaches zero on the graph, however right she is", () => {
    for (const m of G) expect(losses.log(m)).toBeGreaterThan(0);
  });
  it("squared on her share never passes 1; log loss has no ceiling", () => {
    for (const m of grid({ min: -40, max: 40, step: 0.5 })) expect(losses.share(m)).toBeLessThanOrEqual(1); // far out, floats round it to 1
    for (const m of G) expect(losses.share(m)).toBeLessThan(1); // and on the toy's own graph it stays below
    expect(losses.log(-50)).toBeGreaterThan(49);
  });
  it("a share of 0.01 for the truth costs 4.61; 0.001 costs 6.91 (the shares step says so)", () => {
    expect((-Math.log(0.01)).toFixed(2)).toBe("4.61");
    expect((-Math.log(0.001)).toFixed(2)).toBe("6.91");
    const say = STEPS.find((s) => s.id === "shares").say;
    expect(say).toContain("4.61");
    expect(say).toContain("6.91");
  });
  it("on a raw lean, squared grows fastest for a confident mistake: wrong by 3 reads 16, 4, 3.05", () => {
    expect(losses.squared(-3)).toBe(16);
    expect(losses.hinge(-3)).toBe(4);
    expect(losses.log(-3)).toBeCloseTo(3.0486, 4);
    for (const m of grid({ min: -4, max: -1, step: 0.1 })) {
      expect(losses.squared(m)).toBeGreaterThan(losses.hinge(m));
      expect(losses.hinge(m)).toBeGreaterThan(losses.log(m));
    }
  });
  it("but on her share, wrong by 4, squared is the quietest meter (a More to try question)", () => {
    expect(losses.share(-4)).toBeLessThan(Math.min(...MAIN.map((k) => losses[k](-4))));
  });
  it("squared and hinge agree at exactly two points on the graph: how-right 0 and 1", () => {
    expect(G.filter((m) => losses.squared(m) === losses.hinge(m))).toEqual([0, 1]);
  });
  it("slopes match a numerical derivative (and hinge's corner at 1 has none)", () => {
    for (const k of Object.keys(losses)) for (const m of [-3.3, -0.8, 0.4, 1.6, 3.1]) {
      const h = 1e-6, num = (losses[k](m + h) - losses[k](m - h)) / (2 * h);
      expect(slopes[k](m)).toBeCloseTo(num, 5);
    }
    expect(slopes.hinge(1)).toBeNull();
  });
});

describe("the slope of the ouch (the green dash)", () => {
  it("with log loss, the push on her lean is her share for 'toy' minus the truth as 1 or 0", () => {
    const sig = (z) => 1 / (1 + Math.exp(-z));
    for (const t of TRUTHS) {
      const log = curvesFor(t.truth).find((c) => c.key === "log");
      for (const lean of [-3, -0.4, 0.9, 2.5]) expect(log.slope(lean)).toBeCloseTo(sig(lean) - (t.truth > 0 ? 1 : 0), 12);
    }
  });
  it("squared, right by 3, pushes her toward being less sure", () => {
    const sq = curvesFor(1).find((c) => c.key === "squared");
    expect(sq.slope(3)).toBeGreaterThan(0); // downhill is toward a smaller lean
  });
  it("right by 2: hinge has stopped pushing, log loss hasn't", () => {
    expect(curvesFor(1).find((c) => c.key === "hinge").slope(2)).toBe(0);
    expect(curvesFor(1).find((c) => c.key === "log").slope(2)).toBeLessThan(0);
  });
  it("the curves mirror when the truth flips", () => {
    const toy = curvesFor(1), dog = curvesFor(-1);
    for (let i = 0; i < toy.length; i++) for (const lean of [-2.5, 0.7, 3]) expect(dog[i].f(lean)).toBeCloseTo(toy[i].f(-lean), 12);
  });
  it("no loss is drawn in green, which the plot keeps for the slope", () => {
    for (const l of LOSSES) expect(l.tone).not.toBe("green");
  });
});

describe("the five readings", () => {
  it("each can be found on the graph, with the mouse and with the dog", () => {
    for (const t of TRUTHS) {
      const seen = new Set(G.flatMap((lean) => readingsOf(lean, t.truth)));
      expect([...seen].sort()).toEqual(READINGS.map((r) => r.key).sort());
    }
  });
  it("the edges are where the list says", () => {
    const at = (m) => READINGS.filter((r) => r.test(m)).map((r) => r.key);
    expect(at(0)).toEqual(["fence"]);
    expect(at(0.9)).toEqual(["short"]);
    expect(at(1)).toEqual(["stopped"]);
    expect(at(2.2)).toEqual(["stopped", "tooright"]);
    expect(at(2.3)).toEqual(["tooright"]);           // log loss 0.0955: no longer "more than 0.1"
    expect(at(-3)).toEqual(["confident"]);           // log loss 3.05
    expect(at(-2.9)).toEqual([]);                    // log loss 2.95: not every meter past 3
  });
  it("no tour preset shows a reading (every step starts her a little wrong)", () => {
    let truth = "mouse", lean = -1;
    for (const st of STEPS) {
      if (st.set?.truth) truth = st.set.truth;
      if (st.set?.lean !== undefined) lean = st.set.lean;
      const y = TRUTHS.find((t) => t.key === truth).truth;
      expect(readingsOf(lean, y), `step ${st.id}`).toEqual([]);
      expect(G).toContain(lean);
    }
  });
  it("the challenge step shows the three meters the readings talk about", () => {
    const st = STEPS.find((s) => s.id === "readings");
    expect(st.set.losses).toEqual(MAIN);
  });
});
