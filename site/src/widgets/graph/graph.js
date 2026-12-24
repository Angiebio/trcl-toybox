// graph.js: a calculation drawn as a relay of tiny steps. Run it
// forward, nudge any step, and pass the blame backward with the
// chain rule. This is the real code the toys run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Each tiny step knows two things: how to work out its answer,
// and its local slopes: how much its answer moves per nudge of
// each input, with the other inputs held still.
export const OPS = {
  add: { f: ([a, b]) => a + b, d: () => [1, 1] },
  sub: { f: ([a, b]) => a - b, d: () => [1, -1] },
  mul: { f: ([a, b]) => a * b, d: ([a, b]) => [b, a] },
  times: { f: ([a], k) => k * a, d: (_, k) => [k] }, // a fixed k
  plus: { f: ([a], k) => a + k, d: () => [1] }, // a fixed k added
  square: { f: ([a]) => a * a, d: ([a]) => [2 * a] },
  sigmoid: { f: ([a]) => sig(a), d: ([a]) => [sig(a) * (1 - sig(a))] },
  tanh: { f: ([a]) => Math.tanh(a), d: ([a]) => [1 - Math.tanh(a)**2] },
  relu: { f: ([a]) => Math.max(0, a), d: ([a]) => [a > 0 ? 1 : 0] },
  // the ouch: how far the answer a is from what it should be, y,
  // squared. Its slope is twice the miss.
  ouch: {
    f: ([a, y]) => (a - y) ** 2,
    d: ([a, y]) => [2 * (a - y), -2 * (a - y)],
  },
};

// A graph is a list of steps, each after the steps it reads:
//   { id: "z", op: "add", args: ["m", "b"] }
// Inputs are { id: "x", op: "input" }. `nudge` adds a little to
// any step's answer, so everything after it feels the change.
export function run(graph, inputs, nudge = {}) {
  const value = {}, local = {};
  for (const n of graph) {
    if (n.op === "input") {
      if (!(n.id in inputs)) throw new Error(`No value for ${n.id}`);
      value[n.id] = inputs[n.id];
    } else {
      const op = OPS[n.op];
      if (!op) throw new Error(`No step called "${n.op}"`);
      const args = n.args.map((a) => {
        if (!(a in value)) throw new Error(`${n.id} reads ${a} early`);
        return value[a];
      });
      value[n.id] = op.f(args, n.k);
      local[n.id] = op.d(args, n.k);
    }
    value[n.id] += nudge[n.id] || 0;
  }
  return { value, local };
}

// The fast way: one sweep backward. The end's blame is 1 (it
// moves exactly as much as itself). Each step hands its blame
// back to its inputs, times its local slope. Where a value feeds
// two steps, the blame from both roads adds up.
export function blame(graph, { local }, end) {
  const b = Object.fromEntries(graph.map((n) => [n.id, 0]));
  b[end] = 1;
  for (const n of [...graph].reverse()) {
    if (n.op === "input") continue;
    n.args.forEach((a, k) => { b[a] += b[n.id] * local[n.id][k]; });
  }
  return b;
}

// The slow way: list every road from a step to the end, multiply
// the local slopes along each road, then add the roads up.
// Same answer, but in a big network the roads multiply fast.
export function roads(graph, { local }, from, end) {
  const out = [];
  const walk = (id, path, slopes) => {
    if (id === end) {
      const product = slopes.reduce((p, s) => p * s, 1);
      return out.push({ path, slopes, product });
    }
    for (const n of graph) {
      n.args?.forEach((a, k) => {
        if (a !== id) return;
        walk(n.id, [...path, n.id], [...slopes, local[n.id][k]]);
      });
    }
  };
  walk(from, [from], []);
  return out;
}

// Nudge one step by a little and see how far the end moves.
// Divide by the nudge and you have a measured slope to compare
// with the blame. Where things curve smoothly, a small nudge
// lands close; at a sharp corner (ReLU at 0), or with a nudge so
// tiny that rounding takes over, it can miss.
export function feel(graph, inputs, id, by, end) {
  const before = run(graph, inputs).value;
  const after = run(graph, inputs, { [id]: by }).value;
  const moved = Object.fromEntries(
    graph.map((n) => [n.id, after[n.id] - before[n.id]]));
  return { moved, perNudge: moved[end] / by };
}
