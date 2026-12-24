// tests/denoise.test.js · the cleaner and every promise the "Clean Up the Picture" page makes.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: the browser's forward pass against Python's on held-out smudged digits; the shape and
// size the page states; the held-out facts the page quotes and the relations its sentences claim
// ("tidier, not truer"); the doodles; the tour's hints (each stroke tested on the real digits);
// the challenge rules; and the tour's words against the bench.
// Philosophical: the page says the cleaner rescues some digits and fools itself on others, and
// tells you exactly which strokes do which. A hint that doesn't work is worse than none.

import { describe, expect, it } from "vitest";
import { clean } from "../src/toys/denoise/cleaner.js";
import weights from "../src/toys/denoise/cleaner-weights.json";
import plain from "../src/toys/denoise/plain-weights.json";
import {
  FACTS, EXAMPLES, examplesOf, PEN, ERASER, readPicture, squaresWrong, cleanPicture, countsOf, DOODLES, doodle, nearestReal,
  REAL, CLOSER, MIN_INK, newProgress, judge, solvedCount, SMUDGES,
} from "../src/toys/denoise/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/denoise/steps.js";
import { denoiseGuide } from "../src/toys/denoise/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import heldout from "./fixtures/denoise-heldout.json";
import { cloneGrid, createGrid, polyline } from "../src/widgets/pixels/grid.js";
import { seeded } from "../src/widgets/fit/rng.js";

const stroked = (grid, pts) => { const g = cloneGrid(grid); polyline(g, pts, PEN); return g; };

describe("the cleaner (cleaner.js)", () => {
  it("gives the same cleaned pictures as the Python that trained it, on 80 held-out smudged digits", () => {
    expect(heldout.cases).toHaveLength(80);
    for (const c of heldout.cases) {
      const y = clean(c.smudged).cleaned;
      y.forEach((v, i) => expect(v, `digit #${c.i}, square ${i}`).toBeCloseTo(c.cleaned[i], 3));
    }
  });
  it("is 256 -> 64 -> 256 with one set of links, the number of parameters the page states", () => {
    expect([weights.W.length, weights.W[0].length, weights.b1.length, weights.b2.length]).toEqual([64, 256, 64, 256]);
    expect(64 * 256 + 64 + 256).toBe(FACTS.model.parameters);
    expect(FACTS.model.tied).toBe(true);
    expect([plain.W.length, plain.W[0].length]).toEqual([64, 256]);
    expect(() => clean([1, 2, 3])).toThrow(/256/);
  });
  it("its ink is always between 0 and 1, and the hidden units are never below zero", () => {
    const r = clean(Array.from({ length: 256 }, (_, i) => (i * 37) % 11 / 10));
    for (const v of r.cleaned) { expect(v).toBeGreaterThan(0); expect(v).toBeLessThan(1); }
    for (const h of r.hidden) expect(h).toBeGreaterThanOrEqual(0);
  });
});

describe("the strangers' digits and the judges", () => {
  it("20 real digits, two of each; the reader reads 19 right before any smudge, and the other can't earn a tick", () => {
    expect(EXAMPLES).toHaveLength(20);
    const wrong = EXAMPLES.filter((e) => readPicture(e.grid.v).digit !== e.digit);
    expect(wrong.map((e) => [e.digit, readPicture(e.grid.v).digit])).toEqual([[8, 1]]);
    const p = newProgress(), e = wrong[0];
    const g = stroked(e.grid, [[2, 2], [3, 3]]);
    expect(judge(p, { smudged: g.v, cleaned: cleanPicture(g.v).cleaned, from: e, own: true })).toEqual([]);
  });
  it("16 x 16 squares count back to whole UCI counts (each 2 x 2 patch is a quarter of a block, x 4)", () => {
    for (const e of EXAMPLES) for (const c of countsOf(e.grid.v)) expect(Math.abs(c - Math.round(c))).toBeLessThan(1e-9);
  });
  it("squares wrong rounds at one half", () => {
    expect(squaresWrong([0.49, 0.5, 1, 0], [0, 0, 1, 1])).toBe(2);
  });
});

describe("the held-out numbers the page states (cleaner-facts.json)", () => {
  const S = FACTS.smudges;
  it("are about 1,797 digits by 13 writers, after training on 3,823 by 30", () => {
    expect([FACTS.train.digits, FACTS.train.writers, FACTS.test.digits, FACTS.test.writers]).toEqual([3823, 30, 1797, 13]);
  });
  it("cleaning helps the reader for every kind of smudge; the twin barely helps", () => {
    for (const k of ["specks", "rubout", "strokes", "mix"]) {
      expect(S[k].readCleaned, k).toBeGreaterThan(S[k].readSmudged);
      expect(Math.abs(S[k].readPlain - S[k].readSmudged), k).toBeLessThan(0.025 * S[k].digits);
    }
  });
  it("tidier, not truer: with rub-outs and stray strokes, more squares differ from the original after cleaning", () => {
    expect(S.rubout.offCleaned).toBeGreaterThan(S.rubout.offSmudged);
    expect(S.strokes.offCleaned).toBeGreaterThan(S.strokes.offSmudged);
    expect(S.mix.offCleaned).toBeLessThan(S.mix.offSmudged);
    expect(Math.round(FACTS.test.cleanOff)).toBe(12); // "about 12 squares" (step 4, the science)
  });
  it("the fixture's 80 digits agree in direction with the page: the reader reads more cleaned ones right", () => {
    let smudged = 0, cleaned = 0;
    for (const c of heldout.cases) {
      if (readPicture(c.smudged).digit === c.label) smudged++;
      if (readPicture(clean(c.smudged).cleaned).digit === c.label) cleaned++;
    }
    expect(cleaned).toBeGreaterThan(smudged);
  });
});

describe("doodles: pulled toward digits", () => {
  it("every doodle the page lists ends at least 10 squares closer to one of the 1,000 real digits", () => {
    expect(REAL).toHaveLength(1000);
    for (const name of Object.keys(DOODLES)) {
      const g = doodle(name), c = cleanPicture(g.v).cleaned;
      expect(nearestReal(c).dist, name).toBeLessThanOrEqual(nearestReal(g.v).dist - CLOSER);
    }
  });
  it("random scribbles on an empty pad nearly always do too (the doodle challenge isn't luck)", () => {
    let closer = 0;
    for (let s = 1; s <= 60; s++) {
      const r = seeded(s);
      const g = SMUDGES.scribble(SMUDGES.scribble(createGrid(16, 16), r), r);
      if (nearestReal(cleanPicture(g.v).cleaned).dist <= nearestReal(g.v).dist - CLOSER) closer++;
    }
    expect(closer).toBeGreaterThanOrEqual(55);
  });
});

describe("the tour's hints, tested on the real digits", () => {
  const rubbed = (grid, pts) => { const g = cloneGrid(grid); polyline(g, pts, { ...ERASER, erase: true }); return g; };
  it("rubbing out the bottom stroke of a stranger's 2 is a rescue, for both 2s, even a half square off", () => {
    expect(STEPS[6].set.example).toEqual([2, 0]);
    for (const two of examplesOf(2)) for (const y of [12.5, 13, 13.5, 14, 14.5]) {
      const g = rubbed(two.grid, [[2, y], [14, y]]);
      expect(readPicture(g.v).digit, `2 #${two.i}, row ${y}`).not.toBe(2);
      expect(readPicture(cleanPicture(g.v).cleaned).digit, `2 #${two.i}, row ${y}`).toBe(2);
    }
  });
  it("a line down the right side of the first 5 gets cleaned into a different digit, even a half square off", () => {
    const five = examplesOf(5)[0];
    for (const x of [11, 11.5, 12, 12.5]) expect(readPicture(cleanPicture(stroked(five.grid, [[x, 2], [x, 14]]).v).cleaned).digit).not.toBe(5);
  });
  it("step 4: an unsmudged 7 is still redrawn, a few squares changed", () => {
    const seven = examplesOf(7)[STEPS[3].set.example[1]];
    const changed = squaresWrong(seven.grid.v, cleanPicture(seven.grid.v).cleaned);
    expect(changed).toBeGreaterThan(0);
    expect(changed).toBeLessThan(20);
  });
});

describe("the challenge (world.js)", () => {
  it("rescue and fool need a stranger's digit the learner changed; a doodle needs an empty pad and some ink", () => {
    const two = examplesOf(2)[0];
    const g = cloneGrid(two.grid); polyline(g, [[2, 13.5], [14, 13.5]], { ...ERASER, erase: true });
    const c = cleanPicture(g.v).cleaned;
    const p = newProgress();
    expect(judge(p, { smudged: g.v, cleaned: c, from: two, own: false })).toEqual([]);
    expect(judge(p, { smudged: g.v, cleaned: c, from: two, own: true })).toEqual(["rescued"]);
    const five = examplesOf(5)[0], f = stroked(five.grid, [[12, 2], [12, 14]]);
    expect(judge(p, { smudged: f.v, cleaned: cleanPicture(f.v).cleaned, from: five, own: true })).toEqual(["fooled"]);
    const blank = createGrid(16, 16);
    expect(judge(p, { smudged: blank.v, cleaned: cleanPicture(blank.v).cleaned, from: null, own: true })).toEqual([]);
    const h = doodle("heart");
    expect(judge(p, { smudged: h.v, cleaned: cleanPicture(h.v).cleaned, from: null, own: true })).toEqual(["doodle"]);
    expect(solvedCount(p)).toBe(3);
    expect(MIN_INK).toBe(15);
  });
  it("no tour preset earns a tick: presets put a clean stranger's digit or an empty pad down, untouched", () => {
    const p = newProgress();
    for (const s of STEPS) {
      const set = s.set || {};
      for (const k of Object.keys(set)) expect(["example", "blank", "plain"]).toContain(k);
      if (set.example) {
        const e = examplesOf(set.example[0])[set.example[1]];
        expect(judge(p, { smudged: e.grid.v, cleaned: cleanPicture(e.grid.v).cleaned, from: e, own: false })).toEqual([]);
        // and even if it counted, an unsmudged stranger's digit is read right both ways: no tick to give
        expect(readPicture(e.grid.v).digit).toBe(e.digit);
        expect(readPicture(cleanPicture(e.grid.v).cleaned).digit).toBe(e.digit);
      }
    }
    expect(solvedCount(p)).toBe(0);
  });
});

describe("the tour's words match the bench", () => {
  it("has seven steps with words, tasks and only real parts of the bench", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) { expect(s.say.length).toBeGreaterThan(40); for (const part of s.show) expect(SHOW_ALL).toContain(part); }
  });
  it("its numbers are the facts' numbers", () => {
    const all = STEPS.map((s) => s.say + " " + s.task).join(" ");
    expect(all).toContain(`${FACTS.train.digits.toLocaleString("en-US")} digits written by ${FACTS.train.writers} people`);
    expect(all).toContain(`${FACTS.test.writers} other people`);
    expect(all).toContain(`${FACTS.model.hidden} hidden units`);
    expect(all).toContain(`at least ${CLOSER} squares closer`);
    expect(STEPS[0].set.example[0]).toBe(3);
  });
});

describe("the AI-helper guide", () => {
  it("describes this page: goal, tour, code, numbers, no undefined", () => {
    const md = agentsMd(denoiseGuide("export function clean() {}"));
    expect(md).toContain("Clean Up the Picture");
    expect(md).toContain("see if the cleaner can get it back");
    expect(md).toContain("rubbing out its bottom stroke");
    expect(md).not.toContain("the challenge's 3");
    expect(md).toContain("export function clean");
    expect(md).toContain("77.5%");
    expect(md).toContain("86.4%");
    expect(md).not.toContain("undefined");
  });
});
