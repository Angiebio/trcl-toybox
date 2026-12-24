// widgets/landscape/hills.js · the made-up hills of Chapter 4: a cliff (Toy 4.3), five race hills
// (Toy 4.6), a double dip and a soft valley (Toy 4.7), and one real cliff, rebuilt from a paper.
// v0.1 · 23DEC2026 · Flame Johnson (facts: research/toy-4.3-4.6-4.7-facts.md)
//
// Practical: each export makes a SURFACE (see surface.js): { key, name, loss(w), grad(w), hess?(w),
// window, labels, goal, floor, ring, gap, start, about }. `goal` is the lowest spot (where the
// cushion picture sits), `floor` the ouch there, `ring` the cushion's level (on the cushion means
// ouch ≤ ring), `gap` the base spacing of the contour lines, `start` the paw print, and `about`
// one honest sentence on what the hill is made of. Every slope here is written out by hand and
// checked against a numerical one in tests/hills.test.js; every hess too.
//
// Philosophical: these hills are invented, and the pages say so: a made-up hill for teaching,
// shaped to show one thing clearly. Real loss surfaces are not drawn by hand. That's why the last
// hill here is not invented at all: it's the error surface of a one-neuron loop, from Pascanu,
// Mikolov and Bengio's equation (8), so a learner can see that the cliff is not our fantasy.

const ABSTRACT = { x: "setting 1", y: "setting 2" };
const sq = (v) => v * v;

// ---------- Toy 4.3: a plateau, a cliff, a valley ----------
// A smoothstep: 0 below 0, 1 above 1, a smooth S between (3z² − 2z³). Its slope is 6z(1 − z).
const smooth = (z) => (z <= 0 ? 0 : z >= 1 ? 1 : z * z * (3 - 2 * z));
const smoothSlope = (z) => (z <= 0 || z >= 1 ? 0 : 6 * z * (1 - z));

/**
 * The cliff hill. Across the cliff (u, pointing downhill from the plateau to the valley) the ground
 * is a gentle bowl around the cushion plus a drop of height `drop` over a width `face`; along the
 * cliff (v) it's a gentle bowl. The plateau's own slope is gentle (about 1), the face's is up to
 * 1.5 × drop ÷ face (45 here). The axes are turned by `turn` degrees so the cliff runs at a slant.
 */
export function cliffHill({ across = 0.3, along = 0.08, cushionAt = 2, face = 1, drop = 30, turn = 15, edge = [0, 0.5] } = {}) {
  const t = (turn * Math.PI) / 180;
  const n = [Math.sin(t), -Math.cos(t)]; // downhill across the cliff
  const a = [Math.cos(t), Math.sin(t)];  // along the cliff
  const uv = ([x, y]) => {
    const dx = x - edge[0], dy = y - edge[1];
    return [n[0] * dx + n[1] * dy, a[0] * dx + a[1] * dy];
  };
  const goal = [edge[0] + n[0] * cushionAt, edge[1] + n[1] * cushionAt];
  return {
    key: "cliff", name: "The cliff",
    loss(w) {
      const [u, v] = uv(w);
      return 0.5 * across * sq(u - cushionAt) + 0.5 * along * sq(v) + drop * (1 - smooth(u / face));
    },
    grad(w) {
      const [u, v] = uv(w);
      const du = across * (u - cushionAt) - (drop / face) * smoothSlope(u / face);
      const dv = along * v;
      return [du * n[0] + dv * a[0], du * n[1] + dv * a[1]];
    },
    // which part of the hill a spot is on, by how far across the cliff it sits
    part(w) { const u = uv(w)[0]; return u <= 0 ? "plateau" : u < face ? "cliff" : "valley"; },
    faceSteepness: (1.5 * drop) / face, // the steepest the face gets (the smoothstep's slope peaks at 1.5)
    window: { x: [-5, 5], y: [-5, 5] }, labels: ABSTRACT,
    goal, floor: 0, ring: 0.05, gap: 0.05, start: [-1.6, 3.6],
    about: "A made-up hill for teaching: a gentle bowl with a high plateau on one side that ends in a sudden drop, shaped like the cliffs in Goodfellow, Bengio and Courville's Fig. 8.3 and Aggarwal's slides.",
  };
}

// ---------- Toy 4.6: five race hills ----------
const W3 = { x: [-3, 3], y: [-3, 3] };
const turnBy = (th, [x, y]) => [Math.cos(th) * x + Math.sin(th) * y, -Math.sin(th) * x + Math.cos(th) * y];

/** A bowl ½(steep·u² + gentle·v²), its steep axis turned by `turn` radians. Exact curvature. */
function bowl({ key, name, steep, gentle, turn = 0, start, about, ring = 0.01 }) {
  const c = Math.cos(turn), s = Math.sin(turn);
  // H = Rᵀ diag(steep, gentle) R, with R the turn
  const hess = [[steep * c * c + gentle * s * s, (steep - gentle) * c * s], [(steep - gentle) * c * s, steep * s * s + gentle * c * c]];
  return {
    key, name,
    loss: (w) => { const [u, v] = turnBy(turn, w); return 0.5 * (steep * u * u + gentle * v * v); },
    grad: (w) => { const [u, v] = turnBy(turn, w); return turnBy(-turn, [steep * u, gentle * v]); },
    hess, quadratic: true, best: [0, 0],
    window: W3, labels: ABSTRACT, goal: [0, 0], floor: 0, ring, gap: ring, start, about,
  };
}

export const roundBowl = () => bowl({
  key: "round", name: "Round bowl", steep: 1.5, gentle: 1.5, start: [-2.2, 1.8],
  about: "A made-up hill for teaching: a perfectly round bowl, as curved one way as every other.",
});

const VALLEY = { turn: 0.6, start: [-2.6, 0.2] };
export const longValley = () => bowl({
  key: "valley", name: "Long valley", steep: 4, gentle: 0.04, turn: VALLEY.turn, start: VALLEY.start,
  about: "A made-up hill for teaching: a long, narrow valley, 100 times more curved across than along, lying at a slant.",
});

// The same valley turned the rest of the way to line up with setting 1, and its paw print turned with
// it, so the two races are the same race seen at two angles: any racer that doesn't care which way
// the map's axes point (plain, momentum, Nesterov) takes exactly the same steps on both.
export const linedUp = () => {
  const d = Math.PI / 2 - VALLEY.turn, [x, y] = VALLEY.start;
  return bowl({
    key: "lined", name: "Lined-up valley", steep: 4, gentle: 0.04, turn: Math.PI / 2,
    start: [x * Math.cos(d) - y * Math.sin(d), x * Math.sin(d) + y * Math.cos(d)],
    about: "A made-up hill for teaching: the same long valley, turned to line up with setting 1, so it's steep in setting 2 and gentle in setting 1.",
  });
};

/** A plateau: L = height × (1 − e^(−r²/width)). Nearly flat far out, a bowl in the middle. */
export function plateau({ height = 2, width = 0.8 } = {}) {
  return {
    key: "plateau", name: "Plateau",
    loss: ([x, y]) => height * (1 - Math.exp(-(x * x + y * y) / width)),
    grad: ([x, y]) => { const e = (height * Math.exp(-(x * x + y * y) / width) * 2) / width; return [e * x, e * y]; },
    window: W3, labels: ABSTRACT, goal: [0, 0], floor: 0, ring: 0.01, gap: 0.01, start: [-2.6, 2.2],
    about: "A made-up hill for teaching: a round hole in a wide, almost perfectly flat table.",
  };
}

/**
 * A bowl with a small dip on the way down: ½·k·r² minus a narrow well of depth `depth` at `at`.
 * The dip is a real low spot (flat ground that isn't the bottom); tests check it, and that its
 * ouch is above the cushion's.
 */
export function bumpyHill({ k = 0.5, depth = 0.35, width = 0.08, at = [-1.3, 0.95] } = {}) {
  const well = (x, y) => depth * Math.exp(-(sq(x - at[0]) + sq(y - at[1])) / width);
  const lift = depth * Math.exp(-(sq(at[0]) + sq(at[1])) / width); // so the bottom sits at exactly 0
  return {
    key: "bumpy", name: "Bumpy hill",
    loss: ([x, y]) => 0.5 * k * (x * x + y * y) - well(x, y) + lift,
    grad: ([x, y]) => { const e = (2 * well(x, y)) / width; return [k * x + e * (x - at[0]), k * y + e * (y - at[1])]; },
    dipNear: at,
    // gap 0.018 puts one contour line (0.288) between the dip's bottom (about 0.26) and the rim that
    // holds it in (about 0.32), so the map draws the dip as its own small closed ring
    window: W3, labels: ABSTRACT, goal: [0, 0], floor: 0, ring: 0.01, gap: 0.018, start: [-2.6, 1.9],
    about: "A made-up hill for teaching: a gentle bowl with one small, narrow dip on the way down.",
  };
}

// ---------- Toy 4.7: a double dip and a soft valley ----------
/** Two dips and a pass between them: L = x² + (y² − 1)². Dips at (0, ±1), a saddle at (0, 0). */
export function doubleDip() {
  return {
    key: "dip", name: "Double dip",
    loss: ([x, y]) => x * x + sq(y * y - 1),
    grad: ([x, y]) => [2 * x, 4 * y * (y * y - 1)],
    hess: ([, y]) => [[2, 0], [0, 12 * y * y - 4]],
    // across the band |y| < 1/√3 the hill curves like a dome from bottom to top: the pass's shoulders
    dome: ([, y]) => 12 * y * y - 4 < 0,
    saddle: [0, 0], dips: [[0, 1], [0, -1]],
    // the paw print sits in the middle of the dome band, close enough to the middle line that Newton's
    // first leap runs mostly up and down, where its guessed bowl is upside down (Toy 4.7's Fig. 2)
    window: { x: [-2, 2], y: [-2, 2] }, labels: ABSTRACT, goal: [0, 1], floor: 0, ring: 0.02, gap: 0.02, start: [0.4, 0.4],
    about: "A made-up hill for teaching: two dips with a pass between them, x² + (y² − 1)².",
  };
}

const logcosh = (z) => Math.abs(z) + Math.log1p(Math.exp(-2 * Math.abs(z))) - Math.LN2; // log(cosh z), safe for big z
/** A soft valley: L = log cosh(x) + log cosh(y). Bowl-shaped near the bottom, almost straight far out. */
export function softValley() {
  const sech2 = (z) => { const c = Math.cosh(z); return 1 / (c * c); };
  return {
    key: "soft", name: "Soft valley",
    loss: ([x, y]) => logcosh(x) + logcosh(y),
    grad: ([x, y]) => [Math.tanh(x), Math.tanh(y)],
    hess: ([x, y]) => [[sech2(x), 0], [0, sech2(y)]],
    window: { x: [-3, 3], y: [-3, 3] }, labels: ABSTRACT, goal: [0, 0], floor: 0, ring: 0.02, gap: 0.02, start: [1.6, 0.6],
    about: "A made-up hill for teaching: log cosh(x) + log cosh(y), curved like a bowl near the bottom and nearly straight far from it.",
  };
}

// ---------- a real cliff: Pascanu, Mikolov & Bengio (2013), eq. (8) and Fig. 6 ----------
const sigmoid = (z) => 1 / (1 + Math.exp(-z));
/**
 * The error of a one-neuron loop: start at x₀ = 0.5, then 50 times x ← w·σ(x) + b; the ouch is
 * (σ(x₅₀) − 0.7)². Its slope is carried through the loop (forward-mode derivatives), exactly.
 */
export function loopHill({ steps = 50, target = 0.7, x0 = 0.5 } = {}) {
  function run([w, b]) {
    let x = x0, dw = 0, db = 0;
    for (let t = 0; t < steps; t++) {
      const s = sigmoid(x), ds = s * (1 - s);
      const nw = s + w * ds * dw, nb = 1 + w * ds * db; // how x moves with w and with b
      x = w * s + b; dw = nw; db = nb;
    }
    const s = sigmoid(x), e = s - target, k = 2 * e * s * (1 - s);
    return { loss: e * e, grad: [k * dw, k * db] };
  }
  return {
    key: "loop", name: "A one-neuron loop, 50 times round",
    loss: (w) => run(w).loss, grad: (w) => run(w).grad,
    window: { x: [4.4, 5.4], y: [-2.9, -1.9] }, labels: { x: "w (loop weight)", y: "b (bias)" },
    floor: 0, gap: 0.0025,
    about: "Not made up: the error surface of Pascanu, Mikolov and Bengio's one-neuron recurrent network (their eq. 8, Fig. 6), rebuilt from their equation.",
  };
}
