// tests/cliffs.test.js · the promises behind Toy 4.3, "Cliffs and Valleys".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: the page says "no learning rate gets her home in 8 without a leash", "one step on
// the face throws her off the map", "the leash keeps the direction". Each sentence is a claim, and
// each claim gets a test.

import { describe, expect, it } from "vitest";
import { HILL, PAW, RATES, LEASHES, RULES, NOTES, walkFrom, notesFor, partsOf, indexOf } from "../src/toys/cliffs/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/cliffs/steps.js";
import { search } from "../src/toys/cliffs/search.js";
import { cliffsGuide } from "../src/toys/cliffs/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { steepness, leash, step, leashed } from "../src/widgets/landscape/leash.js";

const found = search();
const at = (id) => { const s = STEPS.find((x) => x.id === id).set; return walkFrom(PAW, s.rate, s.leash).run(); };

describe("leash.js does what its comments say", () => {
  it("leaves a gentle slope alone and shrinks a steep one to the leash's length, same direction", () => {
    expect(leash([0.3, 0.4], 1)).toEqual([0.3, 0.4]);
    const g = [30, -40], c = leash(g, 2);
    expect(steepness(c)).toBeCloseTo(2, 12);
    expect(c[0] / g[0]).toBeCloseTo(c[1] / g[1], 12); // one positive factor: the direction is kept
    expect(c[0] / g[0]).toBeGreaterThan(0);
  });
  it("no step is ever longer than learning rate × leash", () => {
    for (const g of [[100, 3], [-0.2, 0.1], [7, -7], [0, 45]]) for (const m of [0.25, 1, 5]) {
      const s = step([0, 0], g, 0.8, m);
      expect(Math.hypot(...s)).toBeLessThanOrEqual(0.8 * m + 1e-12);
    }
    expect(step([1, 1], [2, -4], 0.5)).toEqual([0, 3]); // no leash: Toy 2.3's step
  });
  it("as an optimizer, it notes how steep the ground really was when it cut, and nothing otherwise", () => {
    const o = leashed({ rate: 0.5, max: 1 });
    expect(o.next([0, 0], [3, 4], {}).note).toBe(5);
    expect(o.next([0, 0], [0.3, 0.4], {}).note).toBeNull();
  });
});

describe("the hill and its sliders", () => {
  it("the cliff's face is about 28 times steeper than the paw print (about 45 against 1.6)", () => {
    expect(found.plateau).toBeCloseTo(1.62, 2);
    expect(Math.round(found.face)).toBe(45);
    expect(Math.round(found.ratio)).toBe(28);
    expect(HILL.part(PAW)).toBe("plateau");
  });
  it("has 8 learning rates and 9 leashes; both sliders run small to big, and the leash ends at 'off'", () => {
    expect(RATES).toHaveLength(8); expect(LEASHES).toHaveLength(9);
    for (let i = 1; i < RATES.length; i++) expect(RATES[i]).toBeGreaterThan(RATES[i - 1]);
    for (let i = 1; i < LEASHES.length - 1; i++) expect(LEASHES[i]).toBeGreaterThan(LEASHES[i - 1]);
    expect(LEASHES.at(-1)).toBe(0);
    expect(() => indexOf(RATES, 0.33, "rate")).toThrow(/slider/);
  });
});

describe("what every setting does from the paw print (the page's 'What we found')", () => {
  it("with no leash, 0.05 to 0.4 tiptoe home and 0.6 and up are flung off", () => {
    expect(found.homeNoLeash).toEqual([0.05, 0.1, 0.2, 0.4]);
    expect(found.flewNoLeash).toEqual([0.6, 0.8, 1, 1.2]);
    expect(found.bestNoLeash.rate).toBe(0.4);
    expect(found.bestNoLeash.arrivedAt).toBe(20);
  });
  it("no learning rate gets her home in 8 without a leash; ten leashed settings do, the quickest in 4", () => {
    expect(found.noLeash.some((w) => w.notes.right)).toBe(false);
    expect(found.right).toHaveLength(10);
    expect(found.right.every((w) => w.max > 0)).toBe(true);
    expect(found.fewest.arrivedAt).toBe(4);
    expect([found.fewest.rate, found.fewest.max]).toEqual([1, 2]);
  });
  it("0.05 and 0.1 are never flung from 164 starts around the paw print; 0.2 and 0.4 are, often; 0.6 and up always are", () => {
    const L = Object.fromEntries(found.luck.map((l) => [l.rate, l.flung]));
    expect(found.luck[0].of).toBe(164);
    expect(L[0.05]).toBe(0); expect(L[0.1]).toBe(0);
    expect(L[0.2]).toBeGreaterThan(20); expect(L[0.4]).toBeGreaterThan(60);
    for (const r of [0.6, 0.8, 1, 1.2]) expect(L[r]).toBe(164);
  });
  it("the long-leash demo cuts a step of about 23 to 8, and she's still flung", () => {
    expect(Math.round(found.long.wanted)).toBe(23);
    expect(found.long.allowed).toBe(8);
    expect(found.long.status).toBe("flew");
  });
  it("every no-leash fling happens on a step that started on the cliff's face", () => {
    for (const w of found.noLeash.filter((x) => x.status === "flew")) {
      const walk = walkFrom(PAW, w.rate, 0).run();
      expect(partsOf(walk).at(-1), `rate ${w.rate}`).toBe("cliff");
    }
  });
  it("every field note can be earned by some setting on the sliders", () => {
    for (const n of NOTES) expect(found.walks.some((w) => w.notes[n.key]), n.key).toBe(true);
  });
  it("tiptoe and short leash mean what they say", () => {
    for (const w of found.walks) {
      if (w.notes.tiptoe) { expect(w.max).toBe(0); expect(w.status).toBe("arrived"); expect(w.rate).toBeLessThanOrEqual(0.1); }
      if (w.notes.short) expect(w.max).toBeLessThan(found.plateau + 1e-9); // only a leash shorter than gentle ground can cut there
    }
  });
});

describe("the tour", () => {
  it("never hands over the challenge: no preset gets her home in 8 from the paw print", () => {
    for (const st of STEPS) {
      expect(st.set.paw, st.id).toBe(true);
      expect(notesFor(walkFrom(PAW, st.set.rate, st.set.leash).run(), st.set.leash, st.set.rate).right, st.id).toBe(false);
    }
  });
  it("sets only values on the sliders and shows only known groups, in 5 to 8 steps", () => {
    for (const st of STEPS) {
      expect(RATES).toContain(st.set.rate);
      expect(LEASHES).toContain(st.set.leash);
      for (const g of st.show) expect(SHOW_ALL).toContain(g);
    }
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
  });
  it("the tour's demonstrations show what they say", () => {
    const fling = at("fling");
    expect(fling.status).toBe("flew"); // "Big strides": something surprising happens
    expect(partsOf(fling).slice(0, -1).every((p) => p === "plateau")).toBe(true); // a brisk walk on the plateau first
    expect(partsOf(fling).at(-1)).toBe("cliff"); // "one step that starts on the face throws me ... off the map"
    // "...way past my cushion": the fling crosses the cushion's height on its way off
    const last = fling.strides.at(-1);
    expect(Math.hypot(...last.move)).toBeGreaterThan(10);
    const tip = at("tiptoe");
    expect(tip.status).toBe("arrived");
    expect(STEPS.find((s) => s.id === "tiptoe").note).toContain(`${tip.arrivedAt} steps`);
    expect(Math.max(...tip.strides.map((s) => Math.hypot(...s.move)))).toBeLessThan(0.05 * found.face + 1e-9); // "at most 0.05 × 45"
    const lea = at("leash");
    expect(lea.status).toBe("arrived"); // "A leash": she gets home
    const parts = partsOf(lea);
    expect(lea.strides.some((s, k) => s.note !== null && parts[k] === "cliff")).toBe(true); // "Did it cut one on the cliff?" yes
    expect(at("length").status).toBe("flew"); // "A leash that long hardly holds anything"
  });
  it("the tour's numbers come from the hill", () => {
    const why = STEPS.find((s) => s.id === "why").say;
    expect(why).toContain(`about ${found.plateau.toFixed(1)}`);
    expect(why).toContain("about 45");
    expect(why).toContain("28 times");
  });
});

describe("the guide for AI helpers", () => {
  it("builds, and names the goal, the winning settings for tutors, and the code", () => {
    const md = agentsMd(cliffsGuide("// code"));
    expect(md).toContain("Cliffs and Valleys");
    expect(md).toContain(`${RULES.steps} steps or fewer`);
    expect(md).toContain("1 with leash 2");
    expect(md).toContain("// code");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
});
