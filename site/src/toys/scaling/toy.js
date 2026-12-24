// toy.js · the bench for "Squash the Valley": two switches change how age is measured, and the hill
// changes shape under Siggy's paws.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: one state object, one render(), like Toys 2.3 and 2.4. The switches pick one of four
// hills (world.js); the map swaps surfaces and redraws. A start the learner tapped is a line, so it
// is carried across rulers (measure.js unwrite, then rewrite): the same guess, on a new hill. The
// tracker keeps the fewest steps the learner has managed on each hill, from the paw print, with
// step sizes she picked; the challenge is solved at 3 or fewer (only the round bowl allows it).
//
// Philosophical: the growth chart never changes when the ruler does. Same kittens, same line, a
// different hill. That one fixed picture is the whole argument for preprocessing.

import { HILLS, HILL_ORDER, NAMES, STEP_SIZES, RULES, hillFor, walkOn, touchiness } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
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
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const GREEN = "#47993a";
const viewOf = () => hillFor(state).view;

const state = {
  center: false, scale: false, size: 0.01,
  start: [...HILLS.birth.first], walk: null, ghost: null,
  touched: false,
  best: { birth: null, scaled: null, centered: null, both: null }, // fewest steps the learner managed
  solved: false, playing: false,
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: HILLS.birth, ring: CUSHION, gap: CUSHION - HILLS.birth.floor, start: state.start,
  onPick: (w) => { state.start = w; fresh(); tour.draw(); },
});
const fit = need("#fit");
const atPaw = () => { const p = HILLS[viewOf()].first; return Math.hypot(state.start[0] - p[0], state.start[1] - p[1]) < 1e-9; };

// ---------- walks ----------
function fresh({ keepGhost = false } = {}) {
  stop();
  state.ghost = keepGhost && state.walk && state.walk.path.length > 1 ? state.walk.path : null;
  state.walk = walkOn(viewOf(), state.size, state.start);
}
/** Switch rulers, carrying the current start across as the same line. */
function reruler(next) {
  const from = HILLS[viewOf()];
  const line = unwrite(state.start, from.ruler);
  Object.assign(state, next);
  state.start = rewrite(line, HILLS[viewOf()].ruler);
  fresh(); // a ghost from another hill would sit in the wrong coordinates, so it goes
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
  need("#r-miss").textContent = Number.isFinite(miss) && miss < 1e6 ? `${fmt(miss)} g` : "huge";
  need("#r-stretch").textContent = `${sh.kappa < 10 ? sh.kappa.toFixed(1) : fmt(sh.kappa)} to 1`;
  need("#r-limit").textContent = sh.flyOff.toFixed(3);
  const words = { ready: "Ready", walking: "Walking\u2026", arrived: "On her cushion!", flew: "Flew off the map!", tired: `Still walking at step ${RULES.maxSteps}` };
  const st = need("#walk-status");
  st.textContent = words[walk.status];
  st.dataset.state = walk.status;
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
  need("#touchy").innerHTML = `Nudge <b>gain</b> by 1 and a guess moves up to <b>${touchiness(view).toFixed(touchiness(view) % 1 ? 2 : 0)} g</b>. Nudge <b>base</b> by 1 and every guess moves <b>1 g</b>.`;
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

  // the tracker: fewest steps on each hill, from the paw print, with a step size she picked
  if (state.touched && atPaw() && walk.status === "arrived") {
    const prev = state.best[view];
    if (prev === null || walk.arrivedAt < prev) { state.best[view] = walk.arrivedAt; tour.save({ best: state.best }); }
    if (walk.arrivedAt <= RULES.steps && !state.solved) { state.solved = true; tour.save({ solved: true, best: state.best }); }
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
  need("#challenge-status").textContent = state.solved
    ? `Squashed! Paw print to cushion in ${RULES.steps} steps or fewer.`
    : !atPaw() ? "The tracker counts walks from the paw print."
    : "Fewest steps so far on each hill, from the paw print.";
  bench.dataset.solved = String(state.solved);
  need("#found").hidden = !state.solved;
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
      : "Both switches and the step size are yours. Tap the map to start me anywhere.",
  };
}

function apply(step) {
  const s = step.set || {};
  Object.assign(state, { center: s.center, scale: s.scale, size: s.size, touched: false });
  state.start = [...HILLS[viewOf()].first];
  fresh();
}

// ---------- wiring ----------
need("#center").addEventListener("change", (e) => { reruler({ center: e.target.checked }); tour.draw(); });
need("#scale").addEventListener("change", (e) => { reruler({ scale: e.target.checked }); tour.draw(); });
need("#size").addEventListener("input", (e) => { state.size = STEP_SIZES[+e.target.value]; state.touched = true; fresh({ keepGhost: true }); tour.draw(); });
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.walk.done) fresh({ keepGhost: true });
  state.walk.step();
  tour.draw();
});
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...HILLS[viewOf()].first]; fresh(); tour.draw(); });
need("#reset").addEventListener("click", () => {
  if (matchMedia("(max-width: 960px)").matches || bench.getBoundingClientRect().top >= 0) return;
  bench.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
});

state.walk = walkOn(viewOf(), state.size, state.start);
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.best) Object.assign(state.best, saved.best);
state.solved = Boolean(saved.solved);
tour.start();
