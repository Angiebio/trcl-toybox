// toy.js · the bench for Toy 4.2, "The Fading Signal": a tall stack, its settings, the signal passed back.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). The ladder (graph widget, ladder.js) draws the stack on its side
// with the signal's size above every layer. Under it: what reaches the clue, the multiplication that got it
// there, the sliders, and an inspector for one layer (its total, its slope, pull × slope). Missions tick once
// met by a setting the learner made (state.touched) and stay ticked (saved with the tour).
//
// Philosophical: the slider for depth is the whole lesson in one gesture. Drag it and the line on the chart
// tilts down by the same step for every layer added: a fixed factor, compounding.

import { createLadder, createBendSketch } from "../../widgets/graph/ladder.js";
import { BENDS } from "../../widgets/graph/chain.js";
import { fmt } from "../../widgets/graph/view.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { RANGES, BENDS_SHOWN, START, MISSIONS, work, meets } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`fading/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = { ...START, layer: 1, touched: false, done: new Set() };
const bench = need("[data-bench]");
const sketch = createBendSketch(need("#fd-sketch"));
const ladder = createLadder(need("#ladder"), {
  onPick: (i) => { state.layer = Math.max(1, Math.min(state.depth, i || 1)); tour.draw(); },
});

// four significant figures, trailing zeros dropped: 0.2350, 1.5, 0.003264
const p4 = (v) => (v === 0 ? "0" : Number(v.toPrecision(4)).toString().replace("-", "\u2212"));

// The multiplication in the chart's own order, clue to top: (layer 1's factor) × ... × (layer N's) × 1 at
// the top = what reaches the clue. Short stacks show every factor; tall ones the first three and last two.
function line(w) {
  const f = w.layers.map((l, i) => ({ v: l.factor, k: i + 1 }));
  const shown = f.length <= 6 ? f : [...f.slice(0, 3), null, ...f.slice(-2)];
  const cell = (x) => x ? `<span class="f">${p4(x.v)}<small>layer ${x.k}</small></span>` : `<span class="op">\u2026 ${f.length - 5} more \u2026</span>`;
  const exact = f.every((x) => Number(p4(x.v).replace("\u2212", "-")) === x.v);
  return `<span class="lead-in">At the clue:</span> ` + shown.map(cell).join('<span class="op">\u00d7</span>') +
    `<span class="op">\u00d7</span><span class="f">1<small>top</small></span>` +
    `<span class="op">${exact ? "=" : "\u2248"}</span><b>${sizeWords(w.bottom)}</b>`;
}

function inspect(w) {
  const k = state.layer, l = w.layers[k - 1];
  need("#fd-layer-k").max = String(state.depth);
  need("#fd-layer-k").value = String(k);
  need("#fd-layer-out").textContent = `${k} of ${state.depth}`;
  const sl = p4(BENDS[state.bend].d(l.total));
  // "=" only when the numbers as shown multiply to the result as shown; otherwise "≈"
  const eq = p4(state.pull * Number(sl.replace("\u2212", "-"))) === p4(l.factor) ? "=" : "\u2248";
  const bendWord = state.bend === "S" ? "its S's slope" : l.total > 0 ? "ReLU is on: slope" : l.total < 0 ? "ReLU is off: slope" : "ReLU's corner (no slope there; this toy uses 0)";
  need("#fd-layer-say").innerHTML =
    `<b>Layer ${k}</b>: total <b>${fmt(l.total, 3)}</b> \u00b7 ${bendWord} <b>${sl}</b> \u00b7 ` +
    `pull \u00d7 slope = ${fmt(state.pull, 1)} \u00d7 ${sl} ${eq} <b class="g">${p4(l.factor)}</b>. ` +
    `Signal at this layer's answer: <b class="g">${sizeWords(w.signal[k])}</b>. At its input, after passing down through it: <b class="g">${sizeWords(w.signal[k - 1])}</b>.`;
  sketch.draw({ bend: state.bend, total: l.total });
}

let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  state.layer = Math.max(1, Math.min(state.depth, state.layer));
  const w = work(state);
  ladder.draw({ series: [{ key: "plain", label: "signal", signal: w.signal, cls: "main" }], picked: show.includes("layer") ? state.layer : null });
  need("#ladder").setAttribute("aria-label", `A stack of ${state.depth} ${BENDS_SHOWN[state.bend]} layers. The signal is 1 at the top and ${sizeWords(w.bottom)} at the clue.`);
  need("#fd-bottom").innerHTML = `Signal reaching the clue: <b>${sizeWords(w.bottom)}</b> <span>after ${state.depth} layer${state.depth === 1 ? "" : "s"}</span>`;
  need("#fd-line").innerHTML = show.includes("line") ? line(w) : "";
  for (const [id, r] of Object.entries(RANGES)) {
    const sl = need(`#fd-${id}`);
    Object.assign(sl, { min: r.min, max: r.max, step: r.step });
    sl.value = state[id];
    need(`#fd-${id}-out`).textContent = id === "depth" ? String(state[id]) : fmt(state[id], id === "clue" ? 2 : 1);
  }
  $$('input[name="fd-bend"]').forEach((i) => { i.checked = i.value === state.bend; });
  if (show.includes("layer")) inspect(w);

  const now = meets(state);
  for (const m of MISSIONS) if (now[m.key] && state.touched) state.done.add(m.key);
  MISSIONS.forEach((m) => {
    const ok = state.done.has(m.key);
    const tk = need(`[data-mission="${m.key}"]`);
    tk.dataset.right = String(ok);
    tk.setAttribute("aria-label", `${m.title}: ${ok ? "done" : "not yet"}`);
    const rowEl = need(`[data-mission-row="${m.key}"]`);
    rowEl.dataset.right = String(ok);
    $("[data-check]", rowEl).textContent = ok ? "\u2713" : "\u00b7";
    $("[data-check]", rowEl).setAttribute("aria-label", ok ? "done" : "not yet");
  });
  const n = state.done.size;
  need("#tracker-count").textContent = `${n} of ${MISSIONS.length}`;
  const solved = n === MISSIONS.length;
  bench.dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All four missions done. Fading, exploding and the knife edge between them: it's all one multiplication, layer after layer."
    : `${n} of ${MISSIONS.length} missions done so far.`;
  const saved = tour.load();
  if ((saved.missions || []).length !== n || (solved && !saved.solved)) tour.save({ missions: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Four for four. Next door, in Skip the Queue, a shortcut around each layer changes the whole story."
      : "Everything's on the bench. Stack it tall, change the bend, and watch what reaches the clue.",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["depth", "bend", "pull", "mood", "clue", "layer"]) if (k in set) state[k] = set[k];
  state.touched = false;
}

function changed() { state.touched = true; tour.draw(); }
for (const id of Object.keys(RANGES)) need(`#fd-${id}`).addEventListener("input", (e) => { state[id] = +e.target.value; changed(); });
$$('input[name="fd-bend"]').forEach((i) => i.addEventListener("change", () => { state.bend = i.value; changed(); }));
need("#fd-layer-k").addEventListener("input", (e) => { state.layer = +e.target.value; tour.draw(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:fading", apply, render, card });
for (const k of tour.load().missions || []) if (MISSIONS.some((m) => m.key === k)) state.done.add(k);
tour.start();
