// ladder.js · the graph widget's deep view: a tall stack laid on its side, and the learning signal at every layer.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: createLadder(svg, opts) draws a stack of up to 30 one-neuron layers (chain.js) as a row of beads,
// the clue on the left and the top on the right, and above each bead the size of the signal there, on a scale
// where every gridline is a thousand times smaller than the one above it. draw(state) paints it.
//   opts   onPick(i)         a bead was tapped (i = 0 is the clue, i = depth the top); the toy's own slider is
//                            the keyboard way to the same thing, so beads are pointer-only
//          top, floor        the scale's ends (1e6 and 1e-21: a million down to a sextillionth)
//          narrowAt          below this width (px) the drawing switches to its phone shape
//   state  series  [{ key, label, signal: number[depth + 1], cls }]  one or two lines (plain, with skips)
//          picked  a bead index or null
// Sizes are plotted by their magnitude; a negative signal is drawn where its size is, and the toy's words
// give its sign. Exactly zero sits on the floor as a cross ("exactly 0" in the words); bigger than the top
// sits on the ceiling with an arrow ("off the chart").
//
// Philosophical: a fading signal is a story about multiplication, and multiplication is easiest to see on a
// scale where equal steps mean equal factors. A layer that keeps a quarter drops the line by the same height
// every time; the straight slope down IS the 0.25, layer after layer.

import { sizeWords } from "./words.js";

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
// gridlines every three powers of ten, named the way a person would say them
const LINES = [[6, "million"], [3, "thousand"], [0, "1"], [-3, "thousandth"], [-6, "millionth"], [-9, "billionth"],
  [-12, "trillionth"], [-15, "quadrillionth"], [-18, "quintillionth"], [-21, "sextillionth"]];

export function createLadder(svg, opts = {}) {
  const { onPick = () => {}, top = 1e6, floor = 1e-21, narrowAt = 520 } = opts;
  const SHAPES = {
    wide: { w: 560, h: 268, x0: 92, x1: 540, y0: 14, y1: 214, beadY: 236, lab: 11, every: 3 },
    narrow: { w: 340, h: 262, x0: 88, x1: 330, y0: 12, y1: 206, beadY: 228, lab: 10, every: 6 },
  };
  const lt = Math.log10(top), lf = Math.log10(floor);
  svg.classList.add("ld");
  let S = null, shape = null, last = null;

  const yOf = (v) => {
    const l = Math.min(lt, Math.max(lf, Math.log10(Math.abs(v))));
    return S.y0 + ((lt - l) / (lt - lf)) * (S.y1 - S.y0);
  };

  function build(name) {
    shape = name;
    S = SHAPES[name];
    svg.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`);
    svg.dataset.shape = name;
    svg.replaceChildren();
    const grid = el("g", { class: "ld-grid" }, svg);
    for (const [p, word] of LINES) {
      if (p > lt || p < lf || (S.every === 6 && p % 6 !== 0)) continue;
      const y = yOf(10 ** p);
      el("line", { x1: S.x0, x2: S.x1, y1: y, y2: y, class: p === 0 ? "one" : "" }, grid);
      const t = el("text", { x: S.x0 - 6, y: y + 3.5, "text-anchor": "end", "font-size": S.lab }, grid);
      t.textContent = word;
    }
    el("g", { class: "ld-pick" }, svg);
    el("g", { class: "ld-lines" }, svg);
    el("g", { class: "ld-beads" }, svg);
    el("g", { class: "ld-notes" }, svg);
  }

  function draw(state) {
    last = state;
    const { series = [], picked = null } = state;
    const n = series[0] ? series[0].signal.length - 1 : 0; // depth
    const xOf = (i) => (n === 0 ? (S.x0 + S.x1) / 2 : S.x0 + 8 + (i / n) * (S.x1 - S.x0 - 16));
    const gap = n ? (S.x1 - S.x0 - 16) / n : 40;
    const r = Math.max(2.6, Math.min(9, gap * 0.34));
    const [gPick, gLines, gBeads, gNotes] = ["ld-pick", "ld-lines", "ld-beads", "ld-notes"].map((c) => svg.querySelector(`.${c}`));
    gPick.replaceChildren(); gLines.replaceChildren(); gBeads.replaceChildren(); gNotes.replaceChildren();

    // the picked layer: a faint column from the bead up through the chart
    if (picked !== null && picked >= 0 && picked <= n) {
      const x = xOf(picked);
      el("line", { x1: x, x2: x, y1: S.y0, y2: S.beadY, class: "ld-col" }, gPick);
    }

    // one line per series, broken where the signal is exactly zero
    series.forEach((s, si) => {
      const g = el("g", { class: `ld-series ${s.cls || ""}`, "data-key": s.key }, gLines);
      let d = "", pen = false;
      s.signal.forEach((v, i) => {
        if (v === 0) { pen = false; return; }
        d += `${pen ? "L" : "M"}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)} `;
        pen = true;
      });
      if (d) el("path", { d: d.trim(), class: "ld-path" }, g);
      s.signal.forEach((v, i) => {
        const x = xOf(i);
        if (v === 0) {
          const y = S.y1, k = Math.max(3, r * 0.7);
          el("path", { d: `M${x - k} ${y - k} L${x + k} ${y + k} M${x - k} ${y + k} L${x + k} ${y - k}`, class: "ld-zero" }, g);
        } else if (Math.abs(v) > top) {
          const y = S.y0;
          el("path", { d: `M${x - 4} ${y + 4} L${x} ${y - 3} L${x + 4} ${y + 4} z`, class: "ld-over" }, g);
        } else {
          el("circle", { cx: x, cy: yOf(v), r: Math.max(2, Math.min(4, r * 0.55)), class: "ld-dot" }, g);
        }
      });
      // the size that reaches the clue, said in words beside the first point
      const v0 = s.signal[0];
      const y0 = v0 === 0 ? S.y1 : yOf(v0);
      // beside the first point, on the side away from the line: below it if the line climbs, above if it falls
      const climbs = s.signal.length > 1 && Math.abs(s.signal[1]) > Math.abs(v0);
      const t = el("text", { x: xOf(0) + 8, y: y0 + (climbs ? 17 : -9), class: "ld-note" }, gNotes);
      t.textContent = Math.abs(v0) > top ? "off the chart" : sizeWords(v0);
    });

    // the beads: the clue, then each layer; the first series' signal sets how brightly each one glows
    const main = series[0]?.signal || [];
    for (let i = 0; i <= n; i++) {
      const x = xOf(i), v = Math.abs(main[i] ?? 0);
      const g = el("g", { class: `ld-bead${i === 0 ? " clue" : ""}${i === picked ? " picked" : ""}${v > 1 ? " hot" : ""}`, "data-i": i }, gBeads);
      el("circle", { cx: x, cy: S.beadY, r: r + 4, class: "hit" }, g);
      el("circle", { cx: x, cy: S.beadY, r, class: "bead" }, g);
      // glow: full at 1 or more, gone below a trillionth, by equal steps of the scale between
      const glow = v === 0 ? 0 : Math.max(0, Math.min(1, (Math.log10(v) + 12) / 12));
      if (glow > 0 && i > 0) el("circle", { cx: x, cy: S.beadY, r: Math.max(1.2, r - 2), class: "glow", style: `opacity:${glow.toFixed(2)}` }, g);
      g.addEventListener("click", () => onPick(i));
      const label = i === 0 ? "clue" : i === n ? "top" : i % 5 === 0 && n > 6 ? String(i) : n <= 6 ? String(i) : "";
      if (label) {
        const t = el("text", { x, y: S.beadY + r + 13, "text-anchor": "middle", class: "ld-bl" }, g);
        t.textContent = label;
      }
    }
  }

  const want = () => ((svg.parentElement?.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  build(want());
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s === shape) return;
      build(s);
      if (last) draw(last);
    }).observe(svg.parentElement);
  }
  return { draw, get shape() { return shape; } };
}
