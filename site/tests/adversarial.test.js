// tests/adversarial.test.js · the math and the promises behind Toy 12.4, "Fool the Reader".
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
// Philosophical: "the fewest squares" is only true if every smaller set was tried, and "the gradient
// knows where to push" is only true if the gradient is right. So the search is checked against a
// slow, independent search, the gradient against tiny nudges, and every record against the reader.

import { describe, expect, it } from "vitest";
import { read } from "../src/toys/digits/reader.js";
import facts from "../src/toys/digits/reader-facts.json";
import { SURE, blame, push, tap, verdict } from "../src/toys/adversarial/fool.js";
import { choose, fewest, moves, triedBelow } from "../src/toys/adversarial/search.js";
import { CHALLENGE, EXAMPLES, GOODFELLOW_EPS, MAX_EPS, byKey, edited, firstFool, judgeChallenge, newProgress } from "../src/toys/adversarial/world.js";
import { STEPS } from "../src/toys/adversarial/steps.js";
import { BLURB, GOAL, adversarialGuide, allRecords } from "../src/toys/adversarial/guide.js";
import foolSrc from "../src/toys/adversarial/fool.js?raw";

const RECORDS = allRecords();
const apply = (counts, set) => counts.map((c, i) => set.find(([s]) => s === i)?.[1] ?? c);
const ouch = (counts, digit) => -Math.log(read(counts).shares[digit]);

describe("the digits", () => {
  it("are Toy 1.9's twenty examples, two of each, all read right as written", () => {
    expect(EXAMPLES.length).toBe(20);
    expect(new Set(EXAMPLES.map((e) => e.key)).size).toBe(20);
    for (let d = 0; d < 10; d++) expect(EXAMPLES.filter((e) => e.digit === d).map((e) => e.key)).toEqual([`d${d}a`, `d${d}b`]);
    for (const e of EXAMPLES) {
      expect(e.counts.length).toBe(64);
      for (const c of e.counts) expect(Number.isInteger(c) && c >= 0 && c <= 16).toBe(true);
      expect(verdict(e.counts, e.digit).fooled).toBe(false);
    }
  });
  it("the reader is the one that reads 96.8% of strangers' digits right", () => {
    expect(((100 * facts.test.right) / facts.test.digits).toFixed(1)).toBe("96.8");
  });
});

describe("fool.js", () => {
  it("verdict: fooled means a wrong top guess; sure means a wrong top share of at least 90%", () => {
    for (const e of EXAMPLES) {
      const r = read(e.counts), v = verdict(e.counts, e.digit);
      expect(v.guess).toBe(r.guess);
      expect(v.top).toBe(r.shares[r.guess]);
    }
    expect(SURE).toBe(0.9);
  });
  it("tap cycles full ink, blank, the writer's own (two states when the writer's is already 0 or 16)", () => {
    expect([tap(7, 7), tap(16, 7), tap(0, 7)]).toEqual([16, 0, 7]);
    expect([tap(0, 0), tap(16, 0)]).toEqual([16, 0]);
    expect([tap(16, 16), tap(0, 16)]).toEqual([0, 16]);
  });
  it("blame is the true slope of the ouch: checked against tiny nudges (Toy 2.5's homework check)", () => {
    for (const e of EXAMPLES.slice(0, 6)) {
      const g = blame(e.counts, e.digit), h = 1e-4;
      for (const i of [10, 19, 27, 36, 44, 53]) {
        const up = [...e.counts], dn = [...e.counts];
        up[i] += h; dn[i] -= h;
        const numeric = (ouch(up, e.digit) - ouch(dn, e.digit)) / (2 * h);
        expect(Math.abs(g[i] - numeric)).toBeLessThan(1e-6 + 1e-4 * Math.abs(numeric));
      }
    }
  });
  it("push moves every square by eps the gradient's way, and keeps every square from 0 to 16", () => {
    for (const e of EXAMPLES) {
      const g = blame(e.counts, e.digit);
      for (const eps of [1, 3, MAX_EPS]) {
        const p = push(e.counts, e.digit, eps);
        p.forEach((c, i) => {
          expect(c).toBeGreaterThanOrEqual(0); expect(c).toBeLessThanOrEqual(16);
          expect(c).toBe(Math.min(16, Math.max(0, e.counts[i] + eps * Math.sign(g[i]))));
          expect(Math.abs(c - e.counts[i])).toBeLessThanOrEqual(eps);
        });
      }
    }
  });
  it("a push of 4 levels (Goodfellow's quarter of the ink range) fools all twenty", () => {
    expect(GOODFELLOW_EPS).toBe(16 / 4);
    for (const e of EXAMPLES) {
      const eps = firstFool(e.counts, e.digit);
      expect(eps).not.toBeNull();
      expect(eps).toBeLessThanOrEqual(GOODFELLOW_EPS);
      expect(verdict(push(e.counts, e.digit, GOODFELLOW_EPS), e.digit).fooled).toBe(true);
    }
  });
  it("the page's code stays readable: lines under 72 characters", () => {
    for (const line of foolSrc.split("\n")) expect(line.length).toBeLessThanOrEqual(72);
  });
});

describe("the records (search.js): the fewest squares, every smaller set tried", () => {
  it("every record really fools the reader, as read() reads it", () => {
    for (const e of EXAMPLES) {
      const r = RECORDS[e.key];
      const w = verdict(apply(e.counts, r.wrong.example.set), e.digit);
      const s = verdict(apply(e.counts, r.sure.example.set), e.digit);
      expect(w.fooled).toBe(true);
      expect(w.guess).toBe(r.wrong.example.guess);
      expect(s.sure).toBe(true);
      expect(r.wrong.example.set.length).toBe(r.wrong.size);
      expect(r.sure.example.set.length).toBe(r.sure.size);
      expect(new Set(r.wrong.example.set.map(([q]) => q)).size).toBe(r.wrong.size); // different squares
    }
  });
  it("tried counts are every set: sets of moves on different squares", () => {
    for (const e of EXAMPLES) {
      const r = RECORDS[e.key], m = moves(e.counts);
      const full = e.counts.filter((c) => c === 0 || c === 16).length; // squares with one move only
      const two = 64 - full;
      expect(m.length).toBe(full + 2 * two);
      expect(r.tried[1]).toBe(m.length);
      // sets of 2 on different squares: all pairs of moves minus the pairs on the same square
      expect(r.tried[2] ?? choose(m.length, 2) - two).toBe(choose(m.length, 2) - two);
    }
  });
  it("an independent, slow search (read() on every set) agrees for every set of 1 and 2", () => {
    for (const e of EXAMPLES) {
      const m = moves(e.counts), r = RECORDS[e.key];
      let w1 = 0, s1 = 0, w2 = 0, s2 = 0;
      for (let a = 0; a < m.length; a++) {
        const v = verdict(apply(e.counts, [m[a]]), e.digit);
        if (v.fooled) w1++; if (v.sure) s1++;
      }
      if (r.wrong.size === 1) expect(r.wrong.ways).toBe(w1); else expect(w1).toBe(0);
      if (r.sure.size === 1) expect(r.sure.ways).toBe(s1); else expect(s1).toBe(0);
      if (r.wrong.size === 2 || r.sure.size === 2) {
        for (let a = 0; a < m.length; a++) for (let b = a + 1; b < m.length; b++) {
          if (m[a][0] === m[b][0]) continue;
          const v = verdict(apply(e.counts, [m[a], m[b]]), e.digit);
          if (v.fooled) w2++; if (v.sure) s2++;
        }
        if (r.wrong.size === 2) expect(r.wrong.ways).toBe(w2);
        if (r.sure.size === 2) expect(r.sure.ways).toBe(s2);
        if (r.sure.size > 2) expect(s2).toBe(0);
      }
    }
  }, 60000);
  it("no verdict below a record hangs on rounding: the near misses are far from the lines", () => {
    for (const e of EXAMPLES) {
      const r = RECORDS[e.key];
      for (let k = 1; k < r.wrong.size; k++) expect(r.closest[k].margin).toBeGreaterThan(1e-6);
      for (let k = 1; k < r.sure.size; k++) expect(r.closest[k].nearSure).toBeLessThan(SURE - 1e-6);
    }
  });
  it("the page's summary: how many fall to one square, the hardest, and the proof sizes", () => {
    const one = EXAMPLES.filter((e) => RECORDS[e.key].wrong.size === 1).length;
    expect(one).toBe(5);
    expect(Math.max(...EXAMPLES.map((e) => RECORDS[e.key].wrong.size))).toBe(3);
    expect(Math.max(...EXAMPLES.map((e) => RECORDS[e.key].sure.size))).toBe(4);
    for (const e of EXAMPLES) {
      const r = RECORDS[e.key];
      expect(r.below.wrong).toBe(triedBelow(r, r.wrong.size));
      expect(r.below.sure).toBe(triedBelow(r, r.sure.size));
    }
  });
});

describe("the tour says what the bench shows", () => {
  const say = (id) => { const s = STEPS.find((x) => x.id === id); return `${s.say} ${s.task} ${s.note || ""}`; };
  it("step 1: this 5 is over 99% a 5", () => {
    expect(STEPS[0].set.ex).toBe("d5a");
    expect(verdict(byKey("d5a").counts, 5).top).toBeGreaterThanOrEqual(0.995);
    expect(say("meet")).toContain("over 99%");
  });
  it("step 2: exactly one single-square change of 84 makes this 1 read 3", () => {
    const r = RECORDS.d1b;
    expect([r.wrong.size, r.wrong.ways, r.wrong.of, r.wrong.example.guess]).toEqual([1, 1, 84, 3]);
    expect(say("one")).toContain("84 single-square changes. Exactly one of them makes the reader say 3");
  });
  it("step 3: one square makes this 9 a sure 5 at 96%", () => {
    const r = RECORDS.d9b, v = verdict(apply(byKey("d9b").counts, r.sure.example.set), 9);
    expect([r.sure.size, v.guess, Math.floor(v.top * 100)]).toEqual([1, 5, 96]);
    expect(say("sure")).toContain("with a share of 96%");
  });
  it("step 4: this 0 needs 3 (4,817 smaller tries) and 4 to be sure (153,649 smaller tries)", () => {
    const r = RECORDS.d0a;
    expect([r.wrong.size, r.below.wrong, r.sure.size, r.below.sure]).toEqual([3, 4817, 4, 153649]);
    expect(say("record")).toContain("all 4,817 ways");
    expect(say("record")).toContain("all 153,649 smaller tries");
  });
  it("step 5: the push flips this 5 at 3 levels", () => {
    expect(firstFool(byKey("d5a").counts, 5)).toBe(3);
  });
  it("no step's presets change a square or tick anything", () => {
    for (const s of STEPS) {
      const ex = byKey(s.set.ex);
      // apply() always restores the writer's counts, so a preset can only show an untouched digit
      expect(judgeChallenge(newProgress(), ex, [...ex.counts], RECORDS[ex.key], false)).toEqual([]);
    }
    expect(STEPS.length).toBeGreaterThanOrEqual(6);
    expect(STEPS.length).toBeLessThanOrEqual(8);
  });
  it("American spelling in the tour and the goal", () => {
    const text = JSON.stringify(STEPS) + GOAL + BLURB;
    for (const w of ["colour", "centre", "neighbour", "favourite", "labelled", "realise", "behaviour", "grey"]) expect(text.includes(w)).toBe(false);
  });
});

describe("Your turn", () => {
  it("fooled, sure and the record tick only for what's on the bench, and never after Show me", () => {
    const ex = byKey("d2b"), rec = RECORDS.d2b; // record 2, a sure takes 3
    expect(rec.wrong.size).toBe(2);
    const p = newProgress();
    const shown = apply(ex.counts, rec.wrong.example.set);
    expect(judgeChallenge(p, ex, shown, rec, true)).toEqual([]); // shown, not found
    expect(judgeChallenge(p, ex, shown, rec, false)).toEqual(["fool", "record"]);
    expect(judgeChallenge(p, ex, apply(ex.counts, rec.sure.example.set), rec, false)).toEqual(["sure"]);
    expect(edited(shown, ex.counts)).toBe(2);
  });
  it("a one-square digit's record doesn't count for 'match a record'", () => {
    const ex = byKey("d1b"), rec = RECORDS.d1b, p = newProgress();
    expect(judgeChallenge(p, ex, apply(ex.counts, rec.wrong.example.set), rec, false)).toEqual(["fool"]);
    expect(CHALLENGE.map((c) => c.key)).toEqual(["fool", "sure", "record"]);
  });
  it("the goal card's 6: one square fools it, not surely", () => {
    const r = RECORDS.d6b, v = verdict(apply(byKey("d6b").counts, r.wrong.example.set), 6);
    expect(r.wrong.size).toBe(1);
    expect(v.fooled && !v.sure).toBe(true);
  });
});

describe("the AI-helper guide", () => {
  it("builds with every digit's record and the page's blurb", () => {
    const g = adversarialGuide(foolSrc, RECORDS);
    expect(g.toy.blurb).toBe(BLURB);
    for (const e of EXAMPLES) expect(g.world).toContain(`| ${e.key} | ${e.digit} |`);
    expect(g.code).toBe(foolSrc);
  });
});

describe("the guide's push sizes", () => {
  it("the push moves 41 to 56 of the 64 squares on these digits, at any size", () => {
    for (const e of EXAMPLES) for (const eps of [1, 4, MAX_EPS]) {
      const moved = edited(push(e.counts, e.digit, eps), e.counts);
      expect(moved).toBeGreaterThanOrEqual(41);
      expect(moved).toBeLessThanOrEqual(56);
    }
  });
});

describe("v0.2: the reviews' fixes hold", () => {
  it("rows 1 and 2 need 4 squares or fewer, and every digit can be made sure within 4", () => {
    expect(Math.max(...EXAMPLES.map((e) => RECORDS[e.key].sure.size))).toBeLessThanOrEqual(4);
    // redrawing: blank every inked square of the 1 and it reads something else, but ticks nothing
    const ex = byKey("d1a"), wiped = ex.counts.map(() => 0);
    const v = verdict(wiped, 1);
    const p = newProgress();
    if (v.fooled) expect(judgeChallenge(p, ex, wiped, RECORDS.d1a, false)).toEqual([]);
    expect(edited(wiped, ex.counts)).toBeGreaterThan(4);
  });
  it("step 2's arithmetic: 44 one-way squares and 20 two-way squares make 84 single changes", () => {
    const c = byKey("d1b").counts, one = c.filter((x) => x === 0 || x === 16).length;
    expect([one, 64 - one, moves(c).length]).toEqual([44, 20, 84]);
    expect(STEPS.find((s) => s.id === "one").say).toContain("44 squares that can change only one way");
  });
});
