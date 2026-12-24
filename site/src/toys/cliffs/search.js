// search.js · every learning rate and every leash, walked from the paw print. The page's claims
// come from here.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/cliffs-v1/): luck() walks each no-leash learning rate from 164 starts around the
//   paw print, so the page can say which ones get home safely and which only by luck.
// v0.1: every setting from the paw print.
//
// Practical: 8 learning rates × 9 leashes = 72 walks, each to its end (cushion, off the map, or
// tired). The page prints which settings get her home in 8 steps or fewer, what the best walk with
// no leash does, and how steep the cliff's face is compared with the plateau; the tests check every
// field note can be earned and that no tour preset hands over the challenge.
// Philosophical: "no learning rate gets her home in 8 without a leash" is a sentence we can only
// write because we walked all eight.

import { HILL, PAW, RATES, LEASHES, walkFrom, notesFor, partsOf, RULES } from "./world.js";

// starts around the paw print: up to 1 either way along the cliff, and up to 0.3 further up
export const NEARBY = (() => {
  const t = (15 * Math.PI) / 180, a = [Math.cos(t), Math.sin(t)], out = [];
  for (let k = -20; k <= 20; k++) for (const up of [0, 0.1, 0.2, 0.3]) out.push([PAW[0] + a[0] * k * 0.05, PAW[1] + a[1] * k * 0.05 + up]);
  return out;
})();
/** How often a learning rate with no leash is flung, from the starts around the paw print. */
export function luck(rate) {
  const flung = NEARBY.filter((s) => walkFrom(s, rate, 0).run().status === "flew").length;
  return { rate, flung, of: NEARBY.length };
}
import { steepness } from "../../widgets/landscape/leash.js";

export function walkInfo(rate, max) {
  const w = walkFrom(PAW, rate, max).run();
  const parts = partsOf(w);
  const steep = w.strides.map((s) => steepness(s.g));
  return {
    rate, max, status: w.status, steps: w.t, arrivedAt: w.arrivedAt, notes: notesFor(w, max, rate),
    cuts: w.strides.filter((s) => s.note !== null && s.note !== undefined).length,
    touchedCliff: parts.includes("cliff"),
    steepest: Math.max(...steep), // the steepest ground any step started on
    longest: Math.max(...w.strides.map((s) => Math.hypot(...s.move))),
  };
}

let cached = null;
export function search() {
  if (cached) return cached;
  const walks = [];
  for (const rate of RATES) for (const max of LEASHES) walks.push(walkInfo(rate, max));
  const noLeash = walks.filter((w) => !w.max);
  const homeNoLeash = noLeash.filter((w) => w.arrivedAt !== null);
  const bestNoLeash = homeNoLeash.reduce((a, b) => (b.arrivedAt < a.arrivedAt ? b : a));
  const right = walks.filter((w) => w.notes.right);
  const fewest = right.reduce((a, b) => (b.arrivedAt < a.arrivedAt ? b : a));
  const plateau = steepness(HILL.grad(PAW));
  // the long-leash demo (0.8, leash 10): the step it cut, before and after
  const lw = walkFrom(PAW, 0.8, 10).run();
  const cutStride = lw.strides.find((s) => s.note !== null && s.note !== undefined);
  const long = { status: lw.status, wanted: 0.8 * cutStride.note, allowed: +(0.8 * 10).toFixed(2) };
  // the steepest ground anywhere on the map, scanned on a fine grid (the face's own peak is 45; the
  // gentle bowl underneath adds a little)
  let face = 0;
  const { x: [x0, x1], y: [y0, y1] } = HILL.window;
  for (let i = 0; i <= 500; i++) for (let j = 0; j <= 500; j++)
    face = Math.max(face, steepness(HILL.grad([x0 + ((x1 - x0) * i) / 500, y0 + ((y1 - y0) * j) / 500])));
  cached = {
    walks, noLeash, right, fewest, bestNoLeash,
    luck: RATES.map(luck),
    long,
    flewNoLeash: noLeash.filter((w) => w.status === "flew").map((w) => w.rate),
    homeNoLeash: homeNoLeash.map((w) => w.rate),
    plateau,                         // steepness at the paw print
    face,                            // the steepest ground on the map (on the cliff's face)
    ratio: face / plateau,
    challengeSteps: RULES.steps,
    at: (rate, max) => walks.find((w) => w.rate === rate && w.max === max),
  };
  return cached;
}
