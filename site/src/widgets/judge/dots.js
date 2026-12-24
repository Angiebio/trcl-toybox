// widgets/judge/dots.js · the judge widget's crowd: one dot per cat, lined up by test score, the
// healthy ones stacked above a line and the sick ones below it, and the cutoff between them.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: per-width packing; scores printed under the columns)
//
// Practical: createDots(svg, input, options) draws into an <svg> and wires a real
// <input type="range"> (min 0, max = number of levels, step 1) as the cutoff, so keys, touch and
// screen readers all work. The plot's columns line up with the slider's stops: the range thumb's
// centre travels from thumb/2 to width - thumb/2, and so do the column edges. Dragging on the
// plot itself moves the same slider (horizontal drags only, so a finger can still scroll the page).
//
//   const dots = createDots(svgEl, inputEl, {
//     levels: 13,          // how many score levels (columns)
//     perRow: 7,           // dots side by side in a column, or (width) => n to pack tighter on
//                          //   a phone, where the pinned stage has to stay short
//     rows: 32,            // the tallest stack to make room for, in rows, over every setting the
//                          //   toy allows, so the plot keeps one height as the crowd changes;
//                          //   or (perRow) => rows when perRow depends on the width
//     thumb: 24,           // the range thumb's width in px (global.css: 24)
//     labelled: false,     // true: leave a band under the columns for draw()'s labels
//     onCut: (cut) => {},  // the learner moved the cutoff (slider or plot)
//   });
//   dots.draw({ levels: [{ sick, healthy }, ...], cut, labels });   // redraws; no callback
//     labels (optional): one string per column, printed under it (the column's score); on a narrow
//     plot the leading zero is dropped (".67") so five columns' worth still fit
//
// Each dot's quadrant is a data attribute on its column group: data-sick (true/false) and
// data-flag (true/false). styles/widgets/judge.css colours them: caught, missed, false alarm,
// cleared. A cat's truth is also its side of the line, so the picture reads without colour.
//
// Philosophical: a percent is a story about a crowd; the dots are the crowd. When the line moves,
// real cats change box, one column at a time, and the counts in the matrix are just these dots
// added up. Natural frequencies, drawn.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
};

export function createDots(svg, input, options) {
  if (!svg || svg.namespaceURI !== NS) throw new Error("dots: createDots needs an <svg>");
  if (!input || input.type !== "range") throw new Error("dots: createDots needs a range input");
  const o = { perRow: 7, thumb: 24, onCut: null, labelled: false, ...options };
  if (!(o.levels > 0) || !o.rows) throw new Error("dots: levels and rows are required");
  const perRowAt = (w) => (typeof o.perRow === "function" ? o.perRow(w) : o.perRow);
  const rowsFor = (per) => (typeof o.rows === "function" ? o.rows(per) : o.rows);
  input.min = "0"; input.max = String(o.levels); input.step = "1";

  let last = null;   // the last thing drawn, for redraws on resize
  let width = 0;

  // ---------- geometry ----------
  function geo() {
    const W = Math.max(200, width);
    const x0 = o.thumb / 2, x1 = W - o.thumb / 2;
    const colW = (x1 - x0) / o.levels;
    const gap = Math.max(1, colW * 0.08);              // a sliver between columns
    const perRow = perRowAt(W), rows = rowsFor(perRow);
    const pitch = (colW - gap) / perRow;
    const band = o.labelled ? 13 : 0;                // room for the scores under the columns
    const H = Math.ceil(rows * pitch + 4) + band;
    return { W, H, x0, x1, colW, gap, pitch, perRow, rows, band, edge: (i) => x0 + i * colW };
  }

  // ---------- draw ----------
  const sameCrowd = (a, b) => a && b && a.length === b.length &&
    a.every((l, i) => l.sick === b[i].sick && l.healthy === b[i].healthy);
  let drawnWidth = -1;

  function draw({ levels, cut, labels = null }) {
    if (labels && labels.length !== o.levels) throw new Error("dots: one label per column, please");
    if (levels.length !== o.levels) throw new Error("dots: one level per column, please");
    if (!Number.isInteger(cut) || cut < 0 || cut > o.levels) throw new Error(`dots: no cutoff at ${cut}`);
    // Only the cutoff moved: re-flag the columns and move the line (a drag stays smooth).
    const sameLabels = !labels || (last && last.labels && labels.every((t, i) => t === last.labels[i]));
    if (last && drawnWidth === width && sameCrowd(last.levels, levels) && sameLabels) {
      last = { levels, cut, labels };
      const g = geo(), x = g.edge(cut);
      svg.querySelectorAll("[data-col]").forEach((c) => c.setAttribute("data-flag", String(Number(c.dataset.col) >= cut)));
      const rect = svg.querySelector(".jd-flagged"), line = svg.querySelector(".jd-cutline");
      rect.setAttribute("x", String(x)); rect.setAttribute("width", String(Math.max(0, g.x1 - x)));
      line.setAttribute("x1", String(x)); line.setAttribute("x2", String(x));
      input.value = String(cut);
      return;
    }
    last = { levels, cut, labels };
    drawnWidth = width;
    const g = geo();
    svg.setAttribute("viewBox", `0 0 ${g.W} ${g.H}`);
    svg.setAttribute("height", String(g.H));
    svg.replaceChildren();
    const rowsOf = (n) => Math.ceil(n / g.perRow);
    const upRows = Math.max(...levels.map((l) => rowsOf(l.healthy)));
    const downRows = Math.max(...levels.map((l) => rowsOf(l.sick)));
    if (upRows + downRows > g.rows) throw new Error(`dots: ${upRows + downRows} rows won't fit in ${g.rows}`);
    // the line between the healthy and the sick sits where the healthy stacks end
    const spare = g.rows - upRows - downRows;
    const axis = 2 + (upRows + spare / 2) * g.pitch;
    const r = Math.max(1, g.pitch * 0.4);

    const flagX = g.edge(cut);
    el("rect", { class: "jd-flagged", x: flagX, y: 0, width: Math.max(0, g.x1 - flagX), height: g.H - g.band }, svg);
    const cols = el("g", { class: "jd-cols" }, svg);
    levels.forEach((lv, i) => {
      const left = g.edge(i) + g.gap / 2;
      for (const [n, sick] of [[lv.healthy, false], [lv.sick, true]]) {
        const grp = el("g", { "data-col": i, "data-sick": sick, "data-flag": i >= cut }, cols);
        for (let k = 0; k < n; k++) {
          const row = Math.floor(k / g.perRow), c = k % g.perRow;
          const cx = left + (c + 0.5) * g.pitch;
          const cy = sick ? axis + (row + 0.5) * g.pitch + 1 : axis - (row + 0.5) * g.pitch - 1;
          el("circle", { cx: cx.toFixed(2), cy: cy.toFixed(2), r: r.toFixed(2) }, grp);
        }
      }
    });
    el("line", { class: "jd-axis", x1: g.x0, x2: g.x1, y1: axis, y2: axis }, svg);
    if (labels) {
      const narrow = g.colW < 32;
      const row = el("g", { class: "jd-collabels", "aria-hidden": "true" }, svg);
      labels.forEach((t, i) => {
        const txt = el("text", { x: (g.edge(i) + g.colW / 2).toFixed(1), y: g.H - 3, "text-anchor": "middle", "font-size": narrow ? 8 : 9.5 }, row);
        txt.textContent = narrow ? t.replace(/^0\./, ".") : t;
      });
    }
    el("line", { class: "jd-cutline", x1: flagX, x2: flagX, y1: 0, y2: g.H - g.band }, svg);
    input.value = String(cut);
  }

  // ---------- input ----------
  const moved = (cut) => { if (o.onCut) o.onCut(cut); };
  input.addEventListener("input", () => moved(Number(input.value)));
  // Drag on the plot: the nearest column edge becomes the cutoff.
  let dragging = false;
  const fromX = (clientX) => {
    const box = svg.getBoundingClientRect();
    const g = geo();
    const x = ((clientX - box.left) / box.width) * g.W;
    return Math.max(0, Math.min(o.levels, Math.round((x - g.x0) / g.colW)));
  };
  svg.addEventListener("pointerdown", (e) => {
    dragging = true;
    svg.setPointerCapture?.(e.pointerId);
    const c = fromX(e.clientX);
    if (String(c) !== input.value) { input.value = String(c); moved(c); }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const c = fromX(e.clientX);
    if (String(c) !== input.value) { input.value = String(c); moved(c); }
  });
  const stop = () => { dragging = false; };
  svg.addEventListener("pointerup", stop);
  svg.addEventListener("pointercancel", stop);

  // Re-lay out when the plot's width changes (a phone turning, a window resizing).
  const measure = () => {
    const w = Math.round(svg.parentElement.getBoundingClientRect().width);
    if (w && w !== width) { width = w; if (last) { const l = last; last = null; draw(l); } }
  };
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(measure).observe(svg.parentElement);
  measure();

  return { draw, get cut() { return Number(input.value); } };
}
