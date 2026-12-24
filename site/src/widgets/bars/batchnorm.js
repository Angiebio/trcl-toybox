// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average and spread. The spread here is the variance
// (the average squared distance from the average), divided by
// how many there are, as in the 2015 paper's Algorithm 1.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, divide by the spread's
// square root (the standard deviation), so the batch now has
// average 0 and spread 1. Then the layer's own stretch (gamma)
// and shift (beta), which training learns like any weight.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// But when the network is in use, things often come one at a
// time, and a batch of one has no spread to speak of. So during
// training it keeps running averages of every batch's average
// and spread, each new batch counting for `momentum` (PyTorch's
// default, 0.1). The running spread uses n - 1 rather than n,
// the slightly larger "unbiased" estimate, as the paper does
// for use after training.
export function updateRunning(running, batch, momentum = 0.1) {
  const unbiased = batch.n > 1
    ? batch.variance * batch.n / (batch.n - 1) : batch.variance;
  return {
    mean: (1 - momentum) * running.mean + momentum * batch.mean,
    variance: (1 - momentum) * running.variance
      + momentum * unbiased,
    batches: running.batches + 1,
  };
}
// Where the running averages start, before any batch (PyTorch's
// starting values too): average 0, spread 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// The next neuron reads what it gets through an S-curve.
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));
