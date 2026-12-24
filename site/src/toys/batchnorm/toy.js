// toy.js · the bench for Toy 4.8, "Keep It Steady": her totals in, steadied totals out, and her own
// S-curve showing whether her six answers are still clearly different.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3, verdict fixer vC: every move gets an answer in words in
//   #challenge-status, which tour.js shows under her S: the streak and whether it held ("only 4 of 6
//   answers differ, so the streak starts over: switch on Keep it steady"), the undo gap against its
//   0.2, why a newcomer's drag didn't count, the part just done and what's next.)
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews): the S is hers (batch norm sits just before her own
//   nonlinearity); "different answers" are counted to two decimals; answer chips under the S show
//   every reading, so overlapping pictures can't hide one; the storm streak and the undo gap are on
//   screen; the newcomer counts only after at least one training batch; training moves reshuffle.
// v0.1: first build.
//
// Practical: one state object, one render(). The rows are the bars widget (widgets/bars/bars.js),
// whose transform is batchnorm.js, the code the page shows. render() places each thing on her S at
// its steadied total and counts her different answers. Training moves (the layers before her learn,
// a new batch) update her running averages, as a real batch norm layer does. The challenge counts
// only the learner's own moves, in the tour's last step or free play:
//   storm  STORM presses of "the layers before her learn" in a row, each leaving every thing with a
//          different total a different answer (to two decimals)
//   undo   steadying on, her own dials (touched since the last preset) bring every steadied total
//          within UNDO_TOL of her total, for this batch
//   one    steadying on, in use with the running averages, after at least one training batch,
//          dragging the newcomer's total moves her answer by ONE_MOVE or more (impossible with "its
//          own numbers": a batch of one always comes out as beta)
//
// Philosophical: the S-curve is where her numbers become answers. If six different things land on
// the same flat end, they look the same from there on, however different they were to begin with.

import { createBars } from "../../widgets/bars/bars.js";
import { batchStats, normalize, updateRunning, freshRunning, sigmoid } from "../../widgets/bars/batchnorm.js";
import { POOL, NEWCOMER, FIRST_BATCH, START, MOMENTS, RANGES, UNDO_TOL, ONE_MOVE, STORM, totalOf, baseOf, drawBatch, passOn, nextNeuron, distinct, undone, sd, trainedRunning } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:batchnorm";
const ITEMS = [...POOL, NEWCOMER];
const NEW_I = ITEMS.length - 1;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f2 = (v) => (v < 0 && Math.abs(v) >= 0.005 ? "\u2212" : "") + Math.abs(v).toFixed(2);
const f1 = (v) => (v < 0 && Math.abs(v) >= 0.05 ? "\u2212" : "") + Math.abs(v).toFixed(1);
const DONE_NAMES = { storm: "steady through the storm", undo: "undo it", one: "a newcomer that counts" };
// the parts as the verdict line names them, and each in a few words for "Next: ..."
const PART_NAMES = { storm: "Steady through the storm", undo: "Undo it", one: "A newcomer that counts" };
const PART_HOW = {
  storm: `${STORM} training moves, all answers different`,
  undo: "undo it with her dials",
  one: "the bumblebee, in use, on running averages",
};

const state = {
  bases: ITEMS.map((t) => t.base),
  moment: -1,            // -1: the start of training; else an index into MOMENTS
  steps: 0,              // presses of "the layers before her learn" since the last preset
  batch: [...FIRST_BATCH],
  batchSeed: 0,
  steady: false, gamma: 1, beta: 0,
  mode: "train", how: "own",
  running: freshRunning(),
  storm: 0,              // presses in a row (while it counts) after which every answer differed
  one: null,             // { lo, hi }: the newcomer's answers while the learner dragged it, in use
  dials: false,          // the learner moved her stretch or shift since the last preset
  event: null,           // what just happened, for Siggy's card: { kind, … }
  acted: false,          // the learner has done something since the last preset
  done: { storm: false, undo: false, one: false },
};
const layers = () => (state.moment < 0 ? START : MOMENTS[state.moment]);
const totals = () => state.bases.map((b, i) => totalOf(b, layers(), i));
const visible = () => (state.mode === "use" ? [NEW_I] : state.batch);
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";
const oneCounts = () => state.mode === "use" && state.steady && state.how === "running" && state.running.batches >= 1;

/** Her steadied totals for some totals, given the switches (her totals as they are, if steadying is off). */
function received(vals) {
  if (!state.steady) return [...vals];
  if (state.mode === "use" && state.how === "running") return normalize(vals, state.running, state.gamma, state.beta);
  return passOn(vals, { steady: true, gamma: state.gamma, beta: state.beta });
}

// ---------- the bars ----------
const bars = createBars(need("#bars"), {
  items: ITEMS.map((t) => ({ key: t.key, label: t.label, img: `/art/thing-${t.key}.webp` })),
  scores: totals(), range: RANGES.total,
  transform: (vals) => received(vals),
  left: { label: "Her total · from the layers before her", digits: 2 },
  right: { label: "Steadied · into her S-curve", digits: 2, min: RANGES.total.min, max: RANGES.total.max },
  hidden: [], pickLabel: null, idPrefix: "bn",
  onScore: (i, v) => {
    state.bases[i] = baseOf(v, layers(), i);
    state.acted = true;
    if (i === NEW_I && oneCounts()) {
      const a = sigmoid(received([v])[0]);
      state.one = state.one ? { lo: Math.min(state.one.lo, a), hi: Math.max(state.one.hi, a) } : { lo: a, hi: a };
    }
    state.event = { kind: "drag", i };
    if (hunting() && state.one && state.one.hi - state.one.lo >= ONE_MOVE && !state.done.one) finish("one");
    tour.draw();
  },
});
const hiddenKeys = () => { const v = visible(); return ITEMS.filter((_, i) => !v.includes(i)).map((t) => t.key); };

// ---------- training moves ----------
/** A batch passes through in training: the running averages take it in. */
function passBatch() {
  const t = totals();
  state.running = updateRunning(state.running, batchStats(state.batch.map((i) => t[i])));
}
function learn() {
  if (state.mode !== "train") return;
  state.acted = true;
  state.moment = (state.moment + 1) % MOMENTS.length;
  state.steps++;
  passBatch();
  const t = totals(), tv = state.batch.map((i) => t[i]);
  const nn = nextNeuron(received(tv));
  const all = nn.apart === distinct(tv);
  state.event = { kind: "learn", apart: nn.apart, of: tv.length };
  need("#announce").textContent = `Training step ${state.steps}. ${nn.apart} different answers of ${tv.length}.`;
  if (hunting()) {
    state.storm = all ? state.storm + 1 : 0;
    if (state.storm >= STORM && !state.done.storm) finish("storm"); // (its own line replaces the step's)
  }
  tour.draw();
}
function newBatch() {
  if (state.mode !== "train") return;
  state.acted = true;
  const before = { batch: [...state.batch], out: received(state.batch.map((i) => totals()[i])) };
  state.batchSeed++;
  state.batch = drawBatch(state.batchSeed);
  passBatch();
  state.event = { kind: "batch", before };
  tour.draw();
}
function finish(k) {
  state.done[k] = true;
  state.event = { kind: "done", k };
  const n = Object.values(state.done).filter(Boolean).length;
  need("#announce").textContent = `Done: ${DONE_NAMES[k]}. ${n} of 3.`;
  tour.save({ done: { ...state.done }, ...(n === 3 ? { solved: true } : {}) });
}
/** Anything but dragging the newcomer starts its "one at a time" measurement afresh. */
const resetOne = () => { state.one = null; };

// ---------- her S-curve ----------
const S = { x0: 36, x1: 348, top: 14, bot: 168 };
const px = (z) => S.x0 + ((Math.max(-10, Math.min(10, z)) + 10) / 20) * (S.x1 - S.x0);
const py = (a) => S.bot - a * (S.bot - S.top);
const NS = "http://www.w3.org/2000/svg";
const img = (key, size) => { const i = document.createElement("img"); i.src = `/art/thing-${key}.webp`; i.width = size; i.height = size; i.alt = ""; return i; };

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  need('[data-group="challenge"]').hidden = !hunting();
  const t = totals(), vis = visible();
  const tv = vis.map((i) => t[i]), rv = received(tv);
  const nn = nextNeuron(rv);

  bars.set({ scores: t, hidden: hiddenKeys(), showRight: show.includes("steady") });

  // the things on her S
  const g = need("#bn-things");
  g.replaceChildren();
  vis.forEach((idx, k) => {
    const im = document.createElementNS(NS, "image");
    im.setAttribute("href", `/art/thing-${ITEMS[idx].key}.webp`);
    im.setAttribute("x", (px(rv[k]) - 12).toFixed(1));
    im.setAttribute("y", (py(sigmoid(rv[k])) - 12).toFixed(1));
    im.setAttribute("width", "24"); im.setAttribute("height", "24");
    g.append(im);
  });
  need("#bn-svg").setAttribute("aria-label", `Siggy's S-curve. ${vis.map((idx, k) => `${ITEMS[idx].label}: into her S ${f2(rv[k])}, answer ${nn.printed[k]}`).join("; ")}.`);
  // her answers as printed, grouped: every reading visible even when the pictures overlap
  const chips = need("#bn-chips");
  chips.replaceChildren();
  const groups = new Map();
  vis.forEach((idx, k) => { const p = nn.printed[k]; groups.set(p, [...(groups.get(p) || []), idx]); });
  [...groups.entries()].sort((a, b) => Number(b[0]) - Number(a[0])).forEach(([p, idxs]) => {
    const c = document.createElement("span");
    c.className = `bn-chip${idxs.length > 1 ? " many" : ""}`;
    idxs.forEach((idx) => c.append(img(ITEMS[idx].key, 20)));
    const b = document.createElement("b"); b.textContent = p; c.append(b);
    if (idxs.length > 1) { const s = document.createElement("small"); s.textContent = `\u00d7${idxs.length}`; c.append(s); }
    chips.append(c);
  });
  const one = vis.length === 1;
  need("#bn-apart").textContent = one ? nn.printed[0] : `${nn.apart} of ${vis.length}`;
  need("#bn-apart-k").textContent = one ? "In use, her answer " : "Different answers, to two decimals: ";
  need("#bn-apart").dataset.good = String(!one && nn.apart === distinct(tv));
  need("#bn-moment").textContent = state.mode === "use" ? "in use: training's over" : `training step ${state.steps}`;

  // the numbers under the bars (spread first, then average: the same order as her dials)
  const st = batchStats(tv), so = batchStats(rv);
  need("#st-sd").textContent = f2(sd(st)); need("#st-mean").textContent = f2(st.mean);
  need("#out-sd").textContent = f2(sd(so)); need("#out-mean").textContent = f2(so.mean);
  need("#st-k").textContent = one ? "The bumblebee: spread " : "This batch: spread ";

  // the switches and dials
  need("#steady").checked = state.steady;
  need("#gamma").value = String(state.gamma); need("#gamma-out").textContent = f1(state.gamma);
  need("#beta").value = String(state.beta); need("#beta-out").textContent = f1(state.beta);
  $$('input[name="mode"]').forEach((r) => { r.checked = r.value === state.mode; });
  $$('input[name="how"]').forEach((r) => { r.checked = r.value === state.how; });
  need("#use-how").hidden = state.mode !== "use";
  need("#learn").disabled = state.mode !== "train";
  need("#new-batch").disabled = state.mode !== "train";
  need("#run-mean").textContent = f2(state.running.mean);
  need("#run-sd").textContent = f2(Math.sqrt(state.running.variance));
  need("#run-n").textContent = String(state.running.batches);

  // the challenge: undo is judged on what's on screen right now (the others when they happen)
  const gap = Math.max(...tv.map((x, i) => Math.abs(rv[i] - x)));
  if (hunting() && state.mode === "train" && state.steady && state.dials && !state.done.undo && undone(tv, rv)) finish("undo");
  need("#undo-gap").textContent = state.mode === "train" && state.steady ? `Right now the biggest gap between a steadied total and her total is ${f2(gap)}.` : "";
  need("#storm-n").textContent = hunting() && !state.done.storm ? ` · ${state.storm} so far` : "";
  const d = state.done, n = Object.values(d).filter(Boolean).length;
  for (const k of Object.keys(d)) {
    $$(`[data-tick="${k}"]`).forEach((el) => { el.dataset.done = String(d[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) {
      row.dataset.right = String(d[k]);
      $("[data-check]", row).textContent = d[k] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[k] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = verdict({ n, gap });
  need("[data-bench]").dataset.solved = String(n === 3);
  cardNow = { nn, tv, rv, so };
}

// ---------- the answer to each move, in words ----------
// tour.js shows #challenge-status under her S on the challenge step and in free play. Every
// condition here is the one learn(), finish() and render() use to count a part.
function verdict({ n, gap }) {
  const d = state.done, e = state.event, tally = `${n} of 3 done.`;
  if (n === 3) return "All three. Steady through the storm, undone by her own dials for one batch, and fair to a newcomer: that's batch norm.";
  if (!hunting()) return tally;
  const first = ["storm", "undo", "one"].find((k) => !d[k]);
  if (e?.kind === "done") return `\u2713 ${PART_NAMES[e.k]}! ${tally} Next: ${PART_HOW[first]}.`;
  if (!state.acted) return `Now it counts: try ${PART_HOW[first]}. ${tally}`;
  if (e?.kind === "learn" && !d.storm) {
    return state.storm > 0
      ? `Streak ${state.storm} of ${STORM}: ${e.apart} different answers. Press it again. ${tally}`
      : `Not yet: only ${e.apart} of ${e.of} answers differ. ${state.steady ? "The streak starts over" : "Switch on Keep it steady"}. ${tally}`;
  }
  if (state.mode === "use" && !d.one) {
    const why = !state.steady ? "a newcomer counts only with Keep it steady on"
      : state.how !== "running" ? "with its own numbers, its answer can't move: pick the running averages"
      : state.running.batches < 1 ? "the running averages haven't trained yet: make a training move first"
      : state.one ? `her answer moved ${(state.one.hi - state.one.lo).toFixed(2)}; it needs ${ONE_MOVE.toFixed(2)}: drag farther`
      : "drag the bumblebee's total and watch her answer";
    return `Not yet: ${why}. ${tally}`;
  }
  if (state.mode === "train" && state.steady && !d.undo) {
    return `Not yet: ${state.dials ? `the biggest gap is ${f2(gap)}; Undo it needs ${UNDO_TOL} or less` : "Undo it needs her stretch and shift, moved by you"}. ${tally}`;
  }
  return `Not yet: nothing new. Next: ${PART_HOW[first]}. ${tally}`;
}

// ---------- Siggy's card, where it depends on what just happened ----------
let cardNow = {};
function card({ mode, step }) {
  const e = state.event, c = cardNow;
  const id = mode === "free" ? "free" : step.id;
  if (e?.kind === "learn" && (id === "drift" || id === "steady")) {
    const all = e.apart === e.of;
    if (state.steady) return { face: "amazed", say: `Training step ${state.steps}. My totals jumped, but my steadied totals barely moved: average 0 and spread 1 again, with only the layers' little reshuffle coming through. I still give ${e.apart} different answers of ${e.of}.` };
    return { face: all ? "happy" : "puzzled", say: `Training step ${state.steps}. Now I give only ${e.apart} different ${e.apart === 1 ? "answer" : "answers"} for my ${e.of} things.${all ? " Lucky this time: my totals landed near the steep middle." : " The rest landed on a flat end of my S, where they all get nearly the same answer."}` };
  }
  if (id === "together" && e?.kind === "drag" && state.steady) {
    return { face: "puzzled", say: `One total moved, and all six steadied totals moved with it: the batch's spread is now ${f2(sd(batchStats(c.tv)))} and its average ${f2(batchStats(c.tv).mean)}, and every thing is measured against them.` };
  }
  if (id === "together" && e?.kind === "batch" && state.steady) {
    const kept = state.batch.find((i) => e.before.batch.includes(i));
    if (kept === undefined) return { face: "happy", say: "A whole new batch, nobody stayed. Try again: look for a thing that stays in." };
    const was = e.before.out[e.before.batch.indexOf(kept)], now = c.rv[state.batch.indexOf(kept)];
    return { face: "amazed", say: `The ${ITEMS[kept].label} stayed in, with the same total. But in its old batch its steadied total was ${f2(was)}, and now it's ${f2(now)}. Same thing, different batch-mates, different number.` };
  }
  if (id === "dials" && state.steady && (state.gamma !== 1 || state.beta !== 0)) {
    return { face: "blep", say: `My steadied totals now have spread ${f2(sd(c.so))} and average ${f2(c.so.mean)}. After steadying, my stretch becomes their spread and my shift their average, whatever my totals were.` };
  }
  if (id === "use" && state.mode === "use" && state.steady) {
    if (state.how === "own") return { face: "puzzled", say: `On its own, the bumblebee is its own average, with no spread. Take the average away and nothing's left: whatever its total, its steadied total is just my shift, ${f2(state.beta)}, and I always answer ${sigmoid(state.beta).toFixed(2)}.` };
    return { face: "happy", say: `With my running averages (spread ${f2(Math.sqrt(state.running.variance))}, average ${f2(state.running.mean)}, from ${state.running.batches} batches of training), the bumblebee's own total matters again, and it would get the same answer whoever arrived with it. Drag it and watch my answer move.` };
  }
  if (e?.kind === "done" && (id === "challenge" || id === "free")) {
    const n = Object.values(state.done).filter(Boolean).length;
    const said = {
      storm: "Steady through the storm! The layers before me kept changing, and my answers stayed clearly different.",
      undo: "Undone! My stretch matched this batch's spread and my shift its average, so I got my own totals back: batch norm can even do nothing at all. (One pair of dials can only do that for one batch at a time, though.)",
      one: "The newcomer counts! With running averages from training, one thing's own total matters, even with no batch around it.",
    };
    return { face: "amazed", say: `${said[e.k]} ${n === 3 ? "That's all three!" : `${n} of 3.`}` };
  }
  if ((id === "challenge" || id === "free") && state.mode === "use" && state.steady && state.how === "running" && !state.done.one) {
    if (state.running.batches < 1) return { face: "puzzled", say: "My running averages haven't seen a single batch of training yet: they're still the starting values. Switch back to training and press \u201cThe layers before her learn\u201d or \u201cNew batch\u201d first." };
    // the most its answer could move if its total went from one end of the bar to the other
    const [lo, hi] = [RANGES.total.min, RANGES.total.max].map((x) => sigmoid(received([x])[0]));
    if (Math.abs(hi - lo) < ONE_MOVE) return { face: "puzzled", say: `My stretch and shift squeeze the bumblebee onto a flat end of my S: even dragging its total from one end to the other would move my answer by only ${Math.abs(hi - lo).toFixed(2)}. A stretch near 1 and a shift near 0 would put it back in the steep middle.` };
  }
  if (id === "free") return { face: "happy", say: "Everything's on the bench. Make the layers before me learn, steady me, undo me, put me to use." };
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.reset) {
    Object.assign(state, {
      bases: ITEMS.map((x) => x.base), moment: -1, steps: 0, batch: [...FIRST_BATCH], batchSeed: 0,
      steady: false, gamma: 1, beta: 0, mode: "train", how: "own", running: freshRunning(),
    });
  }
  if (set.steady) state.steady = true;
  if (set.trained) state.running = trainedRunning();
  state.storm = 0; state.dials = false; state.event = null; state.acted = false; resetOne();
}

// ---------- wiring ----------
need("#learn").addEventListener("click", learn);
need("#new-batch").addEventListener("click", newBatch);
need("#steady").addEventListener("change", (e) => { state.steady = e.target.checked; state.event = null; state.acted = true; resetOne(); tour.draw(); });
need("#gamma").addEventListener("input", (e) => { state.gamma = Number(e.target.value); state.dials = true; state.event = null; state.acted = true; resetOne(); tour.draw(); });
need("#beta").addEventListener("input", (e) => { state.beta = Number(e.target.value); state.dials = true; state.event = null; state.acted = true; resetOne(); tour.draw(); });
$$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => { state.mode = r.value; state.event = null; state.acted = true; resetOne(); tour.draw(); }));
$$('input[name="how"]').forEach((r) => r.addEventListener("change", () => { state.how = r.value; state.event = null; state.acted = true; resetOne(); tour.draw(); }));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const [k, v] of Object.entries(tour.load().done || {})) if (k in state.done) state.done[k] = Boolean(v);
tour.start();
