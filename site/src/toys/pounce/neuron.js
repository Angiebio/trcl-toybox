// neuron.js: the whole neuron behind "To Pounce or Not to Pounce".
// This is the real code the toy runs, shown as it is. No libraries.

// An activation turns Siggy's total into an answer.
export const activations = {
  // all or nothing
  step: (z) => (z > 0 ? 1 : 0),
  // a smooth S from 0 to 1, like her tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // an S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
};

// The slope: how much a tiny nudge to the total still changes
// the answer. Out on the flat ends of an S, it's nearly zero.
const s = activations.sigmoid;
export const slopes = {
  step: () => 0,
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  relu: (z) => (z > 0 ? 1 : 0), // at exactly 0 it's a corner: we say 0
};

// One neuron: multiply each clue by how hard it pulls her,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, pull, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== pull.length) {
    throw new Error("Every clue needs a pull");
  }

  // what each clue adds: the clue times its pull
  const parts = clues.map((x, i) => pull[i] * x);
  const raw = parts.reduce((sum, p) => sum + p, mood);
  // Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
  // exactly 0). Rounding them away keeps an exact tie a tie.
  const total = Math.round(raw * 1e9) / 1e9; // z
  const answer = act(total); // a

  return {
    parts,
    total,
    answer,
    slope: slopes[activation](total),
    pounce: total > 0, // she pounces when the total is above zero
  };
}
