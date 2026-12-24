// widgets/pixels/marks.js · pen marks on top of a painted grid: "this square, right now".
// v0.1 · 24DEC2026 · Flame Johnson (batch 3, for Toys 7.1 and 7.2)
//
// Practical: call after paint.js's paintGrid, with the same `cell` size:
//   outlineCells(canvas, [{ c, r, color, width, dash }], { cell })
// draws a square outline round each listed cell (the pixel a Hopfield network is checking, the
// pixel a learner tapped). Colours default to the notebook's orange; `dash` draws a dashed green
// annotation instead. Nothing is cleared first, so marks stack on the painted picture.
//
// Philosophical: when a network does one thing at a time, the picture should say which thing.
// A moving square is the cheapest honest animation there is.

export function outlineCells(canvas, marks, { cell = 16 } = {}) {
  const ctx = canvas.getContext("2d");
  for (const { c, r, color = "#cf690f", width = 3, dash = false } of marks) {
    if (c < 0 || r < 0) continue;
    ctx.save();
    ctx.strokeStyle = dash ? "#47993a" : color;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash([4, 3]);
    const inset = width / 2 + 0.5;
    ctx.strokeRect(c * cell + inset, r * cell + inset, cell - 2 * inset + 1, cell - 2 * inset + 1);
    ctx.restore();
  }
  return canvas;
}
