// claims.js · every number the "A Map That Sorts Itself" page states about many maps, worked out
// by training those maps with the toy's own code (som.js through world.js), map numbers 1 to 200.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: the page (at build time), the AI-helper guide and tests/som.test.js all call these,
// so a sentence like "only 2 of 200 came out tidy" can't drift from the code. Results are kept
// after the first call (one build trains each batch of maps once). About 6 ms a map.
//
// Philosophical: "usually" is a count. A toy about chance should say how many times it tried.

import { trainMap, verdict, DEFAULTS, TWIST_MIN, BOX } from "./world.js";
import { bestTwo, SIDE } from "./som.js";

export const MAPS = 200;
const memo = new Map();

/** Train maps 1..n with these dials; count tidy maps, twisted crayons and layouts. */
export function survey(dials, n = MAPS) {
  const key = `${dials.start}/${dials.order}/${n}`;
  if (memo.has(key)) return memo.get(key);
  const counts = [], layouts = new Map(), edgeOnly = [], gaps = [];
  let tidy = 0, laidOut = 0;
  for (let seed = 1; seed <= n; seed++) {
    const map = trainMap(seed, dials);
    const v = verdict(map);
    counts.push(v.count);
    if (v.tidy) tidy++;
    if (v.tidy && v.layoutOk) { laidOut++; layouts.set(v.key, (layouts.get(v.key) || 0) + 1); }
    // the textbook's stricter count: only squares sharing an edge are next door
    let e = 0, g = 0;
    for (const x of BOX) {
      const { best, second, gap } = bestTwo(map, x);
      const dr = Math.abs(Math.floor(best / SIDE) - Math.floor(second / SIDE)), dc = Math.abs((best % SIDE) - (second % SIDE));
      if (dr + dc !== 1) e++;
      g += gap * 255;
    }
    edgeOnly.push(e);
    gaps.push(g / BOX.length);
  }
  const sorted = [...counts].sort((a, b) => a - b);
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };
  const out = {
    n, dials: { ...dials }, tidy, laidOut,
    median: median(counts), min: sorted[0], max: sorted[sorted.length - 1],
    mean: counts.reduce((a, b) => a + b, 0) / counts.length,
    twistedMaps: counts.filter((c) => c >= TWIST_MIN).length,
    layouts: [...layouts.entries()].sort((a, b) => b[1] - a[1]),
    // the upper middle value: at least half the maps scored this many or more
    edgeOnlyMin: Math.min(...edgeOnly),
    edgeOnlyHalf: [...edgeOnly].sort((a, b) => a - b)[Math.floor(edgeOnly.length / 2)],
    gapMean: gaps.reduce((a, b) => a + b, 0) / gaps.length,
  };
  memo.set(key, out);
  return out;
}

/** The four batches the page talks about. */
export const atDefaults = () => survey(DEFAULTS);
export const hurried20 = () => survey({ start: DEFAULTS.start, order: 20 });
export const hurried10 = () => survey({ start: DEFAULTS.start, order: 10 });
export const startSmall = () => survey({ start: 1, order: DEFAULTS.order });

export const pct = (a, b) => Math.round((100 * a) / b);
