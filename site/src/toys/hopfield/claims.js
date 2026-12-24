// claims.js · every number "Siggy Remembers" states, worked out by running the toy's own code.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: the page imports these at build time (like Toy 1.1's search.js), the AI-helper guide
// quotes them, and tests/hopfield.test.js checks the sentences built from them. All chance comes
// from fixed seeds, so the numbers are the same on every build.
//   fitCounts()         for 1 to 6 stored pictures: how many of the possible shelves keep every
//                       stored picture still
//   fromStatic(n)       n starts from static with the three default pictures stored: how many end on
//                       a stored picture, a negative, or a ghost
//   recallRate(f, n)    the default three, each spoiled by f random flips, n seeds each: how many
//                       come back exactly
//   randomFit(p, nets)  p random pictures in a 100-square memory, `nets` memories: what share of
//                       pictures hold still exactly
//   allAtOnceFromStatic(n)  n starts from static, every square updated together: how many settle,
//                       and how many flicker between two pictures forever
// Philosophical: "about 14 per 100" is a physicist's answer for huge networks. This file is our
// answer for this one, small memory, measured, so the page never borrows a number it can't show.

import { store, settle } from "./hopfield.js";
import { PICTURES, DEFAULT_STORED, N, byKey, weightsFor, orderFor, holdsStill, nameState, allAtOnce } from "./world.js";
import { differ } from "../../widgets/pixels/codes.js";
import { seeded, shuffle } from "../../widgets/fit/rng.js";

function subsets(arr, k) {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const [h, ...t] = arr;
  return [...subsets(t, k - 1).map((s) => [h, ...s]), ...subsets(t, k)];
}

export function fitCounts() {
  const keys = PICTURES.map((p) => p.key);
  return [1, 2, 3, 4, 5, 6].map((k) => {
    const shelves = subsets(keys, k);
    const fit = shelves.filter((ks) => { const w = weightsFor(ks); return ks.every((x) => holdsStill(w, byKey(x).spins)); });
    return { stored: k, shelves: shelves.length, fit: fit.length, failing: shelves.filter((s) => !fit.includes(s)) };
  });
}

export function fromStatic(n = 1000) {
  const w = weightsFor(DEFAULT_STORED);
  const tally = { memory: 0, negative: 0, ghost: 0, unsettled: 0 };
  for (let s = 1; s <= n; s++) {
    const rand = seeded(50000 + s);
    const x = Array.from({ length: N }, () => (rand() < 0.5 ? 1 : -1));
    const r = settle(w, x, orderFor(70000 + s));
    if (!r.settled) tally.unsettled++;
    else tally[nameState(x, DEFAULT_STORED).kind]++;
  }
  return { n, ...tally };
}

export function recallRate(flips, n = 200) {
  const w = weightsFor(DEFAULT_STORED);
  let back = 0, tries = 0;
  for (const key of DEFAULT_STORED) {
    for (let s = 1; s <= n; s++) {
      const rand = seeded(90000 + s * 31 + flips);
      const x = [...byKey(key).spins];
      for (const i of shuffle(N, rand).slice(0, flips)) x[i] = -x[i];
      settle(w, x, orderFor(s));
      tries++;
      if (differ(x, byKey(key).spins) === 0) back++;
    }
  }
  return { flips, tries, back };
}

export function randomFit(p, nets = 200) {
  let still = 0, total = 0;
  for (let k = 1; k <= nets; k++) {
    const rand = seeded(k * 1000 + p);
    const pats = Array.from({ length: p }, () => Array.from({ length: N }, () => (rand() < 0.5 ? 1 : -1)));
    const w = store(pats, N);
    for (const x of pats) { total++; if (holdsStill(w, x)) still++; }
  }
  return { p, nets, total, still };
}

export function allAtOnceFromStatic(n = 2000) {
  const w = weightsFor(DEFAULT_STORED);
  const tally = { n, settled: 0, flicker: 0, other: 0 };
  for (let s = 1; s <= n; s++) {
    const rand = seeded(s);
    let x = Array.from({ length: N }, () => (rand() < 0.5 ? 1 : -1)), prev = null, done = false;
    for (let t = 0; t < 40 && !done; t++) {
      const next = allAtOnce(w, x);
      if (differ(next, x) === 0) { tally.settled++; done = true; }
      else if (prev && differ(next, prev) === 0) { tally.flicker++; done = true; }
      prev = x; x = next;
    }
    if (!done) tally.other++;
  }
  return tally;
}

/** A whole-number percentage, never rounded up to 100 or down to 0 when it isn't. */
export function pct(part, whole) {
  const x = (100 * part) / whole;
  if (part > 0 && x < 1) return "under 1";
  if (part < whole && x > 99) return "over 99";
  return String(Math.round(x));
}
