// tests/hopfield.test.js · the memory and every promise the "Siggy Remembers" page makes.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: the network's math (symmetric links, the energy only falls, the stepper makes the same
// visits as settle); the pictures (any three fit, the fish and heart overlap most); each claim the
// page builds from claims.js; what each tour step's preset does; and that no preset earns a tick.
// Philosophical: "she rebuilds it", "a ghost", "it never goes up". Each is a sentence about a
// program, so each is checked against the program, over many seeds where chance is involved.

import { describe, expect, it } from "vitest";
import { store, vote, update, energy, settle } from "../src/toys/hopfield/hopfield.js";
import {
  N, PICTURES, byKey, DEFAULT_STORED, weightsFor, orderFor, recaller, allAtOnce, holdsStill, nameState,
  newProgress, judgeRecall, judgeStore, solvedCount, REBUILD_MIN,
} from "../src/toys/hopfield/world.js";
import { fitCounts, fromStatic, recallRate, randomFit, allAtOnceFromStatic, pct } from "../src/toys/hopfield/claims.js";
import { STEPS, SHOW_ALL } from "../src/toys/hopfield/steps.js";
import { hopfieldGuide } from "../src/toys/hopfield/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { differ, toSpins, fromSpins } from "../src/widgets/pixels/codes.js";
import { flip, keepWindow } from "../src/widgets/pixels/smudge.js";
import { seeded, shuffle } from "../src/widgets/fit/rng.js";

const W3 = weightsFor(DEFAULT_STORED);
const randomSpins = (rand) => Array.from({ length: N }, () => (rand() < 0.5 ? 1 : -1));
const overlap = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0) / a.length;

describe("the memory (hopfield.js)", () => {
  it("links are symmetric whole numbers (one ±1 per picture), and no square links to itself", () => {
    for (let i = 0; i < N; i++) {
      expect(W3[i][i]).toBe(0);
      for (let j = 0; j < N; j++) {
        expect(W3[i][j]).toBe(W3[j][i]);
        expect(Number.isInteger(W3[i][j])).toBe(true);
        expect(Math.abs(W3[i][j])).toBeLessThanOrEqual(3);
      }
    }
  });
  it("a tie is exactly zero: GPT's case (fish and heart stored, a blank cue, row 2 column 8) doesn't flip", () => {
    const w = weightsFor(["fish", "heart"]);
    const blank = new Array(N).fill(-1);
    expect(vote(w, blank, 17)).toBe(0);
    expect(update(w, blank, 17)).toBe(false);
  });
  it("every flip lowers the energy by exactly 2 × |vote|, and a visit never raises it", () => {
    for (let s = 1; s <= 60; s++) {
      const rand = seeded(s);
      const x = randomSpins(rand);
      for (const i of shuffle(N, rand)) {
        const before = energy(W3, x), v = vote(W3, x, i);
        const changed = update(W3, x, i);
        const after = energy(W3, x);
        if (changed) expect(before - after).toBeCloseTo((2 * Math.abs(v)) / N, 9);
        else expect(after).toBeCloseTo(before, 12);
      }
    }
  });
  it("settles every time, one square at a time, and the stepper makes exactly the same visits", () => {
    for (let s = 1; s <= 80; s++) {
      const a = randomSpins(seeded(s)), b = [...a];
      const r = settle(W3, a, orderFor(s));
      expect(r.settled).toBe(true);
      const step = recaller(W3, b, s);
      const flips = [];
      let v;
      while ((v = step.next())) if (v.changed) flips.push(v.i);
      expect(b).toEqual(a);
      expect(flips).toEqual(r.flips);
    }
  });
  it("a tie (a vote of exactly 0) leaves a square as it is", () => {
    const w = store([], 4);
    const x = [1, -1, 1, -1];
    expect(update(w, x, 0)).toBe(false);
    expect(x).toEqual([1, -1, 1, -1]);
  });
});

describe("Siggy's six pictures", () => {
  it("are six 10-by-10 pictures, three stored at the start", () => {
    expect(PICTURES).toHaveLength(6);
    for (const p of PICTURES) { expect(p.art).toHaveLength(10); expect(p.spins).toHaveLength(100); }
    expect(DEFAULT_STORED).toEqual(["siggy", "mouse", "feather"]);
  });
  it("any three fit, but not every four, and not all six (the page's sentence)", () => {
    const f = fitCounts();
    expect(f.map((x) => [x.fit, x.shelves])).toEqual([[6, 6], [15, 15], [20, 20], [9, 15], [1, 6], [0, 1]]);
  });
  it("the fish and the heart share the most ink of any pair (Siggy's hint in step 6)", () => {
    let best = null;
    for (const a of PICTURES) for (const b of PICTURES) {
      if (a.key < b.key) { const o = overlap(a.spins, b.spins); if (!best || o > best.o) best = { o, pair: [a.key, b.key] }; }
    }
    expect(best.pair.sort()).toEqual(["fish", "heart"]);
  });
  it("adding the fish and the heart to the three makes some stored picture lose its hold (step 6)", () => {
    const keys = [...DEFAULT_STORED, "fish", "heart"];
    const w = weightsFor(keys);
    expect(keys.filter((k) => !holdsStill(w, byKey(k).spins))).toEqual(["fish", "heart"]);
    expect(DEFAULT_STORED.every((k) => holdsStill(W3, byKey(k).spins))).toBe(true);
  });
  it("every stored picture's negative holds still too", () => {
    for (const k of DEFAULT_STORED) expect(holdsStill(W3, byKey(k).spins.map((x) => -x))).toBe(true);
  });
  it("the blend of all three (a majority vote of each square) is a valley too, shallower than the pictures", () => {
    const [a, b, c] = DEFAULT_STORED.map((k) => byKey(k).spins);
    const mix = a.map((x, i) => Math.sign(x + b[i] + c[i]));
    expect(holdsStill(W3, mix)).toBe(true);
    expect(nameState(mix, DEFAULT_STORED).kind).toBe("ghost");
    for (const k of DEFAULT_STORED) expect(energy(W3, mix)).toBeGreaterThan(energy(W3, byKey(k).spins));
  });
});

describe("the numbers on the page (claims.js)", () => {
  it("from static she finds pictures, negatives and ghosts, and always settles", () => {
    const s = fromStatic(1000);
    expect(s).toEqual({ n: 1000, memory: 382, negative: 409, ghost: 209, unsettled: 0 });
  });
  it("with 30 squares flipped she comes back almost always; with 40, less often", () => {
    const r30 = recallRate(30, 200), r40 = recallRate(40, 200);
    expect(r30).toEqual({ flips: 30, tries: 600, back: 599 });
    expect(pct(r30.back, r30.tries)).toBe("over 99");
    expect(r40.back).toBe(463);
    expect(pct(r40.back, r40.tries)).toBe("77");
  });
  it("random pictures in 100 squares: all hold still at 5, most at 14, few at 25, a slide not a cliff", () => {
    const at = (p) => randomFit(p, 200);
    const r5 = at(5), r14 = at(14), r25 = at(25);
    expect(pct(r5.still, r5.total)).toBe("100");
    expect(pct(r14.still, r14.total)).toBe("81");
    expect(pct(r25.still, r25.total)).toBe("14");
    // a slide: every step of 2 between 10 and 24 loses some, none loses more than half at once
    let prev = at(10).still / at(10).total;
    for (let p = 12; p <= 24; p += 2) {
      const now = at(p).still / at(p).total;
      expect(now).toBeLessThan(prev);
      expect(prev - now).toBeLessThan(0.5);
      prev = now;
    }
  }, 60_000); // 11 storage sizes x 200 random sets: about 2 s alone, but it timed out at vitest's 5 s
              // default three times on 24 Dec while seven builders shared the CPU
  it("pct never shows 100 or 0 for a number that isn't", () => {
    expect(pct(599, 600)).toBe("over 99");
    expect(pct(1, 600)).toBe("under 1");
    expect(pct(600, 600)).toBe("100");
  });
});

describe("all at once", () => {
  it("most static starts still settle, but some flicker between two pictures forever (the page's numbers)", () => {
    expect(allAtOnceFromStatic(2000)).toEqual({ n: 2000, settled: 1976, flicker: 24, other: 0 });
  });
  it("a flicker really is two pictures, each turning into the other", () => {
    for (let s = 1; s <= 400; s++) {
      let x = randomSpins(seeded(s)), prev = null;
      for (let t = 0; t < 40; t++) {
        const next = allAtOnce(W3, x);
        if (differ(next, x) === 0) break;
        if (prev && differ(next, prev) === 0) { expect(differ(allAtOnce(W3, next), x)).toBe(0); return; }
        prev = x; x = next;
      }
    }
    throw new Error("no flicker found in 400 starts");
  });
});

describe("the challenge (world.js)", () => {
  it("rebuilding needs a cue you made from a stored picture, at least 30 squares off, rebuilt exactly", () => {
    const mouse = byKey("mouse").spins;
    const cue = toSpins(flip(fromSpins(mouse, 10), 34, seeded(3)));
    expect(differ(cue, mouse)).toBeGreaterThanOrEqual(REBUILD_MIN);
    const end = [...cue];
    settle(W3, end, orderFor(1));
    expect(differ(end, mouse)).toBe(0);
    const p = newProgress();
    expect(judgeRecall(p, { cue, end, from: "mouse", own: false, storedKeys: DEFAULT_STORED })).toBe(null);
    expect(judgeRecall(p, { cue: mouse, end: mouse, from: "mouse", own: true, storedKeys: DEFAULT_STORED })).toBe(null);
    expect(judgeRecall(p, { cue, end, from: null, own: true, storedKeys: DEFAULT_STORED })).toBe(null);
    expect(judgeRecall(p, { cue, end, from: "mouse", own: true, storedKeys: DEFAULT_STORED })).toBe("rebuilt");
    expect(judgeRecall(p, { cue, end, from: "mouse", own: true, storedKeys: DEFAULT_STORED })).toBe(null);
  });
  it("Siggy's hint works: half her face rubbed out is 32 squares off, and she rebuilds it every time", () => {
    const face = byKey("siggy").spins;
    const cue = toSpins(keepWindow(fromSpins(face, 10), (c) => c >= 5));
    expect(differ(cue, face)).toBe(32);
    for (let s = 1; s <= 100; s++) { const x = [...cue]; settle(W3, x, orderFor(s)); expect(differ(x, face)).toBe(0); }
  });
  it("a ghost counts only from your own cue; overfilling only from your own shelf", () => {
    const [a, b, c] = DEFAULT_STORED.map((k) => byKey(k).spins);
    const ghost = a.map((x, i) => Math.sign(x + b[i] + c[i]));
    const p = newProgress();
    expect(judgeRecall(p, { cue: ghost, end: ghost, from: null, own: false, storedKeys: DEFAULT_STORED })).toBe(null);
    expect(judgeRecall(p, { cue: ghost, end: ghost, from: null, own: true, storedKeys: DEFAULT_STORED })).toBe("ghost");
    expect(judgeStore(p, { storedKeys: [...DEFAULT_STORED, "fish", "heart"], own: false })).toBe(null);
    expect(judgeStore(p, { storedKeys: DEFAULT_STORED, own: true })).toBe(null);
    expect(judgeStore(p, { storedKeys: [...DEFAULT_STORED, "fish", "heart"], own: true })).toBe("overfilled");
    expect(solvedCount(p)).toBe(2);
  });
  it("no tour step's preset earns a tick, and none stores an overfull shelf", () => {
    const p = newProgress();
    for (const step of STEPS) {
      const set = step.set || {};
      const stored = set.stored || DEFAULT_STORED;
      expect(judgeStore(p, { storedKeys: stored, own: false })).toBe(null);
      const w = weightsFor(stored);
      expect(stored.every((k) => holdsStill(w, byKey(k).spins))).toBe(true);
      if (set.cue) {
        let g = fromSpins(byKey(set.cue).spins, 10);
        if (set.flips) g = flip(g, set.flips, seeded(1000 + set.flips));
        const cue = toSpins(g), end = [...cue];
        settle(w, end, orderFor((set.seed ?? 1) + 1));
        expect(judgeRecall(p, { cue, end, from: set.cue, own: false, storedKeys: stored })).toBe(null);
      }
    }
    expect(solvedCount(p)).toBe(0);
  });
});

describe("the tour's words match the bench", () => {
  it("has seven steps, each with words, a task and only real parts of the bench", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) {
      expect(s.say.length).toBeGreaterThan(40);
      expect(s.task.length).toBeGreaterThan(20);
      for (const part of s.show) expect(SHOW_ALL).toContain(part);
    }
  });
  it("step 2 and 3's spoiled cues are spoiled, and step 3's recall finds the feather with a falling energy", () => {
    const s2 = STEPS[1].set, s3 = STEPS[2].set;
    const g2 = toSpins(flip(fromSpins(byKey(s2.cue).spins, 10), s2.flips, seeded(1000 + s2.flips)));
    expect(differ(g2, byKey("mouse").spins)).toBe(25);
    const g3 = toSpins(flip(fromSpins(byKey(s3.cue).spins, 10), s3.flips, seeded(1000 + s3.flips)));
    expect(differ(g3, byKey("feather").spins)).toBe(35);
    // Remember adds one to the seed before it runs; check a range of presses
    for (let press = 1; press <= 20; press++) {
      const x = [...g3];
      const step = recaller(W3, x, s3.seed + press);
      let e = energy(W3, x), v;
      while ((v = step.next())) { expect(v.energy).toBeLessThanOrEqual(e + 1e-9); e = v.energy; }
      expect(differ(x, byKey("feather").spins)).toBe(0);
    }
  });
});

describe("the AI-helper guide", () => {
  it("describes this page: its goal, its tour, its code and its numbers", () => {
    const md = agentsMd(hopfieldGuide("export function store() {}"));
    expect(md).toContain("Siggy Remembers");
    expect(md).toContain("Rub out part of a picture Siggy");
    expect(md).toContain("One square at a time");
    expect(md).toContain("export function store");
    expect(md).toContain("209 ended on a ghost");
    expect(md).not.toMatch(/slider/i);
  });
});

describe("the review's checks (reviews/hopfield-v1)", () => {
  it("the fish and the heart match in 77 of their 100 squares", () => {
    expect(100 - differ(byKey("fish").spins, byKey("heart").spins)).toBe(77);
  });
  it("the flicker cue in More to try always flickers: one ink square, top row, third from the left", () => {
    let x = new Array(N).fill(-1);
    x[2] = 1;
    const a = allAtOnce(W3, x), b = allAtOnce(W3, a);
    expect(differ(a, x)).toBeGreaterThan(0);
    expect(differ(allAtOnce(W3, b), a)).toBe(0);
    expect(differ(a, b)).toBe(46);
    // one at a time, the same cue settles
    const y = [...x];
    expect(settle(W3, y, orderFor(1)).settled).toBe(true);
  });
  it("the challenge hint clears 30: her face as the cue, the left five columns rubbed out", () => {
    const face = byKey("siggy").spins;
    expect(differ(toSpins(keepWindow(fromSpins(face, 10), (c) => c >= 5)), face)).toBeGreaterThanOrEqual(REBUILD_MIN);
  });
});
