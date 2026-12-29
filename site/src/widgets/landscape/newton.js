// newton.js: the shortcut in "Newton's Shortcut".
// This is the real code the toy runs, shown as it is. No libraries.
//
// The curve under her paws is four numbers, [[a, b], [b, c]] (in
// the textbooks, the Hessian). a: how fast the slope along setting
// 1 changes when you nudge setting 1. c: the same for setting 2.
// b: how a nudge to one setting changes the slope along the other.

// Solve  curve × d = slope  for the step d: two equations, two
// unknowns. "Which step would undo this slope, if the curve under
// my paws stayed exactly the same all the way?"
export function solve([[a, b], [, c]], [g1, g2]) {
  const det = a * c - b * b;
  return [(c * g1 - b * g2) / det, (a * g2 - b * g1) / det];
}

// Newton's step: fit a bowl to the slope and the curve right here,
// then jump to where that bowl's slope is zero. On a true bowl
// that's the bottom. If the ground curves down in some direction,
// the "bowl" is really a pass or a dome, and its flat point is the
// top of the pass. No learning rate anywhere.
export function newtonStep(w, g, curve) {
  const d = solve(curve, g);
  return [w[0] - d[0], w[1] - d[1]];
}

// The saddle-free version (Dauphin and colleagues, 2014): wherever
// the ground curves down, pretend it curves up just as sharply, so
// the step always points downhill. Split the curve into its two
// main directions, make both curvatures positive, put it back.
export function flipDown([[a, b], [, c]]) {
  const mid = (a + c) / 2, half = Math.hypot((a - c) / 2, b);
  // how sharply it bends along each main direction, made positive
  // (either one can be the bigger: on a dome, the second is)
  const bend1 = Math.abs(mid + half), bend2 = Math.abs(mid - half);
  const t = Math.atan2(2 * b, a - c) / 2; // the first main direction
  const co = Math.cos(t), si = Math.sin(t);
  const ab = (bend1 - bend2) * co * si;
  return [[bend1 * co * co + bend2 * si * si, ab],
    [ab, bend1 * si * si + bend2 * co * co]];
}

// Packed for the map's walker: hill.curve(w) reads the curve. If
// the curve has no bend at all in some direction (det is 0), there
// is no single flat point to jump to: stay put, and say so.
export function newton({ saddleFree = false } = {}) {
  return {
    name: saddleFree ? "saddle-free" : "newton",
    init: () => ({}),
    next(w, g, state, t, hill) {
      const c = saddleFree ? flipDown(hill.curve(w)) : hill.curve(w);
      const [[a, b], [, d]] = c;
      const flat = Math.abs(a * d - b * b) < 1e-12;
      if (flat) return { w, state, note: "flat" };
      return { w: newtonStep(w, g, c), state };
    },
  };
}
