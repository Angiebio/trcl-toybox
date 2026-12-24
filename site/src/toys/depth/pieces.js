// pieces.js · Toy 4.1's exact bookkeeping: a network's whole answer on the strip, as straight pieces.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
//
// Practical: a ReLU network with one input is a chain of straight pieces (a piecewise-linear
// function). This file carries that chain through a network exactly, instead of sampling it:
//   a line is { xs, ys }: corner spots xs (sorted, from 0 to 1) and the answer at each, straight
//   in between. mix(lines, pulls, mood) adds lines up; bend(line) is ReLU, which adds a corner
//   wherever the line crosses zero; netLine(net) runs a whole network (fold.js's shape) on the
//   strip; tidy(line) merges pieces that carry on in the same direction; census(line) counts
//   pieces, corners and teeth. The folding network's corners sit at spots like 5/32 and its answers
//   are 0 or 1 there, numbers a computer stores exactly, so its counts need no rounding at all.
//   A jiggled network's numbers aren't exact, so tidy() treats slopes within a billionth (relative)
//   as the same and pieces shorter than a trillionth of the strip as no piece.
// The page draws from these lines (exact corners, not a thousand samples) and every count it
// prints comes from census(). run() in fold.js is the spot-by-spot check: tests compare the two.
//
// Philosophical: you can't count corners by looking at a picture, because a picture rounds.
// Counting them honestly means following every corner the network can make, layer by layer.

import { relu } from "./fold.js";

const EPS_X = 1e-12; // shorter than this, a piece is a rounding crumb
const EPS_SLOPE = 1e-9; // slopes this close (relative) carry on in the same direction

/** The strip itself: x from 0 to 1, answer = x. */
export const strip = () => ({ xs: [0, 1], ys: [0, 1] });

/** A line's answer at spot x (straight between corners). */
export function at(line, x) {
  const { xs, ys } = line;
  if (x <= xs[0]) return ys[0];
  if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
  let lo = 0, hi = xs.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; }
  const t = (x - xs[lo]) / (xs[hi] - xs[lo]);
  return ys[lo] + t * (ys[hi] - ys[lo]);
}

/** Every corner spot of several lines, merged and sorted (crumbs closer than EPS_X merged). */
function allCorners(lines) {
  const all = lines.flatMap((l) => l.xs).sort((a, b) => a - b);
  const out = [];
  for (const x of all) if (!out.length || x - out[out.length - 1] > EPS_X) out.push(x);
  return out;
}

/** pull₁·line₁ + pull₂·line₂ + … + mood, exactly (corners from every line). */
export function mix(lines, pulls, mood = 0) {
  const xs = allCorners(lines);
  const ys = xs.map((x) => lines.reduce((s, l, i) => s + pulls[i] * at(l, x), mood));
  return { xs, ys };
}

/** ReLU of a line: a new corner wherever it crosses zero, then the negative parts flattened to 0. */
export function bend(line) {
  const { xs, ys } = line;
  const nx = [xs[0]], ny = [ys[0]];
  for (let i = 1; i < xs.length; i++) {
    const [x0, y0, x1, y1] = [xs[i - 1], ys[i - 1], xs[i], ys[i]];
    if ((y0 < 0 && y1 > 0) || (y0 > 0 && y1 < 0)) {
      const xc = x0 + (x1 - x0) * (y0 / (y0 - y1));
      if (xc - nx[nx.length - 1] > EPS_X && x1 - xc > EPS_X) { nx.push(xc); ny.push(0); }
    }
    nx.push(x1); ny.push(y1);
  }
  return { xs: nx, ys: ny.map(relu) };
}

/** A whole network (fold.js's { layers, out }) run on the whole strip at once. */
export function netLine(net) {
  let a = [strip()];
  for (const { pull, mood } of net.layers) {
    a = pull.map((w, j) => bend(mix(a, w, mood[j])));
  }
  return tidy(mix(a, net.out.pull, net.out.mood));
}

/** One wide layer (fold.js's wide()) on the whole strip. */
export function wideLine(neurons) {
  if (!neurons.length) return { xs: [0, 1], ys: [0, 0] };
  const lines = neurons.map(({ at: t }) => {
    const xs = t > 0 ? [0, t, 1] : [0, 1];
    return { xs, ys: xs.map((x) => relu(x - t)) };
  });
  return tidy(mix(lines, neurons.map((n) => n.pull), 0));
}

const slope = (xs, ys, i) => (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
const same = (a, b) => Math.abs(a - b) <= EPS_SLOPE * Math.max(1, Math.abs(a), Math.abs(b));

/** Drop crumbs and corners that aren't corners (the line carries on in the same direction). */
export function tidy(line) {
  let xs = [line.xs[0]], ys = [line.ys[0]];
  for (let i = 1; i < line.xs.length; i++) {
    if (line.xs[i] - xs[xs.length - 1] <= EPS_X) { ys[ys.length - 1] = line.ys[i]; continue; }
    xs.push(line.xs[i]); ys.push(line.ys[i]);
  }
  const kx = [xs[0]], ky = [ys[0]];
  for (let i = 1; i < xs.length - 1; i++) {
    const s0 = (ys[i] - ky[ky.length - 1]) / (xs[i] - kx[kx.length - 1]);
    const s1 = slope(xs, ys, i);
    if (!same(s0, s1)) { kx.push(xs[i]); ky.push(ys[i]); }
  }
  kx.push(xs[xs.length - 1]); ky.push(ys[ys.length - 1]);
  return { xs: kx, ys: ky };
}

/**
 * Count what a line is made of: straight pieces, corners (where one piece meets the next) and
 * teeth (peaks: a climb followed by a fall, flat stretches between them skipped over).
 */
export function census(line) {
  const { xs, ys } = tidy(line);
  const pieces = xs.length - 1;
  const dirs = [];
  for (let i = 0; i < pieces; i++) {
    const s = slope(xs, ys, i);
    const d = same(s, 0) ? 0 : Math.sign(s);
    if (d !== 0) dirs.push(d);
  }
  let teeth = 0;
  for (let i = 1; i < dirs.length; i++) if (dirs[i - 1] > 0 && dirs[i] < 0) teeth++;
  return { pieces, corners: pieces - 1, teeth, corner: xs.slice(1, -1) };
}

/** The largest gap between two lines anywhere on the strip (exact: gaps peak at corners). */
export function miss(a, b) {
  return allCorners([a, b]).reduce((m, x) => Math.max(m, Math.abs(at(a, x) - at(b, x))), 0);
}
