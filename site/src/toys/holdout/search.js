// search.js · every number Toy 5.2's page states, computed rather than typed.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: search() works out the default world (its quiz picks over 20 shuffles, its turns' pick,
// its envelope and real misses at every wiggle, its first 100 peeks), then many made-up worlds: how
// often a single quiz and the turns change their pick when the shuffle changes, and what one honest
// look versus 50 peeks does to the envelope's score. Cached: it runs once per build.
//
// Philosophical: the claim "peeking flatters" is a claim about averages, so here is the average,
// over two hundred worlds we made up and can therefore check against the truth.

import { NOTEBOOK, QUIZ, TURNS, DEGREES, WORLD, DAY, PAGE_WORLD, notebookOf, envelopeOf, peeks, peekSeed } from "./world.js";
import { byDegree, crossValidate, foldsOf, quizOf, argmin, expectedMiss } from "../../widgets/fit/measure.js";

let cache = null;
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

export const quizRows = (nb, seed) => {
  const q = quizOf(nb.length, QUIZ, seed);
  return byDegree(nb.filter((_, i) => !q.has(i)), nb.filter((_, i) => q.has(i)), DEGREES, DAY);
};
export const cvRows = (nb, seed = 1) => crossValidate(nb, foldsOf(nb.length, TURNS, seed), DEGREES, DAY);

export function search({ worlds = 200, stabilityWorlds = 60, shuffles = 10 } = {}) {
  if (cache) return cache;
  // ---- the page's world ----
  const nb = notebookOf(PAGE_WORLD), env = envelopeOf(PAGE_WORLD, 1);
  const quizPicks = Array.from({ length: 20 }, (_, s) => argmin(quizRows(nb, s + 1).map((r) => r.hidden)));
  const cv = cvRows(nb, 1);
  const cvPick = argmin(cv.map((r) => r.average));
  const whole = byDegree(nb, env, DEGREES, DAY).map((r) => ({ degree: r.degree, practice: r.practice, envelope: r.hidden, real: expectedMiss(r.model.predict, WORLD) }));
  const p = peeks(nb, env, 100, peekSeed(PAGE_WORLD, 1));
  const favAt = (k) => p.favs[k - 1];

  // ---- stability: how many different picks across shuffles, quiz vs turns ----
  let distinctQuiz = 0, distinctCv = 0;
  for (let w = 1; w <= stabilityWorlds; w++) {
    const b = notebookOf(w);
    const qp = new Set(), cp = new Set();
    for (let s = 1; s <= shuffles; s++) {
      qp.add(argmin(quizRows(b, s).map((r) => r.hidden)));
      cp.add(argmin(cvRows(b, s).map((r) => r.average)));
    }
    distinctQuiz += qp.size / stabilityWorlds; distinctCv += cp.size / stabilityWorlds;
  }

  // ---- one honest look vs 50 peeks, over many worlds ----
  const honest = [], peek1 = [], peek50 = [];
  for (let w = 1; w <= worlds; w++) {
    const b = notebookOf(w), e = envelopeOf(w, 1);
    const pick = argmin(cvRows(b, 1).map((r) => r.average));
    const m = byDegree(b, e, [pick], DAY)[0];
    honest.push({ envelope: m.hidden, real: expectedMiss(m.model.predict, WORLD) });
    const pk = peeks(b, e, 50, peekSeed(w, 1));
    peek1.push(pk.favs[0]); peek50.push(pk.favs[pk.favs.length - 1]);
  }
  const summary = (rows) => ({
    envelope: mean(rows.map((r) => r.envelope)),
    real: mean(rows.map((r) => r.real)),
    flattered: rows.filter((r) => r.envelope < r.real).length,
    n: rows.length,
  });

  cache = {
    notebook: NOTEBOOK, quizSize: QUIZ, turns: TURNS,
    quizPicks, quizDistinct: new Set(quizPicks).size,
    cv: cv.map((r) => r.average), cvPick,
    whole,
    peeks: p.favs.map((f) => ({ k: f.k, degree: f.degree, envelope: f.envelope, real: f.real })),
    fav20: favAt(20), fav50: favAt(50),
    stability: { worlds: stabilityWorlds, shuffles, quiz: distinctQuiz, cv: distinctCv },
    honest: summary(honest), peek1: summary(peek1), peek50: summary(peek50), worlds,
  };
  return cache;
}
