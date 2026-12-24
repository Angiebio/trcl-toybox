// sgns.js: word2vec's skip-gram with negative sampling, in 2D.
// This is the real code the toy runs, shown as it is. No libraries
// (shuffle is the fair shuffle from ../fit/rng.js).
import { shuffle } from "../fit/rng.js";

// Every word gets two arrows (vectors) of two numbers each:
//   word[i]  where word i sits on the map (the textbooks call
//            this its input vector), and
//   ctx[i]   what word i looks like as someone's neighbour (its
//            context, or output, vector; hollow on the map).
// The score for "a keeps company with b" is the dot product
// word[a] · ctx[b], squashed by the sigmoid into 0 to 1.
// It's a score, not a promise.
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Split a line into words, leaving out the little ones.
export function words(line, little) {
  const all = line.toLowerCase().match(/[a-z]+/g) || [];
  return all.filter((w) => !little.has(w));
}

// Every (word, neighbour) pair: a neighbour is a word at most
// `window` places away in the same line. Lines hold word numbers.
export function pairs(lines, window) {
  const out = [];
  for (const ws of lines) {
    for (let i = 0; i < ws.length; i++) {
      const lo = Math.max(0, i - window);
      const hi = Math.min(ws.length - 1, i + window);
      for (let j = lo; j <= hi; j++) {
        if (j !== i) out.push([ws[i], ws[j]]);
      }
    }
  }
  return out;
}

// A fresh start: each word at a random spot, and every company
// arrow at zero (the original word2vec code starts them at zero).
export function start(count, rand, spread) {
  const spot = () => spread * (2 * rand() - 1);
  return {
    word: Array.from({ length: count }, () => [spot(), spot()]),
    ctx: Array.from({ length: count }, () => [0, 0]),
  };
}

// Random words are drawn more often when they're common, but not
// in proportion: by count to the power 3/4, the choice Mikolov and
// colleagues found worked best. This makes the running totals.
export function noiseTable(counts) {
  const p = counts.map((c) => c ** 0.75);
  const total = p.reduce((s, x) => s + x, 0);
  let run = 0;
  return p.map((x) => (run += x / total));
}
export function draw(table, rand) {
  const u = rand();
  const i = table.findIndex((t) => u < t);
  return i < 0 ? table.length - 1 : i;
}

// One nudge: a real pair (w, c) and some random words. One small
// step downhill on their total log loss (as in logistic regression)
// aims the real pair's score toward 1 and each random pair's toward
// 0, all at once; a pull and a push can fight, so now and then one
// score moves the wrong way. As in the original word2vec code, each
// company arrow moves as it's visited and word w's arrow moves once,
// at the end. Returns how far word w's arrow moved.
export function nudge(m, w, c, randoms, rate) {
  const me = m.word[w];
  const move = [0, 0];
  const pull = (o, target) => {
    const u = m.ctx[o];
    const g = rate * (target - sigmoid(dot(me, u)));
    move[0] += g * u[0];
    move[1] += g * u[1];
    u[0] += g * me[0]; // the company arrow moves too
    u[1] += g * me[1];
  };
  pull(c, 1);
  for (const r of randoms) pull(r, 0);
  me[0] += move[0];
  me[1] += move[1];
  return move;
}

// One pass: every pair once, in a shuffled order, each with up to
// k random words: a draw that hits the real neighbour is skipped,
// and a draw can even be another word that really is a neighbour.
export function pass(m, list, { k, rate, table, rand }) {
  for (const i of shuffle(list.length, rand)) {
    const [w, c] = list[i];
    const randoms = [];
    for (let n = 0; n < k; n++) {
      const r = draw(table, rand);
      if (r !== c) randoms.push(r);
    }
    nudge(m, w, c, randoms, rate);
  }
}

// How alike two words are: the cosine of the angle between their
// arrows. 1 = same direction, 0 = square on, −1 = opposite. Length
// doesn't count. A word still at the very middle has no direction.
export function cosine(a, b) {
  const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
  return la && lb ? dot(a, b) / (la * lb) : null;
}

// A word's nearest neighbours on the map, most alike first.
export function nearest(m, w, n, skip = () => false) {
  return m.word
    .map((v, i) => ({ i, sim: cosine(m.word[w], v) }))
    .filter((x) => x.i !== w && x.sim !== null && !skip(x.i))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, n);
}
