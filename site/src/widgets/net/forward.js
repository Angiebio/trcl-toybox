// forward.js: a small network of neurons in layers, run forward.
// This is the real code the toys run, shown as it is. No libraries.

// The bend each neuron puts on its total (its activation).
export const bends = {
  // the S from Toy 1.1, from 0 to 1
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // no bend at all: the answer is the total
  none: (z) => z,
};

// A network is a list of layers. Each layer has:
//   pull[j][i]  how hard input i tugs neuron j (a weight)
//   mood[j]     neuron j's starting score (a bias)
//   bend        the activation its neurons use
// Every neuron does what Siggy did in Toy 1.1: each input times
// its pull, plus a mood, then a bend. Its answer becomes an
// input to the next layer.
export function forward(layers, inputs) {
  const totals = []; // z, layer by layer
  const answers = [inputs]; // a, layer by layer: the clues first

  for (const { pull, mood, bend } of layers) {
    const f = bends[bend];
    if (!f) throw new Error(`No bend called "${bend}"`);
    const prev = answers[answers.length - 1];
    const z = pull.map((row, j) => {
      if (row.length !== prev.length) {
        throw new Error("Every input needs a pull");
      }
      const sum = row.reduce((s, w, i) => s + w * prev[i], mood[j]);
      return tidy(sum);
    });
    totals.push(z);
    answers.push(z.map(f));
  }

  return { totals, answers, out: answers[answers.length - 1] };
}

// Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
// exactly 0). Rounding them away keeps an exact tie a tie.
const tidy = (v) => Math.round(v * 1e12) / 1e12;

// A neuron "lights up" when its total is above zero: for the S,
// that's an answer above one half.
export const lit = (z) => z > 0;
