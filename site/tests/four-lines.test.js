// tests/four-lines.test.js · the promises Toy 3.1's page and tour make, checked against its code.
// v0.2 · 24DEC2026 · Flame Johnson (plane builder) (v0.2: Gemini's review; the last block)
// Philosophical: every sentence Siggy says at a preset is a claim about numbers at that preset.
// "The SVM's line didn't move at all" is a test with a tolerance of a billionth, not a hope.

import { describe, expect, it } from "vitest";
import { POINTS, YARN, C, LAMBDA, TOY_CORNER, NOT_TOY_CORNER, IGNORE_DRAG, IGNORE_STILL, IGNORE_LS, fitAll, mistakesOf, moved, pullInward } from "../src/toys/four-lines/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/four-lines/steps.js";
import { facts, fourLinesGuide, GOAL } from "../src/toys/four-lines/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { margin, score, tug, ouch } from "../src/widgets/plane/linear.js";
import { bestLine, widestGap } from "../src/widgets/plane/lines.js";
import { fourLinesModel } from "../src/widgets/plane/models.js";

const T = ["perceptron", "squares", "svm", "logistic"];
const at = (i, x, pts = POINTS) => pts.map((p, j) => (j === i ? { ...p, x } : p));
const dist = (l, p) => Math.abs(score(l, p.x)) / Math.hypot(...l.w);
const DOG = POINTS.findIndex((p) => p.key === "dog");
const tugsFor = (t, f, pts) => (t === "svm" ? f.svm.tugs : pts.map((p) => tug[t === "squares" ? "squares" : t === "logistic" ? "log" : "perceptron"](margin(f[t], p))));

describe("Toy 3.1's world", () => {
  it("twelve things, six of each, all on the map, four pictured, one ball of yarn", () => {
    expect(POINTS).toHaveLength(12);
    expect(POINTS.filter((p) => p.c === 1)).toHaveLength(6);
    for (const p of POINTS) for (const v of p.x) { expect(v).toBeGreaterThanOrEqual(0.02); expect(v).toBeLessThanOrEqual(0.98); }
    expect(POINTS.filter((p) => p.key).map((p) => p.key).sort()).toEqual(["dog", "mouse", "sock", "yarn"]);
    expect(POINTS[YARN].c).toBe(1);
  });
  it("no two points crowd each other (a tap must be able to tell them apart)", () => {
    for (let i = 0; i < POINTS.length; i++) for (let j = i + 1; j < POINTS.length; j++) {
      const d = Math.hypot(POINTS[i].x[0] - POINTS[j].x[0], POINTS[i].x[1] - POINTS[j].x[1]);
      expect(d).toBeGreaterThanOrEqual(POINTS[i].key || POINTS[j].key ? 0.1 : 0.065);
    }
  });
});

describe("step 1: every teacher gets all twelve right", () => {
  it("four lines, zero mistakes each", () => {
    const f = fitAll(POINTS);
    for (const t of T) expect(mistakesOf(f[t], POINTS)).toBe(0);
    expect(f.perceptron.settled).toBe(true);
  });
});

describe("steps 2 to 5: what each teacher's line and halos show at the preset", () => {
  const f = fitAll(POINTS);
  it("step 2: the perceptron's line runs closer to a point than any other teacher's (about half the SVM's room)", () => {
    const near = Object.fromEntries(T.map((t) => [t, Math.min(...POINTS.map((p) => dist(f[t], p)))]));
    for (const t of ["squares", "svm", "logistic"]) expect(near.perceptron).toBeLessThan(near[t]);
    expect(near.perceptron).toBeLessThan(0.6 * near.svm);
  });
  it("step 3: least squares hears all twelve, and pulls toward several points past ±1, the dog and the yarn among them", () => {
    const tg = tugsFor("squares", f, POINTS);
    expect(tg.every((t) => t > 0)).toBe(true);
    const past = POINTS.map((p, i) => i).filter((i) => margin(f.squares, POINTS[i]) > 1);
    expect(past.length).toBeGreaterThanOrEqual(3);
    expect(past).toContain(DOG);
    expect(past).toContain(YARN);
  });
  it("step 4: the SVM's street is exactly the widest possible; only three support vectors have a say, and neither the dog nor the yarn is one", () => {
    expect(2 / Math.hypot(...f.svm.w)).toBeCloseTo(widestGap(POINTS), 9);
    const sv = f.svm.tugs.map((t, i) => (t > 0 ? i : -1)).filter((i) => i >= 0);
    expect(sv).toHaveLength(3);
    expect(sv).not.toContain(DOG);
    expect(sv).not.toContain(YARN);
  });
  it("step 4's try: dragging the dog deeper into its side leaves the SVM exactly still and moves least squares", () => {
    const g = fitAll(at(DOG, [0.12, 0.92]));
    expect(moved(f.svm, g.svm)).toBeLessThan(1e-9);
    expect(moved(f.squares, g.squares)).toBeGreaterThan(IGNORE_LS);
  });
  it("step 5: logistic regression never pulls toward a point on its own side (being more right never costs more), and its narrowest halos are the far points", () => {
    for (let m = -5; m <= 8; m += 0.25) expect(ouch.log(m + 0.01)).toBeLessThan(ouch.log(m));
    const tg = tugsFor("logistic", f, POINTS);
    const order = POINTS.map((p, i) => i).sort((a, b) => tg[a] - tg[b]);
    for (const i of order.slice(0, 4)) expect(margin(f.logistic, POINTS[i])).toBeGreaterThan(1.1);
    expect(order.slice(0, 4)).toContain(YARN);
  });
});

describe("step 6: the yarn goes deep into toy land", () => {
  const f = fitAll(POINTS), g = fitAll(at(YARN, TOY_CORNER));
  it("least squares flinches, the SVM doesn't move at all, logistic barely, the perceptron not at all", () => {
    expect(moved(f.squares, g.squares)).toBeGreaterThan(0.2);
    expect(moved(f.svm, g.svm)).toBeLessThan(1e-9);
    expect(moved(f.logistic, g.logistic)).toBeLessThan(0.05);
    expect(moved(f.perceptron, g.perceptron)).toBe(0);
  });
  it("out there the yarn's halo grows over fourfold for least squares (dashed: it pulls the line), and is gone for the SVM", () => {
    const pts = at(YARN, TOY_CORNER);
    const ls = tugsFor("squares", g, pts);
    expect(ls[YARN]).toBeGreaterThan(4 * tugsFor("squares", f, POINTS)[YARN]);
    expect(margin(g.squares, pts[YARN])).toBeGreaterThan(1);
    expect(g.svm.tugs[YARN]).toBe(0);
    expect(tugsFor("logistic", g, pts)[YARN]).toBeLessThan(0.05);
  });
  it("the drag earns challenge 2 (a long drag, the SVM still, least squares moving)", () => {
    expect(Math.hypot(TOY_CORNER[0] - POINTS[YARN].x[0], TOY_CORNER[1] - POINTS[YARN].x[1])).toBeGreaterThanOrEqual(IGNORE_DRAG);
    expect(moved(f.svm, g.svm)).toBeLessThan(IGNORE_STILL);
    expect(moved(f.squares, g.squares)).toBeGreaterThanOrEqual(IGNORE_LS);
  });
  it("but the yarn alone doesn't trip least squares: challenge 1 asks for a little more", () => {
    expect(mistakesOf(g.squares, at(YARN, TOY_CORNER))).toBe(0);
  });
});

describe("step 7: one bad apple", () => {
  const pts = at(YARN, NOT_TOY_CORNER), g = fitAll(pts);
  it("no line can split them; least squares loses more than the SVM and logistic regression; the perceptron never settles", () => {
    expect(bestLine(pts).mistakes).toBe(1);
    expect(mistakesOf(g.squares, pts)).toBeGreaterThan(mistakesOf(g.svm, pts));
    expect(mistakesOf(g.svm, pts)).toBe(1);
    expect(mistakesOf(g.logistic, pts)).toBe(1);
    expect(g.perceptron.settled).toBe(false);
  });
});

describe("the challenge", () => {
  const clear = (pts, f) => pts.every((p) => margin(f.svm, p) >= 1 - 1e-6);
  it("1 is doable on a phone: the yarn plus one far toy a fingertip away trips least squares, every point outside the street", () => {
    const pts = [...at(YARN, TOY_CORNER), { x: [0.84, 0.03], c: 1 }];
    const f = fitAll(pts);
    expect(bestLine(pts).mistakes).toBe(0);
    expect(clear(pts, f)).toBe(true);
    expect(mistakesOf(f.squares, pts)).toBeGreaterThanOrEqual(1);
    // the two far toys are farther apart than a pictured point's grab reach (20 + 12 SVG units of 348)
    expect(Math.hypot(0.84 - TOY_CORNER[0], 0.03 - TOY_CORNER[1])).toBeGreaterThan(32 / 348);
  });
  it("no preset moves a point, and the starting points tick nothing", () => {
    for (const s of STEPS) {
      for (const [k, v] of Object.entries(s.set || {})) {
        expect(["points", "teacher", "shown", "tugs", "street"]).toContain(k);
        if (k === "points") expect(v).toBe("start");
        if (k === "teacher") expect(T).toContain(v);
        if (k === "shown") for (const t of v) expect(T).toContain(t);
      }
    }
    const f = fitAll(POINTS);
    expect(mistakesOf(f.squares, POINTS)).toBe(0);  // no trip
    expect(bestLine(POINTS).mistakes).toBe(0);      // no bad apple
  });
  it("the tour has 5 to 8 steps with unique ids and known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
});

describe("More to try's claims", () => {
  it("with two points, the SVM and logistic regression draw the perpendicular bisector; least squares' choice is its own", () => {
    const two = [POINTS[YARN], POINTS.find((p) => p.key === "sock")];
    const f = fitAll(two);
    const mid = [(two[0].x[0] + two[1].x[0]) / 2, (two[0].x[1] + two[1].x[1]) / 2];
    const gap = [two[0].x[0] - two[1].x[0], two[0].x[1] - two[1].x[1]];
    for (const t of ["svm", "logistic"]) {
      expect(Math.abs(score(f[t], mid))).toBeLessThan(1e-6);                            // through the midpoint
      expect(Math.abs(f[t].w[0] * gap[1] - f[t].w[1] * gap[0])).toBeLessThan(1e-6);    // at right angles to the gap
    }
    // least squares hits +1 and −1 exactly, so its line goes through the midpoint too, but at its own angle
    expect(Math.abs(score(f.squares, mid))).toBeLessThan(1e-6);
    const cross = Math.abs(f.squares.w[0] * gap[1] - f.squares.w[1] * gap[0]) / Math.hypot(...f.squares.w) / Math.hypot(...gap);
    expect(cross).toBeGreaterThan(0.1);
    expect(mistakesOf(f.squares, two)).toBe(0);
  });
  it("at (0.03, 0.97) the bad apple costs least squares more than at the tour's spot, and the SVM still one", () => {
    const f = facts();
    expect(f.apple2.squares).toBeGreaterThan(f.badWrong.squares);
    expect(f.apple2.svm).toBe(1);
    expect(f.lsOthers).toBe(f.badWrong.squares - 1);
  });
});

describe("the four-lines adapter matches the world's settings", () => {
  it("fourLinesModel with the toy's C and λ draws the same lines as fitAll", () => {
    const m = fourLinesModel({ C, lambda: LAMBDA });
    m.fit(POINTS);
    const f = fitAll(POINTS);
    for (const t of T) { expect(m.lineOf(t).w[0]).toBeCloseTo(f[t].w[0], 9); expect(m.lineOf(t).b).toBeCloseTo(f[t].b, 9); }
  });
  it("least squares' pull shows as one arrow per point past ±1, pointing toward its line; nobody else gets arrows", () => {
    const m = fourLinesModel({ C, lambda: LAMBDA });
    m.fit(POINTS); m.tugs = true;
    m.teacher = "squares";
    const f = fitAll(POINTS);
    const past = POINTS.filter((p) => margin(f.squares, p) > 1);
    const arrows = m.overlays().filter((o) => o.kind === "arrow");
    expect(arrows).toHaveLength(past.length);
    for (const a of arrows) expect(Math.abs(score(f.squares, a.b))).toBeLessThan(Math.abs(score(f.squares, a.a))); // toward the line
    for (const t of ["perceptron", "svm", "logistic"]) { m.teacher = t; expect(m.overlays().filter((o) => o.kind === "arrow")).toHaveLength(0); }
  });
});

describe("moved(): how far a line moved", () => {
  it("is the farthest gap between the two pieces inside the map", () => {
    expect(moved({ w: [1, 0], b: -0.5 }, { w: [1, 0], b: -0.7 })).toBeCloseTo(0.2, 12);
    expect(moved({ w: [1, 0], b: -0.5 }, { w: [1, 0], b: -0.5 })).toBe(0);
    expect(moved({ w: [1, 0], b: -0.5 }, { w: [1, 0], b: -5 })).toBe(Infinity);
    // a turn about the middle: the ends move most
    expect(moved({ w: [0, 1], b: -0.5 }, { w: [-0.2, 1], b: -0.4 })).toBeCloseTo(0.1, 9);
  });
});

describe("Toy 3.1's guide for AI helpers", () => {
  it("says the page's goal and the computed numbers, and its own checks pass", () => {
    const g = fourLinesGuide("// code");
    expect(Object.values(g._checks).every(Boolean)).toBe(true);
    const md = agentsMd(g);
    const f = facts();
    expect(md).toContain("Four Ways to Draw a Line");
    expect(g.goal.toLowerCase()).toContain(GOAL.slice(0, 40).toLowerCase());
    expect(md).toContain(`least squares ${f.flinch.squares.toFixed(3)}`);
    expect(md).toContain(`C = ${C}`);
    expect(md).toContain(`λ = ${LAMBDA}`);
  });
});

describe("v0.3: what Gemini's review asked us to make true", () => {
  const without = (i, pts = POINTS) => pts.filter((_, j) => j !== i);
  it("the toy's arrows point into their points, from the line's side", () => {
    const m = fourLinesModel({ C, lambda: LAMBDA });
    m.fit(POINTS); m.tugs = true; m.teacher = "squares";
    const f = fitAll(POINTS);
    const raw = m.overlays(), flipped = pullInward(raw);
    const arrows = flipped.filter((o) => o.kind === "arrow");
    expect(arrows.length).toBeGreaterThanOrEqual(3);
    for (const a of arrows) expect(Math.abs(score(f.squares, a.b))).toBeGreaterThan(Math.abs(score(f.squares, a.a))); // head away from the line, at the point
    expect(flipped.filter((o) => o.kind !== "arrow")).toEqual(raw.filter((o) => o.kind !== "arrow"));
  });
  it("…which is the way least squares' line really moves: with the far yarn in, its line sits closer to the yarn", () => {
    const pts = at(YARN, TOY_CORNER);
    const yarn = { ...pts[YARN] };
    expect(margin(fitAll(pts).squares, yarn)).toBeGreaterThan(1);
    expect(dist(fitAll(pts).squares, yarn)).toBeLessThan(dist(fitAll(without(YARN, pts)).squares, yarn));
  });
  it("a point on the wrong side draws every teacher's line toward it (the bad apple), so 'never pulls' needs 'on its own side'", () => {
    const pts = at(YARN, NOT_TOY_CORNER), yarn = pts[YARN];
    const w = fitAll(pts), wo = fitAll(without(YARN, pts));
    for (const t of ["squares", "svm", "logistic"]) {
      expect(margin(w[t], yarn), t).toBeLessThan(0);
      expect(dist(w[t], yarn), t).toBeLessThan(dist(wo[t], yarn));
    }
    expect(STEPS.find((s) => s.id === "logistic").task).toMatch(/never pulls its line toward a point that's on its own side/);
  });
  it("on the starting map, every point on its own side with a say pushes logistic regression's line away", () => {
    const f = fitAll(POINTS);
    POINTS.forEach((p, i) => {
      expect(margin(f.logistic, p)).toBeGreaterThan(0);
      expect(dist(f.logistic, p), String(i)).toBeGreaterThan(dist(fitAll(without(i)).logistic, p));
    });
  });
  it("the tour says 'say', not 'tug', and names the weights and the bias", () => {
    for (const s of STEPS) expect(`${s.say} ${s.task} ${s.note || ""}`, s.id).not.toMatch(/\btugs?\b/i);
    const p = STEPS.find((s) => s.id === "perceptron").say;
    expect(p).toMatch(/weight/); expect(p).toMatch(/bias/);
    expect(STEPS.find((s) => s.id === "challenge").say).toMatch(/whose line do I trust/);
  });
  it("the guide no longer says all four teachers add up an ouch", () => {
    const g = fourLinesGuide("// code");
    expect(g.tutoring.join(" ")).toMatch(/three teachers add up an ouch/);
    expect(g.tutoring.join(" ")).not.toMatch(/each teacher has its own ouch/);
  });
});
