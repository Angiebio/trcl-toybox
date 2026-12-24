// toy.js · the bench for "Cliffs and Valleys": a learning rate and a leash in, a walk past a cliff out.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (a 14-year-old's "I can't tell when I've won"): every walk on "Your turn" and in free play ends
//   with a verdict in #challenge-status, which lib/tour.js shows in the pinned stage: "Not yet: home in 9
//   steps, one too many. The challenge is 8 or fewer: try a longer leash." The hint names the nearest
//   setting search.js found that works. "On her cushion!" became "Home in 9 steps", green only when it
//   meets the challenge; walks on the tour's settings, or from elsewhere, say they don't count.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/cliffs-v1/): Tiptoe needs the learning rate too; the step's length rule under the
//   leash names the leash.
// v0.1: first bench.
//
// Practical: one state object, one render(). A walk (widgets/landscape/walker.js, with the leash
// from leash.js as its optimizer) starts at the paw print, or wherever the learner taps; Step takes
// one stride, Walk plays them. Changing a slider starts a fresh walk from the same spot and keeps
// the old path as a faint ghost. render() hands the walk to the map (view.js): Siggy, her trail,
// her next step as a green arrow, and, when the leash is about to cut, the step the slope wanted as
// a dashed orange arrow beside it; a dotted circle is the leash's reach. Fig. 2 (charts.js
// drawSteep) is the steepness under every step, with the leash as a dashed line. Field notes tick
// only for walks from the paw print with settings the learner chose (tests/cliffs.test.js checks
// that no tour preset can earn the challenge).
//
// Philosophical: the green arrow and the orange one point the same way. That's the whole idea of
// the leash, drawn: the slope still says which way is down; we just stop believing how far.

import { HILL, PAW, RATES, LEASHES, RULES, NOTES, walkFrom, notesFor, partsOf, indexOf, leashText } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { search } from "./search.js";
import { newsWords, stillWords, say } from "../../widgets/landscape/say.js";
import { steepness, leash } from "../../widgets/landscape/leash.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawSteep } from "../../widgets/landscape/charts.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:cliffs";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`cliffs/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// two decimals under 10 so 1.62 and 0.05 read honestly; whole numbers for the big ones
const num = (n) => (!Number.isFinite(n) ? "huge" : n >= 1000 ? Math.round(n).toLocaleString("en-US") : n >= 10 ? n.toFixed(1) : n.toFixed(2));
const GREEN = "#47993a", ORANGE = "#cf690f";
const PART_WORDS = { plateau: "on the plateau", cliff: "on the cliff's face", valley: "in the valley" };
// The settings that meet the challenge from the paw print (search.js walked all 72), and the nearest
// one to where the sliders are, counted in slider notches. A hint names only the knob(s) that differ.
// On the leash slider "off" is the last notch: no leash is the longest leash of all.
const WORKING = search().right.map((w) => ({ r: RATES.indexOf(w.rate), m: LEASHES.indexOf(w.max) }));
function nearestHint(rate, max) {
  const r = RATES.indexOf(rate), m = LEASHES.indexOf(max);
  if (!WORKING.length || WORKING.some((w) => w.r === r && w.m === m)) return "";
  const best = WORKING.reduce((a, w) => (Math.abs(w.r - r) + Math.abs(w.m - m) < Math.abs(a.r - r) + Math.abs(a.m - m) ? w : a));
  const knobs = [];
  if (best.r !== r) knobs.push(`a ${best.r > r ? "bigger" : "smaller"} learning rate`);
  if (best.m !== m) knobs.push(!max ? "a leash" : `a ${best.m > m ? "longer" : "shorter"} leash`);
  return knobs.length ? `Try ${knobs.join(" and ")}.` : "";
}

const state = {
  rate: 0.8,
  max: 0, // the leash; 0: none
  start: [...PAW],
  walk: null,
  ghost: null,
  touched: false, // has the learner picked these settings herself since the last tour preset?
  notes: { flew: false, tiptoe: false, short: false, right: false },
  news: [], // field notes first earned on the current walk, for its verdict
  playing: false,
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: HILL, ring: HILL.ring, gap: HILL.gap, start: state.start,
  onPick: (w) => { state.start = w; state.ghost = null; fresh(); tour.draw(); },
});
const steepFig = need("#steep");
const atPaw = () => Math.hypot(state.start[0] - PAW[0], state.start[1] - PAW[1]) < 1e-9;

// ---------- walks ----------
function fresh({ keepGhost = false } = {}) {
  stop();
  if (keepGhost && state.walk && state.walk.path.length > 1) state.ghost = state.walk.path;
  else if (!keepGhost) state.ghost = null;
  state.walk = walkFrom(state.start, state.rate, state.max);
  state.news = [];
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  state.walk.step();
  tour.draw();
  if (state.walk.done) { stop(); tour.draw(); return; }
  // slow enough at first to follow, then quicker so a long tiptoe doesn't drag
  const t = state.walk.t;
  timer = setTimeout(tick, reducedMotion() ? 200 : Math.max(30, 340 - 30 * t));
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
  const g = HILL.grad(w);
  const steep = steepness(g);
  const max = state.max || Infinity;
  const willCut = steep > max;

  // the map: Siggy, her trail, the walk before, her next step (and the one the slope wanted)
  const face = walk.status === "flew" ? "amazed" : walk.status === "arrived" ? "blep" : walk.status === "tired" ? "puzzled" : "happy";
  const arrows = [];
  if (!walk.done && show.includes("walk")) {
    const cut = leash(g, max);
    if (willCut) arrows.push({ from: w, vec: [-state.rate * g[0], -state.rate * g[1]], color: ORANGE, dashed: true });
    arrows.push({ from: w, vec: [-state.rate * cut[0], -state.rate * cut[1]], color: GREEN });
  }
  map.set({
    start: state.start,
    ghost: state.ghost,
    walkers: [{ path: walk.path, status: walk.status, face: `/art/siggy-face-${face}.webp` }],
    arrows,
    circles: state.max && !walk.done && show.includes("leash") ? [{ at: w, r: state.rate * state.max, color: ORANGE }] : [],
  });

  // readouts
  const { x: [x0, x1], y: [y0, y1] } = HILL.window;
  const onMap = w[0] >= x0 && w[0] <= x1 && w[1] >= y0 && w[1] <= y1;
  need("#r-step").textContent = String(walk.t);
  need("#r-steep").textContent = onMap ? num(steep) : "—";
  need("#r-rate").textContent = String(state.rate);
  need("#r-leash").textContent = leashText(state.max);
  const words = {
    ready: "Ready",
    walking: "Walking\u2026",
    arrived: "On her cushion!",
    flew: "Flung off the map!",
    tired: `Still walking at step ${RULES.maxSteps}`,
  };
  // on "Your turn" and in free play, an arrival says its count, and is green only if it meets the challenge
  const scoring = tour.mode === "free" || tour.step.id === "challenge";
  const counted = state.touched && atPaw();
  if (scoring && walk.status === "arrived") words.arrived = `Home in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}${walk.arrivedAt <= RULES.steps && counted ? "!" : ""}`;
  const st = need("#walk-status");
  st.textContent = words[walk.status];
  st.dataset.state = walk.status;
  st.dataset.verdict = scoring && walk.status === "arrived" && !(counted && walk.arrivedAt <= RULES.steps) ? "short" : "";
  if (walk.status !== lastStatus && walk.done) {
    const last = walk.strides.at(-1);
    need("#announce").textContent =
      walk.status === "arrived" ? `Siggy reached her cushion in ${walk.t} steps.`
      : walk.status === "flew" ? `Siggy was flung off the map at step ${walk.t}: that step started where the steepness was ${num(steepness(last.g))}, so it was ${num(Math.hypot(...last.move))} long.`
      : `Siggy is still walking after ${walk.t} steps.`;
  }
  lastStatus = walk.status;

  // controls
  const rs = need("#rate"), ls = need("#leash");
  rs.value = String(indexOf(RATES, state.rate, "learning rate"));
  rs.setAttribute("aria-valuetext", String(state.rate));
  need("#rate-out").textContent = String(state.rate);
  ls.value = String(indexOf(LEASHES, state.max, "leash"));
  ls.setAttribute("aria-valuetext", state.max ? `leash ${state.max}` : "no leash");
  need("#leash-out").textContent = leashText(state.max);
  need("#reach").textContent = state.max ? `${state.rate} × ${state.max} = ${num(state.rate * state.max)}` : "no limit";
  const wb = need("#walk-btn");
  wb.textContent = state.playing ? "Pause" : walk.done ? "Walk again" : "Walk";
  wb.setAttribute("aria-pressed", String(state.playing));
  need("#paw-btn").disabled = atPaw() && walk.t === 0;

  // Fig. 2: how steep the ground was under every step so far
  if (show.includes("steep")) {
    const values = walk.strides.map((s) => steepness(s.g));
    if (!walk.done) values.push(steep);
    const cut = walk.strides.map((s, k) => (s.note !== null && s.note !== undefined ? k : -1)).filter((k) => k >= 0);
    drawSteep(steepFig, { values, steps: Math.max(12, values.length), lo: 0.1, hi: 100, leash: state.max || null, cut });
    const last = walk.strides.at(-1);
    const parts = partsOf(walk);
    need("#steep-read").textContent = last
      ? `step ${walk.t} started ${PART_WORDS[parts.at(-1)]}, steepness ${num(steepness(last.g))}, and was ${num(Math.hypot(...last.move))} long${last.note !== null && last.note !== undefined ? " (the leash cut it)" : ""}`
      : "no steps yet";
  }

  // field notes: from the paw print, with settings the learner chose
  if (state.touched && atPaw()) {
    const earned = notesFor(walk, state.max, state.rate);
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; state.news.push(n.key); }
    if (Object.values(earned).some(Boolean)) tour.save({ notes: state.notes, ...(state.notes.right ? { solved: true } : {}) });
  }
  const got = NOTES.filter((n) => state.notes[n.key]).length;
  NOTES.forEach((n) => {
    for (const chip of $$(`[data-note="${n.key}"]`)) {
      chip.dataset.done = state.notes[n.key] ? "true" : "";
      chip.setAttribute("aria-label", `${n.name}: ${state.notes[n.key] ? "found" : "not yet"}`);
    }
    const row = $(`[data-note-row="${n.key}"]`);
    if (!row) return;
    row.dataset.right = String(state.notes[n.key]);
    const c = $("[data-check]", row);
    c.textContent = state.notes[n.key] ? "\u2713" : "\u00b7";
    c.setAttribute("aria-label", state.notes[n.key] ? "found" : "not yet");
  });
  need("#notes-count").textContent = `${got} of ${NOTES.length}`;
  need("#challenge-status").textContent = verdict(got);
  bench.dataset.solved = String(state.notes.right);
  need("#found").hidden = !state.notes.right;
}

// The sentence after every walk (#challenge-status, which the tour mirrors into the pinned stage):
// did it count, did it meet the challenge, and if not, which knob to turn. Only what the walk and the
// toy's own search computed.
function verdict(got) {
  const walk = state.walk, t = walk.t, solved = state.notes.right;
  const news = newsWords(state.news.filter((k) => k !== "right"), NOTES);
  const tally = solved ? (stillWords(NOTES, state.notes) || `All ${NOTES.length} field notes.`) : "";
  if (!atPaw()) return "Walks from here don't count: field notes count only from the paw print. Press Back to the paw print.";
  if (!state.touched) return t ? "That walk used the tour's settings, so it doesn't count: move a slider to make it yours." : "Move the learning rate or the leash to choose your own, then press Walk.";
  if (!walk.done) return t ? `Walking\u2026` : `Press Walk: her cushion in ${RULES.steps} steps or fewer.`;
  if (walk.status === "arrived" && walk.arrivedAt <= RULES.steps) {
    return state.news.includes("right")
      ? say(`Home in ${walk.arrivedAt} steps, past the cliff! That's the challenge.`, news, `${got} of ${NOTES.length} field notes.`)
      : say(`Home in ${walk.arrivedAt} steps: that one meets the challenge again.`, news, tally);
  }
  const over = walk.arrivedAt !== null ? walk.arrivedAt - RULES.steps : 0;
  const what = walk.status === "arrived" ? `Home in ${walk.arrivedAt} steps${over === 1 ? ", one too many" : ""}.`
    : walk.status === "flew" ? `Flung off the map at step ${t}.`
    : `Still walking after ${t} steps.`;
  if (solved) return say(what, news, tally);
  return say(`Not yet: ${what[0].toLowerCase()}${what.slice(1)}`, walk.status === "arrived" ? `The challenge is ${RULES.steps} or fewer.` : "", nearestHint(state.rate, state.max), news);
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
      ? "Home in eight or fewer, past a cliff! Try tapping a start right at the cliff's edge, or down in the valley under it: does the same leash still work?"
      : "Everything's yours: the learning rate, the leash, and where I start. Tap the map to put me somewhere new.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.rate !== undefined) state.rate = set.rate;
  if (set.leash !== undefined) state.max = set.leash;
  if (set.paw) state.start = [...PAW];
  state.touched = false;
  fresh();
}

// ---------- wiring ----------
need("#rate").addEventListener("input", (e) => {
  state.rate = RATES[+e.target.value];
  state.touched = true;
  fresh({ keepGhost: true });
  tour.draw();
});
need("#leash").addEventListener("input", (e) => {
  state.max = LEASHES[+e.target.value];
  state.touched = true;
  fresh({ keepGhost: true });
  tour.draw();
});
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.walk.done) fresh({ keepGhost: true });
  state.walk.step();
  tour.draw();
});
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...PAW]; fresh(); tour.draw(); });

state.walk = walkFrom(state.start, state.rate, state.max);
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
