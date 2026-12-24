// widgets/gan/draw.js · the GAN widget's pictures: real and fake naps with the detective's score
// and the forger's arrows (Fig. 1), the two ouches with a record of which hump the fakes covered
// (Fig. 2), and the little tiles for the twenty forgers.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: a bar past the top says "of fakes", so its
//   share can't be read as the detective's confidence; "neither hump" in the record)
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: each function draws into an <svg> the page already holds, from numbers only; no state
// lives here. Values are in minutes (the page's world converts). Anything past an edge is drawn at
// the edge with an arrow and its share, so "far off the paper" never looks like "not there".
//   drawNaps(svg, { real, fakes, score, zones, shown, arrows, binW, yTop, h, arrowsH })
//   drawOuch(svg, { checks, rounds, at, states, ref, yMax, every, h, yStep })
// h is the drawing's height in viewBox units (the width is always 360): phones pass a shorter one,
// so the pinned figures stay full width instead of shrinking into the middle.
//   drawTile(svg, { real, fakes, zones, shown, binW, yTop })
//   bins(values, shown, binW) · runsOf(states)
//
// Philosophical: the lower line and its arrows are borrowed from the 2014 paper's own Figure 1,
// where Goodfellow and colleagues drew random numbers being carried up to data. When the forger
// collapses, every arrow lands in one place, and you can see it without reading a single number.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent, text) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  if (parent) parent.append(e);
  return e;
};
const pct = (v) => `${Math.round(100 * v)}%`;

/** Shares per bin across the shown range, plus the shares past each edge. */
export function bins(values, [lo, hi], binW) {
  const n = Math.round((hi - lo) / binW);
  const counts = new Array(n).fill(0);
  let below = 0, above = 0;
  for (const v of values) {
    if (v < lo) below++;
    else if (v >= hi) { if (v === hi) counts[n - 1]++; else above++; }
    else counts[Math.min(n - 1, Math.floor((v - lo) / binW))]++;
  }
  const N = values.length || 1;
  return { shares: counts.map((c) => c / N), below: below / N, above: above / N };
}

/** "lllcc" → [{ v: "l", from: 0, to: 2 }, { v: "c", from: 3, to: 4 }] (indexes of checks). */
export function runsOf(states) {
  const out = [];
  for (let i = 0; i < states.length; i++) {
    const last = out[out.length - 1];
    if (last && last.v === states[i]) last.to = i; else out.push({ v: states[i], from: i, to: i });
  }
  return out;
}

const W = 360;

/**
 * Fig. 1. Bars: Siggy's real naps (purple outline) and the forger's fakes (orange), as shares per
 * bin. Green line: the detective's score at every length (0 at the floor, 1 at the top; dashed ½).
 * Shaded bands: the two humps' zones the judge counts. Below: the forger's arrows, from evenly
 * spread random numbers z (−1 to 1) up to the fake each one becomes.
 */
export function drawNaps(svg, { real, fakes, score, zones, shown, arrows = [], binW = 4, yTop = 0.3, h = 214, arrowsH = 80 }) {
  const H = h, pad = { l: 8, r: 26, t: 16 }, base = H - arrowsH, xline = base + 22, zline = H - 16;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const [lo, hi] = shown;
  const X = (m) => pad.l + ((m - lo) / (hi - lo)) * (W - pad.l - pad.r);
  const ph = base - pad.t;
  const Yshare = (s) => base - (Math.min(s, yTop) / yTop) * ph;
  const Yscore = (s) => base - s * ph;
  // the zones, with their names at the top
  for (const [key, [a, b]] of Object.entries(zones)) {
    el("rect", { class: `gn-zone ${key}`, x: X(a), y: pad.t, width: X(b) - X(a), height: ph }, svg);
    el("text", { class: `gn-zlabel ${key}`, x: (X(a) + X(b)) / 2, y: pad.t - 4, "text-anchor": "middle" }, svg, key === "catnap" ? "catnap zone" : "long-nap zone");
  }
  // the score's scale on the right, and its middle (½)
  const g = el("g", { class: "gn-axes" }, svg);
  el("line", { class: "gn-half", x1: pad.l, x2: W - pad.r, y1: Yscore(0.5), y2: Yscore(0.5) }, g);
  for (const [s, t] of [[1, "1"], [0.5, "\u00bd"], [0, "0"]]) el("text", { class: "gn-slab", x: W - pad.r + 4, y: Yscore(s) + 3.5 }, g, t);
  el("text", { class: "gn-slab", x: W - 2, y: pad.t - 7, "text-anchor": "end" }, g, "score");
  // the bars: real first (outline), fakes on top
  const rb = bins(real, shown, binW), fb = bins(fakes, shown, binW);
  const bw = X(lo + binW) - X(lo);
  rb.shares.forEach((s, i) => { if (s > 0) el("rect", { class: "gn-real", x: X(lo + i * binW) + 0.6, y: Yshare(s), width: bw - 1.2, height: base - Yshare(s) }, svg); });
  fb.shares.forEach((s, i) => {
    if (s <= 0) return;
    const x = X(lo + i * binW);
    el("rect", { class: "gn-fake", x: x + 1.6, y: Yshare(s), width: bw - 3.2, height: base - Yshare(s) }, svg);
    if (s > yTop) el("path", { class: "gn-over", d: `M${x + bw / 2 - 4} ${pad.t + 7}L${x + bw / 2} ${pad.t}L${x + bw / 2 + 4} ${pad.t + 7}Z` }, svg);
  });
  // bars past the top: one label per run of neighbors, their shares added (so labels never collide)
  for (let i = 0; i < fb.shares.length; i++) {
    if (fb.shares[i] <= yTop) continue;
    let j = i, sum = 0;
    while (j < fb.shares.length && fb.shares[j] > yTop) sum += fb.shares[j++];
    const xm = (X(lo + i * binW) + X(lo + j * binW)) / 2;
    el("text", { class: "gn-overt", x: xm, y: pad.t + 16, "text-anchor": "middle" }, svg, `${pct(sum)} of fakes`);
    i = j;
  }
  // fakes past the edges
  if (fb.below > 0) el("text", { class: "gn-edge", x: pad.l + 2, y: base - 6 }, svg, `\u25c0 ${pct(fb.below)}`);
  if (fb.above > 0) el("text", { class: "gn-edge", x: W - pad.r - 2, y: base - 6, "text-anchor": "end" }, svg, `${pct(fb.above)} \u25b6`);
  // the detective's score at every length
  if (score) {
    const pts = score.map(([m, s]) => `${X(m).toFixed(1)},${Yscore(s).toFixed(1)}`).join(" ");
    el("polyline", { class: "gn-score", points: pts }, svg);
  }
  // the floor and the minutes
  el("line", { class: "gn-floor", x1: pad.l, x2: W - pad.r, y1: base, y2: base }, g);
  for (let m = lo; m <= hi; m += 20) el("text", { x: X(m), y: base + 12, "text-anchor": "middle" }, g, m === hi ? `${m} min` : String(m));
  // the forger's arrows: random number z (lower line) → fake nap length (upper line)
  const Z = (z) => X(lo + (hi - lo) * (0.15 + 0.35 * (z + 1)));
  el("line", { class: "gn-zl", x1: Z(-1), x2: Z(1), y1: zline, y2: zline }, svg);
  el("line", { class: "gn-xl", x1: pad.l, x2: W - pad.r, y1: xline, y2: xline }, svg);
  el("text", { class: "gn-zt", x: Z(-1) - 4, y: zline + 3.5, "text-anchor": "end" }, svg, "z = \u22121");
  el("text", { class: "gn-zt", x: Z(1) + 4, y: zline + 3.5 }, svg, "1");
  el("text", { class: "gn-zt", x: (Z(-1) + Z(1)) / 2, y: zline + 13, "text-anchor": "middle" }, svg, "random numbers in, fake naps out \u2191");
  for (const [z, m] of arrows) {
    const off = m < lo || m > hi, mm = Math.max(lo, Math.min(hi, m));
    el("line", { class: `gn-arrow${off ? " off" : ""}`, x1: Z(z), y1: zline - 1, x2: X(mm), y2: xline + 5 }, svg);
    el("path", { class: `gn-head${off ? " off" : ""}`, d: `M${X(mm) - 2.6} ${xline + 6}L${X(mm)} ${xline + 1}L${X(mm) + 2.6} ${xline + 6}Z` }, svg);
  }
}

const STATE_NAME = { c: "catnaps only", l: "long naps only", b: "both humps", n: "neither hump" };
export const stateName = (v) => STATE_NAME[v];

/**
 * Fig. 2. The detective's ouch (purple) and the forger's (orange), each the average over the
 * rounds since the last check, against rounds; a dashed line at ref (0.69: every score ½). Under
 * it, the record: one cell per check, colored by what the fakes covered then.
 */
export function drawOuch(svg, { checks, rounds, at = 0, states = "", ref = Math.log(2), yMax = 2, every = 30, h = 132, yStep = 0.5 }) {
  const H = h, pad = { l: 34, r: 10, t: 12 }, base = H - 40, sy = H - 20, sh = 12;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.replaceChildren();
  const X = (t) => pad.l + (t / rounds) * (W - pad.l - pad.r);
  const Y = (v) => base - (Math.min(v, yMax) / yMax) * (base - pad.t);
  const g = el("g", { class: "gn-axes" }, svg);
  for (let v = 0; v <= yMax + 1e-9; v += yStep) {
    el("line", { class: "gn-grid", x1: pad.l, x2: W - pad.r, y1: Y(v), y2: Y(v) }, g);
    el("text", { x: pad.l - 4, y: Y(v) + 3.5, "text-anchor": "end" }, g, String(v));
  }
  el("line", { class: "gn-ref", x1: pad.l, x2: W - pad.r, y1: Y(ref), y2: Y(ref) }, svg);
  el("text", { class: "gn-reft", x: W - pad.r, y: Y(ref) - 3, "text-anchor": "end" }, svg, "0.69: every score \u00bd");
  for (let t = 0; t <= rounds; t += 1000) el("text", { x: X(t), y: base + 11, "text-anchor": t === rounds ? "end" : "middle" }, g, t === rounds ? `${t.toLocaleString("en-US")} rounds` : t.toLocaleString("en-US"));
  el("text", { x: pad.l, y: pad.t - 3 }, g, "ouch");
  for (const [key, cls] of [["d", "gn-ld"], ["g", "gn-lg"]]) {
    let d = "", pen = false;
    for (const c of checks) {
      const v = c[key];
      if (!Number.isFinite(v)) { pen = false; continue; }
      d += `${pen ? "L" : "M"}${X(c.t).toFixed(1)} ${Y(v).toFixed(1)}`; pen = true;
    }
    if (d) el("path", { class: `gn-line ${cls}`, d }, svg);
  }
  if (at > 0) el("line", { class: "gn-now", x1: X(at), x2: X(at), y1: pad.t, y2: sy + sh }, svg);
  // the record strip: what the fakes covered at each check
  el("text", { class: "gn-stt", x: pad.l - 4, y: sy + 9.5, "text-anchor": "end" }, svg, "fakes");
  el("rect", { class: "gn-stbg", x: pad.l, y: sy, width: W - pad.l - pad.r, height: sh }, svg);
  for (const r of runsOf(states)) {
    const x0 = X(r.from * every), x1 = X((r.to + 1) * every);
    el("rect", { class: `gn-st ${r.v}`, x: x0, y: sy, width: Math.max(0.8, x1 - x0), height: sh }, svg);
  }
}

/** A tile for one of the twenty: its end fakes as small orange bars over the real humps' outline. */
export function drawTile(svg, { real, fakes, zones, shown, binW = 6, yTop = 0.35 }) {
  const w = 72, h = 34;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.replaceChildren();
  const [lo, hi] = shown;
  const X = (m) => 1 + ((m - lo) / (hi - lo)) * (w - 2);
  const Y = (s) => h - 2 - (Math.min(s, yTop) / yTop) * (h - 4);
  for (const [key, [a, b]] of Object.entries(zones)) el("rect", { class: `gn-zone ${key}`, x: X(a), y: 1, width: X(b) - X(a), height: h - 3 }, svg);
  const bw = X(lo + binW) - X(lo);
  if (real) bins(real, shown, binW).shares.forEach((s, i) => { if (s > 0) el("rect", { class: "gn-real", x: X(lo + i * binW) + 0.3, y: Y(s), width: bw - 0.6, height: h - 2 - Y(s) }, svg); });
  if (fakes) bins(fakes, shown, binW).shares.forEach((s, i) => { if (s > 0) el("rect", { class: "gn-fake", x: X(lo + i * binW) + 0.9, y: Y(s), width: bw - 1.8, height: h - 2 - Y(s) }, svg); });
  el("line", { class: "gn-floor", x1: 0, x2: w, y1: h - 2, y2: h - 2 }, svg);
}
