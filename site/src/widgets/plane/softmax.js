// softmax.js: one score per kind, and the highest wins. The
// code behind "More Than Two Kinds". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2], c } where c is its kind: 0, 1 or 2.
// The classifier keeps a line's worth of numbers for EACH kind:
// pulls w[k] = [w1, w2] and a mood b[k]. Kind k's score is
//   s[k] = w[k][0] * x1 + w[k][1] * x2 + b[k]
// and the kind with the highest score wins that spot.

export function makeClassifier(kinds = 3) {
  return {
    w: Array.from({ length: kinds }, () => [0, 0]),
    b: new Array(kinds).fill(0),
  };
}

export const scores = (m, x) =>
  m.w.map((w, k) => w[0] * x[0] + w[1] * x[1] + m.b[k]);

// Softmax turns scores into shares that add up to 1: bigger
// score, bigger share. (Taking away the top score first keeps
// e^s from overflowing; it doesn't change the shares.)
export function shares(s) {
  const top = Math.max(...s);
  const e = s.map((v) => Math.exp(v - top));
  const total = e.reduce((a, v) => a + v, 0);
  return e.map((v) => v / total);
}

// The winner, or -1 on an exact tie for the top score.
export function winner(m, x) {
  const s = scores(m, x);
  const top = Math.max(...s);
  const best = s.flatMap((v, k) => (v === top ? [k] : []));
  return best.length === 1 ? best[0] : -1;
}

// Right means the true kind's score beats every other one.
export const isWrong = (m, p) => winner(m, p.x) !== p.c;
export const mistakes = (m, points) =>
  points.filter((p) => isWrong(m, p)).length;

// Ouch for one point: -log(the share it gave the right kind).
export const ouch = (m, p) =>
  -Math.log(Math.max(shares(scores(m, p.x))[p.c], 1e-300));

// ---------- softmax training: one step downhill ----------
// For every point and every kind, the blame is
//   (its share for that kind) - (1 if that's the true kind, else 0)
// so the true kind's numbers move toward the point and the
// others' move away, each in proportion to its share. lambda
// is a small penalty on big pulls (the moods are free).
export function step(m, points, rate = 1, lambda = 0) {
  const n = points.length;
  if (n === 0) return NaN;
  const K = m.b.length;
  const gw = Array.from({ length: K }, () => [0, 0]);
  const gb = new Array(K).fill(0);
  let loss = 0;
  for (const p of points) {
    const q = shares(scores(m, p.x));
    loss -= Math.log(Math.max(q[p.c], 1e-300));
    for (let k = 0; k < K; k++) {
      const blame = q[k] - (k === p.c ? 1 : 0);
      gw[k][0] += blame * p.x[0];
      gw[k][1] += blame * p.x[1];
      gb[k] += blame;
    }
  }
  for (let k = 0; k < K; k++) {
    m.w[k][0] -= rate * (gw[k][0] / n + lambda * m.w[k][0]);
    m.w[k][1] -= rate * (gw[k][1] / n + lambda * m.w[k][1]);
    m.b[k] -= rate * (gb[k] / n);
  }
  return loss / n; // the average ouch before this step
}

// ---------- the multiclass perceptron, for comparison ----------
// Look at one point. Right? Change nothing. Wrong? Raise the
// true kind's score (add the point to its pulls, 1 to its mood)
// and lower the kind that wrongly won (take them away).
export function perceptronLearn(m, p) {
  const s = scores(m, p.x);
  let rival = -1;
  for (let k = 0; k < s.length; k++) {
    if (k !== p.c && (rival < 0 || s[k] > s[rival])) rival = k;
  }
  if (s[p.c] > s[rival]) return false; // right: no change
  m.w[p.c][0] += p.x[0]; m.w[p.c][1] += p.x[1]; m.b[p.c] += 1;
  m.w[rival][0] -= p.x[0]; m.w[rival][1] -= p.x[1]; m.b[rival] -= 1;
  return true;
}
