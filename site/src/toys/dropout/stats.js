// stats.js · Toy 5.5's "we ran it 40 times" numbers, worked out once and frozen in stats.json.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the page says how often dropout helped on the new slides, over 40 runs (each with its
// own practice slides and its own start), for three keep probabilities and two amounts of practice.
// That's 320 practice runs of 8,000 rounds, too slow for the shown code (dropout.js) on every
// build, so fastRun() does the same arithmetic with plain arrays, in the same order, drawing the
// same dice. tests/dropout.test.js checks it against trainRun() number for number, and checks
// stats.json against computeStats().
//   node -e "import('./src/toys/dropout/stats.js').then(m=>console.log(JSON.stringify(m.computeStats(),null,1)))"
// Philosophical: "dropout helps" is a claim about many runs, so it gets many runs, and the page
// prints how many it helped in, not just that it did.

import { dice, fresh, centered } from "./dropout.js";
import { NEW, ROUNDS, RATE, practiceSlides } from "./world.js";

/** trainRun's arithmetic with plain arrays: same order, same dice. Returns a run like trainRun's. */
export function fastRun(seed, { keep = 1, world = "few", mode = "inverted", rounds = ROUNDS } = {}) {
  const data = practiceSlides(seed, world), roll = dice(seed * 7919 + 13), f = fresh(seed);
  const n = f.w.length, w = [...f.w], b = [...f.b], v = [...f.v];
  let c = f.c;
  const sc = keep < 1 && mode === "inverted" ? 1 / keep : 1, len = data.length;
  const h = new Float64Array(n), on = new Uint8Array(n);
  const gw = new Float64Array(n), gb = new Float64Array(n), gv = new Float64Array(n);
  for (let t = 0; t < rounds; t++) {
    gw.fill(0); gb.fill(0); gv.fill(0);
    let gc = 0;
    for (let k = 0; k < len; k++) {
      const x = data[k][0], s = centered(x);
      for (let j = 0; j < n; j++) on[j] = keep >= 1 || roll() < keep ? 1 : 0;
      for (let j = 0; j < n; j++) h[j] = Math.tanh(w[j] * s + b[j]);
      let y = c;
      for (let j = 0; j < n; j++) if (on[j]) y += v[j] * h[j] * sc;
      const miss = (y - data[k][1]) / len;
      gc += miss;
      for (let j = 0; j < n; j++) {
        if (!on[j]) continue;
        gv[j] += miss * h[j] * sc;
        const atTotal = miss * v[j] * sc * (1 - h[j] ** 2);
        gw[j] += atTotal * s;
        gb[j] += atTotal;
      }
    }
    for (let j = 0; j < n; j++) { w[j] = w[j] - RATE * gw[j]; b[j] = b[j] - RATE * gb[j]; v[j] = v[j] - RATE * gv[j]; }
    c = c - RATE * gc;
  }
  return { net: { w, b, v, c }, testScale: mode === "test" ? keep : 1, data };
}

// The test-time ouch and the worst single-whisker damage, read off a run (same code as world.js).
import { testOuch, damage } from "./world.js";
import { ouch } from "./dropout.js";
const practiceOuch = (run) => ouch(run.net, run.data, null, run.testScale);
const worst = (run) => Math.max(...run.net.w.map((_, j) => damage(run, j)));
// How much the whiskers' sends cancel: the size of what each sends, added up, over the size of
// their sum, averaged over 21 strengths from 0 to 1. Near 1: they agree. Far above 1: big pushes
// up and down cancelling each other out.
import { guess } from "./dropout.js";
export function cancelRatio(run) {
  let parts = 0, sum = 0;
  for (let k = 0; k <= 20; k++) {
    const x = k / 20, g = guess(run.net, x);
    const sends = g.h.map((h, j) => run.net.v[j] * h * run.testScale);
    parts += sends.reduce((s, v) => s + Math.abs(v), 0);
    sum += Math.abs(sends.reduce((s, v) => s + v, 0));
  }
  return parts / sum;
}

export const SEEDS = 40;
export const KEEPS = [0.5, 0.65, 0.8];
const r4 = (v) => Math.round(v * 1e6) / 1e6;

/** Everything the page and the tour quote about many runs, plus the tour's and the challenge's runs. */
export function computeStats(seeds = SEEDS) {
  const out = { seeds, rounds: ROUNDS, worlds: {} };
  for (const world of ["few", "many"]) {
    const rows = [];
    for (let seed = 1; seed <= seeds; seed++) {
      const plain = fastRun(seed, { world });
      const row = { seed, plain: { test: r4(testOuch(plain)), practice: r4(practiceOuch(plain)) }, keep: {} };
      let d8 = null;
      for (const keep of KEEPS) {
        const d = fastRun(seed, { keep, world });
        if (keep === 0.8) d8 = d;
        row.keep[keep] = { test: r4(testOuch(d)), practice: r4(practiceOuch(d)) };
      }
      if (world === "few") {
        row.worst = { plain: r4(worst(plain)), dropout: r4(worst(d8)) };
        row.cancel = { plain: r4(cancelRatio(plain)), dropout: r4(cancelRatio(d8)) };
        row.test = r4(testOuch(fastRun(seed, { keep: 0.8, world, mode: "test" })));
      }
      rows.push(row);
    }
    const mean = (f) => r4(rows.reduce((s, r) => s + f(r), 0) / rows.length);
    out.worlds[world] = {
      plainTest: mean((r) => r.plain.test), plainPractice: mean((r) => r.plain.practice),
      keep: Object.fromEntries(KEEPS.map((k) => [k, {
        helped: rows.filter((r) => r.keep[k].test < r.plain.test).length,
        test: mean((r) => r.keep[k].test), practice: mean((r) => r.keep[k].practice),
      }])),
      ...(world === "few" ? {
        worst: { plain: mean((r) => r.worst.plain), dropout: mean((r) => r.worst.dropout), sturdier: rows.filter((r) => r.worst.dropout < r.worst.plain).length },
        cancel: { plain: mean((r) => r.cancel.plain), dropout: mean((r) => r.cancel.dropout), less: rows.filter((r) => r.cancel.dropout < r.cancel.plain).length },
        testMode: { test: mean((r) => r.test), helped: rows.filter((r) => r.test < r.plain.test).length },
      } : {}),
      rows,
    };
  }
  return out;
}
