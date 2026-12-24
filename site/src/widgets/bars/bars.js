// widgets/bars/bars.js · the bars widget: raw scores on the left, what they become on the right.
// v0.3 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.3 (batch 3, Toys 4.8 and 12.3), both opt-in, so Toy 1.5 draws exactly as before:
//   `pickLabel: null` (no favorite tag: batch norm has no favorite), and `editable: false` (scores
//   drawn but not draggable: a next-word model's scores come from the model, not the learner).
// v0.2 · 23DEC2026 · a `format` option, so printed shares can add up to exactly 1
//
// Practical: createBars(root, options) builds one row per item: a picture, a name, an editable
// signed score bar (a real <input type="range"> laid over a drawn bar, so keys, touch and screen
// readers all work), the score, a bar for the transformed value (softmax shares by default), its
// value, and a marker on the favorite (or "tied"). An optional temperature slider sits underneath.
//
//   const bars = createBars(rootEl, {
//     items: [{ key: "mouse", label: "mouse", img: "/art/thing-mouse.webp" }, ...],
//     scores: [2, 1, 3, 0], range: { min: -8, max: 8, step: 0.25 },
//     temperature: 1, tempRange: { min: 0.2, max: 5, step: 0.1 },   // tempRange: null for none
//       (or tempRange: { values: [0.2, 0.25, ..., 5] } for a slider that stops at those values,
//        evenly spaced on the track, so a log-like scale keeps 1.0 near the middle)
//     transform: (scores, T) => softmax(scores, T),                  // the default
//     left: { label: "Score", digits: 2 }, right: { label: "Share", digits: 2, min: 0, max: 1 },
//     hidden: [],                       // keys not in play (left out of the transform, rows hidden)
//     showRight: true, showTemp: true,  // parts a tour can reveal later
//     pickLabel: "her pick", tieLabel: "tied", idPrefix: "bars",   // pickLabel: null for no tag (v0.3)
//     editable: true,                   // false: scores are drawn, not dragged (v0.3)
//     format: (values) => strings,      // how to print the right-hand values (default: toFixed(digits));
//                                       // Toy 1.5 passes largest-remainder rounding (display.js)
//     onScore: (i, value) => {}, onTemp: (T) => {},                  // the learner moved something
//   });
//   bars.set({ scores, temperature, hidden, showRight, showTemp });  // redraws, no callbacks
//   bars.values  -> the transformed values for the items in play (null for hidden ones)
//
// Toy 4.8 (batch norm) passes a transform that normalizes, a signed right range and no pick tag;
// Toy 12.3 (next word) uses the default softmax with a longer, fixed (not draggable) list.
//
// Philosophical: a score is how loudly something calls; a share is how much of one attention it
// gets. Putting them side by side, row by row, lets a learner see that turning one score up
// takes a little from every other share, which no single number on its own can show.

import { softmax, favorites } from "./softmax.js";

const fmt = (n, d) => (n < 0 && Math.abs(n) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(n).toFixed(d);
const pct = (v, { min, max }) => ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * 100;
function h(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== false && v !== null && v !== undefined) e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of kids) e.append(c);
  return e;
}

export function createBars(root, options) {
  if (!root) throw new Error("bars: createBars needs a root element");
  const o = {
    temperature: 1, tempRange: null, transform: softmax, hidden: [], showRight: true, showTemp: true,
    left: { label: "Score", digits: 2 }, right: { label: "Share", digits: 2, min: 0, max: 1 },
    pickLabel: "favorite", tieLabel: "tied", idPrefix: "bars", onScore: null, onTemp: null, format: null, editable: true,
    ...options,
  };
  if (!Array.isArray(o.items) || !o.items.length) throw new Error("bars: no items");
  if (!Array.isArray(o.scores) || o.scores.length !== o.items.length) throw new Error("bars: one score per item, please");
  for (const k of ["min", "max", "step"]) if (typeof o.range?.[k] !== "number") throw new Error(`bars: range.${k} is required`);
  const state = { scores: [...o.scores], temperature: o.temperature, hidden: [...o.hidden], showRight: o.showRight, showTemp: o.showTemp, values: [] };
  const signed = o.range.min < 0 && o.range.max > 0;
  const zeroPct = signed ? pct(0, o.range) : 0;

  // ---------- build ----------
  root.classList.add("bars");
  root.classList.toggle("bars--nopick", o.pickLabel === null);
  root.classList.toggle("bars--fixed", !o.editable);
  root.replaceChildren();
  const head = h("div", { class: "bars__head", "aria-hidden": "true" }, [
    h("span"), h("span", { class: "bars__col bars__col--left", text: o.left.label }), h("span", { class: "bars__col bars__col--right", text: o.right.label }),
  ]);
  root.append(head);
  const rows = o.items.map((item, i) => {
    const id = `${o.idPrefix}-${item.key}`;
    const fill = h("span", { class: "bars__fill" });
    // a fixed score is drawn, not dragged: no slider, and the name is plain text, not a label for one
    const input = o.editable
      ? h("input", { type: "range", id, min: o.range.min, max: o.range.max, step: o.range.step, value: state.scores[i], "data-i": i, "aria-label": `${item.label}: ${o.left.label.toLowerCase()}` })
      : null;
    const out = h("output", { class: "bars__out", for: o.editable ? id : null });
    const rFill = h("span", { class: "bars__fill" });
    const rOut = h("output", { class: "bars__out bars__out--right" });
    const pick = h("span", { class: "bars__pick", hidden: true });
    const row = h("div", { class: "bars__row", "data-key": item.key }, [
      item.img ? h("img", { class: "bars__img", src: item.img, width: 220, height: 220, alt: "" }) : h("span", { class: "bars__img" }),
      o.editable ? h("label", { class: "bars__name", for: id, text: item.label }) : h("span", { class: "bars__name", text: item.label }),
      h("div", { class: `bars__score${signed ? " is-signed" : ""}` }, [h("span", { class: "bars__track" }, [signed ? h("span", { class: "bars__zero", style: `left:${zeroPct}%` }) : "", fill]), ...(input ? [input] : [])]),
      out,
      h("div", { class: "bars__right" }, [h("span", { class: "bars__track" }, [rFill])]),
      rOut,
      pick,
    ]);
    root.append(row);
    return { row, input, fill, out, rFill, rOut, pick };
  });
  let temp = null;
  // A temperature list (tempRange.values) makes the slider step through those values by position.
  const tv = o.tempRange?.values || null;
  const tIndex = (t) => tv.reduce((best, v, i) => (Math.abs(v - t) < Math.abs(tv[best] - t) ? i : best), 0);
  if (o.tempRange) {
    const id = `${o.idPrefix}-temp`;
    const input = tv
      ? h("input", { type: "range", id, min: 0, max: tv.length - 1, step: 1, value: tIndex(state.temperature) })
      : h("input", { type: "range", id, min: o.tempRange.min, max: o.tempRange.max, step: o.tempRange.step, value: state.temperature });
    const out = h("output", { class: "bars__out", for: id });
    const wrap = h("div", { class: "bars__temp" }, [
      h("label", { for: id, text: o.tempRange.label || "Temperature" }), input, out,
      h("p", { class: "bars__ends", "aria-hidden": "true" }, [h("span", { text: o.tempRange.low || "cold: decisive" }), h("span", { text: o.tempRange.high || "hot: dithery" })]),
    ]);
    root.append(wrap);
    temp = { wrap, input, out };
  }

  // ---------- draw ----------
  function draw() {
    const live = o.items.map((it) => !state.hidden.includes(it.key));
    const inPlay = state.scores.filter((_, i) => live[i]);
    const vals = o.transform(inPlay, state.temperature);
    let k = 0;
    state.values = live.map((on) => (on ? vals[k++] : null));
    const printed = o.format ? o.format(vals) : vals.map((v) => fmt(v, o.right.digits));
    let q = 0;
    const printedAll = live.map((on) => (on ? printed[q++] : ""));
    const favs = favorites(inPlay);
    const favKeys = favs.map((j) => o.items.filter((_, i) => live[i])[j].key);
    root.dataset.right = String(state.showRight);
    rows.forEach((r, i) => {
      r.row.hidden = !live[i];
      const s = state.scores[i];
      if (r.input) {
        r.input.value = String(s);
        r.input.setAttribute("aria-valuetext", fmt(s, o.left.digits));
      }
      r.out.textContent = fmt(s, o.left.digits);
      // a signed bar grows from zero, to the right for positive scores, to the left for negative
      const p = pct(s, o.range);
      r.fill.style.left = `${Math.min(p, zeroPct)}%`;
      r.fill.style.width = `${Math.abs(p - zeroPct)}%`;
      r.fill.dataset.sign = s > 0 ? "pos" : s < 0 ? "neg" : "zero";
      const v = state.values[i];
      const rr = o.right;
      const rSigned = rr.min < 0 && rr.max > 0;
      if (v !== null) {
        const q = pct(v, rr), z0 = rSigned ? pct(0, rr) : 0;
        r.rFill.style.left = `${Math.min(q, z0)}%`;
        r.rFill.style.width = `${Math.abs(q - z0)}%`;
        r.rOut.textContent = printedAll[i];
      }
      const isFav = live[i] && favKeys.includes(o.items[i].key);
      r.pick.hidden = !isFav || o.pickLabel === null;
      r.pick.textContent = favKeys.length > 1 ? o.tieLabel : o.pickLabel || "";
      r.row.dataset.pick = String(isFav && o.pickLabel !== null);
    });
    if (temp) {
      temp.wrap.hidden = !state.showTemp;
      temp.input.value = String(tv ? tIndex(state.temperature) : state.temperature);
      temp.input.setAttribute("aria-valuetext", `temperature ${state.temperature}`);
      const tenths = Math.abs(state.temperature * 10 - Math.round(state.temperature * 10)) < 1e-9;
      temp.out.textContent = state.temperature.toFixed(tenths ? 1 : 2); // 1.0, 0.3, but 0.25 and 1.25
    }
  }

  // ---------- input ----------
  root.addEventListener("input", (e) => {
    const t = e.target;
    if (temp && t === temp.input) {
      state.temperature = tv ? tv[Number(t.value)] : Number(t.value);
      draw();
      if (o.onTemp) o.onTemp(state.temperature);
      return;
    }
    if (t.dataset.i === undefined) return;
    const i = Number(t.dataset.i);
    state.scores[i] = Number(t.value);
    draw();
    if (o.onScore) o.onScore(i, state.scores[i]);
  });

  draw();
  return {
    get values() { return [...state.values]; },
    get scores() { return [...state.scores]; },
    get temperature() { return state.temperature; },
    set(patch) {
      if (patch.scores) {
        if (patch.scores.length !== o.items.length) throw new Error("bars: one score per item, please");
        state.scores = [...patch.scores];
      }
      for (const k of ["temperature", "hidden", "showRight", "showTemp"]) if (k in patch) state[k] = Array.isArray(patch[k]) ? [...patch[k]] : patch[k];
      draw();
    },
  };
}
