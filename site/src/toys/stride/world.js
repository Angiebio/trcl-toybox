// world.js · Toy 9.2's little world: a piece of Siggy's portrait, the four settings, and the
// prediction challenge.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: everything the bench, the page and the tests share. The picture is the middle n × n
// of Siggy's 16 × 16 portrait (pictures.js), so a wider picture shows more of her. The filter is
// all 1s, k wide: each spot counts the ink under it, which keeps the eye on the map's size. The
// challenge is five rounds; each shows a setting and asks for the map's width before the window
// slides. A round is ticked only for a right answer given before that setting's map was shown;
// after a miss, the next try at that round brings different numbers with the same idea (a few
// written out here, then more made by the same rule), so a revealed answer can't be typed back in.
//
// Philosophical: a formula you can derive by counting is a formula you own. The toy counts the
// window's starting spots out loud until floor((n + 2p − k) / s) + 1 is just a short way of
// saying what the learner already watched happen.

import { SIGGY_ART } from "../../widgets/pixels/pictures.js";
import { mapSize, startSpots } from "./size.js";

export const N = { min: 5, max: 12 };
export const KS = [1, 2, 3, 4, 5];
export const PS = [0, 1, 2];
export const SS = [1, 2, 3];

/** The middle n × n of Siggy's portrait, as rows of 0s and 1s. */
export function picture(n) {
  if (!Number.isInteger(n) || n < N.min || n > N.max) throw new Error(`world.js: no picture ${n} wide`);
  const r0 = Math.floor(7 - (n - 1) / 2), c0 = Math.floor(7.5 - (n - 1) / 2);
  return SIGGY_ART.slice(r0, r0 + n).map((row) => [...row.slice(c0, c0 + n)].map((ch) => (ch === "#" ? 1 : 0)));
}

/** The room to move, the whole steps, the leftover, and the answer, for the page's explanation. */
export function explain({ n, k, p, s }) {
  const room = n + 2 * p - k;
  const steps = Math.floor(room / s);
  const spots = startSpots(n, k, p, s);
  return { padded: n + 2 * p, room, steps, left: room - steps * s, size: mapSize(n, k, p, s), spots };
}

// The five rounds. `test` says what makes a setting belong to the round, for the tries after the
// written-out ones. Every setting fits the bench's controls.
export const ROUNDS = [
  { name: "No padding, one square at a time", idea: "Room to move, plus the first spot.",
    tries: [{ n: 8, k: 3, p: 0, s: 1 }, { n: 11, k: 3, p: 0, s: 1 }, { n: 9, k: 5, p: 0, s: 1 }],
    test: (x) => x.p === 0 && x.s === 1 && x.k > 1 },
  { name: "Pretend paper all round", idea: "Padding adds room on both sides.",
    tries: [{ n: 7, k: 3, p: 1, s: 1 }, { n: 10, k: 5, p: 2, s: 1 }, { n: 9, k: 5, p: 1, s: 1 }],
    test: (x) => x.p > 0 && x.s === 1 },
  { name: "Steps of 2", idea: "Whole steps of 2 in the room, plus the first spot.",
    tries: [{ n: 9, k: 3, p: 0, s: 2 }, { n: 11, k: 3, p: 0, s: 2 }, { n: 7, k: 1, p: 0, s: 2 }],
    test: (x) => x.p === 0 && x.s === 2 && (x.n - x.k) % 2 === 0 },
  { name: "A step that doesn't fit", idea: "Half a step doesn't happen: round down.",
    tries: [{ n: 8, k: 3, p: 0, s: 2 }, { n: 10, k: 3, p: 0, s: 2 }, { n: 12, k: 4, p: 0, s: 3 }],
    test: (x) => x.p === 0 && x.s > 1 && (x.n - x.k) % x.s !== 0 },
  { name: "All of it at once", idea: "Padding, then room, then whole steps, then the first spot.",
    tries: [{ n: 10, k: 5, p: 2, s: 3 }, { n: 12, k: 3, p: 1, s: 2 }, { n: 11, k: 5, p: 1, s: 3 }],
    test: (x) => x.p > 0 && x.s > 1 },
];

// Every setting the bench can make, for finding fresh tries.
export const ALL_SETTINGS = [];
for (let n = N.min; n <= N.max; n++) for (const k of KS) for (const p of PS) for (const s of SS) ALL_SETTINGS.push({ n, k, p, s });

const same = (a, b) => a.n === b.n && a.k === b.k && a.p === b.p && a.s === b.s;
const answer = (x) => mapSize(x.n, x.k, x.p, x.s);
/**
 * The setting for try number `t` (0, 1, 2, ...) of round `i`: written out first, then by the
 * round's rule, stepping through the other settings of its kind. Each try's answer differs from
 * the one before, so the width a miss just revealed is never the next right answer.
 */
export function tryOf(i, t) {
  const r = ROUNDS[i];
  if (t < r.tries.length) return r.tries[t];
  const fresh = ALL_SETTINGS.filter((x) => r.test(x) && !r.tries.some((y) => same(x, y)));
  let prev = r.tries[r.tries.length - 1];
  for (let u = r.tries.length; u <= t; u++) {
    const start = (u * 7) % fresh.length;
    let pick = fresh[start];
    for (let j = 0; j < fresh.length; j++) {
      const x = fresh[(start + j) % fresh.length];
      if (answer(x) !== answer(prev)) { pick = x; break; }
    }
    prev = pick;
  }
  return prev;
}

export const newProgress = () => ({ done: ROUNDS.map(() => false), tries: ROUNDS.map(() => 0) });

/**
 * Check a prediction for round i. `fresh` must say the map for this try hasn't been shown yet.
 * Returns "right" (ticked now), "again" (right, already ticked), "wrong" (the next try gets new
 * numbers) or null (nothing to judge).
 */
export function judge(progress, i, guess, fresh) {
  if (i === null || i === undefined || !fresh || !Number.isInteger(guess)) return null;
  const x = tryOf(i, progress.tries[i]);
  if (guess !== mapSize(x.n, x.k, x.p, x.s)) { progress.tries[i]++; return "wrong"; }
  if (progress.done[i]) return "again";
  progress.done[i] = true;
  return "right";
}
export const doneCount = (progress) => progress.done.filter(Boolean).length;
export const nextRound = (progress, after = -1) => {
  for (let d = 1; d <= ROUNDS.length; d++) { const i = (after + d + ROUNDS.length) % ROUNDS.length; if (!progress.done[i]) return i; }
  return null;
};
