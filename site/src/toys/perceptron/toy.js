// toy.js · the bench for Toy 1.2, "Siggy's Perceptron": a map, a line, and Rosenblatt's rule.
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every attempt gets a plain
//   answer in #challenge-status, which tour.js mirrors into the pinned stage: what's still wrong and
//   the number to beat ("Not yet: the street is 0.19 wide. Squeeze it to 0.14 or less."), or which
//   part just ticked and what's next. Ticks are judged only with the map at rest (plane.dragging),
//   so none is earned halfway through a drag.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews): the map is locked when a step needs the original points; "squeeze"
//   now means halving the widest empty street (what the theorem is about), with the street and
//   the nudge forecast shown under the map while you drag; the family line names this toy's
//   own buttons (ToyShell's default mentions a slider, which this page doesn't have).
//
// Practical: the plane widget (src/widgets/plane/) draws the map and runs the training; this file
// keeps Toy 1.2's world, the tour's presets, the read-outs and the three-part challenge:
//   zero     train until a whole round passes with no mistakes
//   squeeze  narrow the widest empty street to at most half its starting width, line still fits, then train to settle
//   broken   make the points unsplittable and watch BREAK_ROUNDS rounds without settling
// Credit only for what the learner did: tour presets clear the "trained" and "touched" flags, no
// preset solves anything (tests/perceptron.test.js), and earned ticks are kept on this device.
//
// Philosophical: the line flinches, and that's the lesson. Learning here is nothing grander than
// being wrong in a particular direction and moving a little that way. When there's no way to be
// right, the same rule flinches forever, and the toy lets the learner feel that, not just read it.

import { createPlane } from "../../widgets/plane/plane.js";
import { perceptronModel } from "../../widgets/plane/models.js";
import { bestLine, clip, widestGap } from "../../widgets/plane/lines.js";
import { NAMES, POINTS, START, RATE, BREAK_ROUNDS, GAP0, SQUEEZE, settle } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:perceptron";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);
const signed = (n, d = 2) => (n < 0 ? "\u2212 " : "+ ") + Math.abs(n).toFixed(d);

// The starting points need this many nudges to settle from her first guess (the page prints it).
const N0 = settle(POINTS).nudges;

const state = {
  touched: false,      // the learner has added, moved or removed points since the last preset
  trained: false,      // the learner has pressed Step or Play since the last preset
  breakAt: null,       // model.passes when the points last became unsplittable (by the learner)
  lastNudge: null,     // { point, before, after }
  news: null,          // the part that just ticked, said until the learner's next move
  done: { zero: false, squeeze: false, broken: false },
};

// ---------- the world's facts, remembered per arrangement of points ----------
let memo = { sig: "", split: true, best: 0, sim: null, gap: null };
function facts(points) {
  const sig = points.map((p) => `${p.x[0].toFixed(4)},${p.x[1].toFixed(4)},${p.c}`).join(";");
  if (sig !== memo.sig) {
    const best = bestLine(points).mistakes;
    memo = { sig, split: best === 0, best, sim: best === 0 ? settle(points) : null, gap: widestGap(points) };
  }
  return memo;
}

let tour = null; // created last; the plane's events wait for it
const model = perceptronModel({ start: START, bias: true, rate: RATE });
const plane = createPlane({
  root: need("[data-plane]"),
  points: POINTS,
  model,
  names: NAMES,
  onUpdate,
});

function onUpdate(evt) {
  // a new move by the learner ends the "✓ just ticked" line (beats during Play don't: a tick can land mid-Play)
  if (evt.kind === "grab" || evt.kind === "reset" || evt.kind === "play" || (evt.kind === "beat" && evt.by === "step")
    || (evt.kind === "points" && (evt.change === "add" || evt.change === "remove"))) state.news = null;
  if (evt.kind === "points") {
    state.touched = true;
    const f = facts(plane.points);
    if (!f.split && state.breakAt === null) state.breakAt = model.passes;
    if (f.split) state.breakAt = null;
  }
  if (evt.kind === "beat") {
    state.trained = true;
    if (evt.evt?.kind === "nudge") state.lastNudge = { point: plane.points[evt.evt.index], before: evt.evt.before, after: evt.evt.after };
  }
  if (evt.kind === "reset") { state.lastNudge = null; if (state.breakAt !== null) state.breakAt = 0; }
  tour?.draw();
}

// ---------- render ----------
const nameOf = (p) => p.name || (p.c === 1 ? "a toy" : "a not-toy");
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  plane.showModel = show.includes("line");
  plane.editable = show.includes("points");
  plane.draw();

  const pts = plane.points;
  const f = facts(pts);
  const wrong = model.mistakes(pts);
  const settled = model.done(pts);

  // her numbers
  const line = model.line();
  need("#n-w1").textContent = fmt(line.w[0]);
  need("#n-w2").textContent = fmt(line.w[1]);
  need("#n-b").textContent = fmt(line.b);
  need("#n-nudges").textContent = String(model.nudges);
  need("#n-rounds").textContent = String(model.passes);
  const ln = state.lastNudge;
  need("#last-nudge").textContent = !ln ? "No nudges yet. Press Step."
    : `Wrong about ${nameOf(ln.point)}, so: pull of wiggle ${signed(ln.after.w[0] - ln.before.w[0])}, pull of size ${signed(ln.after.w[1] - ln.before.w[1])}, mood ${signed(ln.after.b - ln.before.b)}.`;

  // the squeeze read-out, under the map: the street's width, and the nudges it would take
  const target = SQUEEZE * GAP0;
  need("#settle-line").innerHTML = !pts.length || f.gap === null ? "Put at least one toy and one not-toy on the map."
    : f.split ? `Widest street <b>${f.gap.toFixed(2)}</b> (squeeze to ${target.toFixed(2)} or less) · <b>${f.sim.nudges}</b> nudges to settle<span class="wide-only"> from my first guess (the starting map: ${N0})</span>`
    : `No straight line can split these points: the best any line can do is ${f.best} wrong, so I'd never settle.`;

  // the status line under the map
  const st = need("#st-mistakes");
  st.textContent = !plane.showModel ? `${pts.length} things on the map` : wrong === 0 ? "No mistakes" : `${wrong} ${wrong === 1 ? "mistake" : "mistakes"} now`;
  st.dataset.good = String(plane.showModel && wrong === 0);
  // a nudge can push the whole line off the map; say so, or the learner wonders where it went
  const offMap = !clip(line.w, line.b);
  need("#st-more").textContent = !plane.showModel ? "" : settled ? `settled after ${model.nudges} nudges` : offMap ? "her line is off the map, so everything's on one side" : `${model.nudges} nudges · ${model.passes} rounds`;

  // the challenge (ticks are kept once earned). Judged only with the map at rest: a drag that passes
  // through a right answer and ends somewhere else hasn't earned it (the 24 Dec audit's catch).
  const d = state.done, before = { ...d };
  const rest = !plane.dragging;
  if (rest && state.trained && settled && f.split) d.zero = true;
  if (rest && state.trained && settled && f.split && state.touched && f.gap !== null && f.gap <= target) d.squeeze = true;
  if (rest && state.touched && !f.split && state.breakAt !== null && model.passes - state.breakAt >= BREAK_ROUNDS) d.broken = true;
  for (const k of Object.keys(d)) if (d[k] && !before[k]) state.news = k;
  const n = Object.values(d).filter(Boolean).length;
  for (const k of Object.keys(d)) {
    $$(`[data-tick="${k}"]`).forEach((t) => { t.dataset.done = String(d[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) {
      row.dataset.right = String(d[k]);
      $("[data-check]", row).textContent = d[k] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[k] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3
    ? "All three. You trained a perceptron, made it work hard, and found where it breaks."
    : verdict({ d, n, f, wrong, settled, target, pts });
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { split: f.split, settled, wrong, playing: plane.playing, n };
}

// Right or not, in words (24 Dec). The sentence the stage shows after every move: a part that just
// ticked and what's next, or what's still missing for the first part not done, with the number to
// beat. Short on purpose: on a phone it sits in two lines under the map. Every number is the toy's.
const NEXT = {
  zero: "train her until she settles",
  squeeze: () => `squeeze the street to ${(SQUEEZE * GAP0).toFixed(2)}`,
  broken: "break her",
};
function verdict({ d, n, f, wrong, settled, target, pts }) {
  const of = `${n} of 3 done.`;
  const nextKey = ["zero", "squeeze", "broken"].find((k) => !d[k]);
  const next = typeof NEXT[nextKey] === "function" ? NEXT[nextKey]() : NEXT[nextKey];
  if (state.news) {
    const said = {
      zero: "\u2713 Settled!",
      squeeze: `\u2713 Squeezed: ${model.nudges} nudges (${N0} before).`,
      broken: `\u2713 Broken: ${BREAK_ROUNDS} rounds, never settled.`,
    }[state.news];
    return `${said} ${of} Next: ${next}.`;
  }
  if (!pts.length || f.gap === null) return `Not yet: add a toy and a not-toy. ${of}`;
  if (!f.split) {
    if (!d.broken) {
      const seen = state.breakAt === null ? 0 : Math.min(BREAK_ROUNDS, Math.max(0, model.passes - state.breakAt));
      return `No line splits these: round ${seen} of ${BREAK_ROUNDS}. Keep playing. ${of}`;
    }
    return `No line splits these, so she can't settle. ${of}`;
  }
  if (!d.zero) {
    return wrong > 0 ? `Not yet: ${wrong} ${wrong === 1 ? "mistake" : "mistakes"} now. Play until a round has none. ${of}`
      : `No mistakes, but not a whole round yet. Keep playing. ${of}`;
  }
  if (!d.squeeze) {
    if (f.gap > target) return `Not yet: the street is ${f.gap.toFixed(2)} wide (${target.toFixed(2)} or less). ${of}`;
    return settled ? `${f.gap.toFixed(2)} wide: press Reset, then Play until she settles. ${of}`
      : `${f.gap.toFixed(2)} wide: narrow enough. Now train her to settle. ${of}`;
  }
  return `A line still splits these: add a toy among the not-toys. ${of}`;
}

// Siggy's words where they depend on the map.
let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  if (mode === "tour" && step.id === "break" && !c.split) {
    return { face: "puzzled", say: "There it is. No straight line can split these now. Watch me: every round, at least one thing is wrong, so I nudge, and nudge again. I'll never settle." };
  }
  if (mode === "tour" && step.id === "run" && c.settled && c.wrong === 0) {
    return { face: "blep", say: "Settled! A whole round with no mistakes. Every toy on the orange side, every not-toy on the lilac side. I didn't plan the line. I just kept nudging toward whatever I'd got wrong." };
  }
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = !c.split ? "puzzled" : c.settled ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: !c.split ? "No line can split these points, so I'll keep flinching for as long as you let me."
      : c.settled ? "Settled. Add a point and see if I have to start flinching again."
      : "Everything's yours: add toys and not-toys, then press Play.",
  };
}

// a tour step's presets
function apply(step) {
  const set = step.set || {};
  plane.pause();
  if (set.points === "start") { plane.setPoints(POINTS); state.touched = false; state.breakAt = null; }
  if (set.line === "start") { model.reset(); state.lastNudge = null; }
  state.trained = false;
  state.news = null;
  plane.clearMarks();
}

// ---------- wiring ----------
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) plane.brush = r.value; }));
need("#clear-points").addEventListener("click", () => {
  plane.setPoints([]);
  state.touched = true; state.breakAt = null; state.news = null;
  tour.draw();
});
need("#restore-points").addEventListener("click", () => {
  plane.setPoints(POINTS);
  state.touched = false; state.breakAt = null; state.news = null;
  tour.draw();
});

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
