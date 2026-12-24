// cleaner.js: the cleaner behind "Clean Up the Picture", a
// denoising autoencoder. This is the real code the toy runs,
// shown as it is. No libraries. The 16,704 numbers it learned
// are in cleaner-weights.json.

import weights from "./cleaner-weights.json";

const relu = (z) => Math.max(0, z);
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Clean a picture: 256 squares (16 by 16), each from 0
// (paper) to 1 (full ink).
export function clean(x, net = weights) {
  if (x.length !== 256) throw new Error("It needs 256 squares");
  const { W, b1, b2 } = net;

  // Squeeze: 64 hidden units. Each is a weighted sum of all
  // 256 squares, plus a bias, then ReLU (below zero is 0).
  const hidden = W.map((w, j) => {
    let z = b1[j];
    for (let i = 0; i < 256; i++) z += w[i] * x[i];
    return relu(z);
  });

  // Rebuild: each square adds up the hidden units through the
  // same links, read the other way, plus its own bias. The
  // sigmoid turns that into ink, 0 to 1.
  const cleaned = b2.map((b, i) => {
    let z = b;
    for (let j = 0; j < hidden.length; j++) z += hidden[j] * W[j][i];
    return sigmoid(z);
  });
  return { hidden, cleaned };
}
