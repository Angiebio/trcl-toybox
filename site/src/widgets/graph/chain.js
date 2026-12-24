// chain.js: a tall stack of layers, one neuron each, and the
// learning signal passed back down it. With a skip, each layer
// adds its answer to its input. The real code Toys 4.2 and 4.5
// run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Two bends, each with its slope: how much its answer moves per
// nudge of its total. The S's slope is never more than 0.25.
// ReLU's slope is 1 when it's on and 0 when it's off. (Right at
// a total of 0 it has a corner and no slope; we use 0 there.)
export const BENDS = {
  S: { f: sig, d: (z) => sig(z) * (1 - sig(z)) },
  relu: { f: (z) => Math.max(0, z), d: (z) => (z > 0 ? 1 : 0) },
};

// Forward, from the clue at the bottom to the top. In this toy
// every layer has the same pull and the same mood:
//   total = pull × input + mood,  answer = bend(total).
// With a skip, the layer hands on its answer plus its input.
export function stack({ depth, bend, pull, mood, clue, skip }) {
  const B = BENDS[bend];
  if (!B) throw new Error(`No bend called "${bend}"`);
  const layers = [];
  let input = clue;
  for (let k = 0; k < depth; k++) {
    // Sliders move in steps like 0.05, which the computer can't
    // store exactly (0.1 + 0.2 isn't quite 0.3). When pull × input
    // and mood should cancel, the total can come out as
    // 0.00000000000000006 instead of 0. Only that kind of leftover
    // (tiny next to the two parts) counts as 0; a genuinely tiny
    // total stays itself. ReLU's corner is a corner.
    const push = pull * input;
    let total = push + mood;
    if (Math.abs(total) <= 1e-12 * (Math.abs(push) + Math.abs(mood))) total = 0;
    const answer = B.f(total);
    const out = skip ? answer + input : answer;
    // A layer's road passes on pull × slope. A skip adds a
    // second road that passes on exactly 1. Roads add up.
    const road = pull * B.d(total);
    const factor = skip ? 1 + road : road;
    layers.push({ input, total, answer, out, road, factor });
    input = out;
  }
  // Backward, from the top down. The top's signal is 1 (it
  // moves exactly as much as itself). Each layer hands the
  // signal down, times its factor. signal[0] is at the clue.
  const signal = new Array(depth + 1);
  signal[depth] = 1;
  for (let k = depth - 1; k >= 0; k--) {
    signal[k] = signal[k + 1] * layers[k].factor;
  }
  return { layers, signal, top: input };
}

// With skips, a signal from the top can go down through each
// layer or around it, so n layers make 2^n roads. Sort them by
// how many layers they go through: share[j] adds up every road
// through exactly j layers (j = 0 is the skips alone). The
// shares add up to the whole signal at the clue.
export function roadsByLength(layers) {
  let share = [1];
  for (const { road } of layers) {
    const next = [...share, 0];
    for (let j = share.length; j > 0; j--) {
      next[j] += share[j - 1] * road;
    }
    share = next;
  }
  return share;
}
