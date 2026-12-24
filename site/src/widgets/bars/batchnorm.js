// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: "spread" means the standard deviation, as on the page;
// the variance is named as the variance; the epsilon's effect is
// said plainly. GPT's and Gemini's reviews.)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average (mean) and its variance: the average of the
// squared distances from the average, adding them up and
// dividing by how many there are, as in the 2015 paper's
// Algorithm 1. The spread you see on the page, the standard
// deviation, is the variance's square root.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, then divide by the
// spread (the square root of the variance, with that tiny EPS
// added first). The batch now has average 0 and a spread just
// under 1 (all six the same? then they all become 0). Then
// the layer's own stretch (gamma) and shift (beta), which
// training learns like a weight and a bias.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// In use, a network shouldn't let one thing's answer depend on
// whatever else arrives with it (and a thing arriving alone is
// its own average, with no spread at all). So during training
// it keeps running averages of every batch's average and
// variance, each new batch counting for `momentum` (PyTorch's
// default, 0.1), and uses those in use. The running variance
// uses n - 1 rather than n, the slightly larger "unbiased"
// estimate, as the paper does for use after training.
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
// starting values too): average 0, variance 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// Her S-curve (her activation): what she makes of a steadied
// total. Batch norm goes just before it, as in the paper.
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));
