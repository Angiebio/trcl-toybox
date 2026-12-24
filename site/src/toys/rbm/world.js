// world.js · Toy 7.2's little world: real handwritten lessons, how Siggy studies, how a dream is
// judged, and the challenge.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: LESSONS are real 16 × 16 black-and-white digits by the 30 training writers of the UCI
// handwritten-digits set (exported by tools/train-denoise.py), the first 100 of each kind. Siggy's
// machine has 16 hidden units; a Study shuffles the lessons each round and teaches them ten at a
// time with rbm.js's learn(), 3,000 looks in all whatever the pile's size (3 lessons, 1,000
// rounds; 100 lessons, 30 rounds), so a small pile isn't simply studied less. A dream is 200 turns
// from static. Judging a dream: round it to ink or paper, find the closest lesson, and ask Toy
// 1.9's digit reader what it is (its 64 counts are 4 × each 2 × 2 patch of squares).
//
// Philosophical: "she dreamed a new 7" is two claims, "new" and "a 7", so each gets its own judge:
// a ruler against every lesson, and a reader that never saw her dreams.

import data from "./lessons.json";
import { create, learn, dream } from "./rbm.js";
import { read } from "../digits/reader.js";
import { seeded, shuffle } from "../../widgets/fit/rng.js";

export const SIDE = 16;
export const N = SIDE * SIDE;
export const HIDDEN = 16;
export const RATE = 0.1;
export const BATCH = 10;
export const LOOKS = 3000;
export const TURNS = 200;
export const COUNTS = [3, 10, 30, 100];
export const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const COPY_MAX = 3;   // a dream within 3 squares of a lesson is a copy of it
export const NEW_MIN = 8;    // 8 or more squares from every lesson is new; in between, "nearly a copy"
export const GOAL = 3;       // new dreams for three different digits

const bits = (hex) => hex.split("").flatMap((h) => parseInt(h, 16).toString(2).padStart(4, "0").split("").map(Number));
export const LESSONS = Object.fromEntries(DIGITS.map((d) => [d, data.lessons[String(d)].map(bits)]));
export const pileOf = (digit, count) => LESSONS[digit].slice(0, count);
export const roundsFor = (count) => Math.ceil(LOOKS / count);

/**
 * Study a pile a few rounds at a time (for the bench's progress bar). next(k) runs up to k rounds
 * and returns how many are done; `machine` is the RBM, trained so far.
 */
export function studier(pile, seed) {
  const rand = seeded(seed);
  const machine = create(pile, HIDDEN, rand);
  const total = roundsFor(pile.length);
  let done = 0;
  return {
    machine, total,
    get done() { return done; },
    next(k = 1) {
      for (let r = 0; r < k && done < total; r++, done++) {
        const order = shuffle(pile.length, rand);
        for (let s = 0; s < pile.length; s += BATCH) learn(machine, order.slice(s, s + BATCH).map((i) => pile[i]), RATE, rand);
      }
      return done;
    },
  };
}
export function study(pile, seed) { const s = studier(pile, seed); s.next(s.total); return s.machine; }

/** A dream from a dream number: the same number always dreams the same dream. */
export const dreamOf = (machine, number) => dream(machine, TURNS, seeded(424242 + number));

export const round01 = (p) => p.map((x) => (x > 0.5 ? 1 : 0));
export function differ(a, b) { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; }
/** Toy 1.9's 64 counts from 16 × 16 squares: each 2 × 2 patch of squares is one 4 × 4 block, ×4. */
export function countsOf(v) {
  const c = new Array(64).fill(0);
  for (let r = 0; r < SIDE; r++) for (let q = 0; q < SIDE; q++) c[(r >> 1) * 8 + (q >> 1)] += 4 * v[r * SIDE + q];
  return c;
}

/** Judge a dream's last picture against the pile and the reader. */
export function judgeDream(p, pile) {
  const v = round01(p);
  let closest = -1, dist = Infinity;
  pile.forEach((l, i) => { const d = differ(l, v); if (d < dist) { dist = d; closest = i; } });
  const r = read(countsOf(v));
  const kind = dist <= COPY_MAX ? "copy" : dist < NEW_MIN ? "close" : "new";
  return { kind, closest, dist, reads: r.guess, share: r.shares[r.guess] };
}

// ---------- the challenge ----------
export const newProgress = () => ({ digits: DIGITS.map(() => false) });
export const solvedCount = (p) => p.digits.filter(Boolean).length;
/**
 * After a dream: tick its digit when the learner studied the pile themselves (own), the dream is
 * new, and the reader reads it as the digit she learned. Returns true for a new tick.
 */
export function judgeChallenge(progress, { judged, digit, own }) {
  if (!own || judged.kind !== "new" || judged.reads !== digit || progress.digits[digit]) return false;
  progress.digits[digit] = true;
  return true;
}

/** Study number n of a digit and a pile size: its own seed, the same for everyone. */
export const studySeed = (digit, count, n) => digit * 100000 + count * 100 + n;
