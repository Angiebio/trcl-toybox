// toy.js · the bench for "Know When to Stop": train a small network step by step, watch practice
// and quiz part ways, stop by hand or by patience, keep the best curve, keep training to see what
// came after, and open the sealed envelope once.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (verdict fixer vC): every move gets an answer in words: the note just earned and what's
//   next, what a run under way is doing, why the tour's runs don't count, or what's wrong (paused
//   short of 20,000 steps, a patience in between, a stop not yet tested by Keep training). A stop by
//   hand now counts for the honest score (world.js v0.2), as the note's words always said.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2 (GPT's and Gemini's reviews): fixed styles on the paper (orange: the network now; green
//   dashes: the curve a stop kept), so nothing swaps color after Keep training; the readouts always
//   show the network now, with the kept curve's numbers beside them; Fig. 2's lines name themselves.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: one state object, one render(). Play trains in growing bursts (each frame trains a
// share of the steps so far, so the first steps come one at a time and 50,000 arrive in seconds),
// checking the quiz every EVERY steps exactly as world.js run() does. With "stop by patience" on, a
// watcher (net.js) stops training after `patience` checks with no new best and keeps the best
// network; "Stop here" does the same by hand. After a stop the paper shows the kept curve as green
// dashes beside the network now (orange); Keep training carries on, and the kept curve stays put. Field notes count only for the learner's own moves since the last tour preset.
//
// Philosophical: the toy lets learners do the one thing nobody can in real life: keep training
// after the stop, just to see. Hindsight is the only way to learn what foresight should look like.

import { worldOf, startNet, realMiss, EVERY, MAX_STEPS, PATIENCES, PAGE_WORLD, RATE, NOTES, RULES, notesFor, DAY, WINDOW, HOUR_TICKS } from "./world.js";
import { step, miss, guess, watcher, look } from "./net.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createFitPlot } from "../../widgets/fit/plot.js";
import { drawTraining } from "../../widgets/fit/charts.js";
import { createNews, noteNews } from "../../widgets/fit/news.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:early-stop";
const SPEEDS = { slow: 0.012, medium: 0.03, fast: 0.08 };   // each frame trains this share of the steps so far
const MAX_PER_FRAME = 800;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`early-stop/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (!Number.isFinite(n) ? "–" : n.toFixed(2));
const n0 = (n) => n.toLocaleString("en-US");
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  world: PAGE_WORLD, w: null, net: null, history: [], overall: null,
  auto: false, pi: 2, watch: null,
  stop: null,         // this run's stop: { patience (null: by hand), stop, at, best, kept, beatenAfter, beatenAt }
  stops: [],          // every stop this run (the notes read them)
  continuing: false,  // Keep training was pressed after the stop
  opened: false, playing: false, raf: 0, speed: reducedMotion() ? "fast" : "medium",
  touched: false,
  notes: { over: false, impatient: false, patient: false, honest: false },
  moves: 0,           // every learner action counts one: the "just earned" words last until the next
};
const news = createNews();

const plot = createFitPlot(need("#plot"), { x: DAY, y: WINDOW, xTicks: HOUR_TICKS, yTicks: [0, 5, 10], editable: false });

// ---------- training ----------
function fresh() {
  pause();
  state.w = worldOf(state.world);
  state.net = startNet(state.w);
  state.history = [{ t: 0, practice: miss(state.net, state.w.practice), quiz: miss(state.net, state.w.quiz) }];
  state.overall = watcher(Infinity);
  state.watch = state.auto ? watcher(PATIENCES[state.pi]) : null;
  state.stop = null; state.stops = []; state.continuing = false; state.opened = false;
}
/** Start watching mid-run: a watcher that already knows the best so far. */
function watchFromHere() {
  const w = watcher(PATIENCES[state.pi]);
  const o = state.overall;
  if (o.kept) {
    w.best = o.best; w.at = o.at; w.kept = o.kept;
    w.since = state.history.filter((h) => h.t > o.at).length;
  }
  return w;
}
/** Train up to n steps. Returns "stopped", "end" or "". */
function advance(n) {
  const { net, w } = state;
  for (let i = 0; i < n; i++) {
    if (net.steps >= MAX_STEPS) return "end";
    step(net, w.practice, RATE);
    if (net.steps % EVERY) continue;
    const q = miss(net, w.quiz);
    state.history.push({ t: net.steps, practice: miss(net, w.practice), quiz: q });
    look(state.overall, net, q);
    for (const s of state.stops) if (!s.beatenAfter && q < s.best) { s.beatenAfter = true; s.beatenAt = net.steps; }
    if (state.watch && !state.stop && look(state.watch, net, q)) {
      const wt = state.watch;
      state.stop = { patience: wt.patience, stop: net.steps, at: wt.at, best: wt.best, kept: wt.kept, beatenAfter: false, beatenAt: null };
      state.stops.push(state.stop);
      return "stopped";
    }
  }
  return net.steps >= MAX_STEPS ? "end" : "";
}
function frame() {
  if (!state.playing) return;
  const n = Math.min(MAX_PER_FRAME, Math.max(1, Math.floor(state.net.steps * SPEEDS[state.speed])));
  const why = advance(n);
  if (why) { pause(); announce(why); }
  tour.draw();
  if (state.playing) state.raf = requestAnimationFrame(frame);
}
function play() {
  if (state.playing || state.net.steps >= MAX_STEPS) return;
  if (state.stop && !state.continuing) state.continuing = true; // Play after a stop is Keep training
  state.playing = true;
  state.raf = requestAnimationFrame(frame);
}
function pause() {
  state.playing = false;
  cancelAnimationFrame(state.raf);
}
function announce(why) {
  const s = state.stop;
  need("#announce").textContent = why === "stopped" && s
    ? `Stopped at step ${n0(s.stop)}: ${s.patience} checks with no new best. Kept the curve from step ${n0(s.at)}, quiz miss ${fmt(s.best)}.`
    : why === "end" ? `Training finished at ${n0(MAX_STEPS)} steps. Practice miss ${fmt(last().practice)}, quiz miss ${fmt(last().quiz)}.` : "";
}
const last = () => state.history[state.history.length - 1];

// ---------- render ----------
function thin(h) {
  // every check early on, then fewer, so the line stays light on a phone
  return h.filter((_, i) => i < 200 || i % Math.ceil(i / 200) === 0 || i === h.length - 1);
}

function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const { w, net } = state;
  const s = state.stop;
  const keptShown = s && !state.continuing;

  // the paper
  const dots = [...w.practice.map((d) => ({ ...d, role: "practice" })), ...w.quiz.map((d) => ({ ...d, role: "hidden" }))];
  if (state.opened) dots.push(...w.envelope.map((d) => ({ ...d, role: "test" })));
  const curves = [];
  if (s) curves.push({ f: (x) => guess(s.kept, x), kind: "kept" });
  curves.push({ f: (x) => guess(net, x), kind: "main" });
  plot.set({ dots, curves, misses: null });

  // readouts
  const now = last();
  need("#r-step").textContent = n0(net.steps);
  need("#r-prac").textContent = fmt(now.practice);
  need("#r-quiz").textContent = fmt(now.quiz);
  const word = need("#fit-word");
  const over = net.steps >= state.overall.at * 3 && now.quiz - state.overall.best >= RULES.overBy;
  word.textContent = keptShown ? "Kept the best" : net.steps === 0 ? "" : net.steps >= MAX_STEPS ? "Finished" : over ? "Overtraining" : "Learning";
  word.dataset.tone = keptShown ? "good" : over ? "bad" : "";
  need("#r-which").textContent = s
    ? `Kept (green dashes): step ${n0(s.at)}, quiz miss ${fmt(s.best)}.${state.continuing ? " Training on (orange)." : ""}`
    : "";

  // Fig. 2
  const h = thin(state.history);
  drawTraining(need("#chart"), {
    series: [{ t: h.map((x) => x.t), v: h.map((x) => x.practice), cls: "prac", label: "practice", labelDy: 12 }, { t: h.map((x) => x.t), v: h.map((x) => x.quiz), cls: "hid", label: "quiz" }],
    tMax: MAX_STEPS, yMax: 3.5, yStep: 0.5, at: net.steps,
    best: state.overall.kept ? { t: state.overall.at, v: state.overall.best } : null,
    stop: s ? s.stop : null,
  });
  need("#chart-read").textContent = state.overall.kept
    ? `step ${n0(net.steps)}. The quiz's best so far: ${fmt(state.overall.best)} at step ${n0(state.overall.at)}.`
    : "no checks yet.";

  // controls
  const pb = need("#train-play");
  pb.textContent = state.playing ? "Pause" : net.steps >= MAX_STEPS ? "Finished" : s && !state.continuing ? "Keep training" : net.steps ? "Play on" : "Play";
  pb.disabled = net.steps >= MAX_STEPS;
  pb.setAttribute("aria-pressed", String(state.playing));
  need("#speed").value = state.speed;
  need("#auto").checked = state.auto;
  const ps = need("#patience");
  ps.value = String(state.pi);
  const p = PATIENCES[state.pi];
  need("#patience-out").textContent = `${p} ${p === 1 ? "check" : "checks"}`;
  ps.setAttribute("aria-valuetext", `${p} ${p === 1 ? "check" : "checks"}, ${p * EVERY} steps`);
  ps.disabled = !state.auto;
  need("#patience-hint").textContent = `I check the quiz every ${EVERY} steps, so patience ${p} means ${n0(p * EVERY)} steps without a new best (a new lowest quiz miss). If the quiz goes 1.0, 1.2, 1.1, that's two checks without a new best, even though the last one improved.`;
  need("#keep-best").disabled = Boolean(s) || !state.overall.kept;
  need("#stop-read").textContent = !s
    ? (state.auto ? "Stopping by patience is on: I'll stop myself and keep the best curve." : "No auto-stop: I'll train until you stop me, or to the end.")
    : `${s.patience ? `Stopped at step ${n0(s.stop)}: ${s.patience} ${s.patience === 1 ? "check" : "checks"} in a row with no new best.` : `You stopped me at step ${n0(s.stop)}.`} I kept the curve from step ${n0(s.at)} (quiz miss ${fmt(s.best)}), the green dashes.${s.beatenAfter ? ` Training on, the quiz beat that at step ${n0(s.beatenAt)}.` : state.continuing ? " Training on: watch whether the quiz ever beats it." : " Press Keep training to see what came after."}`;
  need("#open-env").disabled = !s || state.opened;
  need("#env-read").textContent = !s
    ? "Sealed. It opens once you've stopped, to score the curve you kept."
    : !state.opened ? `Envelope: ${w.envelope.length} checks that played no part in training or choosing.`
    : `The curve kept at step ${n0(s.at)}: the quiz said ${fmt(s.best)}; the envelope says ${fmt(miss(s.kept, w.envelope))}. Its real miss on brand-new checks, which only the toy knows: ${fmt(realMiss(s.kept))}.`;
  need("#world-out").textContent = `world no. ${state.world}`;

  // field notes (every stop goes in: a stop by hand counts for the honest score, not for patience)
  const fresh = [];
  if (state.touched) {
    const earned = notesFor({ touched: true, steps: net.steps, quizNow: now.quiz, quizBest: state.overall.best, stops: state.stops, opened: state.opened });
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; fresh.push(n.key); }
    if (fresh.length) tour.save({ notes: state.notes, ...(NOTES.every((n) => state.notes[n.key]) ? { solved: true } : {}) });
  }
  news.earned(fresh, state.moves);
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
  // the answer to this move, in words (tour.js shows it in the pinned stage too). While a run is
  // under way the words stay put (no step counts in them), so a screen reader isn't flooded.
  need("#challenge-status").textContent = noteNews({
    NOTES, notes: state.notes, fresh: news.fresh(state.moves), counts: state.touched,
    why: "Your run starts when you press Play: the tour's runs don't count.",
    ...advice(),
    win: "All four field notes! Watch the quiz, keep the best, be patient, and judge on fresh checks.",
  });
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
}

// What to say when a move earns nothing new, and what to look for next: the note nearest the run on
// the bench, from the same numbers the readouts show. The conditions are notesFor()'s.
function advice() {
  const n = state.notes, s = state.stop, steps = state.net.steps, p = PATIENCES[state.pi];
  const how = {
    over: `stopping off, train past ${n0(RULES.overSteps)} steps`,
    impatient: `stop by patience at ${RULES.impatient} or fewer, then Keep training`,
    patient: `stop by patience at ${RULES.patient} or more`,
    honest: "after a stop, open the envelope",
  };
  const first = ["over", "impatient", "patient", "honest"].find((k) => !n[k]);
  const next = first ? how[first] : "";
  const by = s && s.patience != null ? s.patience : null; // null: stopped by hand
  let miss = "", now = "";
  if (state.playing) now = s ? "Training on after the stop\u2026" : state.auto ? `Training, stopping by patience at ${p}\u2026` : "Training, with no auto-stop\u2026";
  else if (s && by !== null && by <= RULES.impatient && !n.impatient) {
    if (!state.continuing) now = `Stopped at step ${n0(s.stop)}. Press Keep training: will the quiz beat it?`;
    else miss = "the quiz hasn't beaten the kept curve yet: keep training";
  } else if (s && by !== null && by > RULES.impatient && by < RULES.patient && !(n.impatient && n.patient)) {
    miss = `patience ${by} is neither ${RULES.impatient} or less nor ${RULES.patient} or more`;
  } else if (s && !state.opened && !n.honest) now = "Stopped. Now open the envelope to score the curve you kept.";
  else if (!s && steps > 0 && steps < RULES.overSteps && !n.over) miss = `paused at step ${n0(steps)}; Overtrained needs ${n0(RULES.overSteps)}+. Press Play on`;
  else if (!s && steps >= RULES.overSteps && !n.over) miss = `the quiz is ${fmt(last().quiz - state.overall.best)} above its best; Overtrained needs ${RULES.overBy.toFixed(2)}`;
  else miss = `nothing new yet. Next: ${next}`;
  return { miss, now, next };
}

function card({ mode, step }) {
  const solved = NOTES.every((n) => state.notes[n.key]);
  const s = state.stop, now = last(), o = state.overall;
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All four! Watch the quiz, keep the best, give it some patience, and judge the kept curve on checks that played no part."
        : "Everything's on the bench: Play, stopping by patience, Stop here, Keep training, the envelope, and new worlds. Try to fill in all four field notes.",
    };
  }
  if (step.id === "turn" && state.net.steps >= MAX_STEPS) {
    return { face: "amazed", say: `${n0(MAX_STEPS)} steps. Practice miss ${fmt(now.practice)}, the best it's been. Quiz miss ${fmt(now.quiz)}, when its best was ${fmt(o.best)} back at step ${n0(o.at)}. All that extra practice made me worse at the quiz.` };
  }
  if (step.id === "rule" && s && s.patience && s.patience <= RULES.impatient) {
    if (s.beatenAfter) return { face: "puzzled", say: `There it is: at step ${n0(s.beatenAt)} the quiz beat the curve I kept, and it kept getting better after that. My first little rise wasn't the bottom at all. That's what patience is for.` };
    return { face: "puzzled", say: `I stopped at step ${n0(s.stop)}! The quiz didn't beat its best for ${s.patience} ${s.patience === 1 ? "check" : "checks"}, so I gave up and kept the curve from step ${n0(s.at)}${s.at <= 50 ? ", still almost a flat line" : ""}. Press Keep training: does the quiz ever beat it?` };
  }
  if (step.id === "patience" && s && s.patience >= RULES.patient) {
    return { face: "blep", say: `Stopped at step ${n0(s.stop)}: ${s.patience} checks in a row with no new best. I kept the curve from step ${n0(s.at)}, my lowest quiz miss (${fmt(s.best)}), and threw away the ${n0(s.stop - s.at)} steps after it.` };
  }
  if (step.id === "honest" && state.opened && s) {
    const env = miss(s.kept, state.w.envelope), real = realMiss(s.kept);
    return { face: "amazed", say: `The quiz said ${fmt(s.best)}, the envelope says ${fmt(env)}, and the real miss is ${fmt(real)}. ${s.best < real ? "My quiz miss flattered me: it was the best of many looks." : "Here my quiz miss didn't flatter me, though on average over many worlds it does."} The envelope is a fairer judge because it played no part in choosing, though it has some luck of its own.` };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set;
  if (!set) return; // keep going from where the last step left off
  if (set.fresh || set.train !== undefined) state.world = PAGE_WORLD;
  if (set.auto !== undefined) state.auto = set.auto;
  if (set.pi !== undefined) state.pi = set.pi;
  if (set.train !== undefined) { state.auto = true; state.pi = set.train; }
  fresh();
  if (set.train !== undefined) { while (!advance(EVERY * 50)); } // the tour trains silently to that patience's stop
  state.touched = false;
  state.moves += 1; // a preset is a fresh start: no "just earned" carried over
}

// ---------- wiring ----------
const touch = () => { state.touched = true; state.moves += 1; };
need("#train-play").addEventListener("click", () => { touch(); if (state.playing) pause(); else play(); tour.draw(); });
need("#restart").addEventListener("click", () => { touch(); fresh(); tour.draw(); });
need("#speed").addEventListener("change", (e) => { state.speed = e.target.value; });
need("#auto").addEventListener("change", (e) => {
  touch();
  state.auto = e.target.checked;
  state.watch = state.auto && !state.stop ? watchFromHere() : null;
  tour.draw();
});
need("#patience").addEventListener("input", (e) => {
  touch();
  state.pi = +e.target.value;
  if (state.watch) state.watch.patience = PATIENCES[state.pi];
  tour.draw();
});
need("#keep-best").addEventListener("click", () => {
  const o = state.overall;
  if (state.stop || !o.kept) return;
  touch(); pause();
  state.stop = { patience: null, stop: state.net.steps, at: o.at, best: o.best, kept: o.kept, beatenAfter: false, beatenAt: null };
  state.stops.push(state.stop);
  tour.draw();
});
need("#open-env").addEventListener("click", () => { if (!state.stop) return; touch(); state.opened = true; tour.draw(); });
need("#new-world").addEventListener("click", () => { touch(); state.world += 1; fresh(); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
state.w = worldOf(state.world);
fresh();
tour.start();
