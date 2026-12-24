// widgets/attention/view.js · the attention widget's pictures: a sentence, a compass, a mix, a grid.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: four small views, each built once into a root element and redrawn with draw():
//
//   createSentence(el, { onPick })                 word chips; under each, a bar for its share
//     .draw({ words, shares, looker, picked })     (shares print to 2 decimals, largest-remainder
//                                                  rounded, so a row of them adds up to 1.00)
//   createCompass(el, { range, snap, onQuery })    a square with the origin in the middle; each key
//     .draw({ keys: [{ label, vec }], query, picked })  is a thin arrow, the query a thick orange one.
//                                                  Press or drag anywhere to move the query's tip
//                                                  (snapped to `snap`); sliders on the page do the
//                                                  same for keyboards and screen readers.
//   createMix(el, { range })                       each value as a point, the mix as a star, and a
//     .draw({ values: [{ label, vec }], shares, mix })  spoke to every value as thick as its share
//   createHeat(el, { caption })                    a grid (a real <table>): one row per looking word,
//     .draw({ words, rows, picked, rowLabels, cols })   one column per word looked at, shaded by share
//
// Philosophical: attention is easy to say ("look at the right word") and easy to over-read ("so the
// model understands"). Every picture here shows a number it can point to: a dot product, a share,
// a weighted average. The pictures never claim more than the arithmetic did.

import { roundShares } from "../bars/display.js";
import { placeLabels } from "../words/map.js";

const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
function h(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== false && v !== null && v !== undefined) e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of kids) e.append(c);
  return e;
}
const f1 = (n) => n.toFixed(1);
export const fmt = (n, d = 2) => (n < 0 && Math.abs(n) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(n).toFixed(d);
/** Shares printed to 2 decimals, adding up to exactly 1.00. */
export const printShares = (shares) => roundShares(shares, 2).map((v) => v.toFixed(2));

// ---------- the sentence ----------
export function createSentence(root, { onPick } = {}) {
  if (!root) throw new Error("attention: createSentence needs a root element");
  root.classList.add("att-sent");
  let built = "";
  let chips = [];
  root.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-word-i]");
    if (b && onPick) onPick(Number(b.dataset.wordI));
  });
  function draw({ words, shares = null, looker = -1, picked = -1, pickable = !!onPick }) {
    const key = words.join(" ") + pickable;
    if (key !== built) {
      built = key;
      root.replaceChildren();
      chips = words.map((w, i) => {
        const bar = h("span", { class: "att-chip__fill" });
        const num = h("span", { class: "att-chip__share" });
        const word = pickable ? h("button", { type: "button", class: "att-chip__w", "data-word-i": i, text: w }) : h("span", { class: "att-chip__w", text: w });
        const chip = h("span", { class: "att-chip" }, [word, h("span", { class: "att-chip__bar", "aria-hidden": "true" }, [bar]), num]);
        root.append(chip);
        return { chip, bar, num, word };
      });
    }
    const printed = shares ? printShares(shares) : null;
    chips.forEach((c, i) => {
      c.chip.dataset.looker = String(i === looker);
      c.chip.dataset.picked = String(i === picked);
      c.bar.style.height = shares ? `${(shares[i] * 100).toFixed(1)}%` : "0%";
      c.num.textContent = printed ? printed[i] : "";
      if (c.word.tagName === "BUTTON") {
        c.word.setAttribute("aria-pressed", String(i === picked));
        c.word.setAttribute("aria-label", `${words[i]}${printed ? `, share ${printed[i]}` : ""}`);
      }
    });
  }
  return { draw };
}

// ---------- the compass (queries and keys) ----------
const C = 340, CM = C / 2, CE = 22;
export function createCompass(root, { range = 3, snap = 0.1, onQuery, ariaLabel = "The query and the keys" } = {}) {
  if (!root) throw new Error("attention: createCompass needs a root element");
  root.classList.add("att-compass");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${C} ${C}`, class: "att-compass__svg", role: "img", "aria-label": ariaLabel }, root);
  const defs = el("defs", {}, svg);
  for (const [id, cls] of [["att-kh", "khead"], ["att-qh", "qhead"]]) {
    const m = el("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0L10 5L0 10Z", class: cls }, m);
  }
  const gGrid = el("g", { class: "att-grid", "aria-hidden": "true" }, svg);
  const gKeys = el("g", { class: "att-keys", "aria-hidden": "true" }, svg);
  const gQ = el("g", { class: "att-q", "aria-hidden": "true" }, svg);
  const gLab = el("g", { class: "att-labs", "aria-hidden": "true" }, svg);
  const toS = ([x, y]) => [CM + (x / range) * (CM - CE), CM - (y / range) * (CM - CE)];
  const toW = (px, py) => [((px - CM) / (CM - CE)) * range, (-(py - CM) / (CM - CE)) * range];
  for (let v = -Math.floor(range); v <= range; v++) {
    const [x] = toS([v, 0]), [, y] = toS([0, v]);
    el("line", { x1: f1(x), x2: f1(x), y1: CE / 2, y2: C - CE / 2, class: v === 0 ? "axis" : "tick" }, gGrid);
    el("line", { y1: f1(y), y2: f1(y), x1: CE / 2, x2: C - CE / 2, class: v === 0 ? "axis" : "tick" }, gGrid);
  }
  // the grid snap, plus a gentle click onto the axes (within one step), so "straight up" is easy
  // to hit with a finger
  const snapTo = (v) => { const g = Math.round(v / snap) * snap; return Math.abs(g) <= snap + 1e-9 ? 0 : g; };
  const clamp = (v) => Math.max(-range, Math.min(range, v));
  let dragging = null;
  const set = (e, done) => {
    const r = svg.getBoundingClientRect();
    const [x, y] = toW(((e.clientX - r.left) / r.width) * C, ((e.clientY - r.top) / r.height) * C);
    onQuery?.([+clamp(snapTo(x)).toFixed(2), +clamp(snapTo(y)).toFixed(2)], { dragging: !done });
  };
  if (onQuery) {
    svg.classList.add("is-editable");
    svg.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = e.pointerId;
      svg.setPointerCapture(e.pointerId);
      e.preventDefault();
      set(e, false);
    });
    svg.addEventListener("pointermove", (e) => { if (dragging === e.pointerId) set(e, false); });
    const end = (e) => { if (dragging === e.pointerId) { dragging = null; set(e, true); } };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", (e) => { if (dragging === e.pointerId) dragging = null; });
  }
  function draw({ keys = [], query = null, picked = -1, queryLabel = "query" }) {
    gKeys.replaceChildren(); gQ.replaceChildren(); gLab.replaceChildren();
    const items = [];
    keys.forEach((k, i) => {
      const [x, y] = toS(k.vec);
      el("line", { x1: CM, y1: CM, x2: f1(x), y2: f1(y), class: `key${i === picked ? " picked" : ""}`, "marker-end": "url(#att-kh)" }, gKeys);
      items.push({ i, ax: x, ay: y, text: k.label });
    });
    if (query) {
      const [x, y] = toS(query);
      el("line", { x1: CM, y1: CM, x2: f1(x), y2: f1(y), class: "query", "marker-end": "url(#att-qh)" }, gQ);
      el("circle", { cx: f1(x), cy: f1(y), r: 9, class: "qtip" }, gQ);
    }
    // the query's label goes first, so the keys' labels make room for it
    if (query) { const [x, y] = toS(query); items.unshift({ i: -1, ax: x, ay: y, text: queryLabel, first: true }); }
    for (const l of placeLabels(items, { width: C, height: C })) {
      const t = el("text", { x: f1(l.x + 2), y: f1(l.y + 4.5), class: l.i < 0 ? "qlab" : `klab${l.i === picked ? " picked" : ""}` }, gLab);
      t.textContent = l.text;
    }
  }
  return { draw, toScreen: toS };
}

// ---------- the mix (values and their weighted average) ----------
export function createMix(root, { range = 2, ariaLabel = "The values and their mix" } = {}) {
  if (!root) throw new Error("attention: createMix needs a root element");
  root.classList.add("att-mix");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${C} ${C}`, class: "att-mix__svg", role: "img", "aria-label": ariaLabel }, root);
  const g = el("g", {}, svg);
  const toS = ([x, y]) => [CM + (x / range) * (CM - CE), CM - (y / range) * (CM - CE)];
  function draw({ values, shares, mix, mixLabel = "the mix" }) {
    g.replaceChildren();
    el("line", { x1: CE / 2, x2: C - CE / 2, y1: CM, y2: CM, class: "axis" }, g);
    el("line", { y1: CE / 2, y2: C - CE / 2, x1: CM, x2: CM, class: "axis" }, g);
    const [mx, my] = toS(mix);
    values.forEach((v, i) => {
      const [x, y] = toS(v.vec);
      el("line", { x1: f1(mx), y1: f1(my), x2: f1(x), y2: f1(y), class: "spoke", "stroke-width": f1(0.6 + 9 * shares[i]) }, g);
    });
    const items = [];
    values.forEach((v, i) => {
      const [x, y] = toS(v.vec);
      el("circle", { cx: f1(x), cy: f1(y), r: 5, class: "val" }, g);
      items.push({ i, ax: x, ay: y, text: v.label });
    });
    for (const l of placeLabels(items, { width: C, height: C })) {
      const t = el("text", { x: f1(l.x + 2), y: f1(l.y + 4.5), class: "vlab" }, g);
      t.textContent = l.text;
    }
    const s = 11, pts = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? s * 0.45 : s, a = -Math.PI / 2 + (k * Math.PI) / 5; pts.push(`${f1(mx + r * Math.cos(a))},${f1(my + r * Math.sin(a))}`); }
    el("polygon", { points: pts.join(" "), class: "star" }, g);
    // the star's label sits to its right, or to its left when it would run off the edge
    const lw = mixLabel.length * 7.6, right = mx + 14 + lw <= C - 4;
    const t = el("text", { x: f1(right ? mx + 14 : mx - 14), y: f1(Math.min(C - 6, my + 22)), "text-anchor": right ? "start" : "end", class: "mlab" }, g);
    t.textContent = mixLabel;
  }
  return { draw };
}

// ---------- the grid (every word looking at every word) ----------
export function createHeat(root, { caption = "Who looks at whom", corner = "looks at \u2192" } = {}) {
  if (!root) throw new Error("attention: createHeat needs a root element");
  root.classList.add("att-heat");
  function draw({ words, rows, picked = -1, rowLabels = true, cols = words, title = "" }) {
    const table = h("table", { class: "att-heat__t" });
    table.append(h("caption", { class: title ? "att-heat__cap" : "sr", text: title || caption }));
    const head = h("tr", {}, [rowLabels ? h("th", { scope: "col", class: "att-heat__corner", text: corner }) : ""].filter(Boolean));
    cols.forEach((w) => head.append(h("th", { scope: "col", text: w })));
    table.append(h("thead", {}, [head]));
    const body = h("tbody");
    rows.forEach((shares, r) => {
      const printed = printShares(shares);
      const tr = h("tr", { "data-row": r, "data-picked": String(r === picked) });
      if (rowLabels) tr.append(h("th", { scope: "row", text: words[r] }));
      else tr.append(h("th", { scope: "row", class: "sr", text: words[r] }));
      shares.forEach((s, c) => {
        const td = h("td", { style: `--s:${s.toFixed(3)}`, "data-strong": String(s >= 0.5), text: printed[c] });
        tr.append(td);
      });
      body.append(tr);
    });
    table.append(body);
    root.replaceChildren(table);
  }
  return { draw };
}
