// toy.js · the bench for Toy 3.1, "Four Ways to Draw a Line": four teachers, one map, one ball of yarn.
// v0.4 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.4 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every attempt gets a plain
//   answer in #challenge-status, mirrored into the pinned stage by tour.js: after a drag, why it was
//   or wasn't "ignored" ("The SVM's line moved too (0.041): drag a point far from its street."), and
//   what trip and bad apple still need. The status line says whose line it judges ("SVM's line: no
//   mistakes" read like a win). Ticks are judged when the point is put down (plane.dragging), so
//   none is earned halfway through a drag.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.3 (Gemini's review): least squares' arrows point into their points, the way its line moves
//   (now drawn that way by models.js v0.4); the perceptron's "rounds" are said as passes through the points.
//   v0.2 (GPT's review): "never settles" only when the exact checker says no line works (a slow
//   perceptron on splittable points "hasn't settled yet"); step 1's drag gets its own reply; the
//   keyboard can drag too (plane.js v0.2: G, arrows, G).
//
// Practical: the plane widget draws the map (src/widgets/plane/); fourLinesModel (models.js) keeps
// all four teachers' lines at their best, recomputed whenever a point moves (linear.js solves each
// one exactly). This file keeps the tour's presets, the "who flinched" table and the challenge:
//   trip    least squares gets a point wrong while every point sits outside the SVM's street
//           (so a line could get them all, with room to spare: only "obviously right" points)
//   ignore  one drag of at least IGNORE_DRAG that never moves the SVM's line IGNORE_STILL, while
//           least squares' line moves at least IGNORE_LS
//   apple   no line can split the points, and least squares makes more mistakes than the SVM
// Credit only for what the learner did: no preset moves a point (tests/four-lines.test.js), and a
// tick needs a drag, an added point or a removed one since the last preset.
//
// Philosophical: "which line is best?" has no answer until you say what you'll punish. The toy
// lets four answers to that question argue in public, and the yarn is the witness.

import { createPlane } from "../../widgets/plane/plane.js";
import { margin } from "../../widgets/plane/linear.js";
import { fourLinesModel, TEACHERS } from "../../widgets/plane/models.js";
import { bestLine } from "../../widgets/plane/lines.js";
import { NAMES, POINTS, C, LAMBDA, ROUNDS, moved, IGNORE_DRAG, IGNORE_STILL, IGNORE_LS } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:four-lines";
const NAME = { perceptron: "Perceptron", squares: "Least squares", svm: "SVM", logistic: "Logistic regression" };
const POSS = { perceptron: "The perceptron's", squares: "Least squares'", svm: "The SVM's", logistic: "Logistic regression's" };
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmtMoved = (v) => (v === null || v === undefined ? "–" : !Number.isFinite(v) ? "off map" : v.toFixed(3));

const state = {
  touched: false,     // the learner added, moved or removed a point since the last preset
  drag: null,         // { index, from, lines: {t: line}, max: {t: number} } while a point is held
  last: null,         // { dist, moved: {t: number}, max: {t: number}, index } from the latest drag
  news: null,         // the part that just ticked, said until the learner's next move
  done: { trip: false, ignore: false, apple: false },
};

const model = fourLinesModel({ C, lambda: LAMBDA, rounds: ROUNDS });
let tour = null;
const plane = createPlane({ root: need("[data-plane]"), points: POINTS, model, names: NAMES, marker: false, onUpdate });
model.fit(plane.points);

// ---------- the facts that need the exact checker, remembered per arrangement ----------
let memo = { sig: "", best: 0 };
function bestOf(points) {
  const sig = points.map((p) => `${p.x[0].toFixed(4)},${p.x[1].toFixed(4)},${p.c}`).join(";");
  if (sig !== memo.sig) memo = { sig, best: bestLine(points).mistakes };
  return memo.best;
}

function onUpdate(evt) {
  // a new move by the learner ends the "✓ just ticked" line
  if (evt.kind === "grab" || (evt.kind === "points" && (evt.change === "add" || evt.change === "remove"))) state.news = null;
  if (evt.kind === "grab") {
    const p = plane.points[evt.index];
    state.drag = { index: evt.index, from: [...p.x], lines: Object.fromEntries(TEACHERS.map((t) => [t, model.lineOf(t)])), max: {} };
  }
  if (evt.kind === "points") {
    if (evt.change !== "drop") state.touched = true;
    if (state.drag && plane.points[state.drag.index]) {
      const d = state.drag, p = plane.points[d.index];
      const now = {};
      for (const t of TEACHERS) {
        now[t] = t === "perceptron" && !model.fits.perceptron?.settled ? Infinity : moved(d.lines[t], model.lineOf(t));
        d.max[t] = Math.max(d.max[t] ?? 0, now[t]);
      }
      state.last = { index: d.index, dist: Math.hypot(p.x[0] - d.from[0], p.x[1] - d.from[1]), moved: now, max: { ...d.max } };
      if (evt.change === "drop") state.drag = null;
    } else if (evt.change !== "drop") state.last = null; // a point added or erased: no drag to measure
  }
  tour?.draw();
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  // the halo and street notes explain what's on the map, so they show only when it is
  need('[data-group="tugs"]').hidden ||= !model.tugs;
  need('[data-group="street"]').hidden ||= !model.street;
  plane.showModel = show.includes("lines");
  plane.editable = show.includes("points");
  plane.draw();

  const pts = plane.points;
  const best = bestOf(pts);
  const split = best === 0;
  const fits = model.fits;
  const wrong = Object.fromEntries(TEACHERS.map((t) => [t, model.mistakesOf(t, pts)]));
  const P = fits.perceptron;

  // the table: one row per teacher on the map
  for (const t of TEACHERS) {
    const row = need(`[data-row-t="${t}"]`);
    row.hidden = !model.shown.has(t);
    row.classList.toggle("focus", t === model.teacher);
    $("[data-wrong]", row).textContent = fits[t] ? String(wrong[t]) : "–";
    const mv = state.last ? state.last.moved[t] : null;
    $("[data-moved]", row).textContent = t === "perceptron" && P && !P.settled ? "wanders" : fmtMoved(mv);
  }
  $$('input[name="teacher"]').forEach((r) => { r.checked = r.value === model.teacher; });
  need("#show-tugs").checked = model.tugs;
  need("#show-street").checked = model.street;

  // under the table: the street, and the perceptron when it can't settle
  const s = fits.svm;
  const bits = [];
  if (s && model.shown.has("svm")) bits.push(`The SVM's street is ${(2 / Math.hypot(...s.w)).toFixed(3)} wide${split ? "" : ", with trespassers"}.`);
  if (P && model.shown.has("perceptron")) {
    bits.push(P.settled ? `The perceptron settled after ${P.rounds} ${P.rounds === 1 ? "pass" : "passes"} through the points.`
      : !split ? `No straight line gets every point right, so the perceptron never settles (pass ${P.rounds} through the points and counting).`
      : `The perceptron hasn't settled yet (pass ${P.rounds} through the points); a line that works exists, so it will.`);
  }
  need("#tally-note").textContent = bits.join(" ");

  // the status line under the map
  const st = need("#st-mistakes");
  const tw = wrong[model.teacher];
  // whose line it judges, in so many words: a bare "SVM: no mistakes" read like a win (the 24 Dec audit)
  st.textContent = !plane.showModel ? `${pts.length} things on the map` : `${POSS[model.teacher]} line: ${tw === 0 ? "no mistakes" : `${tw} ${tw === 1 ? "mistake" : "mistakes"}`}`;
  st.dataset.good = String(plane.showModel && tw === 0);
  need("#st-more").textContent = !plane.showModel ? "" : split ? "a straight line can get them all" : `the best any line can do: ${best} wrong`;

  // the challenge (ticks are kept once earned). Judged when the point is put down, never mid-drag:
  // "ignored" is about the whole drag, and a map passed through on the way isn't one you made.
  const d = state.done, before = { ...d };
  const rest = !plane.dragging;
  // "obviously right": every point outside the SVM's street (margin at least 1, give or take rounding)
  const clear = split && fits.svm && pts.every((p) => margin(fits.svm, p) >= 1 - 1e-6);
  if (rest && state.touched && clear && fits.squares && wrong.squares >= 1) d.trip = true;
  const L = state.last;
  if (rest && L && L.dist >= IGNORE_DRAG && L.max.svm < IGNORE_STILL && L.moved.squares >= IGNORE_LS) d.ignore = true;
  if (rest && state.touched && !split && fits.squares && fits.svm && wrong.squares > wrong.svm) d.apple = true;
  for (const k of Object.keys(d)) if (d[k] && !before[k]) state.news = k;
  const n = Object.values(d).filter(Boolean).length;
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
    ? "All three. Four teachers, four ideas of a good line, and now you know who each one listens to."
    : verdict({ d, n, split, clear, wrong, L });
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { split, wrong, last: state.last, settled: P?.settled, yarnMoved: Boolean(L && plane.points[L.index]?.key === "yarn") };
}

// Right or not, in words (24 Dec): the sentence the stage shows after every move. A part that just
// ticked and what's next; after a drag, what "ignored" still needed; otherwise what trip or bad apple
// still needs, with the numbers. Short: on a phone it's two lines under the map. Every number is the
// toy's own (the same ones the ticks use).
const NEXT = { trip: "trip up least squares", ignore: "a point the SVM ignores", apple: "one bad apple" };
const d3 = (v) => (Number.isFinite(v) ? v.toFixed(3) : "off the map");
function verdict({ d, n, split, clear, wrong, L }) {
  const of = `${n} of 3 done.`;
  const next = NEXT[["trip", "ignore", "apple"].find((k) => !d[k])];
  if (state.news) {
    const said = {
      trip: `\u2713 Tripped: least squares gets ${wrong.squares} wrong.`,
      ignore: "\u2713 Ignored: the SVM's line stayed put.",
      apple: `\u2713 Bad apple: least squares ${wrong.squares} wrong, SVM ${wrong.svm}.`,
    }[state.news];
    return `${said} ${of} Next: ${next}.`;
  }
  if (plane.dragging) return `Put it down to see what counts. ${of}`;
  if (!split) {
    if (d.apple) return `No line splits these: put the points back for the next part. ${of}`;
    return `Not yet: least squares ${wrong.squares} wrong, SVM ${wrong.svm}. It needs more. ${of}`;
  }
  // a drag just finished and "ignored" isn't done: say what that drag lacked
  if (L && L.dist > 0.02 && !d.ignore) {
    if (L.dist < IGNORE_DRAG) return `That drag was ${L.dist.toFixed(2)}; \u201cignored\u201d needs ${IGNORE_DRAG} or more. ${of}`;
    if (L.max.svm >= IGNORE_STILL) return `The SVM's line moved too (${d3(L.max.svm)}): drag far from its street. ${of}`;
    return `Least squares moved only ${d3(L.moved.squares)} (needs ${IGNORE_LS}). ${of}`;
  }
  if (!d.trip) {
    if (!clear) return `Not yet: a point is inside the SVM's street. ${of}`;
    if (wrong.squares === 0) return `Least squares is still all right: add far toys, bottom-right. ${of}`;
    return `Least squares has ${wrong.squares} wrong: move a point yourself to count it. ${of}`;
  }
  if (!d.ignore) return `Next: drag a point ${IGNORE_DRAG}+ while the SVM's line stays still. ${of}`;
  return `A line still splits these: put a toy deep among the not-toys. ${of}`;
}

// Siggy's words where they depend on what the learner just did.
let cardNow = {};
const m3 = (v) => (Number.isFinite(v) ? v.toFixed(2) : "off the map");
function card({ mode, step }) {
  const c = cardNow, L = c.last;
  if (mode === "tour" && step.id === "map" && L && L.dist > 0.1) {
    const top = ["perceptron", "squares", "svm", "logistic"].filter((t) => Number.isFinite(L.moved[t])).sort((a, b) => L.moved[b] - L.moved[a])[0];
    const NAMES = { perceptron: "my perceptron's", squares: "least squares'", svm: "the SVM's", logistic: "logistic regression's" };
    return { face: "amazed", say: `Look at the table: ${NAMES[top]} line moved the most (${m3(L.moved[top])}), and the SVM's moved ${m3(L.moved.svm)}. Same yarn, same drag, very different reactions. Let's meet the four teachers one at a time and find out why.` };
  }
  if (mode === "tour" && step.id === "svm" && L && L.dist > 0.1) {
    return L.max.svm < IGNORE_STILL
      ? { face: "blep", say: `Not a twitch. That point never came near the street, so the SVM's line stayed exactly where it was. Least squares' line moved ${m3(L.moved.squares)}. Every point counts for least squares.` }
      : { face: "puzzled", say: `This time the green line moved ${m3(L.moved.svm)}. That point was on the street's edge or wandered into the street, and those are the points the SVM listens to.` };
  }
  if (mode === "tour" && step.id === "flinch" && L && c.yarnMoved && c.split && L.dist > 0.2 && L.max.svm < IGNORE_STILL && L.moved.squares > 0.1) {
    return { face: "amazed", say: `Least squares flinched: its line moved ${m3(L.moved.squares)}. Out there the yarn's score overshoots +1 by a lot, and least squares counts that as a miss, so it tilts its line toward the yarn. The SVM's line didn't move at all. Logistic regression's moved ${m3(L.moved.logistic)}, and my perceptron's ${m3(L.moved.perceptron)}.` };
  }
  if (mode === "tour" && step.id === "apple" && !c.split) {
    const w = c.wrong;
    const more = w.squares - w.svm;
    return { face: "puzzled", say: `No straight line can get them all now. Least squares gets ${w.squares} wrong, the SVM ${w.svm}, logistic regression ${w.logistic}.${more > 0 ? ` Least squares leaned toward the yarn and lost ${more} more ${more === 1 ? "point" : "points"} than the SVM.` : " Drag it deeper and watch least squares."} My perceptron never settles: watch its line wander.` };
  }
  if (mode !== "free" && step.id !== "challenge") return {};
  if (mode !== "free") return { face: !c.split ? "puzzled" : "happy" };
  return {
    face: !c.split ? "puzzled" : "happy",
    say: !c.split ? "No line can split these points. Pick whose line is drawn thick and see what bargain it struck."
      : "Everything's yours: drag points, add them, and pick whose line is drawn thick.",
  };
}

// a tour step's presets
function apply(step) {
  const set = step.set || {};
  plane.pause();
  if (set.points === "start") { plane.setPoints(POINTS); state.touched = false; }
  if (set.teacher) model.teacher = set.teacher;
  if (set.shown) model.shown = new Set(set.shown);
  if ("tugs" in set) model.tugs = set.tugs;
  if ("street" in set) model.street = set.street;
  state.drag = null; state.last = null; state.news = null;
  model.fit(plane.points);
  plane.clearMarks();
}

// ---------- wiring ----------
$$('input[name="teacher"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { model.teacher = r.value; model.shown.add(r.value); tour.draw(); } }));
need("#show-tugs").addEventListener("change", (e) => { model.tugs = e.target.checked; tour.draw(); });
need("#show-street").addEventListener("change", (e) => { model.street = e.target.checked; tour.draw(); });
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) plane.brush = r.value; }));
need("#restore-points").addEventListener("click", () => {
  plane.setPoints(POINTS);
  state.touched = false; state.last = null; state.drag = null; state.news = null;
  tour.draw();
});

// A perceptron that can't settle keeps nudging, and the learner should see it wander. One round
// every 0.4 s, only while its line is on the map; with reduced motion, the words say it instead.
setInterval(() => {
  if (!tour || reducedMotion() || document.hidden || !plane.showModel || !model.shown.has("perceptron")) return;
  if (model.wander(plane.points)) tour.draw();
}, 400);

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
