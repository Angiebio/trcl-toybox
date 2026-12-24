// world.js · Toy 4.7's world: three hills (the kittens' bowl from Chapter 2, a double dip, a soft
// valley), two walkers on each (Newton, who reads the curve, and plain gradient descent, who feels
// only the slope), the curvature dial, and Siggy's field notes.
// v0.2 · 24DEC2026 · Flame Johnson (facts: research/toy-4.3-4.6-4.7-facts.md)
//   v0.2 (reviews/newton-gemini/): the hills and the field notes run in the tour's order (bowl, soft
//   valley, double dip; leap, overshoot, wrong way, too big); sketchKind() names the shape Newton
//   sketches (a bowl, a pass or a dome), so Fig. 2 stops calling every sketch a bowl; cost() also
//   gives the symmetric half of the table.
// v0.1: first world.
//
// Practical: walkPair(hillKey, start, { saddleFree }) makes both walks; they step together on the
// map. Newton has no learning rate; plain gradient descent gets one fixed rate per hill (GD_RATE),
// a good one for that hill. A walk that stops moving off the cushion has "stopped" (on a pass, here):
// stopped() checks the last stride. SIZES is the dial for "How big is the curve?".
// Philosophical: Newton's method trusts the ground's shape as well as its tilt. That trust is a
// superpower on a bowl and a liability anywhere the shape changes or bends the wrong way, and the
// three hills are chosen to show exactly those three cases, nothing more.

import { hill as litterHill, CUSHION } from "../litter.js";
import { doubleDip, softValley } from "../../widgets/landscape/hills.js";
import { createWalker } from "../../widgets/landscape/walker.js";
import { plain } from "../../widgets/landscape/optimizers.js";
import { newton } from "../../widgets/landscape/newton.js";

// the kittens' hill from Toys 2.3 and 2.4, with its paw print and cushion
const kittens = litterHill("centered");
export const BOWL = { ...kittens, key: "bowl", name: "The kittens' bowl", ring: CUSHION, gap: CUSHION - kittens.floor, start: kittens.first, goal: kittens.best,
  about: "The real hill of Toy 2.3: how badly a straight line fits Siggy's litter's (synthetic) weigh-ins, a true bowl." };
export const HILLS = [BOWL, softValley(), doubleDip()]; // the tour's order
export const hillOf = (key) => {
  const h = HILLS.find((x) => x.key === key);
  if (!h) throw new Error(`newton: no hill called "${key}"`);
  return h;
};

// plain gradient descent's learning rate on each hill: a good one for that hill
export const GD_RATE = { bowl: 0.12, dip: 0.1, soft: 1 };
export const RULES = { maxSteps: 80, stuck: 1e-9 };

export function walkPair(key, start, { saddleFree = false } = {}) {
  const h = hillOf(key);
  const common = { surface: h, start, ring: h.ring, maxSteps: RULES.maxSteps, margin: 0 };
  return {
    newton: createWalker({ ...common, optimizer: newton({ saddleFree }) }),
    gd: createWalker({ ...common, optimizer: plain({ rate: GD_RATE[key] }) }),
  };
}

/** Has this walk stopped moving somewhere that isn't the cushion (a pass, a peak, any flat spot)? */
export const stopped = (walk) => walk.status !== "arrived" && walk.status !== "flew" && walk.strides.length > 0 && Math.hypot(...walk.strides.at(-1).move) < RULES.stuck;
/** Done walking: home, flown, tired, or stopped. */
export const finished = (walk) => walk.done || stopped(walk);

/** Run a walk to the end. */
export function runOut(walk) {
  while (!finished(walk)) walk.step();
  return walk;
}

// The dial: how many settings a model has. The last stop is GPT-3's 175 billion (Brown et al. 2020).
export const SIZES = [2, 100, 1e4, 1e6, 1e8, 1e9, 1.75e11];
export const BYTES = 4;   // one number stored as a 32-bit float
export const DRIVE = 1e12; // a one-terabyte drive
/**
 * What the curve costs for d settings: numbers to store, bytes, and arithmetic to use it once.
 * The table is symmetric (nudging 1 then 2 = nudging 2 then 1), so `halfBytes` is the least you could
 * store: d(d + 1) ÷ 2 numbers.
 */
export function cost(d) {
  return { slope: d, curve: d * d, bytes: BYTES * d * d, halfBytes: (BYTES * d * (d + 1)) / 2, slopeBytes: BYTES * d, work: d ** 3, drives: (BYTES * d * d) / DRIVE };
}

/**
 * The shape Newton sketches from a curve table [[a, b], [b, c]]: a "bowl" (curves up every way), a
 * "dome" (down every way), a "pass" (up one way, down another: a saddle), or "flat" (no bend at all
 * in some direction, so no single flat point to jump to). Only a bowl's flat point is a bottom.
 */
export function sketchKind([[a, b], [, c]]) {
  const det = a * c - b * b;
  if (Math.abs(det) < 1e-12) return "flat";
  if (det < 0) return "pass";
  return a > 0 ? "bowl" : "dome";
}

export const NOTES = [ // the tour's order
  { key: "leap", name: "One leap", short: "leap", says: "A walk on the kittens' bowl, from a start you tapped, where Newton reaches the cushion in one step." },
  { key: "over", name: "Overshoot", short: "over", says: "A walk on the soft valley, from a start you tapped, where Newton leaps clean off the map." },
  { key: "wrong", name: "Wrong way", short: "pass", says: "A walk on the double dip, from a start you tapped, where Newton stops on the pass between the dips while plain steps reach a dip." },
  { key: "big", name: "Too big", short: "big", says: "Turn the dial yourself to a size whose curve wouldn't fit on a one-terabyte drive." },
];

/** Which notes a finished pair of walks earns (toy.js adds "from a start you tapped"). */
export function notesFor(key, pair) {
  const n = pair.newton, g = pair.gd, h = hillOf(key);
  const nearPass = key === "dip" && Math.hypot(n.at[0] - h.saddle[0], n.at[1] - h.saddle[1]) < 0.05;
  return {
    leap: key === "bowl" && n.arrivedAt === 1,
    wrong: key === "dip" && stopped(n) && nearPass && g.status === "arrived",
    over: key === "soft" && n.status === "flew",
  };
}
