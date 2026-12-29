// ladder.js · the graph widget's deep view: a tall stack laid on its side, and the learning signal at every layer.
// v0.2 · 29DEC2026 · Flame Johnson (polish) (v0.2: the picked layer's dashed column breaks where it would run
//   through a value written on the chart, so "1 in 2.87 million" under the clue (Toy 4.5) or "1 in 3.67 billion"
//   (Toy 4.2) stays readable with layer 2 or 3 picked; nothing else moves)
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
// Beads glow green by the first series' size (gone below a trillionth), orange once it passes 10.
// Sizes are plotted by their magnitude; a negative signal is drawn where its size is, and the toy's words
// give its sign. Exactly zero sits on the floor as a cross ("exactly 0" in the words); a size too small for
// the chart (but not zero) sits on the floor as a down-triangle; bigger than the top sits on the ceiling as an
// up-triangle ("off the chart"). The picked bead's value is written beside its dot.
// createBendSketch(svg) draws one layer's bend (S or ReLU) with a dot at its total and the slope there, for
// "where does this total sit on the S?" (v0.2, after the outside reviews of Toy 4.2).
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

    // the picked layer: a faint column from the bead up through the chart (drawn once the notes are written,
    // so it can step around them; see the end of draw)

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
        } else if (Math.abs(v) < floor) {
          const y = S.y1;
          el("path", { d: `M${x - 4} ${y - 4} L${x} ${y + 3} L${x + 4} ${y - 4} z`, class: "ld-under" }, g);
        } else {
          // a negative signal (a nudge there moves the top the other way) is a hollow dot at its size
          el("circle", { cx: x, cy: yOf(v), r: Math.max(2, Math.min(4, r * 0.55)), class: v < 0 ? "ld-dot neg" : "ld-dot" }, g);
        }
      });
      // the size that reaches the clue, said in words beside the first point
      const v0 = s.signal[0];
      const y0 = v0 === 0 ? S.y1 : yOf(v0);
      // beside the first point, on the side away from the line: below it if the line climbs, above if it falls
      const climbs = s.signal.length > 1 && Math.abs(s.signal[1]) > Math.abs(v0);
      const t = el("text", { x: xOf(0) + 8, y: y0 + (climbs ? 17 : -9) + (si === 1 ? (climbs ? 14 : -14) : 0), class: `ld-note ${s.cls || ""}` }, gNotes);
      t.textContent = Math.abs(v0) > top ? "off the chart" : sizeWords(v0);
      // the picked bead's own value, beside its dot (the first series only, to keep it readable)
      if (si === 0 && picked !== null && picked > 1 && picked <= n) { // beside the clue, the inspector says it
        const vp = s.signal[picked], yp = vp === 0 ? S.y1 : yOf(vp);
        const right = picked < n * 0.6, low = picked <= Math.max(1, n * 0.2); // near the clue: below the dot, clear of its note
        const tp = el("text", { x: xOf(picked) + (right ? 7 : -7), y: yp + (low ? 18 : -8), "text-anchor": right ? "start" : "end", class: "ld-pv" }, gNotes);
        tp.textContent = sizeWords(vp);
      }
    });

    // The picked column, broken where it would cross a written value: a value under the clue runs to the right
    // across the first few layers, and the dashes through its letters made it hard to read. The column stops a
    // little above the words and starts again below them. A hidden chart measures nothing and draws it whole.
    if (picked !== null && picked >= 0 && picked <= n) {
      const x = xOf(picked);
      let segs = [[S.y0, S.beadY]];
      for (const t of gNotes.querySelectorAll("text")) {
        const b = t.getBBox();
        if (!b.width || x < b.x - 3 || x > b.x + b.width + 3) continue;
        const [lo, hi] = [b.y - 2, b.y + b.height + 2];
        segs = segs.flatMap(([a, z]) => [[a, Math.min(z, lo)], [Math.max(a, hi), z]]).filter(([a, z]) => z - a > 1);
      }
      for (const [a, z] of segs) el("line", { x1: x, x2: x, y1: a, y2: z, class: "ld-col" }, gPick);
    }

    // the beads: the clue, then each layer; the first series' signal sets how brightly each one glows
    const main = series[0]?.signal || [];
    for (let i = 0; i <= n; i++) {
      const x = xOf(i), v = Math.abs(main[i] ?? 0);
      const g = el("g", { class: `ld-bead${i === 0 ? " clue" : ""}${i === picked ? " picked" : ""}${v > 10 ? " hot" : ""}`, "data-i": i }, gBeads);
      el("circle", { cx: x, cy: S.beadY, r: r + 4, class: "hit" }, g);
      el("circle", { cx: x, cy: S.beadY, r, class: "bead" }, g);
      // glow: full at 1 or more, gone below a trillionth, by equal steps of the scale between
      const glow = v === 0 ? 0 : Math.max(0, Math.min(1, (Math.log10(v) + 12) / 12));
      if (glow > 0) el("circle", { cx: x, cy: S.beadY, r: Math.max(1.2, r - 2), class: "glow", style: `opacity:${glow.toFixed(2)}` }, g);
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

// One layer's bend, up close: the curve from a total of −8 to 8, the layer's total marked, and a short
// tangent showing the slope there (steep in the S's middle, nearly flat at its ends; ReLU's 0 or 1).
export function createBendSketch(svg) {
  const W = 220, H = 110, x0 = 10, x1 = 210, y0 = 12, y1 = 92, lo = -8, hi = 8;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("bs");
  const xOf = (z) => x0 + ((Math.max(lo, Math.min(hi, z)) - lo) / (hi - lo)) * (x1 - x0);
  return {
    draw({ bend, total }) {
      svg.replaceChildren();
      const f = bend === "S" ? (z) => 1 / (1 + Math.exp(-z)) : (z) => Math.max(0, z);
      const d = bend === "S" ? (z) => f(z) * (1 - f(z)) : (z) => (z > 0 ? 1 : 0);
      const ymax = bend === "S" ? 1 : hi;
      const yOf = (a) => y1 - (Math.max(0, Math.min(ymax, a)) / ymax) * (y1 - y0);
      el("line", { x1: x0, x2: x1, y1, y2: y1, class: "bs-axis" }, svg);
      el("line", { x1: xOf(0), x2: xOf(0), y1: y0 - 4, y2: y1 + 4, class: "bs-axis" }, svg);
      let path = "";
      for (let i = 0; i <= 80; i++) { const z = lo + (i / 80) * (hi - lo); path += `${i ? "L" : "M"}${xOf(z).toFixed(1)} ${yOf(f(z)).toFixed(1)} `; }
      el("path", { d: path.trim(), class: "bs-curve" }, svg);
      const z = total, x = xOf(z), y = yOf(f(z));
      // the tangent: slope in the chart's own units, drawn 26 px each way along the curve's direction
      const sx = (x1 - x0) / (hi - lo), sy = (y1 - y0) / ymax, m = d(z) * sy / sx, len = 26 / Math.hypot(1, m);
      el("line", { x1: x - len, x2: x + len, y1: y + m * len, y2: y - m * len, class: "bs-tan" }, svg);
      el("circle", { cx: x, cy: y, r: 4.5, class: "bs-dot" }, svg);
      const t = el("text", { x: x0, y: H - 4, class: "bs-lab" }, svg); t.textContent = "total \u22128";
      const u = el("text", { x: x1, y: H - 4, "text-anchor": "end", class: "bs-lab" }, svg); u.textContent = "+8";
      const v = el("text", { x: xOf(0), y: H - 4, "text-anchor": "middle", class: "bs-lab" }, svg); v.textContent = "0";
      if (Math.abs(z) > hi) { const w = el("text", { x: z > 0 ? x1 : x0, y: y0 + 4, "text-anchor": z > 0 ? "end" : "start", class: "bs-lab" }, svg); w.textContent = "off this sketch \u2192"; if (z < 0) w.textContent = "\u2190 off this sketch"; }
      svg.setAttribute("aria-label", `${bend === "S" ? "The S curve" : "ReLU"}, with this layer's total marked at ${z.toFixed(2)}, where the slope is ${d(z).toPrecision(3)}.`);
    },
  };
}

// The roads, sorted by length (Toy 4.5): one bar for every count of layers a road passes through, 0 (the skips
// alone) to the stack's depth (every layer), its height the signal all those roads carry together (chain.js
// roadsByLength). Heights are to scale, so roads that carry a millionth are as flat as they should look; the
// first bars and the last get their sizes in words.
export function createRoadBars(svg) {
  const W = 340, H = 150, x0 = 10, x1 = 330, base = 104, top = 22;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("rb");
  return {
    draw({ share }) {
      svg.replaceChildren();
      const n = share.length - 1, big = Math.max(...share.map(Math.abs)) || 1;
      const neg = share.some((v) => v < 0);
      const zero = neg ? (top + base) / 2 + 10 : base, scale = (neg ? zero - top : base - top) / big;
      const gap = (x1 - x0) / (n + 1), bw = Math.max(2, gap * 0.7);
      el("line", { x1: x0, x2: x1, y1: zero, y2: zero, class: "rb-axis" }, svg);
      share.forEach((v, j) => {
        const x = x0 + j * gap + (gap - bw) / 2, h = Math.abs(v) * scale;
        el("rect", { x: x.toFixed(1), y: (v >= 0 ? zero - h : zero).toFixed(1), width: bw.toFixed(1), height: Math.max(0.6, h).toFixed(1), class: `rb-bar${j === 0 ? " skips" : ""}${v < 0 ? " neg" : ""}` }, svg);
        if (j <= 1 || j === n) {
          const t = el("text", { x: (x + bw / 2).toFixed(1), y: (v >= 0 ? zero - h - 5 : zero + h + 12).toFixed(1), "text-anchor": j === n && n > 1 ? "end" : "middle", class: "rb-v" }, svg);
          t.textContent = sizeWords(v);
        }
      });
      const lab = (x, txt, anchor) => { const t = el("text", { x, y: H - 22, "text-anchor": anchor, class: "rb-l" }, svg); t.textContent = txt; };
      lab(x0, "skips only", "start");
      lab(x1, n === 1 ? "through the layer" : `through all ${n}`, "end");
      const c = el("text", { x: (x0 + x1) / 2, y: H - 6, "text-anchor": "middle", class: "rb-c" }, svg);
      c.textContent = "roads that pass through more layers \u2192";
      svg.setAttribute("aria-label", `The signal at the clue, split by road length: the skips alone carry ${sizeWords(share[0])}; the road through all ${n} layers carries ${sizeWords(share[n])}.`);
    },
  };
}
