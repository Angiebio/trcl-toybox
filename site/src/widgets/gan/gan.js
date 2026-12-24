// gan.js: a forger and a detective, learning against each other.
// This is the real code "Forger and Detective" runs, with no
// libraries. The forger turns a random number into a nap length;
// the detective gives any nap length a "looks real" score from
// 0 to 1. Nap lengths come in scaled: x = (minutes - 50) / 30.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: says
// which ouch each rule reports, after GPT's review)

import { seeded } from "../fit/rng.js";

const tanh = Math.tanh;
const squash = (s) => 1 / (1 + Math.exp(-s));   // the sigmoid

// A tiny network: one number in, a few helpers that each bend it
// with tanh, one number out. a = pull, b = mood, v = say.
function makeNet(r, helpers, spread, say) {
  const n = { a: [], b: [], v: [], c: 0, h: new Array(helpers) };
  for (let j = 0; j < helpers; j++) {
    n.a.push(spread * (2 * r() - 1));
    n.b.push(spread * (2 * r() - 1));
    n.v.push(say * (2 * r() - 1));
  }
  return n;
}

// The answer for one input. Each helper's bend is kept in n.h
// for the trip back.
function forward(n, x) {
  let y = n.c;
  for (let j = 0; j < n.a.length; j++) {
    n.h[j] = tanh(n.a[j] * x + n.b[j]);
    y += n.v[j] * n.h[j];
  }
  return y;
}

// Pass blame back (backpropagation, Toy 2.2). `blame` is how much
// the ouch moves per unit of the answer. Adds each number's share
// to g, if given, and returns how much the ouch moves per unit of
// the input x: which way that input should slide.
function backward(n, x, blame, g) {
  let dx = 0;
  if (g) g.c += blame;
  for (let j = 0; j < n.a.length; j++) {
    const back = blame * n.v[j] * (1 - n.h[j] * n.h[j]);
    if (g) {
      g.v[j] += blame * n.h[j];
      g.a[j] += back * x;
      g.b[j] += back;
    }
    dx += back * n.a[j];
  }
  return dx;
}

const zeros = (n) => ({ a: n.a.map(() => 0), b: n.b.map(() => 0),
  v: n.v.map(() => 0), c: 0 });
// One step downhill: move every number `rate` times its blame.
function downhill(n, g, rate) {
  for (let j = 0; j < n.a.length; j++) {
    n.a[j] -= rate * g.a[j];
    n.b[j] -= rate * g.b[j];
    n.v[j] -= rate * g.v[j];
  }
  n.c -= rate * g.c;
}

// The forger's fake for one random number z between -1 and 1.
export const fake = (gan, z) => forward(gan.G, z);
// The detective's "looks real" score for a nap length x.
export const score = (gan, x) => squash(forward(gan.D, x));

// A new pair from a run number (the seed) and the settings:
// rateG and rateD (learning rates), k (detective steps per
// round), m (naps per step). The forger starts small, so its
// first fakes huddle near 50 minutes.
export function makeGan(diary, o) {
  const r = seeded(o.run * 7919 + 17);
  return {
    diary, r, rounds: 0, rateG: o.rateG, rateD: o.rateD,
    k: o.k, m: o.m, rule: o.rule || "trick",
    G: makeNet(r, 6, 2, 0.1),
    D: makeNet(r, 8, 2, 0.5),
    ouchD: NaN, ouchG: NaN,
  };
}

// One step for the detective: score m real naps from the diary
// (it wants 1) and m fakes (it wants 0), then go downhill on its
// log loss, the ouch of Toy 1.6, averaged over all 2m.
export function detectiveStep(gan) {
  const { D, G, r, m, diary } = gan;
  const g = zeros(D);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const x = diary[Math.floor(r() * diary.length)];
    const s = squash(forward(D, x));
    backward(D, x, -(1 - s) / (2 * m), g);
    const f = forward(G, 2 * r() - 1);
    const t = squash(forward(D, f));
    backward(D, f, t / (2 * m), g);
    ouch -= (Math.log(s) + Math.log(1 - t)) / (2 * m);
  }
  downhill(D, g, gan.rateD);
  gan.ouchD = ouch;
}

// One step for the forger. It never sees a real nap. It makes m
// fakes, asks the detective to score them, and passes the blame
// back through the detective (not changing it) to learn which
// way each fake should slide to score higher, then into itself.
export function forgerStep(gan) {
  const { D, G, r, m } = gan;
  const g = zeros(G);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const z = 2 * r() - 1;
    const f = forward(G, z);
    const t = squash(forward(D, f));
    // "trick": push log(score) up (what people use). "paper":
    // push log(1 - score) down (the 2014 paper's equation).
    // Both rules report -log(score) as the ouch, to compare.
    const blame = gan.rule === "trick" ? -(1 - t) / m : -t / m;
    backward(G, z, backward(D, f, blame, null), g);
    ouch -= Math.log(t) / m;
  }
  downhill(G, g, gan.rateG);
  gan.ouchG = ouch;
}

// One round: k detective steps, then one forger step.
export function round(gan) {
  for (let i = 0; i < gan.k; i++) detectiveStep(gan);
  forgerStep(gan);
  gan.rounds++;
  if (!Number.isFinite(gan.G.c + gan.D.c)) {
    throw new Error("gan.js: blew up");
  }
}
