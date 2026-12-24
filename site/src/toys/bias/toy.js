// toy.js · the bench for Toy 1.3, "Why Bias?": a line pinned to the corner, and the mood that frees it.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews): the map locks when a step needs the original room; Siggy's words say
//   what the mood really does (it lets the line slide; training then finds pulls that work), not
//   "one number fixed it"; the family line names this toy's controls, not a slider.
//
// Practical: the plane widget draws the map, the pin and the knobs (hand mode) and runs training;
// this file keeps the playroom, the mood switch, the read-outs and the three-part challenge:
//   best      mood off: turn the pinned line down to the best any pinned line can do (k > 0 wrong)
//   unpinned  mood on: every point on its own side (on points that need the mood)
//   harmless  mood off: rearrange the points so a pinned line gets them all (≥ 2 of each kind)
// Credit only for what the learner did (presets clear the flags; tests/bias.test.js checks that
// no preset solves anything); earned ticks are kept on this device.
//
// Philosophical: "bias" is a heavy word for a light idea, one number added to every score. The
// toy earns the word: first the learner feels the pin, then removes it, then learns when it never
// mattered at all.

import { createPlane } from "../../widgets/plane/plane.js";
import { perceptronModel } from "../../widgets/plane/models.js";
import { bestPinned, clip } from "../../widgets/plane/lines.js";
import { NAMES, POINTS, START, RATE, MIN_EACH } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:bias";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);

const state = {
  touched: false,      // the learner changed the points since the last preset
  moved: false,        // the learner moved the line (knobs, keys, flip) or trained it since the last preset
  done: { best: false, unpinned: false, harmless: false },
};

let memo = { sig: "", pinned: 0 };
function pinnedBest(points) {
  const sig = points.map((p) => `${p.x[0].toFixed(4)},${p.x[1].toFixed(4)},${p.c}`).join(";");
  if (sig !== memo.sig) memo = { sig, pinned: bestPinned(points).mistakes };
  return memo.pinned;
}

let tour = null;
const model = perceptronModel({ start: START, bias: false, rate: RATE });
const plane = createPlane({ root: need("[data-plane]"), points: POINTS, model, names: NAMES, hand: true, onUpdate });

function onUpdate(evt) {
  if (evt.kind === "points") state.touched = true;
  if (evt.kind === "beat" || evt.kind === "line") state.moved = true;
  tour?.draw();
}

function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  plane.showModel = show.includes("line");
  plane.hand = show.includes("hand");
  plane.editable = show.includes("points");
  plane.draw();

  const pts = plane.points;
  const k = pinnedBest(pts);
  const wrong = model.mistakes(pts);
  const line = model.line();
  $$('input[name="mood"]').forEach((r) => { r.checked = r.value === (model.bias ? "on" : "off"); });
  need("#n-w1").textContent = fmt(line.w[0]);
  need("#n-w2").textContent = fmt(line.w[1]);
  need("#n-b").textContent = fmt(line.b);
  need("#n-b-label").textContent = model.bias ? "mood (bias, b)" : "mood (bias, b): off, stuck at 0";
  need("#n-nudges").textContent = String(model.nudges);
  need("#pinned-best").textContent = k === 0
    ? "Here a line through the corner can get every point right: no mood needed."
    : `The best any line through the corner can do here: ${k} wrong.`;

  const st = need("#st-mistakes");
  st.textContent = !plane.showModel ? `${pts.length} things in the room` : wrong === 0 ? "No mistakes" : `${wrong} ${wrong === 1 ? "mistake" : "mistakes"} now`;
  st.dataset.good = String(plane.showModel && wrong === 0);
  const offMap = !clip(line.w, line.b);
  need("#st-more").textContent = !plane.showModel ? "" : offMap ? "her line is off the map, so everything's on one side" : model.bias ? "mood on: the line is free" : `pinned · best possible ${k}`;

  // the challenge
  const d = state.done;
  const n1 = pts.filter((p) => p.c === 1).length, n0 = pts.length - n1;
  if (state.moved && !model.bias && k > 0 && wrong === k) d.best = true;
  if (state.moved && model.bias && k > 0 && wrong === 0) d.unpinned = true;
  if (state.moved && state.touched && !model.bias && k === 0 && wrong === 0 && n1 >= MIN_EACH && n0 >= MIN_EACH) d.harmless = true;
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
    ? "All three. You know what a bias is for, and when you can do without one."
    : `${n} of 3 done.`;
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { k, wrong, bias: model.bias, playing: plane.playing };
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  if (mode === "tour" && step.id === "pinned" && !c.bias && c.k > 0 && c.wrong === c.k) {
    return { face: "puzzled", say: `That's it: ${c.k} wrong is the best any line through the pin can do here. The toy tried every line through the corner that could matter, so turning won't get it lower. Something's holding me back.` };
  }
  if (mode === "tour" && step.id === "unpin" && c.bias && c.wrong === 0) {
    return { face: "blep", say: "Free! With a mood, my line can slide as well as turn, and that was enough to find a line that splits the room: a tilt from the pulls, a shift from the mood. That's what a bias is for." };
  }
  if (mode === "tour" && step.id === "harmless" && !c.bias && c.k === 0 && c.wrong === 0) {
    return { face: "blep", say: "No mood, no problem. When the split runs through the corner, the pin costs nothing." };
  }
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = c.wrong === 0 ? "blep" : !c.bias && c.k > 0 ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: c.bias ? "My mood is on, so my line can slide: drag the knobs or press Play." : "My mood is off, so my line is stuck at the corner. Turn the knob, or switch the mood on.",
  };
}

function apply(step) {
  const set = step.set || {};
  plane.pause();
  if (set.points === "start") { plane.setPoints(POINTS); state.touched = false; }
  if (set.line === "start") model.reset();
  if (set.bias === false) model.bias = false;
  state.moved = false;
  plane.clearMarks();
}

$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) plane.brush = r.value; }));
$$('input[name="mood"]').forEach((r) => r.addEventListener("change", () => {
  if (!r.checked) return;
  plane.pause();
  model.bias = r.value === "on"; // off: the mood goes back to 0 and the line back through the corner
  plane.clearMarks();
  tour.draw();
}));
need("#restore-points").addEventListener("click", () => { plane.setPoints(POINTS); state.touched = false; tour.draw(); });
// The shared page head suggests "the other moves the slider"; this toy has a knob, not a slider.
// (ToyShell will take a `together` prop; until then, the words are set here.)
const together = $(".together");
if (together) together.textContent = "Playing together? One of you predicts which things will change sides; the other turns the knob.";

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
