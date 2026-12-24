// search.js · every hill walked from its paw print, and from a grid of starts, by both walkers. The
// page's claims come from here.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: paw-print walks for the tour; on the kittens' bowl, Newton from 81 starts (every one
// lands in one step); on the soft valley, which starts Newton survives, against the threshold
// 1.0886 (where sinh(2x) = 4x, worked out below); on the double dip, where Newton ends from starts
// inside and outside the dome-shaped band. Tests check each against the page's words.
// Philosophical: "from anywhere" and "from too far out" are claims about every start, so we tried a
// grid of them rather than the one start the tour uses.

import { HILLS, BOWL, hillOf, walkPair, runOut, stopped, notesFor, SIZES, cost, DRIVE } from "./world.js";

const grid = (h, n = 9) => {
  const { x: [x0, x1], y: [y0, y1] } = h.window, out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push([x0 + (x1 - x0) * (0.06 + (0.88 * i) / (n - 1)), y0 + (y1 - y0) * (0.06 + (0.88 * j) / (n - 1))]);
  return out;
};
const ends = (key, start, opts) => { const p = walkPair(key, start, opts); runOut(p.newton); runOut(p.gd); return p; };

// The soft valley's overshoot line: Newton maps x to x − sinh(2x)/2, which flips x's sign; it heads
// home when |x − sinh(2x)/2| < |x|, i.e. below the x where sinh(2x) = 4x. Found by bisection.
export function overshootLine() {
  let lo = 0.5, hi = 2;
  for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (Math.sinh(2 * m) > 4 * m) hi = m; else lo = m; }
  return (lo + hi) / 2;
}

let cached = null;
export function search() {
  if (cached) return cached;
  const paw = {};
  for (const h of HILLS) {
    const p = ends(h.key, h.start), s = ends(h.key, h.start, { saddleFree: true });
    paw[h.key] = {
      newton: { status: p.newton.status, steps: p.newton.t, arrivedAt: p.newton.arrivedAt, stopped: stopped(p.newton), at: p.newton.at },
      gd: { status: p.gd.status, steps: p.gd.t, arrivedAt: p.gd.arrivedAt, at: p.gd.at },
      saddleFree: { status: s.newton.status, steps: s.newton.t, arrivedAt: s.newton.arrivedAt, stopped: stopped(s.newton), at: s.newton.at },
      notes: notesFor(h.key, p),
    };
  }
  // the bowl: Newton from everywhere
  const bowlStarts = grid(BOWL).filter((s) => BOWL.loss(s) > BOWL.ring);
  const bowlLeaps = bowlStarts.filter((s) => ends("bowl", s).newton.arrivedAt === 1).length;
  // the soft valley: survive or overshoot, by distance from the middle
  const soft = hillOf("soft"), line = overshootLine();
  const softStarts = grid(soft).map((s) => { const p = ends("soft", s); return { start: s, flew: p.newton.status === "flew", gdHome: p.gd.status === "arrived" }; });
  const softMatches = softStarts.filter(({ start: [x, y], flew }) => flew === (Math.abs(x) > line || Math.abs(y) > line)).length;
  // the double dip: starts in the middle of the dome band (|y| up to 0.35, never exactly on the line
  // through the pass, where the slope itself points at the pass) and starts outside the band
  const dip = hillOf("dip");
  const inner = [];
  for (const x of [-1.5, -0.75, 0.3, 1, 1.7]) for (const y of [0.05, 0.15, 0.25, 0.35]) for (const sy of [1, -1]) inner.push([x, sy * y]);
  const dipEnds = (s) => { const p = ends("dip", s), f = ends("dip", s, { saddleFree: true }); return { onPass: stopped(p.newton) && Math.hypot(...p.newton.at) < 0.05, newton: p.newton.status, gd: p.gd.status, saddleFree: f.newton.status }; };
  const innerEnds = inner.map(dipEnds);
  const outside = grid(dip).filter(([, y]) => Math.abs(y) > 0.6).map(dipEnds);
  cached = {
    paw,
    bowl: { starts: bowlStarts.length, leaps: bowlLeaps },
    soft: { line, starts: softStarts.length, matches: softMatches, flew: softStarts.filter((x) => x.flew).length, gdHome: softStarts.filter((x) => x.gdHome).length },
    dip: {
      inner: innerEnds.length, innerPass: innerEnds.filter((d) => d.onPass).length,
      innerGdHome: innerEnds.filter((d) => d.gd === "arrived").length, innerFixed: innerEnds.filter((d) => d.saddleFree === "arrived").length,
      outside: outside.length, outsideDip: outside.filter((d) => d.newton === "arrived").length,
      band: 1 / Math.sqrt(3),
    },
    sizes: SIZES.map((d) => ({ d, ...cost(d) })),
    firstTooBig: SIZES.find((d) => cost(d).bytes > DRIVE),
  };
  return cached;
}
