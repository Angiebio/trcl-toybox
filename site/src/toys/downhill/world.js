// world.js · Toy 2.3's world: the hill, the learning rates on the slider, and Siggy's field notes.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the hill is the litter's line-fit hill with age counted from 8 weeks (litter.js,
// "centered"), a gentle oval. The slider moves through STEP_SIZES (an index, so every setting is
// one of these 20 and search.js can try them all). A walk from the paw print with a learning rate the
// learner chose earns field notes (notesFor): tiny steps, a zigzag, a fly-off, and the challenge
// itself, the cushion in 10 steps or fewer.
// Philosophical: four notes, one experiment: same start, one knob. That's how a scientist learns
// what a knob does, and it's how Siggy finds out there's no perfect learning rate, only good ones.

import { hill, CUSHION } from "../litter.js";
import { createWalker, gd } from "../../widgets/landscape/walker.js";
import { shape } from "../../widgets/landscape/surface.js";

export const HILL = hill("centered");
export const PAW = HILL.first; // the paw print: her first guess, a flat 450 g line

export const STEP_SIZES = [0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2];
export const sizeIndex = (size) => {
  const i = STEP_SIZES.indexOf(size);
  if (i < 0) throw new Error(`downhill: ${size} isn't a learning rate on the slider`);
  return i;
};

export const RULES = {
  steps: 10,     // the challenge: the cushion in this many steps or fewer
  timid: 30,     // tiny steps: still not there after this many, never turning back
  zigzag: 3,     // a zigzag: at least this many turns back...
  judge: 40,     // ...and still on the map once she's arrived or walked this far
  maxSteps: 300, // she gets tired
};

export const NOTES = [
  { key: "timid", name: "Tiny steps", short: "tiny", says: `still not on her cushion after ${RULES.timid} steps, and never once overshooting` },
  { key: "zigzag", name: "Zigzag", short: "zig", says: `turning back on herself at least ${RULES.zigzag} times without flying off` },
  { key: "flew", name: "Flew off", short: "off", says: "leaving the map entirely" },
  { key: "right", name: "Just right", short: "≤10", says: `on her cushion in ${RULES.steps} steps or fewer` },
];

/** A walk on this hill. */
// Below the settling limit a walk always comes back, so it may wander past the map's edge (her face
// waits at the edge); at or above the limit, leaving the map is flying off.
export const LIMIT = shape(HILL).flyOff;
export const walkFrom = (start, size) =>
  createWalker({ surface: HILL, start, optimizer: gd({ size }), ring: CUSHION, maxSteps: RULES.maxSteps, margin: size < LIMIT ? 1.5 : 0.02 });

/** Which field notes a walk has earned so far (judged on the walk alone; toy.js adds "from the paw
 *  print, with a learning rate you chose"). */
export function notesFor(walk) {
  const arrived = walk.arrivedAt !== null;
  return {
    timid: walk.t >= RULES.timid && (!arrived || walk.arrivedAt > RULES.timid) && walk.turns === 0 && walk.status !== "flew",
    zigzag: walk.turns >= RULES.zigzag && walk.status !== "flew" && (arrived || walk.t >= RULES.judge),
    flew: walk.status === "flew",
    right: arrived && walk.arrivedAt <= RULES.steps,
  };
}
