// toy.js · the bench for "Too Good to Be True": a wiggle in, a curve through Siggy's day out, and
// the hidden dots that tell the truth about it.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the slider's spoken words match the page: a level line at 0)
//
// Practical: one state object, one render(), like the other toys. The curve is a polynomial of the
// chosen degree (the wiggle), fitted by least squares to the practice dots (widgets/fit). The
// learner can drag, add and remove practice dots on the paper; New day draws fresh wobble at the
// same hours and keeps the earlier days' curves as faint lines. render() hands the dots and curves
// to the plot, fills the readouts, draws Fig. 2 (misses at every wiggle) and Fig. 3 (bias and
// variance, exact, for the current hours), and ticks the field notes, which count only for
// settings the learner made after the last tour preset.
//
// Philosophical: the toy never tells the learner the perfect curve is bad. It shows them the dots
// the curve never saw, and lets the numbers under the paper say it.

import { DEGREES, FIRST_DAY, PRACTICE_HOURS, HIDDEN_HOURS, RULES, NOTES, WORLD, DAY, WINDOW, dayOf, notesFor, clock, HOUR_TICKS } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createFitPlot } from "../../widgets/fit/plot.js";
import { fitter, byDegree, biasVariance } from "../../widgets/fit/measure.js";
import { miss } from "../../widgets/fit/fit.js";
import { drawErrors, drawBiasVariance } from "../../widgets/fit/charts.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:too-good";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`too-good/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (!Number.isFinite(n) ? "–" : n >= 100 ? "100+" : n.toFixed(2));

const fresh = () => dayOf(FIRST_DAY);
const state = {
  degree: 0,
  day: FIRST_DAY,
  practice: fresh().practice,
  hidden: fresh().hidden,
  ghosts: [],          // earlier days' seeds, newest last
  truth: false,
  touched: false,      // has the learner set the wiggle or asked for a day since the last tour preset?
  notes: { perfect: false, stiff: false, sweet: false, days: false },
  seen: { stiff: false, wild: false },
};

const hoursOf = () => (state.practice.length ? state.practice.map((d) => d.x) : PRACTICE_HOURS);
const plot = createFitPlot(need("#plot"), {
  x: DAY, y: WINDOW, xTicks: HOUR_TICKS, yTicks: [0, 5, 10], editable: true, maxDots: 24,
  describe: (d) => `${clock(d.x)}, liveliness ${d.y.toFixed(1)}`,
  onEdit: (dots) => {
    // moving dots is exploring, not choosing: credit waits for a wiggle or a day the learner picks
    state.practice = dots.filter((d) => d.role === "practice");
    schedule();
  },
});

// bias and variance depend only on the practice hours, so they're worked out once per set of hours
let bvFor = "", bvRows = [];
function bvNow() {
  const key = hoursOf().join(",");
  if (key !== bvFor) {
    bvFor = key;
    bvRows = DEGREES.map((degree) => (hoursOf().length > degree ? biasVariance(hoursOf(), fitter({ degree, domain: DAY }), WORLD) : null));
  }
  return bvRows;
}

let raf = 0;
const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tour.draw(); }); };

// ---------- render ----------
let lastAnnounce = "";
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const fit = fitter({ degree: state.degree, domain: DAY });
  const model = state.practice.length ? fit(state.practice) : { ok: false, status: "empty" };
  const pMiss = model.ok ? miss(model.predict, state.practice) : NaN;
  const hMiss = model.ok ? miss(model.predict, state.hidden) : NaN;

  // the paper
  const curves = [];
  const hours = hoursOf();
  const showDays = show.includes("days");
  if (showDays) for (const seed of state.ghosts) {
    const g = fit(dayOf(seed, hours).practice);
    if (g.ok) curves.push({ f: g.predict, kind: "ghost" });
  }
  const bv = show.includes("bv") || state.truth ? bvNow() : null;
  if (state.truth && showDays) {
    curves.push({ f: WORLD.rule, kind: "truth" });
    const m = bv?.[state.degree]?.mean;
    if (m) curves.push({ f: m.predict, kind: "mean" });
  }
  if (model.ok) curves.push({ f: model.predict, kind: "main" });
  plot.set({ dots: [...state.practice, ...state.hidden], curves, misses: model.ok ? "all" : null });

  // readouts
  need("#r-prac").textContent = fmt(pMiss);
  need("#r-hid").textContent = fmt(hMiss);
  need("#wiggle-out").textContent = String(state.degree);
  const slider = need("#wiggle");
  slider.value = String(state.degree);
  slider.setAttribute("aria-valuetext", `wiggle ${state.degree}${state.degree === 0 ? ", a level line" : state.degree === 1 ? ", a straight line that can tilt" : ""}`);
  need("#day-out").textContent = `day ${state.day}${state.ghosts.length ? ` · ${state.ghosts.length} earlier day${state.ghosts.length > 1 ? "s" : ""} faint` : ""}`;
  need("#truth").checked = state.truth;

  // the misses at every wiggle, on these dots (Fig. 2)
  const rows = state.practice.length ? byDegree(state.practice, state.hidden, DEGREES, DAY) : [];
  const okHidden = rows.filter((r) => r.ok).map((r) => r.hidden);
  const bestHidden = okHidden.length ? Math.min(...okHidden) : NaN;
  if (show.includes("chart")) {
    drawErrors(need("#chart"), {
      ticks: DEGREES.map(String), at: state.degree, yMax: 4, xTitle: "wiggle →",
      series: [{ values: rows.map((r) => r.practice), cls: "prac" }, { values: rows.map((r) => r.hidden), cls: "hid" }],
    });
  }
  if (show.includes("bv")) {
    drawBiasVariance(need("#bv"), { rows: bv, ticks: DEGREES.map(String), at: state.degree, yMax: 6 });
    const r = bv[state.degree];
    need("#bv-read").textContent = r
      ? `bias² ${r.bias2.toFixed(2)} + variance ${r.variance.toFixed(2)} + wobble ${r.noise2.toFixed(2)} = ${r.total.toFixed(2)}, a typical miss of about ${Math.sqrt(r.total).toFixed(2)} at a random time on a new day`
      : "not enough dots for this wiggle";
  }

  // the word under the paper, and any warning
  const word = need("#fit-word");
  let w = "", tone = "";
  if (!model.ok) { w = state.practice.length ? "Can't draw" : "No dots"; tone = "bad"; }
  else if (pMiss < RULES.perfect) { w = "Too good to be true?"; tone = "bad"; }
  else if (state.degree <= RULES.stiff) { w = "Too stiff"; tone = "bad"; }
  else if (hMiss <= bestHidden * RULES.sweet) { w = "Sweet spot"; tone = "good"; }
  word.textContent = w; word.dataset.tone = tone;
  const warn = need("#fit-warn");
  warn.textContent = !model.ok
    ? (model.status === "empty" ? "No practice dots. Tap the paper to add some, or go back to day 1."
      : `Can't draw this one: a wiggle of ${state.degree} has ${state.degree + 1} numbers to choose, and ${state.practice.length} practice dot${state.practice.length === 1 ? "" : "s"} can pin down only ${state.practice.length} (dots at the same hour count once). Lower the wiggle or add dots.`)
    : model.status === "shaky" ? "Shaky: this curve is balanced on a knife's edge. Nudge a dot a hair and it swings wildly." : "";
  const say = model.ok ? `Wiggle ${state.degree}: practice miss ${fmt(pMiss)}, hidden miss ${fmt(hMiss)}.` : warn.textContent;
  if (say !== lastAnnounce) { need("#announce").textContent = say; lastAnnounce = say; }

  // field notes: only for what the learner did since the last preset
  if (state.touched && model.ok) {
    const days = state.ghosts.length + 1;
    if (showDays && days >= RULES.days && state.degree <= RULES.stiff) state.seen.stiff = true;
    if (showDays && days >= RULES.days && state.degree >= RULES.wild) state.seen.wild = true;
    const earned = notesFor({ touched: true, degree: state.degree, fit: { ok: true, practice: pMiss, hidden: state.hidden.length ? hMiss : NaN, best: bestHidden }, seen: state.seen });
    let changed = false;
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; changed = true; }
    const all = NOTES.every((n) => state.notes[n.key]);
    if (changed) tour.save({ notes: state.notes, ...(all ? { solved: true } : {}) });
  }
  const got = NOTES.filter((n) => state.notes[n.key]).length;
  for (const n of NOTES) {
    for (const chip of $$(`[data-note="${n.key}"]`)) {
      chip.dataset.done = state.notes[n.key] ? "true" : "";
      chip.setAttribute("aria-label", `${n.name}: ${state.notes[n.key] ? "found" : "not yet"}`);
    }
    const row = $(`[data-note-row="${n.key}"]`);
    if (row) {
      row.dataset.right = String(state.notes[n.key]);
      const c = $("[data-check]", row);
      c.textContent = state.notes[n.key] ? "\u2713" : "\u00b7";
      c.setAttribute("aria-label", state.notes[n.key] ? "found" : "not yet");
    }
  }
  need("#notes-count").textContent = `${got} of ${NOTES.length}`;
  const solved = got === NOTES.length;
  need("#challenge-status").textContent = solved ? `All ${NOTES.length} field notes. Now read what we found below.` : `${got} of ${NOTES.length} field notes so far.`;
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
}

function card({ mode, step }) {
  const solved = NOTES.every((n) => state.notes[n.key]);
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All four notes! ...Wait. I picked my sweet spot by looking at the hidden dots. Doesn't that make them a little less hidden? Toy 5.2, Hide Some Answers, is about exactly that."
        : "Everything's yours: the wiggle, the dots, new days and my real rhythm. Try to fill in all four field notes.",
    };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set || {};
  state.degree = set.degree ?? state.degree;
  state.truth = Boolean(set.truth);
  state.day = FIRST_DAY;
  const d = fresh();
  state.practice = d.practice; state.hidden = d.hidden;
  state.ghosts = [];
  state.seen = { stiff: false, wild: false };
  state.touched = false;
}

// ---------- wiring ----------
need("#wiggle").addEventListener("input", (e) => { state.degree = +e.target.value; state.touched = true; schedule(); });
function newDay() {
  state.ghosts.push(state.day);
  if (state.ghosts.length > RULES.maxGhosts) state.ghosts.shift();
  state.day += 1;
  const d = dayOf(state.day, hoursOf(), HIDDEN_HOURS);
  state.practice = d.practice; state.hidden = d.hidden;
  state.touched = true;
}
need("#day-btn").addEventListener("click", () => { newDay(); tour.draw(); });
need("#days-btn").addEventListener("click", () => { for (let i = 0; i < 10; i++) newDay(); tour.draw(); });
need("#clear-days").addEventListener("click", () => { state.ghosts = []; state.seen = { stiff: false, wild: false }; tour.draw(); });
need("#truth").addEventListener("change", (e) => { state.truth = e.target.checked; tour.draw(); });
need("#reset-dots").addEventListener("click", () => {
  state.day = FIRST_DAY; const d = fresh(); state.practice = d.practice; state.hidden = d.hidden; state.ghosts = [];
  tour.draw();
});
need("#clear-dots").addEventListener("click", () => { state.practice = []; state.ghosts = []; tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
