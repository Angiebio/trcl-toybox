// toy.js · the bench for Toy 4.5, "Skip the Queue": the same stack plain and with skips, one block up close.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). Two views share the sliders. "The whole stack": the ladder
// (ladder.js) with two lines, plain (purple, dashed) and with skips (green), the signal reaching the clue
// through each, and the road-length bars. "One block": the picked layer's block drawn as a relay (view.js),
// its two roads lit, written out and added. The inspector on the right shows the picked layer of the skip
// stack: its total, its own road (pull × slope), what the block passes back (1 + that), and a sketch of its
// bend. Missions tick once met by a setting the learner made (state.touched) and stay ticked.
//
// Philosophical: the plain line is drawn on every screen, so the skip is always a comparison, never a claim.

import { createLadder, createBendSketch, createRoadBars } from "../../widgets/graph/ladder.js";
import { createGraph, fmt } from "../../widgets/graph/view.js";
import { BENDS } from "../../widgets/graph/chain.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { RANGES, START, MISSIONS, BLOCK_LOOK, work, block, meets } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`skip/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const p4 = (v) => (v === 0 ? "0" : Number(v.toPrecision(4)).toString().replace("-", "\u2212"));

const state = { ...START, view: "stack", layer: 1, lit: false, touched: false, done: new Set() };
const bench = need("[data-bench]");
const ladder = createLadder(need("#ladder"), {
  onPick: (i) => { state.layer = Math.max(1, Math.min(state.depth, i || 1)); tour.draw(); },
});
const bars = createRoadBars(need("#sk-bars"));
const sketch = createBendSketch(need("#sk-sketch"));
const blockView = createGraph(need("#sk-block"), {
  graph: block(START, START.clue).graph, look: BLOCK_LOOK, end: "o", blameWord: "slope", localFmt: p4,
  wide: { w: 556, h: 316, col: 113, row: 118, x0: 54, y0: 88, r: 25 },
  narrow: { w: 344, h: 400, col: 92, row: 82, x0: 78, y0: 40, r: 23 },
  // any step, tapped or chosen with Enter, lights (or dims) the two roads from the block's input to its output
  onPick: () => { state.lit = !state.lit; tour.draw(); },
});

// The block's two roads, written out: each slope labelled by its arrow, then the two added.
function roadsLine(b) {
  const name = (id) => BLOCK_LOOK[id].name;
  const one = (r) => r.slopes.map((s, k) => `<span class="f">${p4(s)}<small>${name(r.path[k])} \u2192 ${name(r.path[k + 1])}</small></span>`).join('<span class="op">\u00d7</span>') +
    `<span class="op">=</span><b>${p4(r.product)}</b>`;
  const layer = b.roads.find((r) => r.path.length > 2), skip = b.roads.find((r) => r.path.length === 2);
  const sum = layer.product + skip.product;
  return `<span class="road"><span class="lead-in">Around, on the skip:</span> ${one(skip)}</span>` +
    `<span class="road"><span class="lead-in">Through the layer:</span> ${one(layer)}</span>` +
    `<span class="road total-line"><span class="lead-in">Together, the block passes back:</span> ${p4(skip.product)} + ${p4(layer.product).replace(/^\u2212/, "(\u2212") + (layer.product < 0 ? ")" : "")} = <b>${p4(sum)}</b></span>`;
}

function inspect(w) {
  const k = state.layer, l = w.skip.layers[k - 1];
  need("#sk-layer-k").max = String(state.depth);
  need("#sk-layer-k").value = String(k);
  need("#sk-layer-out").textContent = `${k} of ${state.depth}`;
  const sl = p4(BENDS[state.bend].d(l.total));
  const eq = p4(state.pull * Number(sl.replace("\u2212", "-"))) === p4(l.road) ? "=" : "\u2248";
  need("#sk-layer-say").innerHTML =
    `<b>Layer ${k}</b> (with its skip): total <b>${fmt(l.total, 3)}</b> \u00b7 slope <b>${sl}</b> \u00b7 ` +
    `its own road, pull \u00d7 slope = ${fmt(state.pull, 1)} \u00d7 ${sl} ${eq} <b class="g">${p4(l.road)}</b> \u00b7 ` +
    `the block passes back 1 + ${p4(l.road).replace(/^\u2212/, "(\u2212") + (l.road < 0 ? ")" : "")} = <b class="g">${p4(l.factor)}</b>.`;
  sketch.draw({ bend: state.bend, total: l.total });
}

let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  $$("[data-view]").forEach((d) => { d.hidden = d.dataset.view !== state.view; });
  $$('input[name="sk-view"]').forEach((i) => { i.checked = i.value === state.view; });
  state.layer = Math.max(1, Math.min(state.depth, state.layer));
  const w = work(state);
  const series = [{ key: "plain", label: "plain", signal: w.plain.signal, cls: "plain" }];
  if (show.includes("skips")) series.unshift({ key: "skip", label: "with skips", signal: w.skip.signal, cls: "skip" });
  ladder.draw({ series, picked: show.includes("layer") ? state.layer : null });
  need("#ladder").setAttribute("aria-label", `A stack of ${state.depth} layers. Through the plain stack, ${sizeWords(w.plainBottom)} reaches the clue` +
    (show.includes("skips") ? `; through the stack with skips, ${sizeWords(w.skipBottom)}.` : "."));
  need("#sk-bottoms").innerHTML = `<span>Through the plain stack: <b class="p">${sizeWords(w.plainBottom)}</b></span>` +
    (show.includes("skips") ? `<span>Through the stack with skips: <b>${sizeWords(w.skipBottom)}</b> <span>after ${state.depth} layer${state.depth === 1 ? "" : "s"}</span></span>` : "");
  if (show.includes("roads")) bars.draw({ share: w.share });
  need("#sk-roads-cap").textContent = `${state.depth} skips make ${state.depth <= 20 ? (2 ** state.depth).toLocaleString("en-US") : `2 to the ${state.depth}th, over a billion,`} roads from the top to the clue. The bars add them up by how many layers they pass through.`;

  // the block: layer k's block in the skip stack, fed the input that layer really gets
  const b = block(state, w.skip.layers[state.layer - 1].input);
  blockView.draw({ run: b.run, show: { blame: false, local: true }, picked: state.lit ? "s" : null, path: state.lit ? b.roads.map((r) => r.path) : null });
  need("#sk-block-head").textContent = `Layer ${state.layer}'s block, fed the input it gets in the stack (${fmt(w.skip.layers[state.layer - 1].input, 3)}).`;
  need("#sk-block-line").innerHTML = roadsLine(b);

  for (const [id, r] of Object.entries(RANGES)) {
    const sl = need(`#sk-${id}`);
    Object.assign(sl, { min: r.min, max: r.max, step: r.step });
    sl.value = state[id];
    need(`#sk-${id}-out`).textContent = id === "depth" ? String(state[id]) : fmt(state[id], id === "clue" ? 2 : 1);
  }
  $$('input[name="sk-bend"]').forEach((i) => { i.checked = i.value === state.bend; });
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
    ? "All four missions done. A skip adds a road whose slope is exactly 1: a way around, not a guarantee."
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
      ? "Four for four. The shortcut keeps a road open; it doesn't promise what arrives."
      : "Everything's on the bench. Switch between the whole stack and one block, and try to break my skips.",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["depth", "bend", "pull", "mood", "clue", "view", "layer"]) if (k in set) state[k] = set[k];
  state.lit = state.view === "block";
  state.touched = false;
}

function changed() { state.touched = true; tour.draw(); }
for (const id of Object.keys(RANGES)) need(`#sk-${id}`).addEventListener("input", (e) => { state[id] = +e.target.value; changed(); });
$$('input[name="sk-bend"]').forEach((i) => i.addEventListener("change", () => { state.bend = i.value; changed(); }));
$$('input[name="sk-view"]').forEach((i) => i.addEventListener("change", () => { state.view = i.value; state.lit = i.value === "block"; tour.draw(); }));
need("#sk-layer-k").addEventListener("input", (e) => { state.layer = +e.target.value; tour.draw(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:skip", apply, render, card });
for (const k of tour.load().missions || []) if (MISSIONS.some((m) => m.key === k)) state.done.add(k);
tour.start();
