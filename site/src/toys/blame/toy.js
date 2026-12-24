// toy.js · the bench for Toy 2.1, "Pass the Blame": tap a step, nudge it, pass the blame back.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (a 14-year-old's "I can't tell when I've won"): after every change, a mission line under the
//   tracker and in #challenge-status says which mission just landed or what the next one still needs,
//   by name and number: "Not yet for “A toy in the grass”: the pull's blame is +0.140; it needs to be
//   below 0. 0 of 4 done." (widgets/graph/missions.js)
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/blame-v1/): each factor in the written-out multiplication is labeled by its
//   arrow (from → to) and shown to four significant figures, so multiplying what's on screen gives
//   what's on screen; the two-roads relay says "slope" (it has no ouch); a way into the challenge.
//
// Practical: one state object, one render(). Two graph widgets (the vacuum relay and two roads),
// one inspector under them for whichever step is picked: its value, a slider (inputs), the nudge
// buttons, what the nudge did, and the multiplication along its road(s). Missions tick once met
// with a setting the learner made (state.touched), and stay ticked (they're saved with the tour).
//
// Philosophical: the nudge is the honest witness. Blame is a claim about what would happen; a
// nudge is what does happen. The inspector always puts the two side by side.

import { feel, roads } from "../../widgets/graph/graph.js";
import { createGraph, fmt, fmtSigned } from "../../widgets/graph/view.js";
import { GRAPHS, LOOK, ENDS, RANGES, START, MISSIONS, work, meets } from "./relay.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { missionLine, showLine, exactWords } from "../../widgets/graph/missions.js";

const $ = (sel, root = document) => root.querySelector(sel);
// what the green numbers measure: the vacuum relay ends at an ouch (blame), two roads at an urge
const WORD = { relay: "blame", roads: "slope" };
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`blame/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  relay: { ...START.relay },
  roads: { ...START.roads },
  graph: "relay",
  picked: null,
  nudge: null, // { id, by } the last nudge, until something changes
  touched: false,
  done: new Set(),
  fresh: null, // the mission ticked most recently, praised while it's still met
};

// ---------- the widgets ----------
const bench = need("[data-bench]");
const SHAPES = {
  relay: { wide: { w: 556, h: 292, col: 113, row: 128, x0: 50, y0: 98, r: 24 },
    narrow: { w: 344, h: 360, col: 98, row: 73, x0: 118, y0: 34, r: 22 } },
  roads: { wide: { w: 556, h: 296, col: 200, row: 122, x0: 78, y0: 86, r: 26 },
    narrow: { w: 344, h: 270, col: 106, row: 92, x0: 66, y0: 38, r: 24 } },
};
const views = Object.fromEntries(Object.keys(GRAPHS).map((g) => [g, createGraph(need(`#graph-${g}`), {
  graph: GRAPHS[g], look: LOOK[g], end: ENDS[g], ...SHAPES[g], blameWord: WORD[g],
  onPick: (id, how) => {
    state.picked = state.picked === id ? null : id;
    state.nudge = null;
    tour.draw();
    if (how === "key" && state.picked) ($("#gi-slider:not([hidden])") || $("#gi-row:not([hidden]) input") || $("[data-nudge]"))?.focus();
  },
})]));

// ---------- the inspector ----------
// four significant figures: enough that multiplying the shown slopes lands on the shown result
const p4 = (v) => (Number.isInteger(v) ? fmt(v, 0) : fmt(Number(v.toPrecision(4)), Math.max(0, 3 - Math.floor(Math.log10(Math.abs(v)))))).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
const look = (id) => LOOK[state.graph][id];
const label = (id) => look(id).name;
const isInput = (id) => GRAPHS[state.graph].find((n) => n.id === id).op === "input";

// The multiplication along each road from a step to the end, written from the end back (the
// order blame travels), each slope tagged with the runner who passes it on.
function roadLines(id, w) {
  const end = ENDS[state.graph];
  if (id === end) return `The ${label(end)} starts the blame at <b>1</b>: it moves exactly as much as itself.`;
  const rs = roads(GRAPHS[state.graph], w, id, end);
  const one = (r) => {
    // each slope belongs to an arrow, so it's named by the arrow: from → to
    const parts = r.slopes.map((s, k) => `<span class="f">${p4(s)}<small>${label(r.path[k])} → ${label(r.path[k + 1])}</small></span>`).reverse();
    // "≈" only when the shown slopes were rounded; whole numbers multiply exactly
    const exact = r.slopes.every((x) => Number(p4(x).replace("\u2212", "-")) === x);
    return `${parts.join('<span class="op">×</span>')}<span class="op">${exact ? "=" : "≈"}</span><b>${fmt(r.product, 3)}</b>`;
  };
  if (rs.length === 1) return `<span class="lead-in">${WORD[state.graph] === "blame" ? "Blame" : "Slope"} on the ${label(id)} =</span> ${one(rs[0])}`;
  const sum = rs.reduce((t, r) => t + r.product, 0);
  return rs.map((r, k) => `<span class="road"><span class="lead-in">Road ${k + 1}, via ${label(r.path[1])}:</span> ${one(r)}</span>`).join("") +
    `<span class="road total-line"><span class="lead-in">Together:</span> ${rs.map((r) => fmt(r.product, 3)).join(" + ").replace(/\+ −/g, "− ")} = <b>${fmt(sum, 3)}</b></span>`;
}

function inspect(show, w) {
  const id = state.picked;
  const head = need("#gi-head"), row = need("#gi-row"), should = need("#gi-should"), nudge = need("#gi-nudge");
  const felt = need("#gi-felt"), line = need("#gi-line");
  if (!id) {
    head.innerHTML = "Tap any step in the relay to look at it.";
    for (const e of [row, should, nudge]) e.hidden = true;
    felt.textContent = ""; line.innerHTML = "";
    line.hidden = true;
    return;
  }
  const lk = look(id), v = w.value[id];
  head.innerHTML = `<b>${lk.name}</b> <span class="note">${lk.note}</span> = <b class="v">${fmt(v, 3)}</b>` +
    (show.includes("blame") ? ` <span class="bl">${WORD[state.graph]} ${fmtSigned(w.blame[id])}</span>` : "");
  // inputs get their control: a slider, or for "should", two choices
  row.hidden = !(isInput(id) && RANGES[id]);
  should.hidden = id !== "y";
  if (!row.hidden) {
    const sl = need("#gi-slider"), r = RANGES[id];
    Object.assign(sl, { min: r.min, max: r.max, step: r.step });
    sl.value = state[state.graph][id];
    sl.dataset.input = id;
    need("#gi-label").textContent = lk.name;
    need("#gi-out").textContent = fmt(state[state.graph][id], r.step < 0.5 ? 2 : 1);
  }
  if (!should.hidden) $$('input[name="should"]').forEach((i) => { i.checked = +i.value === state.relay.y; });
  nudge.hidden = !show.includes("nudge");
  // what the last nudge did, beside what the blame predicts
  if (state.nudge && state.nudge.id === id && show.includes("nudge")) {
    const end = ENDS[state.graph];
    const f = feel(GRAPHS[state.graph], state[state.graph], id, state.nudge.by, end);
    const d = Math.abs(f.moved[end]) < 0.001 ? 6 : 4;
    felt.innerHTML = `Nudged the ${lk.name} by <b>+${state.nudge.by}</b>: the ${label(end)} moved by <b>${fmtSigned(f.moved[end], d)}</b>. ` +
      `That's <b>${fmt(f.perNudge, 4)}</b> per unit of nudge` +
      (show.includes("line") || show.includes("blame") ? `, and the ${WORD[state.graph]} says <b>${fmt(w.blame[id], 4)}</b>.` : ".");
  } else felt.textContent = "";
  line.hidden = !show.includes("line");
  line.innerHTML = line.hidden ? "" : roadLines(id, w);
}

// ---------- render ----------
let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  $$("[data-graph]").forEach((d) => { d.hidden = d.dataset.graph !== state.graph; });
  $$('input[name="graph"]').forEach((i) => { i.checked = i.value === state.graph; });

  const w = work(state.graph, state[state.graph]);
  const end = ENDS[state.graph];
  const nudged = state.nudge ? feel(GRAPHS[state.graph], state[state.graph], state.nudge.id, state.nudge.by, end).moved : null;
  const path = state.picked && show.includes("line") && state.picked !== end
    ? roads(GRAPHS[state.graph], w, state.picked, end).map((r) => r.path) : null;
  views[state.graph].draw({
    run: w, blame: w.blame, picked: state.picked, moved: show.includes("nudge") ? nudged : null, path,
    show: { blame: show.includes("blame"), local: show.includes("local") },
  });
  inspect(show, w);

  // missions: met now, by the learner's own setting, and remembered once met
  const now = meets(state);
  for (const m of MISSIONS) if (now[m.key] && state.touched && !state.done.has(m.key)) { state.done.add(m.key); state.fresh = m.key; }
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
  const said = solved
    ? "All four missions done. You can read blame like a slope, and that's the heart of backpropagation."
    : missionLine({ missions: MISSIONS, done: state.done, now, touched: state.touched, fresh: state.fresh, why, fits: (m) => m.graph === state.graph });
  need("#challenge-status").textContent = said;
  showLine(need("#mission-say"), said, tour.mode === "free" || step.id === "challenge" || said.startsWith("\u2713"));
  const saved = tour.load();
  if ((saved.missions || []).length !== n || (solved && !saved.solved)) tour.save({ missions: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}

// What a mission still needs, first unmet condition first, with the numbers on screen now (the same
// tests as relay.js's MISSIONS[].check). A blame that's tiny but not zero never reads as 0.
const WHERE = { relay: "the vacuum relay", roads: "the two-roads relay" };
function why(m) {
  if (m.graph !== state.graph) return `it's on ${WHERE[m.graph]}: switch relays at the top`;
  const w = work(m.graph, state[m.graph]), v = w.value, b = w.blame;
  const pull = exactWords(b.w, fmtSigned);
  if (m.key === "flip") return v.y !== 1 ? "\u201cshould\u201d is 0 (leave it alone); it needs a toy (1)" : `the pull's blame is ${pull}; it needs to be below 0`;
  if (m.key === "silent") return b.w !== 0 ? `the pull's blame is ${pull}; it needs to be exactly 0, with the ouch above 0.1` : `the pull's blame is 0, but the ouch is ${fmt(v.L, 3)}; it needs to stay above 0.1`;
  if (m.key === "numb") {
    if (v.x < 0.5) return `the clue is ${fmt(v.x)}; it needs to be 0.5 or more`;
    if (v.y !== 0) return "\u201cshould\u201d is 1 (a toy); it needs a thing to leave alone (0)";
    if (v.L <= 0.8) return `the ouch is ${fmt(v.L, 3)}; it needs to be above 0.8`;
    return `the pull's blame is ${pull}; it needs to stay between \u22120.01 and +0.01`;
  }
  return `the squeak's slope to the urge is ${exactWords(b.s, fmtSigned)}; it needs to be exactly 0`;
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Four for four. Now try guessing a step's blame before you pass it back."
      : "Everything's on the bench. Tap a step to change it or nudge it, and switch relays at the top.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.relay) state.relay = { ...set.relay };
  if (set.roads) state.roads = { ...set.roads };
  if (set.graph) state.graph = set.graph;
  if ("picked" in set) state.picked = set.picked;
  state.nudge = null;
  state.touched = false;
  for (const v of Object.values(views)) v.settle();
  if (step.id === "back") queueMicrotask(() => views.relay.sweep());
}

// ---------- wiring ----------
function changed() { state.nudge = null; state.touched = true; tour.draw(); }
need("#gi-slider").addEventListener("input", (e) => {
  const id = e.target.dataset.input;
  state[state.graph][id] = +e.target.value;
  changed();
});
$$('input[name="should"]').forEach((i) => i.addEventListener("change", () => { state.relay.y = +i.value; changed(); }));
$$("[data-nudge]").forEach((b) => b.addEventListener("click", () => {
  if (!state.picked) return;
  state.nudge = { id: state.picked, by: +b.dataset.nudge };
  tour.draw();
  need("#announce").textContent = need("#gi-felt").textContent;
}));
$$('input[name="graph"]').forEach((i) => i.addEventListener("change", () => {
  state.graph = i.value; state.picked = null; state.nudge = null; tour.draw();
}));
need("#pass-back").addEventListener("click", () => { views[state.graph].sweep(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});
$$("[data-goto-graph]").forEach((b) => b.addEventListener("click", () => {
  if (tour.mode === "tour" && tour.step.id !== "challenge") tour.leave();
  state.graph = b.dataset.gotoGraph; state.picked = null; state.nudge = null;
  tour.draw();
  need(".gr-stage").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}));
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:blame", apply, render, card });
for (const k of tour.load().missions || []) if (MISSIONS.some((m) => m.key === k)) state.done.add(k);
tour.start();
