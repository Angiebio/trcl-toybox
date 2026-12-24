// widgets/curves/sample.js · the arithmetic under the curves widget: snapping, sampling, flat spots.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: classify(), for a crowd of dots riding a curve, Toy 4.4)
//
// Practical: pure functions, no DOM, so vitest can check every number a page prints from them.
// A curve is a function f(x) plus a slope function m(x) that returns a number, or null where there
// is no single slope (a jump, like the step at 0, or a corner, like ReLU at 0). The plotter
// (plot.js) draws from these; the toys use flatSpots() and steepest() to write their specimen
// labels, so "flat beyond about 4.6" on a page is a computed sentence, not a typed one.
//
// Philosophical: a flat spot is where a nudge stops mattering. Finding them honestly means
// deciding what "flat" is (a slope under a threshold), then walking the whole axis to look,
// and then refusing to round a boundary into something prettier than it is.

/** Round away floating-point dust (0.1 + 0.2 isn't 0.3) so an exact tie stays a tie. */
export const clean = (v) => Math.round(v * 1e9) / 1e9;

/** Snap x onto the grid min, min + step, ..., max. */
export function snap(x, { min, max, step }) {
  const k = Math.round((x - min) / step);
  return clean(Math.min(max, Math.max(min, min + k * step)));
}

/** Every grid point from min to max, exactly (no drift from repeated adding). */
export function grid({ min, max, step }) {
  const n = Math.round((max - min) / step);
  return Array.from({ length: n + 1 }, (_, k) => clean(min + k * step));
}

/**
 * Sample f into drawable pieces. A curve is cut at each break (a jump), and each piece is sampled
 * right up to the break from its own side, so a step draws as two flat lines, not a ramp.
 * Returns [[[x, y], ...], ...].
 */
export function segments(f, { min, max, n = 240, breaks = [] }) {
  const cuts = [min, ...breaks.filter((b) => b > min && b < max).sort((a, b) => a - b), max];
  const tiny = (max - min) * 1e-9;
  const out = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i] + (i > 0 ? tiny : 0);
    const b = cuts[i + 1] - (i < cuts.length - 2 ? tiny : 0);
    const k = Math.max(2, Math.round((n * (b - a)) / (max - min)));
    const pts = [];
    for (let j = 0; j <= k; j++) {
      const x = a + ((b - a) * j) / k;
      pts.push([x, f(x)]);
    }
    out.push(pts);
  }
  return out;
}

/** True when the slope exists and is smaller (in size) than eps. */
export const isFlatSlope = (m, eps) => m !== null && m !== undefined && Math.abs(m) < eps;

/**
 * The flat spots of a curve on [min, max]: runs of grid points whose slope is under eps in size.
 * Each run's edge is then found exactly where it can be: if the neighbouring grid point has no
 * slope (a jump or corner), the edge is that point; otherwise it is bisected to 1e-6.
 * Returns [{ from, to, exact }], where exact means the slope is 0 throughout (a truly flat line,
 * like ReLU below zero) rather than merely small (like the sigmoid's far ends).
 */
export function flatSpots(slope, { min, max, step, eps = 0.01 }) {
  const xs = grid({ min, max, step });
  const flat = xs.map((x) => isFlatSlope(slope(x), eps));
  const runs = [];
  for (let i = 0; i < xs.length; i++) {
    if (!flat[i] || (i > 0 && flat[i - 1])) continue;
    let j = i;
    while (j + 1 < xs.length && flat[j + 1]) j++;
    runs.push([i, j]);
  }
  const edge = (inside, outside) => {
    // `inside` is flat, `outside` is not; find where it stops being flat.
    if (slope(outside) === null) return outside;
    let a = inside, b = outside;
    for (let k = 0; k < 60 && Math.abs(b - a) > 1e-7; k++) {
      const m = (a + b) / 2;
      if (isFlatSlope(slope(m), eps)) a = m; else b = m;
    }
    return clean((a + b) / 2);
  };
  return runs.map(([i, j]) => {
    const from = i === 0 ? min : edge(xs[i], xs[i - 1]);
    const to = j === xs.length - 1 ? max : edge(xs[j], xs[j + 1]);
    let exact = true;
    for (let k = i; k <= j; k++) if (slope(xs[k]) !== 0) { exact = false; break; }
    return { from, to, exact };
  });
}

/** The steepest slope on the grid (largest in size) and the first x where it happens. */
export function steepest(slope, { min, max, step }) {
  let best = { slope: 0, at: null };
  for (const x of grid({ min, max, step })) {
    const m = slope(x);
    if (m !== null && Math.abs(m) > Math.abs(best.slope) + 1e-12) best = { slope: m, at: x };
  }
  return best;
}

/**
 * What kind of spot x is on a curve, for a crowd of dots riding it (v0.2): "corner" where there is
 * no single slope, "flat" where the slope is under eps in size (so a nudge there passes back almost
 * nothing, or exactly nothing), and "slope" everywhere else. `exact` says the slope is exactly 0.
 * Toy 4.4 draws a ReLU's examples hollow on its flat side with this, and counts them.
 */
export function classify(slope, x, eps = 0.01) {
  const m = slope(x);
  if (m === null || m === undefined) return { kind: "corner", slope: null, exact: false };
  return { kind: Math.abs(m) < eps ? "flat" : "slope", slope: m, exact: m === 0 };
}

/**
 * Keep a dot inside the plot: a value past an edge is drawn at the edge and marked `off`, so the
 * plot never pretends a number is smaller than it is (the dot is drawn hollow there).
 */
export function pin(v, min, max) {
  if (v < min) return { v: min, off: true };
  if (v > max) return { v: max, off: true };
  return { v, off: false };
}

/** The lowest and highest value f takes on the grid. */
export function extent(f, { min, max, step }) {
  let lo = Infinity, hi = -Infinity;
  for (const x of grid({ min, max, step })) {
    const y = f(x);
    if (y < lo) lo = y;
    if (y > hi) hi = y;
  }
  return { lo, hi };
}
