// cnn.js: a tiny filter network for 20 x 20 pictures of digits.
// v0.3 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.3: what Adam's step is, said carefully; v0.2: blame's
// comment says which way it points.)
// This is the real code Toys 9.4 and 9.5 run. No libraries.
//
// The recipe, in four moves:
//   1. a few filters, 3 x 3 each, slide over the picture
//      (Toy 9.1); each makes an 18 x 18 map
//   2. negative numbers become 0 (ReLU)
//   3. 2 x 2 max pooling shrinks each map to 9 x 9 (Toy 9.3)
//   4. a scoring layer gives each digit a score: a weighted sum
//      of every pooled square, plus a bias; softmax turns the
//      ten scores into ten shares that add up to 1
// Toy 9.4 trains it in your browser; Toy 9.5 opens one up.

const K3 = 3; // filters are 3 x 3

// The sizes that follow from the picture's width.
export function shapeOf(size, filters) {
  const map = size - K3 + 1;      // 20 - 3 + 1 = 18
  const pool = Math.floor(map / 2); // 18 / 2 = 9
  return { size, filters, map, pool, flat: filters * pool * pool };
}

// A new network with small random numbers in it.
// `rand` is a seeded random number maker, so run no. 3
// starts from the same numbers for everyone.
export function makeNet({ size = 20, filters = 4, rand }) {
  const s = shapeOf(size, filters);
  const bell = () => {
    let u = 0;
    while (u === 0) u = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const fill = (n, spread) =>
    Float64Array.from({ length: n }, () => bell() * spread);
  return {
    ...s,
    F: fill(filters * 9, Math.sqrt(2 / 9)), // the filters
    fb: new Float64Array(filters),          // a bias each
    W: fill(10 * s.flat, Math.sqrt(1 / s.flat)), // scoring layer
    b: new Float64Array(10),                // a bias per digit
  };
}

// Look at one picture (size x size numbers, 0 = paper,
// 1 = full ink). Returns every step, so a toy can show them.
export function look(net, img) {
  const { size, filters, map, pool, flat, F, fb, W, b } = net;
  if (img.length !== size * size) {
    throw new Error(`cnn.js: a picture is ${size * size} numbers`);
  }
  // 1 and 2: each filter's map, with negatives set to 0.
  // f is the filter's first number; p, q, s start the three
  // rows of the 3 x 3 window, one line per row.
  const maps = new Float64Array(filters * map * map);
  for (let k = 0; k < filters; k++) {
    const f = k * 9;
    for (let r = 0; r < map; r++) {
      for (let c = 0; c < map; c++) {
        const p = r * size + c, q = p + size, s = q + size;
        const sum = fb[k] +
          F[f] * img[p] + F[f + 1] * img[p + 1] + F[f + 2] * img[p + 2] +
          F[f + 3] * img[q] + F[f + 4] * img[q + 1] + F[f + 5] * img[q + 2] +
          F[f + 6] * img[s] + F[f + 7] * img[s + 1] + F[f + 8] * img[s + 2];
        maps[(k * map + r) * map + c] = sum > 0 ? sum : 0;
      }
    }
  }
  // 3: keep the biggest of each 2 x 2 window, and where it was
  const pooled = new Float64Array(flat);
  const from = new Int32Array(flat);
  for (let k = 0; k < filters; k++) {
    for (let r = 0; r < pool; r++) {
      for (let c = 0; c < pool; c++) {
        // the window's four squares: top left, its right
        // neighbor, the one below, and below-right
        const a = (k * map + 2 * r) * map + 2 * c;
        let at = a;
        if (maps[a + 1] > maps[at]) at = a + 1;
        if (maps[a + map] > maps[at]) at = a + map;
        if (maps[a + map + 1] > maps[at]) at = a + map + 1;
        pooled[(k * pool + r) * pool + c] = maps[at];
        from[(k * pool + r) * pool + c] = at;
      }
    }
  }
  // 4: one score per digit, then softmax (subtracting the top
  // score first changes nothing but keeps exp from overflowing)
  const scores = new Float64Array(10);
  let guess = 0;
  for (let d = 0; d < 10; d++) {
    let sum = b[d];
    for (let i = 0; i < flat; i++) sum += W[d * flat + i] * pooled[i];
    scores[d] = sum;
    if (sum > scores[guess]) guess = d;
  }
  const shares = new Float64Array(10);
  let total = 0;
  for (let d = 0; d < 10; d++) {
    shares[d] = Math.exp(scores[d] - scores[guess]);
    total += shares[d];
  }
  for (let d = 0; d < 10; d++) shares[d] /= total;
  return { maps, pooled, from, scores, shares, guess };
}

// How far the ouch (cross-entropy) would move for a tiny nudge
// of each number: its gradient, worked out backward through the
// network (backpropagation, Chapter 2), added into `g`. study()
// then takes a small step meant to lower the ouch.
export function blame(net, img, digit, g) {
  const { size, map, flat, W } = net;
  const seen = look(net, img);
  const dS = seen.shares.map((p, d) => p - (d === digit ? 1 : 0));
  const dPool = new Float64Array(flat);
  for (let d = 0; d < 10; d++) {
    g.b[d] += dS[d];
    for (let i = 0; i < flat; i++) {
      g.W[d * flat + i] += dS[d] * seen.pooled[i];
      dPool[i] += dS[d] * W[d * flat + i];
    }
  }
  // only the square that won each window passes blame back,
  // and only if ReLU let it through
  for (let i = 0; i < flat; i++) {
    const at = seen.from[i];
    if (seen.maps[at] <= 0 || dPool[i] === 0) continue;
    const k = Math.floor(at / (map * map));
    const r = Math.floor(at / map) % map, c = at % map;
    g.fb[k] += dPool[i];
    for (let a = 0; a < 3; a++) {
      for (let q = 0; q < 3; q++) {
        g.F[k * 9 + a * 3 + q] +=
          dPool[i] * img[(r + a) * size + c + q];
      }
    }
  }
  return seen;
}

// A study partner that remembers which way each number has
// been moving, and steps by recent slopes, not just this one
// batch's (Adam: Kingma & Ba 2015, Toy 4.6).
export function makeCoach(net, { rate = 0.01, l2 = 1e-4 } = {}) {
  const keys = ["F", "fb", "W", "b"];
  const zeros = () =>
    Object.fromEntries(keys.map((k) => [k, net[k].map(() => 0)]));
  return { rate, l2, t: 0, m: zeros(), v: zeros(), zeros, keys };
}

// One lesson step: blame on a small batch of pictures, then
// move every number a little the other way.
export function study(net, coach, imgs, digits) {
  const g = coach.zeros();
  let right = 0;
  imgs.forEach((img, n) => {
    if (blame(net, img, digits[n], g).guess === digits[n]) right++;
  });
  coach.t++;
  const { rate, l2, t, m, v } = coach;
  // early on, the running averages start near 0: scale them up
  const m1 = 1 - 0.9 ** t, v1 = 1 - 0.999 ** t;
  for (const key of coach.keys) {
    const p = net[key];
    for (let i = 0; i < p.length; i++) {
      const gi = g[key][i] / imgs.length + l2 * p[i];
      m[key][i] = 0.9 * m[key][i] + 0.1 * gi;
      v[key][i] = 0.999 * v[key][i] + 0.001 * gi * gi;
      const step = m[key][i] / m1 / (Math.sqrt(v[key][i] / v1) + 1e-8);
      p[i] -= rate * step;
    }
  }
  return right;
}
