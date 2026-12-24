// lines.js · the plane widget's geometry: where a line crosses the map, and the best any line can do.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: three exact answers the toys lean on, plus the clipping the drawing needs.
//   bestLine(points)    the fewest mistakes ANY straight line can make (0 means "a line can split
//                       them"), with a witness line that makes exactly that many
//   bestPinned(points)  the same for lines that must pass through the origin (no bias)
//   clip(w, b)          the piece of the line w·x + b = 0 that crosses the [0,1]² map
// A point is { x: [x1, x2], c } with c = 1 for the positive class. "Mistake" uses the perceptron's
// rule: a point on the line counts as wrong for either class (perceptron.js, isWrong).
//
// Why it's exact: an optimal line can be slid until it touches one point and turned until it
// touches a second without changing which side any other point is on. So it's enough to try the
// line through every pair of points, both ways round, and to split the points that sit ON that
// line as freely as a tiny tilt allows (a cut somewhere along it). For a pinned line the tilt is
// a turn about the origin, so the points on it split by which side of the origin they're on.
// O(n³), which is nothing for the few dozen points a toy holds.
//
// Philosophical: "no line can do it" is a strong sentence to put in front of a learner. We only
// write it when we've checked every line that could matter, and the tests check the checker:
// the witness line really makes the count it claims, and no random line ever beats it.

const EPS = 1e-9;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];

/** Mistakes of the line w·x + b = 0 (positive side = class 1), on-the-line counted wrong. */
export function lineMistakes(w, b, points) {
  let m = 0;
  for (const p of points) {
    const s = Math.round((dot(w, p.x) + b) * 1e9) / 1e9;
    if ((p.c === 1 ? 1 : -1) * s <= 0) m++;
  }
  return m;
}

// Scale a witness line up (same sides, bigger numbers) so its closest point scores at least 1:
// the 1e-9 rounding that keeps exact ties ties can then never flatten a hair-thin tilt.
function roomy(line, points) {
  let m = Infinity;
  for (const p of points) {
    const s = Math.abs(dot(line.w, p.x) + line.b);
    if (s > 0) m = Math.min(m, s);
  }
  if (!Number.isFinite(m) || m >= 1) return line;
  return { w: [line.w[0] / m, line.w[1] / m], b: line.b / m };
}

// The cheapest way to split points lying on one line by a single cut along it: everything before
// the cut goes to one side, everything after to the other (either way round). Returns
// { cost, cut, leftPositive } where cut is a position along the line between groups.
function splitOnLine(on) {
  if (!on.length) return { cost: 0, cut: 0, leftPositive: true };
  const s = [...on].sort((a, b) => a.t - b.t);
  const total1 = s.filter((p) => p.c === 1).length, total0 = s.length - total1;
  let best = { cost: Infinity, cut: 0, leftPositive: true };
  let left1 = 0, left0 = 0;
  for (let k = 0; k <= s.length; k++) {
    // only cut between different positions (points at the same spot must go together)
    if (k === 0 || k === s.length || s[k].t - s[k - 1].t > EPS) {
      const cut = k === 0 ? s[0].t - 1 : k === s.length ? s[k - 1].t + 1 : (s[k].t + s[k - 1].t) / 2;
      // left positive: left class-0 points are wrong, right class-1 points are wrong
      const a = left0 + (total1 - left1);
      const b = left1 + (total0 - left0);
      if (a < best.cost) best = { cost: a, cut, leftPositive: true };
      if (b < best.cost) best = { cost: b, cut, leftPositive: false };
    }
    if (k < s.length) { if (s[k].c === 1) left1++; else left0++; }
  }
  return best;
}

/** The fewest mistakes any straight line can make on these points, and a line that makes them. */
export function bestLine(points) {
  const n1 = points.filter((p) => p.c === 1).length, n0 = points.length - n1;
  // a line far off the map puts everything on one side
  let best = { mistakes: Math.min(n1, n0), line: n1 >= n0 ? { w: [0, 0], b: 1 } : { w: [0, 0], b: -1 } };
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const pi = points[i].x, d = sub(points[j].x, pi);
      const dd = dot(d, d);
      if (dd < EPS) continue; // the same spot: no line through both
      for (const s of [1, -1]) {
        const nrm = [-s * d[1], s * d[0]];
        let off = 0, minOff = Infinity, maxAlong = 0;
        const on = [];
        for (const p of points) {
          const v = sub(p.x, pi);
          const sc = dot(nrm, v) / Math.sqrt(dd);
          const t = dot(d, v) / dd;
          if (Math.abs(sc) < EPS) on.push({ t, c: p.c });
          else {
            if ((sc > 0) !== (p.c === 1)) off++;
            minOff = Math.min(minOff, Math.abs(sc));
          }
          maxAlong = Math.max(maxAlong, Math.abs(t));
        }
        if (off >= best.mistakes) continue;
        const sp = splitOnLine(on);
        if (off + sp.cost < best.mistakes) {
          // the witness: tilt the line a hair about the cut, so the on-line points fall the
          // chosen way and no off-line point changes side
          const q = [pi[0] + sp.cut * d[0], pi[1] + sp.cut * d[1]];
          const reach = (maxAlong + Math.abs(sp.cut) + 1) * dd;
          const tilt = (Number.isFinite(minOff) ? minOff : 1) / (4 * reach) * (sp.leftPositive ? -1 : 1);
          const w = [nrm[0] / Math.sqrt(dd) + tilt * d[0], nrm[1] / Math.sqrt(dd) + tilt * d[1]];
          best = { mistakes: off + sp.cost, line: roomy({ w, b: -dot(w, q) }, points) };
          if (best.mistakes === 0) return best;
        }
      }
    }
  }
  return best;
}

/** The fewest mistakes a line through the origin can make (bias stuck at 0), and such a line. */
export function bestPinned(points) {
  // a point right on the origin is on every pinned line, so it's always a mistake
  const atOrigin = points.filter((p) => dot(p.x, p.x) < EPS).length;
  const rest = points.filter((p) => dot(p.x, p.x) >= EPS);
  let best = { mistakes: Infinity, line: { w: [1, 0], b: 0 } };
  if (!rest.length) return { mistakes: atOrigin, line: best.line };
  for (const k of rest) {
    const d = k.x;
    const dd = dot(d, d);
    for (const s of [1, -1]) {
      const nrm = [-s * d[1], s * d[0]];
      let off = 0, minOff = Infinity, maxAlong = 0;
      let fwd1 = 0, fwd0 = 0, back1 = 0, back0 = 0;
      for (const p of rest) {
        const sc = dot(nrm, p.x) / Math.sqrt(dd);
        const t = dot(d, p.x) / dd;
        if (Math.abs(sc) < EPS) {
          if (t > 0) { if (p.c === 1) fwd1++; else fwd0++; } else { if (p.c === 1) back1++; else back0++; }
        } else {
          if ((sc > 0) !== (p.c === 1)) off++;
          minOff = Math.min(minOff, Math.abs(sc));
        }
        maxAlong = Math.max(maxAlong, Math.abs(t));
      }
      // turning about the origin sends the forward ray's points one way and the backward ray's
      // the other
      const fwdPos = fwd0 + back1, fwdNeg = fwd1 + back0;
      const cost = off + Math.min(fwdPos, fwdNeg);
      if (cost < best.mistakes) {
        const tilt = (Number.isFinite(minOff) ? minOff : 1) / (4 * (maxAlong + 1) * dd) * (fwdPos <= fwdNeg ? 1 : -1);
        best = { mistakes: cost, line: roomy({ w: [nrm[0] / Math.sqrt(dd) + tilt * d[0], nrm[1] / Math.sqrt(dd) + tilt * d[1]], b: 0 }, rest) };
      }
    }
  }
  return { mistakes: best.mistakes + atOrigin, line: best.line };
}

/** Can some straight line put every point on its own side? */
export const separable = (points) => bestLine(points).mistakes === 0;

// distance from point p to the segment a–b (a point, if a and b coincide)
function toSegment(p, a, b) {
  const d = sub(b, a), dd = dot(d, d);
  const t = dd < EPS ? 0 : Math.max(0, Math.min(1, dot(sub(p, a), d) / dd));
  return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]);
}

/**
 * The widest empty street a straight line can leave between the two kinds: the distance between
 * rubber bands stretched around each kind (their convex hulls). 0 when no line can split them;
 * null when one kind is missing. The best line runs down the middle of the street, so its margin
 * (line to nearest point) is half this. In 2D the closest pair of two separate hulls always has
 * a corner of one hull on it, so checking every point against every segment of the other kind's
 * points finds it: O(n³), fine for a toy.
 */
export function widestGap(points) {
  const A = points.filter((p) => p.c === 1).map((p) => p.x), B = points.filter((p) => p.c !== 1).map((p) => p.x);
  if (!A.length || !B.length) return null;
  if (!separable(points)) return 0;
  let best = Infinity;
  for (const [P, Q] of [[A, B], [B, A]]) {
    for (const p of P) for (let i = 0; i < Q.length; i++) for (let j = i; j < Q.length; j++) {
      best = Math.min(best, toSegment(p, Q[i], Q[j]));
    }
  }
  return best;
}

/**
 * The segment of w·x + b = 0 inside the box [x0, x1] × [y0, y1], as [[xa, ya], [xb, yb]], ordered
 * so that turning from a to b by 90° to the left points to the positive side. null if it misses.
 */
export function clip(w, b, [x0, x1, y0, y1] = [0, 1, 0, 1]) {
  if (Math.abs(w[0]) < EPS && Math.abs(w[1]) < EPS) return null;
  const hits = [];
  const add = (x, y) => {
    if (x < x0 - EPS || x > x1 + EPS || y < y0 - EPS || y > y1 + EPS) return;
    if (!hits.some((h) => Math.abs(h[0] - x) < 1e-7 && Math.abs(h[1] - y) < 1e-7)) hits.push([x, y]);
  };
  if (Math.abs(w[1]) > EPS) { add(x0, -(w[0] * x0 + b) / w[1]); add(x1, -(w[0] * x1 + b) / w[1]); }
  if (Math.abs(w[0]) > EPS) { add(-(w[1] * y0 + b) / w[0], y0); add(-(w[1] * y1 + b) / w[0], y1); }
  if (hits.length < 2) return null;
  // farthest pair (a corner can be hit twice)
  let [a, c] = [hits[0], hits[1]], far = 0;
  for (const p of hits) for (const q of hits) {
    const dd = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
    if (dd > far) { far = dd; a = p; c = q; }
  }
  // order: the left normal of (c − a) is (−dy, dx); it should agree with w
  const dir = sub(c, a);
  return dot([-dir[1], dir[0]], w) >= 0 ? [a, c] : [c, a];
}
