// activations.js: seven ways to turn a total into an answer,
// and one way not to.
// This is the real code the toy runs, shown as it is. No libraries.

// How much the leaky ReLU lets through below zero. The paper
// that named it used 0.01; we use 0.1 so you can see the slope.
export const LEAK = 0.1;

export const activations = {
  // all or nothing: 0 or 1
  step: (z) => (z > 0 ? 1 : 0),
  // the perceptron's no or yes: -1 or +1 (and 0 at exactly 0)
  sign: (z) => Math.sign(z),
  // a smooth S from 0 to 1, like Siggy's tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // a smooth S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // tanh drawn with a ruler: straight, then flat at -1 and 1
  hardtanh: (z) => Math.max(-1, Math.min(1, z)),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
  // like ReLU, but a little leaks through below zero
  leaky: (z) => (z > 0 ? z : LEAK * z),
  // no activation at all: the answer is just the total
  line: (z) => z,
};

// The slope: how much a tiny nudge to the total changes the
// answer. null means there is no single slope at that spot:
// a jump (step, sign) or a sharp corner (ReLU, leaky ReLU,
// hard tanh).
const s = activations.sigmoid;
export const slopes = {
  step: (z) => (z === 0 ? null : 0),
  sign: (z) => (z === 0 ? null : 0),
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  hardtanh: (z) => {
    if (Math.abs(z) === 1) return null;
    return Math.abs(z) < 1 ? 1 : 0;
  },
  relu: (z) => (z === 0 ? null : z > 0 ? 1 : 0),
  leaky: (z) => (z === 0 ? null : z > 0 ? 1 : LEAK),
  line: () => 1,
};

// Flat: a nudge changes the answer by less than a hundredth
// of the nudge. Learning by nudging stalls in flat spots.
export const FLAT = 0.01;

export function isFlat(name, z) {
  const slope = slopes[name];
  if (!slope) throw new Error(`No activation called "${name}"`);
  const m = slope(z);
  return m !== null && Math.abs(m) < FLAT;
}
