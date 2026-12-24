// world.js · Toy 5.4's world: Toy 5.1's day 1, the wild wiggle-11 curve, the leashes, and Siggy's
// four field notes.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/shrink-gemini/): biggestWeight() keeps the biggest weight's sign and names its term
//   (Fig. 2's caption printed −26.3 as 26.3).
// v0.1: first world.
//
// Practical: the same 12 practice checks and 12 hidden ones as Toy 5.1 (day 1), so the curve that
// started wild there starts wild here. The wiggle stays at 11; what changes is the leash on its 11
// weights: none, L2 (½·λ·Σw², a gentle pull on every weight) or L1 (λ·Σ|w|, which drops terms).
// The strength slider walks LEASH (widgets/fit/measure.js): none, then 10⁻⁹ to 10, each notch about
// ×3.16. The hidden dots are a quiz here (we choose the leash with them; Toy 5.2's envelope stays
// sealed). Fig. 4 puts the same kind of leash on a curve with just two terms, u and u², so every
// possible answer fits on a flat map; there the leash is a length (Tibshirani's "Σ|w| ≤ t"), with
// its own slider, so the shape stays big enough to see at every setting.
//
// Philosophical: Toy 5.1 tamed the curve by taking wiggle away. This toy keeps every term and asks
// the weights to justify themselves. Same goal, a softer tool, and one that big networks use.

import { DAY, WINDOW, RHYTHM, NOISE, clock, HOUR_TICKS } from "../zoomies.js";
import { dayOf, PRACTICE_HOURS, HIDDEN_HOURS, FIRST_DAY } from "../too-good/world.js";
import { LEASH } from "../../widgets/fit/measure.js";

export const DEGREE = 11;
export const LEN_STEPS = 20; // Fig. 4's leash length: 0 (nothing allowed) to 20 (the whole no-leash answer fits)
export { DAY, WINDOW, LEASH, clock, HOUR_TICKS, PRACTICE_HOURS, HIDDEN_HOURS, FIRST_DAY };
export const WORLD = { rule: RHYTHM, noise: NOISE, domain: DAY };
export const KINDS = [["none", "No leash"], ["l2", "L2: gentle"], ["l1", "L1: drops terms"]];
export const day1 = () => dayOf(FIRST_DAY);

/** λ for people: 0.0032, 0.32, 10, or 3.2 × 10⁻⁶ when it's tiny. */
export function lamText(lam) {
  if (!lam) return "none";
  if (lam >= 0.001) return String(+lam.toPrecision(2));
  const e = Math.floor(Math.log10(lam) + 1e-9), m = +(lam / 10 ** e).toPrecision(2);
  const sup = String(e).replace("-", "\u207b").replace(/\d/g, (d) => "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079"[d]);
  return `${m === 1 ? "" : `${m} \u00d7 `}10${sup}`;
}

export const RULES = {
  sweet: 1.1,   // L2 quiz miss within 10% of the best L2 gets on the slider
  few: 3,       // L1 with this many terms in use or fewer (but at least one)
};

export const NOTES = [
  { key: "tamed", name: "Tamed by L2", short: "L2", says: "an L2 leash whose quiz miss is within 10% of the best any L2 strength on the slider gets" },
  { key: "few", name: "A few terms", short: "few", says: `an L1 leash that keeps ${RULES.few} terms or fewer, but not none` },
  { key: "corner", name: "On a corner", short: "corner", says: "an L1 leash length that puts the dot in the two-weight picture (Fig. 4) on a corner of the diamond: one weight exactly zero" },
  { key: "flat", name: "Too tight", short: "flat", says: "an L1 leash so strong it drops every term: the curve is just a flat line at the average" },
];

/** The weight biggest in size, with its sign kept and its term's index (0 is u, 1 is u², …). */
export function biggestWeight(weights) {
  let k = 0;
  for (let j = 1; j < weights.length; j++) if (Math.abs(weights[j]) > Math.abs(weights[k])) k = j;
  return { k, value: weights[k] };
}

/**
 * Which field notes the bench earns right now. toy.js adds them up, and asks only when the learner
 * has set the leash since the last tour preset (touched), so no preset earns a note.
 * b: { kind, lam, quiz, bestL2, used, two: [w1, w2] }
 */
export function notesFor({ touched, kind, lam, quiz, bestL2, used, two }) {
  const none = { tamed: false, few: false, corner: false, flat: false };
  if (!touched || !lam || kind === "none") return none;
  return {
    tamed: kind === "l2" && Number.isFinite(quiz) && quiz <= bestL2 * RULES.sweet,
    few: kind === "l1" && used >= 1 && used <= RULES.few,
    corner: kind === "l1" && Boolean(two) && (two[0] === 0) !== (two[1] === 0),
    flat: kind === "l1" && used === 0,
  };
}
