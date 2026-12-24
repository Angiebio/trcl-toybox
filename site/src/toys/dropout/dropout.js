// dropout.js: Siggy's eight whiskers learn how far the toy
// mouse slides, with whiskers switched off at random while
// she practices. This is the real code the toy runs, shown
// as it is. No libraries.

// The dice (mulberry32): the same seed rolls the same numbers.
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A fresh network: one clue (how hard she bats the mouse),
// eight helpers (her whiskers), each with tanh's S, and her
// guess, a plain sum of what the whiskers send plus a mood.
export function fresh(seed, n = 8) {
  const roll = dice(seed), u = (s) => (roll() * 2 - 1) * s;
  const w = [], b = [], v = [];
  for (let j = 0; j < n; j++) { w.push(u(5)); b.push(u(3)); }
  for (let j = 0; j < n; j++) v.push(u(0.5));
  return { w, b, v, c: 0.5 };
}

// The clue goes in centered, from -1 to 1 (Toy 2.6 says why).
export const centered = (x) => 2 * x - 1;

// Her guess for a bat of strength x. `on` says which whiskers
// take part (all, unless told), and `scale` multiplies what
// each one sends.
export function guess(net, x, on = null, scale = 1) {
  const s = centered(x);
  const h = net.w.map((w, j) => Math.tanh(w * s + net.b[j]));
  let y = net.c;
  h.forEach((a, j) => { if (!on || on[j]) y += net.v[j] * a * scale; });
  return { h, y };
}

// The ouch: half each squared miss, averaged over the slides.
export const ouch = (net, slides, on = null, scale = 1) =>
  slides.reduce((s, [x, y]) =>
    s + 0.5 * (guess(net, x, on, scale).y - y) ** 2, 0) / slides.length;

// One round of practice on every slide. With dropout, each
// whisker sits out each slide with chance 1 - keep, and the
// ones that stay send 1/keep times as much (inverted dropout),
// so on average her total is what it would be with all of
// them. A whisker that sat out gets no blame that time.
export function practice(net, slides, { keep, rate, roll, scaleUp = true }) {
  const n = net.w.length, sc = keep < 1 && scaleUp ? 1 / keep : 1;
  const gw = Array(n).fill(0), gb = Array(n).fill(0);
  const gv = Array(n).fill(0);
  let gc = 0, on = null;
  for (const [x, y] of slides) {
    on = net.w.map(() => keep >= 1 || roll() < keep);
    const { h, y: out } = guess(net, x, on, sc);
    const miss = (out - y) / slides.length;
    gc += miss;
    for (let j = 0; j < n; j++) {
      if (!on[j]) continue;
      gv[j] += miss * h[j] * sc;
      const atTotal = miss * net.v[j] * sc * (1 - h[j] ** 2);
      gw[j] += atTotal * centered(x);
      gb[j] += atTotal;
    }
  }
  return {
    net: {
      w: net.w.map((w, j) => w - rate * gw[j]),
      b: net.b.map((b, j) => b - rate * gb[j]),
      v: net.v.map((v, j) => v - rate * gv[j]),
      c: net.c - rate * gc,
    },
    on, // who took part on the last slide (for the picture)
  };
}

// The crowd view: average her guess over all 2^8 = 256 ways
// to switch whiskers off, each weighted by how likely it is,
// each team scaled the way it practiced (scaleUp: 1/keep).
// That equals the full network's test-time guess exactly
// here, because her guess is a plain sum of the whiskers
// and nothing bends after them. With bends after the
// dropped layer, it's only an approximation.
export function averageThinned(net, x, keep, scaleUp = true) {
  const n = net.w.length;
  let avg = 0;
  for (let m = 0; m < 2 ** n; m++) {
    const on = net.w.map((_, j) => ((m >> j) & 1) === 1);
    const k = on.filter(Boolean).length;
    const chance = keep ** k * (1 - keep) ** (n - k);
    avg += chance * guess(net, x, on, scaleUp ? 1 / keep : 1).y;
  }
  return avg;
}
