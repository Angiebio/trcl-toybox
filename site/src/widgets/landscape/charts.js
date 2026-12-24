// widgets/landscape/charts.js · the two small figures beside the map: the growth chart (the line a
// spot on the map stands for, through the kittens' weigh-ins) and the cross-section (the hill
// under her paws, in the direction of her next step).
// v0.1 · 23DEC2026 · Flame Johnson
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
