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
  relu: (z) => (z > 0 ? 1 : 0),
};

// One neuron: multiply each clue by how much she trusts it,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, trust, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== trust.length) {
    throw new Error("Every clue needs a trust");
  }

  const parts = clues.map((x, i) => trust[i] * x); // what each clue adds
  const total = parts.reduce((sum, p) => sum + p, mood); // z
  const answer = act(total); // a

  return {
    parts,
    total,
    answer,
    slope: slopes[activation](total),
    pounce: total > 0, // she pounces when the total is above zero
  };
}
