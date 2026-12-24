// errchart.js · the graph widget's homework chart: how far a nudge's measured slope lands from a worked-out
// slope, for every nudge size from a tenth to a quadrillionth. Toy 2.5 draws it.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: createErrChart(svg, opts) lays out the scale; draw(state) paints two lines (one way, both ways)
// and a marker at the nudge in use.
//   state  oneWay, bothWays   15 gaps each (check.js gap(), one per NUDGES entry), as shares: 0.017 = 1.7%
//          k                  which nudge is in use (1 = a tenth ... 15 = a quadrillionth)
//          way                "one" | "both": that line is drawn strong, the other faint
// The background bands are the CS231n notes' rule of thumb (check.js verdict()): above 1 in 100 "probably
// wrong", 1 in 10,000 "uncomfortable", 1 in 10 million "loose for a smooth curve", below that "happy".
// A gap of exactly 0 sits on the floor; the floor is 1 in 10 trillion, far below any band.
//
// Philosophical: the chart is a valley. On the left the nudge is too big and the curve's bend spoils it; on
// the right the nudge is too small and the computer's rounding spoils it. The good answer lives at the bottom,
// and a wrong homework answer shows up as a valley with no bottom at all.

import { verdict } from "./check.js";
import { NUDGE_WORDS } from "./words.js";

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
const BANDS = [[0, -2, "probably wrong", "b1"], [-2, -4, "uncomfortable", "b2"], [-4, -7, "loose for a smooth curve", "b3"], [-7, -13, "happy", "b4"]];

export function createErrChart(svg, opts = {}) {
  const { narrowAt = 460 } = opts;
  const SHAPES = {
    wide: { w: 520, h: 250, x0: 14, x1: 506, y0: 10, y1: 206, xl: [1, 5, 10, 15], f: 11 },
    narrow: { w: 340, h: 246, x0: 10, x1: 332, y0: 10, y1: 200, xl: [1, 6, 15], f: 10.5 },
  };
  const TOP = 0, BOT = -13; // log10 of the gap: 1 (100%) at the top, 1e-13 at the floor
  svg.classList.add("ec");
  let S = null, shape = null, last = null;
  const xOf = (k) => S.x0 + 10 + ((k - 1) / 14) * (S.x1 - S.x0 - 20);
  const yOf = (g) => {
    const l = g <= 0 ? BOT : Math.max(BOT, Math.min(TOP, Math.log10(g)));
    return S.y0 + ((TOP - l) / (TOP - BOT)) * (S.y1 - S.y0);
  };

  function build(name) {
    shape = name;
    S = SHAPES[name];
    svg.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`);
    svg.dataset.shape = name;
    svg.replaceChildren();
    const bands = el("g", { class: "ec-bands" }, svg);
    for (const [a, b, word, cls] of BANDS) {
      const ya = yOf(10 ** a), yb = yOf(10 ** b);
      el("rect", { x: S.x0, y: ya, width: S.x1 - S.x0, height: yb - ya, class: cls }, bands);
    }
    const ax = el("g", { class: "ec-axis" }, svg);
    el("line", { x1: S.x0, x2: S.x1, y1: S.y1, y2: S.y1 }, ax);
    for (const k of S.xl) {
      el("line", { x1: xOf(k), x2: xOf(k), y1: S.y1, y2: S.y1 + 4 }, ax);
      const t = el("text", { x: xOf(k), y: S.y1 + 17, "text-anchor": k === 1 ? "start" : k === 15 ? "end" : "middle", "font-size": S.f }, ax);
      t.textContent = NUDGE_WORDS[k];
    }
    const cap = el("text", { x: (S.x0 + S.x1) / 2, y: S.y1 + 34, "text-anchor": "middle", class: "ec-cap", "font-size": S.f }, ax);
    cap.textContent = "smaller nudges \u2192";
    el("g", { class: "ec-now" }, svg);
    el("g", { class: "ec-lines" }, svg);
    // the bands' names go on top of the lines, with a paper-coloured halo, so a line never hides a word
    const words = el("g", { class: "ec-words" }, svg);
    for (const [a, , word] of BANDS) {
      const t = el("text", { x: S.x1 - 6, y: yOf(10 ** a) + 13, "text-anchor": "end", "font-size": S.f }, words);
      t.textContent = word;
    }
    // the band edges in numbers, on the left: the same "1 in N" the panel says
    for (const [p, word] of [[-2, "1 in 100"], [-4, "1 in 10,000"], [-7, "1 in 10 million"], [-10, "1 in 10 billion"]]) {
      const t = el("text", { x: S.x0 + 4, y: yOf(10 ** p) - 3, "font-size": S.f - 0.5, class: "edge" }, words);
      t.textContent = word;
    }
  }

  function draw(state) {
    last = state;
    const { oneWay = [], bothWays = [], k = 2, way = "one" } = state;
    const now = svg.querySelector(".ec-now"), lines = svg.querySelector(".ec-lines");
    now.replaceChildren(); lines.replaceChildren();
    el("line", { x1: xOf(k), x2: xOf(k), y1: S.y0, y2: S.y1, class: "ec-k" }, now);
    for (const [key, gaps] of [["one", oneWay], ["both", bothWays]]) {
      const g = el("g", { class: `ec-series ${key}${key === way ? " on" : ""}` }, lines);
      const pts = gaps.map((v, i) => [xOf(i + 1), yOf(v)]);
      el("path", { d: pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" "), class: "ec-path" }, g);
      pts.forEach(([x, y], i) => el("circle", { cx: x, cy: y, r: i + 1 === k && key === way ? 5.5 : 2.6, class: i + 1 === k && key === way ? "ec-dot now" : "ec-dot" }, g));
    }
    const g = (way === "one" ? oneWay : bothWays)[k - 1];
    svg.setAttribute("aria-label", `How far the measured slope lands from Siggy's answer at each nudge size. At the nudge in use, ${way === "one" ? "one way" : "both ways"}: ${g === undefined ? "nothing yet" : verdict(g)}.`);
  }

  const want = () => ((svg.parentElement?.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  build(want());
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s === shape) return;
      build(s);
      if (last) draw(last);
    }).observe(svg.parentElement);
  }
  return { draw, get shape() { return shape; } };
}
