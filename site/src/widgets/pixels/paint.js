// widgets/pixels/paint.js · show a grid of numbers as squares of ink on a canvas.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, conv builder: opts.format, opts.outline, opts.hatch, and
//   NaN squares left as paper, for the Chapter 9 toys; every v0.1 call paints exactly as before)
//
// Practical: paintGrid(canvas, grid, opts) fills the canvas with one square per cell.
//   opts.max      the value that means full ink (1 for a drawing, 16 for UCI counts)
//   opts.signed   colour negatives cool and positives warm (weights, filters, differences)
//   opts.gamma    below 1 lifts faint values so small patterns show (alpha = (|v| / max) ^ gamma)
//   opts.numbers  write each cell's value in it (the "64 numbers" view), rounded
//   opts.lines    thin lines between cells; opts.major: a heavier line every n cells
//   opts.cell     pixels per cell inside the canvas (it's then scaled by CSS)
//   opts.format   how opts.numbers writes a value (default: rounded to a whole number)
//   opts.outline  boxes to draw over the cells: [{ c0, r0, c1, r1, color, width, dash }], corners
//                 inclusive, in cells (a filter's window, the map square it made)
//   opts.hatch    (c, r) => true (or "lines") to hatch a square in lilac (say, never looked at), or
//                 "dots" for a pale dotted square (say, pretend paper around the edge: padding)
//   A value that is NaN is left as plain paper with no number: "not worked out yet".
// The colours come from the lab notebook (global.css): purple ink on paper, the warm orange and
// cool lilac of Siggy's glow for signed values.
//
// Philosophical: the same numbers, three ways (a drawing, a coarse grid, a list), is the whole
// trick of this widget. A learner should be able to point at a square and say "that's a 9".

const INK = [74, 8, 115];     // --purple
const WARM = [245, 132, 31];  // --orange: Siggy's warm glow, a shade deeper to read on paper
const COOL = [140, 96, 224];  // a deeper lilac, for the same reason
const PAPER = "#fffdf8";

export function paintGrid(canvas, grid, {
  max = 1, signed = false, numbers = false, lines = true, major = 0, cell = 16, paper = PAPER, gamma = 1,
  format = (x) => String(Math.round(x)), outline = [], hatch = null,
} = {}) {
  const { cols, rows, v } = grid;
  const W = cols * cell + 1, H = rows * cell + 1;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = v[r * cols + c];
      const h = hatch ? hatch(c, r) : false;
      if (h === "dots") {
        // pretend paper: a pale square with a few pencil dots, there but not part of the picture
        ctx.fillStyle = "rgba(236,228,241,0.75)"; ctx.fillRect(c * cell + 0.5, r * cell + 0.5, cell, cell);
        ctx.fillStyle = "rgba(155,125,173,0.7)";
        const d = Math.max(1, cell / 10);
        for (const [fx, fy] of [[0.3, 0.3], [0.7, 0.7], [0.7, 0.3], [0.3, 0.7]]) ctx.fillRect(c * cell + fx * cell, r * cell + fy * cell, d, d);
      } else if (h) {
        // hatching: thin lilac diagonals, like a margin someone shaded in pencil
        ctx.save();
        ctx.beginPath(); ctx.rect(c * cell + 0.5, r * cell + 0.5, cell, cell); ctx.clip();
        ctx.fillStyle = "rgba(236,228,241,0.9)"; ctx.fillRect(c * cell + 0.5, r * cell + 0.5, cell, cell);
        ctx.strokeStyle = "rgba(155,125,173,0.55)"; ctx.lineWidth = 1;
        for (let d = -cell; d < cell; d += Math.max(4, cell / 4)) {
          ctx.beginPath(); ctx.moveTo(c * cell + d, r * cell + cell); ctx.lineTo(c * cell + d + cell, r * cell); ctx.stroke();
        }
        ctx.restore();
      }
      if (Number.isNaN(x)) continue;
      const a = Math.max(0, Math.min(1, Math.abs(x) / max)) ** gamma;
      if (a < 0.004) continue;
      const rgb = signed ? (x >= 0 ? WARM : COOL) : INK;
      ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${signed ? a : 0.08 + 0.92 * a})`;
      ctx.fillRect(c * cell + 0.5, r * cell + 0.5, cell, cell);
    }
  }
  if (lines) {
    ctx.lineWidth = 1;
    for (let i = 0; i <= Math.max(cols, rows); i++) {
      const strong = major && i % major === 0;
      ctx.strokeStyle = strong ? "rgba(74,8,115,0.38)" : "rgba(155,125,173,0.22)";
      if (i <= cols) { ctx.beginPath(); ctx.moveTo(i * cell + 0.5, 0); ctx.lineTo(i * cell + 0.5, H); ctx.stroke(); }
      if (i <= rows) { ctx.beginPath(); ctx.moveTo(0, i * cell + 0.5); ctx.lineTo(W, i * cell + 0.5); ctx.stroke(); }
    }
  }
  if (numbers) {
    ctx.font = `700 ${Math.round(cell * 0.42)}px "Courier New", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = v[r * cols + c];
        if (Number.isNaN(x)) continue;
        // white on dark squares, purple on pale ones, so every number stays readable
        ctx.fillStyle = Math.abs(x) / max > 0.55 ? "#fff" : "rgba(74,8,115,0.78)";
        ctx.fillText(format(x), c * cell + cell / 2 + 0.5, r * cell + cell / 2 + 1);
      }
    }
  }
  for (const b of outline) {
    // drawn last, on top of ink and numbers: the box is the thing the learner is following
    ctx.save();
    ctx.strokeStyle = b.color || "#cf690f";
    ctx.lineWidth = b.width || 3;
    if (b.dash) ctx.setLineDash(b.dash);
    const inset = ctx.lineWidth / 2;
    ctx.strokeRect(b.c0 * cell + 0.5 + inset, b.r0 * cell + 0.5 + inset, (b.c1 - b.c0 + 1) * cell - 2 * inset, (b.r1 - b.r0 + 1) * cell - 2 * inset);
    ctx.restore();
  }
  return canvas;
}
