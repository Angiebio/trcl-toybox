// optimizers.js: the six racers in "The Optimizer Race".
// This is the real code the toy runs, shown as it is. No libraries.
//
// Each step, every racer is handed where it stands (w), the slope
// there (g), its own notes from the steps before (s), the step
// count (t) and the hill. Most use only w, g and s; Adam also uses
// t, and Nesterov ignores g and feels the slope a little ahead on
// the hill instead. w and g are pairs, one number per setting:
// [setting 1, setting 2]. It hands back where it goes next and
// its updated notes. That's all an optimizer is.

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const times = (k, a) => [k * a[0], k * a[1]];
const tiny = 1e-8; // keeps a division by zero from ever happening

// Plain gradient descent: straight downhill, learning rate times
// the slope. No memory at all: every step starts from scratch.
export function plain({ rate }) {
  return {
    name: "plain",
    init: () => ({}),
    next: (w, g, s) => ({ w: add(w, times(-rate, g)), state: s }),
  };
}

// Momentum, Polyak's "heavy ball" (1964): keep a running speed.
// Each step the old speed fades a little (keep = 0.9 keeps 90%)
// and the new slope pushes. Pushes that agree pile up; pushes
// that zigzag back and forth cancel out.
export function momentum({ rate, keep = 0.9 }) {
  return {
    name: "momentum",
    init: () => ({ v: [0, 0] }),
    next(w, g, s) {
      const v = add(times(keep, s.v), times(-rate, g));
      return { w: add(w, v), state: { v } };
    },
  };
}

// Nesterov momentum, as Sutskever and colleagues wrote it in
// 2013 from Nesterov's 1983 method: coast first, then feel the
// slope where the coasting would land, and correct from there.
// (hill.slope(p) feels the slope at any spot p.)
export function nesterov({ rate, keep = 0.9 }) {
  return {
    name: "nesterov",
    init: () => ({ v: [0, 0] }),
    next(w, g, s, t, hill) {
      const ahead = add(w, times(keep, s.v));
      const v = add(times(keep, s.v), times(-rate, hill.slope(ahead)));
      return { w: add(w, v), state: { v } };
    },
  };
}

// AdaGrad (Duchi, Hazan and Singer, 2011): every setting gets
// its own step size. Add up each setting's squared slopes, and
// divide its step by the square root of its total. Steep
// settings slow down more than gentle ones, so gentle settings
// get relatively bigger steps. Totals only grow, so the number
// each slope is multiplied by only ever shrinks (a much steeper
// slope can still make a longer step).
export function adagrad({ rate }) {
  return {
    name: "adagrad",
    init: () => ({ sum: [0, 0] }),
    next(w, g, s) {
      const sum = [s.sum[0] + g[0] ** 2, s.sum[1] + g[1] ** 2];
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(sum[i]) + tiny));
      return { w: add(w, move), state: { sum } };
    },
  };
}

// RMSProp (from Hinton's 2012 lecture slides, never a paper):
// like AdaGrad, but a fading average of squared slopes (90% old,
// 10% new) instead of a total, so old steep ground is forgotten
// and the steps don't shrink forever.
export function rmsprop({ rate, keep = 0.9 }) {
  return {
    name: "rmsprop",
    init: () => ({ avg: [0, 0] }),
    next(w, g, s) {
      const avg = [0, 1].map((i) =>
        keep * s.avg[i] + (1 - keep) * g[i] ** 2);
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(avg[i]) + tiny));
      return { w: add(w, move), state: { avg } };
    },
  };
}

// Adam (Kingma and Ba, 2015): momentum's fading average of the
// slope (m), divided by the square root of RMSProp's fading
// average of its square (v). Both start at zero, so early on
// both are too small; the two "fix" lines scale them up until
// enough steps have passed.
export function adam({ rate, b1 = 0.9, b2 = 0.999 }) {
  return {
    name: "adam",
    init: () => ({ m: [0, 0], v: [0, 0] }),
    next(w, g, s, t) {
      const m = [0, 1].map((i) => b1 * s.m[i] + (1 - b1) * g[i]);
      const v = [0, 1].map((i) => b2 * s.v[i] + (1 - b2) * g[i] ** 2);
      const fix1 = 1 - b1 ** (t + 1), fix2 = 1 - b2 ** (t + 1);
      const move = [0, 1].map((i) =>
        (-rate * (m[i] / fix1)) / (Math.sqrt(v[i] / fix2) + tiny));
      return { w: add(w, move), state: { m, v } };
    },
  };
}
