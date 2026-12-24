// purr.js: one helper with a ramp, learning how loudly Siggy
// purrs on a lap. This is the real code the toy runs, shown
// as it is. No libraries.

// The helper's shape. ReLU: below zero it answers 0. Leaky:
// below zero a little leaks through (leak = 0.1 or 0.01).
export const shape = (leak) => (z) => (z > 0 ? z : leak * z);
// The slope: how much the answer moves per nudge of the
// total. 0 on ReLU's flat side, so no blame gets through.
export const slope = (leak) => (z) => (z > 0 ? 1 : leak);

// The network: warmth → helper → Siggy's purr.
//   total = pull × warmth + mood         (the helper, w and b)
//   purr  = Siggy's pull × answer + her mood    (v and c)
export function run(p, laps, leak) {
  const f = shape(leak);
  return laps.map(({ warmth }) => {
    const total = p.w * warmth + p.b;
    const answer = f(total);
    return { total, answer, purr: p.v * answer + p.c };
  });
}

// The ouch: half each lap's squared miss, averaged over the
// laps. Blame: how far the ouch moves per nudge of each
// number (backprop, as in Toy 2.2).
export function blame(p, laps, leak) {
  const m = slope(leak), n = laps.length;
  const g = { w: 0, b: 0, v: 0, c: 0 };
  let ouch = 0;
  run(p, laps, leak).forEach((r, k) => {
    const miss = r.purr - laps[k].purr;
    ouch += (0.5 * miss * miss) / n;
    g.c += miss / n;
    g.v += (miss * r.answer) / n;
    // back through the helper: times its slope there.
    // On the flat side that's 0, and this lap sends nothing.
    const atTotal = (miss * p.v * m(r.total)) / n;
    g.w += atTotal * laps[k].warmth;
    g.b += atTotal;
  });
  return { ouch, g };
}

// One step: every number moves a little against its blame,
// which is downhill from here. A giant step can overshoot.
export function step(p, laps, leak, rate) {
  const { g } = blame(p, laps, leak);
  return {
    w: p.w - rate * g.w, b: p.b - rate * g.b,
    v: p.v - rate * g.v, c: p.c - rate * g.c,
  };
}

// Laps whose totals land on the ramp (above zero). If none
// do, a ReLU helper gets no blame at all: it's "dead".
export const onRamp = (p, laps) =>
  laps.filter(({ warmth }) => p.w * warmth + p.b > 0).length;
