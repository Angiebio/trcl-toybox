// search.js · every number and every "can't" Toy 6.1's page states, computed rather than typed.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: search() checks the three maps: the best any straight line can do on the room map
// (lines.js, exhaustive), the convex-hull reasons no line and no single bump can split them, the
// best straight cut in bump space for the tour's presets and for bumps on the warm spots at every
// width, how many rounds the perceptron needs at each width, the textbook rule of thumb for the
// width, and Cover's counting formula for the numbers the science section quotes. Cached.
//
// Philosophical: "no circle can do it" is a sentence about every circle there is. We say it only
// because geometry lets us check every one at once: a circle is round all the way, so anything that
// holds two points holds the straight path between them.

import { MAPS, MAP_KEYS, WIDTHS, LINE_START, LINE_RATE, HEATER, HEATER2, WINDOW, toSpace, startBumps } from "./world.js";
import { bestLine } from "../../widgets/plane/lines.js";
import { hull, insideHull } from "../../widgets/plane/geometry.js";
import * as P from "../../widgets/plane/perceptron.js";

let cache = null;
const ROUNDS = 5000;

/** Rounds of the perceptron (one look at every spot per round) until no mistakes, or null past ROUNDS. */
export function rounds(points) {
  const line = { w: [...LINE_START.w], b: LINE_START.b, bias: true };
  for (let k = 0; k < ROUNDS; k++) if (P.pass(line, points, LINE_RATE) === 0) return k;
  return null;
}
/** Cover's C(N, d) = 2 Σ_{k<d} (N−1 choose k), and P(N, d) = C(N, d) / 2^N. */
export function coverC(N, d) {
  let s = 0, c = 1; // c = (N−1 choose k)
  for (let k = 0; k < d; k++) { s += c; c = (c * (N - 1 - k)) / (k + 1); }
  return 2 * s;
}
export const coverP = (N, d) => coverC(N, d) / 2 ** N;

/** Is c a point of the straight segment from a to b? */
const onSegment = (a, b, c) => {
  const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const dot = (c[0] - a[0]) * (b[0] - a[0]) + (c[1] - a[1]) * (b[1] - a[1]);
  const len = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
  return Math.abs(cross) < 1e-9 && dot >= 0 && dot <= len;
};

export function search() {
  if (cache) return cache;
  const out = {};
  for (const k of MAP_KEYS) {
    const m = MAPS[k], pts = m.points;
    const cozy = pts.filter((p) => p.c === 1), chilly = pts.filter((p) => p.c === 0);
    out[k] = {
      n: pts.length, cozy: cozy.length,
      bestLine: bestLine(pts).mistakes,
      // every cozy spot inside the chilly spots' outline: no line, and no circle with chilly inside, can split them
      cozyInsideChilly: cozy.filter((p) => insideHull(hull(chilly.map((q) => q.x)), p.x)).length,
      preset: WIDTHS.map((w) => bestLine(toSpace(pts, startBumps(k, m.bumps), w)).mistakes),
    };
  }
  // the cozy circle: bump A on the radiator separates it at every width; how fast the cut learns
  const onHeater = [HEATER, null];
  out.circle.solved = WIDTHS.map((w) => {
    const sp = toSpace(MAPS.circle.points, onHeater, w);
    return { width: w, best: bestLine(sp).mistakes, rounds: rounds(sp) };
  });
  // two cozy spots: a chilly spot on the segment between two cozy spots (so any circle around both
  // holds it), and bumps on the two warm spots: separable up to a width, not past it
  const two = MAPS.two.points;
  const cozy2 = two.filter((p) => p.c === 1), chilly2 = two.filter((p) => p.c === 0);
  out.two.between = chilly2.filter((q) => cozy2.some((a) => cozy2.some((b) => a !== b && onSegment(a.x, b.x, q.x)))).length;
  out.two.solved = WIDTHS.map((w) => ({ width: w, best: bestLine(toSpace(two, [HEATER2, WINDOW], w)).mistakes }));
  // the textbook rule of thumb for one width for m bumps: the biggest distance between bumps over √m
  const dmax = Math.hypot(HEATER2[0] - WINDOW[0], HEATER2[1] - WINDOW[1]);
  out.two.rule = { dmax, width: dmax / Math.sqrt(2) };
  // the fun map: bumps on the fun corners, or (as Broomhead and Lowe did) on the not-fun corners
  const fun = MAPS.fun.points;
  out.fun.funCorners = WIDTHS.map((w) => bestLine(toSpace(fun, [[0.84, 0.18], [0.17, 0.82]], w)).mistakes);
  out.fun.dullCorners = WIDTHS.map((w) => bestLine(toSpace(fun, [[0.16, 0.18], [0.83, 0.83]], w)).mistakes);
  // Cover's counting formula, for the science section
  out.cover = {
    xor: { separable: coverC(4, 3), of: 2 ** 4 },
    half: [2, 3, 5, 10].map((d) => coverP(2 * d, d)),
    lineCount22: coverP(22, 3),
  };
  cache = out;
  return out;
}
