// world.js · Toy 5.5's world: how far the toy mouse slides, eight practice slides, forty new ones.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: synthetic data. The harder Siggy bats the toy mouse (0 a tap, 1 a whack), the further
// it slides, leveling off as the rug drags: slide = 0.9 × (1 − e^(−3 × strength)) + 0.05. Every
// real slide is bumped up or down by up to 0.25 (the rug isn't even), so the practice slides are
// noisy and a network can memorize the bumps. NEW holds forty fresh slides, the test.
// A run: a fresh network from `seed`, practice slides from seed 100 + `seed`, ROUNDS rounds of
// practice at RATE, whiskers kept with probability `keep` (1 means no dropout). The same seed
// always gives the same run, masks and all, so the page's comparisons are fair: both networks
// start from the same numbers and see the same slides.
// Philosophical: a network that nails every practice slide has learned the rug's bumps, not the
// slide. The new slides are how anyone finds out, which is why they're on the paper from the start.

import { dice, fresh, guess, ouch, practice, averageThinned } from "./dropout.js";

export const truth = (x) => 0.9 * (1 - Math.exp(-3 * x)) + 0.05;
export const NOISE = 0.25;
export function slides(n, seed, noise = NOISE) {
  const roll = dice(seed);
  return Array.from({ length: n }, (_, k) => {
    const x = (k + 0.5) / n + (roll() - 0.5) * (0.6 / n);
    return [x, truth(x) + (roll() * 2 - 1) * noise];
  });
}
export const NEW = slides(40, 999);
export const WORLDS = { few: 8, many: 24 };
export const ROUNDS = 8000;
export const RATE = 0.2;
export const KEEP = { min: 0.3, max: 1, step: 0.05, start: 0.8 };
export const TOUR_SEED = 17;
export const CHALLENGE_SEED = 32;
export const practiceSlides = (seed, world = "few") => slides(WORLDS[world], 100 + seed);
// where to put the scaling: in practice (inverted dropout, what libraries do) or at test (the 2014
// paper). Leaving it out was tried and isn't offered: here the output's mood and pulls soak up much
// of the difference (worse in only 15 of 40 runs), so it wouldn't show what the scaling is for. The
// toy shows that with the thinned networks' average instead, which is exact.
export const MODES = [
  { key: "inverted", name: "During practice: × 1/keep" },
  { key: "test", name: "At test time: × keep" },
];

/** A whole practice run; returns the trained network and its test-time scale. */
export function trainRun(seed, { keep = 1, world = "few", mode = "inverted", rounds = ROUNDS } = {}) {
  const data = practiceSlides(seed, world), roll = dice(seed * 7919 + 13);
  let net = fresh(seed);
  for (let t = 0; t < rounds; t++) net = practice(net, data, { keep, rate: RATE, roll, scaleUp: mode === "inverted" }).net;
  return { net, testScale: mode === "test" ? keep : 1, data };
}
/** Test-time guess (every whisker on unless `on` says otherwise). */
export const testGuess = (run, x, on = null) => guess(run.net, x, on, run.testScale).y;
export const testOuch = (run, data = NEW, on = null) => ouch(run.net, data, on, run.testScale);
/** How much worse the new-slide ouch gets when whisker j alone is switched off at test time. */
export function damage(run, j) {
  const on = run.net.w.map((_, k) => k !== j);
  return testOuch(run, NEW, on) - testOuch(run);
}

export { dice, fresh, guess, ouch, practice, averageThinned };
