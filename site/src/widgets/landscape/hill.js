// hill.js: the hill behind "Downhill in the Fog".
// This is the real code the toy runs, shown as it is. No libraries.

// A guess is a straight line through the kittens' weigh-ins:
//   guessed grams = base + gain × x
// where x is a kitten's age as the toy measures it. In Toys 2.3
// and 2.4, x = weeks − 8, so base is the line's weight at 8 weeks.
// (Toy 2.6 lets you change the ruler.) base and gain are the line's
// two settings, its parameters: base works like a neuron's bias,
// gain like a weight. Every spot on the map is one pair: one line.
export const guess = ([base, gain], x) => base + gain * x;

// The ouch: how wrong a guess is. Take each weigh-in's miss
// (guess minus actual), square it so big misses hurt a lot, then
// average. (In the textbooks: the mean squared error, a loss.)
export function ouch(w, points) {
  let total = 0;
  for (const p of points) total += (guess(w, p.x) - p.grams) ** 2;
  return total / points.length;
}

// The slope under her paws: how fast the ouch grows if you nudge
// each setting a tiny bit. One number per setting.
// (In the textbooks: the gradient, worked out with calculus.)
export function slope(w, points) {
  let dBase = 0;
  let dGain = 0;
  for (const p of points) {
    const miss = guess(w, p.x) - p.grams; // + if the line guesses high
    dBase += 2 * miss; // nudging base moves every guess the same
    // nudging gain tilts the line around x = 0: guesses far from it
    // move most, in opposite directions on either side
    dGain += 2 * miss * p.x;
  }
  return [dBase / points.length, dGain / points.length];
}

// One step: straight downhill (against the slope), and as long as
// the slope is steep, times the learning rate. Steep ground, long
// stride; nearly flat ground, a shuffle.
// (In the textbooks: w <- w - η ∇L, η being the learning rate.)
export function step(w, g, rate) {
  return [w[0] - rate * g[0], w[1] - rate * g[1]];
}
