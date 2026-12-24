// mf.js · matrix factorization: the code Toy 3.4 runs to fill in a
// ratings grid, as the page shows it.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: every cat and every toy gets K hidden numbers (its
// tastes). A guess for cat c and toy t is the dot product of the two
// lists: multiply them number by number and add up. Training looks at
// the ratings we have, one at a time, and nudges the cat's numbers and
// the toy's numbers so that the guess moves toward the real rating
// (stochastic gradient descent, with a small leash toward zero).
// Blanks are never used in training; they only get guesses.
//
// Philosophical: nobody tells the toy what the hidden numbers mean.
// They're whatever lets the ratings we have be rebuilt from very few
// numbers, and that turns out to be enough to say something about the
// ratings we don't have.

export const K = 2;          // hidden numbers per cat and per toy
export const STEP = 0.03;    // learning rate: how big each nudge is
export const LEASH = 0.05;   // regularization: a pull toward zero

/** A guess: the dot product of a cat's tastes and a toy's. */
export function guess(cat, toy) {
  let s = 0;
  for (let i = 0; i < cat.length; i++) s += cat[i] * toy[i];
  return s;
}

/** Small random starting tastes, all between 0.1 and 1. */
export function start(nCats, nToys, rand) {
  const one = () => Array.from({ length: K }, () => 0.1 + 0.9 * rand());
  return {
    cats: Array.from({ length: nCats }, one),
    toys: Array.from({ length: nToys }, one),
  };
}

/** One nudge from one rating {c, t, r}. Returns the miss before it. */
export function nudge(m, { c, t, r }) {
  const cat = m.cats[c], toy = m.toys[t];
  const miss = r - guess(cat, toy);
  for (let i = 0; i < K; i++) {
    const a = cat[i], b = toy[i];          // both move from the old
    cat[i] += STEP * (miss * b - LEASH * a);
    toy[i] += STEP * (miss * a - LEASH * b);
  }
  return miss;
}

/** One round: every known rating once, in a shuffled order. */
export function round(m, ratings, rand) {
  const order = ratings.map((_, k) => k);
  for (let k = order.length - 1; k > 0; k--) {
    const j = Math.floor(rand() * (k + 1));
    [order[k], order[j]] = [order[j], order[k]];
  }
  for (const k of order) nudge(m, ratings[k]);
}

/** The typical miss over some ratings: the root mean square. */
export function typicalMiss(m, ratings) {
  let s = 0;
  for (const x of ratings) {
    s += (x.r - guess(m.cats[x.c], m.toys[x.t])) ** 2;
  }
  return Math.sqrt(s / ratings.length);
}

/** Turn every cat's and toy's tastes by the same angle (degrees). */
export function turn(m, degrees) {
  const a = (degrees * Math.PI) / 180;
  const co = Math.cos(a), si = Math.sin(a);
  const spin = ([x, y]) => [co * x - si * y, si * x + co * y];
  return { cats: m.cats.map(spin), toys: m.toys.map(spin) };
}
