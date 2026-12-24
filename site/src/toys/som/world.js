// world.js · Toy 12.6's little world: Siggy's crayon box, the dials, a map you can step through,
// how a finished map is laid out, and what counts toward the challenge.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: the box holds 200 crayons. Every crayon has the same green (128 of 255); red and
// blue are drawn at random (seed 7), so the crayons differ in exactly two ways. A map number (the
// seed) fixes both the map's random start and the order the crayons are drawn in, so the same map
// number with different dials is a fair comparison: only the dials changed. newRun() steps
// through exactly the draws that som.js's train() makes (tests/som.test.js checks).
// A finished map's layout is which box corner (green, orange, sky blue, pink) each of its four
// corner squares is closest to. The challenge: twist a map (at least TWIST_MIN twisted crayons),
// untwist one (the same map number, 0 twisted), and two tidy maps laid out differently. A map
// counts only when the learner made it: after moving a dial or pressing New map themselves.
//
// Philosophical: two ways to differ, two directions on the map. That's why a tidy map exists at
// all here, and why there are exactly eight of them, give or take a little wobble.

import { seeded } from "../../widgets/fit/rng.js";
import { randomMap, train, schedule, step, twisted, bestTwo, N, SIDE, FINE } from "./som.js";

export const BOX_SIZE = 200;
export const BOX_SEED = 7;
export const GREEN = 128;
export const TWIST_MIN = 10;   // twisted crayons for "twist a map": 5% of the box
export const DEFAULTS = { start: 5, order: 1000 };
export const START = { min: 1, max: 7, step: 0.5 };
export const ORDER_CHOICES = [10, 20, 50, 100, 200, 500, 1000, 2000];

/** The crayon box: 200 colors, green fixed, red and blue at random (whole numbers 0 to 255). */
export const BOX = (() => {
  const rand = seeded(BOX_SEED);
  return Array.from({ length: BOX_SIZE }, () => {
    const r = Math.round(rand() * 255), b = Math.round(rand() * 255);
    return [r / 255, GREEN / 255, b / 255];
  });
})();

/** The four corners of the box, by name (red and blue at their ends, green fixed). */
export const BOX_CORNERS = [
  { name: "green", rb: [0, 0] }, { name: "orange", rb: [1, 0] },
  { name: "sky blue", rb: [0, 1] }, { name: "pink", rb: [1, 1] },
];

export const totalSteps = (dials) => dials.order + FINE;

/** A map you can step through, one crayon at a time (the same draws as som.js's train). */
export function newRun(seed, dials) {
  const rand = seeded(seed);
  const map = randomMap(rand, GREEN / 255);
  const total = totalSteps(dials);
  let t = 0;
  return {
    seed, dials: { ...dials }, map, total,
    get t() { return t; },
    get done() { return t >= total; },
    /** One crayon. Returns what happened, or null when the run is over. */
    next({ keep = false } = {}) {
      if (t >= total) return null;
      const { reach, pull } = schedule(t, dials);
      const k = Math.floor(rand() * BOX.length);
      const before = keep ? map.map((c) => [...c]) : null;
      const best = step(map, BOX[k], reach, pull);
      t++;
      return { t, k, best, reach, pull, before };
    },
  };
}

/** A map trained all the way, straight from som.js (what the page's claims use). */
export function trainMap(seed, dials) {
  const rand = seeded(seed);
  return train(randomMap(rand, GREEN / 255), BOX, dials, rand);
}

/** How many crayons call each square home (it's their best match). */
export function homes(map) {
  const n = new Array(N).fill(0);
  for (const x of BOX) n[bestTwo(map, x).best]++;
  return n;
}

export const CORNER_SQUARES = [
  { at: 0, where: "top left" }, { at: SIDE - 1, where: "top right" },
  { at: N - SIDE, where: "bottom left" }, { at: N - 1, where: "bottom right" },
];
/** Which way red and which way blue grow across the map, and so which box corner (green,
 *  orange, sky blue, pink) belongs in each of its four corners. Red grows along the direction
 *  (across or down) where it changes most overall, and the same for blue. A map is laid out
 *  (`ok`) when red and blue grow along different directions; then there are 2 × 2 × 2 = 8 ways. */
export function layoutOf(map) {
  const lean = (ch) => {
    let across = 0, down = 0;
    map.forEach((c, i) => { across += c[ch] * ((i % SIDE) - 4.5); down += c[ch] * (Math.floor(i / SIDE) - 4.5); });
    return Math.abs(across) >= Math.abs(down) ? { dir: "across", sign: Math.sign(across) || 1 } : { dir: "down", sign: Math.sign(down) || 1 };
  };
  const red = lean(0), blue = lean(2);
  const ok = red.dir !== blue.dir;
  // a corner square is "high" in a channel when that channel grows toward its side of the map
  const high = (g, at) => {
    const pos = g.dir === "across" ? at % SIDE : Math.floor(at / SIDE);
    return (pos === SIDE - 1) === (g.sign > 0);
  };
  const corners = CORNER_SQUARES.map(({ at, where }) => {
    const rb = [high(red, at) ? 1 : 0, high(blue, at) ? 1 : 0];
    return { where, name: BOX_CORNERS.find((c) => c.rb[0] === rb[0] && c.rb[1] === rb[1]).name };
  });
  return { ok, red, blue, corners };
}
export const layoutKey = (layout) => layout.corners.map((c) => c.name).join(",");
export const isLayout = (layout) => layout.ok;
export const layoutWords = (layout) => layout.corners.map((c) => `${c.name} ${c.where}`).join(", ");

/** Everything the bench and the claims need to know about a finished map. */
export function verdict(map) {
  const tw = twisted(map, BOX);
  const layout = layoutOf(map);
  return { twisted: tw, count: tw.length, tidy: tw.length === 0, layout, key: layoutKey(layout), layoutOk: layout.ok };
}

// ---------- the challenge ----------
export const FINDS = ["twisted", "untwisted", "two"];
export function newProgress() {
  return { twisted: false, untwisted: false, two: false, twistedSeeds: [], tidyKeys: [] };
}
export const solvedCount = (p) => FINDS.filter((k) => p[k]).length;

/** Judge a finished map. Only maps the learner made count. Returns the finds it earned. */
export function judge(p, { seed, count, key, layoutOk = true, own }) {
  if (!own) return [];
  const earned = [];
  if (count >= TWIST_MIN) {
    if (!p.twisted) { p.twisted = true; earned.push("twisted"); }
    if (!p.twistedSeeds.includes(seed)) p.twistedSeeds.push(seed);
  }
  if (count === 0) {
    if (p.twistedSeeds.includes(seed) && !p.untwisted) { p.untwisted = true; earned.push("untwisted"); }
    if (layoutOk && !p.tidyKeys.includes(key)) p.tidyKeys.push(key);
    if (p.tidyKeys.length >= 2 && !p.two) { p.two = true; earned.push("two"); }
  }
  return earned;
}
