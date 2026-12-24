// rbm.js: Siggy's dreaming machine, a restricted Boltzmann
// machine. This is the real code the toy runs, shown as it is.
// No libraries. A picture is 256 numbers (16 by 16), 1 for
// ink and 0 for paper. `rand` is a seeded dice roll, 0 to 1,
// so the same seed always gives the same machine and dreams.

const sigmoid = (z) => 1 / (1 + Math.exp(-z));
const coin = (p, rand) => (rand() < p ? 1 : 0);

// A new machine: tiny random links between every picture
// square and every hidden unit, and none inside a layer
// (that's the "restricted"). Each square's own bias starts
// at the log-odds of how often it's ink in the lessons, so
// before any studying a usually-inky square is likely ink.
export function create(lessons, nHidden, rand) {
  const n = lessons[0].length;
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) *
    Math.cos(2 * Math.PI * rand());
  const W = Array.from({ length: n }, () =>
    Array.from({ length: nHidden }, () => 0.01 * gauss()));
  const b = Array.from({ length: n }, (_, i) => {
    const on = lessons.reduce((s, v) => s + v[i], 0) / lessons.length;
    const p = Math.min(0.99, Math.max(0.01, on));
    return Math.log(p / (1 - p));
  });
  const c = new Array(nHidden).fill(0);
  return { W, b, c };
}

// Each hidden unit's chance of switching on, given a picture.
export function hiddenGiven(m, v) {
  return m.c.map((cj, j) => {
    let z = cj;
    for (let i = 0; i < v.length; i++) z += v[i] * m.W[i][j];
    return sigmoid(z);
  });
}

// Each square's chance of being ink, given the hidden units.
export function pictureGiven(m, h) {
  return m.b.map((bi, i) => {
    let z = bi;
    for (let j = 0; j < h.length; j++) z += h[j] * m.W[i][j];
    return sigmoid(z);
  });
}

// One lesson of contrastive divergence (CD-1) on a few real
// pictures: look at each, dream one quick step away from it,
// and compare. For each link, how much its square and its
// hidden unit go together on the real picture, minus how much
// they go together in the quick dream, nudges the link's
// number up or down. The nudges from every picture in the
// batch are added up and made together, `rate` per picture.
export function learn(m, batch, rate, rand) {
  const n = m.b.length, k = m.c.length;
  const dW = Array.from({ length: n }, () => new Array(k).fill(0));
  const db = new Array(n).fill(0), dc = new Array(k).fill(0);
  for (const v0 of batch) {
    const h0 = hiddenGiven(m, v0);                 // look
    const hs = h0.map((p) => coin(p, rand));
    const v1 = pictureGiven(m, hs);                // dream
    const h1 = hiddenGiven(m, v1);                 // look again
    for (let i = 0; i < n; i++) {                  // compare
      for (let j = 0; j < k; j++) {
        dW[i][j] += v0[i] * h0[j] - v1[i] * h1[j];
      }
      db[i] += v0[i] - v1[i];
    }
    for (let j = 0; j < k; j++) dc[j] += h0[j] - h1[j];
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) m.W[i][j] += rate * dW[i][j];
    m.b[i] += rate * db[i];
  }
  for (let j = 0; j < k; j++) m.c[j] += rate * dc[j];
}

// Dream: start from static and let the two layers take
// turns, again and again. The hidden units roll their dice
// from the picture; the picture rolls its dice from them,
// and those rolls carry the dream on. Returns each turn's
// ink chances (0 to 1), the picture the bench shows.
export function dream(m, turns, rand) {
  let v = m.b.map(() => coin(0.5, rand));
  const frames = [];
  for (let t = 0; t < turns; t++) {
    const h = hiddenGiven(m, v).map((p) => coin(p, rand));
    const p = pictureGiven(m, h);
    v = p.map((pi) => coin(pi, rand));
    frames.push(p);
  }
  return frames;
}
