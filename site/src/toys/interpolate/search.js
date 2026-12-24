// search.js · every number Toy 6.2's page states, computed rather than typed.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: search() fits the exact readings at every width on the slider (how shaky, how big the
// weights, how far off her real rhythm, how low it sags), measures what the Nudge button shows, sets
// the widest fits beside the one polynomial through all twelve dots (the curve very wide bumps head
// toward), and then looks at wobbly days: the page's day in detail, and 200 days for the averages.
// Cached: it runs once per build.
//
// Philosophical: "wide bumps make huge weights but a calm curve" is a claim about numbers, so here
// are the numbers, and the build fails if the world ever stops saying what the page says.

import { HOURS, WIDTHS, LEASHES, FEW, NUDGE, NUDGE_DOT, PAGE_DAY, RULES, exactDots, dayDots, fitFor, offBy, sag, SHAKY, DAY, RHYTHM, throughBest } from "./world.js";

let cache = null;
const biggest = (w) => Math.max(...w.map(Math.abs));

/** The one polynomial through all the dots (Lagrange's form; fine for twelve points in double precision). */
export function polyThrough(dots) {
  return (x) => dots.reduce((t, di, i) => {
    let p = di.y;
    dots.forEach((dj, j) => { if (j !== i) p *= (x - dj.x) / (di.x - dj.x); });
    return t + p;
  }, 0);
}
const GRID = Array.from({ length: 480 }, (_, i) => DAY[0] + ((i + 0.5) / 480) * (DAY[1] - DAY[0]));
const maxGap = (f, g) => Math.max(...GRID.map((x) => Math.abs(f(x) - g(x))));
// between the first and last dot only: outside them a polynomial is guessing (extrapolating)
const INSIDE = GRID.filter((x) => x >= HOURS[0] && x <= HOURS[HOURS.length - 1]);
const insideGap = (f, g) => Math.max(...INSIDE.map((x) => Math.abs(f(x) - g(x))));

/** Nudge one dot up a hair and see how far the weights and the curve move. */
export function nudge(dots, sigma) {
  const a = fitFor({ dots, sigma });
  const moved = dots.map((d, i) => (i === NUDGE_DOT ? { ...d, y: d.y + NUDGE } : d));
  const b = fitFor({ dots: moved, sigma });
  if (!a.ok || !b.ok) return null;
  return {
    sigma, weights: biggest(a.weights.map((w, j) => w - b.weights[j])), curve: maxGap(a.predict, b.predict), cond: a.cond,
  };
}

export function search({ days = 200 } = {}) {
  if (cache) return cache;
  const exact = exactDots();
  const table = WIDTHS.map((sigma) => {
    const m = fitFor({ dots: exact, sigma });
    return m.ok
      ? { sigma, ok: true, status: m.status, cond: m.cond, biggest: biggest(m.weights), off: offBy(m.predict), sag: sag(m.predict) }
      : { sigma, ok: false, status: m.status, cond: m.cond ?? Infinity };
  });
  const ok = table.filter((r) => r.ok);
  const picket = ok.filter((r) => r.sag < RULES.picket).map((r) => r.sigma);
  const hug = ok.filter((r) => r.status === "ok" && r.off < RULES.hug).map((r) => r.sigma);
  const best = ok.reduce((a, r) => (r.off < a.off ? r : a));
  const firstShaky = table.find((r) => r.status === "shaky");
  const firstRefused = table.find((r) => !r.ok);

  // the widest fits, beside the polynomial through all twelve dots
  const poly = polyThrough(exact);
  const polyOff = offBy(poly);
  // the same, but only between the first and last reading: outside them the polynomial is guessing
  const polyInside = Math.sqrt(INSIDE.reduce((a, x) => a + (poly(x) - RHYTHM(x)) ** 2, 0) / INSIDE.length);
  const toward = ok.filter((r) => r.sigma >= best.sigma).map((r) => ({ sigma: r.sigma, off: r.off, fromPoly: insideGap(fitFor({ dots: exact, sigma: r.sigma }).predict, poly) }));

  // the Nudge button, at the best width and at a shaky one
  const calm = nudge(exact, best.sigma), wild = nudge(exact, firstShaky.sigma);

  // wobbly days: the best a curve through every dot can do (at any width on the slider) against the
  // best a leash or a few bumps can do
  const dayStats = (d) => {
    const dots = dayDots(d);
    const interp = throughBest(dots);
    let smooth = { off: Infinity }, beat = 0, tried = 0;
    const consider = (f, setting) => {
      if (!f.ok) return;
      const o = offBy(f.predict);
      tried++;
      if (o < interp.off) beat++;
      if (o < smooth.off) smooth = { off: o, ...setting };
    };
    for (const sigma of WIDTHS) {
      for (const leash of LEASHES.slice(1)) consider(fitFor({ dots, sigma, leash }), { sigma, leash, mode: "every" });
      for (let count = FEW.min; count <= FEW.max; count++) consider(fitFor({ dots, mode: "few", count, sigma }), { sigma, count, mode: "few" });
    }
    return { day: d, interp, smooth, beat, tried };
  };
  const page = dayStats(PAGE_DAY);
  const many = Array.from({ length: days }, (_, i) => dayStats(i + 1));
  const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
  const wins = many.map((r) => r.interp.off - r.smooth.off).sort((a, b) => a - b);

  cache = {
    hours: HOURS, table, picket, hug, best, firstShaky, firstRefused, poly: { off: polyOff, inside: polyInside }, toward, calm, wild,
    page,
    days: { n: days, smoothWins: many.filter((r) => r.smooth.off < r.interp.off).length, interp: mean(many.map((r) => r.interp.off)), smooth: mean(many.map((r) => r.smooth.off)), medianWin: wins[Math.floor(days / 2)] },
  };
  return cache;
}
