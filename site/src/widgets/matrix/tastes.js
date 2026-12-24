// widgets/matrix/tastes.js · the matrix widget's other pictures: every row and column as a point in
// the plane of its two hidden numbers, and a practice curve.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical:
//   createTasteMap(root, { range, ariaLabel })             an SVG square, the origin in the middle;
//     .draw({ rows: [{ label, vec }], cols: [...],         rows as purple dots, columns as orange
//             picked: [r, c] | null })                     squares, each labeled (labels nudged
//                                                          apart, widgets/words/map.js); the picked
//                                                          pair drawn as two arrows from the origin
//                                                          (their dot product is the guess)
//   createCurve(root, { ariaLabel })                      a small line chart of a miss per round,
//     .draw({ values, yardstick, extra })                  a dashed line for a yardstick and an
//                                                          optional dot (e.g. the envelope's miss)
// The axes carry no names on purpose: the two numbers have no fixed meaning (turn every point by the
// same angle and every dot product stays the same), so the picture can't promise one.
//
// Philosophical: a map of tastes tempts you to read it like a map of a country, with a north. This
// one has no north. That's not a flaw in the drawing; it's the lesson.

import { placeLabels } from "../words/map.js";

const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
const f1 = (n) => n.toFixed(1);
const S = 320, M = S / 2, E = 20;

export function createTasteMap(root, { range = 3, ariaLabel = "The hidden numbers as a map" } = {}) {
  if (!root) throw new Error("matrix: createTasteMap needs a root element");
  root.classList.add("mx-tastes");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${S} ${S}`, role: "img", "aria-label": ariaLabel }, root);
  const defs = el("defs", {}, svg);
  for (const [id, cls] of [["mx-ah-r", "ahr"], ["mx-ah-c", "ahc"]]) {
    const m = el("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0L10 5L0 10Z", class: cls }, m);
  }
  const toS = ([x, y]) => [M + (x / range) * (M - E), M - (y / range) * (M - E)];
  const g = el("g", {}, svg);
  for (let v = -Math.floor(range); v <= range; v++) {
    const [x] = toS([v, 0]), [, y] = toS([0, v]);
    el("line", { x1: f1(x), x2: f1(x), y1: E / 2, y2: S - E / 2, class: v === 0 ? "axis" : "tick" }, g);
    el("line", { y1: f1(y), y2: f1(y), x1: E / 2, x2: S - E / 2, class: v === 0 ? "axis" : "tick" }, g);
  }
  const layer = el("g", {}, svg);
  function draw({ rows = [], cols = [], picked = null }) {
    layer.replaceChildren();
    if (picked) {
      const [rx, ry] = toS(rows[picked[0]].vec), [cx, cy] = toS(cols[picked[1]].vec);
      el("line", { x1: M, y1: M, x2: f1(rx), y2: f1(ry), class: "arow", "marker-end": "url(#mx-ah-r)" }, layer);
      el("line", { x1: M, y1: M, x2: f1(cx), y2: f1(cy), class: "acol", "marker-end": "url(#mx-ah-c)" }, layer);
    }
    const items = [];
    rows.forEach((r, i) => {
      const [x, y] = toS(r.vec);
      el("circle", { cx: f1(x), cy: f1(y), r: picked && picked[0] === i ? 7 : 5.5, class: "prow" }, layer);
      items.push({ ax: x, ay: y, text: r.label, cls: "lrow", first: picked && picked[0] === i });
    });
    cols.forEach((c, j) => {
      const [x, y] = toS(c.vec), s = picked && picked[1] === j ? 6.5 : 5;
      el("rect", { x: f1(x - s), y: f1(y - s), width: f1(2 * s), height: f1(2 * s), class: "pcol" }, layer);
      items.push({ ax: x, ay: y, text: c.label, cls: "lcol", first: picked && picked[1] === j });
    });
    for (const l of placeLabels(items, { width: S, height: S })) {
      const t = el("text", { x: f1(l.x + 2), y: f1(l.y + 4.5), class: l.cls }, layer);
      t.textContent = l.text;
    }
  }
  return { draw, svg, toScreen: toS };
}

const CW = 320, CH = 130, CL = 36, CR = 10, CT = 10, CB = 22;
export function createCurve(root, { ariaLabel = "The miss after each round" } = {}) {
  if (!root) throw new Error("matrix: createCurve needs a root element");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${CW} ${CH}`, role: "img", "aria-label": ariaLabel }, root);
  el("line", { x1: CL, x2: CW - CR, y1: CH - CB, y2: CH - CB, class: "axis" }, svg);
  el("line", { x1: CL, x2: CL, y1: CT, y2: CH - CB, class: "axis" }, svg);
  const top = el("text", { x: CL - 4, y: CT + 4, "text-anchor": "end" }, svg);
  const zero = el("text", { x: CL - 4, y: CH - CB, "text-anchor": "end" }, svg); zero.textContent = "0";
  const xl = el("text", { x: CW - CR, y: CH - 4, "text-anchor": "end" }, svg);
  const yard = el("line", { class: "yard" }, svg);
  const yardT = el("text", { class: "yardt", "text-anchor": "end" }, svg);
  const path = el("path", { class: "curve" }, svg);
  const dot = el("circle", { class: "dot", r: 4.5 }, svg);
  const env = el("circle", { class: "envdot", r: 5 }, svg);
  function draw({ values, rounds, yardstick = null, extra = null }) {
    const hi = Math.max(1, Math.ceil(Math.max(...values, yardstick ?? 0, extra ?? 0)));
    top.textContent = String(hi);
    xl.textContent = `rounds \u2192 ${rounds}`;
    const x = (k) => CL + (k / Math.max(1, rounds)) * (CW - CL - CR);
    const y = (v) => CT + (1 - v / hi) * (CH - CT - CB);
    path.setAttribute("d", values.map((v, k) => `${k ? "L" : "M"}${f1(x(k))} ${f1(y(v))}`).join(""));
    dot.setAttribute("cx", f1(x(values.length - 1))); dot.setAttribute("cy", f1(y(values[values.length - 1])));
    const showY = yardstick != null;
    yard.style.display = yardT.style.display = showY ? "" : "none";
    if (showY) {
      yard.setAttribute("x1", CL); yard.setAttribute("x2", CW - CR); yard.setAttribute("y1", f1(y(yardstick))); yard.setAttribute("y2", f1(y(yardstick)));
      yardT.setAttribute("x", CW - CR); yardT.setAttribute("y", f1(y(yardstick) - 4)); yardT.textContent = "yardstick on the envelope";
    }
    env.style.display = extra != null ? "" : "none";
    if (extra != null) { env.setAttribute("cx", f1(x(values.length - 1))); env.setAttribute("cy", f1(y(extra))); }
  }
  return { draw, svg };
}
