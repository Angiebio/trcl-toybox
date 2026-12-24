// world.js · toy 1.6's world: what was in the grass, the four ouch curves, and the five readings.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the page, the bench, the guide and the tests read this. Siggy's lean runs from -4 to
// 4 in tenths, so "how right" (lean times truth) lands exactly on 0, 1 and 2 when it should. The
// readings are judged on "how right" alone, so either truth works for every one of them.
// Philosophical: every reading is a sentence a meter could say out loud ("I've stopped caring",
// "you're too sure, even though you're right"). Finding all five is meeting each scorekeeper's
// personality, which is the real lesson: there is no one true way to measure a mistake.

import { losses, howRight, slopeOnLean } from "./ouch.js";

export const LEAN = { min: -4, max: 4, step: 0.1 };
export const OUCH = { min: 0, max: 5 };
export const DIAL = 4; // the meters' dials run from 0 to 4; past that the needle pins and says so

export const TRUTHS = [
  { key: "mouse", truth: 1, name: "the toy mouse", is: "a toy" },
  { key: "dog", truth: -1, name: "the big dog next door", is: "not a toy" },
];

// The curves, in the order the tour meets them. `at` places each label on the plot when the truth
// is a toy (it mirrors for the dog); tones and dashes keep them apart without color alone
// (no green: green is the slope's dash on every plot).
export const LOSSES = [
  { key: "squared", name: "Squared", aka: "squared error, on her raw lean", tone: "purple", dash: false, at: 2.7, dy: -8 },
  { key: "hinge", name: "Hinge", aka: "the support vector machine's loss", tone: "gold", dash: true, at: -2.3, dy: -8 },
  { key: "log", name: "Log loss", aka: "cross-entropy", tone: "orange", dash: false, at: -3.3, dy: 16 },
  { key: "share", name: "Squared, on her chance", meter: "On her chance", aka: "the Brier score; a bonus meter", tone: "lilac", dash: true, at: -3.95, dy: -8, anchor: "start" },
];
export const MAIN = ["squared", "hinge", "log"];

/** The curves as the plot wants them, for one truth: each loss as a function of her lean. */
export function curvesFor(truth) {
  return LOSSES.map((l) => ({
    key: l.key, label: l.name.toLowerCase(), tone: l.tone, dash: l.dash,
    f: (lean) => losses[l.key](howRight(lean, truth)),
    slope: (lean) => slopeOnLean(l.key, lean, truth),
    labelAt: l.at * truth, labelDy: l.dy,
    // a label that starts at the left edge for the mouse must end at the right edge for the dog
    labelAnchor: l.anchor ? (truth > 0 ? l.anchor : { start: "end", end: "start" }[l.anchor] || l.anchor) : undefined,
  }));
}

const all = (m, k, test) => k.every((key) => test(losses[key](m)));
export const READINGS = [
  { key: "fence", name: "On the fence", want: "her lean is exactly 0: squared and hinge both say 1, and log loss says 0.69",
    test: (m) => m === 0 },
  { key: "short", name: "Right, but not by enough", want: "she leans the right way, and hinge still says ouch",
    test: (m) => m > 0 && losses.hinge(m) > 0 },
  { key: "stopped", name: "Hinge stops caring", want: "hinge says 0, but log loss still says more than 0.1",
    test: (m) => losses.hinge(m) === 0 && losses.log(m) > 0.1 },
  { key: "tooright", name: "Too right?!", want: "she's right, and squared still says 1 or more",
    test: (m) => m > 0 && losses.squared(m) >= 1 },
  { key: "confident", name: "A confident mistake", want: "she leaned the wrong way, and squared, hinge and log loss all read 3 or more (the lilac bonus meter doesn't count)",
    test: (m) => m < 0 && all(m, MAIN, (v) => v >= 3) },
];

/** Which readings a lean and a truth show, right now. */
export const readingsOf = (lean, truth) => READINGS.filter((r) => r.test(howRight(lean, truth))).map((r) => r.key);
