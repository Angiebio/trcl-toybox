// widgets/som/view.js · the self-organizing map widget's pictures: the map as squares, the map as
// a net over its data, and the schedule of reach and pull.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/som-v1/): the net carries its own legend (`legend`), since a phone hides captions.
//
// Practical: three views, each built once into a root element and redrawn with draw():
//
//   createColorMap(root, { side, onPick, caption })   a real <table>, side × side squares, each
//     .draw({ map, best, reach, picked, twists,       painted its color and holding its name as
//             showCodes })                             text (colors.js); an SVG laid over it marks
//                                                      the best match (solid orange box), the reach
//                                                      (dashed circle, radius in squares), the picked
//                                                      square (dashed green) and twists (a dark line
//                                                      from a crayon's best square to its runner-up).
//                                                      Tap a square, or focus the table and use the
//                                                      arrow keys, to pick one: onPick(i).
//   createNet(root, { side, data, axes, ariaLabel, legend })  the same map drawn the way Kohonen drew his:
//     .draw({ map, best, marked })                     each square a knot at two of its numbers
//                                                      (axes, e.g. red across and blue up), tied to
//                                                      its grid neighbors; the data as small dots in
//                                                      their own colors; `marked` data get a ring.
//   createSchedule(root, { schedule, maxReach, maxPull })  two small curves sharing one step axis:
//     .draw({ dials, total, t })                       the reach and the pull at every step, and a
//                                                      dot at step t.
//   paintThumb(canvas, map, side)                      a tiny picture of a map, for a shelf.
//
// Philosophical: the squares show what the map looks like; the net shows what it has done to
// itself. A twist is hard to name in the squares and impossible to miss in the net.

import { css, nameOf, codeOf, inkOn } from "./colors.js";

const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
function h(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== false && v !== null && v !== undefined) e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of kids) e.append(c);
  return e;
}
const f2 = (n) => (Math.round(n * 100) / 100).toString();

// ---------- the map as squares ----------
export function createColorMap(root, { side = 10, onPick, caption = "The map" } = {}) {
  if (!root) throw new Error("som: createColorMap needs a root element");
  root.classList.add("som-mapbox");
  root.replaceChildren();
  const table = h("table", { class: "som-map", tabindex: onPick ? "0" : null, "aria-describedby": root.dataset.help || null });
  table.append(h("caption", { class: "sr", text: caption }));
  const body = h("tbody");
  const cells = [];
  for (let r = 0; r < side; r++) {
    const tr = h("tr");
    for (let c = 0; c < side; c++) {
      const code = h("span", { class: "som-code", "aria-hidden": "true" });
      const name = h("span", { class: "sr" });
      const td = h("td", { "data-i": r * side + c }, [code, name]);
      tr.append(td);
      cells.push({ td, code, name, last: "", lastCode: "" });
    }
    body.append(tr);
  }
  table.append(body);
  const svg = el("svg", { class: "som-over", viewBox: `0 0 ${side} ${side}`, "aria-hidden": "true", preserveAspectRatio: "none" });
  const gTw = el("g", { class: "som-twists" }, svg);
  // every mark is drawn twice, a pale halo under a dark line, so it shows on any color
  const twin = (tag, cls, attrs) => {
    const g = el("g", { class: cls }, svg);
    el(tag, { ...attrs, class: "halo" }, g); el(tag, { ...attrs, class: "ink" }, g);
    return g;
  };
  const reachC = twin("circle", "som-reach", { r: 0, cx: 0, cy: 0 });
  const bestR = twin("rect", "som-best", { width: 1, height: 1, x: 0, y: 0 });
  const pickR = twin("rect", "som-picked", { width: 0.84, height: 0.84, x: 0.08, y: 0.08 });
  root.append(table, svg);

  let picked = 0;
  if (onPick) {
    table.addEventListener("click", (e) => {
      const td = e.target.closest?.("td[data-i]");
      if (td) onPick(Number(td.dataset.i));
    });
    table.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      if (!d) return;
      e.preventDefault();
      const r = Math.floor(picked / side) + d[0], c = (picked % side) + d[1];
      if (r < 0 || r >= side || c < 0 || c >= side) return;
      onPick(r * side + c);
    });
  }
  const place = (g, i) => {
    g.style.display = i == null || i < 0 ? "none" : "";
    if (i >= 0) g.setAttribute("transform", `translate(${i % side} ${Math.floor(i / side)})`);
  };

  function draw({ map, best = -1, reach = 0, picked: p = -1, twists = [], showCodes = false }) {
    picked = p < 0 ? picked : p;
    root.dataset.codes = String(showCodes);
    map.forEach((color, i) => {
      const cell = cells[i];
      cell.td.style.background = css(color);
      const nm = nameOf(color);
      if (nm !== cell.last) {
        cell.last = nm;
        cell.name.textContent = `${nm}.`;
        cell.code.textContent = codeOf(color);
      }
      const ink = inkOn(color);
      if (ink !== cell.lastCode) { cell.lastCode = ink; cell.td.style.color = ink; }
    });
    place(bestR, best);
    place(pickR, p);
    reachC.style.display = best >= 0 && reach > 0 ? "" : "none";
    if (best >= 0 && reach > 0) {
      for (const c of reachC.children) {
        c.setAttribute("cx", (best % side) + 0.5);
        c.setAttribute("cy", Math.floor(best / side) + 0.5);
        c.setAttribute("r", f2(reach));
      }
    }
    gTw.replaceChildren();
    const at = (i) => [(i % side) + 0.5, Math.floor(i / side) + 0.5];
    for (const cls of ["halo", "ink"]) {
      for (const [a, b] of twists) {
        const [x1, y1] = at(a), [x2, y2] = at(b);
        el("line", { x1, y1, x2, y2, class: cls }, gTw);
        el("circle", { cx: x1, cy: y1, r: 0.14, class: cls }, gTw);
        el("circle", { cx: x2, cy: y2, r: 0.14, class: cls }, gTw);
      }
    }
  }
  return { draw, table };
}

// ---------- the map as a net over its data ----------
const NW = 260, NP = 22;
export function createNet(root, { side = 10, data = [], axes = [0, 2], ariaLabel = "The map as a net", legend = "" } = {}) {
  if (!root) throw new Error("som: createNet needs a root element");
  root.classList.add("som-net");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${NW} ${NW}`, class: "som-net__svg", role: "img", "aria-label": ariaLabel }, root);
  const X = (v) => NP + v * (NW - 2 * NP), Y = (v) => NW - NP - v * (NW - 2 * NP);
  el("rect", { x: NP, y: NP, width: NW - 2 * NP, height: NW - 2 * NP, class: "frame" }, svg);
  const tx = el("text", { x: NW - NP, y: NW - 6, "text-anchor": "end", class: "ax" }, svg);
  tx.textContent = "more red \u2192";
  const ty = el("text", { x: 6, y: NP - 7, class: "ax" }, svg);
  ty.textContent = "\u2191 more blue";
  if (legend) { const lg = el("text", { x: NW - NP, y: NP - 7, "text-anchor": "end", class: "ax lg" }, svg); lg.textContent = legend; }
  const gData = el("g", { class: "data" }, svg);
  const dots = data.map((d) => el("circle", { cx: X(d[axes[0]]).toFixed(1), cy: Y(d[axes[1]]).toFixed(1), r: 2.4, fill: css(d) }, gData));
  const gLines = el("g", { class: "lines" }, svg);
  const lines = [];
  for (let i = 0; i < side * side; i++) {
    if (i % side < side - 1) lines.push([i, i + 1, el("line", {}, gLines)]);
    if (i + side < side * side) lines.push([i, i + side, el("line", {}, gLines)]);
  }
  const gKnots = el("g", { class: "knots" }, svg);
  const knots = Array.from({ length: side * side }, () => el("circle", { r: 2.6 }, gKnots));
  const bestK = el("circle", { class: "bestk", r: 6, cx: -20, cy: -20 }, svg);

  function draw({ map, best = -1, marked = [] }) {
    const px = map.map((c) => [X(c[axes[0]]), Y(c[axes[1]])]);
    for (const [a, b, ln] of lines) {
      ln.setAttribute("x1", px[a][0].toFixed(1)); ln.setAttribute("y1", px[a][1].toFixed(1));
      ln.setAttribute("x2", px[b][0].toFixed(1)); ln.setAttribute("y2", px[b][1].toFixed(1));
    }
    knots.forEach((k, i) => { k.setAttribute("cx", px[i][0].toFixed(1)); k.setAttribute("cy", px[i][1].toFixed(1)); k.setAttribute("fill", css(map[i])); });
    if (best >= 0) { bestK.setAttribute("cx", px[best][0].toFixed(1)); bestK.setAttribute("cy", px[best][1].toFixed(1)); }
    else { bestK.setAttribute("cx", -20); bestK.setAttribute("cy", -20); }
    const set = new Set(marked);
    dots.forEach((d, k) => d.classList.toggle("marked", set.has(k)));
  }
  return { draw, svg };
}

// ---------- the schedule ----------
const SW = 320, SH = 150, SL = 40, SR = 10;
export function createSchedule(root, { schedule, maxReach = 7, maxPull = 0.5, ariaLabel = "The reach and the pull at every step" } = {}) {
  if (!root) throw new Error("som: createSchedule needs a root element");
  if (typeof schedule !== "function") throw new Error("som: createSchedule needs a schedule(t, dials) function");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${SW} ${SH}`, role: "img", "aria-label": ariaLabel }, root);
  // two panels: reach on top (y 10..62), pull below (y 82..134); steps across
  const P = [{ top: 10, bot: 62, max: maxReach, key: "reach", label: "reach" }, { top: 80, bot: 132, max: maxPull, key: "pull", label: "pull" }];
  const parts = P.map((p) => {
    el("line", { x1: SL, x2: SW - SR, y1: p.bot, y2: p.bot, class: "axis" }, svg);
    el("line", { x1: SL, x2: SL, y1: p.top, y2: p.bot, class: "axis" }, svg);
    const lab = el("text", { x: SL - 4, y: p.top + 4, "text-anchor": "end" }, svg); lab.textContent = String(p.max);
    const zero = el("text", { x: SL - 4, y: p.bot, "text-anchor": "end" }, svg); zero.textContent = "0";
    const name = el("text", { x: SL + 6, y: p.top + 4, class: "nm" }, svg); name.textContent = p.label;
    return { ...p, path: el("path", { class: "curve" }, svg), dot: el("circle", { class: "dot", r: 4.5 }, svg) };
  });
  const xl = el("text", { x: SW - SR, y: SH - 2, "text-anchor": "end" }, svg);
  function draw({ dials, total, t = 0 }) {
    const x = (s) => SL + (s / total) * (SW - SL - SR);
    xl.textContent = `steps → ${total.toLocaleString("en-US")}`;
    for (const p of parts) {
      const y = (v) => p.bot - (v / p.max) * (p.bot - p.top);
      let d = "";
      const n = 300; // about one point per pixel, so the bend where ordering ends stays sharp
      for (let k = 0; k <= n; k++) {
        const s = Math.min(total - 1, Math.round((k / n) * total));
        d += `${k ? "L" : "M"}${x(s).toFixed(1)} ${y(schedule(s, dials)[p.key]).toFixed(1)}`;
      }
      p.path.setAttribute("d", d);
      const now = schedule(Math.min(t, total - 1), dials)[p.key];
      p.dot.setAttribute("cx", x(Math.min(t, total)).toFixed(1));
      p.dot.setAttribute("cy", y(now).toFixed(1));
    }
  }
  return { draw, svg };
}

/** A tiny picture of a map (for a shelf of maps). */
export function paintThumb(canvas, map, side = 10) {
  const ctx = canvas.getContext("2d");
  const s = canvas.width / side;
  map.forEach((c, i) => { ctx.fillStyle = css(c); ctx.fillRect((i % side) * s, Math.floor(i / side) * s, Math.ceil(s), Math.ceil(s)); });
}
