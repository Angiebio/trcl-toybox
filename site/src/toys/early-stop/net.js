// net.js: a small network that learns a curve one step at a
// time, and a watcher that knows when to stop it. This is the
// real code "Know When to Stop" runs, shown as it is, with no
// libraries. One number in (the hour), 24 helpers that each
// bend it with tanh, one number out.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)

import { seeded, gauss } from "../../widgets/fit/rng.js";

// The hour, squeezed to run from -1 (midnight) to 1 (midnight).
const squeeze = (hour) => hour / 12 - 1;

// A fresh network. Helper j has a pull a[j] and a mood b[j],
// spread out widely at random so the helpers bend in different
// places across the day, and a say v[j] in the answer, small at
// first. c is where the answer starts: the practice average, so
// her first guess is nearly a flat line near that average.
export function makeNet({ helpers = 24, seed = 1, level = 0 }) {
  const r = seeded(seed);
  const net = { a: [], b: [], v: [], c: level, steps: 0 };
  for (let j = 0; j < helpers; j++) {
    net.a.push(4 * gauss(r));
    net.b.push(3.2 * gauss(r));
    net.v.push(0.1 * gauss(r));
  }
  return net;
}

// Her guess at one hour: each helper's bent total, weighed by
// its say, added to c.
export function guess(net, hour) {
  const u = squeeze(hour);
  let y = net.c;
  for (let j = 0; j < net.a.length; j++) {
    y += net.v[j] * Math.tanh(net.a[j] * u + net.b[j]);
  }
  return y;
}

// The typical miss: the square root of the average squared miss.
export function miss(net, dots) {
  let s = 0;
  for (const d of dots) s += (guess(net, d.x) - d.y) ** 2;
  return Math.sqrt(s / dots.length);
}

// One step downhill on the practice dots only: work out how a
// nudge to each number would change HALF the average squared
// miss (backpropagation, Toy 2.2; the half just tidies the
// slope), then move every number `rate` times that, the other
// way.
export function step(net, dots, rate = 0.1) {
  const H = net.a.length, n = dots.length;
  const ga = new Array(H).fill(0), gb = new Array(H).fill(0);
  const gv = new Array(H).fill(0);
  let gc = 0;
  for (const d of dots) {
    const u = squeeze(d.x);
    const h = net.a.map((a, j) => Math.tanh(a * u + net.b[j]));
    let y = net.c;
    for (let j = 0; j < H; j++) y += net.v[j] * h[j];
    const e = (y - d.y) / n; // this dot's share of the blame
    gc += e;
    for (let j = 0; j < H; j++) {
      gv[j] += e * h[j];
      const back = e * net.v[j] * (1 - h[j] * h[j]);
      ga[j] += back * u;
      gb[j] += back;
    }
  }
  for (let j = 0; j < H; j++) {
    net.a[j] -= rate * ga[j];
    net.b[j] -= rate * gb[j];
    net.v[j] -= rate * gv[j];
  }
  net.c -= rate * gc;
  net.steps++;
  if (!Number.isFinite(net.c)) throw new Error("net.js: blew up");
}

export const copy = (net) => ({ a: [...net.a], b: [...net.b],
  v: [...net.v], c: net.c, steps: net.steps });

// The watcher: after every check of the quiz, keep a copy of the
// best network so far; stop when the quiz hasn't beaten that
// best for `patience` checks in a row.
export function watcher(patience) {
  return { patience, best: Infinity, at: 0, kept: null,
    since: 0, stopped: false };
}
export function look(w, net, quizMiss) {
  if (quizMiss < w.best) {
    w.best = quizMiss;
    w.at = net.steps;
    w.kept = copy(net);
    w.since = 0;
  } else if (++w.since >= w.patience) {
    w.stopped = true;
  }
  return w.stopped;
}
