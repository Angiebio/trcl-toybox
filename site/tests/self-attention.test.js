// tests/self-attention.test.js · the promises behind Toy 12.2, "Queries, Keys and Values".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the verdict's weakest row and its two tips, checked on every dial setting)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
// Philosophical: the page says "without places no setting can do it", "the row for chased is the
// same, only reordered", "turning back one tick looks one word back", "dividing by √d brings typical
// scores back to about 1". Each is checked here, the strong ones exhaustively.

import { describe, expect, it } from "vitest";
import { clockHand, wordNumbers, queryRecipe, head, heads, TICK, KEY_RECIPE, VALUE_RECIPE } from "../src/toys/self-attention/heads.js";
import { MEANING, SENTENCES, DIALS, START_DIALS, JOBS, DIMS, KEYS, run, shown, doesJob, jobsNow, spread, draw, meaningsOf, weakest } from "../src/toys/self-attention/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/self-attention/steps.js";
import { facts, GOAL, selfAttentionGuide } from "../src/toys/self-attention/guide.js";
import { softmax } from "../src/widgets/bars/softmax.js";

const sum = (a) => a.reduce((x, y) => x + y, 0);
const f = facts();
const grid = (r) => { const o = []; for (let v = r.min; v <= r.max + 1e-9; v += r.step) o.push(+v.toFixed(2)); return o; };

describe("heads.js", () => {
  it("clock hands: word 1 at 12 o'clock, 2 at 2, 3 at 4, 4 at 6 (a tick is 60°), each of length 1", () => {
    expect(TICK).toBeCloseTo(Math.PI / 3, 12);
    const exp = [[0, 1], [Math.sqrt(3) / 2, 0.5], [Math.sqrt(3) / 2, -0.5], [0, -1]];
    exp.forEach((e, t) => { expect(clockHand(t)[0]).toBeCloseTo(e[0], 12); expect(clockHand(t)[1]).toBeCloseTo(e[1], 12); expect(Math.hypot(...clockHand(t))).toBeCloseTo(1, 12); });
  });
  it("turning the query n ticks makes its place part point at word t + n's hand (the 'turn' is exact)", () => {
    for (const n of [-2, -1, 0, 1, 2]) for (let t = 0; t < 4; t++) {
      const R = queryRecipe({ meaning: 0, place: 1, turn: n });
      const x = [0, 0, ...clockHand(t)];
      const q = R.map((row) => row.reduce((s, v, i) => s + v * x[i], 0));
      expect(q[2]).toBeCloseTo(clockHand(t + n)[0], 12);
      expect(q[3]).toBeCloseTo(clockHand(t + n)[1], 12);
    }
  });
  it("a word's four numbers are its meaning and its place (zeros with places off)", () => {
    const xs = wordNumbers([[1, 2], [3, 4]], true);
    expect(xs[0].slice(0, 2)).toEqual([1, 2]);
    expect(xs[1].slice(2)).toEqual(clockHand(1));
    expect(wordNumbers([[1, 2]], false)[0]).toEqual([1, 2, 0, 0]);
  });
  it("keys copy the four numbers; values keep the meaning; scores are divided by √4 = 2", () => {
    expect(KEY_RECIPE).toHaveLength(4);
    expect(VALUE_RECIPE).toHaveLength(2);
    const h = head(meaningsOf("a"), { dials: START_DIALS, places: true, scaled: true });
    expect(h.scale).toBe(2);
    expect(h.V[0]).toEqual(MEANING.Siggy);
    for (const r of h.rows) expect(sum(r.shares)).toBeCloseTo(1, 12);
  });
  it("several heads: each word gets every head's mix, joined end to end", () => {
    const o = heads(meaningsOf("a"), { dials: [START_DIALS, { meaning: 0, place: 4, turn: -1 }], places: true, scaled: true });
    expect(o.joined[2]).toEqual([...o.heads[0].rows[2].mix, ...o.heads[1].rows[2].mix]);
  });
});

describe("why order is invisible, and how places fix it", () => {
  it("without places, flipping the sentence gives every word the same row, only reordered (every dial setting)", () => {
    const A = SENTENCES[0].words, B = SENTENCES[1].words;
    for (const meaning of grid(DIALS.meaning)) {
      const ra = run("a", { dials: [{ meaning, place: 3, turn: 1 }], places: false, scaled: true }).heads[0].rows;
      const rb = run("b", { dials: [{ meaning, place: 3, turn: 1 }], places: false, scaled: true }).heads[0].rows;
      A.forEach((w, i) => {
        const j = B.indexOf(w);
        A.forEach((u, c) => expect(rb[j].shares[B.indexOf(u)]).toBeCloseTo(ra[i].shares[c], 12));
      });
    }
  });
  it("without places no dial setting does either job (all of them tried, dividing on and off)", () => {
    for (const k of ["noPlacesScaled", "noPlacesRaw"]) { expect(f.count[k].back).toBe(0); expect(f.count[k].ahead).toBe(0); }
    expect(f.settings).toBe(grid(DIALS.meaning).length * grid(DIALS.place).length * grid(DIALS.turn).length);
  });
  it("with places, some settings look back and some look ahead; a turn the wrong way never does", () => {
    expect(f.count.placesScaled.back).toBeGreaterThan(0);
    expect(f.count.placesScaled.ahead).toBeGreaterThan(0);
    for (const meaning of grid(DIALS.meaning)) for (const place of grid(DIALS.place)) {
      expect(doesJob({ meaning, place, turn: 1 }, -1, { places: true, scaled: true })).toBe(false);
      expect(doesJob({ meaning, place, turn: -1 }, 1, { places: true, scaled: true })).toBe(false);
    }
    expect(doesJob({ meaning: 0, place: 6, turn: -1 }, -1, { places: true, scaled: true })).toBe(true);
    expect(doesJob({ meaning: 0, place: 6, turn: 1 }, 1, { places: true, scaled: true })).toBe(true);
  });
  it("one head can't do both jobs at once; two heads can", () => {
    for (const meaning of grid(DIALS.meaning)) for (const place of grid(DIALS.place)) for (const turn of grid(DIALS.turn)) {
      const d = { meaning, place, turn };
      expect(doesJob(d, -1, { places: true, scaled: true }) && doesJob(d, 1, { places: true, scaled: true })).toBe(false);
    }
    expect(jobsNow({ dials: [{ meaning: 0, place: 6, turn: -1 }, { meaning: 0, place: 6, turn: 1 }], places: true, scaled: true })).toEqual(["back", "ahead", "both"]);
  });
});

describe("the tour's words, at their presets", () => {
  it("step 1: chased looks most at itself; Siggy looks at herself and the mouse about equally", () => {
    const r = f.content;
    expect(r[1].indexOf(Math.max(...r[1]))).toBe(1);
    expect(Math.abs(r[0][0] - r[0][3])).toBeLessThan(0.03);
  });
  it("step 4: with places on, meaning 0 and place 4 (no turn), each word looks most at itself, in both sentences", () => {
    for (const k of ["a", "b"]) {
      const rows = run(k, { dials: [{ meaning: 0, place: 4, turn: 0 }], places: true, scaled: true }).heads[0].rows;
      rows.forEach((r, t) => expect(r.shares.indexOf(Math.max(...r.shares))).toBe(t));
    }
  });
  it("no preset does a job, and every step's preset uses known parts", () => {
    for (const st of STEPS) {
      const s = st.set;
      const dials = st.show.includes("head2") ? [s.head1, s.head2] : [s.head1];
      expect(jobsNow({ dials, places: s.places, scaled: s.scaled }), st.id).toEqual([]);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
      expect(st.task).toBeTruthy();
    }
    expect(f.startJobs).toEqual([]);
  });
  it("step 2's note: with the meaning dial at −1, each word looks most at the word least like it", () => {
    const ws = SENTENCES[0].words;
    const rows = run("a", { dials: [{ ...START_DIALS, meaning: -1 }], places: false, scaled: true }).heads[0].rows;
    rows.forEach((r, t) => {
      const dots = ws.map((w) => MEANING[w][0] * MEANING[ws[t]][0] + MEANING[w][1] * MEANING[ws[t]][1]);
      expect(r.shares.indexOf(Math.max(...r.shares))).toBe(dots.indexOf(Math.min(...dots)));
    });
    expect(STEPS.find((s) => s.id === "recipe").note).toMatch(/least like it/);
  });
  it("step 5's flip: with places (meaning 0, place 4), 'chased' gives 'mouse' a different share in each sentence", () => {
    const d = { dials: [{ meaning: 0, place: 4, turn: 0 }], places: true, scaled: true };
    const a = run("a", d).heads[0].rows[1].shares[3]; // chased is word 2, mouse word 4
    const b = run("b", d).heads[0].rows[2].shares[1]; // chased is word 3, mouse word 2
    expect(shown([a, 1 - a])[0]).toBeCloseTo(0.03, 2);
    expect(shown([b, 1 - b])[0]).toBeCloseTo(0.21, 2);
  });
  it("the steps run: everyone, recipe, √d, flip, places, heads (√d before places, so places lead into the challenge)", () => {
    expect(STEPS.map((s) => s.id)).toEqual(["all", "recipe", "sqrt", "flip", "places", "heads"]);
  });
  it("step 2: turning the meaning dial to −1 changes every row at once", () => {
    const a = run("a", { dials: [START_DIALS], places: false, scaled: true }).heads[0].rows;
    const b = run("a", { dials: [{ ...START_DIALS, meaning: -1 }], places: false, scaled: true }).heads[0].rows;
    a.forEach((r, t) => expect(r.shares).not.toEqual(b[t].shares));
  });
});

describe("why divide by √d", () => {
  it("random dot products have a typical size near √d; dividing brings it near 1 (medians over 200 draws)", () => {
    for (const d of [128, 512]) {
      expect(Math.abs(f.sq[`${d}r`].rms / Math.sqrt(d) - 1)).toBeLessThan(0.2);
      expect(f.sq[`${d}s`].rms).toBeGreaterThan(0.7);
      expect(f.sq[`${d}s`].rms).toBeLessThan(1.3);
    }
  });
  it("without dividing, long arrows make softmax all-or-nothing and its slope vanishes; dividing keeps it moderate", () => {
    expect(f.sq["512r"].top).toBeGreaterThan(0.99);
    expect(f.sq["512r"].slope).toBeLessThan(0.001);
    expect(f.sq["512s"].top).toBeLessThan(0.6);
    expect(f.sq["512s"].slope).toBeGreaterThan(0.15);
    expect(f.sq["2r"].top).toBeLessThan(0.6); // short arrows were fine to begin with
  });
  it("dividing by √d is softmax at temperature √d (Toy 1.5)", () => {
    const { q, keys } = draw(32, 4);
    const raw = keys.map((k) => k.reduce((s, v, i) => s + v * q[i], 0));
    const a = spread(32, 4, true).shares, b = softmax(raw, Math.sqrt(32));
    a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 12));
  });
  it("draws are replayable and have the stated shape", () => {
    expect(draw(8, 3)).toEqual(draw(8, 3));
    expect(draw(8, 3).keys).toHaveLength(KEYS);
    expect(draw(512, 1).q).toHaveLength(512);
    expect(DIMS).toEqual([2, 8, 32, 128, 512]);
  });
});

describe("the verdict's tips (toy.js verdict())", () => {
  const steps = (lo, hi, d) => { const xs = []; for (let v = lo; v <= hi + 1e-9; v += d) xs.push(+v.toFixed(2)); return xs; };
  it("weakest() is the row a job judges: a head does a job exactly when its weakest row is 0.50 or more", () => {
    for (const scaled of [true, false]) for (const m of steps(-2, 2, 0.5)) for (const p of steps(0, 6, 0.5)) for (const turn of [-1, 1]) {
      const d = { meaning: m, place: p, turn }, o = { places: true, scaled };
      expect(weakest(d, turn, o).share >= 0.5, `${m} ${p} ${turn}`).toBe(doesJob(d, turn, o));
    }
  });
  it("'Try more Place' is true: turning Place up to full never lowers the weakest row's share", () => {
    for (const scaled of [true, false]) for (const m of steps(-2, 2, 0.5)) for (const p of steps(0, 5.5, 0.5)) for (const turn of [-1, 1]) {
      const o = { places: true, scaled };
      expect(weakest({ meaning: m, place: DIALS.place.max, turn }, turn, o).share).toBeGreaterThanOrEqual(weakest({ meaning: m, place: p, turn }, turn, o).share);
    }
  });
  it("'Try Meaning nearer 0' is true: at full Place, meaning 0 does each job, with or without dividing", () => {
    for (const scaled of [true, false]) for (const turn of [-1, 1]) expect(doesJob({ meaning: 0, place: DIALS.place.max, turn }, turn, { places: true, scaled })).toBe(true);
  });
});

describe("the guide for AI helpers", () => {
  it("states the page's goal and the hedge on √d", () => {
    const g = selfAttentionGuide("// code");
    expect(g.goal.startsWith(GOAL[0].toUpperCase() + GOAL.slice(1))).toBe(true);
    const text = JSON.stringify(g);
    expect(text).toMatch(/suspect/);
    expect(text).toMatch(/permutation-equivariant/);
    expect(g.steps).toBe(STEPS);
    expect(JOBS).toHaveLength(3);
  });
  it("the printed shares the jobs are judged on add up to 1.00", () => {
    const rows = run("a", { dials: [{ meaning: 0, place: 6, turn: -1 }], places: true, scaled: true }).heads[0].rows;
    for (const r of rows) expect(Math.round(sum(shown(r.shares)) * 100)).toBe(100);
  });
});
