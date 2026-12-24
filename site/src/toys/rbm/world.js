// world.js · Toy 7.2's little world: real handwritten lessons, how Siggy studies, how a dream is
// judged, and the challenge.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: whyNot(), the first rule an uncaught dream broke, so the
//   page can say "not caught: only 5 squares from a 4 you caught" instead of nothing)
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (GPT's and Gemini's reviews, reviews/rbm-v1/): the same step for every picture looked at,
//   whatever the pile's size (the 3-lesson pile used to get 3.3 times as much); and "new" is not
//   enough, because an unstudied machine dreams one blurry average digit that's new too. The
//   challenge asks for three new dreams that also differ from each other.
//
// Practical: LESSONS are real 16 × 16 black-and-white digits by the 30 training writers of the UCI
// handwritten-digits set (exported by tools/train-denoise.py), the first 100 of each kind. Siggy's
// machine has 16 hidden units; a Study shuffles the lessons each round and teaches them ten at a
// time with rbm.js's learn(), 3,000 looks in all whatever the pile's size (3 lessons, 1,000
// rounds; 100 lessons, 30 rounds), each picture nudging the links by the same RATE, so a small pile
// isn't simply studied less, or harder. A dream is 200 turns from static. Judging a dream: round its
// ink chances at one half, find the closest lesson, and ask Toy 1.9's digit reader what it is (its
// 64 counts are 4 × each 2 × 2 patch of squares).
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
export const RATE = 0.01;  // per picture looked at, whatever the pile's size
export const BATCH = 10;
export const LOOKS = 3000;
export const TURNS = 200;
export const COUNTS = [3, 10, 30, 100];
export const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export const COPY_MAX = 3;   // a dream within 3 squares of a lesson is a copy of it
export const NEW_MIN = 8;    // 8 or more squares from every lesson is new; in between, "nearly a copy"
export const GOAL = 3;       // three new dreams of one digit, each 8+ squares from the others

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

/** How many dreams are different from each other: kept when 8+ squares from every one kept so far. */
export function different(pictures, gap = NEW_MIN) {
  const kept = [];
  for (const p of pictures) if (kept.every((k) => differ(k, p) >= gap)) kept.push(p);
  return kept;
}

// ---------- the challenge ----------
// caught[d]: the rounded dreams of digit d caught so far, each new, read as d, and 8+ squares from
// the others. The challenge is met when any digit has three.
export const newProgress = () => ({ caught: DIGITS.map(() => []) });
export const bestCount = (p) => Math.max(...p.caught.map((c) => c.length));
export const solvedCount = (p) => Math.min(GOAL, bestCount(p));
/**
 * After a dream: catch it when the learner studied the pile themselves (own), the dream is new, the
 * reader reads it as the digit she learned, and it differs by 8+ squares from every dream of that
 * digit already caught. Returns true when it's caught.
 */
export function judgeChallenge(progress, { judged, digit, own, picture }) {
  if (!own || judged.kind !== "new" || judged.reads !== digit) return false;
  const got = progress.caught[digit];
  if (got.length >= GOAL || got.some((k) => differ(k, picture) < NEW_MIN)) return false;
  got.push(picture);
  return true;
}

/**
 * Why a dream wasn't caught (24 Dec, for the plain verdict): the first of judgeChallenge's rules it
 * broke, in the same order, with the number that broke it. Null when judgeChallenge would catch it.
 * Ask before judgeChallenge, or after it says false (a catch changes progress).
 */
export function whyNot(progress, { judged, digit, own, picture }) {
  if (!own) return { why: "unstudied" };
  if (judged.kind !== "new") return { why: judged.kind, dist: judged.dist, closest: judged.closest };
  if (judged.reads !== digit) return { why: "reads", reads: judged.reads };
  const got = progress.caught[digit];
  if (got.length >= GOAL) return { why: "full" };
  const near = got.length ? Math.min(...got.map((k) => differ(k, picture))) : Infinity;
  if (near < NEW_MIN) return { why: "near", dist: near };
  return null;
}

/** Study number n of a digit and a pile size: its own seed, the same for everyone. */
export const studySeed = (digit, count, n) => digit * 100000 + count * 100 + n;
