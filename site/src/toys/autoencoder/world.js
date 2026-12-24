// world.js · Toy 3.3's little world: things that mostly weigh what their size suggests, and one box.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (GPT's review): bestOuch() (the smallest average squared miss any one-number line can
//   reach, Pearson's), so the toy can tell "settled" from "stuck on a saddle"; startNumber(k), a
//   different first guess for each press of "Start the squeezer over".
//
// Practical: a point is { x: [big, heavy] } with no kind at all (an autoencoder has no answers to
// learn, only the points). Eleven things sit close to one diagonal, so one number can rebuild
// them; the cardboard box is big but light, far off it: the odd one. The squeezer starts from a
// deliberately poor guess (keep the size, guess a middling weight), so training has a line to turn.
// Rate, cap and the challenge thresholds are the ones the page prints; tests/autoencoder.test.js
// replays them. lineAngle() and pearson() are the read-outs the page and the challenge use.
// Philosophical: a squeeze is a claim that two numbers were secretly one. Where the claim holds,
// the rebuild is close; where it doesn't, the rebuild fails, and the failure is the finding.

import { pca, rebuild, ouch } from "../../widgets/plane/autoencoder.js";

export const AXES = {
  x: { label: "how big it is", low: "tiny", high: "huge" },
  y: { label: "how heavy it is", low: "light", high: "heavy" },
};

export const POINTS = [
  { x: [0.1, 0.12], key: "mouse", name: "the toy mouse" },
  { x: [0.18, 0.19] },
  { x: [0.26, 0.28], key: "yarn", name: "the ball of yarn" },
  { x: [0.35, 0.35] },
  { x: [0.42, 0.43] },
  { x: [0.5, 0.49] },
  { x: [0.57, 0.58] },
  { x: [0.66, 0.65], key: "vacuum", name: "the robot vacuum" },
  { x: [0.74, 0.76] },
  { x: [0.82, 0.81] },
  { x: [0.9, 0.9], key: "dog", name: "the big dog next door" },
  { x: [0.8, 0.22], key: "box", name: "a cardboard box" },
];
export const BOX = POINTS.findIndex((p) => p.key === "box");

/** The squeezer's first guess: h = big − 0.5, rebuilt as (h + 0.5, 0.5). Keep the size, guess a middling weight. */
export const START = { e: [1, 0], c: -0.5, d: [1, 0], a: [0.5, 0.5] };
/** Step size for gradient descent (0.5 is at the edge of stable here; models.js says why). */
export const RATE = 0.3;
/** Steps after the points change before the toy stops a run that's still creeping. */
export const CAP = 6000;
/** "Squeeze it": settled within this many degrees of Pearson's line. */
export const CLOSE_DEG = 1;
/** "Swing the line": at least this many degrees from where it settles on the starting points. */
export const SWING_DEG = 45;

/** Angle in degrees between two directions (lines, so 0 to 90). */
export function lineAngle(u, v) {
  const c = Math.abs(u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]));
  return (Math.acos(Math.min(1, c)) * 180) / Math.PI;
}

/** Pearson's line (PCA's first direction) for these points, as the plane draws lines: { w, b }. */
export function pearson(points) {
  const P = pca(points);
  const w = [-P.dir[1], P.dir[0]];
  return { ...P, w, b: -(w[0] * P.mean[0] + w[1] * P.mean[1]) };
}

/**
 * The smallest average squared miss any one-number squeeze can reach on these points: the squared
 * straight-across distances to Pearson's line, averaged (the spread across it, per point).
 */
export function bestOuch(points) {
  const n = points.length;
  if (n < 2) return 0;
  const m = [0, 1].map((k) => points.reduce((s, p) => s + p.x[k], 0) / n);
  const total = points.reduce((s, p) => s + (p.x[0] - m[0]) ** 2 + (p.x[1] - m[1]) ** 2, 0);
  return (total * (1 - pca(points).kept)) / n;
}

/**
 * First guess number k: START for k = 0; then the same kind of guess (squeeze along a direction
 * through the middle of the map, rebuild along it) turned 25° more each time, back to START on the
 * seventh. A first guess can sit exactly on a saddle, where every slope is zero; a turned one won't
 * sit on the same saddle.
 */
export const STARTS = 7;
export function startNumber(k) {
  k = ((k % STARTS) + STARTS) % STARTS;
  if (k === 0) return structuredClone(START);
  const t = (k * 25 * Math.PI) / 180, d = [Math.cos(t), Math.sin(t)];
  return { e: [...d], c: -(d[0] * 0.5 + d[1] * 0.5), d: [...d], a: [0.5, 0.5] };
}

/** Each point's miss: the distance from it to its rebuild. */
export const misses = (ae, points) => points.map((p) => Math.sqrt(ouch(ae, p.x)));

/** The worst-rebuilt point and how its miss compares with the next worst. */
export function worst(ae, points) {
  const m = misses(ae, points);
  const order = m.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  return { index: order[0]?.[1] ?? -1, miss: order[0]?.[0] ?? 0, next: order[1]?.[0] ?? 0, nextIndex: order[1]?.[1] ?? -1 };
}

export { rebuild };
