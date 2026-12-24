// claims.js · every number the "Recommend Me a Toy" page states about many training runs, worked
// out with the toy's own code (mf.js through world.js), starts 1 to 200.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: the page (at build time), the AI-helper guide and tests/recommend.test.js call these,
// so "N of 200 starts beat the toy averages" can't drift from the code. Results are kept after the
// first call.
//
// Philosophical: a recommender's honest report card is a count of tries, not one lucky run.

import { trainModel, envelopeMiss, practiceMiss, yardstickMiss, guesses, DEFAULT_ROUNDS, NOVA, TOYS } from "./world.js";
import { turn } from "./mf.js";

export const STARTS = 200;
const memo = new Map();

/** Train starts 1..n with this many rounds; count how many beat the toy averages on the envelope. */
export function survey(rounds = DEFAULT_ROUNDS, n = STARTS) {
  const key = `${rounds}/${n}`;
  if (memo.has(key)) return memo.get(key);
  const env = [], prac = [];
  for (let seed = 1; seed <= n; seed++) {
    const m = trainModel(seed, {}, rounds);
    env.push(envelopeMiss(m));
    prac.push(practiceMiss(m));
  }
  const sorted = [...env].sort((a, b) => a - b);
  const out = {
    n, rounds,
    beat: env.filter((e) => e < yardstickMiss()).length,
    envMedian: (sorted[n / 2 - 1] + sorted[n / 2]) / 2,
    pracMean: prac.reduce((a, b) => a + b, 0) / n,
  };
  memo.set(key, out);
  return out;
}

/** Turning by any of the dial's angles changes no guess, over many starts (the biggest change seen). */
export function turnCheck(starts = 20) {
  if (memo.has(`turn/${starts}`)) return memo.get(`turn/${starts}`);
  let biggest = 0, tried = 0;
  for (let seed = 1; seed <= starts; seed++) {
    const m = trainModel(seed);
    const g = guesses(m);
    for (let deg = -180; deg <= 180; deg += 5) {
      const g2 = guesses(turn(m, deg));
      g.forEach((row, c) => row.forEach((v, t) => { biggest = Math.max(biggest, Math.abs(v - g2[c][t])); }));
      tried++;
    }
  }
  const out = { starts, tried, biggest };
  memo.set(`turn/${starts}`, out);
  return out;
}

/** The new kitten with no ratings: her guesses across starts (the highest any start gave her). */
export function coldCheck(n = STARTS) {
  if (memo.has(`cold/${n}`)) return memo.get(`cold/${n}`);
  let highest = -Infinity, lowest = Infinity;
  for (let seed = 1; seed <= n; seed++) {
    const row = guesses(trainModel(seed))[NOVA];
    highest = Math.max(highest, ...row);
    lowest = Math.min(lowest, ...row);
  }
  const out = { n, highest, lowest, toys: TOYS.length };
  memo.set(`cold/${n}`, out);
  return out;
}

export const atDefaults = () => survey(DEFAULT_ROUNDS);
export const fewRounds = () => survey(10);
