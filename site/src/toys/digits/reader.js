// reader.js: the digit reader behind "Draw a Digit".
// This is the real code the toy runs, shown as it is. No libraries.
// The 2,410 numbers it learned are in reader-weights.json.

import weights from "./reader-weights.json";

const relu = (z) => Math.max(0, z);
const dot = (w, x) => w.reduce((sum, wi, i) => sum + wi * x[i], 0);

// Softmax turns ten scores into ten shares that add up to 1.
// (Subtracting the biggest score first changes nothing but
// keeps Math.exp from overflowing.)
export function softmax(scores) {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}

// Read 64 ink counts (8 rows of 8, each 0 to 16).
export function read(counts, net = weights) {
  if (counts.length !== 64) throw new Error("It needs 64 counts");
  const [hidden, out] = net.layers;

  // 0..16 becomes 0..1
  const x = counts.map((c) => c / 16);

  // 32 hidden neurons. Each is a Toy 1.1 neuron with 64 clues:
  // a weighted sum of every square, plus a bias, then ReLU.
  const h = hidden.W.map((w, j) => relu(dot(w, x) + hidden.b[j]));

  // One score per digit: a weighted sum of the 32 hidden
  // answers, plus that digit's own bias.
  const scores = out.W.map((w, k) => dot(w, h) + out.b[k]);

  const shares = softmax(scores);
  const guess = shares.indexOf(Math.max(...shares));
  return { x, hidden: h, scores, shares, guess };
}
