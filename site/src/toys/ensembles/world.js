// world.js · Toy 5.6's little world: a "just right" zone, forty notes (a few of them wrong), new
// things to test on, and the kittens' settings.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//
// Practical: toys live in the middle of the map, things that are neither too still nor too wiggly,
// neither too tiny nor too huge (a circle: the real border). Siggy's forty practice notes are drawn
// at random from the map and labeled by that border, then about one in eight is flipped on purpose:
// her notes have mistakes, as real data does. The new things are labeled by the real border itself,
// so "mistakes on new things" measures how far a kitten's border is from the real one.
// Everything is seeded: a world seed makes the points, a litter seed makes the handfuls and the
// kittens' random starts. runWorld() is what the page's "many worlds" numbers come from
// (runs.json, written by scripts/ensemble-runs.mjs and spot-checked by tests/ensembles.test.js).
//
// Philosophical: the circle is the truth only we can see. Siggy and her litter only ever see the
// forty notes, wrong ones included. That's the whole game: guess the border from imperfect notes.

import { seeded, bendyKitten, straightKitten, litter, litterSays, mistakes, handfuls, kitten } from "../../widgets/plane/ensemble.js";
import RUNS from "./runs.json" with { type: "json" };

export const AXES = {
  x: { label: "how much it wiggles", low: "still", high: "wiggly" },
  y: { label: "how big it is", low: "tiny", high: "huge" },
};
export const NAMES = ["not a toy", "a toy"];

/** The real border: toys are the "just right" things in the middle. */
export const CENTER = [0.5, 0.5], RADIUS = 0.3;
export const truth = (x) => ((x[0] - CENTER[0]) ** 2 + (x[1] - CENTER[1]) ** 2 < RADIUS ** 2 ? 1 : 0);

/** How many practice notes, how many new things to test on, and how many notes are flipped. */
export const N_PRACTICE = 40, N_NEW = 200, FLIP = 0.12;
/** A bendy kitten: the little network of Toy 1.8 with ten tanh units, trained to the end. */
export const BENDY = { hidden: 10, steps: 2500, rate: 2 };
/** Litter sizes on the slider: odd, so a vote can never tie. */
export const SIZES = [1, 3, 5, 9, 15, 25];
export const MAX_LITTER = SIZES.at(-1);
/**
 * The world the tour plays in. Chosen from the sixty (runs.json) because it shows the typical story
 * cleanly: the bendy litter wins, a litter of one does worse than the lone kitten, the gains level
 * off by about nine kittens, and straight-line kittens gain nothing. Other worlds are a button away,
 * and the page says how they went.
 */
export const TOUR_WORLD = 17;

/** One world: forty practice notes (some flipped) and two hundred new things (labeled by the truth). */
export function makeWorld(seed) {
  const rnd = seeded(seed * 7919 + 13);
  const at = () => [0.04 + 0.92 * rnd(), 0.04 + 0.92 * rnd()];
  const practice = [];
  for (let k = 0; k < N_PRACTICE; k++) {
    const x = at();
    const real = truth(x);
    const flipped = rnd() < FLIP;
    practice.push({ x, c: flipped ? 1 - real : real, flipped });
  }
  const fresh = [];
  for (let k = 0; k < N_NEW; k++) { const x = at(); fresh.push({ x, c: truth(x) }); }
  return { seed, practice, fresh };
}

/** A kitten that always says "not a toy": its mistakes on the new things are just the toys among them. */
export const alwaysNot = (world) => world.fresh.filter((p) => p.c === 1).length;
/** How many practice notes are labeled wrong, and how many of those a judge learned (agrees with). */
export function wrongNotes(world, says) {
  const flipped = world.practice.filter((p) => p.flipped);
  return { flipped: flipped.length, learned: flipped.filter((p) => (says(p.x) ? 1 : 0) === p.c).length };
}
/** The lone kitten: one learner taught from all forty notes at once. */
export function loneKitten(world, kind) {
  return kind === "bendy" ? bendyKitten(world.practice, { ...BENDY, seed: world.seed * 31 + 7 }) : straightKitten(world.practice);
}
/** A litter of MAX_LITTER (smaller litters are its first few kittens). */
export const makeLitter = (world, kind, seed) => litter(world.practice, MAX_LITTER, kind, BENDY, seed);

/**
 * One world, scored at every litter size on the slider: mistakes on the new things (out of N_NEW)
 * for the lone kitten and for litters of each size (each litter is the first few kittens of one
 * litter of MAX_LITTER, as on the page).
 */
export function runSizes(seed, kind = "bendy", litterSeed = seed) {
  const world = makeWorld(seed);
  const lone = loneKitten(world, kind);
  const all = makeLitter(world, kind, litterSeed);
  // each kitten's verdict on each new thing, worked out once
  const said = all.map((k) => world.fresh.map((p) => k.says(p.x)));
  const bySize = SIZES.map((size) => world.fresh.filter((p, j) => {
    let yes = 0;
    for (let k = 0; k < size; k++) if (said[k][j]) yes++;
    return (2 * yes > size ? 1 : 0) !== p.c;
  }).length);
  return { seed, lone: mistakes(lone.says, world.fresh), litter: Object.fromEntries(SIZES.map((s, i) => [s, bySize[i]])) };
}

/**
 * One whole run: a world, its lone kitten and a litter of `size`, scored on the new things.
 * Returns mistakes out of N_NEW for each (and on the practice notes).
 */
export function runWorld(seed, { kind = "bendy", size = MAX_LITTER, litterSeed = seed } = {}) {
  const world = makeWorld(seed);
  const lone = loneKitten(world, kind);
  const kittens = makeLitter(world, kind, litterSeed).slice(0, size);
  const says = (x) => litterSays(kittens, x);
  return {
    seed,
    lone: { fresh: mistakes(lone.says, world.fresh), practice: mistakes(lone.says, world.practice) },
    litter: { fresh: mistakes(says, world.fresh), practice: mistakes(says, world.practice) },
  };
}

// ---------- teaching one kitten at a time (the bench) ----------
/** The litter's handfuls, all drawn up front (the same as makeLitter's). */
export const plan = (world, seed) => handfuls(world.practice.length, MAX_LITTER, seed);
/** Kitten k of the litter, taught from its own handful: identical to makeLitter(world, kind, seed)[k]. */
export const teach = (world, kind, seed, k, copies) => kitten(world.practice, copies, kind, BENDY, seed, k);

// ---------- many worlds (runs.json, written by scripts/ensemble-runs.mjs) ----------
/** What the page says about the 60 worlds: wins, ties and losses for the litter of 25, and averages by size. */
export function manyWorlds(kind = "bendy") {
  const r = RUNS.runs[kind], top = MAX_LITTER;
  const avg = (f) => r.reduce((s, x) => s + f(x), 0) / r.length;
  return {
    worlds: r.length, nNew: RUNS.nNew,
    wins: r.filter((x) => x.litter[top] < x.lone).length,
    ties: r.filter((x) => x.litter[top] === x.lone).length,
    losses: r.filter((x) => x.litter[top] > x.lone).length,
    lone: avg((x) => x.lone),
    bySize: Object.fromEntries(SIZES.map((s) => [s, avg((x) => x.litter[s])])),
    losing: r.filter((x) => x.litter[top] > x.lone).map((x) => x.seed),
    /** "always not a toy", averaged over the same worlds (its mistakes are the toys among the new things) */
    alwaysNot: r.reduce((s, x) => s + alwaysNot(makeWorld(x.seed)), 0) / r.length,
  };
}
export { RUNS };
