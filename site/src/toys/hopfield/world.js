// world.js · Toy 7.1's little world: Siggy's six pictures, how she settles, and the challenge.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: everything the bench, the page and the tests share. PICTURES are 10 × 10 pixel art
// drawn for this toy (ink "#", paper "."), written as ±1 lists for the network. `recaller()` steps
// through exactly the visits hopfield.js's settle() makes (same seeded order, sweep after sweep),
// one pixel at a time, so the bench can animate what the tests check in one go. The challenge rules
// are plain functions here, so a test can prove no tour preset earns a tick.
//
// Philosophical: a memory you can watch is a memory you can doubt. Every flip on screen is one
// call to update(), in an order anyone can replay from its seed.

import { store, vote, update, energy } from "./hopfield.js";
import { fromArt, toSpins, differ } from "../../widgets/pixels/codes.js";
import { seeded, shuffle } from "../../widgets/fit/rng.js";

export const N = 100;
export const SIDE = 10;

// Drawn on 24 Dec 2026 for this toy. Any three of these fit in Siggy's memory; the fish and the
// heart share a lot of ink (tests/hopfield.test.js checks both facts).
export const PICTURES = [
  { key: "siggy", name: "Siggy's face", alt: "a black cat's face with pointed ears, two square eyes and a nose",
    art: ["#........#", "##......##", "###....###", "##########", "##..##..##", "##..##..##", "##########", "####..####", ".###..###.", "..######.."] },
  { key: "mouse", name: "the toy mouse", alt: "a toy mouse seen from the side, with a round ear, an eye and a curly tail",
    art: ["..##......", ".####.....", ".####.....", "..#####...", ".########.", "##.#######", ".########.", "..#######.", "........#.", ".......##."] },
  { key: "feather", name: "the feather", alt: "a feather lying on a slant, from bottom left to top right",
    art: ["........##", "......####", ".....####.", "....#####.", "...#####..", "..#####...", "..####....", ".###......", ".#........", "#........."] },
  { key: "fish", name: "the fish", alt: "a fish facing right, with a forked tail and an eye",
    art: ["..........", "....####..", "#..######.", "##.###.###", "##########", "##.#######", "#..######.", "....####..", "..........", ".........."] },
  { key: "heart", name: "the heart", alt: "a heart",
    art: ["..........", ".##....##.", "####..####", "##########", "##########", ".########.", "..######..", "...####...", "....##....", ".........."] },
  { key: "paw", name: "the paw print", alt: "a cat's paw print: four toe beans over a big pad",
    art: ["...##.##..", "..###.###.", "#.##...##.", "##.......#", "##.####.##", "..######..", ".########.", ".########.", "..######..", ".........."] },
].map((p) => ({ ...p, spins: toSpins(fromArt(p.art)) }));

export const byKey = (key) => {
  const p = PICTURES.find((x) => x.key === key);
  if (!p) throw new Error(`world.js: no picture called "${key}"`);
  return p;
};
export const DEFAULT_STORED = ["siggy", "mouse", "feather"];

/** The weights for a set of stored pictures (by key). */
export const weightsFor = (keys) => store(keys.map((k) => byKey(k).spins), N);

/** Each sweep's visiting order: a fresh shuffle of the 100 pixels, from one seed. */
export function orderFor(seed) {
  const rand = seeded(seed);
  const sweeps = [];
  return (sweep) => {
    while (sweeps.length <= sweep) sweeps.push(shuffle(N, rand));
    return sweeps[sweep];
  };
}

/**
 * Step through a recall one visit at a time: the same visits as settle(w, s, orderFor(seed)).
 * next() returns { i, vote, changed, energy } for one visit, or null once a whole sweep has
 * changed nothing (settled) or maxSweeps have run.
 */
export function recaller(w, s, seed, maxSweeps = 50) {
  const order = orderFor(seed);
  let sweep = 0, k = 0, changedThisSweep = 0, done = false;
  return {
    get done() { return done; },
    get sweep() { return sweep; },
    next() {
      if (done) return null;
      const i = order(sweep)[k];
      const v = vote(w, s, i);
      const changed = update(w, s, i);
      if (changed) changedThisSweep++;
      k++;
      if (k === N) {
        if (changedThisSweep === 0 || sweep + 1 >= maxSweeps) done = true;
        sweep++; k = 0; changedThisSweep = 0;
      }
      return { i, vote: v, changed, energy: energy(w, s) };
    },
  };
}

/** Everyone at once (synchronous): every pixel follows the votes of the old picture together. */
export function allAtOnce(w, s) {
  const votes = s.map((_, i) => vote(w, s, i));
  return s.map((x, i) => (votes[i] > 0 ? 1 : votes[i] < 0 ? -1 : x));
}

/** Does a stored picture hold still? True when every pixel's vote agrees with it (or is 0). */
export const holdsStill = (w, s) => s.every((x, i) => { const v = vote(w, s, i); return v === 0 || Math.sign(v) === x; });

/**
 * Name a resting place: a stored picture, a stored picture's negative, or a ghost.
 * Returns { kind: "memory" | "negative" | "ghost", key, off } where off is how many pixels differ
 * from the closest stored picture or negative.
 */
export function nameState(s, storedKeys) {
  let best = { kind: "ghost", key: null, off: Infinity };
  for (const k of storedKeys) {
    const d = differ(s, byKey(k).spins);
    if (d < best.off) best = { kind: d === 0 ? "memory" : "ghost", key: k, off: d };
    if (N - d < best.off) best = { kind: N - d === 0 ? "negative" : "ghost", key: k, off: N - d, negativeSide: true };
  }
  return best;
}

export { energy, vote };

// ---------- the challenge ----------
export const REBUILD_MIN = 30; // a cue at least this many pixels off, rebuilt exactly
export const newProgress = () => ({ rebuilt: false, ghost: false, overfilled: false });
export const solvedCount = (p) => [p.rebuilt, p.ghost, p.overfilled].filter(Boolean).length;

/**
 * After a recall finishes. `cue` is the picture the learner gave her; `from` is the stored picture
 * the cue began as (via "use as a cue"), or null; `own` says the learner changed the cue
 * themselves since the last tour preset. Returns the item it earns, if any.
 */
export function judgeRecall(progress, { cue, end, from, own, storedKeys }) {
  if (!own) return null;
  const named = nameState(end, storedKeys);
  if (named.kind === "ghost" && !progress.ghost) { progress.ghost = true; return "ghost"; }
  if (named.kind === "memory" && from && named.key === from && differ(cue, byKey(from).spins) >= REBUILD_MIN && !progress.rebuilt) {
    progress.rebuilt = true; return "rebuilt";
  }
  return null;
}

/** After the learner changes what's stored: is some stored picture now unable to hold still? */
export function judgeStore(progress, { storedKeys, own }) {
  if (!own || progress.overfilled || storedKeys.length === 0) return null;
  const w = weightsFor(storedKeys);
  if (storedKeys.some((k) => !holdsStill(w, byKey(k).spins))) { progress.overfilled = true; return "overfilled"; }
  return null;
}
