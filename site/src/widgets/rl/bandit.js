// bandit.js: Siggy and the treat jars. The real code the toy runs.
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { stream, pick } from "./rng.js";

// Each jar gives a treat with its own hidden chance (rates[j]).
// Every jar has its own luck: her 5th dip into a jar turns out
// the same whichever way of choosing got her there. So for one
// kitten, every rule meets the same jars with the same luck.
export function makeJars(rates, seed) {
  const luck = rates.map((_, j) => stream(seed, j));
  return { rates, open: (j) => (luck[j]() < rates[j] ? 1 : 0) };
}

// What Siggy believes: how often she's tried each jar, and how
// many treats it gave. Her guess for a jar is its average.
export function fresh(k) {
  return { tries: Array(k).fill(0), treats: Array(k).fill(0), t: 0 };
}
export const guess = (b, j) => (b.tries[j] ? b.treats[j] / b.tries[j] : 0);

// The benefit of the doubt (UCB1, Auer and colleagues, 2002):
// big for a jar she's barely tried, shrinking as tries pile up.
export const doubt = (b, j) => Math.sqrt((2 * Math.log(b.t)) / b.tries[j]);

// The jar with the highest score; ties are broken by a coin.
function best(k, score, rand) {
  let top = -Infinity, ties = [];
  for (let j = 0; j < k; j++) {
    const s = score(j);
    if (s > top + 1e-12) { top = s; ties = [j]; }
    else if (Math.abs(s - top) <= 1e-12) ties.push(j);
  }
  return ties[pick(ties.length, rand)];
}

// Three ways to choose. Each first tastes every jar once.
//   greedy:  always the jar with the best average so far
//   epsilon: usually that, but a random jar a share eps of the time
//   ucb:     the best average plus the benefit of the doubt
export function choose(b, rule, rand, eps = 0.1) {
  const k = b.tries.length;
  const untried = b.tries.indexOf(0);
  if (untried >= 0) return untried;
  // (with eps = 0 she flips no coin, so she's exactly greedy)
  if (rule === "epsilon" && eps > 0 && rand() < eps) {
    return pick(k, rand);
  }
  if (rule === "ucb") return best(k, (j) => guess(b, j) + doubt(b, j), rand);
  return best(k, (j) => guess(b, j), rand);
}

// Missed treats (regret): how many fewer treats she expects than
// if she'd known the best jar from the start. Each dip into a worse
// jar costs the gap between its rate and the best rate.
export const cost = (rates, j) => Math.max(...rates) - rates[j];

// One kitten: her jars, her own coin (for ties and exploring),
// what she believes, and her running totals.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    beliefs: fresh(rates.length), treats: 0, missed: 0,
  };
}

// One dip. She chooses by `rule`, unless you choose jar j for her.
// Then she opens it and updates what she believes.
export function dip(kit, rule, eps, j = choose(kit.beliefs, rule, kit.dice, eps)) {
  const treat = kit.jars.open(j);
  const b = kit.beliefs;
  b.tries[j] += 1;
  b.treats[j] += treat;
  b.t += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j);
  return { j, treat };
}

// A whole run: `tries` dips, one kitten (one seed), one rule.
export function run(rates, rule, tries, seed, eps = 0.1) {
  const kit = kitten(rates, seed);
  const missed = [];
  for (let n = 0; n < tries; n++) {
    dip(kit, rule, eps);
    missed.push(kit.missed);
  }
  return { beliefs: kit.beliefs, missed, treats: kit.treats };
}
