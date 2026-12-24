// search.js · every number Toy 5.7's page states, computed rather than typed.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: search() trains the page's world once (world.js run, about a second) for its story:
// where the quiz bottoms out, what each patience stops at and keeps, what the quiz, the envelope
// and the real miss say about the kept curve, and what training to the end costs. The 200-world
// averages come from survey.json (written by tools/survey-early-stop.mjs from survey.js, and
// spot-checked against fresh training by tests/early-stop.test.js). Cached: once per build.
//
// Philosophical: the page says "usually" in several places. Each one is a count, and the counts
// live here.

import { run, realMiss, PAGE_WORLD, PATIENCES, MAX_STEPS, RULES, RHYTHM } from "./world.js";
import { miss } from "./net.js";
import survey from "./survey.json";

let cache = null;
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const median = (v) => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)];

/** The 200-world averages, from survey.json. */
export function summarize(S = survey) {
  const W = S.worlds, F = S.fixed, n = W.length;
  const byP = PATIENCES.map((p, i) => {
    const s = W.map((w) => w.stops[i]);
    return {
      patience: p, real: mean(s.map((x) => x.real)), meanStop: mean(s.map((x) => x.stop)), medianStop: median(s.map((x) => x.stop)),
      foundBest: W.filter((w, k) => s[k].at === w.best.at).length, within100: s.filter((x) => x.stop <= 100).length,
    };
  });
  const i3 = PATIENCES.indexOf(3), i30 = PATIENCES.indexOf(30);
  const same = W.filter((w) => w.stops[i30].at === w.stops[i3].at).length;
  return {
    n, byP,
    bestBeatsEnd: W.filter((w) => w.best.real < w.end.real).length,
    bestReal: mean(W.map((w) => w.best.real)), endReal: mean(W.map((w) => w.end.real)), medianBestAt: median(W.map((w) => w.best.at)),
    p30vs3: { same, better: W.filter((w) => w.stops[i30].real < w.stops[i3].real - 1e-12).length, worse: W.filter((w) => w.stops[i30].real > w.stops[i3].real + 1e-12).length },
    flatter: {
      quiz: W.filter((w) => w.best.quiz < w.best.real).length, env: W.filter((w) => w.best.env < w.best.real).length,
      fixedQuiz: F.filter((f) => f.quiz < f.real).length, fixedStep: S.fixedStep,
      meanQuiz: mean(W.map((w) => w.best.quiz)), meanEnv: mean(W.map((w) => w.best.env)), meanReal: mean(W.map((w) => w.best.real)),
      meanFixedQuiz: mean(F.map((f) => f.quiz)), meanFixedReal: mean(F.map((f) => f.real)),
    },
    overtrained: W.filter((w) => w.q20k - w.best.quiz >= RULES.overBy).length,
  };
}

export function search() {
  if (cache) return cache;
  const r = run(PAGE_WORLD);
  const h = r.history;
  const at = (t) => h.find((x) => x.t === t);
  const stops = r.stops.map((s) => {
    const beat = h.find((x) => x.t > s.stop && x.quiz < s.best);
    return { patience: s.patience, stop: s.stop, at: s.at, quiz: s.best, real: realMiss(s.kept), env: miss(s.kept, r.w.envelope), beatenAt: beat ? beat.t : null };
  });
  // practice keeps falling: the biggest rise from one check to the next, anywhere in the run
  let practiceRise = 0;
  for (let i = 1; i < h.length; i++) practiceRise = Math.max(practiceRise, h[i].practice - h[i - 1].practice);
  // the miss her real rhythm itself makes on the practice dots: a curve that beats it is fitting the wobble
  const floor = Math.sqrt(r.w.practice.reduce((a, d) => a + (RHYTHM(d.x) - d.y) ** 2, 0) / r.w.practice.length);
  cache = {
    world: PAGE_WORLD, floor,
    start: { practice: h[0].practice, quiz: h[0].quiz },
    best: { at: r.best.at, quiz: r.best.quiz, real: realMiss(r.best.net), env: miss(r.best.net, r.w.envelope) },
    end: { practice: at(MAX_STEPS).practice, quiz: at(MAX_STEPS).quiz, real: realMiss(r.end) },
    q20k: at(20000).quiz,
    practiceRise,
    stops,
    survey: summarize(),
    // a thinned copy of the run, for the goal card's picture
    curve: h.filter((x, i) => i < 100 || i % 25 === 0),
  };
  return cache;
}
