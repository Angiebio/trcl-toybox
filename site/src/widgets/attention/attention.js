// attention.js: one word looks at every word in a sentence.
// This is the real code the toy runs, shown as it is. No libraries
// (softmax is Toy 1.5's, from ../bars/softmax.js).
import { softmax } from "../bars/softmax.js";

// The dot product: multiply the matching numbers, then add them.
// Arrows pointing the same way give a positive score, at right
// angles 0, opposite ways a score below zero. Length counts too:
// a longer arrow pushes a score farther from zero, either way.
export function dot(a, b) {
  if (a.length !== b.length) {
    throw new Error("A query and a key need as many numbers each");
  }
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

// Attention for one looking word:
//   1. compare its query with every key: a score each,
//   2. share the scores out with softmax: shares that add up to 1,
//   3. mix the values in those shares: what the word takes away.
// `scale` divides every score first. Toy 12.1 uses 1 (no dividing);
// Toy 12.2 divides by the square root of how many numbers a key has.
export function attend(query, keys, values, scale = 1) {
  const scores = keys.map((k) => dot(query, k) / scale);
  const shares = softmax(scores);
  const mix = values[0].map((_, j) =>
    values.reduce((sum, v, i) => sum + shares[i] * v[j], 0));
  return { scores, shares, mix };
}

// A recipe is a small grid of numbers (a matrix). Each row makes
// one number of the result: the dot product of that row with x.
export const times = (grid, x) => grid.map((row) => dot(row, x));

// Self-attention: every word makes a query, a key and a value from
// its own numbers, with the same three recipes for every word, and
// then every word looks at every word (itself included).
export function selfAttend(xs, { q, k, v, scaled = true }) {
  const Q = xs.map((x) => times(q, x));
  const K = xs.map((x) => times(k, x));
  const V = xs.map((x) => times(v, x));
  const scale = scaled ? Math.sqrt(K[0].length) : 1;
  const rows = Q.map((query) => attend(query, K, V, scale));
  return { Q, K, V, scale, rows };
}
