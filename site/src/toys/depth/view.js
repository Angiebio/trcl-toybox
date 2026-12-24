// view.js · Toy 4.1's drawings: the strip's answer as an exact zigzag, the paper strip with its
// creases, the fold as it happens, and the network that made it.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
//
// Practical: plain SVG, drawn from pieces.js lines ({ xs, ys }, exact corners), never from samples,
// so a 1,024-piece zigzag is drawn with all 1,024 pieces and its creases sit exactly at its corners.
//   createPlot(svg)            returns { draw({ main, faint, ghost, crease }) }; main/faint/ghost are
//                              lines (or polylines [[x, y], …] while a fold is moving)
//   foldFrame(line, s)         the fold at time s (0 to 1): first the part above the dashed line at
//                              ½ swings over it, like paper (its height follows a cosine, the shadow of
//                              a turning page), then everything stretches to twice its height. This is
//                              Telgarsky's own picture of a tent layer: "reflecting (or folding) the
//                              graph … and then rescaling by 2."
//   createNet(svg)             returns { draw({ mode, folds, on }) }: the deep stack (a column of two
//                              neurons per fold) or the wide layer (one column, a neuron per peg)
// Colors come from styles (depth.css) through class names, as in the curves widget.
//
// Philosophical: a picture of a zigzag that rounds its corners would be lying about the very thing
// the toy counts. Every corner drawn here is a corner the network really has.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
};

// ---------- the plot ----------
export const GEOM = { W: 360, H: 236, l: 36, r: 12, t: 22, b: 180, ribbon: [190, 204] };
const px = (x) => GEOM.l + x * (GEOM.W - GEOM.l - GEOM.r);
/** Where peg spot x sits across the plot, as a share of the SVG's width (for the HTML pegs). */
export const shareOf = (x) => px(x) / GEOM.W;

const pts = (line) => (Array.isArray(line) ? line : line.xs.map((x, i) => [x, line.ys[i]]));

/**
 * The answer axis: 0 to 1 for the exact zigzag and the wide layer, widened when a
 * jiggled line goes past either end (in quarter steps), so a line is never cut off (pure, tested).
 */
export function yRange(lines) {
  let lo = 0, hi = 1;
  for (const l of lines) for (const [, y] of pts(l)) { if (y < lo) lo = y; if (y > hi) hi = y; }
  return { lo: Math.floor(lo * 4 + 1e-9) / 4, hi: Math.ceil(hi * 4 - 1e-9) / 4 };
}
const fmtY = (y) => (y === 0.5 ? "½" : y === -0.5 ? "−½" : Number.isInteger(y) ? (y < 0 ? `−${-y}` : String(y)) : (y < 0 ? "−" : "") + Math.abs(y).toFixed(1));

export function createPlot(svg) {
  const { W, H, l, r, t, b, ribbon } = GEOM;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  let range = { lo: 0, hi: 1 };
  const py = (y) => b - ((y - range.lo) / (range.hi - range.lo)) * (b - t);
  const pathOf = (line) => pts(line).map(([x, y], i) => `${i ? "L" : "M"}${px(x).toFixed(2)} ${py(y).toFixed(2)}`).join("");
  const axes = el("g", { class: "dp-axes", "aria-hidden": "true" }, svg);
  function drawAxes() {
    axes.replaceChildren();
    const span = range.hi - range.lo, step = span > 3 ? 1 : 0.5;
    for (let y = Math.ceil(range.lo / step) * step; y <= range.hi + 1e-9; y += step) {
      el("line", { class: Math.abs(y) < 1e-9 ? "dp-zero" : "dp-grid", x1: l, x2: W - r, y1: py(y), y2: py(y) }, axes);
      el("text", { class: "dp-tick", x: l - 6, y: py(y) + 4, "text-anchor": "end" }, axes).textContent = fmtY(Math.round(y * 2) / 2);
    }
    for (const x of [0, 0.25, 0.5, 0.75, 1]) {
      el("line", { class: "dp-grid", x1: px(x), x2: px(x), y1: t, y2: b }, axes);
      el("text", { class: "dp-tick", x: px(x), y: H - 14, "text-anchor": "middle" }, axes).textContent = { 0: "0", 0.25: "¼", 0.5: "½", 0.75: "¾", 1: "1" }[x];
    }
    el("rect", { class: "dp-frame", x: l, y: t, width: W - l - r, height: b - t }, axes);
    el("text", { class: "dp-label", x: W - r, y: H - 2, "text-anchor": "end" }, axes).textContent = "spot on the strip \u2192";
    el("text", { class: "dp-label", x: l, y: t - 8 }, axes).textContent = range.lo < 0 || range.hi > 1 ? "answer \u2191 (the scale grew to fit)" : "answer \u2191";
  }
  drawAxes();
  const crease = el("line", { class: "dp-crease", x1: l, x2: W - r, "aria-hidden": "true" }, svg);
  const faint = el("path", { class: "dp-faint", "aria-hidden": "true" }, svg);
  const ghost = el("path", { class: "dp-ghost", "aria-hidden": "true" }, svg);
  const main = el("path", { class: "dp-main", "aria-hidden": "true" }, svg);
  // the paper strip, unfolded, with a crease at every corner of the main line
  const strip = el("g", { class: "dp-strip", "aria-hidden": "true" }, svg);
  el("rect", { class: "dp-paper", x: l, y: ribbon[0], width: W - l - r, height: ribbon[1] - ribbon[0] }, strip);
  const creases = el("path", { class: "dp-creases" }, strip);

  return {
    draw({ main: m, faint: f = null, ghost: g = null, crease: c = false, creaseAt = null, fit = false }) {
      // the fold's frames stay on the 0-to-1 scale (they never leave it); a jiggle may widen it
      const next = fit ? yRange([m, f, g].filter(Boolean)) : { lo: 0, hi: 1 };
      if (next.lo !== range.lo || next.hi !== range.hi) { range = next; drawAxes(); }
      main.setAttribute("d", m ? pathOf(m) : "");
      faint.setAttribute("d", f ? pathOf(f) : "");
      ghost.setAttribute("d", g ? pathOf(g) : "");
      crease.style.display = c ? "" : "none";
      crease.setAttribute("y1", py(0.5)); crease.setAttribute("y2", py(0.5));
      const xs = creaseAt || [];
      creases.setAttribute("d", xs.map((x) => `M${px(x).toFixed(2)} ${ribbon[0]}V${ribbon[1]}`).join(""));
    },
  };
}

/**
 * The fold at time s ∈ [0, 1], as a polyline: the line's corners plus the spots where it crosses
 * ½ (those become the new corners), so every frame is exact, not sampled.
 */
export function foldFrame(line, s) {
  const p = [];
  for (let i = 0; i < line.xs.length; i++) {
    const [x, y] = [line.xs[i], line.ys[i]];
    if (i > 0) {
      const [x0, y0] = [line.xs[i - 1], line.ys[i - 1]];
      if ((y0 - 0.5) * (y - 0.5) < 0) p.push([x0 + ((0.5 - y0) / (y - y0)) * (x - x0), 0.5]);
    }
    p.push([x, y]);
  }
  const swing = Math.min(1, s * 2), stretch = Math.max(0, s * 2 - 1);
  return p.map(([x, y]) => {
    const over = y > 0.5 ? 0.5 + (y - 0.5) * Math.cos(Math.PI * swing) : y; // the top half turns over
    return [x, over * (1 + stretch)]; // then everything stretches to twice its height
  });
}

// ---------- the network ----------
export function createNet(svg) {
  const W = 360, H = 150;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const g = el("g", {}, svg);
  return {
    draw({ mode, folds, on }) {
      g.replaceChildren();
      const cols = [];
      cols.push([{ kind: "in" }]);
      if (mode === "deep") for (let k = 0; k < folds; k++) cols.push([{ kind: "n" }, { kind: "n" }]);
      else cols.push(on.map((v) => ({ kind: v ? "n" : "off" })));
      cols.push([{ kind: "out" }]);
      const n = cols.length, x0 = 26, x1 = W - 26;
      const xs = cols.map((_, i) => (n === 1 ? W / 2 : x0 + (i * (x1 - x0)) / (n - 1)));
      const ys = (col) => {
        const m = col.length, top = 22, bot = H - 22;
        return col.map((_, j) => (m === 1 ? H / 2 : top + (j * (bot - top)) / (m - 1)));
      };
      const pos = cols.map((col, i) => ys(col).map((y) => [xs[i], y]));
      // the wires first, then the neurons on top
      for (let i = 1; i < n; i++) {
        for (const [a, pa] of pos[i - 1].entries()) for (const [bIdx, pb] of pos[i].entries()) {
          if (cols[i - 1][a].kind === "off" || cols[i][bIdx].kind === "off") continue;
          el("line", { class: "dn-wire", x1: pa[0], y1: pa[1], x2: pb[0], y2: pb[1] }, g);
        }
      }
      const r = Math.max(5, Math.min(11, (x1 - x0) / (n - 1) / 3.2));
      cols.forEach((col, i) => col.forEach((node, j) => {
        const [x, y] = pos[i][j];
        if (node.kind === "in" || node.kind === "out") {
          el("rect", { class: "dn-end", x: x - 9, y: y - 9, width: 18, height: 18 }, g);
          el("text", { class: "dn-end-t", x, y: y + 4, "text-anchor": "middle" }, g).textContent = node.kind === "in" ? "x" : "y";
        } else {
          el("circle", { class: node.kind === "off" ? "dn-off" : "dn-node", cx: x, cy: y, r: mode === "deep" ? r : 8 }, g);
          if (node.kind === "n") el("path", { class: "dn-bend", d: `M${x - r * 0.55} ${y + r * 0.25}H${x}L${x + r * 0.5} ${y - r * 0.4}` }, g);
        }
      }));
    },
  };
}
