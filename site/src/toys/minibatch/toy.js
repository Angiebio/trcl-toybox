// toy.js · the bench for "A Few at a Time": a batch size, a learning rate and whether it turns down
// in; a wobbly walk, two arrows and a settling (or jittering) miss out.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (a 14-year-old's "I can't tell when I've won"): every walk on "Your turn" and in free play ends
//   with a verdict in #challenge-status, which lib/tour.js shows in the pinned stage: "Not yet: she
//   hopped off her cushion at step 34. 2 of 3 checks. Try turning the rate down, or a new shuffle."
//   A walk that fails no longer ends on a green "Finished"; walks on the tour's settings say they
//   don't count.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): the checklist only shows when it can score (the challenge and free
//   play), so a tour demo never looks like a failed attempt (GPT); "first reached the cushion" is
//   its own readout (Gemini); a decimal near the 60 g line; the reset scroll lives in lib/tour.js.
//
// Practical: one state object, one render(), like Toy 2.3. Each walk is seeded ("shuffle no. N"),
// so the same settings and shuffle always walk the same path; New shuffle deals a new deck. The map
// shows the last stride twice: where this handful sent her (orange) and where all 36 weigh-ins would
// have (dashed purple). The growth chart lights the handful; Fig. 3 traces her typical miss. The
// challenge checklist ticks live, and only for settings the learner chose (no tour preset meets it;
// tests/minibatch.test.js walks every preset).
//
// Philosophical: noise is not a bug here, it's the price of cheap steps. The page lets a learner see
// the price (the jitters) and the fix (turning the learning rate down) in the same picture.

import { HILL, PAW, STEP_SIZES, BATCH_SIZES, RULES, walkFrom, settleCheck, lookedAt } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { andList, say } from "../../widgets/landscape/say.js";
import { CUSHION, CUSHION_MISS, WEIGH_INS } from "../litter.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawFit, drawTrace } from "../../widgets/landscape/charts.js";
import { unwrite } from "../../widgets/landscape/measure.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:minibatch";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`minibatch/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (n < 0 ? "\u2212" : "") + Math.round(Math.abs(n)).toLocaleString("en-US");
const grams = (m) => (m < 100 ? m.toFixed(1) : fmt(m)); // a decimal near the 60 g line
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ORANGE = "#f5841f", PURPLE = "rgba(74, 8, 115, 0.9)";

const state = {
  size: 0.1, batch: 36, decay: false, seed: 1,
  start: [...PAW], walk: null, ghost: null,
  touched: false, // has the learner chosen these settings since the last tour preset?
  solved: false, playing: false,
  fresh: false, // did the walk on screen just solve it? (its verdict is the win line)
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: HILL, ring: CUSHION, gap: CUSHION - HILL.floor, start: state.start,
  onPick: (w) => { state.start = w; fresh(); tour.draw(); },
});
const fit = need("#fit"), trace = need("#trace");
const atPaw = () => Math.hypot(state.start[0] - PAW[0], state.start[1] - PAW[1]) < 1e-9;

// ---------- walks ----------
function fresh({ keepGhost = false } = {}) {
  stop();
  state.fresh = false;
  state.ghost = keepGhost && state.walk && state.walk.path.length > 1 ? state.walk.path : null;
  state.walk = walkFrom({ start: state.start, size: state.size, batch: state.batch, decay: state.decay, seed: state.seed });
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  state.walk.step();
  tour.draw();
  if (state.walk.done) { stop(); tour.draw(); return; }
  const t = state.walk.t;
  timer = setTimeout(tick, reducedMotion() ? 200 : Math.max(45, 240 - 16 * t));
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
  const walk = state.walk, w = walk.at;
  const last = walk.strides[walk.strides.length - 1];
  const from = walk.path[walk.path.length - 2];
  const check = settleCheck(walk, state.batch);
  const settled = check.solved;

  // the map: Siggy, her trail, and the last stride two ways
  const arrows = [];
  if (last && from) {
    if (last.info.whole && state.batch < 36) arrows.push({ from, vec: [-last.size * last.info.whole[0], -last.size * last.info.whole[1]], color: PURPLE, dashed: true });
    arrows.push({ from, vec: last.move, color: ORANGE });
  }
  const face = walk.status === "flew" ? "amazed" : settled ? "blep" : check.stay === false ? "puzzled" : "happy";
  map.set({
    fog: true, start: state.start, ghost: state.ghost,
    walkers: [{ path: walk.path, status: walk.status, face: `/art/siggy-face-${face}.webp` }],
    arrows,
  });

  // readouts
  const miss = Math.sqrt(walk.loss);
  need("#r-step").textContent = `${walk.t} of ${RULES.through}`;
  need("#r-miss").textContent = Number.isFinite(miss) && miss < 1e6 ? `${grams(miss)} g` : "huge";
  need("#r-looked").textContent = fmt(lookedAt(walk));
  need("#r-first").textContent = walk.arrivedAt === null ? "not yet" : `${fmt(lookedAt({ strides: walk.strides.slice(0, walk.arrivedAt) }))} by step ${walk.arrivedAt}`;
  const sizeNow = last ? last.size : state.size;
  need("#r-size").textContent = sizeNow.toFixed(3).replace(/0+$/, "").replace(/\.$/, "");
  const st = need("#walk-status");
  const words = walk.status === "flew" ? "Flew off the map!"
    : settled ? "Settled!"
    : walk.t >= RULES.through ? "Finished"
    : walk.t === 0 ? "Ready"
    : walk.onRing[walk.t - 1] ? "On her cushion" : "Walking\u2026";
  st.textContent = words;
  st.dataset.state = walk.status === "flew" ? "flew" : settled || (walk.t && walk.onRing[walk.t - 1]) ? "arrived" : walk.t ? "walking" : "ready";
  // on "Your turn" and in free play, a finished walk is green only if it meets the challenge and counts
  const scoringNow = tour.mode === "free" || tour.step.id === "challenge";
  st.dataset.verdict = scoringNow && walk.t >= RULES.through && !(settled && state.touched && atPaw()) ? "short" : "";
  if (walk.done && walk.status !== lastStatus) {
    need("#announce").textContent = walk.status === "flew" ? `Siggy flew off the map after ${walk.t} steps.`
      : settled ? `Settled: on her cushion from step ${RULES.by} through step ${RULES.through}.`
      : `Finished ${RULES.through} steps; her typical miss is ${fmt(miss)} grams.`;
  }
  lastStatus = walk.status;

  // controls
  const set = (id, idx, text) => { const s = need(id); s.value = String(idx); s.setAttribute("aria-valuetext", text); };
  set("#batch", BATCH_SIZES.indexOf(state.batch), `${state.batch} weigh-ins`);
  need("#batch-out").textContent = String(state.batch);
  set("#size", STEP_SIZES.indexOf(state.size), String(state.size));
  need("#size-out").textContent = String(state.size);
  need("#decay").checked = state.decay;
  need("#seed-out").textContent = String(state.seed);
  const wb = need("#walk-btn");
  wb.textContent = state.playing ? "Pause" : walk.done ? "Walk again" : "Walk";
  wb.setAttribute("aria-pressed", String(state.playing));

  // the growth chart, with this step's handful lit
  if (show.includes("fit")) {
    drawFit(fit, { points: WEIGH_INS.map((p) => ({ ...p, weeks: p.age })), line: unwrite(w, HILL.ruler), lit: last ? new Set(last.info.hand) : null });
    need("#fit-line").textContent = last ? `${last.info.hand.length} of 36 lit` : "none dealt yet";
  }
  // her typical miss, step by step
  if (show.includes("trace")) {
    drawTrace(trace, { values: walk.losses.map((L) => Math.sqrt(L)), steps: RULES.through, max: 400, line: CUSHION_MISS, band: [RULES.by, RULES.through] });
  }

  // the challenge checklist: shown only where it can score, so a tour demo never looks like a failure
  const scoring = tour.mode === "free" || tour.step.id === "challenge";
  need(".ls-foot .notes").hidden = !scoring;
  need("#practice").hidden = scoring;
  // (only for settings the learner chose, from the paw print)
  const counts = state.touched && atPaw();
  const chip = (key, value) => {
    for (const c of $$(`[data-check-item="${key}"]`)) {
      c.dataset.done = value === null ? "" : String(value);
      c.setAttribute("aria-label", `${c.dataset.name}: ${value === null ? "not yet" : value ? "yes" : "no"}`);
    }
    // the Try this rows: a plain mark, not a switch-shaped pill (Gemini's review)
    const row = $(`[data-check-row="${key}"]`);
    if (row) {
      row.dataset.right = value === null ? "" : String(value);
      const g = $("[data-check]", row);
      g.textContent = value === null ? "\u00b7" : value ? "\u2713" : "\u2717";
      g.setAttribute("aria-label", value === null ? "not yet" : value ? "yes" : "no");
    }
  };
  chip("small", check.small);
  chip("reached", check.reached);
  chip("stay", check.stay === false ? false : check.finished && check.stay ? true : null);
  const n = [check.small, check.reached === true, check.finished && check.stay === true].filter(Boolean).length;
  need("#check-count").textContent = `${n} of 3`;
  if (settled && counts && !state.solved) { state.solved = true; state.fresh = true; tour.save({ solved: true }); }
  need("#challenge-status").textContent = verdict(check, n);
  bench.dataset.solved = String(state.solved);
  need("#found").hidden = !state.solved;
}

// The sentence after every walk (#challenge-status, which the tour mirrors into the pinned stage): did
// it count, which checks it missed, by name, and what to try. Only what settleCheck() computed.
function verdict(check, n) {
  const walk = state.walk, t = walk.t, done = walk.status === "flew" || t >= RULES.through;
  // the first step from 20 on where she was off her cushion
  const offAt = check.stay === false ? walk.onRing.findIndex((on, k) => k >= RULES.by - 1 && !on) + 1 : null;
  if (state.solved && state.fresh) return "Settled! On her cushion at every step from 20 through 80, a few weigh-ins at a time.";
  if (!atPaw()) return "The checklist counts walks from the paw print. Press Back to the paw print.";
  if (!state.touched) {
    if (!t) return "Choose the settings yourself (the tour's don't count), then press Walk.";
    return check.solved ? "That one used the tour's settings, so it doesn't count: choose them yourself." : "That walk used the tour's settings, so it doesn't count: move a slider to make it yours.";
  }
  if (!done) {
    if (offAt) return say(`${state.solved ? "Not settled this time" : "Not yet"}: she hopped off her cushion at step ${offAt}.`, `From step ${RULES.by} on, one hop and it doesn't count.`);
    return t ? "Walking\u2026" : `Press Walk: ${RULES.maxBatch} or fewer weigh-ins a step, and on her cushion from step ${RULES.by} through ${RULES.through}.`;
  }
  if (check.solved) return "Settled again: on her cushion from step 20 through 80.";
  const why = [];
  if (walk.status === "flew") why.push(`she flew off the map at step ${t}`);
  if (!check.small) why.push(`${state.batch} weigh-ins a step is more than ${RULES.maxBatch}`);
  if (walk.status !== "flew" && check.reached === false) why.push(`she wasn't on her cushion at step ${RULES.by}`);
  else if (offAt) why.push(`she hopped off her cushion at step ${offAt}`);
  const tryIt = walk.status === "flew" ? "Try a smaller learning rate, or turn it down."
    : !check.small ? `Slide the batch size to ${RULES.maxBatch} or fewer.`
    : offAt ? "Try turning the rate down, or a new shuffle." : "";
  const said = andList(why.slice(0, 2));
  return say(`${state.solved ? "Not settled this time" : "Not yet"}: ${said}.`, state.solved ? "" : `${n} of 3 checks.`, tryIt);
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const check = settleCheck(state.walk, state.batch);
  const face = state.walk.status === "flew" ? "amazed" : check.solved || state.solved ? "blep" : check.stay === false ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: state.solved
      ? "Settled, a few at a time! Try a batch of 1 with the rate turning down. Can you still keep me on my cushion?"
      : "All the knobs are yours: batch size, learning rate, turning it down, and the shuffle.",
  };
}

function apply(step) {
  const s = step.set || {};
  Object.assign(state, { size: s.size, batch: s.batch, decay: s.decay, seed: s.seed, start: [...PAW], touched: false });
  fresh();
}

// ---------- wiring ----------
const touch = () => { state.touched = true; fresh({ keepGhost: true }); tour.draw(); };
need("#batch").addEventListener("input", (e) => { state.batch = BATCH_SIZES[+e.target.value]; touch(); });
need("#size").addEventListener("input", (e) => { state.size = STEP_SIZES[+e.target.value]; touch(); });
need("#decay").addEventListener("change", (e) => { state.decay = e.target.checked; touch(); });
need("#shuffle-btn").addEventListener("click", () => { state.seed += 1; fresh({ keepGhost: true }); tour.draw(); });
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.walk.done) fresh({ keepGhost: true });
  state.walk.step();
  tour.draw();
});
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...PAW]; fresh(); tour.draw(); });

state.walk = walkFrom({ start: state.start, size: state.size, batch: state.batch, decay: state.decay, seed: state.seed });
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
state.solved = Boolean(tour.load().solved);
tour.start();
