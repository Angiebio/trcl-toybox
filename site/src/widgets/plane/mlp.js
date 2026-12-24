// mlp.js: a tiny two-layer network, the code behind "The XOR
// Heartbreak". Two features in, a few hidden units, one answer
// out, trained by plain gradient descent. No libraries.
//
// A point is { x: [wiggle, noise], c } where c is 1 for the
// answer Siggy should say yes to (here: fun) and 0 for no.

// Random numbers you can replay: the same seed always gives the
// same "random" start (the mulberry32 recipe).
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The bend: what each hidden unit does to its total. "tanh"
// squashes it through an S that levels off at -1 and 1. "none"
// passes it through unchanged. `slope` is how much the answer
// moves when the total does; it takes the bent answer h, since
// for tanh that slope is just 1 - h * h.
export const bends = {
  tanh: { f: Math.tanh, slope: (h) => 1 - h * h },
  none: { f: (z) => z, slope: () => 1 },
};

// The output squashes its total into a score from 0 to 1.
const squash = (z) => 1 / (1 + Math.exp(-z));

// A fresh network with small random weights. Each hidden unit
// scores like a straight line (two pulls and a bias); the
// output weighs their answers and adds its own bias.
export function makeNet({ hidden = 2, bend = "tanh", seed = 1 } = {}) {
  if (!bends[bend]) throw new Error(`No bend called "${bend}"`);
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  const units = [];
  for (let i = 0; i < hidden; i++) {
    units.push({ w: [r(), r()], b: r() });
  }
  return { bend, units, v: units.map(() => r()), c: r() };
}

// Forward: features in, answer out.
export function run(net, x) {
  const f = bends[net.bend].f;
  // each hidden unit scores the point like a line, then bends
  const h = net.units.map((u) =>
    f(u.w[0] * x[0] + u.w[1] * x[1] + u.b));
  // the output weighs the hidden answers and adds its own mood
  const z = h.reduce((sum, hi, i) => sum + net.v[i] * hi, net.c);
  return { h, z, a: squash(z) }; // a above 0.5 means "yes"
}

// One step downhill. For each point, compare the answer with
// the truth, pass the blame back to every weight, and move
// each weight a little against its share of the blame.
export function step(net, points, rate = 1) {
  const slope = bends[net.bend].slope;
  const n = points.length;
  if (n === 0) return NaN; // no points, nothing to learn from
  const gu = net.units.map(() => ({ w: [0, 0], b: 0 }));
  const gv = net.v.map(() => 0);
  let gc = 0;
  let loss = 0;
  for (const p of points) {
    const { h, a } = run(net, p.x);
    // log loss: big when a confident answer is wrong
    loss -= Math.log(Math.max(p.c === 1 ? a : 1 - a, 1e-12));
    const d = a - p.c; // the output's blame
    gc += d;
    net.units.forEach((u, i) => {
      gv[i] += d * h[i];
      // blame passed back through the bend
      const dh = d * net.v[i] * slope(h[i]);
      gu[i].w[0] += dh * p.x[0];
      gu[i].w[1] += dh * p.x[1];
      gu[i].b += dh;
    });
  }
  // move every weight against its average blame
  const k = rate / n;
  net.units.forEach((u, i) => {
    u.w[0] -= k * gu[i].w[0];
    u.w[1] -= k * gu[i].w[1];
    u.b -= k * gu[i].b;
    net.v[i] -= k * gv[i];
  });
  net.c -= k * gc;
  return loss / n; // the average loss before this step
}

// How many points end up on the wrong side of 0.5.
export const mistakes = (net, points) =>
  points.filter((p) => (run(net, p.x).a > 0.5 ? 1 : 0) !== p.c)
    .length;
