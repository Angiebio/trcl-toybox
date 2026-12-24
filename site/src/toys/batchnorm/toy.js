// toy.js · the bench for Toy 4.8, "Keep It Steady": her totals in, what she passes on out, and the
// next neuron's S-curve showing whether it can still tell her things apart.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//
// Practical: one state object, one render(). The rows are the bars widget (widgets/bars/bars.js),
// whose transform is batchnorm.js, the code the page shows. render() places each thing on the next
// neuron's S at the number Siggy passes on for it, and counts how many different answers it gives.
// Training moves (the layers before her learn, a new batch) update her running averages, as a real
// batch norm layer does. The challenge counts only the learner's own moves, in the tour's last step
// or free play:
//   storm  STORM presses of "the layers before her learn" in a row, each leaving the next neuron
//          able to tell apart every thing with a different total
//   undo   steadying on, her own dials (touched since the last preset) bring every number she
//          passes on within UNDO_TOL of her total
//   one    steadying on and in use, dragging the newcomer's total moves the next neuron's answer by
//          ONE_MOVE or more (impossible with "this one alone": a batch of one always comes out as β)
//
// Philosophical: the S-curve is the next neuron's whole world. If six different things land on
// the same flat end, they're the same thing to it, however different they were to Siggy.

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

const state = {
  bases: ITEMS.map((t) => t.base),
  moment: -1,            // -1: the start of training; else an index into MOMENTS
  steps: 0,              // presses of "the layers before her learn" since the last preset
  batch: [...FIRST_BATCH],
  batchSeed: 0,
  steady: false, gamma: 1, beta: 0,
  mode: "train", how: "alone",
  running: freshRunning(),
  storm: 0,              // presses in a row (while it counts) after which every thing was told apart
  one: null,             // { lo, hi }: the newcomer's answers while the learner dragged it, in use
  dials: false,          // the learner moved her stretch or shift since the last preset
  event: null,           // what just happened, for Siggy's card: { kind, … }
  done: { storm: false, undo: false, one: false },
};
const layers = () => (state.moment < 0 ? START : MOMENTS[state.moment]);
const totals = () => state.bases.map((b) => totalOf(b, layers()));
const visible = () => (state.mode === "use" ? [NEW_I] : state.batch);
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";

/** What Siggy passes on for some totals, given the switches. */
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
  left: { label: "Her total · what the layers before make of it", digits: 2 },
  right: { label: "Passed on · to the next neuron", digits: 2, min: RANGES.total.min, max: RANGES.total.max },
  hidden: [], pickLabel: null, idPrefix: "bn",
  onScore: (i, v) => {
    state.bases[i] = baseOf(v, layers());
    if (state.mode === "use" && i === NEW_I && state.steady) {
      const a = sigmoid(received([v])[0]);
      state.one = state.one ? { lo: Math.min(state.one.lo, a), hi: Math.max(state.one.hi, a) } : { lo: a, hi: a };
      if (hunting() && state.one.hi - state.one.lo >= ONE_MOVE && !state.done.one) finish("one");
    }
    state.event = { kind: "drag", i };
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
  state.moment = (state.moment + 1) % MOMENTS.length;
  state.steps++;
  passBatch();
  const t = totals(), tv = state.batch.map((i) => t[i]);
  const nn = nextNeuron(received(tv));
  const all = nn.apart === distinct(tv);
  state.event = { kind: "learn", apart: nn.apart, of: tv.length };
  need("#announce").textContent = `Training step ${state.steps}. The next neuron tells apart ${nn.apart} of ${tv.length}.`;
  if (hunting()) {
    state.storm = all ? state.storm + 1 : 0;
    if (state.storm >= STORM && !state.done.storm) finish("storm"); // (its own line replaces the step's)
  }
  tour.draw();
}
function newBatch() {
  if (state.mode !== "train") return;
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
  need("#announce").textContent = `Done: ${{ storm: "steady through the storm", undo: "undo it", one: "one at a time" }[k]}. ${n} of 3.`;
  tour.save({ done: { ...state.done }, ...(n === 3 ? { solved: true } : {}) });
}
/** Anything but dragging the newcomer starts its "one at a time" measurement afresh. */
const resetOne = () => { state.one = null; };

// ---------- the S-curve ----------
const S = { x0: 36, x1: 348, top: 14, bot: 168 };
const px = (z) => S.x0 + ((Math.max(-10, Math.min(10, z)) + 10) / 20) * (S.x1 - S.x0);
const py = (a) => S.bot - a * (S.bot - S.top);
const NS = "http://www.w3.org/2000/svg";

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  need('[data-group="challenge"]').hidden = !(tour.mode === "free" || tour.step.id === "challenge");
  const t = totals(), vis = visible();
  const tv = vis.map((i) => t[i]), rv = received(tv);
  const nn = nextNeuron(rv);

  bars.set({ scores: t, hidden: hiddenKeys(), showRight: show.includes("steady") });

  // the things on the next neuron's S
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
  need("#bn-svg").setAttribute("aria-label", `The next neuron's S-curve. ${vis.map((idx, k) => `${ITEMS[idx].label}: passed on ${f2(rv[k])}, answer ${nn.printed[k]}`).join("; ")}.`);
  const one = vis.length === 1;
  need("#bn-apart").textContent = one ? `answer ${nn.printed[0]}` : `${nn.apart} of ${vis.length}`;
  need("#bn-apart").closest("span").firstChild.textContent = one ? "In use, the next neuron's " : "The next neuron tells apart ";
  need("#bn-apart").dataset.good = String(!one && nn.apart === distinct(tv));
  $(".bn-range").hidden = one;
  need("#bn-lo").textContent = nn.lo.toFixed(2);
  need("#bn-hi").textContent = nn.hi.toFixed(2);
  need("#bn-moment").textContent = state.mode === "use" ? "in use: training's over" : `training step ${state.steps}`;

  // the numbers under the bars
  const st = batchStats(tv), so = batchStats(rv);
  need("#st-mean").textContent = f2(st.mean); need("#st-sd").textContent = f2(sd(st));
  need("#out-mean").textContent = f2(so.mean); need("#out-sd").textContent = f2(sd(so));
  $(".bn-stats span").firstChild.textContent = one ? "This one: average " : "This batch: average ";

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
  if (hunting() && state.mode === "train" && state.steady && state.dials && !state.done.undo && undone(tv, rv)) finish("undo");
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
  need("#challenge-status").textContent = n === 3
    ? "All three. Steady through the storm, undone by her own dials, and fair to a newcomer: that's batch norm."
    : `${n} of 3 done.`;
  need("[data-bench]").dataset.solved = String(n === 3);
  cardNow = { nn, tv, rv, so };
}

// ---------- Siggy's card, where it depends on what just happened ----------
let cardNow = {};
function card({ mode, step }) {
  const e = state.event, c = cardNow;
  const id = mode === "free" ? "free" : step.id;
  if (e?.kind === "learn" && (id === "drift" || id === "steady")) {
    const all = e.apart === e.of;
    if (state.steady) return { face: "amazed", say: `Training step ${state.steps}. My totals moved, but the numbers I pass on didn't budge: the next neuron still tells apart ${e.apart} of ${e.of}. Whatever the layers before me do, my batch keeps average 0 and spread 1.` };
    return { face: all ? "happy" : "puzzled", say: `Training step ${state.steps}. Now the next neuron can tell apart ${e.apart} of my ${e.of} things.${all ? " Lucky this time: my totals landed near its steep middle." : " The rest landed on a flat end of its S, where they all get the same answer."}` };
  }
  if (id === "together" && e?.kind === "drag" && state.steady) {
    return { face: "puzzled", say: `One total moved, and all six numbers I pass on moved with it: the batch's average is now ${f2(batchStats(c.tv).mean)} and its spread ${f2(sd(batchStats(c.tv)))}, and every thing is measured against them.` };
  }
  if (id === "together" && e?.kind === "batch" && state.steady) {
    const kept = state.batch.find((i) => e.before.batch.includes(i));
    if (kept === undefined) return { face: "happy", say: "A whole new batch, nobody stayed. Try again: look for a thing that stays in." };
    const was = e.before.out[e.before.batch.indexOf(kept)], now = c.rv[state.batch.indexOf(kept)];
    return { face: "amazed", say: `The ${ITEMS[kept].label} stayed in, with the same total. But in its old batch I passed on ${f2(was)} for it, and now ${f2(now)}. Same thing, different batch-mates, different number.` };
  }
  if (id === "dials" && state.steady && (state.gamma !== 1 || state.beta !== 0)) {
    return { face: "blep", say: `The numbers I pass on now have average ${f2(c.so.mean)} and spread ${f2(sd(c.so))}. After steadying, my shift becomes their average and my stretch becomes their spread, whatever my totals were.` };
  }
  if (id === "use" && state.mode === "use" && state.steady) {
    if (state.how === "alone") return { face: "puzzled", say: `On its own, the bumblebee is its own average, with no spread. Take the average away and nothing's left: whatever its total, I pass on just my shift, ${f2(state.beta)}, and the next neuron always answers ${sigmoid(state.beta).toFixed(2)}.` };
    return { face: "happy", say: `With my running averages (average ${f2(state.running.mean)}, spread ${f2(Math.sqrt(state.running.variance))}, from ${state.running.batches} batches of training), the bumblebee's own total matters again. Drag it and watch the next neuron's answer move.` };
  }
  if (e?.kind === "done" && (id === "challenge" || id === "free")) {
    const n = Object.values(state.done).filter(Boolean).length;
    const said = {
      storm: "Steady through the storm! The layers before me kept changing, and the next neuron never lost track.",
      undo: "Undone! My stretch matched the batch's spread and my shift its average, so I passed on my own totals. Steadying never takes away anything training can't put back.",
      one: "The newcomer counts! With running averages, one thing's own total matters, even with no batch around it.",
    };
    return { face: "amazed", say: `${said[e.k]} ${n === 3 ? "That's all three!" : `${n} of 3.`}` };
  }
  if ((id === "challenge" || id === "free") && state.mode === "use" && state.steady && state.how === "running" && !state.done.one) {
    // the most its answer could move if its total went from one end of the bar to the other
    const [lo, hi] = [RANGES.total.min, RANGES.total.max].map((x) => sigmoid(received([x])[0]));
    if (Math.abs(hi - lo) < ONE_MOVE) return { face: "puzzled", say: `My stretch and shift squeeze the bumblebee onto a flat end of the S: even dragging its total from one end to the other would move the answer by only ${Math.abs(hi - lo).toFixed(2)}. A stretch near 1 and a shift near 0 would put it back in the steep middle.` };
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
      steady: false, gamma: 1, beta: 0, mode: "train", how: "alone", running: freshRunning(),
    });
  }
  if (set.steady) state.steady = true;
  if (set.trained) state.running = trainedRunning();
  state.storm = 0; state.dials = false; state.event = null; resetOne();
}

// ---------- wiring ----------
need("#learn").addEventListener("click", learn);
need("#new-batch").addEventListener("click", newBatch);
need("#steady").addEventListener("change", (e) => { state.steady = e.target.checked; state.event = null; resetOne(); tour.draw(); });
need("#gamma").addEventListener("input", (e) => { state.gamma = Number(e.target.value); state.dials = true; state.event = null; resetOne(); tour.draw(); });
need("#beta").addEventListener("input", (e) => { state.beta = Number(e.target.value); state.dials = true; state.event = null; resetOne(); tour.draw(); });
$$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => { state.mode = r.value; state.event = null; resetOne(); tour.draw(); }));
$$('input[name="how"]').forEach((r) => r.addEventListener("change", () => { state.how = r.value; state.event = null; resetOne(); tour.draw(); }));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const [k, v] of Object.entries(tour.load().done || {})) if (k in state.done) state.done[k] = Boolean(v);
tour.start();
