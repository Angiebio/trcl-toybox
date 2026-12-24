// check.js: check a worked-out slope by experiment. Nudge one
// number a tiny bit, see how far the end moves, divide by the
// nudge, and compare. The real code Toy 2.5 runs. No libraries.

import { run } from "./graph.js";

// The nudges the toy offers, a tenth down to a quadrillionth.
// Written out (1e-5, not 10 ** -5): in JavaScript those two can
// differ in the last digit, and down here the last digit counts.
export const NUDGES = [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7,
  1e-8, 1e-9, 1e-10, 1e-11, 1e-12, 1e-13, 1e-14, 1e-15];

const endAt = (g, ins, nudge, end) => run(g, ins, nudge).value[end];

// One way: nudge up by h, see how far the end moved, divide by h.
export function oneWay(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const here = endAt(graph, inputs, {}, end);
  return { up, down: here, moved: up - here, slope: (up - here) / h };
}

// Both ways: nudge up by h and down by h, and divide what moved
// by the whole distance between them, 2h. The bend's error on
// one side cancels most of the other side's.
export function bothWays(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const down = endAt(graph, inputs, { [id]: -h }, end);
  return { up, down, moved: up - down, slope: (up - down) / (2 * h) };
}

// How far apart two slopes are, as a share of the bigger one.
// (Stanford's CS231n notes call it the relative error.)
export function gap(a, b) {
  if (a === b) return 0;
  return Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b));
}

// The CS231n notes' rule of thumb for that share, for a smooth
// curve like this one (corners, like ReLU's, loosen it).
export function verdict(share) {
  if (share > 1e-2) return "probably wrong";
  if (share > 1e-4) return "uncomfortable";
  if (share > 1e-7) return "too far for a smooth curve";
  return "happy";
}

// The computer keeps about 16 significant digits of any number.
// When two nearly equal numbers are subtracted, the leading
// digits they share cancel, and only the rest are left.
export function sharedDigits(a, b) {
  if (a === b) return 16; // every digit cancels: nothing is left
  const [p, q] = [a, b].map((v) => Math.abs(v).toPrecision(16));
  if (Math.sign(a) !== Math.sign(b) || p.length !== q.length) return 0;
  let n = 0, seen = false;
  for (let i = 0; i < p.length && p[i] === q[i]; i++) {
    if (p[i] >= "1" && p[i] <= "9") seen = true;
    if (seen && p[i] >= "0" && p[i] <= "9") n++;
  }
  return n;
}
