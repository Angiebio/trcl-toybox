// tests/scaling.test.js · the promises behind Toy 2.6, "Squash the Valley".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: "it can't be done from birth, we checked every step size", "scaling alone leaves
// it tilted", "standardized, one step": each is a sentence on the page, and each gets a test.

import { describe, expect, it } from "vitest";
import { HILLS, HILL_ORDER, NAMES, STEP_SIZES, RULES, hillFor, walkOn, touchiness, typicalTouch } from "../src/toys/scaling/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/scaling/steps.js";
import { search } from "../src/toys/scaling/search.js";
import { scalingGuide } from "../src/toys/scaling/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { shape, eig2 } from "../src/widgets/landscape/surface.js";
import { rewrite, unwrite } from "../src/widgets/landscape/measure.js";
import { CUSHION } from "../src/toys/litter.js";

const f = search().hills;

describe("four hills", () => {
  it("the switches pick the right hill", () => {
    expect(hillFor({ center: false, scale: false }).view).toBe("birth");
    expect(hillFor({ center: true, scale: false }).view).toBe("centered");
    expect(hillFor({ center: false, scale: true }).view).toBe("scaled");
    expect(hillFor({ center: true, scale: true }).view).toBe("both");
  });
  it("stretch: 768 from birth, about 133 scaled alone, 6.7 centered alone, exactly 1 standardized", () => {
    expect(f.birth.stretch).toBeCloseTo(768.4, 1);
    expect(f.scaled.stretch).toBeCloseTo(132.6, 1);
    expect(f.centered.stretch).toBeCloseTo(20 / 3, 9);
    expect(f.both.stretch).toBeCloseTo(1, 9);
  });
  it("scaling alone leaves the valley tilted; centering removes the tilt ('Change the units?' and 'Count from the middle')", () => {
    const tilt = (v) => Math.abs(eig2(HILLS[v].hess).vmin[1]); // 0 when the valley runs along an axis
    expect(tilt("birth")).toBeGreaterThan(0.1);
    expect(tilt("scaled")).toBeGreaterThan(0.1);
    expect(tilt("centered")).toBeLessThan(1e-9);
    expect(HILLS.both.hess[0][1]).toBeCloseTo(0, 9);
  });
  it("from birth, the valley floor is lines that pivot inside the data: base up, gain down, guesses in the middle unchanged", () => {
    const v = eig2(HILLS.birth.hess).vmin;
    const pivot = Math.abs(v[0] / v[1]); // the age (weeks) where moving along the valley changes no guess
    expect(Math.sign(v[0])).not.toBe(Math.sign(v[1]));
    expect(pivot).toBeGreaterThan(7);
    expect(pivot).toBeLessThan(10);
  });
  it("gain is 12× touchier than base from birth, as the tour says", () => {
    expect(touchiness("birth")).toBe(12);
    expect(touchiness("centered")).toBe(4);
    expect(STEPS.find((s) => s.id === "touchy").say).toContain("12-week-old moves 12 grams");
  });
  it("the speed limit from birth is about 0.014, as the tour says", () => {
    expect(f.birth.flyOff).toBeCloseTo(0.01397, 5);
    expect(STEPS.find((s) => s.id === "limit").say).toContain("0.014");
  });
  it("a spread is about 2.6 weeks", () => {
    expect(HILLS.both.ruler.unit).toBeCloseTo(2.58, 2);
  });
});

describe("every step size on every hill (the page's 'What we found')", () => {
  it("only the standardized hill reaches the cushion in 3 steps or fewer", () => {
    expect(f.both.solves).toEqual([0.3, 0.4, 0.5, 0.6]);
    for (const v of ["birth", "scaled", "centered"]) expect(f[v].solves, v).toEqual([]);
  });
  it("from birth it takes at least 423 steps; scaled alone 90; centered 8; standardized 1", () => {
    expect([f.birth.fewest, f.scaled.fewest, f.centered.fewest, f.both.fewest]).toEqual([423, 90, 8, 1]);
    expect(f.both.fewestAt).toBe(0.5);
  });
  it("below each hill's speed limit she never flies off; above it she always does", () => {
    for (const v of HILL_ORDER) for (const w of f[v].walks) {
      if (w.size < f[v].flyOff - 1e-9) expect(w.status, `${v} ${w.size}`).not.toBe("flew");
      if (w.size > f[v].flyOff + 1e-9) expect(w.status, `${v} ${w.size}`).toBe("flew");
    }
  });
  it("standardized, every step points straight at the cushion, from anywhere", () => {
    const b = HILLS.both;
    for (const start of [[300, -100], [900, 500], [450, 0], [940, -110]]) {
      const g = b.grad(start), toBest = [b.best[0] - start[0], b.best[1] - start[1]];
      const cos = -(g[0] * toBest[0] + g[1] * toBest[1]) / (Math.hypot(...g) * Math.hypot(...toBest));
      expect(cos).toBeCloseTo(1, 9);
      const w = walkOn("both", 0.5, start); w.step();
      expect(w.status).toBe("arrived");
    }
  });
});

describe("the tour", () => {
  it("never hands over the challenge: no preset reaches the cushion in 3 steps", () => {
    for (const st of STEPS) {
      const view = hillFor(st.set).view;
      const w = walkOn(view, st.set.size).run();
      expect(w.arrivedAt === null || w.arrivedAt > RULES.steps, `step ${st.id}`).toBe(true);
    }
  });
  it("sets only slider step sizes and known groups; the demonstrations do what they say", () => {
    for (const st of STEPS) {
      expect(STEP_SIZES).toContain(st.set.size);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
    }
    const run = (id) => { const s = STEPS.find((x) => x.id === id).set; return walkOn(hillFor(s).view, s.size).run(); };
    const valley = run("valley"); // the crawl along the crack
    expect(valley.arrivedAt === null || valley.arrivedAt > 400).toBe(true);
    expect(run("limit").status).toBe("flew"); // "bigger steps throw me right out"
    expect(run("scale").arrivedAt).toBeGreaterThan(50); // "better, but still long"
    expect(run("round").turns).toBe(0); // "no zigzags"
  });
});

describe("rulers carry a start across as the same line", () => {
  it("a tapped spot on one hill lands on the same line on another", () => {
    const tap = [200, 140];
    const line = unwrite(tap, HILLS.birth.ruler);
    for (const v of HILL_ORDER) {
      const there = rewrite(line, HILLS[v].ruler);
      expect(HILLS[v].loss(there)).toBeCloseTo(HILLS.birth.loss(tap), 6);
    }
  });
  it("the cushion is the same set of lines on every hill", () => {
    const line = unwrite(HILLS.birth.best, HILLS.birth.ruler);
    const near = [line[0] + 30, line[1] - 3];
    const on = HILLS.birth.loss(near) <= CUSHION;
    for (const v of HILL_ORDER) expect(HILLS[v].loss(rewrite(near, HILLS[v].ruler)) <= CUSHION).toBe(on);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, with the four hills and no blanks", () => {
    const md = agentsMd(scalingGuide("// code"));
    expect(md).toContain("Squash the Valley");
    for (const v of HILL_ORDER) expect(md).toContain(NAMES[v].name);
    expect(md).toContain("768");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
});

describe("v0.2: what the reviews asked us to make true", () => {
  it("the limit step: at 0.02 from birth every bounce is bigger, and 0.014 is already over the 0.01397 limit", () => {
    const w = walkOn("birth", 0.02).run();
    expect(w.status).toBe("flew");
    for (let k = 1; k < w.losses.length; k++) expect(w.losses[k]).toBeGreaterThan(w.losses[k - 1]);
    expect(f.birth.flyOff).toBeLessThan(0.014);
    expect(walkOn("birth", 0.014).run().status).toBe("flew");
    expect(STEPS.find((s) => s.id === "limit").say).toContain("0.01397");
  });
  it("on the round bowl a rate above 0.5 still crosses the bottom every step, and settles below 1 (the 'Straight downhill' step)", () => {
    const b = HILLS.both;
    const w = walkOn("both", 0.8).run();
    expect(w.status).toBe("arrived");
    for (let k = 1; k < w.path.length; k++) {
      const before = [w.path[k - 1][0] - b.best[0], w.path[k - 1][1] - b.best[1]];
      const after = [w.path[k][0] - b.best[0], w.path[k][1] - b.best[1]];
      expect(before[0] * after[0] + before[1] * after[1]).toBeLessThan(0); // the other side of the bottom
    }
    expect(STEPS.find((s) => s.id === "round").say).toContain("above 0.5");
  });
  it("from a far corner at 0.8 she sails past the map's edge and comes back: that's not flying off", () => {
    const w = walkOn("both", 0.8, [300, 210]).run();
    expect(w.status).toBe("arrived");
    const { x: [x0, x1], y: [y0, y1] } = HILLS.both.window;
    expect(w.path.some(([x, y]) => x < x0 || x > x1 || y < y0 || y > y1)).toBe(true);
  });
  it("on the round bowl the typical move of gain matches base's exactly (both 1 g), though the biggest is 1.55 g", () => {
    expect(typicalTouch("both")).toBeCloseTo(1, 12);
    expect(touchiness("both")).toBeCloseTo(1.549, 3);
  });
  it("switching rulers mid-walk keeps every point of her path the same line", () => {
    const w = walkOn("birth", 0.01).run(30);
    for (const p of w.path) {
      const line = unwrite(p, HILLS.birth.ruler);
      const there = rewrite(line, HILLS.both.ruler);
      expect(HILLS.both.loss(there)).toBeCloseTo(HILLS.birth.loss(p), 6);
    }
  });
  it("the tour never says the learning rate is a distance", () => {
    for (const st of STEPS) expect(`${st.say} ${st.task}`).not.toMatch(/step size|how far each step/i);
  });
});
