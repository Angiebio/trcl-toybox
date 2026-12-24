// tests/newton.test.js · the promises behind Toy 4.7, "Newton's Shortcut".
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/newton-gemini/): the sketch's shape (a pass at the paw print, which can slice
//   upright elsewhere); saddle-free lands on the pass from the middle line; GD from a hair off the
//   line; damped Newton on the soft valley; the symmetric half of the table; notes in tour order.
// Philosophical: the page says "one leap from anywhere on the bowl", "it stops on the pass", "it
// overshoots beyond about 1.09", "a million settings means 4 TB". Each is a claim about every start
// or every size, so each test checks every start or every size we said.

import { describe, expect, it } from "vitest";
import { solve, newtonStep, flipDown, newton } from "../src/widgets/landscape/newton.js";
import { BOWL, HILLS, hillOf, GD_RATE, SIZES, NOTES, walkPair, runOut, stopped, notesFor, cost, sketchKind } from "../src/toys/newton/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/newton/steps.js";
import { search, overshootLine } from "../src/toys/newton/search.js";
import { big, bytes } from "../src/toys/newton/format.js";
import { newtonGuide } from "../src/toys/newton/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { eig2, curveAt } from "../src/widgets/landscape/surface.js";
import { createWalker } from "../src/widgets/landscape/walker.js";
import { plain } from "../src/widgets/landscape/optimizers.js";

const f = search();
const close = (a, b, tol) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol);

describe("newton.js does what its comments say", () => {
  it("solve() undoes the curve: curve × d = slope", () => {
    const H = [[3, 1], [1, 2]], g = [1, -1], d = solve(H, g);
    close(H[0][0] * d[0] + H[0][1] * d[1], g[0], 1e-12);
    close(H[1][0] * d[0] + H[1][1] * d[1], g[1], 1e-12);
  });
  it("one Newton step lands on the bottom of any bowl (the fact packet's F7.4 check)", () => {
    // f = ½xᵀAx − bᵀx, A = [[3,1],[1,2]], b = (1, −1): bottom at A⁻¹b = (0.6, −0.8)
    const A = [[3, 1], [1, 2]], x0 = [4, -3];
    const g = [A[0][0] * x0[0] + A[0][1] * x0[1] - 1, A[1][0] * x0[0] + A[1][1] * x0[1] + 1];
    const x1 = newtonStep(x0, g, A);
    close(x1[0], 0.6, 1e-12); close(x1[1], -0.8, 1e-12);
  });
  it("at the saddle x² − y², Newton lands on the saddle in one step and a plain step slides off it (F7.6)", () => {
    const x1 = newtonStep([0.7, 0.4], [1.4, -0.8], [[2, 0], [0, -2]]);
    close(x1[0], 0, 1e-12); close(x1[1], 0, 1e-12);
    const gd = [0.7 - 0.1 * 1.4, 0.4 + 0.1 * 0.8];
    close(gd[0], 0.56, 1e-12); close(gd[1], 0.48, 1e-12); // closer in x, farther in y: off the saddle
  });
  it("flipDown leaves an up-curving bowl alone and flips a down-curve up, same directions", () => {
    const H = [[3, 1], [1, 2]], F = flipDown(H);
    for (const [i, j] of [[0, 0], [0, 1], [1, 1]]) close(F[i][j], H[i][j], 1e-12);
    const S = flipDown([[1, 2], [2, -1]]), e = eig2(S);
    close(e.lmin, Math.sqrt(5), 1e-12); close(e.lmax, Math.sqrt(5), 1e-12);
    const D = flipDown([[2, 0], [0, -4]]);
    close(D[0][0], 2, 1e-12); close(D[1][1], 4, 1e-12); close(D[0][1], 0, 1e-12);
  });
});

describe("the kittens' bowl", () => {
  it("one leap lands on the best line, the least-squares answer, from all 81 starts tried", () => {
    expect(f.bowl.leaps).toBe(f.bowl.starts);
    expect(f.bowl.starts).toBe(81);
    const p = walkPair("bowl", BOWL.start); runOut(p.newton);
    close(p.newton.path[1][0], BOWL.best[0], 1e-6); close(p.newton.path[1][1], BOWL.best[1], 1e-6);
  });
  it("GD, with its good learning rate 0.12, takes 8 steps from the paw print (the tour's number)", () => {
    expect(GD_RATE.bowl).toBe(0.12);
    expect(f.paw.bowl.gd.arrivedAt).toBe(8);
    expect(STEPS.find((s) => s.id === "leap").say).toContain("takes 8 steps");
  });
});

describe("the soft valley", () => {
  it("the overshoot line is where sinh(2x) = 4x, about 1.0887", () => {
    const x = overshootLine();
    close(Math.sinh(2 * x), 4 * x, 1e-9);
    close(x, 1.0887, 1e-4);
  });
  it("Newton heads home exactly when both settings are inside that line, on all 81 starts; GD gets home from all", () => {
    expect(f.soft.matches).toBe(f.soft.starts);
    expect(f.soft.gdHome).toBe(f.soft.starts);
    expect(f.soft.flew).toBeGreaterThan(40);
  });
  it("from the paw print Newton flies off on its first leap; GD gets home", () => {
    expect(f.paw.soft.newton.status).toBe("flew");
    expect(f.paw.soft.newton.steps).toBe(1);
    expect(f.paw.soft.gd.status).toBe("arrived");
  });
});

describe("the double dip", () => {
  const h = hillOf("dip");
  it("from the paw print, Newton stops on the pass and GD reaches a dip", () => {
    expect(f.paw.dip.newton.stopped).toBe(true);
    close(Math.hypot(...f.paw.dip.newton.at), 0, 0.05);
    expect(f.paw.dip.gd.status).toBe("arrived");
    expect(f.paw.dip.notes.wrong).toBe(true);
  });
  it("Fig. 2's words hold: along Newton's first leap from the paw print, the guessed bowl curves down", () => {
    const w = h.start, H = curveAt(h, w), d = solve(H, h.grad(w)), n = Math.hypot(...d), u = [d[0] / n, d[1] / n];
    expect(H[0][0] * u[0] ** 2 + 2 * H[0][1] * u[0] * u[1] + H[1][1] * u[1] ** 2).toBeLessThan(-0.5);
    expect(h.dome(w)).toBe(true); // the paw print is in the band
  });
  it("from 40 starts in the band's middle: Newton takes the pass every time, GD finds a dip every time", () => {
    expect(f.dip.inner).toBe(40);
    expect(f.dip.innerPass).toBe(40);
    expect(f.dip.innerGdHome).toBe(40);
  });
  it("from 54 starts outside the band, Newton finds a dip every time", () => {
    expect(f.dip.outsideDip).toBe(f.dip.outside);
    expect(f.dip.outside).toBe(54);
  });
  it("saddle-free Newton reaches a dip from 30 of the 40 band starts, and from the paw print", () => {
    expect(f.dip.innerFixed).toBe(30);
    expect(f.paw.dip.saddleFree.status).toBe("arrived");
    expect(STEPS.find((s) => s.id === "band").note).toContain("From 40 starts in the band, it reached a dip from 30");
  });
  it("exactly on the middle line the slope points at the pass, so even GD ends there (More to try)", () => {
    const w = createWalker({ surface: h, start: [1.2, 0], optimizer: plain({ rate: GD_RATE.dip }), ring: h.ring, maxSteps: 400 }).run();
    close(w.at[0], 0, 1e-6); close(w.at[1], 0, 1e-12);
  });
});

describe("what the curve costs (the dial)", () => {
  it("d settings: d² curve numbers, 4 bytes each, about d³ work", () => {
    expect(cost(2)).toMatchObject({ curve: 4, bytes: 16, work: 8 });
    expect(cost(1e6).curve).toBe(1e12);
    expect(cost(1e6).bytes).toBe(4e12);
    expect(cost(1e4).bytes).toBe(4e8);
  });
  it("the first size on the dial whose curve won't fit on a 1 TB drive is a million", () => {
    expect(f.firstTooBig).toBe(1e6);
    expect(SIZES.at(-1)).toBe(1.75e11); // GPT-3's 175 billion parameters (Brown et al. 2020)
  });
  it("big numbers read as words, bytes in drive units", () => {
    expect(big(1e6)).toBe("1 million");
    expect(big(1.75e11)).toBe("175 billion");
    expect(big(3.0625e22)).toBe("about 3.06 × 10²²");
    expect(bytes(4e12)).toBe("4 TB");
    expect(bytes(1.225e23)).toBe("123 ZB");
  });
});

describe("the tour and the notes", () => {
  it("no preset can earn a note: they all need a start the learner tapped, and the dial her own drag", () => {
    for (const st of STEPS) {
      expect(st.set.paw, st.id).toBe(true);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
    }
    expect(STEPS.length).toBeGreaterThanOrEqual(5); expect(STEPS.length).toBeLessThanOrEqual(8);
    expect(NOTES.map((n) => n.key)).toEqual(["leap", "over", "wrong", "big"]); // the tour's order (v0.2)
    expect(HILLS.map((h) => h.key)).toEqual(["bowl", "soft", "dip"]);
    const tourHills = STEPS.map((s) => s.set.hill).filter((k, i, a) => k !== a[i - 1] && a.indexOf(k) === i);
    expect(tourHills).toEqual(["bowl", "soft", "dip"]);
  });
  it("each walk note can be earned from some start, and only on its own hill", () => {
    expect(f.paw.bowl.notes).toEqual({ leap: true, wrong: false, over: false });
    expect(f.paw.dip.notes).toEqual({ leap: false, wrong: true, over: false });
    expect(f.paw.soft.notes).toEqual({ leap: false, wrong: false, over: true });
  });
  it("a curve with no bend in some direction stops Newton with a note, instead of dividing by zero (v0.2)", () => {
    const o = newton();
    const r = o.next([0, 0.5773502691896258], [0, -1.54], {}, 0, { curve: () => [[2, 0], [0, 0]] });
    expect(r.w).toEqual([0, 0.5773502691896258]);
    expect(r.note).toBe("flat");
  });
  it("the soft valley and the pass ask for a guess before they explain (v0.2)", () => {
    const withAfter = STEPS.filter((s) => s.after).map((s) => s.id);
    expect(withAfter).toEqual(["soft", "pass"]);
    expect(STEPS.find((s) => s.id === "pass").say).not.toMatch(/step \d/);
    expect(STEPS.find((s) => s.id === "pass").after).toContain(`step ${f.paw.dip.gd.arrivedAt}`);
  });
  it("the dial's terabyte line falls at half a million settings, between two stops", () => {
    expect(cost(5e5).bytes).toBe(1e12);
    expect(cost(1e4).bytes).toBeLessThan(1e12);
  });
  it("Newton has no learning rate: the walker's optimizer reads only the slope and the curve", () => {
    const o = newton();
    const r = o.next([1, 1], [2, 4], {}, 0, { curve: () => [[2, 0], [0, 4]] });
    expect(r.w).toEqual([0, 0]);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, and names the goal, the three hills and the code", () => {
    const md = agentsMd(newtonGuide("// code"));
    expect(md).toContain("Newton's Shortcut");
    for (const h of HILLS) expect(md).toContain(h.name);
    expect(md).toContain("// code");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
});

describe("Gemini's review, answered (v0.2)", () => {
  const h = hillOf("dip");
  const slice = (w) => { const H = curveAt(h, w), d = solve(H, h.grad(w)), n = Math.hypot(...d), u = [d[0] / n, d[1] / n]; return H[0][0] * u[0] ** 2 + 2 * H[0][1] * u[0] * u[1] + H[1][1] * u[1] ** 2; };
  it("the sketch is a bowl only where the curve bends up every way: a pass in the band, a bowl on the kittens' hill", () => {
    expect(sketchKind(curveAt(BOWL, BOWL.start))).toBe("bowl");
    expect(sketchKind(curveAt(h, h.start))).toBe("pass");
    expect(sketchKind([[-1, 0], [0, -2]])).toBe("dome");
    expect(sketchKind([[2, 0], [0, 0]])).toBe("flat");
    for (const w of [[0, 1.5], [1, -1]]) expect(sketchKind(curveAt(h, w))).toBe("bowl"); // outside the band
  });
  it("a pass can slice either way: an arch along the paw print's first leap, an upright curve from (0.4, 0.1)", () => {
    expect(slice(h.start)).toBeLessThan(0);
    expect(slice([0.4, 0.1])).toBeGreaterThan(0);
    expect(sketchKind(curveAt(h, [0.4, 0.1]))).toBe("pass");
    const p = walkPair("dip", [0.4, 0.1]); runOut(p.newton);
    expect(stopped(p.newton)).toBe(true); close(Math.hypot(...p.newton.at), 0, 0.05); // still the pass
    expect(STEPS.find((s) => s.id === "pass").task).toContain("arches down");
  });
  it("saddle-free Newton from anywhere exactly on the middle line lands on the pass in one leap, and stays", () => {
    expect(f.lineSaddleFree).toHaveLength(5);
    for (const r of f.lineSaddleFree) { expect(r.stopped, String(r.x)).toBe(true); close(Math.hypot(...r.first), 0, 1e-12); }
    expect(STEPS.find((s) => s.id === "band").note).toContain("exactly on the middle line it fails too");
  });
  it("from a hair off the middle line GD heads for the pass, then slides into a dip", () => {
    for (const r of f.nearLineGd) {
      expect(r.home, String(r.y)).toBe(true);
      expect(r.closest, String(r.y)).toBeLessThan(1.2 / 2); // from 1.2 away, it gets well under halfway to the pass
    }
    expect(f.nearLineGd.map((r) => r.at)).toEqual([24, 18, 18, 14]);
  });
  it("damped Newton (α = 1 along the diagonal) gets home on the soft valley from the paw print, where plain Newton flies off", () => {
    expect(f.damped).toEqual({ alpha: 1, soft: { status: "arrived", arrivedAt: 3 } });
    expect(f.paw.soft.newton.status).toBe("flew");
  });
  it("the table is symmetric, and even its half is 2 TB at a million settings; a million is still the first stop past 1 TB", () => {
    expect(cost(2).halfBytes).toBe(12);
    expect(bytes(cost(1e6).halfBytes)).toBe("2 TB");
    expect(f.firstTooBigHalf).toBe(1e6);
  });
  it("the guide's field notes read once each (no doubled 'a walk')", () => {
    const md = agentsMd(newtonGuide("// code"));
    expect(md).not.toMatch(/a walk A walk|a walk Turn/);
  });
});
