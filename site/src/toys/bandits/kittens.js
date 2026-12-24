// kittens.js · toy 11.1's "many kittens": the same rule, run on hundreds of kittens (seeds), and
// averaged, so a pattern can be told from luck.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: kittens(rule, tries, eps) runs bandit.js's run() for kittens 1..KITTENS and returns
//   curve        [[tries, average missed treats so far], ...] at `points` evenly spaced marks
//   mean         average missed treats at the end (the challenge's number)
//   bestShare    the share of kittens whose favorite jar (most tried) is the best jar at the end
//   lastStretch  average missed treats over the last tenth of the run, per 1,000 tries: what
//                each extra stretch of tries still costs, once she's had time to learn
// kittensAsync() does the same in slices, yielding to the browser between them, so a phone can
// run 200 kittens × 10,000 tries without freezing; it reports progress as it goes.
// Each run is boiled down to the few numbers the summary needs as soon as it finishes, so 200
// long runs never sit in memory at once. The page runs greedy and UCB1 at build time (they don't
// depend on the dial) and the bench runs the curious rule live; tests check both ways agree.
//
// Philosophical: one kitten is a story; two hundred kittens is evidence. The toy keeps both on
// screen, because learners need to feel the luck before they can see past it.

import { run } from "../../widgets/rl/bandit.js";
import { BEST, KITTENS, RATES } from "./world.js";

const fav = (b) => b.tries.indexOf(Math.max(...b.tries));

function plan(tries, points) {
  const marks = Array.from({ length: points + 1 }, (_, i) => Math.round((tries * i) / points));
  const tail = Math.round(tries * 0.9);
  const totals = { marks: marks.map(() => 0), stretch: 0, best: 0, n: 0 };
  const add = (r) => {
    marks.forEach((m, i) => { totals.marks[i] += m === 0 ? 0 : r.missed[m - 1]; });
    totals.stretch += r.missed[tries - 1] - r.missed[tail - 1];
    totals.best += fav(r.beliefs) === BEST ? 1 : 0;
    totals.n += 1;
  };
  const done = () => ({
    curve: marks.map((m, i) => [m, totals.marks[i] / totals.n]),
    mean: totals.marks[points] / totals.n,
    bestShare: totals.best / totals.n,
    lastStretch: (totals.stretch / totals.n) * (1000 / (tries - tail)),
  });
  return { add, done };
}

export function kittens(rule, tries, eps = 0, { count = KITTENS, points = 100 } = {}) {
  const p = plan(tries, points);
  for (let k = 1; k <= count; k++) p.add(run(RATES, rule, tries, k, eps));
  return p.done();
}

export async function kittensAsync(rule, tries, eps = 0, { count = KITTENS, points = 100, onProgress = () => {}, slice = 8 } = {}) {
  const p = plan(tries, points);
  for (let k = 1; k <= count; k++) {
    p.add(run(RATES, rule, tries, k, eps));
    if (k % slice === 0 && k < count) { onProgress(k / count); await new Promise((r) => setTimeout(r, 0)); }
  }
  onProgress(1);
  return p.done();
}
