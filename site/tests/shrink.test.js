// tests/shrink.test.js · the promises behind Toy 5.4, "Shrink the Weights".
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/shrink-gemini/): the look-alikes step against its own preset; Fig. 2's biggest
//   weight keeps its sign; the diamond's corners and edges in 11 dimensions; the flat line's height;
//   six dots (L1 at most 5 terms, L2 all 11); 24 checks, 12 and 12.
// Philosophical: "L2 never zeroes, L1 drops terms, the dot catches on a corner" are three sentences
// that would be easy to say and wrong to mean. Each is checked here, on day 1 and over 200 days.

import { describe, expect, it } from "vitest";
import { DEGREE, LEASH, LEN_STEPS, NOTES, RULES, day1, lamText, notesFor, DAY, biggestWeight } from "../src/toys/shrink/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/shrink/steps.js";
import { search, sixDots } from "../src/toys/shrink/search.js";
import { shrinkGuide, GOAL } from "../src/toys/shrink/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { fitter, twoTerms, byLeash } from "../src/widgets/fit/measure.js";
import { polyTerms } from "../src/widgets/fit/fit.js";

const F = search();
const d = day1();

describe("day 1 at every strength (the page's numbers)", () => {
  it("with no leash the curve is the wild one from Toy 5.1 (practice 0.00, quiz 5.37)", () => {
    expect(F.l2[0].practice).toBeLessThan(0.005);
    expect(F.l2[0].hidden).toBeCloseTo(5.37, 2);
  });
  it("'even the faintest leash calms it': at 10⁻⁹ the L2 quiz miss drops and the curve's swing shrinks", () => {
    expect(F.l2[1].hidden).toBeLessThan(F.l2[0].hidden);
    const swing = (lam) => { const m = fitter({ degree: DEGREE, domain: DAY, leash: lam ? "l2" : "none", lam })(d.practice); let hi = 0; for (let x = 0; x <= 24; x += 0.02) hi = Math.max(hi, Math.abs(m.predict(x))); return hi; };
    expect(swing(LEASH[1])).toBeLessThan(swing(0));
  });
  it("'how tight?': L2's practice miss rises at every notch; the quiz miss rises again at the top; at 10 the curve is nearly flat", () => {
    for (let i = 1; i < LEASH.length; i++) expect(F.l2[i].practice).toBeGreaterThan(F.l2[i - 1].practice);
    expect(F.l2.at(-1).hidden).toBeGreaterThan(F.l2[F.bestL2].hidden * 1.5);
    const flat = F.l1.at(-1).practice; // L1 at 10 is exactly flat
    expect(Math.abs(F.l2.at(-1).practice - flat) / flat).toBeLessThan(0.1);
  });
  it("L2 never sets a weight to exactly zero at any notch; L1's terms in use only go down as it tightens (on day 1)", () => {
    for (const r of F.l2) expect(r.used).toBe(DEGREE);
    for (let i = 1; i < LEASH.length; i++) expect(F.l1[i].used).toBeLessThanOrEqual(F.l1[i - 1].used);
    expect(F.l1.at(-1).used).toBe(0);
  });
  it("L2 within 10% of its best is reachable at more than one notch, and no preset lands there", () => {
    const sweet = F.l2.map((r, i) => (i && r.hidden <= F.l2[F.bestL2].hidden * RULES.sweet ? i : null)).filter((x) => x !== null);
    expect(sweet.length).toBeGreaterThanOrEqual(2);
    for (const s of STEPS) if (s.set.kind === "l2") expect(sweet, s.id).not.toContain(s.set.at);
  });
  it("L1 keeps 1–3 terms at some notch, and drops everything at the top", () => {
    expect(F.l1.some((r, i) => i && r.used >= 1 && r.used <= RULES.few)).toBe(true);
  });
});

describe("Fig. 4, the two-weight picture", () => {
  const two = twoTerms(d.practice, DAY);
  it("its dot is the true constrained answer: on the boundary, and lower error than any other allowed point we try", () => {
    for (const kind of ["l1", "l2"]) for (const f of [0.15, 0.5, 0.85]) {
      const len = f * two.budget(kind, two.ols), w = two.within(kind, len);
      expect(two.budget(kind, w)).toBeCloseTo(len, 6);
      for (let a = 0; a < 2 * Math.PI; a += 0.05) {
        // points on the same boundary (diamond or circle) can't beat the dot
        const p = kind === "l2" ? [len * Math.cos(a), len * Math.sin(a)] : (() => { const c = Math.cos(a), s = Math.sin(a), n = Math.abs(c) + Math.abs(s); return [(len * c) / n, (len * s) / n]; })();
        expect(two.err(p)).toBeGreaterThanOrEqual(two.err(w) - 1e-12);
      }
    }
  });
  it("every leash length matches a strength: the L1 dot at a length equals the L1 answer at the matching λ", () => {
    const w = two.within("l1", 0.5 * two.budget("l1", two.ols));
    // find λ with the same size by halving
    let lo = 0, hi = 2;
    for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (two.budget("l1", two.at("l1", m)) > two.budget("l1", w)) lo = m; else hi = m; }
    two.at("l1", hi).forEach((v, j) => expect(v).toBeCloseTo(w[j], 4));
  });
  it("the L1 dot sits on a corner for short leashes (5% to 20%), and L2's never touches an axis", () => {
    expect(F.corner.map((c, i) => (c ? i : null)).filter((x) => x !== null)).toEqual([1, 2, 3, 4]);
    expect(F.l2Axis).toBe(false);
    expect(F.corner[LEN_STEPS]).toBe(false); // the preset length (all of it) isn't a corner
  });
  it("u and u² barely overlap on these dots, while u, u³ and u⁵ are near look-alikes (the 'lookalikes' step)", () => {
    expect(Math.abs(two.G[0][1])).toBeLessThan(0.1);
    const corr = (a, b) => twoTerms(d.practice, DAY, [a, b]).G[0][1];
    expect(corr(1, 3)).toBeGreaterThan(0.85);
    expect(corr(3, 5)).toBeGreaterThan(0.85);
    expect(corr(2, 4)).toBeGreaterThan(0.85);
  });
});

describe("over 200 days (the page's 'What we found')", () => {
  it("the best L2 strength halves the no-leash quiz miss on most days; L2 never zeroes a weight; L1 at its best drops terms", () => {
    expect(F.days).toBe(200);
    expect(F.halved).toBe(176);
    expect(F.l2EverZero).toBe(0);
    expect(F.l1Dropped).toBe(197);
    expect(F.medianUsedAtBest).toBe(7);
  });
  it("nudging one dot can swap which terms L1 keeps (the lookalikes step's task)", () => {
    const at = STEPS.find((s) => s.id === "lookalikes").set.at, lam = LEASH[at];
    const keep = (pts) => fitter({ degree: DEGREE, domain: DAY, leash: "l1", lam })(pts).weights.map((v) => v !== 0).join("");
    const base = keep(d.practice);
    let swapped = false;
    for (let i = 0; i < d.practice.length && !swapped; i++) for (const dy of [-0.5, 0.5]) {
      const moved = d.practice.map((p, k) => (k === i ? { ...p, y: p.y + dy } : p));
      if (keep(moved) !== base) swapped = true;
    }
    expect(swapped).toBe(true);
  });
});

describe("the tour, the notes and the guide", () => {
  it("has 5–8 steps with known groups; the last shows everything", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    expect(STEPS.at(-1).show).toEqual(SHOW_ALL);
  });
  it("no preset earns a note; every note is earnable by the learner", () => {
    for (const s of STEPS) {
      const lam = s.set.kind === "none" ? 0 : LEASH[s.set.at];
      const m = fitter({ degree: DEGREE, domain: DAY, leash: lam ? s.set.kind : "none", lam })(d.practice);
      const earned = notesFor({ touched: false, kind: s.set.kind, lam, quiz: 1, bestL2: 1, used: m.used, two: [0, 1] });
      expect(Object.values(earned).some(Boolean), s.id).toBe(false);
    }
    const yes = (b) => notesFor({ touched: true, quiz: 1.3, bestL2: 1.3, used: 2, two: [0, -0.1], lam: 0.1, ...b });
    expect(yes({ kind: "l2" }).tamed).toBe(true);
    expect(yes({ kind: "l1" }).few).toBe(true);
    expect(yes({ kind: "l1" }).corner).toBe(true);
    expect(yes({ kind: "l1", used: 0 }).flat).toBe(true);
    expect(NOTES).toHaveLength(4);
  });
  it("writes strengths for people", () => {
    expect(lamText(0)).toBe("none");
    expect(lamText(0.0032)).toBe("0.0032");
    expect(lamText(10)).toBe("10");
    expect(lamText(1e-9)).toBe("10\u207b\u2079");
    expect(lamText(3.2e-6)).toBe("3.2 \u00d7 10\u207b\u2076");
  });
  it("the guide builds with the page's goal and no undefined", () => {
    const md = agentsMd(shrinkGuide("// code"));
    expect(md).toContain("Shrink the Weights");
    expect(md).toContain(GOAL);
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
  it("the degree really is 11 and the slider runs from a billionth to 10", () => {
    expect(polyTerms(DEGREE, DAY).names).toHaveLength(11);
    expect(LEASH[1]).toBe(1e-9);
    expect(byLeash(d.practice, [], { degree: DEGREE, domain: DAY, leash: "l1" })).toHaveLength(LEASH.length);
  });
});

describe("v0.2: what GPT's review asked us to make true", () => {
  it("L2 shrinks the weights as a group (total size falls at every notch) even though single weights can grow or flip", () => {
    let grow = 0, flips = 0;
    for (let i = 2; i < F.l2.length; i++) {
      const a = F.l2[i - 1].weights, b = F.l2[i].weights;
      expect(Math.hypot(...b)).toBeLessThan(Math.hypot(...a));
      for (let j = 0; j < DEGREE; j++) { if (Math.abs(b[j]) > Math.abs(a[j]) + 1e-12) grow++; if (Math.sign(a[j]) !== Math.sign(b[j])) flips++; }
    }
    expect(grow).toBe(30);
    expect(flips).toBe(17);
    expect(STEPS.find((s) => s.id === "l2").say).toMatch(/as a group/);
    expect(STEPS.find((s) => s.id === "l2").say).not.toMatch(/Every weight gets pulled/);
  });
  it("step 1 explains the dots, the quiz, the shapes and a miss before asking for anything", () => {
    const s = STEPS[0];
    expect(s.say).toMatch(/made up 24 checks/); // v0.2: 12 practice and 12 quiz (it said 12 in all)
    expect(s.note).toMatch(/squeezed to run from −1 to 1/); // the shapes' algebra lives in the note now
    expect(s.say).toMatch(/quiz/);
    expect(s.say).toMatch(/negative weight flips/);
    expect(s.note).toMatch(/Lower is better/);
  });
});

describe("v0.2: Gemini's review, answered", () => {
  const at = STEPS.find((x) => x.id === "lookalikes").set.at, lam = LEASH[at];
  const l1 = (pts) => fitter({ degree: DEGREE, domain: DAY, leash: "l1", lam })(pts);
  const kept = (m) => m.weights.map((v, k) => (v !== 0 ? k + 1 : null)).filter(Boolean);
  const corr = (a, b) => twoTerms(d.practice, DAY, [a, b]).G[0][1];
  it("step 1's counts: 24 checks, 12 practice and 12 quiz", () => {
    expect(d.practice).toHaveLength(12); expect(d.hidden).toHaveLength(12);
    expect(STEPS[0].say).toContain("24 checks"); expect(STEPS[0].say).not.toMatch(/hidden miss/);
    expect(STEPS.find((x) => x.id === "l2").say).toContain("the quiz miss drops");
  });
  it("the look-alikes step says what L1 does at its own preset: keeps u to u⁶ and u¹¹, drops u⁷ to u¹⁰", () => {
    expect(lamText(lam)).toBe("0.0032");
    expect(kept(l1(d.practice))).toEqual([1, 2, 3, 4, 5, 6, 11]);
    for (const [a, b] of [[7, 9], [9, 11], [7, 11], [6, 8], [8, 10], [6, 10]]) expect(corr(a, b), `u${a}~u${b}`).toBeGreaterThan(0.97);
    expect(STEPS.find((x) => x.id === "lookalikes").say).toContain("keeps u¹¹ and u⁶ and drops u⁷ to u¹⁰");
  });
  it("nudging the 7:45 pm dot down half a point swaps u¹¹ for u⁷ (the page's example)", () => {
    const i = d.practice.findIndex((p) => Math.abs(p.x - 19.75) < 1e-9);
    expect(i).toBeGreaterThanOrEqual(0);
    const moved = d.practice.map((p, k) => (k === i ? { ...p, y: p.y - 0.5 } : p));
    const after = kept(l1(moved));
    expect(after).toContain(7); expect(after).not.toContain(11);
    expect(LEASH[14]).toBe(lam);
  });
  it("Fig. 2's biggest weight keeps its sign: at the look-alikes preset it's −26.3, on u⁴", () => {
    const b = biggestWeight(l1(d.practice).weights);
    expect(b.k).toBe(3); expect(b.value).toBeLessThan(0); expect(b.value.toFixed(1)).toBe("-26.3");
    expect(biggestWeight([0, 0, 0])).toEqual({ k: 0, value: 0 });
  });
  it("in 11 dimensions the diamond has 22 corners and 220 edges, each edge with only two weights alive", () => {
    // corners ±eᵢ; an edge joins two corners that aren't opposite: 2n·(2n − 2) ÷ 2 = 2n(n − 1)
    const n = DEGREE, corners = 2 * n;
    let edges = 0;
    for (let a = 0; a < corners; a++) for (let b = a + 1; b < corners; b++) if (a % n !== b % n) edges++;
    expect(corners).toBe(22); expect(edges).toBe(220);
  });
  it("the tightest L1 leash is a flat line at the practice dots' average (the baseline)", () => {
    const flat = fitter({ degree: DEGREE, domain: DAY, leash: "l1", lam: LEASH.at(-1) })(d.practice);
    const mean = d.practice.reduce((t, p) => t + p.y, 0) / d.practice.length;
    expect(flat.used).toBe(0);
    for (const x of [0, 6, 12, 18, 24]) expect(flat.predict(x)).toBeCloseTo(mean, 9);
  });
  it("six dots: no leash can't draw 11 terms; L2 keeps all 11; L1 keeps at most 5 at every strength", () => {
    const six = sixDots();
    expect(six.sets).toBe(80);
    expect(six.noLeashDraws).toBe(0);
    expect(six.l2Min).toBe(DEGREE);
    expect(six.l1Max).toBe(5);
  });
});
