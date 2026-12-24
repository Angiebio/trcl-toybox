// toy.js · the bench for "Downhill in the Fog": a learning rate in, a walk down a foggy hill out.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (a 14-year-old's "I can't tell when I've won"): every walk on "Your turn" and in free play ends
//   with a verdict in #challenge-status, which lib/tour.js shows in the pinned stage: "Not yet: 16 steps
//   to her cushion. The challenge is 10 or fewer: try a bigger learning rate." The big status word
//   says the count ("Home in 16 steps") and is green only when the walk meets the challenge; a walk on
//   the tour's learning rate, or from somewhere else, says it doesn't count and why.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): status words that tell the truth (passing over the cushion above the
//   limit; off the edge and coming back below it); a decimal near the 60 g line; the reset scroll
//   now lives in lib/tour.js.
//
// Practical: one state object, one render(). A walk (widgets/landscape/walker.js) starts at the
// paw print, or wherever the learner taps; Step takes one stride, Walk plays them. Changing the step
// size starts a fresh walk from the same spot and leaves the old path as a faint ghost to compare.
// render() hands the walk to the map (view.js), the growth chart and the cross-section (charts.js),
// fills the readouts, and ticks Siggy's field notes: only for walks from the paw print with a step
// size the learner chose (no tour preset can earn one; tests/downhill.test.js checks the presets).
//
// Philosophical: the learner holds one knob, the learning rate, and Siggy does the rest blind. Every
// number on screen is read from the walk itself, so when she flies off, the page can say exactly
// how far and why.

import { HILL, PAW, STEP_SIZES, RULES, NOTES, LIMIT, walkFrom, notesFor, sizeIndex } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { search } from "./search.js";
import { newsWords, stillWords, toward, say } from "../../widgets/landscape/say.js";
import { CUSHION, WEIGH_INS } from "../litter.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawFit, drawSection } from "../../widgets/landscape/charts.js";
import { unwrite } from "../../widgets/landscape/measure.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:downhill";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`downhill/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 0) => (n < 0 ? "\u2212" : "") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
// near the cushion's 60 g line a rounded 60 could be 60.1 (off) or 59.9 (on), so show a decimal there
const grams = (m) => (m < 100 ? fmt(m, 1) : fmt(m));
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const GREEN = "#47993a";
// the learning rates that meet the challenge from the paw print (search.js walks every one), so a
// "try a bigger/smaller learning rate" hint points the way that's known to work
const WORKING = search().right;

const state = {
  size: 0.05,
  start: [...PAW],
  fog: true,
  walk: null,
  ghost: null,
  touched: false, // has the learner picked this learning rate herself since the last tour preset?
  notes: { timid: false, zigzag: false, flew: false, right: false },
  news: [], // field notes first earned on the current walk, for its verdict
  playing: false,
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: HILL, ring: CUSHION, gap: CUSHION - HILL.floor, start: state.start,
  onPick: (w) => { state.start = w; state.ghost = null; fresh(); tour.draw(); },
});
const fit = need("#fit"), section = need("#section");
const atPaw = () => Math.hypot(state.start[0] - PAW[0], state.start[1] - PAW[1]) < 1e-9;

// ---------- walks ----------
function fresh({ keepGhost = false } = {}) {
  stop();
  if (keepGhost && state.walk && state.walk.path.length > 1) state.ghost = state.walk.path;
  else if (!keepGhost) state.ghost = null;
  state.walk = walkFrom(state.start, state.size);
  state.news = [];
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  state.walk.step();
  tour.draw();
  if (state.walk.done) { stop(); tour.draw(); return; }
  // quick at first so the learner can follow, then faster so a long crawl doesn't drag
  const t = state.walk.t;
  timer = setTimeout(tick, reducedMotion() ? 220 : Math.max(35, 260 - 22 * t));
}
function play() {
  if (state.walk.done) fresh({ keepGhost: true });
  state.playing = true;
  tick();
}

// ---------- render ----------
let lastStatus = null;
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const walk = state.walk;
  const w = walk.at;

  // the map: Siggy, her trail, the ghost of the last walk, and the stride she's about to take
  const g = HILL.grad(w);
  const next = walk.done ? null : [-state.size * g[0], -state.size * g[1]];
  const face = walk.status === "flew" ? "amazed" : walk.status === "arrived" ? "blep" : walk.status === "tired" ? "puzzled" : "happy";
  map.set({
    fog: state.fog && show.includes("walk"),
    start: state.start,
    ghost: state.ghost,
    walkers: [{ path: walk.path, status: walk.status, face: `/art/siggy-face-${face}.webp` }],
    arrows: next ? [{ from: w, vec: next, color: GREEN }] : [],
  });

  // readouts
  const miss = Math.sqrt(walk.loss);
  need("#r-step").textContent = String(walk.t);
  need("#r-miss").textContent = Number.isFinite(miss) && miss < 1e6 ? `${grams(miss)} g` : "huge";
  need("#r-size").textContent = String(state.size);
  const { x: [x0, x1], y: [y0, y1] } = HILL.window;
  const offEdge = !(w[0] >= x0 && w[0] <= x1 && w[1] >= y0 && w[1] <= y1);
  const words = {
    ready: "Ready",
    walking: offEdge ? "Past the edge, coming back\u2026" : "Walking\u2026",
    // above the limit she can touch the cushion on her way out, but she'd never stay
    arrived: state.size > LIMIT ? "Passing over her cushion" : "On her cushion!",
    flew: "Flew off the map!",
    tired: `Still walking at step ${RULES.maxSteps}`,
  };
  // on "Your turn" and in free play, an arrival says its count, and is green only if it meets the challenge
  const scoring = tour.mode === "free" || tour.step.id === "challenge";
  const counted = state.touched && atPaw();
  if (scoring && walk.status === "arrived" && state.size <= LIMIT) words.arrived = `Home in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}${walk.arrivedAt <= RULES.steps && counted ? "!" : ""}`;
  const st = need("#walk-status");
  st.textContent = words[walk.status];
  st.dataset.state = walk.status;
  st.dataset.verdict = scoring && walk.status === "arrived" && !(counted && walk.arrivedAt <= RULES.steps) ? "short" : "";
  if (walk.status !== lastStatus && walk.done) {
    need("#announce").textContent =
      walk.status === "arrived" ? (state.size > LIMIT ? `Siggy passed over her cushion at step ${walk.t}, but at this learning rate she wouldn't stay.` : `Siggy reached her cushion in ${walk.t} steps.`)
      : walk.status === "flew" ? `Siggy flew off the map after ${walk.t} steps.`
      : `Siggy is still walking after ${walk.t} steps.`;
  }
  lastStatus = walk.status;

  // controls
  const idx = sizeIndex(state.size);
  const slider = need("#size");
  slider.value = String(idx);
  slider.setAttribute("aria-valuetext", String(state.size));
  need("#size-out").textContent = String(state.size);
  need("#fog").checked = state.fog;
  const wb = need("#walk-btn");
  wb.textContent = state.playing ? "Pause" : walk.done ? "Walk again" : "Walk";
  wb.setAttribute("aria-pressed", String(state.playing));
  need("#paw-btn").disabled = atPaw() && walk.t === 0;

  // the growth chart: the line this spot on the map stands for
  const line = unwrite(w, HILL.ruler);
  if (show.includes("fit")) {
    drawFit(fit, { points: WEIGH_INS.map((p) => ({ ...p, weeks: p.age })), line });
    need("#fit-line").textContent = `${fmt(w[0])} g at 8 weeks, ${w[1] >= 0 ? "gaining" : "losing"} ${fmt(Math.abs(w[1]))} g a week`;
  }
  // the cross-section: the hill under her paws, the way she's about to step
  if (show.includes("section")) {
    const gl = Math.hypot(g[0], g[1]);
    if (gl > 1e-9 && Number.isFinite(gl)) {
      const dir = [-g[0] / gl, -g[1] / gl];
      const land = state.size * gl;
      const H = HILL.hess, curv = H[0][0] * dir[0] ** 2 + 2 * H[0][1] * dir[0] * dir[1] + H[1][1] * dir[1] ** 2;
      const bottom = gl / curv; // where this slice of the hill is lowest
      drawSection(section, { loss: HILL.loss, w, dir, land, span: Math.max(land, bottom) * 1.3 + 4 });
      need("#section-read").textContent = land > bottom * 1.02 ? `past this slice's lowest point (${fmt(((land - bottom) / bottom) * 100)}% further)` : land < bottom * 0.98 ? "short of this slice's lowest point" : "right at this slice's lowest point";
    } else {
      section.replaceChildren();
      need("#section-read").textContent = "flat: she's at the very bottom";
    }
  }

  // field notes: from the paw print, with a learning rate the learner chose
  if (state.touched && atPaw()) {
    const earned = notesFor(walk);
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; state.news.push(n.key); }
    if (Object.values(earned).some(Boolean)) tour.save({ notes: state.notes, ...(state.notes.right ? { solved: true } : {}) });
  }
  const got = NOTES.filter((n) => state.notes[n.key]).length;
  NOTES.forEach((n) => {
    for (const chip of $$(`[data-note="${n.key}"]`)) {
      chip.dataset.done = state.notes[n.key] ? "true" : ""; // not found yet is neutral, never a "no"
      chip.setAttribute("aria-label", `${n.name}: ${state.notes[n.key] ? "found" : "not yet"}`);
    }
  });
  for (const n of NOTES) {
    const row = $(`[data-note-row="${n.key}"]`);
    if (!row) continue;
    row.dataset.right = String(state.notes[n.key]);
    const c = $("[data-check]", row);
    c.textContent = state.notes[n.key] ? "\u2713" : "\u00b7";
    c.setAttribute("aria-label", state.notes[n.key] ? "found" : "not yet");
  }
  need("#notes-count").textContent = `${got} of ${NOTES.length}`;
  need("#challenge-status").textContent = verdict(got);
  bench.dataset.solved = String(state.notes.right);
  need("#found").hidden = !state.notes.right;
}

// The sentence after every walk (#challenge-status, which the tour mirrors into the pinned stage):
// did it count, did it meet the challenge, and if not, which way to turn the knob. Only what the walk
// and the toy's own search computed.
function verdict(got) {
  const walk = state.walk, t = walk.t, solved = state.notes.right;
  const news = newsWords(state.news.filter((k) => k !== "right"), NOTES);
  const tally = solved ? (stillWords(NOTES, state.notes) || `All ${NOTES.length} field notes.`) : "";
  if (!atPaw()) return "Walks from here don't count: field notes count only from the paw print. Press Back to the paw print.";
  if (!state.touched) return t ? "That walk used the tour's learning rate, so it doesn't count: move the slider to make it yours." : "Move the learning-rate slider to choose your own, then press Walk.";
  if (!walk.done) return t ? `Walking at learning rate ${state.size}\u2026` : `Learning rate ${state.size}. Press Walk: her cushion in ${RULES.steps} steps or fewer.`;
  if (walk.status === "arrived" && walk.arrivedAt <= RULES.steps) {
    return state.news.includes("right")
      ? say(`Just right: on her cushion in ${walk.arrivedAt} steps! That's the challenge.`, news, `${got} of ${NOTES.length} field notes.`)
      : say(`On her cushion in ${walk.arrivedAt} steps: just right again.`, news, tally);
  }
  const what = walk.status === "arrived" ? (state.size > LIMIT ? `She passed over her cushion at step ${walk.arrivedAt}, but at this learning rate she wouldn't stay.` : `${walk.arrivedAt} steps to her cushion.`)
    : walk.status === "flew" ? `She flew off the map at step ${t}.`
    : `Still walking after ${t} steps.`;
  if (solved) return say(what, news, tally);
  const way = toward(state.size, WORKING);
  const tryIt = way ? `Try a ${way} learning rate.` : "";
  return say(`Not yet: ${what[0].toLowerCase()}${what.slice(1)}`,
    walk.status === "arrived" && state.size <= LIMIT ? `The challenge is ${RULES.steps} or fewer${way ? `: try a ${way} learning rate.` : "."}` : tryIt, news);
}

// Siggy's face and words, where the walk decides them (the challenge and free play).
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const s = state.walk.status;
  const face = s === "flew" ? "amazed" : state.notes.right ? "blep" : s === "tired" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: state.notes.right
      ? "My cushion, in ten steps or fewer! Untick the fog and tap somewhere new: does the same learning rate work from everywhere?"
      : "Everything's yours: the learning rate, the fog, and where I start. Tap the map to put me somewhere new.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.size !== undefined) state.size = set.size;
  if (set.fog !== undefined) state.fog = set.fog;
  if (set.paw) state.start = [...PAW];
  state.touched = false;
  fresh();
}

// ---------- wiring ----------
need("#size").addEventListener("input", (e) => {
  state.size = STEP_SIZES[+e.target.value];
  state.touched = true;
  fresh({ keepGhost: true });
  tour.draw();
});
need("#fog").addEventListener("change", (e) => { state.fog = e.target.checked; tour.draw(); });
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.walk.done) fresh({ keepGhost: true });
  state.walk.step();
  tour.draw();
});
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...PAW]; fresh(); tour.draw(); });

state.walk = walkFrom(state.start, state.size);
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
