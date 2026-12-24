// world.js · Toy 3.4's little world: six cats, a new kitten, six toys, a grid of made-up ratings,
// which ratings train, which are sealed in the envelope and which nobody has, a training run you
// can step through, and what counts toward the challenge.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: the ratings are synthetic. We gave each cat and each toy two hidden tastes of our own
// (TRUE_CATS, TRUE_TOYS: think "chasing" and "hiding", though the toy is never told), rated each
// pair by their dot product plus a little seeded randomness (seed 11), rounded and kept to 1..5
// paws. Then each cat's row was split: 4 ratings the toy trains on, 1 sealed in an envelope for
// checking, 1 the cat never tried (no rating exists on the page). Every toy also has 4 training
// ratings. Nova, the new kitten, has no ratings at all until the learner gives her some.
// newRun() trains exactly as mf.js's round() does, one rating at a time, so the bench can show
// single nudges (tests/recommend.test.js checks the two agree).
//
// Philosophical: we know the answers here because we made them up, and we say so. That's the only
// way to show what a recommender can and can't know: the sealed ratings can be checked, the never-
// tried ones can't, and the new kitten's can't even be guessed.

import { seeded } from "../../widgets/fit/rng.js";
import { start, nudge, guess, typicalMiss, round } from "./mf.js";

export const CATS = ["Siggy", "Mochi", "Pepper", "Biscuit", "Luna", "Tofu"];
export const NEW_CAT = "Nova";
export const ALL_CATS = [...CATS, NEW_CAT];
export const NOVA = CATS.length;   // her row
export const TOYS = ["feather", "laser", "mouse", "box", "bag", "tunnel"];
export const TOY_WORDS = {
  feather: "a feather wand", laser: "a laser dot", mouse: "a catnip mouse",
  box: "a cardboard box", bag: "a paper bag", tunnel: "a crinkle tunnel",
};

// Our own hidden tastes, used once to make the ratings up. The toy never sees these.
export const TRUE_CATS = [[1.9, 0.6], [0.5, 1.9], [1.6, 1.3], [0.4, 1.2], [1.95, 0.2], [1.0, 1.7]];
export const TRUE_TOYS = [[2.2, 0.3], [2.4, 0.1], [1.4, 1.1], [0.3, 2.3], [0.4, 2.0], [1.0, 1.8]];
export const NOISE = 0.8, NOISE_SEED = 11;

/** The full made-up grid (6 cats × 6 toys), 1 to 5 paws. */
export const GRID = (() => {
  const rand = seeded(NOISE_SEED);
  return TRUE_CATS.map((c) => TRUE_TOYS.map((t) => {
    const v = c[0] * t[0] + c[1] * t[1] + (rand() - 0.5) * NOISE;
    return Math.max(1, Math.min(5, Math.round(v)));
  }));
})();

const at = (cat, toy) => [CATS.indexOf(cat), TOYS.indexOf(toy)];
/** One rating per cat sealed in the envelope, for checking. */
export const SEALED = [["Siggy", "laser"], ["Mochi", "box"], ["Pepper", "mouse"], ["Biscuit", "tunnel"], ["Luna", "feather"], ["Tofu", "bag"]]
  .map(([c, t]) => { const [i, j] = at(c, t); return { c: i, t: j, r: GRID[i][j] }; });
/** One toy per cat never tried: no rating on the page, only a guess. */
export const NEVER = [["Siggy", "box"], ["Mochi", "feather"], ["Pepper", "tunnel"], ["Biscuit", "laser"], ["Luna", "bag"], ["Tofu", "mouse"]]
  .map(([c, t]) => { const [i, j] = at(c, t); return { c: i, t: j }; });
const hidden = new Set([...SEALED, ...NEVER].map((x) => x.c * TOYS.length + x.t));
/** The ratings the toy trains on (before Nova has any). */
export const KNOWN = GRID.flatMap((row, c) => row.map((r, t) => ({ c, t, r }))).filter((x) => !hidden.has(x.c * TOYS.length + x.t));

/** What a cell is: "known", "sealed", "never", or for Nova "nova" (or "novaRated"). */
export function kindOf(c, t, nova = {}) {
  if (c === NOVA) return nova[t] ? "novaRated" : "nova";
  if (SEALED.some((x) => x.c === c && x.t === t)) return "sealed";
  if (NEVER.some((x) => x.c === c && x.t === t)) return "never";
  return "known";
}

/** The training ratings: the cats' known ones plus whatever Nova has been given ({toy: paws}). */
export function trainingSet(nova = {}) {
  const extra = Object.entries(nova).filter(([, r]) => r >= 1 && r <= 5).map(([t, r]) => ({ c: NOVA, t: Number(t), r: Number(r) }));
  return [...KNOWN, ...extra];
}

/** The simple yardstick: guess each toy's average training rating (from the six cats). */
export const TOY_AVERAGE = TOYS.map((_, t) => {
  const rs = KNOWN.filter((x) => x.t === t).map((x) => x.r);
  return rs.reduce((a, b) => a + b, 0) / rs.length;
});
export const yardstickMiss = () => Math.sqrt(SEALED.reduce((s, x) => s + (x.r - TOY_AVERAGE[x.t]) ** 2, 0) / SEALED.length);

export const DEFAULT_ROUNDS = 300;
export const ROUND_CHOICES = [10, 20, 50, 100, 300, 1000];

/** A training run you can step through: a start number (the seed), and rounds of practice. */
export function newRun(seed, nova = {}, rounds = DEFAULT_ROUNDS) {
  const rand = seeded(seed);
  const m = start(ALL_CATS.length, TOYS.length, rand);
  const ratings = trainingSet(nova);
  let order = [], k = 0, done = 0;
  const shuffle = () => {
    order = ratings.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    k = 0;
  };
  const curve = [typicalMiss(m, ratings)];
  return {
    seed, m, ratings, rounds, curve,
    get round() { return done; },
    get done() { return done >= rounds; },
    /** One rating's nudge (a new shuffle at the start of every round). */
    next() {
      if (done >= rounds) return null;
      if (k === 0) shuffle();
      const x = ratings[order[k]];
      const before = guess(m.cats[x.c], m.toys[x.t]);
      const miss = nudge(m, x);
      const after = guess(m.cats[x.c], m.toys[x.t]);
      k++;
      if (k === order.length) { done++; k = 0; curve.push(typicalMiss(m, ratings)); }
      return { ...x, before, after, miss };
    },
    /** The rest of the current round, or a whole round. */
    finishRound() { do { this.next(); } while (k !== 0 && done < rounds); },
  };
}

/** Trained straight through mf.js's round(): what the page's claims use. */
export function trainModel(seed, nova = {}, rounds = DEFAULT_ROUNDS) {
  const rand = seeded(seed);
  const m = start(ALL_CATS.length, TOYS.length, rand);
  const ratings = trainingSet(nova);
  for (let i = 0; i < rounds; i++) round(m, ratings, rand);
  return m;
}

/** Every guess on the grid, rows = cats (Nova last). */
export const guesses = (m) => ALL_CATS.map((_, c) => TOYS.map((__, t) => guess(m.cats[c], m.toys[t])));
export const practiceMiss = (m, nova = {}) => typicalMiss(m, trainingSet(nova));
export const envelopeMiss = (m) => typicalMiss(m, SEALED);

// ---------- the challenge ----------
export const FINDS = ["beat", "turned", "warmed"];
export const TURN_MIN = 90;     // degrees for "same guesses, new picture"
export const NOVA_MIN = 2;      // ratings the learner gives Nova
export const NOVA_LOVE = 4;     // a guess this high for a toy she hasn't rated
export function newProgress() { return { beat: false, turned: false, warmed: false }; }
export const solvedCount = (p) => FINDS.filter((k) => p[k]).length;

/** "Beat the toy averages": an envelope the learner opened on a model they trained. */
export function judgeEnvelope(p, { miss, own }) {
  if (!own || p.beat || !(miss < yardstickMiss())) return [];
  p.beat = true;
  return ["beat"];
}
/** "Same guesses, new picture": a trained model turned by at least TURN_MIN degrees, every guess unchanged. */
export function judgeTurn(p, { degrees, trained, biggestChange }) {
  if (p.turned || !trained || Math.abs(degrees) < TURN_MIN || biggestChange > 1e-9) return [];
  p.turned = true;
  return ["turned"];
}
/** "Warm up Nova": at least NOVA_MIN ratings from the learner, trained, and a toy she hasn't rated guessed NOVA_LOVE or more. */
export function judgeNova(p, { nova, m, trained }) {
  const rated = Object.keys(nova).map(Number);
  if (p.warmed || !trained || rated.length < NOVA_MIN) return [];
  const loves = TOYS.map((_, t) => t).filter((t) => !rated.includes(t) && guess(m.cats[NOVA], m.toys[t]) >= NOVA_LOVE);
  if (!loves.length) return [];
  p.warmed = true;
  return ["warmed"];
}
