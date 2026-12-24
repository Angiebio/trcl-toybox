// world.js · Toy 2.6's world: one litter, four ways to measure age, four hills.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: two switches pick the ruler (litter.js VIEWS): count age from birth or from 8 weeks
// (centering), in weeks or in spreads (scaling). Each ruler makes its own hill; the best line and
// the cushion are the same on all four (tests/landscape.test.js). The slider covers step sizes from
// 0.001 (the from-birth hill's speed limit is under 0.014) to 1.2 (the round bowl's is 1). The
// challenge: the cushion in 3 steps or fewer from the paw print, which only the round bowl allows.
// Philosophical: nothing about the kittens changes here. Only the ruler does, and the ruler turns
// out to decide whether learning is a stroll or a slog.

import { hill, CUSHION } from "../litter.js";
import { createWalker, gd } from "../../widgets/landscape/walker.js";

export const HILLS = { birth: hill("birth"), centered: hill("centered"), scaled: hill("scaled"), both: hill("both") };
export const HILL_ORDER = ["birth", "scaled", "centered", "both"];
export const hillFor = ({ center, scale }) => HILLS[center && scale ? "both" : center ? "centered" : scale ? "scaled" : "birth"];
export const NAMES = {
  birth: { name: "From birth, in weeks", short: "birth" },
  scaled: { name: "From birth, in spreads", short: "spread" },
  centered: { name: "From 8 weeks, in weeks", short: "8 wk" },
  both: { name: "From 8 weeks, in spreads", short: "both" },
};

export const STEP_SIZES = [0.001, 0.002, 0.003, 0.005, 0.007, 0.01, 0.012, 0.013, 0.014, 0.02, 0.03, 0.05, 0.07, 0.1, 0.12, 0.14, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2];
export const RULES = { steps: 3, maxSteps: 600 };

/** A walk on one hill, from its paw print (a flat 450 g line, (450, 0) on every hill) or a tap. */
export const walkOn = (view, size, start = HILLS[view].first) =>
  createWalker({ surface: HILLS[view], start, optimizer: gd({ size }), ring: CUSHION, maxSteps: RULES.maxSteps, margin: 0.02 });

/** How much touchier the gain knob is than the base knob: the biggest measured age in the data.
 *  Nudge gain by 1 and the guess for that weigh-in moves this much; nudge base by 1, it moves 1. */
export const touchiness = (view) => Math.max(...HILLS[view].points.map((p) => Math.abs(p.age)));
