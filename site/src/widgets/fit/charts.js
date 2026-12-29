// widgets/fit/charts.js · the small figures beside the fit plot: misses against wiggle (or leash),
// bias and variance stacked up, a curve's weights as bars, and the two-weight leash picture.
// v0.3 · 29DEC2026 · Flame Johnson (polish)
//   v0.3: drawErrors' off-the-chart marker sits just above the frame, pointing up, with the value beside
//   it ("12.3"). It used to sit inside the top edge, where it read as a point at the top value (Toy 5.1 at
//   a wiggle of 11). The other charts are unchanged.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2: drawGauge (how shaky a fit is, on a scale of powers of ten: Toy 6.2) and drawTraining
//   (misses against training steps on a scale of powers of ten, drawn only as far as training has
//   gone: Toy 5.7). The four v0.1 charts are unchanged.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each draws into an <svg> the page already holds (viewBox 0 0 320 200), from numbers
// only; no state lives here. Values past the top of a chart are drawn at the edge with an arrow, so
// "huge" never looks like "a bit high".
//   drawErrors(svg, { ticks, series: [{ values, cls }], at, best, yMax, floor, xTitle, yTitle })
//   drawBiasVariance(svg, { rows: [{ bias2, variance, noise2 }], ticks, at, yMax })
//   drawWeights(svg, { names, weights, max, ghost, log })   (log: v0.2)
//   drawLeash(svg, { two, kind, w, budget })   (two: measure.js twoTerms())
//   drawGauge(svg, { value, marks: [{ at, label, cls }], max, height })    (v0.2)
//   drawTraining(svg, { series: [{ t, v, cls }], tMax, yMax, at, best, stop }) (v0.2)
//
// Philosophical: a learner moves one slider and three pictures answer. Each is the same fit seen
// from a different side: how it scores, why it scores that way, and what it's made of.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  if (parent) parent.append(e);
  return e;
};
const W = 320, H = 200;
const fmtTick = (v) => (Math.abs(v) < 1e-9 ? "0" : (v < 0 ? "\u2212" : "") + String(+Math.abs(v).toFixed(2)));

function frame(svg, pad, { yMax, yTicks, yTitle, xTitle }) {
  svg.replaceChildren();
  const g = el("g", { class: "fc-axes" }, svg);
  el("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }, g);
  el("line", { x1: pad.l, x2: pad.l, y1: pad.t, y2: H - pad.b }, g);
  const Y = (v) => H - pad.b - (Math.min(v, yMax) / yMax) * (H - pad.t - pad.b);
  for (const t of yTicks) {
    el("line", { class: "fc-grid", x1: pad.l, x2: W - pad.r, y1: Y(t), y2: Y(t) }, g);
    el("text", { x: pad.l - 4, y: Y(t) + 3.5, "text-anchor": "end" }, g, fmtTick(t));
  }
  if (yTitle) el("text", { x: pad.l + 4, y: pad.t - 3 }, g, yTitle);
  if (xTitle) el("text", { x: W - pad.r, y: H - 3, "text-anchor": "end" }, g, xTitle);
  return { Y, g };
}

/**
 * Misses against a dial (wiggle or leash). ticks: one label per position (or "" to skip); series:
 * [{ values, cls }] drawn as lines with dots; at: the current position (a band); best: a position to
 * ring; floor: a dashed line (the lowest miss any curve could expect).
 */
// A value past the top: an arrowhead just above the frame (its base on the top line, so the line runs into
// it), and the value beside it, on the side toward the middle. Cut, never rounded, and with enough decimals
// that it never prints as the top value or under it (4.04 above a top of 4 says "4.04", not "4.0").
function overTag(svg, x, top, v, yMax, cls, left) {
  el("path", { class: `fc-over ${cls}`, d: `M${x - 4} ${top - 1}L${x} ${top - 8}L${x + 4} ${top - 1}Z` }, svg);
  let d = v >= 100 ? 0 : 1;
  const cut = (k) => (Math.floor(v * 10 ** k) / 10 ** k).toFixed(k);
  while (Number(cut(d)) <= yMax && d < 4) d++;
  el("text", { class: `fc-overv ${cls}`, x: left ? x - 7 : x + 7, y: top - 2, "text-anchor": left ? "end" : "start" }, svg, cut(d));
}

export function drawErrors(svg, { ticks, series, at = null, best = null, yMax, yStep = 1, floor = null, xTitle, yTitle = "typical miss" }) {
  const pad = { l: 30, r: 10, t: 16, b: 30 };
  const n = ticks.length;
  const X = (i) => pad.l + 8 + (i / Math.max(1, n - 1)) * (W - pad.l - pad.r - 16);
  const yTicks = []; for (let v = 0; v <= yMax + 1e-9; v += yStep) yTicks.push(+v.toFixed(4));
  const { Y, g } = frame(svg, pad, { yMax, yTicks, yTitle, xTitle });
  ticks.forEach((t, i) => { if (t !== "") el("text", { x: X(i), y: H - pad.b + 12, "text-anchor": "middle" }, g, t); });
  if (at !== null && at >= 0) el("rect", { class: "fc-at", x: X(at) - 7, y: pad.t, width: 14, height: H - pad.t - pad.b }, svg);
  if (floor !== null) el("line", { class: "fc-floor", x1: pad.l, x2: W - pad.r, y1: Y(floor), y2: Y(floor) }, svg);
  for (const s of series) {
    let d = "", pen = false;
    s.values.forEach((v, i) => {
      if (!Number.isFinite(v)) { pen = false; return; }
      d += `${pen ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`; pen = true;
    });
    el("path", { class: `fc-line ${s.cls}`, d }, svg);
    s.values.forEach((v, i) => {
      if (!Number.isFinite(v)) return;
      if (v > yMax) overTag(svg, X(i), pad.t, v, yMax, s.cls, i > (n - 1) / 2);
      else el("circle", { class: `fc-dot ${s.cls}${i === at ? " is-at" : ""}`, cx: X(i), cy: Y(v), r: i === at ? 4.2 : 2.6 }, svg);
    });
  }
  if (best !== null && best >= 0) {
    const s = series[series.length - 1], v = s.values[best];
    if (Number.isFinite(v)) el("circle", { class: "fc-best", cx: X(best), cy: Y(Math.min(v, yMax)), r: 7 }, svg);
  }
}

/** Bias², variance and the world's own wobble, stacked: together, the squared miss on a new day. */
export function drawBiasVariance(svg, { rows, ticks, at = null, yMax, yStep = 1 }) {
  const pad = { l: 30, r: 10, t: 16, b: 30 };
  const n = rows.length;
  const slot = (W - pad.l - pad.r) / n, bw = Math.min(16, slot * 0.66);
  const X = (i) => pad.l + slot * (i + 0.5);
  const yTicks = []; for (let v = 0; v <= yMax + 1e-9; v += yStep) yTicks.push(v);
  const { Y, g } = frame(svg, pad, { yMax, yTicks, yTitle: "squared miss", xTitle: "wiggle →" });
  ticks.forEach((t, i) => { if (t !== "") el("text", { x: X(i), y: H - pad.b + 12, "text-anchor": "middle" }, g, t); });
  rows.forEach((r, i) => {
    if (!r) return;
    let base = 0;
    for (const [key, cls] of [["noise2", "fc-noise"], ["bias2", "fc-bias"], ["variance", "fc-var"]]) {
      const v = r[key];
      const y0 = Y(base), y1 = Y(base + v);
      if (y0 - y1 > 0.3) el("rect", { class: cls + (i === at ? " is-at" : ""), x: X(i) - bw / 2, y: y1, width: bw, height: y0 - y1 }, svg);
      base += v;
    }
    if (base > yMax) el("path", { class: "fc-over fc-var", d: `M${X(i) - 4} ${pad.t + 7}L${X(i)} ${pad.t}L${X(i) + 4} ${pad.t + 7}Z` }, svg);
  });
  if (at !== null) el("rect", { class: "fc-at-frame", x: X(at) - bw / 2 - 3, y: pad.t - 2, width: bw + 6, height: H - pad.t - pad.b + 2 }, svg);
}

const SUP = { 0: "\u2070", 1: "\u00b9", 2: "\u00b2", 3: "\u00b3", 4: "\u2074", 5: "\u2075", 6: "\u2076", 7: "\u2077", 8: "\u2078", 9: "\u2079" };
const sup = (k) => [...String(k)].map((c) => (c === "-" ? "\u207b" : SUP[c])).join("");
/** "u^11" → "u¹¹", for labels. */
export const pretty = (name) => name.replace(/\^(\d+)/, (_, k) => [...k].map((c) => SUP[c]).join(""));

/**
 * A curve's weights as bars, one per term; exact zeros get a small "0", bars past the edge an arrow.
 * v0.2 (Toy 6.2): `log: true` draws each bar's height on a scale of powers of ten (sign kept), so a
 * weight of 15 and one of 15 million both fit, with faint lines at ±1, ±100, ±10,000 ...; `ghost`
 * (dashed outlines, e.g. the weights before a nudge) works on either scale.
 */
export function drawWeights(svg, { names, weights, max = 6, ghost = null, log = false }) {
  const pad = { l: log ? 34 : 10, r: 10, t: 14, b: 26 };
  svg.replaceChildren();
  const n = names.length;
  const slot = (W - pad.l - pad.r) / Math.max(1, n), bw = Math.min(16, slot * 0.6);
  const X = (i) => pad.l + slot * (i + 0.5);
  const mid = pad.t + (H - pad.t - pad.b) / 2, half = (H - pad.t - pad.b) / 2 - 6;
  const top = Math.log10(1 + max);
  const f = (v) => (log ? Math.sign(v) * Math.log10(1 + Math.abs(v)) / top : v / max);
  const Yv = (v) => mid - Math.max(-1, Math.min(1, f(v))) * half;
  const g = el("g", { class: "fc-axes" }, svg);
  if (log) {
    for (let k = 2; 10 ** k <= max; k += 2) {
      for (const sgn of [1, -1]) el("line", { class: "fc-grid", x1: pad.l, x2: W - pad.r, y1: Yv(sgn * 10 ** k), y2: Yv(sgn * 10 ** k) }, g);
      el("text", { x: pad.l - 4, y: Yv(10 ** k) + 3.5, "text-anchor": "end" }, g, k === 0 ? "1" : `10${sup(k)}`);
      el("text", { x: pad.l - 4, y: Yv(-(10 ** k)) + 3.5, "text-anchor": "end" }, g, k === 0 ? "\u22121" : `\u221210${sup(k)}`);
    }
  }
  el("line", { x1: pad.l, x2: W - pad.r, y1: mid, y2: mid }, g);
  el("text", { x: pad.l, y: pad.t - 3 }, g, log ? "weight (each faint line is 100\u00d7 the last)" : `weight (bars stop at \u00b1${max})`);
  names.forEach((nm, i) => {
    el("text", { x: X(i), y: H - pad.b + 14, "text-anchor": "middle" }, g, pretty(nm));
    if (ghost) {
      const gv = ghost[i];
      el("rect", { class: "fc-wghost", x: X(i) - bw / 2 - 2, y: Math.min(mid, Yv(gv)), width: bw + 4, height: Math.abs(Yv(gv) - mid) }, svg);
    }
    const v = weights[i];
    if (v === 0) { el("text", { class: "fc-zero", x: X(i), y: mid - 4, "text-anchor": "middle" }, svg, "0"); return; }
    const y = Yv(v);
    el("rect", { class: v > 0 ? "fc-wpos" : "fc-wneg", x: X(i) - bw / 2, y: Math.min(mid, y), width: bw, height: Math.max(1, Math.abs(y - mid)) }, svg);
    if (Math.abs(v) > max) {
      const up = v > 0;
      const yy = up ? pad.t + 2 : H - pad.b - 2;
      el("path", { class: v > 0 ? "fc-wpos" : "fc-wneg", d: up ? `M${X(i) - 5} ${yy + 7}L${X(i)} ${yy}L${X(i) + 5} ${yy + 7}Z` : `M${X(i) - 5} ${yy - 7}L${X(i)} ${yy}L${X(i) + 5} ${yy - 7}Z` }, svg);
    }
  });
}

/**
 * The two-weight picture (Tibshirani 1996, Fig. 2; ESL Fig. 3.11), drawn from real numbers: purple
 * rings are levels of the practice error around the no-leash best (the plus), the shaded shape is
 * every pair of weights the leash allows (a diamond for L1, a circle for L2), and the orange dot is
 * the best pair inside it. The ring through the dot just touches the shape.
 */
export function drawLeash(svg, { two, kind, w, budget }) {
  svg.replaceChildren();
  const S = 200, pad = 14;
  const [b1, b2] = two.ols;
  // centered between the origin and the no-leash best, big enough that the widest leash shape (the
  // diamond whose corners sit at ±(|b1| + |b2|)) fits whole
  const c = [b1 / 2, b2 / 2];
  const half = 1.08 * (Math.abs(b1) + Math.abs(b2) + Math.max(Math.abs(c[0]), Math.abs(c[1]))) || 1;
  const X = (v) => pad + ((v - (c[0] - half)) / (2 * half)) * (S - 2 * pad);
  const Y = (v) => S - pad - ((v - (c[1] - half)) / (2 * half)) * (S - 2 * pad);
  svg.setAttribute("viewBox", `0 0 ${S} ${S}`);
  const clipId = `lc${Math.random().toString(36).slice(2, 7)}`;
  const defs = el("defs", {}, svg);
  el("rect", { x: pad, y: pad, width: S - 2 * pad, height: S - 2 * pad }, el("clipPath", { id: clipId }, defs));
  const body = el("g", { "clip-path": `url(#${clipId})` }, svg);
  el("rect", { class: "lc-bg", x: pad, y: pad, width: S - 2 * pad, height: S - 2 * pad }, body);
  // axes through zero
  el("line", { class: "lc-axis", x1: X(c[0] - half), x2: X(c[0] + half), y1: Y(0), y2: Y(0) }, body);
  el("line", { class: "lc-axis", x1: X(0), x2: X(0), y1: Y(c[1] - half), y2: Y(c[1] + half) }, body);
  // error rings: (v − ols)ᵀ G (v − ols) = level, drawn through the eigen-axes of G
  const G = two.G;
  const tr = G[0][0] + G[1][1], det = G[0][0] * G[1][1] - G[0][1] ** 2, disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const l1 = tr / 2 + disc, l2 = tr / 2 - disc;
  const v1 = Math.abs(G[0][1]) < 1e-12 ? (G[0][0] >= G[1][1] ? [1, 0] : [0, 1]) : (() => { const v = [G[0][1], l1 - G[0][0]], n = Math.hypot(...v); return [v[0] / n, v[1] / n]; })();
  const v2 = [-v1[1], v1[0]];
  const ring = (level) => {
    const a = Math.sqrt(level / l1), b = Math.sqrt(level / Math.max(l2, 1e-12));
    let d = "";
    for (let k = 0; k <= 96; k++) {
      const t = (k / 96) * 2 * Math.PI, ca = a * Math.cos(t), sb = b * Math.sin(t);
      const px = b1 + ca * v1[0] + sb * v2[0], py = b2 + ca * v1[1] + sb * v2[1];
      d += `${k ? "L" : "M"}${X(px).toFixed(1)} ${Y(py).toFixed(1)}`;
    }
    return d + "Z";
  };
  const q = (v) => { const d0 = v[0] - b1, d1 = v[1] - b2; return G[0][0] * d0 * d0 + 2 * G[0][1] * d0 * d1 + G[1][1] * d1 * d1; };
  const touch = q(w);
  const lv = touch > 1e-9 ? touch : q([0, 0]) / 6;
  for (const f of [0.25, 0.6, 1.6, 2.6, 4]) el("path", { class: "lc-ring", d: ring(lv * f) }, body);
  // the leash: every pair it allows
  if (kind !== "none" && budget > 0) {
    if (kind === "l1") el("path", { class: "lc-region", d: `M${X(budget)} ${Y(0)}L${X(0)} ${Y(budget)}L${X(-budget)} ${Y(0)}L${X(0)} ${Y(-budget)}Z` }, body);
    else el("ellipse", { class: "lc-region", cx: X(0), cy: Y(0), rx: X(budget) - X(0), ry: Y(0) - Y(budget) }, body);
  }
  if (touch > 1e-9) el("path", { class: "lc-ring lc-touch", d: ring(touch) }, body);
  // the no-leash best (a plus) and the leashed best (the dot)
  el("path", { class: "lc-ols", d: `M${X(b1) - 5} ${Y(b2)}h10M${X(b1)} ${Y(b2) - 5}v10` }, body);
  el("circle", { class: "lc-dot", cx: X(w[0]), cy: Y(w[1]), r: 5 }, body);
  el("rect", { class: "lc-frame", x: pad, y: pad, width: S - 2 * pad, height: S - 2 * pad }, svg);
  // axis names outside the frame, so they never sit on the shapes
  el("text", { x: S - pad, y: S - 3, "text-anchor": "end" }, svg, "across: u's weight →");
  el("text", { x: pad, y: 10 }, svg, "up: u\u00b2's weight ↑");
}


// ---------- v0.2 · 24DEC2026 ----------


/**
 * How shaky a fit is: its condition number on a bar marked in powers of ten (1, 10, 100, ...), so
 * a thousand and a trillion both fit on one chart and each step right is ten times shakier.
 * marks: [{ at, label, cls }] are lines across the bar (where "shaky" starts, where the toy gives
 * up). A value past `max` is drawn at the end with an arrow; Infinity (no answer) says so in words.
 */
export function drawGauge(svg, { value, marks = [], max = 1e16, height = 90 }) {
  svg.replaceChildren();
  svg.setAttribute("viewBox", `0 0 ${W} ${height}`);
  const pad = { l: 14, r: 16, t: 26 }, top = Math.log10(max);
  const X = (v) => pad.l + (Math.min(Math.max(Math.log10(Math.max(v, 1)), 0), top) / top) * (W - pad.l - pad.r);
  const g = el("g", { class: "fc-axes" }, svg);
  const barY = pad.t, barH = 22;
  el("rect", { class: "gg-bar", x: pad.l, y: barY, width: W - pad.l - pad.r, height: barH }, svg);
  const shown = Number.isFinite(value) ? Math.min(value, max) : max;
  el("rect", { class: "gg-fill", x: pad.l, y: barY, width: Math.max(1.5, X(shown) - pad.l), height: barH }, svg);
  for (let k = 0; k <= top; k += 2) {
    el("line", { x1: X(10 ** k), x2: X(10 ** k), y1: barY + barH, y2: barY + barH + 4 }, g);
    el("text", { x: X(10 ** k), y: barY + barH + 15, "text-anchor": "middle" }, g, k === 0 ? "1" : `10${sup(k)}`);
  }
  for (const m of marks) {
    const x = X(m.at);
    el("line", { class: `gg-mark ${m.cls || ""}`, x1: x, x2: x, y1: barY - 5, y2: barY + barH }, svg);
    el("text", { class: `gg-label ${m.cls || ""}`, x, y: barY - 9, "text-anchor": "middle" }, svg, m.label);
  }
  // where the fit is now: a bold line across the bar (an arrow past the end if it's off the scale)
  el("line", { class: "gg-now", x1: X(shown), x2: X(shown), y1: barY - 2, y2: barY + barH + 2 }, svg);
  if (!(value <= max)) el("path", { class: "gg-needle", d: `M${W - pad.r + 2} ${barY + 4}L${W - pad.r + 10} ${barY + barH / 2}L${W - pad.r + 2} ${barY + barH - 4}Z` }, svg);
  el("text", { x: pad.l, y: height - 6 }, g, "shakier \u2192 (each labeled mark is 100\u00d7 the last)");
}

/**
 * Misses against training steps, on a scale of powers of ten (1, 10, 100, ... steps), so the
 * first quick plunge and the long slow drift both get room. Each series is { t: [steps], v:
 * [misses], cls }, drawn only as far as it goes (the future isn't drawn until training gets there).
 * at: the step now (a thin band); best: { t, v } ringed; stop: a step marked with a flag line.
 * A series with a `label` gets it written beside its newest point (so the lines name themselves).
 */
export function drawTraining(svg, { series, tMax, yMax, yStep = 0.5, at = null, best = null, stop = null, xTitle = "practice steps \u2192", yTitle = "typical miss" }) {
  const pad = { l: 30, r: 12, t: 16, b: 30 };
  const lt = Math.log10(tMax);
  const X = (t) => pad.l + (Math.log10(Math.max(1, t)) / lt) * (W - pad.l - pad.r);
  const yTicks = []; for (let v = 0; v <= yMax + 1e-9; v += yStep) yTicks.push(+v.toFixed(4));
  const { Y, g } = frame(svg, pad, { yMax, yTicks, yTitle, xTitle });
  for (let k = 0; k <= Math.floor(lt); k++) {
    const t = 10 ** k;
    el("line", { class: "fc-grid", x1: X(t), x2: X(t), y1: pad.t, y2: H - pad.b }, g);
    el("text", { x: X(t), y: H - pad.b + 12, "text-anchor": "middle" }, g, t.toLocaleString("en-US"));
  }
  if (at !== null && at >= 1) el("line", { class: "tc-now", x1: X(at), x2: X(at), y1: pad.t, y2: H - pad.b }, svg);
  if (stop !== null && stop >= 1) {
    el("line", { class: "tc-stop", x1: X(stop), x2: X(stop), y1: pad.t, y2: H - pad.b }, svg);
    el("path", { class: "tc-flag", d: `M${X(stop)} ${pad.t}l9 4l-9 4Z` }, svg);
  }
  for (const s of series) {
    let d = "", pen = false;
    s.t.forEach((t, i) => {
      const v = s.v[i];
      if (!Number.isFinite(v)) { pen = false; return; }
      d += `${pen ? "L" : "M"}${X(t).toFixed(1)} ${Y(Math.min(v, yMax)).toFixed(1)}`; pen = true;
    });
    if (d) el("path", { class: `fc-line ${s.cls}`, d }, svg);
    const k = s.t.length - 1;
    if (s.label && k >= 0 && Number.isFinite(s.v[k])) {
      const x = Math.min(X(s.t[k]) + 4, W - pad.r - 34), y = Math.max(pad.t + 8, Y(Math.min(s.v[k], yMax)) + (s.labelDy ?? -5));
      el("text", { class: `tc-label ${s.cls}`, x, y }, svg, s.label);
    }
  }
  if (best && Number.isFinite(best.v)) el("circle", { class: "fc-best", cx: X(best.t), cy: Y(Math.min(best.v, yMax)), r: 6 }, svg);
}
