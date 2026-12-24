// widgets/words/map.js · the words widget's map: every word as a point at the tip of its arrow.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: createWordMap(root, options) builds an SVG map with the origin in the middle and
// draws, on each draw(state):
//   - every word in `state.show` as a shape at its word arrow's tip (shape and colour from its
//     group; the model never sees groups, they're ours), labelled, with labels nudged apart so
//     they don't pile up (a short leader line when one had to move);
//   - optional faint trails (where each word has been), and hollow company (context) arrows;
//   - the picked word's arrow, and its nearest neighbours' arrows, drawn from the origin;
//   - the last nudge, if given: the word that moved (its move drawn `magnify` times longer, and
//     the page says so), the real neighbour's company arrow (green) and the random ones (orange).
// The view only ever zooms out (never in), smoothly, so drifting words don't jump.
//
//   const map = createWordMap(el, { vocab, groupOf, groups: { meal: { label, shape } }, onPick });
//   map.draw({ m, show: [0, 1, ...], picked: 3, near: [{ i, sim }], ctx: [5, 9],
//              trails: [[x, y], ...][], nudge: { w, c, randoms, move, magnify }, labels: "all" });
//   map.reset()   // zoom back to the starting view (a new random start)
//
// Philosophical: the honest picture of a word vector in two dimensions is an arrow from the
// middle. "Close" can mean two things here, the tips' distance or the arrows' angle, and the map
// draws arrows (not just dots) so a learner can see the one word2vec uses: the angle.

const NS = "http://www.w3.org/2000/svg";
const SIZE = 340, MID = SIZE / 2, EDGE = 18;   // viewBox and the margin kept clear of points
const CH = 7.8, LH = 15;                        // label character width and height (13px Courier)
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
const f1 = (n) => n.toFixed(1);

/** A shape centred at (x, y): circle, square, triangle or diamond, about r across. */
export function shapePath(shape, x, y, r) {
  if (shape === "square") { const s = r * 0.9; return `M${f1(x - s)} ${f1(y - s)}h${f1(2 * s)}v${f1(2 * s)}h${f1(-2 * s)}Z`; }
  if (shape === "triangle") { const s = r * 1.2; return `M${f1(x)} ${f1(y - s)}L${f1(x + s * 0.95)} ${f1(y + s * 0.65)}L${f1(x - s * 0.95)} ${f1(y + s * 0.65)}Z`; }
  if (shape === "diamond") { const s = r * 1.25; return `M${f1(x)} ${f1(y - s)}L${f1(x + s)} ${f1(y)}L${f1(x)} ${f1(y + s)}L${f1(x - s)} ${f1(y)}Z`; }
  return `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 0 ${f1(2 * r)} 0a${r} ${r} 0 1 0 ${f1(-2 * r)} 0Z`;
}

/** Place labels so none overlap: each tries its favourite spot (just right of its point), then
 *  spots a half-line further up or down, on the right or the left, nearest first. Labels are placed
 *  top to bottom, so a pile of words at one spot becomes a tidy column with leader lines. */
export function placeLabels(items, { width = SIZE, height = SIZE } = {}) {
  const placed = [], out = new Array(items.length);
  const hits = (a) => placed.some((p) => Math.min(a.x + a.w, p.x + p.w) - Math.max(a.x, p.x) > 0.5
    && Math.min(a.y + a.h / 2, p.y + p.h / 2) - Math.max(a.y - a.h / 2, p.y - p.h / 2) > 0.5);
  // items marked `first` get their favourite spot before anyone else; then top to bottom
  const order = items.map((_, k) => k).sort((a, b) => (items[b].first ? 1 : 0) - (items[a].first ? 1 : 0) || items[a].ay - items[b].ay || items[a].ax - items[b].ax);
  for (const k of order) {
    const it = items[k], w = it.text.length * CH + 4, h = LH;
    const at = (side, dy) => ({
      x: Math.max(2, Math.min(width - w - 2, side > 0 ? it.ax + 8 : it.ax - 8 - w)),
      y: Math.max(h / 2 + 2, Math.min(height - h / 2 - 2, it.ay - 6 + dy)), w, h,
    });
    let spot = null;
    for (let d = 0; d <= 60 && !spot; d++) {
      for (const dy of d ? [d * h * 0.5, -d * h * 0.5] : [0]) {
        for (const side of [1, -1]) { const c = at(side, dy); if (!hits(c)) { spot = c; break; } }
        if (spot) break;
      }
    }
    const l = { ...it, ...(spot || at(1, 0)) };
    placed.push(l);
    out[k] = l;
  }
  return out;
}

export function createWordMap(root, options) {
  if (!root) throw new Error("words: createWordMap needs a root element");
  const o = { labels: "all", magnify: 1, ariaLabel: "A map of the words", ...options };
  if (!Array.isArray(o.vocab) || typeof o.groupOf !== "function" || !o.groups) throw new Error("words: createWordMap needs vocab, groupOf and groups");
  let R = o.radius || 4, R0 = R; // world units from the middle to the edge; it only grows

  root.classList.add("wmap");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${SIZE} ${SIZE}`, class: "wmap__svg", role: "img", "aria-label": o.ariaLabel }, root);
  const gGrid = el("g", { class: "wmap__grid", "aria-hidden": "true" }, svg);
  const gTrail = el("g", { class: "wmap__trails", "aria-hidden": "true" }, svg);
  const gRay = el("g", { class: "wmap__rays", "aria-hidden": "true" }, svg);
  const gCtx = el("g", { class: "wmap__ctx", "aria-hidden": "true" }, svg);
  const gNudge = el("g", { class: "wmap__nudge", "aria-hidden": "true" }, svg);
  const gPts = el("g", { class: "wmap__pts" }, svg);
  const gLab = el("g", { class: "wmap__labels", "aria-hidden": "true" }, svg);
  const toS = ([x, y]) => [MID + (x / R) * (MID - EDGE), MID - (y / R) * (MID - EDGE)];

  function grid() {
    gGrid.replaceChildren();
    const step = R <= 5 ? 1 : R <= 10 ? 2 : 5;
    for (let r = step; r <= R + 1e-9; r += step) {
      const px = (r / R) * (MID - EDGE);
      el("circle", { cx: MID, cy: MID, r: f1(px), class: "ring" }, gGrid);
    }
    el("line", { x1: EDGE / 2, x2: SIZE - EDGE / 2, y1: MID, y2: MID, class: "axis" }, gGrid);
    el("line", { y1: EDGE / 2, y2: SIZE - EDGE / 2, x1: MID, x2: MID, class: "axis" }, gGrid);
    el("circle", { cx: MID, cy: MID, r: 3, class: "origin" }, gGrid);
    const t = el("text", { x: SIZE - EDGE / 2 - 2, y: MID - 5, "text-anchor": "end", class: "scale" }, gGrid);
    t.textContent = `ring = ${step}`;
  }

  // ---------- picking ----------
  svg.addEventListener("click", (e) => {
    const hit = e.target.closest?.("[data-word]");
    if (hit && o.onPick) o.onPick(Number(hit.dataset.word));
  });

  let last = null;
  function draw(state) {
    last = state;
    const { m, show = [], picked = -1, near = [], ctx = [], trails = null, nudge = null } = state;
    // zoom out (smoothly) if anything shown would fall off the edge; never zoom in
    let need = 0;
    for (const i of show) need = Math.max(need, Math.abs(m.word[i][0]), Math.abs(m.word[i][1]));
    for (const i of ctx) need = Math.max(need, Math.abs(m.ctx[i][0]), Math.abs(m.ctx[i][1]));
    if (need * 1.08 > R) R = Math.max(need * 1.08, R * 1.03); // nothing ever falls off the edge
    grid();

    gTrail.replaceChildren();
    if (trails) for (const i of show) {
      const t = trails[i];
      if (!t || t.length < 2) continue;
      el("polyline", { points: t.map((p) => toS(p).map(f1).join(",")).join(" "), class: `trail g-${o.groupOf(i)}` }, gTrail);
    }

    gRay.replaceChildren();
    const ray = (i, cls) => { const [x, y] = toS(m.word[i]); el("line", { x1: MID, y1: MID, x2: f1(x), y2: f1(y), class: cls }, gRay); };
    if (picked >= 0) { for (const n of near) ray(n.i, "ray near"); ray(picked, "ray picked"); }

    gCtx.replaceChildren();
    for (const i of ctx) {
      const [x, y] = toS(m.ctx[i]);
      el("line", { x1: MID, y1: MID, x2: f1(x), y2: f1(y), class: "ctx-ray" }, gCtx);
      el("path", { d: shapePath(o.groups[o.groupOf(i)]?.shape, x, y, 6), class: `ctx g-${o.groupOf(i)}` }, gCtx);
    }

    gNudge.replaceChildren();
    if (nudge) {
      const mark = (i, cls) => {
        const [x, y] = toS(m.ctx[i]);
        el("line", { x1: MID, y1: MID, x2: f1(x), y2: f1(y), class: `nudge-ray ${cls}` }, gNudge);
        el("circle", { cx: f1(x), cy: f1(y), r: 7, class: `nudge-ctx ${cls}` }, gNudge);
      };
      for (const r of nudge.randoms) mark(r, "push");
      mark(nudge.c, "pull");
      const to = toS(m.word[nudge.w]);
      const k = nudge.magnify || 1;
      const from = toS([m.word[nudge.w][0] - k * nudge.move[0], m.word[nudge.w][1] - k * nudge.move[1]]);
      el("line", { x1: f1(from[0]), y1: f1(from[1]), x2: f1(to[0]), y2: f1(to[1]), class: "move", "marker-end": "url(#wmap-head)" }, gNudge);
    }

    // points (in a stable order, picked last so it sits on top)
    gPts.replaceChildren();
    const order = [...show].sort((a, b) => (a === picked) - (b === picked));
    for (const i of order) {
      const [x, y] = toS(m.word[i]);
      const g = el("g", { class: `pt g-${o.groupOf(i)}${i === picked ? " picked" : ""}${near.some((n) => n.i === i) ? " near" : ""}${nudge && nudge.w === i ? " moved" : ""}`, "data-word": i }, gPts);
      el("circle", { cx: f1(x), cy: f1(y), r: 13, class: "hit" }, g);
      el("path", { d: shapePath(o.groups[o.groupOf(i)]?.shape, x, y, i === picked ? 7 : 5.5), class: "mark" }, g);
    }

    // labels: all of them, or only the picked word, its neighbours and the nudge's words
    gLab.replaceChildren();
    const labels = state.labels || o.labels;
    const named = new Set(labels === "all" ? show : [picked, ...near.map((n) => n.i), ...(nudge ? [nudge.w, nudge.c, ...nudge.randoms] : [])].filter((i) => i >= 0 && show.includes(i)));
    const items = [...named].map((i) => { const [ax, ay] = toS(m.word[i]); return { i, ax, ay, text: o.vocab[i] }; });
    for (const l of placeLabels(items)) {
      const moved = Math.hypot(l.x - (l.ax + 8), l.y - (l.ay - 6)) > 10;
      if (moved) el("line", { x1: f1(l.ax), y1: f1(l.ay), x2: f1(l.x < l.ax ? l.x + l.w : l.x), y2: f1(l.y), class: "leader" }, gLab);
      const t = el("text", { x: f1(l.x + 2), y: f1(l.y + 4.5), class: `lab g-${o.groupOf(l.i)}${l.i === picked ? " picked" : ""}` }, gLab);
      t.textContent = l.text;
    }
  }

  // an arrowhead for the nudge
  const defs = el("defs", {}, svg);
  const mk = el("marker", { id: "wmap-head", viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
  el("path", { d: "M0 0L10 5L0 10Z", class: "head" }, mk);

  return {
    draw,
    redraw() { if (last) draw(last); },
    reset() { R = R0; },
    get radius() { return R; },
    toScreen: toS,
  };
}
