// tests/holdout.test.js · the promises behind Toy 5.2, "Hide Some Answers".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: Gemini's review; the last block)
// Philosophical: this toy says three things with numbers: one quiz is luck-prone, taking turns is
// steadier, and peeking flatters. Each is a count over made-up worlds, and each count is here.

import { describe, expect, it } from "vitest";
import { NOTEBOOK, ENVELOPE, QUIZ, TURNS, DEGREES, PAGE_WORLD, RULES, NOTES, notebookOf, envelopeOf, peeks, peekSeed, spread, notesFor } from "../src/toys/holdout/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/holdout/steps.js";
import { search, quizRows, cvRows } from "../src/toys/holdout/search.js";
import { holdoutGuide, GOAL } from "../src/toys/holdout/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { argmin } from "../src/widgets/fit/measure.js";
import { NOISE } from "../src/toys/zoomies.js";

const F = search();

describe("the world", () => {
  it("has 40 notebook checks and 20 in the envelope, spread one to a slice of the day", () => {
    expect(notebookOf()).toHaveLength(NOTEBOOK);
    expect(envelopeOf()).toHaveLength(ENVELOPE);
    const t = spread(NOTEBOOK, 3), w = 24 / NOTEBOOK;
    t.forEach((x, i) => { expect(x).toBeGreaterThanOrEqual(i * w - 1e-9); expect(x).toBeLessThan((i + 1) * w + 0.01); });
    expect(QUIZ).toBe(10); expect(TURNS).toBe(5); expect(DEGREES.at(-1)).toBe(8);
  });
  it("each resealed envelope is new, and the same for everyone", () => {
    expect(envelopeOf(PAGE_WORLD, 2)).not.toEqual(envelopeOf(PAGE_WORLD, 1));
    expect(envelopeOf(PAGE_WORLD, 2)).toEqual(envelopeOf(PAGE_WORLD, 2));
  });
});

describe("the page's world (the numbers the tour and the page state)", () => {
  it("one quiz is luck-prone: the first 20 shuffles pick 4 different wiggles, including a flat line", () => {
    expect(F.quizDistinct).toBe(4);
    expect(F.quizPicks).toContain(0);
    expect(F.quizPicks[0]).toBe(7);
  }, 60000);
  it("taking turns picks a wiggle of 6, and its average line has a low spot", () => {
    expect(F.cvPick).toBe(6);
    expect(F.cv[6]).toBeLessThan(F.cv[3]);
    expect(F.cv[6]).toBeLessThan(F.cv[8]);
  });
  it("one honest look at the turns' pick lands close to the real miss (it's chosen as the typical case)", () => {
    const w = F.whole[F.cvPick];
    expect(Math.abs(w.envelope - w.real)).toBeLessThan(0.02);
  });
  it("after 20 peeks the favorite's envelope score beats its real miss (flattering), by about the average amount", () => {
    expect(F.fav20.envelope).toBeLessThan(F.fav20.real);
    const gap = F.fav20.real - F.fav20.envelope, avg = F.peek50.real - F.peek50.envelope;
    expect(gap / avg).toBeGreaterThan(0.6);
    expect(gap / avg).toBeLessThan(1.6);
  });
  it("the favorite's envelope score never gets worse with more peeks (it's the best so far)", () => {
    for (let k = 1; k < F.peeks.length; k++) expect(F.peeks[k].envelope).toBeLessThanOrEqual(F.peeks[k - 1].envelope);
  });
});

describe("over many made-up worlds (the page's 'What we found')", () => {
  it("the turns are steadier than one quiz: fewer different picks across shuffles", () => {
    expect(F.stability.cv).toBeLessThan(F.stability.quiz * 0.7);
  });
  it("one honest look is right on average (within 2%), flattering about half the time", () => {
    expect(Math.abs(F.honest.envelope - F.honest.real) / F.honest.real).toBeLessThan(0.02);
    expect(F.honest.flattered / F.honest.n).toBeGreaterThan(0.4);
    expect(F.honest.flattered / F.honest.n).toBeLessThan(0.6);
  });
  it("after 50 peeks the envelope flatters on average and in most worlds", () => {
    expect(F.peek50.envelope).toBeLessThan(F.peek50.real - 0.1);
    expect(F.peek50.flattered / F.peek50.n).toBeGreaterThan(0.7);
    expect(F.peek1.flattered / F.peek1.n).toBeLessThan(0.6); // one peek is just one honest look
  });
  it("no curve's real miss beats the wobble, but an envelope score can (luck), so the page doesn't call it impossible", () => {
    for (const p of F.peeks) expect(p.real).toBeGreaterThanOrEqual(NOISE);
    let below = 0;
    for (let w = 1; w <= 30; w++) { const pk = peeks(notebookOf(w), envelopeOf(w, 1), 20, peekSeed(w, 1)); if (pk.favs.at(-1).envelope < NOISE) below++; }
    expect(below).toBeGreaterThan(0);
  }, 60000);
});

describe("the tour and the challenge", () => {
  it("has 5–8 steps with known groups; the last shows everything", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    expect(STEPS.at(-1).show).toEqual(SHOW_ALL);
  });
  it("no preset sets the wiggle the quiz or the turns would pick, except step 6, after step 5 asked for it", () => {
    const nb = notebookOf();
    const askedAt = STEPS.findIndex((s) => s.id === "envelope");
    STEPS.forEach((s, i) => {
      if (s.set.mode === "quiz") expect(s.set.degree, s.id).not.toBe(argmin(quizRows(nb, s.set.quiz).map((r) => r.hidden)));
      if (s.set.mode === "turns" && s.id !== "peek") expect(s.set.degree, s.id).not.toBe(argmin(cvRows(nb, s.set.folds).map((r) => r.average)));
    });
    // step 6 opens the envelope at the turns' pick on purpose (Gemini's review), and only after the step that asks for it
    const peekAt = STEPS.findIndex((s) => s.id === "peek");
    expect(peekAt).toBeGreaterThan(askedAt);
    expect(STEPS[peekAt].set.degree).toBe(argmin(cvRows(nb, STEPS[peekAt].set.folds).map((r) => r.average)));
  }, 60000);
  it("no preset earns a note, and every note can be earned by the learner", () => {
    const base = { mode: "quiz", degree: 7, quizPick: 7, cvPick: 6, picksSeen: new Set([7, 0]), openedHonest: true, peekCount: 20, fav: F.fav20 };
    expect(Object.values(notesFor({ ...base, touched: false })).some(Boolean)).toBe(false);
    const all = notesFor({ ...base, touched: true });
    for (const n of NOTES) expect(all[n.key], n.key).toBe(true);
    expect(notesFor({ ...base, touched: true, peekCount: RULES.flatter - 1 }).flatter).toBe(false);
  });
  it("the narration matches the demo: step 6's peeks flatter by 20 (the task asks for two lots of 10)", () => {
    expect(STEPS.find((s) => s.id === "peek").task).toMatch(/Peek 10 more twice/);
    expect(F.fav20.envelope).toBeLessThan(F.fav20.real);
  });
});

describe("the guide for AI helpers", () => {
  it("builds, with the page's goal, the code and no undefined", () => {
    const md = agentsMd(holdoutGuide("// code"));
    expect(md).toContain("Hide Some Answers");
    expect(md).toContain(GOAL);
    expect(md).toContain("// code");
    expect(md).not.toContain("undefined");
    expect(md).not.toContain("NaN");
  });
});

describe("v0.2: what GPT's review asked us to make true", () => {
  it("the turns pool every quiz miss into one typical miss (not an average of five)", () => {
    expect(STEPS.find((s) => s.id === "turns").say).toMatch(/all 40 quiz misses together/);
    expect(STEPS.find((s) => s.id === "turns").say).not.toMatch(/average the five/);
  });
  it("peeking is described as choosing, not training", () => {
    const say = STEPS.find((s) => s.id === "why").say;
    expect(say).toMatch(/learned only from the notebook/);
    expect(say).not.toMatch(/more practice/);
  });
  it("step 1 explains a miss before asking for anything, and never says the practice miss keeps falling", () => {
    expect(STEPS[0].note).toMatch(/miss of 2/);
    expect(STEPS[0].task).toMatch(/never goes up/);
  });
  it("a kept favorite tested on a fresh envelope is the same curve, and usually scores worse there than on the envelope that chose it", () => {
    let worse = 0;
    for (let w = 1; w <= 40; w++) {
      const nb = notebookOf(w);
      const fav = peeks(nb, envelopeOf(w, 1), 20, peekSeed(w, 1)).favs.at(-1);
      const fresh = envelopeOf(w, 2);
      const m = Math.sqrt(fresh.reduce((a, d) => a + (fav.model.predict(d.x) - d.y) ** 2, 0) / fresh.length);
      if (m > fav.envelope) worse++;
    }
    expect(worse / 40).toBeGreaterThan(0.6);
  }, 60000);
});

describe("v0.2: what Gemini's review asked us to make true", () => {
  it("step 6 starts from the honest pick, and 20 peeks move the two numbers apart: the envelope score falls, the real miss rises", () => {
    const h = F.whole[STEPS.find((s) => s.id === "peek").set.degree];
    expect(F.fav20.envelope).toBeLessThan(h.envelope);
    expect(F.fav20.real).toBeGreaterThan(h.real);
    expect(STEPS.find((s) => s.id === "peek").task).toMatch(/note wiggle 6's two numbers/);
  });
  it("every field note reads as a whole instruction (no 'Find …' frame), and the honest note says to reseal", () => {
    for (const n of NOTES) { expect(n.says, n.key).toMatch(/^[A-Z].*\.$/); expect(n.says).not.toMatch(/^Find/); }
    expect(NOTES.find((n) => n.key === "honest").says).toMatch(/seal a new one/);
    expect(NOTES.find((n) => n.key === "flatter").says).toContain(String(RULES.flatter));
  });
  it("the guide no longer calls the envelope external validation", () => {
    const g = holdoutGuide("// code").tutoring.join(" ");
    expect(g).toMatch(/It is not external validation/);
    expect(g).not.toMatch(/this is internal versus external validation/);
  });
  it("the turns' number pools all 40 quiz misses, so it can sit above the mean of the five turns (why it's 'All turns')", () => {
    const rows = cvRows(notebookOf(), 1);
    let above = 0;
    for (const r of rows) { const mean5 = r.perFold.reduce((a, b) => a + b, 0) / r.perFold.length; if (r.average > mean5 + 1e-12) above++; }
    expect(above).toBeGreaterThan(0);
    expect(STEPS.find((s) => s.id === "turns").task).toMatch(/all-turns miss/);
  });
});
