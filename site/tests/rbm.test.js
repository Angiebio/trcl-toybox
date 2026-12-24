// tests/rbm.test.js · the dreaming machine and every promise the "Dream a Little Dream" page makes.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: whyNot() names the rule an uncaught dream broke)
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the reviews' catches: the same step per look for every
//   pile, an unstudied machine's one average dream, and different new dreams as the challenge)
// Practical: rbm.js's math (the CD-1 update, checked by hand on a tiny machine; dreams repeat by
// number); the lessons and the judges (the reader reads the lessons themselves, so it can judge
// dreams); every number the page states (claims.js); the same copy-or-new pattern for all ten
// digits; the challenge rules; and the tour's words against the bench.
// Philosophical: "a handful and she copies, dozens and she dreams" is the toy's whole argument, so
// it's tested for every digit, not just the 7 the page shows.

import { describe, expect, it } from "vitest";
import { create, hiddenGiven, pictureGiven, learn, dream } from "../src/toys/rbm/rbm.js";
import {
  LESSONS, DIGITS, COUNTS, HIDDEN, TURNS, LOOKS, NEW_MIN, COPY_MAX, GOAL, N, pileOf, roundsFor, studier, study, dreamOf,
  judgeDream, countsOf, round01, differ, different, studySeed, newProgress, judgeChallenge, whyNot, solvedCount, RATE,
} from "../src/toys/rbm/world.js";
import { dreamTally, allDigits, unstudied, parameters } from "../src/toys/rbm/claims.js";
import { STEPS, SHOW_ALL } from "../src/toys/rbm/steps.js";
import { rbmGuide } from "../src/toys/rbm/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { read } from "../src/toys/digits/reader.js";
import { seeded } from "../src/widgets/fit/rng.js";

describe("the machine (rbm.js)", () => {
  it("is 256 squares by 16 hidden units, links tiny, square biases from the lessons' ink", () => {
    const pile = pileOf(7, 30);
    const m = create(pile, HIDDEN, seeded(1));
    expect([m.W.length, m.W[0].length, m.b.length, m.c.length]).toEqual([256, 16, 256, 16]);
    expect(Math.max(...m.W.flat().map(Math.abs))).toBeLessThan(0.06);
    const sq = 40, on = pile.reduce((s, v) => s + v[sq], 0) / pile.length;
    const p = Math.min(0.99, Math.max(0.01, on));
    expect(m.b[sq]).toBeCloseTo(Math.log(p / (1 - p)), 12);
    expect(parameters()).toBe(256 * 16 + 256 + 16);
  });
  it("one CD-1 lesson changes each link by rate × (v·p on the real picture − v′·p′ on the quick dream)", () => {
    const v0 = [1, 0, 1];
    const m = { W: [[0.2, -0.1], [0.05, 0.3], [-0.4, 0.1]], b: [0.1, -0.2, 0], c: [0, 0.1] };
    const before = JSON.parse(JSON.stringify(m));
    // replay the dice the update will roll, to compute the expected change by hand
    const rand = seeded(5), check = seeded(5);
    const h0 = hiddenGiven(before, v0), hs = h0.map((p) => (check() < p ? 1 : 0));
    const v1 = pictureGiven(before, hs), h1 = hiddenGiven(before, v1);
    learn(m, [v0], 0.1, rand);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 2; j++) expect(m.W[i][j] - before.W[i][j]).toBeCloseTo(0.1 * (v0[i] * h0[j] - v1[i] * h1[j]), 12);
      expect(m.b[i] - before.b[i]).toBeCloseTo(0.1 * (v0[i] - v1[i]), 12);
    }
    for (let j = 0; j < 2; j++) expect(m.c[j] - before.c[j]).toBeCloseTo(0.1 * (h0[j] - h1[j]), 12);
  });
  it("chances are between 0 and 1, and a dream is TURNS pictures of chances", () => {
    const m = study(pileOf(3, 30), 3);
    const f = dreamOf(m, 1);
    expect(f).toHaveLength(TURNS);
    for (const p of f) for (const x of p) { expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(1); }
  });
  it("the same machine and dream number dream the same dream; another number, another dream", () => {
    const m = study(pileOf(7, 30), studySeed(7, 30, 1));
    expect(dreamOf(m, 4)).toEqual(dreamOf(m, 4));
    expect(differ(round01(dreamOf(m, 4).at(-1)), round01(dreamOf(m, 5).at(-1)))).toBeGreaterThan(0);
  });
  it("a batch's nudges are added up: each picture nudges by the same rate, so a small pile isn't studied harder", () => {
    const pile = pileOf(4, 3), a = create(pile, HIDDEN, seeded(8)), b = JSON.parse(JSON.stringify(a));
    const r1 = seeded(3), r2 = seeded(3);
    learn(a, pile, RATE, r1);                        // one batch of three
    // the same three, one by one, with the links frozen: the sum of their nudges
    const frozen = JSON.parse(JSON.stringify(b)), sum = b.W.map((row) => row.map(() => 0));
    for (const v0 of pile) { const t = JSON.parse(JSON.stringify(frozen)); learn(t, [v0], RATE, r2); t.W.forEach((row, i) => row.forEach((w, j) => { sum[i][j] += w - frozen.W[i][j]; })); }
    a.W.forEach((row, i) => row.forEach((w, j) => expect(w - b.W[i][j]).toBeCloseTo(sum[i][j], 12)));
    expect(RATE).toBe(0.01);
  });
  it("studying is 3,000 looks whatever the pile size, and the stepper ends where study() does", () => {
    for (const c of COUNTS) expect(roundsFor(c) * c).toBeGreaterThanOrEqual(LOOKS);
    for (const c of COUNTS) expect((roundsFor(c) - 1) * c).toBeLessThan(LOOKS);
    const pile = pileOf(5, 10), s = studier(pile, 9);
    while (s.done < s.total) s.next(7);
    expect(s.machine).toEqual(study(pile, 9));
  });
  it("after studying, the quick dream from a lesson is closer to it than before (not a measure of learning, just a sanity check)", () => {
    const pile = pileOf(2, 30);
    const off = (m) => pile.reduce((s, v) => s + differ(v, round01(pictureGiven(m, hiddenGiven(m, v).map((p) => (p > 0.5 ? 1 : 0))))), 0) / pile.length;
    expect(off(study(pile, 2))).toBeLessThan(off(create(pile, HIDDEN, seeded(2))));
  });
});

describe("the lessons and the two judges", () => {
  it("are real 16-by-16 digits, 100 of each kind", () => {
    for (const d of DIGITS) { expect(LESSONS[d]).toHaveLength(100); for (const v of LESSONS[d]) expect(v).toHaveLength(N); }
  });
  it("the digit reader reads the lessons themselves right, so it's a fair judge of dreams", () => {
    let right = 0, all = 0;
    for (const d of DIGITS) for (const v of LESSONS[d]) { all++; if (read(countsOf(v)).guess === d) right++; }
    expect(right / all).toBeGreaterThan(0.95);
  });
  it("copies, near copies and new dreams are told apart by the closest lesson", () => {
    const pile = pileOf(7, 3);
    const p = pile[1].map((x) => (x ? 0.9 : 0.1));
    expect(judgeDream(p, pile)).toMatchObject({ kind: "copy", closest: 1, dist: 0, reads: 7 });
    const near = [...pile[1]]; for (let i = 0; i < 5; i++) near[i] = 1 - near[i];
    expect(judgeDream(near, pile).kind).toBe("close");
    const far = [...pile[1]]; for (let i = 0; i < NEW_MIN + 40; i++) far[i] = 1 - far[i];
    expect(judgeDream(far, pile).kind).toBe("new");
    expect([COPY_MAX, NEW_MIN]).toEqual([3, 8]);
  });
});

describe("the numbers on the page (claims.js)", () => {
  it("the 7s: unstudied, one average; a handful, copies; dozens, many different new 7s", () => {
    expect(unstudied(7, 30)).toMatchObject({ dreams: 20, new: 20, newRead: 20, different: 1 });
    expect(dreamTally(7, 3)).toMatchObject({ dreams: 60, copy: 60, close: 0, new: 0 });
    expect(dreamTally(7, 10)).toMatchObject({ dreams: 60, copy: 25, close: 32, new: 3 });
    expect(dreamTally(7, 30)).toMatchObject({ dreams: 60, copy: 0, close: 3, new: 57, newRead: 57, firstDifferent: 10 });
    expect(dreamTally(7, 100)).toMatchObject({ dreams: 60, copy: 0, close: 3, new: 57, newRead: 57, firstDifferent: 8 });
  });
  it("different() keeps dreams 8 or more squares from every one it kept", () => {
    const a = new Array(256).fill(0), b = [...a], c = [...a];
    for (let i = 0; i < 8; i++) b[i] = 1;
    for (let i = 0; i < 5; i++) c[100 + i] = 1;
    expect(different([a, b, c]).length).toBe(2);
  });
  it("every digit, as the page says: unstudied 1 different dream, 3 lessons at most 1, 30 lessons 4 to 13", () => {
    const a = allDigits();
    expect(a.pre.map((t) => t.different)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
    expect(a.few.map((t) => t.firstDifferent)).toEqual([0, 1, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(a.many.map((t) => t.firstDifferent)).toEqual([9, 5, 7, 12, 4, 11, 10, 10, 13, 7]);
    expect([a.maxDifferentPre, a.maxDifferentFew, a.minDifferentMany, a.maxCopiesMany]).toEqual([1, 1, 4, 1]);
    expect(a.allNewReadRight).toBe(true);
    // the 1s and 9s with 3 lessons: about 20 "new" dreams in 60, but one picture
    expect(a.few.map((t) => t.new)).toEqual([0, 19, 0, 0, 0, 0, 0, 0, 0, 20]);
  }, 240000);
});

describe("the challenge (world.js)", () => {
  it("a catch needs the learner's own study, a new dream, the reader agreeing, and 8+ squares from the others", () => {
    const p = newProgress();
    const judged = { kind: "new", reads: 4 };
    const pic = (start) => { const v = new Array(256).fill(0); for (let i = start; i < start + 10; i++) v[i] = 1; return v; };
    expect(judgeChallenge(p, { judged, digit: 4, own: false, picture: pic(0) })).toBe(false);
    expect(judgeChallenge(p, { judged: { kind: "copy", reads: 4 }, digit: 4, own: true, picture: pic(0) })).toBe(false);
    expect(judgeChallenge(p, { judged: { kind: "new", reads: 9 }, digit: 4, own: true, picture: pic(0) })).toBe(false);
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(0) })).toBe(true);
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(2) })).toBe(false); // only 4 squares off
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(50) })).toBe(true);
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(100) })).toBe(true);
    expect(solvedCount(p)).toBe(3);
    expect(GOAL).toBe(3);
  });
  it("whyNot names the first rule an uncaught dream broke, and is null exactly when judgeChallenge catches", () => {
    const p = newProgress();
    const pic = (start) => { const v = new Array(256).fill(0); for (let i = start; i < start + 10; i++) v[i] = 1; return v; };
    const judged = { kind: "new", reads: 4, dist: 12, closest: 0 };
    expect(whyNot(p, { judged, digit: 4, own: false, picture: pic(0) })).toEqual({ why: "unstudied" });
    expect(whyNot(p, { judged: { kind: "copy", reads: 4, dist: 2, closest: 5 }, digit: 4, own: true, picture: pic(0) })).toEqual({ why: "copy", dist: 2, closest: 5 });
    expect(whyNot(p, { judged: { kind: "close", reads: 4, dist: 5, closest: 1 }, digit: 4, own: true, picture: pic(0) })).toEqual({ why: "close", dist: 5, closest: 1 });
    expect(whyNot(p, { judged: { ...judged, reads: 9 }, digit: 4, own: true, picture: pic(0) })).toEqual({ why: "reads", reads: 9 });
    expect(whyNot(p, { judged, digit: 4, own: true, picture: pic(0) })).toBe(null);
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(0) })).toBe(true);
    expect(whyNot(p, { judged, digit: 4, own: true, picture: pic(0) })).toEqual({ why: "near", dist: 0 });
    expect(whyNot(p, { judged, digit: 4, own: true, picture: pic(2) })).toEqual({ why: "near", dist: 4 });
    expect(judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(2) })).toBe(false);
    judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(50) });
    judgeChallenge(p, { judged, digit: 4, own: true, picture: pic(100) });
    expect(whyNot(p, { judged, digit: 4, own: true, picture: pic(150) })).toEqual({ why: "full" });
  });
  it("an unstudied machine dreams at most 2 different new dreams in 20, for every digit and pile (the slots need 3)", () => {
    for (const d of DIGITS) for (const c of COUNTS) expect(unstudied(d, c).different, `digit ${d}, ${c} lessons`).toBeLessThanOrEqual(2);
  }, 120000);
  it("no tour preset studies or dreams: presets only choose a digit and a pile size", () => {
    for (const s of STEPS) for (const k of Object.keys(s.set || {})) expect(["digit", "count"]).toContain(k);
  });
  it("the challenge can be met with any digit: 30 lessons, first study, three different new dreams within 20", () => {
    for (const d of DIGITS) {
      const pile = pileOf(d, 30), m = study(pile, studySeed(d, 30, 1)), p = newProgress();
      for (let k = 1; k <= 20; k++) { const f = dreamOf(m, k).at(-1); judgeChallenge(p, { judged: judgeDream(f, pile), digit: d, own: true, picture: round01(f) }); }
      expect(p.caught[d].length, `digit ${d}`).toBe(3);
    }
  }, 120000);
});

describe("the tour's words match the bench", () => {
  it("has seven steps with words, tasks and only real parts of the bench", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) { expect(s.say.length).toBeGreaterThan(40); for (const part of s.show) expect(SHOW_ALL).toContain(part); }
  });
  it("its numbers are the bench's numbers", () => {
    const all = STEPS.map((s) => s.say + " " + s.task).join(" ");
    expect(STEPS[0].set).toEqual({ digit: 7, count: 30 });
    expect(STEPS[0].say).toContain("30 real handwritten 7s");
    expect(all).toContain("256 squares of a picture, and 16 hidden units");
    expect(all).toContain(`${TURNS} times`);
    expect(all).toContain("3,000 looks");
    expect(all).toContain(`${NEW_MIN} or more squares`);
    expect(STEPS[5].set).toEqual({ count: 3 });
    expect(STEPS[6].set).toEqual({ digit: 4, count: 3 });
    expect(all).toContain("In Her lessons");
    expect(all).not.toContain("on the left");
  });
});

describe("the AI-helper guide", () => {
  it("describes this page: goal, tour, code, numbers, and no undefined minutes", () => {
    const md = agentsMd(rbmGuide("export function learn() {}"));
    expect(md).toContain("Dream a Little Dream");
    expect(md).toContain("catch 3 different dreams of one digit");
    expect(md).toContain("Dream and compare");
    expect(md).toContain("export function learn");
    expect(md).toContain("held 10 different new 7s");
    expect(md).not.toContain("undefined");
    expect(md).not.toMatch(/slider/i);
  });
});
