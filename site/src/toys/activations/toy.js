// toy.js · the bench for "Pick Your Activation": pick a shape, drag a total, hunt the flat spots.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): the specimen label keeps each shape's flat spot secret until the learner
//   finds it (it was giving the hunt away); answers near 0 or ±1 get the digits they need so
//   "never quite reaching 1" stays visible; a tiny slope reads "under 0.0001", not 0.0000.
// v0.1: first build.
//
// Practical: one state object, one render(). The plot is the curves widget (widgets/curves/plot.js);
// every input writes state and calls tour.draw(), and render() reads activations.js (the code the
// page shows) through shapes.js to fill the readout, the specimen label and the hunt.
// The hunt counts a find only when the learner's own hand made it (a drag, a pick or the "never"
// button), in the hunt step or free play, so the tour can teach without solving anything.
//
// Philosophical: a flat spot is easy to see and hard to feel. The readout says "flat" in words,
// the shading says it in pictures, and the slope number says it exactly, so whichever way a
// learner reads the world, it tells the same truth.

import { activations, slopes } from "./activations.js";
import { ACTS, CURVES, KEYS, LINE, RANGE, Y, act, describeSpots, describeSteepest, fmtAnswer, fmtSlope, judgeDot, judgeNever, profile } from "./shapes.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { createCurves } from "../../widgets/curves/plot.js";

const KEY = "trcl-toys:activations";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 && Math.abs(n) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(n).toFixed(d);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  act: "sigmoid",
  z: 1,
  compare: false,
  flat: false,
  found: new Set(),
  event: null, // what the learner just did, for Siggy's face: "found", "never-right", "never-wrong", "again"
  eventAct: null, // the shape the last "found" was on
};
const name = (key) => (key === "line" ? LINE.name : act(key).name);

// ---------- the plot ----------
const plot = createCurves(need("#plot"), {
  x: { ...RANGE, ticks: [-6, -4, -2, 0, 2, 4, 6], label: "her total, z \u2192" },
  y: { ...Y, ticks: [-1, 0, 1, 2], label: "answer" },
  fns: [...CURVES, LINE.curve],
  active: state.act, show: [state.act], value: state.z,
  name: "Siggy's total, z",
  valueText: (z) => {
    const r = activations[state.act](z), m = slopes[state.act](z);
    return `total ${fmt(z)}, answer ${fmtAnswer(r)}, ${m === null ? "no single slope here" : `slope ${fmtSlope(m)}`}`;
  },
  onInput: (z) => { state.z = z; learnerMoved(); },
});

// ---------- the hunt ----------
const hunting = () => tour.mode === "free" || tour.step.id === "hunt";
function learnerMoved() {
  // Siggy's "flat!" line stays while the marker is still on a flat spot of the same shape.
  const stillFlat = state.act !== "line" && judgeDot(state.act, state.z);
  if (!(state.event === "found" && stillFlat && state.eventAct === state.act)) state.event = null;
  if (hunting() && state.act !== "line" && judgeDot(state.act, state.z) && !state.found.has(state.act)) {
    state.found.add(state.act);
    state.event = "found";
    state.eventAct = state.act;
    need("#announce").textContent = `Found a flat spot on ${name(state.act)}. ${state.found.size} of ${KEYS.length}.`;
    tour.save({ found: [...state.found] });
  }
  tour.draw();
}
function pressNever() {
  if (state.act === "line") { state.event = "line-never"; tour.draw(); return; }
  if (tour.mode === "tour" && tour.step.id !== "hunt") tour.leave();
  if (judgeNever(state.act)) {
    const fresh = !state.found.has(state.act);
    state.found.add(state.act);
    state.event = fresh ? "never-right" : "again";
    tour.save({ found: [...state.found] });
    need("#announce").textContent = `Right: ${name(state.act)} never goes flat. ${state.found.size} of ${KEYS.length}.`;
  } else {
    state.event = "never-wrong";
    need("#announce").textContent = `${name(state.act)} does go flat somewhere. Keep looking.`;
  }
  tour.draw();
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });

  // the bench's controls mirror state
  $$('input[name="act"]').forEach((el) => { el.checked = el.value === state.act; });
  need("#compare").checked = state.compare;
  need("#shade").checked = state.flat;
  const solved = state.found.size === KEYS.length;
  $$("[data-after-solve]").forEach((el) => { el.hidden = !solved && !tour.load().solved; });

  plot.set({
    active: state.act, show: [state.act], value: state.z,
    faint: state.compare ? [...KEYS, "line"].filter((k) => k !== state.act) : [],
    showFlat: state.flat,
  });

  // the readout under the plot: every number from the code itself
  const r = plot.readout();
  const p = state.act === "line" ? null : profile(state.act);
  need("#r-z").textContent = fmt(r.x);
  need("#r-y").textContent = fmtAnswer(r.y);
  need("#r-slope").textContent = r.slope === null ? "none" : fmtSlope(slopes[state.act](state.z));
  const corner = state.act === "relu" || state.act === "leaky" || state.act === "hardtanh";
  const flatEl = need("#r-flat");
  flatEl.dataset.flat = String(r.flat);
  flatEl.textContent = r.slope === null ? (corner ? "a sharp corner: no single slope here" : "the jump: no single slope here")
    : r.slope === 0 ? "exactly flat here: a nudge changes nothing"
    : r.flat ? "nearly flat here: a nudge barely moves the answer" : "not flat: a nudge moves the answer";
  need("#r-name").textContent = name(state.act);

  // the specimen label
  need("#spec-name").textContent = name(state.act).toUpperCase();
  need("#spec-looks").textContent = state.act === "line" ? LINE.looks : act(state.act).looks;
  need("#spec-range").textContent = state.act === "line" ? LINE.range : act(state.act).range;
  need("#spec-steep").textContent = state.act === "line" ? "1, everywhere" : describeSteepest(p);
  // The flat spot is the hunt's answer, so the label keeps it until the learner has found it.
  const known = state.act === "line" || state.found.has(state.act) || tour.load().solved;
  need("#spec-flat").textContent = state.act === "line" ? "never, anywhere"
    : known ? describeSpots(p.spots) : "that's for you to find in the hunt";
  need("#spec-flat").dataset.secret = String(!known);

  // the tracker and the challenge rows
  for (const k of KEYS) {
    const got = state.found.has(k);
    $$(`[data-found-key="${k}"]`).forEach((b) => {
      b.dataset.found = String(got);
      b.setAttribute("aria-label", `${name(k)}: ${got ? "found" : "not yet"}`);
    });
    const row = $(`[data-hunt-row="${k}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "found" : "not yet");
    }
  }
  need("#found-count").textContent = `${state.found.size} of ${KEYS.length}`;
  need("#hunt-status").textContent = solved
    ? "All seven. Six go flat somewhere, and leaky ReLU never does: you've felt why it was invented."
    : `${state.found.size} of ${KEYS.length} found so far.`;
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// What Siggy says in the hunt and free play depends on what the learner just did.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "hunt") return {};
  const a = state.act === "line" ? null : act(state.act);
  const done = state.found.size === KEYS.length;
  const map = {
    found: { face: "amazed", say: `Flat! On ${name(state.act)}, right here, a nudge to my total changes almost nothing. ${done ? "That's all seven!" : `${state.found.size} of ${KEYS.length}.`}` },
    "never-right": { face: "blep", say: `Yes! ${name(state.act)} never goes flat: below zero it still has a slope of ${slopes.leaky(-1)}, so a nudge always does something. ${done ? "That's all seven!" : `${state.found.size} of ${KEYS.length}.`}` },
    again: { face: "happy", say: `Still true: ${name(state.act)} never goes flat.` },
    "never-wrong": { face: "puzzled", say: `Hmm, ${name(state.act)} does go flat somewhere. ${a ? a.hint : ""}` },
    "line-never": { face: "happy", say: "True, the straight line never goes flat either. It's not one of the seven, though: it's the bonus." },
  };
  if (state.event && map[state.event]) return map[state.event];
  if (mode === "free") return { face: done ? "blep" : "happy", say: done ? "Every flat spot found. Try the straight line in the picker, and see the surprise below the bench." : "Everything's on the bench. Pick a shape, drag, and hunt for flat spots." };
  return {};
}

// a tour step's presets
function apply(step) {
  const set = step.set || {};
  if (set.act) state.act = set.act;
  if (set.z !== undefined) state.z = set.z;
  if (set.compare !== undefined) state.compare = set.compare;
  if (set.flat !== undefined) state.flat = set.flat;
  state.event = null;
}

// ---------- wiring ----------
need("[data-bench]").addEventListener("change", (e) => {
  const t = e.target;
  if (t.name === "act") { state.act = t.value; learnerMoved(); }
  else if (t.id === "compare") { state.compare = t.checked; tour.draw(); }
  else if (t.id === "shade") { state.flat = t.checked; tour.draw(); }
});
need("#never").addEventListener("click", pressNever);
$$("[data-load-act]").forEach((b) => b.addEventListener("click", () => {
  state.act = b.dataset.loadAct;
  state.event = null;
  if (tour.mode === "tour" && tour.step.id !== "hunt") tour.leave();
  tour.draw();
  need("[data-bench]").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (KEYS.includes(k)) state.found.add(k);
tour.start();
