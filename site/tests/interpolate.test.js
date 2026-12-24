// tests/interpolate.test.js · the promises behind Toy 6.2, "Connect the Bumps", and the fit widget's
// bumps.js under it.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
// Philosophical: this toy makes four claims with numbers: narrow bumps make a picket fence, a middle
// width hugs the truth, wide bumps make the weights (not the curve) go wild, and wobbly dots are
// better smoothed than passed through. Each is checked here, the bump arithmetic against a second
// route to the same answer, and the "usually" claims over 200 made-up days.

import { describe, expect, it } from "vitest";
import { bump, spaced, fitBumps } from "../src/widgets/fit/bumps.js";
import { solve, svd } from "../src/widgets/fit/svd.js";
import { SHAKY, NONSENSE } from "../src/widgets/fit/fit.js";
import { HOURS, WIDTHS, LEASHES, FEW, NUDGE, NUDGE_DOT, PAGE_DAY, RULES, NOTES, exactDots, dayDots, fitFor, offBy, sag, through, notesFor, words, centresFor, throughBest } from "../src/toys/interpolate/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/interpolate/steps.js";
import { search, polyThrough, nudge } from "../src/toys/interpolate/search.js";
import { interpolateGuide, GOAL } from "../src/toys/interpolate/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { RHYTHM } from "../src/toys/zoomies.js";

const F = search();
// Gaussian elimination with partial pivoting: a second route for small, well-behaved systems.
function gaussSolve(M, b) {
  const n = b.length, A = M.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = c + 1; r < n; r++) { const f = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = A[r][n]; for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k]; x[r] = s / A[r][r]; }
  return x;
}
const design = (dots, centers, sigma) => dots.map((d) => centers.map((c) => bump(d.x, c, sigma)));
// Cholesky: succeeds exactly when a symmetric matrix is positive definite
function cholesky(A) {
  const n = A.length, L = A.map(() => new Array(n).fill(0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
    let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
    if (i === j) { if (!(s > 0)) return null; L[i][i] = Math.sqrt(s); } else L[i][j] = s / L[j][j];
  }
  return L;
}

describe("bumps.js: the arithmetic", () => {
  it("a bump is 1 at its center and e^(−1/2) one width away, on both sides", () => {
    expect(bump(5, 5, 2)).toBe(1);
    expect(bump(7, 5, 2)).toBeCloseTo(Math.exp(-0.5), 14);
    expect(bump(3, 5, 2)).toBeCloseTo(Math.exp(-0.5), 14);
  });
  it("spaced puts k centers in the middles of k equal slices", () => {
    expect(spaced(4, [0, 24])).toEqual([3, 9, 15, 21]);
  });
  it("a bump on every dot passes through every dot, exact or wobbly, at every width it agrees to draw", () => {
    for (const dots of [exactDots(), dayDots(1), dayDots(PAGE_DAY)]) {
      for (const sigma of WIDTHS) {
        const m = fitFor({ dots, sigma });
        if (!m.ok) continue;
        // the shakier the fit, the more digits rounding takes from the miss on the dots
        expect(through(m.predict, dots)).toBeLessThan(Math.max(1e-9, m.cond * 1e-13));
      }
    }
  });
  it("its weights agree with Gaussian elimination on Φw = y (a second route), where the fit is calm", () => {
    const dots = exactDots();
    for (const sigma of [0.5, 1, 2, 2.5]) {
      const want = gaussSolve(design(dots, HOURS, sigma), dots.map((d) => d.y));
      fitFor({ dots, sigma }).weights.forEach((w, j) => expect(w).toBeCloseTo(want[j], 8));
    }
  });
  it("with distinct hours the bump-on-every-dot table is positive definite, so exactly one set of weights fits", () => {
    for (const sigma of [0.25, 1, 2.5, 4]) {
      const A = design(exactDots(), HOURS, sigma);
      for (let i = 0; i < A.length; i++) for (let j = 0; j < A.length; j++) expect(A[i][j]).toBe(A[j][i]);
      expect(cholesky(A)).not.toBeNull();
    }
  });
  it("a few bumps is least squares: it agrees with the normal equations", () => {
    const dots = dayDots(3), centers = spaced(5, [0, 24]), A = design(dots, centers, 3);
    const AtA = centers.map((_, i) => centers.map((__, j) => A.reduce((s, r) => s + r[i] * r[j], 0)));
    const Aty = centers.map((_, i) => A.reduce((s, r, k) => s + r[i] * dots[k].y, 0));
    const want = gaussSolve(AtA, Aty);
    fitFor({ dots, mode: "few", count: 5, sigma: 3 }).weights.forEach((w, j) => expect(w).toBeCloseTo(want[j], 8));
  });
  it("the leash is ridge: (AᵀA + N·leash·I) w = Aᵀy, and it calms the weights and the shakiness", () => {
    const dots = dayDots(PAGE_DAY), A = design(dots, HOURS, 3), N = dots.length;
    for (const leash of [0.001, 0.03, 0.3]) {
      const AtA = HOURS.map((_, i) => HOURS.map((__, j) => A.reduce((s, r) => s + r[i] * r[j], 0) + (i === j ? N * leash : 0)));
      const Aty = HOURS.map((_, i) => A.reduce((s, r, k) => s + r[i] * dots[k].y, 0));
      const want = gaussSolve(AtA, Aty);
      fitFor({ dots, sigma: 3, leash }).weights.forEach((w, j) => expect(w).toBeCloseTo(want[j], 7));
    }
    const conds = LEASHES.map((leash) => fitFor({ dots, sigma: 3, leash }).cond);
    conds.forEach((c, i) => { if (i) expect(c).toBeLessThanOrEqual(conds[i - 1] * (1 + 1e-9)); });
    expect(through(fitFor({ dots, sigma: 3, leash: 0.03 }).predict, dots)).toBeGreaterThan(0.1); // no longer through every dot
  });
  it("shakiness is the condition number: largest ÷ smallest singular value with no leash", () => {
    const A = design(exactDots(), HOURS, 2);
    const { s } = svd(A);
    expect(fitFor({ dots: exactDots(), sigma: 2 }).cond).toBeCloseTo(s[0] / s[s.length - 1], 6);
  });
  it("says so when two bumps sit in the same place, and refuses past NONSENSE", () => {
    const dots = exactDots();
    expect(fitBumps(dots, { centers: [3, 3, 9], sigma: 2 }).status).toBe("twins");
    const wide = fitFor({ dots, sigma: 10 });
    expect(wide.ok).toBe(false);
    expect(wide.status).toBe("nonsense");
    expect(wide.cond).toBeGreaterThan(NONSENSE);
    expect(fitBumps([], { centers: [1], sigma: 1 }).status).toBe("empty");
  });
});

describe("the exact readings, width by width (the page's sentences)", () => {
  it("shakiness rises with every step wider", () => {
    F.table.forEach((r, i) => { if (i) expect(r.cond).toBeGreaterThan(F.table[i - 1].cond * 0.999999); });
  });
  it("narrow widths make a picket fence: 0.25, 0.35 and 0.5 hours sag below 1 between dots, wider ones don't", () => {
    expect(F.picket).toEqual([0.25, 0.35, 0.5]);
    expect(F.table[0].sag).toBeLessThan(0.01); // nearly to the floor
  });
  it("1.5 to 3 hours stay within 0.1 of her real rhythm without turning shaky; 2.5 is the best", () => {
    expect(F.hug).toEqual([1.5, 2, 2.5, 3]);
    expect(F.best.sigma).toBe(2.5);
    expect(F.best.off).toBeLessThan(0.03);
  });
  it("it turns shaky at 4 hours (past a million), with weights in the thousands, and the toy refuses from 7", () => {
    expect(F.firstShaky.sigma).toBe(4);
    expect(F.firstShaky.cond).toBeGreaterThan(SHAKY);
    expect(F.firstShaky.biggest).toBeGreaterThan(10000);
    expect(F.firstRefused.sigma).toBe(7);
    expect(F.table.filter((r) => !r.ok).map((r) => r.sigma)).toEqual([7, 8, 10]);
  });
  it("past the shaky point the weights head into the millions (step 4's words)", () => {
    expect(F.table.find((r) => r.sigma === 5).biggest).toBeGreaterThan(5e5);
    expect(F.table.find((r) => r.sigma === 6).biggest).toBeGreaterThan(1e7);
  });
  it("very wide bumps drift toward the one polynomial of degree 11 or less through all twelve dots; its big miss is mostly extrapolation", () => {
    expect(F.poly.inside).toBeLessThan(F.poly.off / 3);
    const poly = polyThrough(exactDots());
    exactDots().forEach((d) => expect(poly(d.x)).toBeCloseTo(d.y, 8));
    for (let i = 1; i < F.toward.length; i++) expect(F.toward[i].fromPoly).toBeLessThan(F.toward[i - 1].fromPoly);
    for (let i = 1; i < F.toward.length; i++) expect(F.toward[i].off).toBeGreaterThan(F.toward[i - 1].off);
    expect(F.poly.off).toBeGreaterThan(F.toward.at(-1).off);
  });
  it("the nudge: at a calm width weights and curve move about as much as the dot; at a shaky width the weights swing by hundreds while the curve moves a few hundredths", () => {
    expect(F.calm.curve).toBeLessThan(2 * NUDGE);
    expect(F.calm.weights).toBeLessThan(100 * NUDGE);
    expect(F.wild.weights).toBeGreaterThan(100);
    expect(F.wild.curve).toBeLessThan(0.1);
    expect(F.wild.weights / F.wild.curve).toBeGreaterThan(1000);
    expect(nudge(exactDots(), 10)).toBeNull(); // nothing to compare once the toy refuses
  });
});

describe("wobbly days", () => {
  it("on the page's day, a leash or a few bumps beat the best curve through every dot, at many settings", () => {
    expect(throughBest(dayDots(PAGE_DAY))).toEqual(F.page.interp);
    expect(F.page.smooth.off).toBeLessThan(F.page.interp.off - 0.1);
    expect(F.page.beat).toBeGreaterThan(20);
  });
  it("step 6's preset width (3 hours) beats it with the leash alone, and too much leash loses again (underfitting)", () => {
    const dots = dayDots(PAGE_DAY), wi = STEPS.find((s) => s.id === "leash").set.wi, bench = throughBest(dots).off;
    const offs = LEASHES.map((leash) => offBy(fitFor({ dots, sigma: WIDTHS[wi], leash }).predict));
    expect(offs.some((o, i) => i > 0 && o < bench)).toBe(true);
    expect(offs[0]).toBeGreaterThan(bench);
    expect(offs.at(-1)).toBeGreaterThan(bench); // the firmest leash: worse than the best curve through every dot
    expect(offs.at(-1)).toBeGreaterThan(Math.min(...offs) + 1);
  });
  it("the smoothing note is reachable on every one of 200 days, and a curve through every dot can never earn it", () => {
    for (let d = 1; d <= 200; d++) {
      const dots = dayDots(d), bench = throughBest(dots);
      for (const sigma of [1, 2.5, 4]) {
        const exactFit = fitFor({ dots, sigma });
        expect(notesFor({ touched: true, data: "day", mode: "every", leash: 0, fit: exactFit, bench }).smooth).toBe(false);
      }
    }
    expect(F.days.smoothWins).toBe(200); // some leash or few-bump setting beats each day's bench
  });
  it("over 200 days smoothing beat the best curve through every dot on every one, and the page's day is typical", () => {
    expect(F.days.smoothWins).toBe(F.days.n);
    expect(F.days.n).toBe(200);
    expect(F.days.smooth).toBeLessThan(F.days.interp);
    expect(Math.abs((F.page.interp.off - F.page.smooth.off) - F.days.medianWin)).toBeLessThan(0.05);
  });
  it("each New day is a new day, and the same one for everyone", () => {
    expect(dayDots(PAGE_DAY + 1)).not.toEqual(dayDots(PAGE_DAY));
    expect(dayDots(PAGE_DAY)).toEqual(dayDots(PAGE_DAY));
    expect(dayDots().map((d) => d.x)).toEqual(HOURS);
  });
});

describe("the tour and the field notes", () => {
  const presetFit = (set) => fitFor({ dots: set.data === "day" ? dayDots(PAGE_DAY) : exactDots(), mode: set.mode, count: FEW.start, sigma: WIDTHS[set.wi], leash: LEASHES[set.li] });
  const presetBench = (set) => (set.data === "day" ? throughBest(dayDots(PAGE_DAY)) : null);
  it("has seven steps whose shows name real groups", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
  });
  it("no preset earns a note: they count only after the learner sets something", () => {
    for (const s of STEPS) {
      const earned = notesFor({ touched: false, data: s.set.data, mode: s.set.mode, leash: LEASHES[s.set.li], fit: presetFit(s.set), bench: presetBench(s.set) });
      expect(Object.values(earned).some(Boolean)).toBe(false);
    }
  });
  it("even counted, only the two steps that show a problem on purpose would meet a note's condition (fence: picket; giveup: shaky); the challenge preset meets none", () => {
    const met = STEPS.map((s) => {
      const e = notesFor({ touched: true, data: s.set.data, mode: s.set.mode, leash: LEASHES[s.set.li], fit: presetFit(s.set), bench: presetBench(s.set) });
      return [s.id, Object.keys(e).filter((k) => e[k])];
    });
    expect(Object.fromEntries(met)).toEqual({ fence: ["picket"], parts: [], wide: [], giveup: ["shaky"], wobbles: [], leash: [], challenge: [] });
  });
  it("step 1's ask works: from its preset, widening fills in the gaps (no sag below 1 from 0.7 hours on)", () => {
    expect(sag(fitFor({ dots: exactDots(), sigma: 0.7 }).predict)).toBeGreaterThan(RULES.picket);
  });
  it("step 3's preset is calm and its ask (4 hours or more) is shaky", () => {
    const s = STEPS.find((x) => x.id === "wide");
    expect(presetFit(s.set).status).toBe("ok");
    expect(fitFor({ dots: exactDots(), sigma: 4 }).status).toBe("shaky");
  });
  it("every note can be earned from the bench", () => {
    const dots = exactDots(), day = dayDots(PAGE_DAY);
    const e = (data, d, sigma, leash = 0) => notesFor({ touched: true, data, mode: "every", leash, fit: fitFor({ dots: d, sigma, leash }), bench: data === "day" ? throughBest(d) : null });
    expect(e("exact", dots, 0.35).picket).toBe(true);
    expect(e("exact", dots, 2.5).hug).toBe(true);
    expect(e("exact", dots, 5).shaky).toBe(true);
    expect(e("exact", dots, 8).shaky).toBe(true); // refused counts as past shaky
    expect(e("day", day, F.page.smooth.sigma, F.page.smooth.leash ?? 0).smooth).toBe(true);
    expect(NOTES.map((n) => n.key)).toEqual(["picket", "hug", "shaky", "smooth"]);
  });
  it("the hug note never counts a shaky or a smoothed fit", () => {
    const dots = exactDots();
    expect(notesFor({ touched: true, data: "exact", mode: "every", leash: 0.001, fit: fitFor({ dots, sigma: 2.5, leash: 0.001 }) }).hug).toBe(false);
  });
});

describe("words for big numbers, and the guide", () => {
  it("reads big numbers the way the page prints them", () => {
    expect(words(533.2)).toBe("533");
    expect(words(14061.5)).toBe("14,062");
    expect(words(1.04e6)).toBe("1.0 million");
    expect(words(4.81e9)).toBe("4.8 billion");
    expect(words(1.41e11)).toBe("141 billion");
    expect(words(1.71)).toBe("1.71");
    expect(words(Infinity)).toBe("endless");
  });
  it("the AI helper's guide has the page's goal and only this page's controls", () => {
    const md = agentsMd(interpolateGuide("// code"));
    expect(md).toContain(GOAL);
    for (const word of ["Nudge", "leash", "A few bumps", "New day"]) expect(md.toLowerCase()).toContain(word.toLowerCase());
    expect(md).not.toMatch(/drag a dot|tap the paper/i);
    expect(centresFor("every", 0, exactDots())).toEqual(HOURS);
    expect(RHYTHM(6.5)).toBeGreaterThan(6);
    expect(NUDGE_DOT).toBe(6);
  });
});
