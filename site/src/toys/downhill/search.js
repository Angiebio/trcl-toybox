// search.js · every learning rate on the slider, walked from the paw print. The page's claims come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: 20 walks, one per slider setting, each to the end (cushion, off the map, or tired).
// The page prints which learning rates get there in 10 steps or fewer, the hill's fly-off line and the
// fewest steps possible; the tests check each field note can be earned and that no tour preset
// hands over the challenge.
// Philosophical: "we tried every learning rate" is a sentence we can only write if we did.

import { HILL, PAW, STEP_SIZES, walkFrom, notesFor, RULES } from "./world.js";
import { shape } from "../../widgets/landscape/surface.js";

export function search() {
  const walks = STEP_SIZES.map((size) => {
    const w = walkFrom(PAW, size).run();
    return { size, status: w.status, arrivedAt: w.arrivedAt, turns: w.turns, steps: w.t, notes: notesFor(w) };
  });
  const right = walks.filter((w) => w.notes.right).map((w) => w.size);
  const arrived = walks.filter((w) => w.arrivedAt !== null);
  const fewest = Math.min(...arrived.map((w) => w.arrivedAt));
  const sh = shape(HILL);
  return {
    walks,
    right,                        // learning rates that solve the challenge
    fewest,                       // the fewest steps any slider setting needs
    flyOff: sh.flyOff,            // above this, every zigzag grows
    zigzag: sh.zigzag,            // above this, she overshoots the valley floor
    stretch: sh.kappa,            // how much more sharply the hill curves across than along
    slowest: walks.find((w) => w.size === STEP_SIZES[0]),
    challengeSteps: RULES.steps,
  };
}
