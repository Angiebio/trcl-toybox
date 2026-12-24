// toy.js · the bench for Toy 1.8, "The XOR Heartbreak": one line fails, a bend succeeds, no bend fails.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: three brains on one map, all through the plane widget's model shape (models.js):
//   line   a perceptron with a bias, draggable (hand mode), trained by Rosenblatt's rule
//   bend   a tiny network: `hidden` tanh units and a sigmoid output, plain gradient descent
//   flat   the same network with the bend taken out (hidden units pass their totals through)
// The hidden units' own lines are drawn as dashed green overlays. The challenge:
//   bestline  one line at the best any line can do here (3 wrong of 12), moved by the learner
//   bend      the bent network solves it (every point right, low loss), trained by the learner
//   flat      the unbent network trained FLAT_STEPS steps from a fresh start, still straight
// Presets never train (a fresh model has 0 steps), so every tick is the learner's.
//
// Philosophical: this is the toy where depth earns its keep, and the toggle is the proof. Two
// helpers without a bend are a line wearing a disguise; the same two helpers with a bend can fold
// the map. A learner who flips that switch and watches the border straighten has seen the whole
// case for nonlinearity, not just been told it.

import { createPlane } from "../../widgets/plane/plane.js";
import { perceptronModel, mlpModel } from "../../widgets/plane/models.js";
import { bestLine, clip } from "../../widgets/plane/lines.js";
import { NAMES, POINTS, LINE_START, LINE_RATE, NET, FLAT_STEPS, SOLVED_LOSS } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:xor";
const STUCK_AFTER = 3000; // steps with mistakes left before Siggy suspects she's stuck
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);

const state = {
  mode: "line",
  hidden: NET.hidden,
  seed: NET.seed,
  moved: false,       // the learner dragged or trained the one line since the last preset
  done: { bestline: false, bend: false, flat: false },
};

let memo = { sig: "", best: 0 };
function bestOf(points) {
  const sig = points.map((p) => `${p.x[0].toFixed(4)},${p.x[1].toFixed(4)},${p.c}`).join(";");
  if (sig !== memo.sig) memo = { sig, best: bestLine(points).mistakes };
  return memo.best;
}

const lineModel = perceptronModel({ start: LINE_START, bias: true, rate: LINE_RATE });
const freshNet = () => mlpModel({ hidden: state.hidden, bend: state.mode === "flat" ? "none" : "tanh", seed: state.seed, rate: NET.rate, solvedLoss: SOLVED_LOSS });

let tour = null;
const plane = createPlane({ root: need("[data-plane]"), points: POINTS, model: lineModel, names: NAMES, hand: true, onUpdate });

function onUpdate(evt) {
  if (state.mode === "line" && (evt.kind === "beat" || evt.kind === "line")) state.moved = true;
  tour?.draw();
}

// switch brains; every switch starts the chosen brain fresh
function setMode(mode) {
  state.mode = mode;
  if (mode === "line") { lineModel.reset(); plane.setModel(lineModel); }
  else plane.setModel(freshNet());
  state.moved = false;
  plane.clearMarks();
}

function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  plane.showModel = show.includes("line");
  plane.hand = show.includes("hand") && state.mode === "line";
  plane.draw();

  const pts = plane.points;
  const m = plane.model;
  const best = bestOf(pts);
  const wrong = m.mistakes(pts);
  const isNet = state.mode !== "line";
  $$('input[name="brain"]').forEach((r) => { r.checked = r.value === state.mode; });
  $$('input[name="hidden"]').forEach((r) => { r.checked = Number(r.value) === state.hidden; });
  $$("[data-for]").forEach((row) => { row.hidden = row.dataset.for !== (isNet ? "net" : "line"); });
  if (!isNet) {
    const l = m.line();
    need("#n-w1").textContent = fmt(l.w[0]);
    need("#n-w2").textContent = fmt(l.w[1]);
    need("#n-b").textContent = fmt(l.b);
  } else {
    need("#n-steps").textContent = String(m.steps);
    need("#n-loss").textContent = Number.isFinite(m.loss) ? m.loss.toFixed(3) : "–";
    need("#n-start").textContent = `no. ${state.seed}, ${state.hidden} hidden units`;
  }
  need("#best-line").textContent = best === 0
    ? "With these points one straight line can get every point right."
    : `The best any single straight line can do with these points: ${pts.length - best} of ${pts.length} right.`;

  const st = need("#st-mistakes");
  st.textContent = !plane.showModel ? `${pts.length} things on the map` : wrong === 0 ? "No mistakes" : `${wrong} ${wrong === 1 ? "mistake" : "mistakes"} now`;
  st.dataset.good = String(plane.showModel && wrong === 0);
  const solved = isNet && m.done(pts);
  need("#st-more").textContent = !plane.showModel ? ""
    : !isNet ? (clip(m.line().w, m.line().b) ? "one straight line" : "her line is off the map, so everything's on one side")
    : solved ? `solved in ${m.steps} steps`
    : `${state.mode === "bend" ? "with a bend" : "no bend"} · ${m.steps} steps`;

  // the challenge
  const d = state.done;
  if (state.mode === "line" && state.moved && best > 0 && wrong === best) d.bestline = true;
  if (state.mode === "bend" && best > 0 && m.steps > 0 && solved) d.bend = true;
  if (state.mode === "flat" && best > 0 && m.steps >= FLAT_STEPS) d.flat = true;
  const n = Object.values(d).filter(Boolean).length;
  for (const key of Object.keys(d)) {
    $$(`[data-tick="${key}"]`).forEach((t) => { t.dataset.done = String(d[key]); });
    const row = $(`[data-row="${key}"]`);
    if (row) {
      row.dataset.right = String(d[key]);
      $("[data-check]", row).textContent = d[key] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[key] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3
    ? "All three. One line can't, a bend can, and helpers without a bend can't. That's the case for nonlinearity."
    : `${n} of 3 done.`;
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { mode: state.mode, wrong, best, total: pts.length, steps: isNet ? m.steps : 0, solved, moved: state.moved };
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  if (c.mode === "bend" && !c.solved && c.steps >= STUCK_AFTER && c.wrong > 0) {
    return { face: "puzzled", say: "Hmm. I've been going downhill for thousands of steps and I'm still wrong about some. I think I'm stuck in a dip that isn't the bottom. Small networks do that. Try New start, or give me a third helper." };
  }
  if (mode === "tour" && step.id === "line" && c.moved && c.best > 0 && c.wrong === c.best) {
    return { face: "puzzled", say: `${c.total - c.best} of ${c.total}. That's the best any straight line can do here; one corner is always on the wrong side. Something's wrong with lines, not with you.` };
  }
  if (mode === "tour" && step.id === "bend" && c.solved) {
    return { face: "blep", say: "Solved! Every fun thing inside, every boring or scary thing outside. Look at my border: it isn't a line any more. It bends around the corners." };
  }
  if (mode === "tour" && step.id === "flat" && c.mode === "flat" && c.steps >= FLAT_STEPS) {
    return { face: "puzzled", say: "See? Two helpers, no bend, and my border is still dead straight. It even gives up and shrugs: a score near one half for everything. The bend was the whole trick." };
  }
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = c.solved || (c.wrong === 0) ? "blep" : c.mode === "flat" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: c.mode === "line" ? "One straight line: drag it, or press Play." : c.mode === "bend" ? "Helpers with a bend. Press Play, or try New start." : "Helpers with no bend. Press Play and watch the border stay straight.",
  };
}

function apply(step) {
  const set = step.set || {};
  plane.pause();
  if (set.points === "start") plane.setPoints(POINTS);
  if (set.mode) {
    if (set.fresh) { state.seed = NET.seed; state.hidden = NET.hidden; }
    setMode(set.mode);
  } else if (set.fresh) setMode(state.mode);
  plane.clearMarks();
}

// ---------- wiring ----------
$$('input[name="brain"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { plane.pause(); setMode(r.value); tour.draw(); } }));
$$('input[name="hidden"]').forEach((r) => r.addEventListener("change", () => {
  if (!r.checked) return;
  state.hidden = Number(r.value);
  if (state.mode !== "line") setMode(state.mode);
  tour.draw();
}));
need("#new-start").addEventListener("click", () => {
  state.seed += 1;
  if (state.mode === "line") setMode("bend"); else setMode(state.mode);
  tour.draw();
});
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) plane.brush = r.value; }));
need("#restore-points").addEventListener("click", () => { plane.setPoints(POINTS); setMode(state.mode); tour.draw(); });

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
