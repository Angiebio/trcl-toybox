// toy.js · the bench for "The Ouch Meter": drag Siggy's lean, read three ways of saying "ouch".
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): the readout shows her chance of "toy" beside the chance given to the
//   truth; the slope line says which way is downhill; a tiny loss reads "<0.01", not 0.00.
// v0.1: first build.
//
// Practical: one state object, one render(). The plot is the curves widget, with a dot riding
// every loss on show; the meters are drawn dials whose needles turn to the same numbers, computed
// by ouch.js (the code the page shows). A reading in the challenge counts only when the learner's
// own drag or truth flip makes it, in the challenge step or free play, and stays found.
//
// Philosophical: three needles, one guess. When they disagree, nobody is broken: each meter is a
// different promise about what a mistake should cost, and a network learns whatever its meter
// rewards. That's the whole reason to compare them side by side.

import { howRight, losses, shareFor } from "./ouch.js";
import { DIAL, LEAN, LOSSES, OUCH, READINGS, TRUTHS, curvesFor, readingsOf } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { createCurves } from "../../widgets/curves/plot.js";

const KEY = "trcl-toys:loss";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 && Math.abs(n) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(n).toFixed(d);
const truthOf = (key) => TRUTHS.find((t) => t.key === key);
// A loss that is tiny but not zero says so (squared on her chance at how-right 3 is 0.002, not 0).
const fmtOuch = (v) => (v > 0 && v < 0.005 ? "<0.01" : fmt(v));

const state = {
  truth: "mouse",
  lean: -1,
  losses: ["squared"],
  focus: "squared",
  found: new Set(),
  event: null,
};

// ---------- the plot ----------
let shownTruth = null;
const plot = createCurves(need("#plot"), {
  x: { ...LEAN, ticks: [-4, -2, 0, 2, 4], label: "her lean \u2192 (toy)" },
  y: { ...OUCH, ticks: [0, 1, 2, 3, 4, 5], label: "ouch" },
  fns: curvesFor(1), active: "squared", show: ["squared"], riders: "shown", value: state.lean,
  name: "Siggy's lean: below 0 means not a toy, above 0 means toy",
  valueText: (lean) => {
    const m = howRight(lean, truthOf(state.truth).truth);
    return `lean ${fmt(lean, 1)}, how right ${fmt(m, 1)}, ${state.losses.map((k) => `${LOSSES.find((l) => l.key === k).name} ${fmt(losses[k](m))}`).join(", ")}`;
  },
  onInput: (lean) => { state.lean = lean; learnerMoved(); },
});

// ---------- the readings ----------
const hunting = () => tour.mode === "free" || tour.step.id === "readings";
function learnerMoved() {
  // Siggy's "found it" line stays while that reading is still showing (a drag passes through many
  // positions; the next tiny move shouldn't wipe what she just said).
  const now = readingsOf(state.lean, truthOf(state.truth).truth);
  if (!now.includes(state.event)) state.event = null;
  if (hunting()) {
    for (const r of now) {
      if (state.found.has(r)) continue;
      state.found.add(r);
      state.event = r;
      need("#announce").textContent = `Found a reading: ${READINGS.find((x) => x.key === r).name}. ${state.found.size} of ${READINGS.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw();
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const t = truthOf(state.truth);
  const m = howRight(state.lean, t.truth);

  // controls mirror state
  $$('input[name="truth"]').forEach((el) => { el.checked = el.value === state.truth; });
  $$('input[name="focus"]').forEach((el) => { el.checked = el.value === state.focus; });
  $$("[data-show-loss]").forEach((el) => { el.checked = state.losses.includes(el.dataset.showLoss); });
  $$("[data-focus-for]").forEach((el) => { el.hidden = !state.losses.includes(el.dataset.focusFor); });

  // the plot: rebuilt curves only when the truth flips
  if (shownTruth !== t.truth) { plot.set({ fns: curvesFor(t.truth) }); shownTruth = t.truth; }
  const focus = state.losses.includes(state.focus) ? state.focus : state.losses[0];
  plot.set({ value: state.lean, show: state.losses, active: focus });

  // the truth, and her lean in words
  need("#truth-img").src = `/art/thing-${t.key}.webp`;
  need("#truth-img").alt = t.name;
  need("#truth-name").textContent = t.name;
  need("#truth-is").textContent = `${t.is} (truth ${t.truth > 0 ? "+1" : "\u22121"})`;
  const sure = Math.abs(state.lean) >= 3 ? "very sure" : Math.abs(state.lean) >= 1 ? "fairly sure" : "a little";
  need("#lean-word").textContent = state.lean === 0 ? "on the fence" : `\u201c${state.lean > 0 ? "toy" : "not a toy"}\u201d, ${sure}`;
  need("#r-lean").textContent = fmt(state.lean, 1);
  need("#r-m").textContent = fmt(m, 1);
  need("#r-m").dataset.sign = m > 0 ? "pos" : m < 0 ? "neg" : "zero";
  need("#r-toy").textContent = fmt(shareFor(state.lean));
  need("#r-share").textContent = fmt(shareFor(m));
  const r = plot.readout(focus);
  need("#r-slope-name").textContent = LOSSES.find((l) => l.key === focus).name.toLowerCase();
  need("#r-slope").textContent = r.slope === null ? "none (the hinge's corner)" : fmt(r.slope);
  // Learning goes downhill: against the slope's sign. Said in words, so slope and direction don't blur.
  need("#r-downhill").textContent = r.slope === null ? "" : r.slope === 0 ? "flat here: no push"
    : `downhill: lean more toward \u201c${r.slope < 0 ? "toy" : "not a toy"}\u201d`;

  // the meters: needles turn to the same numbers
  for (const l of LOSSES) {
    const el = need(`[data-meter="${l.key}"]`);
    el.hidden = !state.losses.includes(l.key);
    const v = losses[l.key](m);
    const turn = Math.max(0, Math.min(1, v / DIAL)) * 180;
    $(".needle", el).setAttribute("transform", `rotate(${turn.toFixed(2)} 60 62)`);
    $("[data-val]", el).textContent = fmtOuch(v);
    el.dataset.over = String(v > DIAL);
    el.setAttribute("aria-label", `${l.name}: ${fmtOuch(v)}${v > DIAL ? ", off the dial" : ""}`);
  }

  // the readings: tracker and rows
  const now = readingsOf(state.lean, t.truth);
  for (const rd of READINGS) {
    const got = state.found.has(rd.key);
    const b = need(`[data-reading-key="${rd.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now.includes(rd.key));
    b.setAttribute("aria-label", `${rd.name}: ${got ? "found" : "not yet"}`);
    const row = $(`[data-reading-row="${rd.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "found" : "not yet");
      $("[data-now]", row).textContent = now.includes(rd.key) ? "showing right now" : "";
    }
  }
  const solved = state.found.size === READINGS.length;
  need("#reading-count").textContent = `${state.found.size} of ${READINGS.length}`;
  need("#reading-status").textContent = solved
    ? "All five readings. Three meters, three opinions about the same mistakes."
    : `${state.found.size} of ${READINGS.length} readings found so far.`;
  need("[data-bench]").dataset.solved = String(solved);
  $$("[data-after-solve]").forEach((el) => { el.hidden = !solved && !tour.load().solved; });
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "readings") return {};
  const done = state.found.size === READINGS.length;
  const said = {
    fence: "On the fence: I said nothing either way. Squared and hinge both say 1; log loss says 0.69.",
    short: "Right, but only just. Hinge wants me right by at least 1, so it still says ouch.",
    stopped: "Hinge has stopped caring, but log loss still nudges me to be surer.",
    tooright: "Too right?! I'm right and very sure, and squared still complains.",
    confident: "Ouch, ouch, ouch. Sure and wrong: squared, hinge and log loss are all past 3.",
  };
  if (state.event && said[state.event]) return { face: state.event === "confident" ? "puzzled" : "amazed", say: `${said[state.event]} ${done ? "That's all five!" : `${state.found.size} of ${READINGS.length}.`}` };
  if (mode === "free") return { face: done ? "blep" : "happy", say: done ? "Every reading found. Try the dashed lilac line, squared on my chance, and see which meter a confident mistake hurts most." : "Everything's on the bench. Find the five readings." };
  return {};
}

function apply(step) {
  const set = step.set || {};
  if (set.truth) state.truth = set.truth;
  if (set.lean !== undefined) state.lean = set.lean;
  if (set.losses) state.losses = [...set.losses];
  if (set.focus) state.focus = set.focus;
  state.event = null;
}

// ---------- wiring ----------
need("[data-bench]").addEventListener("change", (e) => {
  const el = e.target;
  if (el.name === "truth") { state.truth = el.value; learnerMoved(); return; }
  if (el.name === "focus") { state.focus = el.value; tour.draw(); return; }
  if (el.dataset.showLoss) {
    const k = el.dataset.showLoss;
    state.losses = el.checked ? LOSSES.map((l) => l.key).filter((x) => x === k || state.losses.includes(x)) : state.losses.filter((x) => x !== k);
    if (!state.losses.length) state.losses = [k]; // one curve always stays on the plot
    tour.draw();
  }
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (READINGS.some((r) => r.key === k)) state.found.add(k);
tour.start();
