// world.js · Toy 6.2's world: twelve readings of Siggy's day, one every two hours, either exactly
// her real rhythm (possible only because we made the world up) or one day's wobbly checks.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: the same synthetic rhythm as Chapter 5 (zoomies.js: busy near dawn and dusk). The
// dots sit at 1 am, 3 am, ... 11 pm. A fit puts a bell-shaped bump on every dot (exact
// interpolation, Aggarwal §6.3.4) or a few bumps spread evenly, with an optional leash (a weight
// penalty, ridge again) and one width for every bump (bumps.js). "Off her real rhythm" is the
// typical gap between the curve and the true rhythm over the whole day, which only a made-up world
// can tell you. Field notes count only for what the learner sets after a tour preset.
//
// Philosophical: connect-the-dots is the oldest curve-fitting there is. The question this toy asks
// is what the dots deserve: exact readings deserve to be passed through; wobbly ones don't.

import { RHYTHM, NOISE, checks, DAY, WINDOW, HOUR_TICKS, clock, GROUNDING } from "../zoomies.js";
import { fitBumps, spaced } from "../../widgets/fit/bumps.js";
import { SHAKY, NONSENSE } from "../../widgets/fit/fit.js";

export { RHYTHM, NOISE, DAY, WINDOW, HOUR_TICKS, clock, GROUNDING, SHAKY, NONSENSE };
export const HOURS = Array.from({ length: 12 }, (_, i) => 1 + 2 * i);
/** The width slider's stops, in hours (one width for every bump). */
export const WIDTHS = [0.25, 0.35, 0.5, 0.7, 1, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 10];
/** The leash slider's stops: none, then gentle to firm. */
export const LEASHES = [0, 1e-5, 1e-4, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1];
/** "A few bumps": how many, spread evenly over the day. */
export const FEW = { min: 3, max: 11, start: 6 };
/** The Nudge button lifts the middle-of-the-day dot by this much (a hundredth of a point). */
export const NUDGE = 0.01, NUDGE_DOT = 6;
// The page's day of wobbly checks. We looked at the first 30 days and chose one where smoothing's
// win over the best exact fit is close to the median over 200 days (search.js; a test checks).
export const PAGE_DAY = 28;

/** Exact readings of her real rhythm at the twelve hours. */
export const exactDots = () => HOURS.map((x) => ({ x, y: RHYTHM(x) }));
/** One day's checks at the same hours: her rhythm plus that day's wobble (spread NOISE). */
export const dayDots = (day = PAGE_DAY) => checks(HOURS, 600 + day);

/** Where the bumps sit: on every dot, or `count` spread evenly over the day. */
export const centresFor = (mode, count, dots) => (mode === "every" ? dots.map((d) => d.x) : spaced(count, DAY));
/** The fit for a bench setting. */
export const fitFor = ({ dots, mode = "every", count = FEW.start, sigma, leash = 0 }) =>
  fitBumps(dots, { centres: centresFor(mode, count, dots), sigma, leash });

const GRID = Array.from({ length: 480 }, (_, i) => DAY[0] + ((i + 0.5) / 480) * (DAY[1] - DAY[0]));
/** The typical gap between a curve and her real rhythm, over the whole day. */
export const offBy = (predict) => Math.sqrt(GRID.reduce((a, x) => a + (predict(x) - RHYTHM(x)) ** 2, 0) / GRID.length);
/** The lowest the curve sags between the first and last dot (a picket fence sags toward 0). */
export function sag(predict) {
  let low = Infinity;
  for (let x = HOURS[0]; x <= HOURS[HOURS.length - 1] + 1e-9; x += 0.02) low = Math.min(low, predict(x));
  return low;
}
/** The typical miss on the dots themselves (0 when the curve passes through every one). */
export const through = (predict, dots) => Math.sqrt(dots.reduce((a, d) => a + (predict(d.x) - d.y) ** 2, 0) / dots.length);

/** A big number in words a newcomer can read: 533, 14,061, 1.0 million, 4.8 billion. */
export function words(n) {
  if (!Number.isFinite(n)) return "endless";
  const a = Math.abs(n);
  if (a < 10) return a.toFixed(2);
  if (a < 1e6) return Math.round(a).toLocaleString("en-US");
  for (const [v, w] of [[1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"]]) {
    if (a >= v) return `${(a / v).toFixed(a / v < 10 ? 1 : 0)} ${w}`;
  }
  return String(a);
}

export const RULES = {
  picket: 1,     // the curve sags below this between dots
  hug: 0.1,      // off her real rhythm by less than this (the typical gap), and not shaky
};

/**
 * The best a curve through every dot can do on a set of dots: the lowest "off her real rhythm" of
 * any width on the slider, with one bump on every dot and no leash. The smoothing note asks the
 * learner to beat this on the day in front of them (GPT's review of v0.1: a fixed bar could be met
 * without smoothing on some days and not at all on others).
 */
const benchCache = new Map();
export function throughBest(dots) {
  const key = dots.map((d) => `${d.x},${d.y}`).join(";");
  if (!benchCache.has(key)) {
    let best = { off: Infinity, sigma: null };
    for (const sigma of WIDTHS) {
      const m = fitFor({ dots, sigma });
      if (m.ok && offBy(m.predict) < best.off) best = { off: offBy(m.predict), sigma };
    }
    benchCache.set(key, best);
  }
  return benchCache.get(key);
}

export const NOTES = [
  { key: "picket", name: "Picket fence", short: "fence", says: `with exact readings, a bump on every dot and no leash, a width so narrow that the curve sags below ${RULES.picket} between dots` },
  { key: "hug", name: "Hug the rhythm", short: "hug", says: `with exact readings, a bump on every dot and no leash, a width where "off her real rhythm" (the typical gap) is under ${RULES.hug} and the fit isn't shaky` },
  { key: "shaky", name: "Shaky", short: "shaky", says: `with exact readings, a bump on every dot and no leash, a width so wide that the shakiness passes ${SHAKY.toLocaleString("en-US")}` },
  { key: "smooth", name: "Smooth the wobbles", short: "smooth", says: "on a wobbly day, a leash or a few bumps that bring the curve closer to her real rhythm than the best curve through every dot can get that day" },
];

/** Which field notes the bench earns right now (only after the learner has set something). */
export function notesFor({ touched, data, mode, leash, fit, bench = null }) {
  const none = { picket: false, hug: false, shaky: false, smooth: false };
  if (!touched || !fit) return none;
  const exactEvery = data === "exact" && mode === "every" && !leash;
  if (!fit.ok) return { ...none, shaky: exactEvery && fit.status === "nonsense" };
  const smoothing = Boolean(leash) || mode === "few";
  return {
    picket: exactEvery && sag(fit.predict) < RULES.picket,
    hug: exactEvery && fit.status === "ok" && offBy(fit.predict) < RULES.hug,
    shaky: exactEvery && fit.status === "shaky",
    smooth: data === "day" && smoothing && Boolean(bench) && offBy(fit.predict) < bench.off,
  };
}
