// widgets/landscape/charts.js · the two small figures beside the map: the growth chart (the line a
// spot on the map stands for, through the kittens' weigh-ins) and the cross-section (the hill
// under her paws, in the direction of her next step).
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (Toys 4.3, 4.6, 4.7): drawSteep (how steep the ground was under each step, on a
//   ten-times scale, with the leash as a dashed line), drawRace (each racer's ouch above the bottom,
//   step by step, on a ten-times scale) and drawGuess (the hill along Newton's step, with the bowl
//   Newton guessed from the curve under her paws).
// v0.1: growth chart, trace, cross-section.
//
// Practical: both draw into an <svg> the page already holds (viewBox 0 0 320 200), from numbers
// only: drawFit(svg, {...}) and drawSection(svg, {...}). No state lives here.
// Philosophical: a point on a map of guesses is abstract; a line through four kittens' weights is
// not. The growth chart is the translation, and its grey misses are the ouch you can see.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
};
const W = 320, H = 200;

// Four kittens, four marks, so the chart reads without colour too.
export const MARKS = ["circle", "square", "triangle", "diamond"];
function mark(kind, x, y, r) {
  if (kind === "circle") return el("circle", { cx: x, cy: y, r });
  if (kind === "square") return el("rect", { x: x - r * 0.9, y: y - r * 0.9, width: r * 1.8, height: r * 1.8 });
  if (kind === "triangle") return el("path", { d: `M${x} ${y - r * 1.15}L${x + r * 1.1} ${y + r * 0.8}L${x - r * 1.1} ${y + r * 0.8}Z` });
  return el("path", { d: `M${x} ${y - r * 1.2}L${x + r * 1.1} ${y}L${x} ${y + r * 1.2}L${x - r * 1.1} ${y}Z` });
}

/**
 * The growth chart. points: [{ weeks, grams, kitten }]; line: [base, gain] in birth-and-weeks
 * terms; lit: a Set of point indexes to light up (Toy 2.4's mini-batch).
 */
export function drawFit(svg, { points, line, lit = null, ages = [4, 12], grams = [300, 1250] }) {
  const pad = { l: 40, r: 10, t: 12, b: 28 };
  const X = (a) => pad.l + ((a - (ages[0] - 0.5)) / (ages[1] - ages[0] + 1)) * (W - pad.l - pad.r);
  const Y = (g) => H - pad.b - ((g - grams[0]) / (grams[1] - grams[0])) * (H - pad.t - pad.b);
  svg.replaceChildren();
  const g = el("g", { class: "fit-axes" });
  g.append(el("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  g.append(el("line", { x1: pad.l, x2: pad.l, y1: pad.t, y2: H - pad.b }));
  for (let a = ages[0]; a <= ages[1]; a += 2) g.append(el("text", { x: X(a), y: H - pad.b + 14, "text-anchor": "middle" }, String(a)));
  g.append(el("text", { x: W - pad.r, y: H - 2, "text-anchor": "end" }, "age (weeks) →"));
  for (let v = 400; v <= grams[1]; v += 400) g.append(el("text", { x: pad.l - 5, y: Y(v) + 4, "text-anchor": "end" }, String(v)));
  g.append(el("text", { x: pad.l + 4, y: pad.t + 2 }, "grams"));
  svg.append(g);
  const clip = `fitclip-${svg.id || "x"}`;
  const defs = el("defs");
  const cp = el("clipPath", { id: clip });
  cp.append(el("rect", { x: pad.l, y: pad.t - 4, width: W - pad.l - pad.r, height: H - pad.t - pad.b + 4 }));
  defs.append(cp); svg.append(defs);
  const body = el("g", { "clip-path": `url(#${clip})` });
  const guess = (a) => line[0] + line[1] * a;
  // the misses: each weigh-in to the line, the ouch made visible
  const miss = el("g", { class: "fit-miss" });
  points.forEach((p) => miss.append(el("line", { x1: X(p.weeks), x2: X(p.weeks), y1: Y(p.grams), y2: Y(guess(p.weeks)) })));
  body.append(miss);
  body.append(el("line", { class: "fit-line", x1: X(ages[0] - 0.5), x2: X(ages[1] + 0.5), y1: Y(guess(ages[0] - 0.5)), y2: Y(guess(ages[1] + 0.5)) }));
  const dots = el("g", { class: "fit-dots" });
  points.forEach((p, i) => {
    const m = mark(MARKS[p.kitten % 4], X(p.weeks) + (p.kitten - 1.5) * 2.2, Y(p.grams), 3.4);
    m.setAttribute("class", `k${p.kitten}${lit && lit.has(i) ? " lit" : ""}`);
    dots.append(m);
  });
  body.append(dots);
  svg.append(body);
}

/**
 * The trace: one number per step (Toy 2.4: her typical miss), with a dashed line at `line` and,
 * optionally, a shaded stretch of steps [from, to] where the walk should stay under it.
 */
export function drawTrace(svg, { values, steps, max, line, band = null, label = "typical miss (g)" }) {
  const pad = { l: 36, r: 10, t: 14, b: 24 };
  const X = (t) => pad.l + (t / steps) * (W - pad.l - pad.r);
  const Y = (v) => H - pad.b - (Math.min(v, max) / max) * (H - pad.t - pad.b);
  svg.replaceChildren();
  if (band) svg.append(el("rect", { class: "tr-band", x: X(band[0]), y: Y(line), width: X(band[1]) - X(band[0]), height: H - pad.b - Y(line) }));
  const g = el("g", { class: "fit-axes" });
  g.append(el("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  g.append(el("line", { x1: pad.l, x2: pad.l, y1: pad.t, y2: H - pad.b }));
  for (let t = 0; t <= steps; t += 20) g.append(el("text", { x: X(t), y: H - pad.b + 13, "text-anchor": "middle" }, String(t)));
  g.append(el("text", { x: W - pad.r, y: H - 2, "text-anchor": "end" }, "step →"));
  g.append(el("text", { x: pad.l + 4, y: pad.t - 3 }, label));
  for (let v = 100; v <= max; v += 100) g.append(el("text", { x: pad.l - 5, y: Y(v) + 4, "text-anchor": "end" }, String(v)));
  svg.append(g);
  svg.append(el("line", { class: "tr-line", x1: pad.l, x2: W - pad.r, y1: Y(line), y2: Y(line) }));
  if (values.length > 1) svg.append(el("path", { class: "tr-path", d: values.map((v, t) => `${t ? "L" : "M"}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ") }));
  if (values.length) svg.append(el("circle", { class: "sec-now", cx: X(values.length - 1), cy: Y(values[values.length - 1]), r: 4.5 }));
}

/**
 * The cross-section: the ouch along the line through `w` in direction `dir` (a unit vector in
 * weight space), from −span to +span. `land` is how far along it this step lands.
 */
export function drawSection(svg, { loss, w, dir, land, span }) {
  const pad = { l: 12, r: 12, t: 16, b: 22 };
  const N = 120, xs = [], ys = [];
  for (let k = 0; k <= N; k++) {
    const t = -span + (2 * span * k) / N;
    xs.push(t); ys.push(loss([w[0] + dir[0] * t, w[1] + dir[1] * t]));
  }
  const yNow = loss(w), yLand = loss([w[0] + dir[0] * land, w[1] + dir[1] * land]);
  const lo = Math.min(...ys), hi = Math.max(...ys, yNow, yLand);
  const X = (t) => pad.l + ((t + span) / (2 * span)) * (W - pad.l - pad.r);
  const Y = (v) => H - pad.b - ((v - lo) / (hi - lo || 1)) * (H - pad.t - pad.b);
  svg.replaceChildren();
  svg.append(el("line", { class: "sec-axis", x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  svg.append(el("text", { x: W - pad.r, y: H - 5, "text-anchor": "end" }, "the way she'll step →"));
  svg.append(el("text", { x: pad.l, y: 11 }, "ouch"));
  svg.append(el("path", { class: "sec-curve", d: xs.map((t, k) => `${k ? "L" : "M"}${X(t).toFixed(1)} ${Y(ys[k]).toFixed(1)}`).join(" ") }));
  // the hop: from where she stands to where this step lands
  const lx = Math.max(pad.l, Math.min(W - pad.r, X(land)));
  const ly = Y(yLand), x0 = X(0), y0 = Y(yNow);
  const top = Math.min(y0, ly) - 26;
  svg.append(el("path", { class: "sec-hop", d: `M${x0} ${y0} Q${(x0 + lx) / 2} ${top} ${lx} ${ly}` }));
  svg.append(el("circle", { class: "sec-land", cx: lx, cy: ly, r: 6 }));
  svg.append(el("circle", { class: "sec-now", cx: x0, cy: y0, r: 6.5 }));
}

// ---------- v0.2: Chapter 4 ----------
// A ten-times (log) scale: each gridline is ten times the one below, so a slope of 0.5 and one of
// 50 both fit on one chart. The page says so in words; the chart labels its gridlines in plain numbers.
const log10 = (v) => Math.log10(Math.max(v, 1e-12));
const plain = (v) => (v >= 1000 ? v.toLocaleString("en-US") : String(+v.toPrecision(2)));

/**
 * Steepness under her paws, step by step: values[t] is the steepness (the slope's size) where step t
 * started; `leash` (or null) draws as a dashed line; `cut` marks the steps the leash shortened.
 */
export function drawSteep(svg, { values, steps, lo = 0.1, hi = 100, leash = null, cut = [], label = "steepness under her paws" }) {
  const pad = { l: 40, r: 10, t: 16, b: 24 };
  const n = Math.max(steps, values.length, 2);
  const X = (t) => pad.l + (t / (n - 1)) * (W - pad.l - pad.r);
  const Y = (v) => H - pad.b - ((Math.min(log10(hi), Math.max(log10(lo), log10(v))) - log10(lo)) / (log10(hi) - log10(lo))) * (H - pad.t - pad.b);
  svg.replaceChildren();
  const g = el("g", { class: "fit-axes" });
  g.append(el("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  g.append(el("line", { x1: pad.l, x2: pad.l, y1: pad.t, y2: H - pad.b }));
  for (let e = Math.ceil(log10(lo)); e <= Math.floor(log10(hi)); e++) {
    const v = 10 ** e;
    g.append(el("line", { class: "grid10", x1: pad.l, x2: W - pad.r, y1: Y(v), y2: Y(v) }));
    g.append(el("text", { x: pad.l - 5, y: Y(v) + 4, "text-anchor": "end" }, plain(v)));
  }
  g.append(el("text", { x: W - pad.r, y: H - 4, "text-anchor": "end" }, "step →"));
  g.append(el("text", { x: pad.l + 4, y: pad.t - 4 }, label));
  svg.append(g);
  if (leash !== null) svg.append(el("line", { class: "tr-line", x1: pad.l, x2: W - pad.r, y1: Y(leash), y2: Y(leash) }));
  if (values.length > 1) svg.append(el("path", { class: "tr-path", d: values.map((v, t) => `${t ? "L" : "M"}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ") }));
  const dots = el("g");
  values.forEach((v, t) => dots.append(el("circle", { class: cut.includes(t) ? "st-cut" : "st-dot", cx: X(t), cy: Y(v), r: cut.includes(t) ? 4.2 : 2.6 })));
  svg.append(dots);
}

/**
 * The race chart: for each racer, its ouch above the bottom at every step, on a ten-times scale.
 * series: [{ values, color, dash, label }]; `upTo` is how many steps have been replayed so far;
 * `ring` (the cushion's height above the bottom) draws as a dashed line.
 */
export function drawRace(svg, { series, steps, upTo = steps, lo = 1e-4, hi = 10, ring = null }) {
  const pad = { l: 44, r: 10, t: 16, b: 24 };
  const X = (t) => pad.l + (t / steps) * (W - pad.l - pad.r);
  const Y = (v) => H - pad.b - ((Math.min(log10(hi), Math.max(log10(lo), log10(v))) - log10(lo)) / (log10(hi) - log10(lo))) * (H - pad.t - pad.b);
  svg.replaceChildren();
  const g = el("g", { class: "fit-axes" });
  g.append(el("line", { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  g.append(el("line", { x1: pad.l, x2: pad.l, y1: pad.t, y2: H - pad.b }));
  for (let e = Math.ceil(log10(lo)); e <= Math.floor(log10(hi)); e += 1) {
    const v = 10 ** e;
    g.append(el("line", { class: "grid10", x1: pad.l, x2: W - pad.r, y1: Y(v), y2: Y(v) }));
    g.append(el("text", { x: pad.l - 5, y: Y(v) + 4, "text-anchor": "end" }, plain(v)));
  }
  const tick = steps > 150 ? 100 : steps > 60 ? 50 : 10;
  for (let t = 0; t <= steps; t += tick) g.append(el("text", { x: X(t), y: H - pad.b + 13, "text-anchor": "middle" }, String(t)));
  g.append(el("text", { x: W - pad.r, y: H - 2, "text-anchor": "end" }, "step →"));
  g.append(el("text", { x: pad.l + 4, y: pad.t - 4 }, "ouch above the bottom"));
  svg.append(g);
  if (ring !== null) svg.append(el("line", { class: "tr-line", x1: pad.l, x2: W - pad.r, y1: Y(ring), y2: Y(ring) }));
  for (const sr of series) {
    const vals = sr.values.slice(0, upTo + 1);
    if (vals.length < 2) continue;
    const path = el("path", { class: "race-path", d: vals.map((v, t) => `${t ? "L" : "M"}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ") });
    path.style.stroke = sr.color;
    if (sr.dash) path.setAttribute("stroke-dasharray", sr.dash.join(" "));
    svg.append(path);
  }
}

/**
 * Newton's guess, sliced: the real hill (solid) and the bowl Newton fits from the slope and the curve
 * under her paws (dashed), along the line her Newton step takes. `land` is where the step lands
 * (in the same units as t along the line); the guess's lowest or highest point is there.
 */
export function drawGuess(svg, { loss, w, dir, span, guess, land, lo = null, hi = null }) {
  const pad = { l: 12, r: 12, t: 16, b: 22 };
  const N = 120, ts = [], real = [], model = [];
  for (let k = 0; k <= N; k++) {
    const t = -span + (2 * span * k) / N;
    ts.push(t); real.push(loss([w[0] + dir[0] * t, w[1] + dir[1] * t])); model.push(guess(t));
  }
  const yNow = loss(w), yLand = guess(land);
  const low = lo ?? Math.min(...real, yLand), high = hi ?? Math.max(...real, yNow);
  const X = (t) => pad.l + ((t + span) / (2 * span)) * (W - pad.l - pad.r);
  const Y = (v) => H - pad.b - ((Math.min(high, Math.max(low - (high - low) * 0.2, v)) - low) / (high - low || 1)) * (H - pad.t - pad.b);
  svg.replaceChildren();
  svg.append(el("line", { class: "sec-axis", x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b }));
  svg.append(el("text", { x: W - pad.r, y: H - 5, "text-anchor": "end" }, "along Newton's step →"));
  svg.append(el("text", { x: pad.l, y: 11 }, "ouch"));
  const clipId = `gclip-${svg.id || "g"}`;
  const defs = el("defs"), cp = el("clipPath", { id: clipId });
  cp.append(el("rect", { x: 0, y: pad.t - 6, width: W, height: H - pad.t - pad.b + 6 }));
  defs.append(cp); svg.append(defs);
  const body = el("g", { "clip-path": `url(#${clipId})` });
  body.append(el("path", { class: "guess-curve", d: ts.map((t, k) => `${k ? "L" : "M"}${X(t).toFixed(1)} ${Y(model[k]).toFixed(1)}`).join(" ") }));
  body.append(el("path", { class: "sec-curve", d: ts.map((t, k) => `${k ? "L" : "M"}${X(t).toFixed(1)} ${Y(real[k]).toFixed(1)}`).join(" ") }));
  svg.append(body);
  const lx = Math.max(pad.l, Math.min(W - pad.r, X(land)));
  svg.append(el("circle", { class: "sec-land", cx: lx, cy: Y(yLand), r: 6 }));
  svg.append(el("circle", { class: "sec-now", cx: X(0), cy: Y(yNow), r: 6.5 }));
}
