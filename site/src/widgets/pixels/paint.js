// widgets/pixels/paint.js · show a grid of numbers as squares of ink on a canvas.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: paintGrid(canvas, grid, opts) fills the canvas with one square per cell.
//   opts.max      the value that means full ink (1 for a drawing, 16 for UCI counts)
//   opts.signed   colour negatives cool and positives warm (weights, filters, differences)
//   opts.gamma    below 1 lifts faint values so small patterns show (alpha = (|v| / max) ^ gamma)
//   opts.numbers  write each cell's value in it (the "64 numbers" view), rounded
//   opts.lines    thin lines between cells; opts.major: a heavier line every n cells
//   opts.cell     pixels per cell inside the canvas (it's then scaled by CSS)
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
        // white on dark squares, purple on pale ones, so every number stays readable
        ctx.fillStyle = Math.abs(x) / max > 0.55 ? "#fff" : "rgba(74,8,115,0.78)";
        ctx.fillText(String(Math.round(x)), c * cell + cell / 2 + 0.5, r * cell + cell / 2 + 1);
      }
    }
  }
  return canvas;
}
