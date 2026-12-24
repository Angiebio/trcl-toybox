// widgets/rl/rng.js · chance you can replay, for the rl widget's jars and mazes.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: seeded(seed) is Mulberry32, the same tiny generator the fit widget and Toy 2.4 use:
// the same seed always gives the same numbers, so "kitten no. 7" is the same kitten for
// everyone, Replay really replays, and a test that says "usually" can count over hundreds of
// kittens and get the same count every run. pick(n, rand) is a fair whole number from 0 to n − 1.
//
// Philosophical: a learner who tries things needs a world that surprises her, and a teacher
// needs that same surprise again on Monday. A seed is luck you can write down.

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fair whole number from 0 to n − 1. */
export const pick = (n, rand) => Math.min(n - 1, Math.floor(rand() * n));

/** Separate, replayable streams from one seed (the jars' luck, Siggy's own dice). */
export const stream = (seed, k) => seeded(((seed >>> 0) * 2654435761 + k * 40503) >>> 0);
