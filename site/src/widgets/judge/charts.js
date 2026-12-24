// widgets/judge/charts.js · the judge widget's two small figures: the ROC curve (every cutoff at
// once, with the current one marked) and the calibration chart (does a score of 0.9 mean 9 in 10?).
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: both draw into an <svg> the page holds (viewBox 0 0 300 270), from numbers only.
//   drawRoc(svg, { points, cut, area })   points from judge.js roc(); cut picks the marked one;
//                                         area from judge.js auc(), printed on the chart.
//   drawCalibration(svg, { bins })        bins from judge.js calibration(); empty bins are skipped;
//                                         each dot's area grows with the number of cats in its bin.
// No state lives here. Colours come from styles/widgets/judge.css.
//
// Philosophical: the two charts answer different questions, and the toy's point is that one can
// be perfect while the other is wrong. ROC asks "does the test put sick cats above healthy ones?"
// Calibration asks "when it says 0.9, is it right 9 times in 10?" Neither answer implies the other.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
};
const W = 300, H = 270, P = { l: 30, r: 12, t: 26, b: 40 };
const X = (v) => P.l + v * (W - P.l - P.r);
const Y = (v) => H - P.b - v * (H - P.t - P.b);

function frame(svg, xLabel, yLabel) {
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const g = el("g", { class: "jd-frame" });
  g.append(el("rect", { x: X(0), y: Y(1), width: X(1) - X(0), height: Y(0) - Y(1) }));
  for (const v of [0, 0.5, 1]) {
    g.append(el("text", { x: X(v), y: Y(0) + 14, "text-anchor": "middle" }, v === 0.5 ? "0.5" : String(v)));
    g.append(el("text", { x: X(0) - 6, y: Y(v) + 4, "text-anchor": "end" }, v === 0.5 ? "0.5" : String(v)));
  }
  // axis names set level (the notebook never tilts its type): across along the bottom, up on top
  g.append(el("text", { class: "jd-axislabel", x: X(1), y: H - 8, "text-anchor": "end" }, xLabel));
  g.append(el("text", { class: "jd-axislabel", x: X(0) - 22, y: 14, "text-anchor": "start" }, yLabel));
  // the diagonal: a coin toss on the ROC chart, perfect honesty on the calibration chart
  g.append(el("line", { class: "jd-diag", x1: X(0), y1: Y(0), x2: X(1), y2: Y(1) }));
  svg.append(g);
}

export function drawRoc(svg, { points, cut, area }) {
  if (!Array.isArray(points) || points.length < 2) throw new Error("charts: the ROC curve needs points");
  frame(svg, "share of healthy cats flagged \u2192", "\u2191 share of sick cats caught");
  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join("");
  svg.append(el("path", { class: "jd-area", d: `${path}L${X(1)} ${Y(0)}L${X(0)} ${Y(0)}Z` }));
  svg.append(el("path", { class: "jd-roc", d: path }));
  for (const p of pts) svg.append(el("circle", { class: "jd-rocstop", cx: X(p.x), cy: Y(p.y), r: 2.2 }));
  const here = points.find((p) => p.cut === cut);
  if (!here) throw new Error(`charts: no ROC point for cutoff ${cut}`);
  svg.append(el("circle", { class: "jd-here", cx: X(here.x), cy: Y(here.y), r: 6.5 }));
  svg.append(el("text", { class: "jd-chartnote", x: X(1) - 6, y: Y(0) - 10, "text-anchor": "end" },
    `area ${area.toFixed(3)}`));
  svg.append(el("text", { class: "jd-diaglabel", x: X(0.62), y: Y(0.55), "text-anchor": "start" }, "coin toss"));
}

export function drawCalibration(svg, { bins }) {
  if (!Array.isArray(bins) || !bins.length) throw new Error("charts: calibration needs bins");
  frame(svg, "the test's score (bin average) \u2192", "\u2191 share who really have it");
  const live = bins.filter((b) => b.cats > 0);
  const most = Math.max(...live.map((b) => b.cats));
  svg.append(el("path", { class: "jd-calline",
    d: live.map((b, i) => `${i ? "L" : "M"}${X(b.said).toFixed(1)} ${Y(b.really).toFixed(1)}`).join("") }));
  for (const b of live) {
    svg.append(el("circle", { class: "jd-calbin", cx: X(b.said).toFixed(1), cy: Y(b.really).toFixed(1),
      r: (2.5 + 6 * Math.sqrt(b.cats / most)).toFixed(1) }));
  }
  svg.append(el("text", { class: "jd-diaglabel", x: X(0.55), y: Y(0.47), "text-anchor": "start" }, "honest"));
}
