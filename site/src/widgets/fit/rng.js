// widgets/fit/rng.js · random numbers you can replay, for the fit widget's synthetic worlds.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: seeded(seed) is Mulberry32 (the same tiny generator Toy 2.4 uses for its shuffles):
// the same seed always gives the same numbers, so "day no. 3" is the same day for everyone, and
// every test that says "usually" can count over hundreds of days and get the same count each run.
// gauss(rand) turns two of its numbers into one bell-curve number (Box–Muller); shuffle(n, rand)
// is a fair Fisher–Yates shuffle of 0..n−1.
//
// Philosophical: chance, on a leash. A toy that teaches "fresh samples from the same world" needs
// chance that is real enough to surprise and tame enough to check.

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One draw from the standard bell curve (mean 0, spread 1). */
export function gauss(rand) {
  let u = 0;
  while (u === 0) u = rand(); // log(0) would be −∞
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
}

/** A fair shuffle of 0, 1, …, n − 1. */
export function shuffle(n, rand) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
