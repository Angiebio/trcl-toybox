// fold.js: the folding network behind "Why Go Deep?"
// This is the real code the toy runs, shown as it is. No libraries.

// Every neuron here is a ReLU: it passes its total through if
// that's above zero, and answers 0 if not. Drawn as a line, a
// ReLU has exactly one bend, at zero.
export const relu = (z) => Math.max(0, z);

// One fold is a layer of two neurons. On a strip from 0 to 1:
//   neuron A = relu(x)         climbs from the start
//   neuron B = relu(x - 0.5)   wakes up at the middle
// and 2A - 4B is a tent: up from 0 to 1, then back down to 0.
export const tent = (x) => 2 * relu(x) - 4 * relu(x - 0.5);

// The deep stack, written as a real network. Each layer's two
// neurons read the layer before's tent, 2A - 4B, so the adding-up
// lives inside the next layer's pulls (its weights).
export function stack(folds) {
  const layers = [];
  for (let k = 0; k < folds; k++) {
    // the first layer reads the strip; later ones, a tent
    const pull = k === 0 ? [[1], [1]] : [[2, -4], [2, -4]];
    layers.push({ pull, mood: [0, -0.5] }); // mood: the bias
  }
  // The answer is the last layer's tent. With no folds at all,
  // the answer is the strip itself.
  const out = { pull: folds ? [2, -4] : [1], mood: 0 };
  return { layers, out };
}

// Run a network at one spot x of the strip.
export function run(net, x) {
  let a = [x];
  for (const { pull, mood } of net.layers) {
    a = pull.map((w, j) =>
      relu(w.reduce((s, wi, i) => s + wi * a[i], mood[j])));
  }
  const { pull, mood } = net.out;
  return pull.reduce((s, w, i) => s + w * a[i], mood);
}

// One wide layer: every neuron reads the strip itself. A neuron
// at spot t is relu(x - t), flat until t and then a ramp, so it
// bends the answer in one place only. Its pull is how hard.
export function wide(neurons, x) {
  return neurons.reduce((s, n) => s + n.pull * relu(x - n.at), 0);
}
