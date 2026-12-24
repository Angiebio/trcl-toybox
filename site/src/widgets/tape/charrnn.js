// charrnn.js: a tiny language model that reads one letter at a
// time and guesses the next. The real code Toy 8.2 runs, with
// the numbers it learned (in the toy's model-weights.json).
// No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (comments only, after reviews)
//
// It knows 28 symbols: the letters a to z, the space and the
// period. Its memory, h, is a list of numbers, each between
// -1 and 1 (the hidden state). Three tables of weights, the
// same at every step:
//   Wxh  letter pull: how the letter it reads pulls on each
//        memory number (the input weights)
//   Whh  memory pull: how each old memory number pulls on each
//        new one (the recurrent weights)
//   Why  guess pull: how each memory number pulls on each
//        symbol's score (the output weights)
// and two lists of nudges (biases), bh and by.

import { softmax } from "../bars/softmax.js";
import { draw } from "../bars/sampler.js";
import { seeded } from "../plane/mlp.js";

// A blank memory: every number 0.
export const blank = (net) => net.bh.map(() => 0);

// Read one letter. Each new memory number is
//   tanh(letter pull for this letter
//        + memory pull x each old memory number + a nudge)
export function step(net, h, letter) {
  const c = net.alphabet.indexOf(letter);
  if (c < 0) throw new Error(`It doesn't know "${letter}"`);
  return net.bh.map((b, i) => {
    let z = b + net.Wxh[i][c];
    for (let j = 0; j < h.length; j++) z += net.Whh[i][j] * h[j];
    return Math.tanh(z);
  });
}

// Guess what comes next: a score for every symbol (the memory's
// pull plus a nudge), shared out with softmax (Toy 1.5).
export function guess(net, h, temperature = 1) {
  const scores = net.by.map((b, k) => {
    let s = b;
    for (let j = 0; j < h.length; j++) s += net.Why[k][j] * h[j];
    return s;
  });
  return softmax(scores, temperature);
}

// Read a text from a blank memory. guesses[i] is the shares it
// gave before it read symbol i (guesses[0] from the blank
// memory alone); the last one is for whatever comes after the
// text. memory[i] is its memory after reading symbol i.
export function read(net, text) {
  let h = blank(net);
  const guesses = [guess(net, h)], memory = [];
  for (const letter of text) {
    h = step(net, h, letter);
    memory.push(h);
    guesses.push(guess(net, h));
  }
  return { guesses, memory };
}

// How surprised it was by a symbol it gave a share p, in bits:
// a share of 1/2 is 1 bit, 1/4 is 2 bits, 1/8 is 3 bits.
export const surprise = (p) => -Math.log2(p);

// Write: read the start, then guess, roll the dice (the dart on
// a ruler from Toy 12.3), take that symbol, read it, and go on.
// The same seed and temperature always write the same text.
export function write(net, start, { temperature, seed, length }) {
  const roll = seeded(seed);
  let h = blank(net);
  for (const letter of start) h = step(net, h, letter);
  let text = "";
  while (text.length < length) {
    const k = draw(guess(net, h, temperature), roll());
    text += net.alphabet[k];
    h = step(net, h, net.alphabet[k]);
  }
  return text;
}
