// tape.js · the tape widget: a sequence laid out left to right, and one recurrent unit unrolled under it.
// v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: two phone fixes from Toy 8.4 at 390px. A caption under the
//   pictures (a rustle's value) gets its own band below them instead of sitting on the grass; and the name
//   column widens to fit its longest label, so "along the belt" no longer clips to "ng the belt".)
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: stillWrong(), the tapes not yet right by number, for the plain
//   verdict line 8.1 and 8.4 now write after every turn of a knob; the drawing is unchanged)
// v0.2 · 24DEC2026 · Flame Johnson (batch 3; Toys 8.1, 8.3, 8.4)
//   v0.2 (the outside reviews): answer lines (lines: [0.5]) in signed rows; only the chip group that changed
//   pulses; chips sit above their arrows; log rows name the last step's size too; row keys can be two lines;
//   sureNum() so a value just under the line never prints as 0.50. sketch.js draws one step on the tanh curve.
//
// Practical: createTape(host, opts) fills `host` with a two-part strip: a fixed column of row names on the
// left, and a scrolling SVG on the right with one column per step. A long sequence scrolls inside its own strip
// (never the page): the scroller is a focusable region, so keyboards and screen readers can reach it too.
//   opts   onPick(i)     a column was tapped (pointer only; each toy gives a slider for the same thing)
//          narrowAt      below this host width (px) the strip draws its compact shape (default 560)
//          label         the scroller's accessible name ("The tape: ...")
//   draw(state):
//     items   [{ kind, img?, text?, sub? }]  the sequence; kind is the toy's word (squeak, woof, quiet, rustle,
//             clue); img is a picture path, text a glyph, sub a small caption under it
//     rows    the unit's rows under the sequence, top to bottom, each one of:
//             { type: "signed", name, sym, values, start?, look?: "box" | "belt", range?, lines?, fmt?, down?, across? }
//                 lines: [0.5] marks ±0.5 in every box (dashed): the toy's answer line
//                 a number per step drawn as a bar up (warm) or down (cool) from its middle line, value under it.
//                 look "belt" draws a conveyor band through the columns (Toy 8.4's cell state).
//             { type: "log", name, sym, values, top?, floor? }
//                 a size per step on a scale where every gridline is 1,000 times smaller (Toy 4.2's grammar)
//             { type: "bars", name, sym, values }
//                 signed bars scaled to the biggest one (each copy's share of blame, Toy 8.1)
//             key     a short line (or lines) under the row's name saying which chip is which ("u\u2193 w\u2192")
//             down    { text(i), fill?(i), cls }  an arrow from the row above into each column, with a chip
//             across  { text(i), fill?(i), cls }  an arrow from each column to the next, with a chip
//                     A chip's text is usually the SAME at every step: that sameness is the lesson (one unit,
//                     reused). fill(i), when given, is a gate's openness from 0 to 1, drawn inside the chip.
//     upTo    the last step read so far (columns after it are faded, their numbers "?"); null for all
//     picked  a column to mark, or null
//     follow  a column to scroll into view after drawing (the newest step), or null
//     aria    the drawing's text equivalent (the toy writes it; it changes as the numbers do)
// When a group of chips (one row's arrows down, or across) changes its numbers, that group pulses once, together
// (not with reduced motion): moving one knob lights up every copy of that knob, and only that knob.
//
// Philosophical: an unrolled recurrent network looks like a long row of different machines. It isn't. It's one
// machine, drawn once per moment, and the chips with the same numbers on them are the proof. When you drag the
// memory pull, every one of them changes at once, because there was only ever one.

import { sizeWords } from "../graph/words.js";

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
const txt = (parent, x, y, s, attrs = {}) => { const t = el("text", { x, y, ...attrs }, parent); t.textContent = s; return t; };
const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A number as the tape prints it: two decimals, a true minus sign, never "-0.00". */
export function tapeNum(v, d = 2) {
  if (!Number.isFinite(v)) return "?";
  const s = v.toFixed(d);
  return Number(s) === 0 ? (0).toFixed(d) : s.replace("-", "\u2212");
}

/** A memory or answer as the toys print it: tapeNum, except that a value just under the "sure" line (from 0.495
 *  up to, not including, 0.5) is cut, not rounded, to four decimals, so 0.49989 reads 0.4998 and never as 0.50. */
export function sureNum(v, line = 0.5) {
  const a = Math.abs(v);
  if (a >= line - 0.005 && a < line) return (v < 0 ? "\u2212" : "") + (Math.floor(a * 1e4) / 1e4).toFixed(4);
  return tapeNum(v);
}

/** The tapes still wrong, by number, for a plain verdict (24 Dec: a 14-year-old couldn't tell right from not
 *  yet). [true, false, false, true, false] -> "tapes 2, 3 and 5"; one -> "tape 3"; all -> "all 5"; none -> "". */
export function stillWrong(rights) {
  const nums = rights.map((r, i) => (r ? 0 : i + 1)).filter(Boolean);
  if (!nums.length) return "";
  if (nums.length === rights.length) return `all ${nums.length}`;
  const list = nums.length === 1 ? String(nums[0]) : `${nums.slice(0, -1).join(", ")} and ${nums[nums.length - 1]}`;
  return `${nums.length === 1 ? "tape" : "tapes"} ${list}`;
}

// gridlines for "log" rows, every three powers of ten, named the way a person says them
const LOG_LINES = [[3, "thousand"], [0, "1"], [-3, "thousandth"], [-6, "millionth"], [-9, "billionth"], [-12, "trillionth"]];

// the two shapes: column width and each row type's height
const SHAPES = {
  wide: { col: 58, most: 104, pad: 34, labels: 92, sounds: 52, img: 30, gap: 24, box: 56, val: 16, log: 98, bars: 66, font: 11, chip: 10.5 },
  narrow: { col: 46, most: 46, pad: 28, labels: 70, sounds: 38, img: 22, gap: 18, box: 34, val: 13, log: 56, bars: 50, font: 10, chip: 9.5 },
};

export function createTape(host, opts = {}) {
  const { onPick = () => {}, narrowAt = 560, label = "The tape" } = opts;
  host.classList.add("tp");
  host.replaceChildren();
  const strip = document.createElement("div");
  strip.className = "tp-strip";
  const labels = el("svg", { class: "tp-labels", "aria-hidden": "true" });
  const scroller = document.createElement("div");
  scroller.className = "tp-scroll";
  scroller.tabIndex = 0;
  scroller.setAttribute("role", "region");
  scroller.setAttribute("aria-label", `${label} (scrolls sideways)`);
  const svg = el("svg", { class: "tp-svg", role: "img" });
  scroller.append(svg);
  strip.append(labels, scroller);
  host.append(strip);

  let S = SHAPES.wide, shape = "wide", last = null, lastChips = {}, lastAvail = 0;
  const head = `tp-head-${Math.random().toString(36).slice(2, 8)}`; // one arrowhead per tape on the page
  const arrow = (attrs, parent) => el("line", { ...attrs, "marker-end": `url(#${head})` }, parent);

  // Each row's top y and height, from the state's rows (the sounds row comes first). When any item has a caption
  // (sub), the sounds row grows a band under the pictures for it: on a phone the caption used to print across
  // the bottom of the picture (Toy 8.4's rustle values on the grass).
  const subBaseline = () => 14 + S.img + S.font - 0.5; // below the picture, measured from the row's top
  function layout(rows, hasSub) {
    let y = 4;
    const sh = hasSub ? Math.max(S.sounds, subBaseline() + 3) : S.sounds;
    const out = [{ type: "sounds", y, h: sh }];
    y += sh;
    for (const r of rows) {
      const gap = r.down ? S.gap : r.type === "log" ? 26 : 8; // a log row's name sits in the band above it
      const h = r.type === "log" ? S.log : r.type === "bars" ? S.bars : S.box + S.val;
      out.push({ ...r, y: y + gap, h, gapTop: y });
      y += gap + h;
    }
    return { rows: out, height: y + 6 };
  }

  function chip(g, x, y, full, fill, cls) {
    // on the compact shape a chip drops its letter ("w 0.80" becomes "0.80"); the name column keeps the key
    const text = shape === "narrow" ? String(full).replace(/^[a-z]+ /, "") : String(full);
    const w = Math.max(20, text.length * S.chip * 0.6 + 6), h = S.chip + 6;
    const c = el("g", { class: `tp-chip ${cls || ""}` }, g);
    el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3 }, c);
    if (fill !== undefined && fill !== null) {
      // a gate's openness, as a bar filling the chip from the left
      el("rect", { class: "tp-fill", x: x - w / 2 + 1.5, y: y + h / 2 - 3.5, width: Math.max(0, (w - 3) * Math.min(1, Math.max(0, fill))), height: 2.5 }, c);
    }
    txt(c, x, y + S.chip * 0.36, text, { "text-anchor": "middle", "font-size": S.chip });
    return c;
  }

  function draw(state) {
    last = state;
    const { items = [], rows = [], upTo = null, picked = null, follow = null, aria = "" } = state;
    const n = items.length;
    const seen = (i) => upTo === null || i <= upTo;
    const L = layout(rows, items.some((it) => it.sub));
    // columns widen to fill a wide screen (up to S.most); a long tape keeps S.col and scrolls
    const avail = scroller.clientWidth || 0;
    lastAvail = avail;
    const col = Math.max(S.col, Math.min(S.most, Math.floor((avail - S.pad - 10) / Math.max(1, n))));
    const W = S.pad + n * col + 10;
    const xOf = (i) => S.pad + (i + 0.5) * col;
    svg.setAttribute("viewBox", `0 0 ${W} ${L.height}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", L.height);
    svg.setAttribute("aria-label", aria);
    svg.dataset.shape = shape;
    svg.replaceChildren();
    const mk = el("marker", { id: head, viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 6, markerHeight: 6, orient: "auto" }, el("defs", {}, svg));
    el("path", { d: "M0 0 L8 4 L0 8 z", class: "tp-head" }, mk);
    labels.setAttribute("viewBox", `0 0 ${S.labels} ${L.height}`);
    labels.setAttribute("width", S.labels);
    labels.setAttribute("height", L.height);
    labels.replaceChildren();

    const gPick = el("g", { class: "tp-pick" }, svg);
    const gBody = el("g", { class: "tp-body" }, svg);
    if (picked !== null && picked >= 0 && picked < n) {
      el("rect", { x: xOf(picked) - col / 2 + 2, y: 2, width: col - 4, height: L.height - 4, class: "tp-col", rx: 4 }, gPick);
    }
    const chipsNow = {}; // chip texts per group ("row 1, down"), to pulse only the groups that changed
    const group = (g, key) => { chipsNow[key] = chipsNow[key] || []; return el("g", { class: "tp-chips", "data-k": key }, g); };

    for (const R of L.rows) {
      const g = el("g", { class: `tp-row tp-${R.type}` }, gBody);
      // the row's name, in the fixed column
      if (R.type === "sounds") {
        txt(labels, S.labels - 6, R.y + R.h / 2 + 1, "heard", { "text-anchor": "end", class: "tp-name" });
        txt(labels, S.labels - 6, R.y + R.h / 2 + 13, "in order", { "text-anchor": "end", class: "tp-sym" });
      } else {
        const mid = R.type === "log" ? R.y - 12 : R.y + (R.h - S.val) / 2;
        txt(labels, S.labels - 6, mid - 1, R.name, { "text-anchor": "end", class: "tp-name" });
        if (R.sym) txt(labels, S.labels - 6, mid + 12, R.sym, { "text-anchor": "end", class: "tp-sym" });
        // the key may be one line or several ("write \u2193", "keep \u2192")
        [].concat(R.key || []).forEach((k, j) => txt(labels, S.labels - 6, mid + 24 + j * 12, k, { "text-anchor": "end", class: "tp-keyline" }));
      }

      if (R.type === "sounds") {
        items.forEach((it, i) => {
          const x = xOf(i), on = seen(i);
          const c = el("g", { class: `tp-item k-${it.kind}${on ? "" : " unseen"}` }, g);
          txt(c, x, R.y + 9, String(i + 1), { "text-anchor": "middle", class: "tp-step", "font-size": S.font - 1 });
          const cy = R.y + 14 + S.img / 2;
          if (it.img) el("image", { href: it.img, x: x - S.img / 2, y: cy - S.img / 2, width: S.img, height: S.img }, c);
          else if (it.text) txt(c, x, cy + 6, it.text, { "text-anchor": "middle", class: "tp-glyph" });
          else el("circle", { cx: x, cy, r: 3.2, class: "tp-quiet" }, c);
          if (it.sub) txt(c, x, R.y + subBaseline(), it.sub, { "text-anchor": "middle", class: "tp-sub", "font-size": S.font - 1.5 });
        });
        continue;
      }

      if (R.type === "signed") {
        const top = R.y, h = S.box, midY = top + h / 2, half = h / 2 - 5;
        const bw = shape === "narrow" ? 18 : Math.min(30, col * 0.4);
        if (R.look === "belt") {
          // the conveyor: one band through every column, rollers underneath
          el("rect", { x: S.pad - 18, y: midY - 9, width: n * col + 22, height: 18, class: "tp-band" }, g);
          for (let k = 0; k <= n * 2; k++) el("circle", { cx: S.pad - 10 + k * (col / 2), cy: midY + 13, r: 2.4, class: "tp-roller" }, g);
        }
        // where the memory starts, before step 1
        if (R.start !== undefined) {
          const sx = S.pad - 16;
          txt(g, sx, midY + 4, R.start, { "text-anchor": "middle", class: "tp-start", "font-size": S.font });
          arrow({ x1: sx + 9, x2: xOf(0) - bw / 2 - 3, y1: midY, y2: midY, class: "tp-arrow" }, g);
        }
        R.values.forEach((v, i) => {
          const x = xOf(i), on = seen(i);
          const c = el("g", { class: `tp-cell${on ? "" : " unseen"}` }, g);
          if (R.look !== "belt") el("rect", { x: x - bw / 2, y: top, width: bw, height: h, class: "tp-box" }, c);
          el("line", { x1: x - bw / 2, x2: x + bw / 2, y1: midY, y2: midY, class: "tp-zero" }, c);
          // the answer lines (say, ±0.5): past them she answers, inside them she doesn't
          for (const l of R.lines || []) for (const sgn of [1, -1]) {
            const ly = midY - sgn * (l / (R.range || 1)) * half;
            el("line", { x1: x - bw / 2 - 2, x2: x + bw / 2 + 2, y1: ly, y2: ly, class: "tp-cut" }, c);
          }
          if (on && Number.isFinite(v)) {
            const len = Math.min(1, Math.abs(v) / (R.range || 1)) * half;
            if (len > 0.4) el("rect", { x: x - bw / 2 + 3, y: v > 0 ? midY - len : midY, width: bw - 6, height: len, class: v > 0 ? "tp-bar pos" : "tp-bar neg" }, c);
            if (R.range && Math.abs(v) > R.range) txt(c, x, v > 0 ? top + 8 : top + h - 2, v > 0 ? "\u25b2" : "\u25bc", { "text-anchor": "middle", class: "tp-over", "font-size": 8 });
          } else if (!on) {
            txt(c, x, midY + 4, "?", { "text-anchor": "middle", class: "tp-q", "font-size": S.font + 1 });
          }
          txt(c, x, top + h + S.val - 3, on ? (R.fmt || tapeNum)(v) : "", { "text-anchor": "middle", class: "tp-val", "font-size": S.font });
        });
        // arrows from the row above, each with its chip (the same pull at every step, or a gate's openness)
        if (R.down) {
          const yA = R.gapTop + 2, yB = top - 2, key = `${R.name}-down`, cg = group(g, key);
          R.values.forEach((_, i) => {
            const x = xOf(i);
            arrow({ x1: x, x2: x, y1: yA, y2: yB, class: `tp-arrow${seen(i) ? "" : " unseen"}` }, g);
            const t = R.down.text(i);
            chipsNow[key].push(t);
            chip(cg, x, (yA + yB) / 2, t, R.down.fill?.(i), `${R.down.cls || ""}${seen(i) ? "" : " unseen"}`);
          });
          g.append(cg); // chips on top of their arrows
        }
        if (R.across) {
          const key = `${R.name}-across`, cg = group(g, key);
          for (let i = 0; i < n - 1; i++) {
            const x1 = xOf(i) + bw / 2 + 1, x2 = xOf(i + 1) - bw / 2 - 1;
            if (R.look !== "belt") arrow({ x1, x2, y1: midY, y2: midY, class: `tp-arrow${seen(i + 1) ? "" : " unseen"}` }, g);
            const t = R.across.text(i + 1);
            chipsNow[key].push(t);
            chip(cg, (x1 + x2) / 2, midY, t, R.across.fill?.(i + 1), `${R.across.cls || ""}${seen(i + 1) ? "" : " unseen"}`);
          }
          g.append(cg);
        }
        continue;
      }

      if (R.type === "log") {
        // the scale runs from a little over a thousand down to a trillionth unless the row says otherwise
        const lt = Math.log10(R.top || 4e3), lf = Math.log10(R.floor || 1e-12);
        const y0 = R.y + 6, y1 = R.y + R.h - 8;
        const yOf = (v) => y0 + ((lt - Math.min(lt, Math.max(lf, Math.log10(Math.abs(v))))) / (lt - lf)) * (y1 - y0);
        for (const [p, word] of LOG_LINES) {
          if (p > lt || p < lf || (shape === "narrow" && p % 6 !== 0)) continue;
          const y = yOf(10 ** p);
          el("line", { x1: S.pad - 18, x2: S.pad + n * col + 6, y1: y, y2: y, class: `tp-grid${p === 0 ? " one" : ""}` }, g);
          txt(labels, S.labels - 6, y + 3.5, word, { "text-anchor": "end", class: "tp-gridlab", "font-size": S.font - 0.5 });
        }
        let d = "", pen = false;
        R.values.forEach((v, i) => {
          if (!seen(i) || !Number.isFinite(v) || v === 0) { pen = false; return; }
          d += `${pen ? "L" : "M"}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)} `;
          pen = true;
        });
        if (d) el("path", { d: d.trim(), class: "tp-logpath" }, g);
        R.values.forEach((v, i) => {
          if (!seen(i)) return;
          const x = xOf(i);
          if (v === 0) {
            const k = 3.5, y = y1;
            el("path", { d: `M${x - k} ${y - k} L${x + k} ${y + k} M${x - k} ${y + k} L${x + k} ${y - k}`, class: "tp-zerox" }, g);
          } else if (Math.abs(v) > 10 ** lt) {
            el("path", { d: `M${x - 4} ${y0 + 4} L${x} ${y0 - 3} L${x + 4} ${y0 + 4} z`, class: "tp-overtri" }, g);
          } else if (Math.abs(v) < 10 ** lf) {
            el("path", { d: `M${x - 4} ${y1 - 4} L${x} ${y1 + 3} L${x + 4} ${y1 - 4} z`, class: "tp-undertri" }, g);
          } else {
            el("circle", { cx: x, cy: yOf(v), r: shape === "narrow" ? 3 : 3.6, class: v < 0 ? "tp-dot neg" : "tp-dot" }, g);
          }
        });
        // the first step's size in words, and the picked one's
        const say = new Set([0, n - 1]);
        if (picked !== null && picked > 1) say.add(picked);
        for (const i of say) {
          const v = R.values[i];
          if (v === undefined || !seen(i)) continue;
          const y = v === 0 ? y1 : yOf(v);
          const below = y < (y0 + y1) / 2;
          const end = i === n - 1 && i !== 0;
          txt(g, xOf(i) + (i === 0 ? -col / 2 + 4 : end ? col / 2 - 4 : 0), y + (below ? 15 : -8), Math.abs(v) > 10 ** lt ? "off the chart" : sizeWords(v),
            { class: `tp-lognote${i === 0 || end ? "" : " picked"}`, "text-anchor": i === 0 ? "start" : end ? "end" : "middle", "font-size": S.font + 0.5 });
        }
        continue;
      }

      if (R.type === "bars") {
        const top = R.y, h = R.h - 14, midY = top + h / 2, half = h / 2 - 3;
        const big = Math.max(1e-12, ...R.values.filter((v, i) => seen(i)).map((v) => Math.abs(v)));
        el("line", { x1: S.pad - 18, x2: S.pad + n * col + 6, y1: midY, y2: midY, class: "tp-grid one" }, g);
        R.values.forEach((v, i) => {
          if (!seen(i)) return;
          const x = xOf(i), len = (Math.abs(v) / big) * half, bw = Math.min(20, col * 0.36);
          if (len > 0.3) el("rect", { x: x - bw / 2, y: v > 0 ? midY - len : midY, width: bw, height: len, class: "tp-blame" }, g);
          txt(g, x, top + h + 12, tapeNum(v, Math.abs(v) < 0.01 && v !== 0 ? 4 : 3), { "text-anchor": "middle", class: "tp-val small", "font-size": S.font - 1.5 });
        });
      }
    }

    // The name column fits its longest label. Every label is right-aligned at the column's edge, so a long one
    // ("along the belt" in the compact shape) runs off the left; widen the column leftward by just that much.
    // getBBox needs the strip on screen: a hidden strip measures 0 wide, keeps the default width, and is
    // measured again when the resize observer redraws it on showing.
    let left = Infinity;
    for (const t of labels.querySelectorAll("text")) { const bb = t.getBBox(); if (bb.width > 0) left = Math.min(left, bb.x); }
    const lw = S.labels + (left < 2 ? Math.ceil(2 - left) : 0);
    labels.setAttribute("viewBox", `${S.labels - lw} 0 ${lw} ${L.height}`);
    labels.setAttribute("width", lw);

    // a tap anywhere in a column picks that step
    for (let i = 0; i < n; i++) {
      const hit = el("rect", { x: xOf(i) - col / 2, y: 0, width: col, height: L.height, class: "tp-hit" }, svg);
      hit.addEventListener("click", () => onPick(i));
    }

    // a group's chips pulse together when its number changes: one knob, reused at every step
    if (!reducedMotion()) {
      for (const [key, texts] of Object.entries(chipsNow)) {
        const sig = texts.join("|");
        if (lastChips[key] !== undefined && lastChips[key] !== sig) svg.querySelector(`.tp-chips[data-k="${key}"]`)?.classList.add("tp-pulse");
      }
    }
    lastChips = Object.fromEntries(Object.entries(chipsNow).map(([k, t]) => [k, t.join("|")]));

    if (follow !== null && follow >= 0 && follow < n) {
      const x = xOf(follow), view = scroller.clientWidth;
      if (x + col > scroller.scrollLeft + view || x - col < scroller.scrollLeft) {
        scroller.scrollTo({ left: Math.max(0, x - view + col * 1.5), behavior: reducedMotion() ? "auto" : "smooth" });
      }
    }
  }

  const want = () => ((host.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  const setShape = (s) => { shape = s; S = SHAPES[s]; };
  setShape(want());
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s === shape && Math.abs((scroller.clientWidth || 0) - lastAvail) < 8) return;
      setShape(s);
      if (last) draw({ ...last, follow: null });
    }).observe(host);
  }
  return {
    draw,
    get shape() { return shape; },
    /** Scroll the strip so a step is in view (a toy's own slider calls this). */
    show(i) { if (last) draw({ ...last, follow: i }); },
  };
}
