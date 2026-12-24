// world.js · Toy 2.7's world: Toy 1.8's puzzle ("just enough is fun"), a 2-2-1 network, the starts.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the four corners of Toy 1.8's map, as clues of exactly 0 or 1: the sock (still and
// quiet: boring), the feather wand (wiggles), the crinkly paper bag (makes noise), the robot vacuum
// (both: too much). Fun when exactly one is on: exclusive-or. Siggy's score is "fun" above 0.5.
// The network learns from all four at once with a learning rate of 4 (init.js trainStep); the
// ouch is half the squared miss, added up over the four things (as in Toy 2.2).
//   TOUR        the starts the tour sets (each one's promise is checked in tests/init.test.js); the
//               challenge begins from the same twin start as step 1, untrained, and asks for a nudge
//   PATIENCE    "not solved within 2,000 steps" means exactly that: 2,000 steps were tried
// Philosophical: XOR is the smallest puzzle that needs two helpers doing different jobs. That
// makes it the smallest place to watch twins fail: two copies of one helper are one helper.

import { twins, random, glorot, twinGap } from "./init.js";
import { forward } from "../../widgets/net/forward.js";

export const THINGS = [
  { key: "sock", name: "the sock", clues: [0, 0], want: 0, says: "still and quiet: boring" },
  { key: "feather", name: "the feather wand", clues: [1, 0], want: 1, says: "wiggles, quietly: fun" },
  { key: "bag", name: "the paper bag", clues: [0, 1], want: 1, says: "crinkles, sits still: fun" },
  { key: "vacuum", name: "the robot vacuum", clues: [1, 1], want: 0, says: "wiggles and roars: too much" },
];
export const NAMES = [["wiggle", "noise"], ["helper A", "helper B"], ["Siggy"]];
export const RATE = 4;
export const PATIENCE = 2000;
export const BATCH = 500; // one press of "Train" takes this many steps

// The tour's starts. Seeds are the dice's; tests check each step's words against these.
export const TOUR = {
  twins: 0.5,
  random: { spread: 1, seed: 1 },  // gets all four right in 98 steps
  small: { spread: 0.1, seed: 8 }, // helpers within 0.03 of each other; not solved within 2,000
  big: { spread: 8, seed: 7 },     // 5 of the helpers' 8 answers start on a flat end; not solved
};
export const SPREAD = { min: 0.1, max: 8, step: 0.1 };
export const TWIN_VALUE = { min: 0.1, max: 2, step: 0.1 };
export const PULL = { min: -8, max: 8, step: 0.01 };
export const MOOD = { min: -8, max: 8, step: 0.01 };
export const GLOROT = [glorot(2, 2), glorot(2, 1)];

export { twins, random, twinGap };

// What every helper and Siggy say about each thing, and whether she's right.
export function judge(net) {
  return THINGS.map((t) => {
    const r = forward(net, t.clues);
    const score = r.out[0];
    return { ...t, run: r, helpers: r.answers[1], score, right: (score > 0.5) === (t.want === 1) };
  });
}
export const rightCount = (net) => judge(net).filter((r) => r.right).length;

// The S's slope at each helper's total, for each thing: under 0.01 is a flat end (Toy 1.4's word).
export const FLAT = 0.01;
export function flatAnswers(net) {
  let n = 0;
  for (const t of THINGS) for (const a of forward(net, t.clues).answers[1]) if (a * (1 - a) < FLAT) n++;
  return n;
}

// The numbers of a network as one flat list, in a fixed order, so two starts can be compared.
export const numbers = ([h, o]) => [...h.pull[0], ...h.pull[1], ...h.mood, ...o.pull[0], ...o.mood];
export const NUMBER_NAMES = ["wiggle → A", "noise → A", "wiggle → B", "noise → B", "A's mood", "B's mood", "A → Siggy", "B → Siggy", "Siggy's mood"];
/** Which numbers differ between two networks, and by how much (the challenge's "one number"). */
export function changes(a, b) {
  const x = numbers(a), y = numbers(b);
  return x.map((v, i) => ({ i, name: NUMBER_NAMES[i], by: y[i] - v })).filter((d) => Math.abs(d.by) > 1e-9);
}
export const clone = (net) => net.map((L) => ({ ...L, pull: L.pull.map((r) => [...r]), mood: [...L.mood] }));
