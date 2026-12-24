// toy.js · the bench for "Squash the Valley": two switches change how age is measured, and the hill
// changes shape under Siggy's paws.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (a 14-year-old's "I can't tell when I've won"): every walk on "Your turn" and in free play ends
//   with a verdict in #challenge-status, which lib/tour.js shows in the pinned stage: "Not yet: 10 steps
//   on this hill. The challenge is 3 or fewer, and no learning rate does it here (the fewest is 8):
//   squash the valley more." "On her cushion!" became "Home in 10 steps", green only at 3 or fewer.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): switching rulers carries Siggy's CURRENT line across, and her path as a
//   ghost, so the growth chart never jumps back to the start and contradicts the lesson (GPT); the
//   tracker counts every walk from the paw print, no hidden rule (no preset can reach 3 steps, tests
//   check); the limit is shown exactly; "off the edge" and "passing over" statuses; the touchiness
//   readout gives the typical move and the biggest; the reset scroll lives in lib/tour.js.
//
// Practical: one state object, one render(), like Toys 2.3 and 2.4. The switches pick one of four
// hills (world.js); the map swaps surfaces and redraws. A spot is a line, so it is carried across
// rulers (measure.js unwrite, then rewrite): the same guess, on a new hill. The tracker keeps the
// fewest steps on each hill from the paw print; the challenge is solved at 3 or fewer (only the
// round bowl allows it).
//
// Philosophical: the growth chart never changes when the ruler does. Same kittens, same line, a
// different hill. That one fixed picture is the whole argument for preprocessing.

import { HILLS, HILL_ORDER, NAMES, STEP_SIZES, RULES, hillFor, walkOn, touchiness, typicalTouch } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { search } from "./search.js";
import { toward, say } from "../../widgets/landscape/say.js";
import { CUSHION, WEIGH_INS } from "../litter.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawFit } from "../../widgets/landscape/charts.js";
import { unwrite, rewrite } from "../../widgets/landscape/measure.js";
import { shape } from "../../widgets/landscape/surface.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:scaling";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`scaling/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (n < 0 ? "\u2212" : "") + Math.round(Math.abs(n)).toLocaleString("en-US");
const grams = (m) => (m < 100 ? m.toFixed(1) : fmt(m)); // a decimal near the 60 g line
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const GREEN = "#47993a";
const viewOf = () => hillFor(state).view;

const state = {
  center: false, scale: false, size: 0.01,
  start: [...HILLS.birth.first], walk: null, ghost: null,
  best: { birth: null, scaled: null, centered: null, both: null }, // fewest steps the learner managed
  solved: false, playing: false,
  fresh: false, // did the walk on screen just solve it? (its verdict is the win line)
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: HILLS.birth, ring: CUSHION, gap: CUSHION - HILLS.birth.floor, start: state.start,
  onPick: (w) => { state.start = w; fresh(); tour.draw(); },
});
const fit = need("#fit");
// a record needs this WALK to have begun at the paw print (a walk carried across a ruler switch
// continues from wherever she was, so it doesn't count; the next walk starts at the paw again)
const atPaw = () => { const p = HILLS[viewOf()].first, s = state.walk.start; return Math.hypot(s[0] - p[0], s[1] - p[1]) < 1e-9; };

// ---------- walks ----------
function fresh({ keepGhost = false } = {}) {
  stop();
  state.fresh = false;
  state.ghost = keepGhost && state.walk && state.walk.path.length > 1 ? state.walk.path : null;
  state.walk = walkOn(viewOf(), state.size, state.start);
}
/** Switch rulers. Every spot is a line, so everything is carried across as the same line: the
 *  start (the paw print stays the paw print), Siggy's current spot (she carries on from there, so the
 *  growth chart doesn't jump), and the path behind her (as a ghost on the new hill). */
function reruler(next) {
  const from = HILLS[viewOf()].ruler;
  const carry = (w) => unwrite(w, from);
  const here = carry(state.walk.at), startLine = carry(state.start), trail = state.walk.path.map(carry);
  Object.assign(state, next);
  state.fresh = false;
  const to = HILLS[viewOf()].ruler;
  state.start = rewrite(startLine, to);
  stop();
  state.walk = walkOn(viewOf(), state.size, rewrite(here, to));
  state.ghost = trail.length > 1 ? trail.map((line) => rewrite(line, to)) : null;
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  state.walk.step();
  tour.draw();
  if (state.walk.done) { stop(); tour.draw(); return; }
  const t = state.walk.t;
  timer = setTimeout(tick, reducedMotion() ? 200 : Math.max(16, 240 - 24 * t));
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
  const view = viewOf(), hill = HILLS[view], walk = state.walk, w = walk.at;
  const sh = shape(hill);

  const g = hill.grad(w);
  const next = walk.done ? null : [-state.size * g[0], -state.size * g[1]];
  const face = walk.status === "flew" ? "amazed" : walk.status === "arrived" ? "blep" : walk.status === "tired" ? "puzzled" : "happy";
  map.set({
    surface: hill, fog: false, start: state.start, ghost: state.ghost,
    walkers: [{ path: walk.path, status: walk.status, face: `/art/siggy-face-${face}.webp` }],
    arrows: next ? [{ from: w, vec: next, color: GREEN }] : [],
  });

  // readouts
  const miss = Math.sqrt(walk.loss);
  need("#r-step").textContent = String(walk.t);
  need("#r-miss").textContent = Number.isFinite(miss) && miss < 1e6 ? `${grams(miss)} g` : "huge";
  need("#r-stretch").textContent = `${sh.kappa < 10 ? sh.kappa.toFixed(1) : fmt(sh.kappa)} to 1`;
  // the limit exactly: on the first hill it's 0.01397, so the slider's 0.014 is already over it
  need("#r-limit").textContent = sh.flyOff < 0.1 ? sh.flyOff.toFixed(5) : sh.flyOff.toFixed(3);
  const { x: [x0, x1], y: [y0, y1] } = hill.window;
  const offEdge = !(w[0] >= x0 && w[0] <= x1 && w[1] >= y0 && w[1] <= y1);
  const words = {
    ready: "Ready",
    walking: offEdge ? "Past the edge, coming back\u2026" : "Walking\u2026",
    arrived: state.size >= sh.flyOff ? "Passing over her cushion" : "On her cushion!",
    flew: "Flew off the map!",
    tired: `Still walking at step ${RULES.maxSteps}`,
  };
  // on "Your turn" and in free play, an arrival says its count, and is green only if it meets the challenge
  const scoring = tour.mode === "free" || tour.step.id === "challenge";
  const home = walk.status === "arrived" && state.size < sh.flyOff;
  if (scoring && home) words.arrived = `Home in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}${walk.arrivedAt <= RULES.steps && atPaw() ? "!" : ""}`;
  const st = need("#walk-status");
  st.textContent = words[walk.status];
  st.dataset.state = walk.status;
  st.dataset.verdict = scoring && walk.status === "arrived" && !(home && atPaw() && walk.arrivedAt <= RULES.steps) ? "short" : "";
  if (walk.done && walk.status !== lastStatus) {
    need("#announce").textContent = walk.status === "arrived" ? `Siggy reached her cushion in ${walk.t} steps.` : walk.status === "flew" ? `Siggy flew off the map after ${walk.t} steps.` : `Siggy is still walking after ${walk.t} steps.`;
  }
  lastStatus = walk.status;

  // controls and the ruler's own words
  need("#center").checked = state.center;
  need("#scale").checked = state.scale;
  const slider = need("#size");
  slider.value = String(STEP_SIZES.indexOf(state.size));
  slider.setAttribute("aria-valuetext", String(state.size));
  need("#size-out").textContent = String(state.size);
  need("#ruler-name").textContent = NAMES[view].name;
  const unit = state.scale ? "spread" : "week";
  // typical (root-mean-square) and biggest: the typical move is what shapes the hill, so on the round
  // bowl it's exactly 1, like base's (GPT and Gemini caught the apparent 1.55-vs-1 contradiction)
  const n2 = (v) => (Math.abs(v - Math.round(v)) < 0.005 ? String(Math.round(v)) : v.toFixed(2));
  need("#touchy").innerHTML = `Nudge <b>gain</b> by 1 and the guesses move about <b>${n2(typicalTouch(view))} g</b> typically, up to <b>${n2(touchiness(view))} g</b>. Nudge <b>base</b> by 1 and every guess moves <b>1 g</b>.`;
  need("#gain-unit").textContent = unit;
  const wb = need("#walk-btn");
  wb.textContent = state.playing ? "Pause" : walk.done ? "Walk again" : "Walk";
  wb.setAttribute("aria-pressed", String(state.playing));

  // the growth chart: the same line, whichever hill
  if (show.includes("fit")) {
    const line = unwrite(w, hill.ruler);
    drawFit(fit, { points: WEIGH_INS.map((p) => ({ ...p, weeks: p.age })), line });
    need("#fit-line").textContent = `${fmt(line[0])} g at birth, ${line[1] >= 0 ? "gaining" : "losing"} ${fmt(Math.abs(line[1]))} g a week`;
  }

  // the tracker: fewest steps on each hill, from the paw print (arrivals above the limit are only passing over)
  if (atPaw() && walk.status === "arrived" && state.size < shape(hill).flyOff) {
    const prev = state.best[view];
    if (prev === null || walk.arrivedAt < prev) { state.best[view] = walk.arrivedAt; tour.save({ best: state.best }); }
    if (walk.arrivedAt <= RULES.steps && !state.solved) { state.solved = true; state.fresh = true; tour.save({ solved: true, best: state.best }); }
  }
  for (const v of HILL_ORDER) {
    const b = state.best[v];
    for (const c of $$(`[data-hill-best="${v}"]`)) c.textContent = b === null ? "\u2014" : String(b);
    for (const c of $$(`[data-hill="${v}"]`)) {
      c.dataset.done = b !== null && b <= RULES.steps ? "true" : "";
      c.dataset.here = String(v === view);
      c.setAttribute("aria-label", `${NAMES[v].name}: ${b === null ? "no walk yet" : `fewest ${b} steps`}${v === view ? " (this hill)" : ""}`);
    }
  }
  need("#challenge-status").textContent = verdict(view, sh);
  bench.dataset.solved = String(state.solved);
  need("#found").hidden = !state.solved;
}

// The sentence after every walk (#challenge-status, which the tour mirrors into the pinned stage): did
// it meet the challenge, and if not, what's in the way on this hill. search.js walked every learning
// rate on every hill from its paw print, so "no learning rate does it here" is a fact, not a guess.
const FOUND = search().hills;
const lim = (v) => (v < 0.1 ? v.toFixed(5) : v.toFixed(3));
function verdict(view, sh) {
  const walk = state.walk, t = walk.t, f = FOUND[view];
  if (!atPaw()) return "The tracker counts walks that begin at the paw print. Press Back to the paw print, then Walk.";
  if (!walk.done) return t ? "Walking\u2026" : `Press Walk: paw print to cushion in ${RULES.steps} steps or fewer.`;
  const home = walk.status === "arrived" && state.size < sh.flyOff;
  if (home && walk.arrivedAt <= RULES.steps) {
    return state.fresh ? `Squashed! Paw print to cushion in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}. That's the challenge.` : `Home in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}: squashed again.`;
  }
  const what = home ? `${walk.arrivedAt} steps.`
    : walk.status === "arrived" ? "She passed over her cushion, but at this rate she won't stay."
    : walk.status === "flew" ? `She flew off the map at step ${t}.`
    : `Still walking after ${t} steps.`;
  if (state.solved) return what;
  const way = toward(state.size, f.solves);
  const fix = !f.solves.length ? `On this hill no learning rate can do it in ${RULES.steps} (the fewest is ${f.fewest}): squash the valley more.`
    : walk.status === "flew" || (walk.status === "arrived" && !home) ? `Here she settles only below ${lim(sh.flyOff)}: try a smaller learning rate.`
    : way ? `This hill can do it: try a ${way} learning rate.` : "";
  return say(`Not yet: ${what[0].toLowerCase()}${what.slice(1)}`, home && f.solves.length ? `The challenge is ${RULES.steps} or fewer.` : "", fix);
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const s = state.walk.status;
  const face = s === "flew" ? "amazed" : state.solved ? "blep" : s === "tired" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: state.solved
      ? "Squashed! Now try centering without scaling. How round does it get? (Toy 2.3 walked that hill.)"
      : "Both switches and the learning rate are yours. Tap the map to start me anywhere.",
  };
}

function apply(step) {
  const s = step.set || {};
  Object.assign(state, { center: s.center, scale: s.scale, size: s.size });
  state.start = [...HILLS[viewOf()].first];
  fresh();
}

// ---------- wiring ----------
need("#center").addEventListener("change", (e) => { reruler({ center: e.target.checked }); tour.draw(); });
need("#scale").addEventListener("change", (e) => { reruler({ scale: e.target.checked }); tour.draw(); });
need("#size").addEventListener("input", (e) => { state.size = STEP_SIZES[+e.target.value]; fresh({ keepGhost: true }); tour.draw(); });
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.walk.done) fresh({ keepGhost: true });
  state.walk.step();
  tour.draw();
});
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...HILLS[viewOf()].first]; fresh(); tour.draw(); });

state.walk = walkOn(viewOf(), state.size, state.start);
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.best) Object.assign(state.best, saved.best);
state.solved = Boolean(saved.solved);
tour.start();
