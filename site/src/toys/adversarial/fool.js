// fool.js: how "Fool the Reader" changes a digit, by hand and
// by the gradient. This is the real code the toy runs. No libraries.
// The reader is Toy 1.9's, unchanged: read() from its reader.js.

import { read } from "../digits/reader.js";
import weights from "../digits/reader-weights.json";

// Reading counts as fooled when the top guess isn't the digit
// that was written, and as sure when that wrong guess also has
// at least this share. A share is a score, not a promise.
export const SURE = 0.9;
export function verdict(counts, digit) {
  const r = read(counts);
  const top = r.shares[r.guess];
  const fooled = r.guess !== digit;
  return { ...r, top, fooled, sure: fooled && top >= SURE };
}

// Your move: a tap turns a square to full ink (16), then to blank
// paper (0), then back to how the writer left it.
export function tap(value, original) {
  const cycle = [original, 16, 0].filter(
    (v, i, all) => all.indexOf(v) === i);
  return cycle[(cycle.indexOf(value) + 1) % cycle.length];
}

// The gradient's move. "Blame" is how much the reader's ouch for
// the right answer would grow per extra level of ink in each
// square: its slope (Toy 2.2 works these out by hand).
export function blame(counts, digit, net = weights) {
  const [hidden, out] = net.layers;
  const r = read(counts, net);
  // at the scores: share minus 1 for the right digit, else share
  const dScore = r.shares.map((p, k) => p - (k === digit ? 1 : 0));
  // back through the 32 hidden neurons (ReLU: blocked if off)
  const dHidden = r.hidden.map((h, j) => h > 0
    ? dScore.reduce((s, d, k) => s + d * out.W[k][j], 0) : 0);
  // back to the 64 squares (each count was divided by 16)
  return counts.map((_, i) => dHidden.reduce(
    (s, d, j) => s + d * hidden.W[j][i], 0) / 16);
}

// The fast gradient sign method (Goodfellow, Shlens & Szegedy,
// 2015): push every square the same small amount, eps levels,
// in whichever direction raises the ouch. Squares stay 0 to 16.
export function push(counts, digit, eps) {
  const g = blame(counts, digit);
  return counts.map((c, i) =>
    Math.min(16, Math.max(0, c + eps * Math.sign(g[i]))));
}
