// ensemble-model.js · the plane widget's adapter for a litter of kittens (Toy 5.6, bagging).
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//
// Practical: plane.js talks to a model through the small shape documented in models.js; this is one
// more adapter, in a file of its own so batch 3's builders don't edit the same lines. It never
// trains anything itself: the toy hands it a lone kitten and a litter (ensemble.js) and it draws
// them. Each kitten's verdicts are worked out once, when it arrives (study()): on the plane's 96 ×
// 96 wash grid, on the 61 × 61 grid plane.js samples for a border, on the practice notes and on
// the new things. After that, any litter size is a sum of little grids, so the map redraws at once.
//   view          "lone" or "litter": whose verdict is the wash, the border and the rings
//   size          how many of the litter vote (the first `size` kittens)
//   showMembers   each voting kitten's own border, faint
//   showLone      the lone kitten's border, dashed, over the litter's view
//   showFresh     the new things (small dots; a ring where the verdict in view is wrong)
//   showTruth     the real border (the world's circle), dotted
//   labels        [{ at, text }]: little labels (a kitten's handful: "×2" beside a note drawn twice)
//
// Philosophical: the map is honest about disagreement. Where the litter's wash is pale, the
// kittens are split; where it's deep, they agree. A single kitten can't show you that.

import { contour } from "./geometry.js";

export const WASH = 96;   // the plane's wash canvas (Plane.astro: width="96")
export const GRID = 60;   // plane.js samples model.score on a (GRID + 1)² grid for a curved border

/** Work out a kitten's verdicts everywhere the map will ask, once. */
export function study(k, { practice, fresh }) {
  const yes = new Uint8Array(WASH * WASH);
  for (let j = 0; j < WASH; j++) {
    for (let i = 0; i < WASH; i++) yes[j * WASH + i] = k.says([(i + 0.5) / WASH, 1 - (j + 0.5) / WASH]) ? 1 : 0;
  }
  const field = [];
  for (let j = 0; j <= GRID; j++) {
    const row = [];
    for (let i = 0; i <= GRID; i++) row.push(k.score([i / GRID, j / GRID]));
    field.push(row);
  }
  return {
    ...k,
    yes,
    yes61: field.map((row) => row.map((v) => (v > 0 ? 1 : 0))),
    segs: k.kind === "bendy" ? contour(field, GRID) : null,
    onPractice: practice.map((p) => (k.says(p.x) ? 1 : 0)),
    onFresh: fresh.map((p) => (k.says(p.x) ? 1 : 0)),
  };
}

/** A circle as a closed outline (the real border). */
const circle = ([cx, cy], r, n = 64) => Array.from({ length: n }, (_, t) => [cx + r * Math.cos((2 * Math.PI * t) / n), cy + r * Math.sin((2 * Math.PI * t) / n)]);

export function litterModel({ center, radius } = {}) {
  const m = {
    id: "litter",
    lone: null, kittens: [], fresh: [], practice: [],
    view: "lone", size: 25,
    showMembers: true, showLone: false, showFresh: false, showTruth: false,
    labels: [],
    focus: -1,
    speeds: { slow: 1, medium: 1, fast: 1 },
    cache: { n: -1, len: -1, V: null, V61: null },

    /** How many kittens vote right now (fewer than `size` while the litter is still learning). */
    get voting() { return Math.min(m.size, m.kittens.length); },
    /** The litter's vote grids for the current size, summed once and kept. */
    votes() {
      const n = m.voting, len = m.kittens.length;
      if (m.cache.n !== n || m.cache.len !== len || m.cache.first !== m.kittens[0]) {
        const V = new Uint16Array(WASH * WASH), V61 = Array.from({ length: GRID + 1 }, () => new Array(GRID + 1).fill(0));
        for (let k = 0; k < n; k++) {
          const g = m.kittens[k];
          for (let q = 0; q < V.length; q++) V[q] += g.yes[q];
          for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) V61[j][i] += g.yes61[j][i];
        }
        m.cache = { n, len, first: m.kittens[0], V, V61 };
      }
      return m.cache;
    },
    /** How many of the voting kittens say "toy" at x (worked out directly: the probe, a test). */
    votesAt: (x) => m.kittens.slice(0, m.voting).reduce((s, k) => s + (k.says(x) ? 1 : 0), 0),
    litterSays: (x) => 2 * m.votesAt(x) > m.voting,
    /** Whose verdict is in view, as a judge (x => true for "toy"). */
    judge() { return m.view === "litter" && m.voting > 0 ? m.litterSays : (x) => Boolean(m.lone && m.lone.says(x)); },

    // ---------- what plane.js asks ----------
    predict(x) {
      const i = Math.round(x[0] * WASH - 0.5), j = Math.round((1 - x[1]) * WASH - 0.5);
      const onWash = i >= 0 && i < WASH && j >= 0 && j < WASH && Math.abs((i + 0.5) / WASH - x[0]) < 1e-9 && Math.abs(1 - (j + 0.5) / WASH - x[1]) < 1e-9;
      if (m.view === "litter" && m.voting > 0) return 2 * (onWash ? m.votes().V[j * WASH + i] : m.votesAt(x)) > m.voting ? 1 : 0;
      if (!m.lone) return 0;
      return (onWash ? m.lone.yes[j * WASH + i] : m.lone.says(x)) ? 1 : 0;
    },
    sure(x) {
      if (m.view === "litter" && m.voting > 0) {
        const i = Math.round(x[0] * WASH - 0.5), j = Math.round((1 - x[1]) * WASH - 0.5);
        const v = i >= 0 && i < WASH && j >= 0 && j < WASH ? m.votes().V[j * WASH + i] : m.votesAt(x);
        return Math.abs((2 * v) / m.voting - 1); // all agree: deep; split down the middle: pale
      }
      return m.lone ? Math.min(1, Math.abs(m.lone.score(x)) * 2) : 0;
    },
    score(x) {
      const i = Math.round(x[0] * GRID), j = Math.round(x[1] * GRID);
      const onGrid = Math.abs(i / GRID - x[0]) < 1e-9 && Math.abs(j / GRID - x[1]) < 1e-9;
      if (m.view === "litter" && m.voting > 0) return (onGrid ? m.votes().V61[j][i] : m.votesAt(x)) / m.voting - 0.5;
      return m.lone ? m.lone.score(x) : -1;
    },
    overlays() {
      const out = [];
      if (m.showTruth) out.push({ kind: "poly", pts: circle(center, radius), cls: "truth" });
      if (m.showMembers && m.view === "litter") {
        for (const k of m.kittens.slice(0, m.voting)) {
          if (k.segs) out.push({ kind: "path", segs: k.segs, cls: "kitten" });
          else if (k.line) out.push({ kind: "line", w: k.line.w, b: k.line.b, cls: "kitten" });
        }
      }
      if (m.showLone && m.view === "litter" && m.lone) {
        if (m.lone.segs) out.push({ kind: "path", segs: m.lone.segs, cls: "lone" });
        else if (m.lone.line) out.push({ kind: "line", w: m.lone.line.w, b: m.lone.line.b, cls: "lone" });
      }
      if (m.showFresh) {
        const says = m.judge();
        for (const p of m.fresh) {
          out.push({ kind: "dot", at: p.x, r: 3.4, cls: `fresh c${p.c}` });
          if ((says(p.x) ? 1 : 0) !== p.c) out.push({ kind: "ring", at: p.x, r: 6.5, cls: "fresh-wrong" });
        }
      }
      for (const l of m.labels) out.push({ kind: "text", at: l.at, text: l.text, cls: "copies" });
      return out;
    },
    isWrong(p) { return (m.judge()(p.x) ? 1 : 0) !== p.c; },
    mistakes(points) { const says = m.judge(); return points.filter((p) => (says(p.x) ? 1 : 0) !== p.c).length; },
    summary(points) {
      const who = m.view === "litter" && m.voting > 0 ? `The litter of ${m.voting}` : "The lone kitten";
      return `${who} gets ${m.mistakes(points)} of ${points.length} notes wrong.`;
    },
    tick: () => ({ kind: "idle" }),
    done: () => true,
    reset() {},
    numbers: () => [],
  };
  return m;
}
