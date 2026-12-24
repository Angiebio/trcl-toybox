// tests/downhill.test.js · the promises behind Toy 2.3, "Downhill in the Fog".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "above 0.15 she flies off", "at exactly 0.15 she bounces forever",
// "four step sizes get there in ten steps". Each sentence is a claim, and each claim gets a test.

import { describe, expect, it } from "vitest";
import { HILL, PAW, STEP_SIZES, RULES, NOTES, walkFrom, notesFor, sizeIndex } from "../src/toys/downhill/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/downhill/steps.js";
import { search } from "../src/toys/downhill/search.js";
import { downhillGuide } from "../src/toys/downhill/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { shape, numGrad } from "../src/widgets/landscape/surface.js";
import { createWalker, gd } from "../src/widgets/landscape/walker.js";

const found = search();

describe("the hill and its step sizes", () => {
  it("has its fly-off line at exactly 0.15 and starts overshooting at 0.075", () => {
    expect(found.flyOff).toBeCloseTo(0.15, 12);
    expect(found.zigzag).toBeCloseTo(0.075, 12);
    expect(found.stretch).toBeCloseTo(20 / 3, 9);
  });
  it("the best fixed step is about 0.13 (the 'over many steps' sense of best)", () => {
    expect(shape(HILL).bestFixed).toBeCloseTo(0.1304, 4);
  });
  it("starts at the paw print, a flat 450 g line", () => {
    expect(PAW).toEqual([450, 0]);
  });
  it("has 20 step sizes, smallest to largest, the fly-off line among them", () => {
    expect(STEP_SIZES).toHaveLength(20);
    for (let i = 1; i < STEP_SIZES.length; i++) expect(STEP_SIZES[i]).toBeGreaterThan(STEP_SIZES[i - 1]);
    expect(STEP_SIZES).toContain(0.15);
    expect(() => sizeIndex(0.123)).toThrow(/slider/);
  });
});

describe("what every step size does from the paw print (the page's 'What we found')", () => {
  it("exactly 0.10, 0.11, 0.12 and 0.13 reach the cushion in 10 steps or fewer", () => {
    expect(found.right).toEqual([0.1, 0.11, 0.12, 0.13]);
    expect(found.fewest).toBe(8);
  });
  it("every step size above 0.15 flies off, and none at or below it does", () => {
    for (const w of found.walks) expect(w.status === "flew", `size ${w.size}`).toBe(w.size > 0.15);
  });
  it("at exactly 0.15 she bounces across the valley for as long as you let her", () => {
    const w = walkFrom(PAW, 0.15).run();
    expect(w.status).toBe("tired");
    expect(w.t).toBe(RULES.maxSteps);
    expect(w.turns).toBeGreaterThan(250);
    // the bounce neither grows nor fades: the ouch at step 150 and step 300 match
    expect(w.losses[300] / w.losses[150]).toBeCloseTo(1, 6);
    expect(w.arrivedAt).toBeNull();
  });
  it("the smallest step size is still walking after 300 steps", () => {
    expect(found.slowest.size).toBe(0.002);
    expect(found.slowest.status).toBe("tired");
    expect(found.slowest.steps).toBe(300);
  });
  it("every field note can be earned by some step size on the slider", () => {
    for (const n of NOTES) expect(found.walks.some((w) => w.notes[n.key]), n.key).toBe(true);
  });
  it("tiny steps never turn back; zigzags do", () => {
    for (const w of found.walks) {
      if (w.notes.timid) expect(w.turns).toBe(0);
      if (w.notes.zigzag) expect(w.turns).toBeGreaterThanOrEqual(RULES.zigzag);
    }
  });
});

describe("the tour", () => {
  it("never hands over the challenge: no preset step size reaches the cushion in 10 steps from the paw print", () => {
    for (const st of STEPS) {
      expect(st.set.paw, st.id).toBe(true);
      const w = walkFrom(PAW, st.set.size).run();
      expect(notesFor(w).right, `step ${st.id} (size ${st.set.size})`).toBe(false);
    }
  });
  it("sets only step sizes on the slider and shows only known groups", () => {
    for (const st of STEPS) {
      expect(STEP_SIZES).toContain(st.set.size);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
    }
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
  });
  it("the tour's demonstrations show what they say", () => {
    const at = (id) => walkFrom(PAW, STEPS.find((s) => s.id === id).set.size).run();
    expect(notesFor(at("tiny")).timid).toBe(true); // "Baby steps": a crawl
    expect(at("leap").turns).toBeGreaterThan(3); // "Giant leaps": zig, zag
    expect(at("fly").status).toBe("flew"); // "Too big"
    const stride = at("stride");
    const first = Math.hypot(...stride.strides[0].move), last = Math.hypot(...stride.strides.at(-1).move);
    expect(first).toBeGreaterThan(5 * last); // "my first steps were long and my later ones short"
    expect(STEPS.find((s) => s.id === "fly").say).toContain("0.15");
  });
});

describe("the cross-section", () => {
  it("finds the bottom of the slice where the page says it is (|g| ÷ the curvature along the step)", () => {
    const w = [520, 160], g = HILL.grad(w), gl = Math.hypot(g[0], g[1]);
    const d = [-g[0] / gl, -g[1] / gl], H = HILL.hess;
    const curv = H[0][0] * d[0] ** 2 + 2 * H[0][1] * d[0] * d[1] + H[1][1] * d[1] ** 2;
    const t = gl / curv;
    const slice = (s) => HILL.loss([w[0] + d[0] * s, w[1] + d[1] * s]);
    expect(numGrad(([s]) => slice(s), [t, 0], 1e-4)[0]).toBeCloseTo(0, 6);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, and names the goal, the winning sizes for tutors, and the code", () => {
    const md = agentsMd(downhillGuide("// code"));
    expect(md).toContain("Downhill in the Fog");
    expect(md).toContain("10 steps or fewer");
    expect(md).toContain("0.1, 0.11, 0.12, 0.13");
    expect(md).toContain("// code");
    expect(md).not.toContain("undefined");
  });
});

describe("v0.2: what the reviews asked us to make true", () => {
  it("at 0.18 her first leap lowers the miss, then the bounces push it up past where she started (the 'Too big' step)", () => {
    const w = walkFrom(PAW, 0.18);
    w.run(3);
    const miss = w.losses.map(Math.sqrt);
    expect(miss[1]).toBeLessThan(miss[0]);
    expect(miss[3]).toBeGreaterThan(miss[0]);
    expect(STEPS.find((s) => s.id === "fly").say).toContain("first leap actually helps");
  });
  it("three thresholds: below 0.075 she never crosses the valley floor; up to 0.15 she crosses every step but settles", () => {
    const crossings = (size) => {
      const w = walkFrom(PAW, size).run();
      let n = 0;
      for (let k = 1; k < w.path.length; k++) if (Math.sign(w.path[k][1] - HILL.best[1]) !== Math.sign(w.path[k - 1][1] - HILL.best[1])) n++;
      return { n, status: w.status, t: w.t };
    };
    for (const s of [0.05, 0.07]) expect(crossings(s).n, `rate ${s}`).toBe(0);
    for (const s of [0.1, 0.13, 0.14]) { const c = crossings(s); expect(c.n, `rate ${s}`).toBe(c.t); expect(c.status).toBe("arrived"); }
  });
  it("above the limit she can pass over the cushion from some starts (the status says 'passing over'), but never settles", () => {
    const start = [650, 80];
    const w = walkFrom(start, 0.18).run();
    expect(w.status).toBe("arrived");
    // keep going past the cushion: the toy's walker stops at arrival, so walk a copy with no cushion
    const free = createWalker({ surface: HILL, start, optimizer: gd({ size: 0.18 }), ring: -Infinity, maxSteps: 60, margin: 0.02 }).run();
    expect(free.status).toBe("flew");
  });
  it("below the limit a walk may leave the map and come back (it never counts as flying off)", () => {
    const w = walkFrom([890, 390], 0.14).run(); // a far corner, a bouncy rate below 0.15
    expect(w.status).not.toBe("flew");
    expect(w.arrivedAt).not.toBeNull();
  });
});

describe("v0.2: the knob's name", () => {
  it("the tour never says the learning rate is a distance", () => {
    for (const st of STEPS) expect(`${st.say} ${st.task}`).not.toMatch(/step size|how far each step/i);
  });
});
