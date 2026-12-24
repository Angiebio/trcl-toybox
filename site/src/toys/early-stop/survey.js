// survey.js · Toy 5.7 over many made-up worlds: where the quiz bottoms out, what each patience
// keeps, what training to the end costs, and whether the quiz's best score flatters.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: surveyWorld(k) trains world k to MAX_STEPS exactly as the bench does (world.js run)
// and returns plain numbers. Training 200 worlds takes a few minutes, too long for every build, so
// tools/survey-early-stop.mjs writes them once to survey.json; the page and guide read that file,
// and tests/early-stop.test.js retrains sample worlds and checks they match it to the digit.
// FIXED is a step chosen in advance (not by the quiz), for comparing a chosen score with an
// unchosen one.
//
// Philosophical: "usually" is a count. This file is where the counting happens.

import { run, realMiss, MAX_STEPS, PATIENCES } from "./world.js";
import { miss } from "./net.js";

export const FIXED = 1000;
const round = (v) => +v.toPrecision(12);

export function surveyWorld(k) {
  const r = run(k);
  const at = (t) => r.history.find((h) => h.t === t);
  return {
    world: k,
    best: { at: r.best.at, quiz: round(r.best.quiz), real: round(realMiss(r.best.net)), env: round(miss(r.best.net, r.w.envelope)) },
    end: { quiz: round(at(MAX_STEPS).quiz), practice: round(at(MAX_STEPS).practice), real: round(realMiss(r.end)) },
    q20k: round(at(20000).quiz),
    stops: r.stops.map((s, i) => (s ? {
      patience: PATIENCES[i], stop: s.stop, at: s.at, quiz: round(s.best), real: round(realMiss(s.kept)),
      beatenAfter: r.history.some((h) => h.t > s.stop && h.quiz < s.best),
    } : { patience: PATIENCES[i], stop: null })),
  };
}

/** The fixed-step comparison: the quiz and real miss of the network at step FIXED, chosen in advance. */
export function fixedStep(k) {
  const r = run(k, { until: FIXED, patiences: [] });
  return { world: k, quiz: round(r.history.at(-1).quiz), real: round(realMiss(r.end)) };
}
