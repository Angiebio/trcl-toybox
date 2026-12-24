// toy.js · the bench for Toy 1.8, "The XOR Heartbreak": one line fails, a bend succeeds, no bend fails.
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every attempt gets a plain
//   answer in #challenge-status, mirrored into the pinned stage by tour.js, with the target beside the
//   count ("7 of 12 right. One straight line can get 9 here: keep dragging."). "One line" is judged
//   with the line at rest (not mid-drag, not mid-Play): the audit saw it tick in passing during a drag
//   and then sit beside "5 mistakes now". Pause or let go at the best, and it counts.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews): the map locks while the early steps need the original twelve; the knob
//   hint shows only when there are knobs; "every point right" and "solved" (also confident: log
//   loss under 0.15) are told apart on screen; a long run without a solution is "not solved yet",
//   not "stuck in a local minimum" (one of our timed-out starts finishes after 11,850 steps).
//
// Practical: three brains on one map, all through the plane widget's model shape (models.js):
//   line   a perceptron with a bias, draggable (hand mode), trained by Rosenblatt's rule
//   bend   a tiny network: `hidden` tanh units and a sigmoid output, plain gradient descent
//   flat   the same network with the bend taken out (hidden units pass their totals through)
// The hidden units' own lines are drawn as dashed green overlays. The challenge:
//   bestline  one line at the best any line can do here (3 wrong of 12), moved by the learner
//   bend      the bent network solves it (every point right and log loss under SOLVED_LOSS), trained by the learner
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
  news: null,         // the part that just ticked, said until the learner's next move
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
  // a new move by the learner ends the "✓ just ticked" line (beats during Play don't: a tick can land mid-Play)
  if (evt.kind === "grab" || evt.kind === "line" || evt.kind === "reset" || evt.kind === "play" || (evt.kind === "beat" && evt.by === "step")
    || (evt.kind === "points" && (evt.change === "add" || evt.change === "remove"))) state.news = null;
  if (state.mode === "line" && (evt.kind === "beat" || evt.kind === "line")) state.moved = true;
  tour?.draw();
}

// switch brains; every switch starts the chosen brain fresh
function setMode(mode) {
  state.mode = mode;
  state.news = null;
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
  plane.editable = show.includes("points");
  // the knob hint and Flip sides only make sense when there's one straight line to drag
  const handBar = $('[data-group="hand"]');
  if (handBar) handBar.hidden = !plane.hand;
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
    : wrong === 0 ? `every point right; getting surer (ouch ${m.loss.toFixed(2)}, solved under ${SOLVED_LOSS})`
    : `${state.mode === "bend" ? "with a bend" : "no bend"} · ${m.steps} steps`;

  // the challenge. "One line" is judged at rest (not mid-drag, not mid-Play): a line that only passes
  // through its best on the way somewhere else hasn't found it (the 24 Dec audit's catch).
  const d = state.done, before = { ...d };
  const rest = !plane.dragging && !plane.playing;
  if (rest && state.mode === "line" && state.moved && best > 0 && wrong === best) d.bestline = true;
  if (state.mode === "bend" && best > 0 && m.steps > 0 && solved) d.bend = true;
  if (state.mode === "flat" && best > 0 && m.steps >= FLAT_STEPS) d.flat = true;
  for (const key of Object.keys(d)) if (d[key] && !before[key]) state.news = key;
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
    : verdict({ d, n, wrong, best, total: pts.length, m, isNet, solved });
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { mode: state.mode, wrong, best, total: pts.length, steps: isNet ? m.steps : 0, solved, moved: state.moved };
}

// Right or not, in words (24 Dec): the sentence the stage shows after every move. A part that just
// ticked and what's next, or what's missing for the brain that's on the map now, with the target
// beside the count. Short: on a phone it's two lines under the map. Every number is computed above.
const NEXT = { bestline: "One line at its best", bend: "Helpers with a bend", flat: "Helpers, no bend" };
function verdict({ d, n, wrong, best, total, m, isNet, solved }) {
  const of = `${n} of 3 done.`;
  const next = NEXT[["bestline", "bend", "flat"].find((k) => !d[k])];
  if (state.news) {
    // built only for the part that ticked (the one line has no steps to count)
    const said = {
      bestline: () => `\u2713 ${total - best} of ${total}: one line's best.`,
      bend: () => `\u2713 Solved with a bend in ${m.steps.toLocaleString("en-US")} steps.`,
      flat: () => `\u2713 No bend: still straight after ${FLAT_STEPS} steps.`,
    }[state.news]();
    return `${said} ${of} Next: ${next}.`;
  }
  if (best === 0) return `One line can split these: put the starting points back. ${of}`;
  if (state.mode === "line") {
    if (d.bestline) return `One line tops out at ${total - best} of ${total}. Next: ${next}. ${of}`;
    if (wrong > best) return `Not yet: ${total - wrong} of ${total} right. One line can get ${total - best} here. ${of}`;
    const hold = plane.dragging ? "Let go here to keep it." : plane.playing ? "Pause here to keep it." : "Move it yourself to count it.";
    return `${total - best} of ${total}: one line's best. ${hold} ${of}`;
  }
  if (state.mode === "bend") {
    if (d.bend) return `A bend can do it. Next: ${next}. ${of}`;
    if (m.steps === 0) return `Helpers with a bend: press Play until solved. ${of}`;
    if (wrong > 0) return `Not yet: ${wrong} wrong after ${m.steps.toLocaleString("en-US")} steps. Keep playing, or New start. ${of}`;
    return `All ${total} right, not sure enough yet (ouch ${m.loss.toFixed(2)}; under ${SOLVED_LOSS}). ${of}`;
  }
  if (d.flat) return `No bend, no luck. Next: ${next}. ${of}`;
  return `No bend: ${Math.min(m.steps, FLAT_STEPS)} of ${FLAT_STEPS} steps. Keep playing. ${of}`;
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  if (c.mode === "bend" && !c.solved && c.steps >= STUCK_AFTER && c.wrong > 0) {
    return { face: "puzzled", say: "Hmm. Thousands of steps downhill and I'm still wrong about some. I might be crawling across a flat stretch, or caught in a dip that isn't the bottom. Small networks do that. Keep going, try New start, or give me a third helper." };
  }
  if (mode === "tour" && step.id === "line" && c.moved && c.best > 0 && c.wrong === c.best) {
    return { face: "puzzled", say: `${c.total - c.best} of ${c.total}. That's the best any straight line can do here; one corner is always on the wrong side. Something's wrong with lines, not with you.` };
  }
  if (mode === "tour" && step.id === "bend" && c.solved) {
    return { face: "blep", say: "Solved! Every fun thing on the orange side, every boring or scary thing on the lilac side. Look at my purple border: it isn't one straight line any more." };
  }
  if (mode === "tour" && step.id === "flat" && c.mode === "flat" && c.steps >= FLAT_STEPS) {
    return { face: "puzzled", say: "See? Two helpers, no bend, and my border is still dead straight. Training even settles on a shrug: a score near one half for almost everything. Helpers alone weren't enough; they needed the bend." };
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
  state.news = null;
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
