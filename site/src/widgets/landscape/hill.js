// hill.js: the hill behind "Downhill in the Fog".
// This is the real code the toy runs, shown as it is. No libraries.

// A guess is a straight line through the kittens' weigh-ins:
//   guessed grams = base + gain × age
// `base` and `gain` are the two weights. Every spot on the map
// is one guess: one pair of numbers, one line.
export const guess = ([base, gain], age) => base + gain * age;

// The ouch: how wrong a guess is. Take each weigh-in's miss,
// square it (so big misses hurt a lot), then average.
// (In the textbooks: the mean squared error, a loss.)
export function ouch(w, points) {
  let total = 0;
  for (const p of points) total += (guess(w, p.age) - p.grams) ** 2;
  return total / points.length;
}

// The slope under her paws: how fast the ouch grows if you nudge
// each weight a tiny bit. One number per weight.
// (In the textbooks: the gradient, worked out with calculus.)
export function slope(w, points) {
  let dBase = 0;
  let dGain = 0;
  for (const p of points) {
    const miss = guess(w, p.age) - p.grams;
    dBase += 2 * miss; // nudging base moves every guess the same
    dGain += 2 * miss * p.age; // nudging gain moves older ones more
  }
  return [dBase / points.length, dGain / points.length];
}

// One step downhill: go against the slope, scaled by the step
// size. Steep ground means a long stride, flat ground a short one.
// (In the textbooks: w <- w - η ∇L, η being the learning rate.)
export function step(w, g, size) {
  return [w[0] - size * g[0], w[1] - size * g[1]];
}

// Steps that shrink as she walks: half size by step 10, a third
// by step 20. (Learning-rate decay, the 1/(1 + kt) kind.)
export const shrink = (size, t, k = 0.1) => size / (1 + k * t);
