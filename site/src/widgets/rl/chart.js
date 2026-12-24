// widgets/rl/chart.js · a small notebook line chart for the rl widget: missed treats over dips,
// moves per trip, pay per trip. Plain SVG, no library.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: drawLines(svg, { series, xMax, yMax, xLabel, yLabel, xTicks, yTicks })
//   series: [{ key, label, points: [[x, y], ...], dash? }]; each line gets class rl-line--<key>
//   (rl.css colours them) and a label at its right-hand end, nudged so labels never overlap.
// The chart draws into a fixed 320 × 190 viewBox and scales with its figure. yMax is rounded up
// to a friendly number. Empty series are skipped, so a chart can fill in as runs finish.
//
// Philosophical: a line is a summary of many moments. Labels sit on the lines themselves, not in
// a legend box, so nobody has to match colours to learn which kitten is which.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent.append(e);
  return e;
};
const BOX = { w: 320, h: 190, l: 40, r: 92, t: 12, b: 32 };

export function nice(v) {
  if (!(v > 0)) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}
const fmt = (v) => (v >= 1000 ? `${(v / 1000).toLocaleString("en-US")}k` : v.toLocaleString("en-US"));

export function drawLines(svg, { series, xMax, yMax, xLabel = "", yLabel = "", xTicks = 4, yTicks = 4 }) {
  svg.setAttribute("viewBox", `0 0 ${BOX.w} ${BOX.h}`);
  svg.replaceChildren();
  const top = nice(yMax);
  const X = (x) => BOX.l + (x / xMax) * (BOX.w - BOX.l - BOX.r);
  const Y = (y) => BOX.h - BOX.b - (Math.min(y, top) / top) * (BOX.h - BOX.t - BOX.b);
  const g = el("g", { class: "rl-axes" }, svg);
  for (let i = 0; i <= yTicks; i++) {
    const v = (top * i) / yTicks;
    el("line", { x1: BOX.l, x2: BOX.w - BOX.r, y1: Y(v), y2: Y(v), class: i ? "rl-grid" : "rl-axis" }, g);
    el("text", { x: BOX.l - 5, y: Y(v) + 3.5, "text-anchor": "end" }, g).textContent = fmt(Math.round(v * 100) / 100);
  }
  for (let i = 0; i <= xTicks; i++) {
    const v = Math.round((xMax * i) / xTicks);
    el("text", { x: X(v), y: BOX.h - BOX.b + 13, "text-anchor": "middle" }, g).textContent = fmt(v);
  }
  el("line", { x1: BOX.l, x2: BOX.l, y1: BOX.t, y2: BOX.h - BOX.b, class: "rl-axis" }, g);
  el("text", { x: (BOX.l + BOX.w - BOX.r) / 2, y: BOX.h - 4, "text-anchor": "middle", class: "rl-title" }, g).textContent = xLabel;
  el("text", { x: 4, y: BOX.t - 2, class: "rl-title" }, g).textContent = yLabel;
  const ends = [];
  for (const s of series) {
    if (!s.points || !s.points.length) continue;
    const d = s.points.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join(" ");
    el("path", { d, class: `rl-line rl-line--${s.key}`, ...(s.dash ? { "stroke-dasharray": s.dash } : {}) }, svg);
    const [lx, ly] = s.points[s.points.length - 1];
    ends.push({ s, x: X(lx), y: Y(ly) });
  }
  // labels at the line ends, pushed apart so none overlaps another
  ends.sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 12) ends[i].y = ends[i - 1].y + 12;
  for (const e of ends) {
    el("text", { x: e.x + 5, y: e.y + 3.5, class: `rl-end rl-end--${e.s.key}` }, svg).textContent = e.s.label;
  }
}
