// sketch.js · the tape widget's tanh sketch: the S from -1 to 1, one step's total marked, the slope drawn there.
// v0.1 · 24DEC2026 · Flame Johnson (after GPT's review of Toy 8.3: "Show the curve with the selected step marked")
//
// Practical: createTanhSketch(svg).draw({ total }) draws tanh for totals from -4 to 4, a dot where this step's
// total sits, and a short green tangent whose tilt is the slope there (1 at the middle, nearly flat at the ends).
// The toy's own words say the numbers; the sketch's aria-label says them too.
//
// Philosophical: "the slope is 0.26" is a number; a dot sitting on the flat shoulder of an S is a reason. A learner
// who sees where the memory sits on the curve can predict the slope before reading it.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};

export function createTanhSketch(svg) {
  const W = 230, H = 112, x0 = 12, x1 = 218, y0 = 10, y1 = 92, lo = -4, hi = 4;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("tp-sketch");
  const xOf = (z) => x0 + ((Math.max(lo, Math.min(hi, z)) - lo) / (hi - lo)) * (x1 - x0);
  const yOf = (a) => y1 - ((a + 1) / 2) * (y1 - y0);
  return {
    draw({ total }) {
      svg.replaceChildren();
      el("line", { x1: x0, x2: x1, y1: yOf(0), y2: yOf(0), class: "tp-sk-axis" }, svg);
      el("line", { x1: xOf(0), x2: xOf(0), y1: y0 - 2, y2: y1 + 2, class: "tp-sk-axis" }, svg);
      let d = "";
      for (let i = 0; i <= 80; i++) { const z = lo + (i / 80) * (hi - lo); d += `${i ? "L" : "M"}${xOf(z).toFixed(1)} ${yOf(Math.tanh(z)).toFixed(1)} `; }
      el("path", { d: d.trim(), class: "tp-sk-curve" }, svg);
      const z = total, x = xOf(z), y = yOf(Math.tanh(z)), s = 1 - Math.tanh(z) ** 2;
      // the tangent, in the sketch's own units, 24 px each way along the curve's direction
      const m = s * ((y1 - y0) / 2) / ((x1 - x0) / (hi - lo)), len = 24 / Math.hypot(1, m);
      el("line", { x1: x - len, x2: x + len, y1: y + m * len, y2: y - m * len, class: "tp-sk-tan" }, svg);
      el("circle", { cx: x, cy: y, r: 4.5, class: "tp-sk-dot" }, svg);
      const lab = (tx, ty, t, anchor = "start") => { const e = el("text", { x: tx, y: ty, "text-anchor": anchor, class: "tp-sk-lab" }, svg); e.textContent = t; };
      lab(x0, H - 4, "total \u22124"); lab(x1, H - 4, "+4", "end"); lab(xOf(0), H - 4, "0", "middle");
      lab(xOf(0) + 4, y0 + 4, "1"); lab(xOf(0) + 4, y1, "\u22121");
      if (Math.abs(z) > hi) lab(z > 0 ? x1 : x0, yOf(0) - 6, z > 0 ? "off this sketch \u2192" : "\u2190 off this sketch", z > 0 ? "end" : "start");
      svg.setAttribute("aria-label", `The tanh curve, with this step's total marked at ${z.toFixed(2)}, where tanh is ${Math.tanh(z).toFixed(2)} and its slope is ${s.toPrecision(3)}.`);
    },
  };
}
