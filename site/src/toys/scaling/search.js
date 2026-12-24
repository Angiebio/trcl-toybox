// search.js · every learning rate on every hill, from the paw print. The page's claims come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: 4 hills × 24 learning rates, each walked to the end. The page prints each hill's stretch,
// its settling limit and the fewest steps any slider setting needs, and checks that only the round bowl
// can make the challenge. Cheap enough (about a second) to run at build time and in the tests.
// Philosophical: "it can't be done on that hill, we checked every learning rate" is a sentence we can
// only write if we did.

import { HILLS, HILL_ORDER, STEP_SIZES, RULES, walkOn } from "./world.js";
import { shape } from "../../widgets/landscape/surface.js";

let cache = null;
export function search() {
  if (cache) return cache;
  const hills = {};
  for (const view of HILL_ORDER) {
    const walks = STEP_SIZES.map((size) => {
      const w = walkOn(view, size).run();
      return { size, status: w.status, arrivedAt: w.arrivedAt, turns: w.turns, steps: w.t };
    });
    const arrived = walks.filter((w) => w.arrivedAt !== null);
    const fewest = arrived.reduce((a, w) => (w.arrivedAt < a.arrivedAt ? w : a), { arrivedAt: Infinity });
    const sh = shape(HILLS[view]);
    hills[view] = {
      walks,
      fewest: fewest.arrivedAt, fewestAt: fewest.size,
      solves: walks.filter((w) => w.arrivedAt !== null && w.arrivedAt <= RULES.steps).map((w) => w.size),
      stretch: sh.kappa, flyOff: sh.flyOff,
      // at the best fixed learning rate, what each step leaves of the slowest error: why stretch matters
      leftPerStep: sh.leftPerStep,
    };
  }
  cache = { hills };
  return cache;
}
