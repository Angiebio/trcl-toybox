// ensemble.js: ask the whole litter, the code behind "Ask the
// Whole Litter". Bagging (bootstrap aggregating, Breiman 1996):
// many kittens, each taught from its own handful of the points,
// then a vote. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a straight kitten with only one kind in its handful
// says that kind everywhere; its fit described honestly. GPT.)
//
// A point is { x: [x1, x2], c } with c = 1 for a toy, 0 for not.

import { makeNet, run, seeded } from "./mlp.js";
import { logistic, score } from "./linear.js";
export { seeded };

// ---------- a handful: the bootstrap ----------
// Draw as many points as there are, at random, WITH replacement:
// some points get drawn twice or more, some not at all (about
// 37 in 100 are left out, on average). Returns how many copies
// of each point went into the handful.
export function handful(n, rnd) {
  const copies = new Array(n).fill(0);
  for (let k = 0; k < n; k++) copies[Math.floor(rnd() * n)]++;
  return copies;
}
// The handful as a list of points, copies and all.
export const unpack = (points, copies) =>
  points.flatMap((p, i) => Array(copies[i]).fill(p));

// ---------- one bendy kitten: a little network ----------
// The little network from Toy 1.8 (mlp.js): `hidden` tanh units
// and one sigmoid answer, trained by plain gradient descent on
// log loss. First it re-centers each clue so the middle of the
// map is 0 (Toy 2.6's trick: training runs far smoother). The
// training is the same arithmetic as mlp.js's step(), unrolled
// into flat loops so a litter trains in a blink (a test checks
// the two give identical numbers).
export const center = (x) => [2 * x[0] - 1, 2 * x[1] - 1];
export function bendyKitten(points, { hidden, steps, rate, seed }) {
  const net = makeNet({ hidden, bend: "tanh", seed });
  const H = hidden, n = points.length;
  // the clues, re-centered, and the answers, in flat lists
  const X0 = new Float64Array(n), X1 = new Float64Array(n);
  const Y = new Float64Array(n);
  points.forEach((p, j) => {
    [X0[j], X1[j]] = center(p.x);
    Y[j] = p.c;
  });
  const w0 = Float64Array.from(net.units, (u) => u.w[0]);
  const w1 = Float64Array.from(net.units, (u) => u.w[1]);
  const b = Float64Array.from(net.units, (u) => u.b);
  const v = Float64Array.from(net.v);
  let c = net.c;
  const h = new Float64Array(H);
  const g0 = new Float64Array(H), g1 = new Float64Array(H);
  const gb = new Float64Array(H), gv = new Float64Array(H);
  for (let s = 0; s < steps && n > 0; s++) {
    g0.fill(0); g1.fill(0); gb.fill(0); gv.fill(0);
    let gc = 0;
    for (let j = 0; j < n; j++) {
      const x0 = X0[j], x1 = X1[j];
      let z = c;
      for (let i = 0; i < H; i++) {
        h[i] = Math.tanh(w0[i] * x0 + w1[i] * x1 + b[i]);
        z += v[i] * h[i];
      }
      const d = 1 / (1 + Math.exp(-z)) - Y[j]; // its blame
      gc += d;
      for (let i = 0; i < H; i++) {
        gv[i] += d * h[i];
        const dh = d * v[i] * (1 - h[i] * h[i]);
        g0[i] += dh * x0; g1[i] += dh * x1; gb[i] += dh;
      }
    }
    const k = rate / n; // a step downhill, against the blame
    for (let i = 0; i < H; i++) {
      w0[i] -= k * g0[i]; w1[i] -= k * g1[i];
      b[i] -= k * gb[i]; v[i] -= k * gv[i];
    }
    c -= k * gc;
  }
  net.units.forEach((u, i) => { u.w = [w0[i], w1[i]]; u.b = b[i]; });
  net.v = [...v]; net.c = c;
  // its score: above 0 means "toy" (the answer minus a half)
  const sc = (x) => run(net, center(x)).a - 0.5;
  return { kind: "bendy", net, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- one straight kitten: a line ----------
// Logistic regression (Toy 3.1's linear.js), fitted by Newton's
// method with a tiny penalty on big pulls. A line can't bend,
// whatever handful it gets.
export function straightKitten(points) {
  const line = logistic(points, 0.01);
  if (!line) {
    // only one kind in the handful: no line to draw, so say that
    // kind everywhere (it almost never happens with 40 draws)
    const toy = points.length > 0 && points[0].c === 1;
    const sc = () => (toy ? 1 : -1);
    return { kind: "straight", line: null, score: sc, says: () => toy };
  }
  const sc = (x) => score(line, x);
  return { kind: "straight", line, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- the litter ----------
// Each kitten gets its own handful and its own random start;
// the seed makes the whole litter replayable. All the handfuls
// are drawn first, then each kitten learns from its own, so a
// page can teach them one at a time and get the same litter.
export function handfuls(n, size, seed) {
  const rnd = seeded(seed);
  return Array.from({ length: size }, () => handful(n, rnd));
}
export function kitten(points, copies, kind, opts, seed, k) {
  const mine = unpack(points, copies);
  const one = kind === "bendy"
    ? bendyKitten(mine, { ...opts, seed: seed * 101 + k })
    : straightKitten(mine);
  return { ...one, copies };
}
export function litter(points, size, kind, opts, seed) {
  return handfuls(points.length, size, seed)
    .map((copies, k) => kitten(points, copies, kind, opts, seed, k));
}

// The vote at one spot: how many kittens say "toy".
export const votes = (kittens, x) =>
  kittens.reduce((n, k) => n + (k.says(x) ? 1 : 0), 0);
// The litter's answer: what most of them say (use an odd number
// of kittens, so there's never a tie).
export const litterSays = (kittens, x) =>
  2 * votes(kittens, x) > kittens.length;

// How many points a judge gets wrong (a judge is any x => bool).
export const mistakes = (says, points) =>
  points.filter((p) => (says(p.x) ? 1 : 0) !== p.c).length;
