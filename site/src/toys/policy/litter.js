// litter.js · toy 11.3's litters: one nudge rule run on 200 kittens (seeds), boiled down to what
// the page prints, plus the life of a single kitten for the tour's stories.
// v0.1 · 24DEC2026 · Flame Johnson (policy builder)
//
// Practical: life(seed, opts) runs gradient.js's dip() for one kitten and reports where she ended,
// the dip on which she first had a habit (odds of 90% or more for one jar), whether a worse jar
// ever held that habit and whether she climbed out, and the nudge check (below). litter(opts) runs
// kittens 1..KITTENS and returns
//   good / wrong / deciding   how many end their dips with a moon habit, a worse-jar habit, neither
//   ever / climbed            how many had a worse-jar habit at some dip / of those, how many ended without it
//   firstMedian               the median dip of a kitten's first habit (among kittens who formed one)
//   missed / missed100        average missed treats after all dips / after the first 100
//   cells                     one number per kitten for the squares: favorite jar + 4 if it's a habit
//   check                     the nudge check, below
// The nudge check is the baseline's whole story in two numbers. On dips 2 to 100 of every kitten
// it records how far the moon jar's leaning moved, and how far it WOULD have moved on that very
// dip, same jar, same pay, if she had compared with the other thing (0 instead of her usual, or her
// usual instead of 0). Same dips, two ways of scoring: the averages come out close (exactly equal
// in expectation, a test checks), the swings don't. Dip 1 is left out because, with nothing
// before it, her first dip is its own usual.
// litterAsync() does the same in slices so a phone stays responsive, reporting progress.
//
// Philosophical: a kitten's story is a single roll of luck; a litter is the closest thing a toy has
// to a clinical trial. The page always says which kittens (1 to 200) so anyone can replay them.

import { dip, kitten, odds } from "../../widgets/rl/gradient.js";
import { BEST, DIPS, HABIT, KITTENS, NOISE, RATES } from "./world.js";

/** The jar she has a habit for (odds of HABIT or more), or −1 if none yet. */
export function habitOf(p) {
  const m = Math.max(...p);
  return m >= HABIT ? p.indexOf(m) : -1;
}
const favOf = (p) => p.indexOf(Math.max(...p));
const kitOdds = (kit) => odds(kit.lean);

function moments() {
  return { n: 0, sum: 0, sq: 0, add(v) { this.n += 1; this.sum += v; this.sq += v * v; } };
}
const summary = (m) => {
  const mean = m.n ? m.sum / m.n : 0;
  return { mean, sd: m.n ? Math.sqrt(Math.max(0, m.sq / m.n - mean * mean)) : 0, n: m.n };
};

/** One kitten's whole run. `watch(t, e, kit)` is called after every dip (the bench's replays). */
export function life(seed, opts, dips = DIPS, { mine = moments(), other = moments(), watch } = {}) {
  const kit = kitten(RATES, seed);
  let first = null, firstWrong = null, missed100 = null;
  for (let t = 1; t <= dips; t++) {
    const e = dip(kit, opts);
    if (t >= NOISE.from && t <= NOISE.to) {
      // the moon jar's leaning moves by step × surprise × (1{picked the moon jar} − its odds)
      const g = (e.j === BEST ? 1 : 0) - e.before[BEST];
      const otherAgainst = opts.compare === false ? e.usual : 0;
      mine.add(opts.step * e.surprise * g);
      other.add(opts.step * (e.pay - otherAgainst) * g);
    }
    if (t === 100) missed100 = kit.missed;
    const h = habitOf(kitOdds(kit));
    if (h >= 0 && !first) first = { t, j: h };
    if (h >= 0 && h !== BEST && !firstWrong) firstWrong = { t, j: h };
    if (watch) watch(t, e, kit);
  }
  const p = kitOdds(kit);
  const end = habitOf(p);
  return { kit, p, end, fav: favOf(p), first, firstWrong, missed100, check: { mine, other } };
}

function plan(opts, dips) {
  const T = { good: 0, wrong: 0, deciding: 0, ever: 0, climbed: 0, missed: 0, missed100: 0, firsts: [], cells: [], n: 0 };
  const mine = moments(), other = moments();
  const add = (seed) => {
    const r = life(seed, opts, dips, { mine, other });
    T.n += 1;
    if (r.end === BEST) T.good += 1; else if (r.end >= 0) T.wrong += 1; else T.deciding += 1;
    if (r.firstWrong) { T.ever += 1; if (r.end < 0 || r.end === BEST) T.climbed += 1; }
    if (r.first) T.firsts.push(r.first.t);
    T.missed += r.kit.missed;
    T.missed100 += r.missed100 ?? r.kit.missed;
    T.cells.push(r.fav + (r.end >= 0 ? 4 : 0));
  };
  const done = () => {
    const f = [...T.firsts].sort((a, b) => a - b);
    // the median of an even count is the mean of the middle two
    const firstMedian = !f.length ? null : f.length % 2 ? f[(f.length - 1) / 2] : (f[f.length / 2 - 1] + f[f.length / 2]) / 2;
    return {
      opts: { step: opts.step, compare: opts.compare !== false, bonus: opts.bonus || 0 }, dips, count: T.n,
      good: T.good, wrong: T.wrong, deciding: T.deciding, ever: T.ever, climbed: T.climbed,
      formed: f.length, firstMedian, missed: T.missed / T.n, missed100: T.missed100 / T.n, cells: T.cells,
      check: { mine: summary(mine), other: summary(other) },
    };
  };
  return { add, done };
}

/** KITTENS kittens (seeds 1..count), each with `dips` dips, under one setting. */
export function litter(opts, { count = KITTENS, dips = DIPS } = {}) {
  const p = plan(opts, dips);
  for (let k = 1; k <= count; k++) p.add(k);
  return p.done();
}

/** The same, in slices, yielding to the browser between them. */
export async function litterAsync(opts, { count = KITTENS, dips = DIPS, onProgress = () => {}, slice = 10 } = {}) {
  const p = plan(opts, dips);
  for (let k = 1; k <= count; k++) {
    p.add(k);
    if (k % slice === 0 && k < count) { onProgress(k / count); await new Promise((r) => setTimeout(r, 0)); }
  }
  onProgress(1);
  return p.done();
}

/**
 * The next nudge to the moon jar's leaning, worked out exactly from the hidden chances: every jar
 * she might pick (weighed by her odds) and every way it might turn out (weighed by its chance),
 * compared with `against`. Returns the average and the swing (standard deviation).
 */
export function nextNudge(p, rates, step, bonus, against) {
  let mean = 0, sq = 0;
  for (let j = 0; j < p.length; j++) {
    for (const treat of [0, 1]) {
      const w = p[j] * (treat ? rates[j] : 1 - rates[j]);
      const v = step * (treat + bonus - against) * ((j === BEST ? 1 : 0) - p[BEST]);
      mean += w * v; sq += w * v * v;
    }
  }
  return { mean, sd: Math.sqrt(Math.max(0, sq - mean * mean)) };
}
