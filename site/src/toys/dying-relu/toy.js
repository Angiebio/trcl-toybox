// toy.js · the bench for Toy 4.4, "Dying ReLUs": train a helper, knock it out, wake it up.
// v0.4 · 24DEC2026 · Flame Johnson
//   v0.4 (a 14-year-old's "I can't tell when I've won", and an audit): the challenge tracker shows (its
//   data-group "shape newlap" never matched one word, so it was hidden on every step); "in one step" is
//   enforced: only a press of One step knocks it out (Train at a giant rate used to count: its third
//   step took all five laps off), and not a press that finishes what an earlier giant press started;
//   the page says why when either happens; every step, Train, lap and shape change on "Your turn" and in free
//   play gets a verdict in #challenge-status, which lib/tour.js shows in the pinned stage ("Not yet: 1
//   of 5 practice laps is still on the ramp. Every one has to go in one step: Start over and try a
//   bigger rate.").
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/dying-relu-gemini/): the purr graph reaches down to −1.8, so a knocked-out guess
//   (her mood alone, as low as −1.78 from the challenge's biggest step) stays on the graph; the
//   knock-out line warns at once when that step flipped Siggy's pull or emptied the orange band;
//   tiny blames read "just under 0" / "just over 0", beside "0 exactly".
//   v0.2 (reviews/dying-relu-v1/, GPT): after a single step above 2 the rate goes back to 0.5 (a rescue
//   at a giant rate runs away to infinity); runaway numbers stop training with a message; the bench
//   counts the steps from dead to a practice lap back on the ramp; a leak's dots get their own words.
//
// Practical: one state object, one render(). Two curves widgets: the ramp (the helper's shape,
// with every lap riding it at its total: filled on the ramp, hollow on the flat side) and the purr
// graph (Siggy's guess against warmth, the laps as dots, the wake zone as an orange band, and a
// marker you drag to try a new lap). Steps and training run purr.js, the code the page shows.
// The challenge counts only the learner's own moves, in the challenge step or free play:
//   knock  one press of One step that takes a plain-ReLU helper from some laps on the ramp to none,
//          unless an earlier giant press pushed some off and the helper hasn't recovered since (two steps)
//   lap    while it's dead, a new lap added on the ramp, then training brings a practice lap back
//   leak   while it's dead, a leak switched on, then training brings a practice lap back
//
// Philosophical: the blame readout prints "0 exactly" when it is exactly zero and "just over 0" or
// "just under 0" when it's only small, because the difference between those two is the difference between a
// helper that's dead and one that's merely slow.

import { shape } from "./purr.js";
import { LAPS, SHAPES, RATE, TRAIN, WARMTH, TOTAL, MAX_NEW, PURR_FLOOR, leakOf, lap, run, blame, step, onRamp, wakeZone } from "./world.js";
import { STEPS, SHOW_ALL, PRESETS } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { createCurves } from "../../widgets/curves/plot.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`dying-relu/toy.js: the page is missing ${sel}`);
  return el;
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (v, d = 2) => (v < 0 && Math.abs(v) >= 0.5 * 10 ** -d ? "\u2212" : "") + Math.abs(v).toFixed(d);
const fmtBlame = (g) => (g === 0 ? "0 exactly" : Math.abs(g) < 0.00005 ? (g < 0 ? "just under 0" : "just over 0") : (g > 0 ? "+" : "\u2212") + Math.abs(g).toFixed(4));
const fmtOuch = (v) => (v !== 0 && v < 0.00005 ? "under 0.0001" : v.toFixed(4));

const state = {
  p: { ...PRESETS.start }, origin: { ...PRESETS.start }, shape: "relu", rate: RATE.start,
  laps: [...LAPS], steps: 0, probe: 0.6, running: false,
  done: new Set(), event: null, deadLap: false, deadLeak: false, wasDead: false,
  deadAt: null, backAfter: null, runaway: false, rateNote: "", sinceAdd: 0,
  cut: false,   // did a giant press push some practice laps off, but not all, with no recovery since?
  last: null,   // the last One step press: { before, after } practice laps on the ramp, for its verdict
};
const GIANT = 2; // above this, one step is a "giant" one: the rate goes back to 0.5 afterwards
const finite = (p) => [p.w, p.b, p.v, p.c].every((v) => Number.isFinite(v) && Math.abs(v) < 1e6);
const leak = () => leakOf(state.shape);
const added = () => state.laps.slice(LAPS.length);
const practiceOnRamp = () => onRamp(state.p, LAPS);
const crediting = () => tour.mode === "free" || tour.step.id === "challenge";
const showNow = () => (tour.mode === "free" ? SHOW_ALL : tour.step.show);

// ---------- the two plots ----------
const rampCurve = () => {
  const L = leak();
  return { key: "shape", label: SHAPES.find((s) => s.key === state.shape).name, f: shape(L), slope: (z) => (z === 0 ? null : z > 0 ? 1 : L), tone: "purple" };
};
const ramp = createCurves(need("#ramp"), {
  x: { min: TOTAL.min, max: TOTAL.max, step: 0.01, ticks: [-1, 0, 1, 2], label: "the helper's total →" },
  y: { min: -0.3, max: 2.1, ticks: [0, 1, 2], label: "its answer" },
  fns: [rampCurve()], active: "shape", show: ["shape"], draggable: false, riders: "none", tangent: false,
  height: 220, pad: { l: 34, r: 12, t: 18, b: 36 },
  name: "The helper's ramp, with each lap's total marked on it",
});
const guessCurve = () => ({ key: "guess", label: "her guess", f: (x) => run(state.p, [{ warmth: x }], leak())[0].purr, slope: () => null, tone: "orange", labelAt: 1.5, labelDy: -10 });
const purr = createCurves(need("#purr"), {
  x: { ...WARMTH, ticks: [0, 0.4, 0.8, 1.2, 1.6], label: "warmth of the lap →" },
  // down to −1.8: after a giant step her guess is her mood alone, as low as −1.78 (rate 10 on the
  // challenge's helper); a graph that stopped at −0.3 hid the flat line the tour talks about
  y: { min: PURR_FLOOR, max: 2.6, ticks: [-1, 0, 1, 2], label: "purr" },
  fns: [guessCurve()], active: "guess", show: ["guess"], value: state.probe, tangent: false,
  height: 260,
  name: "A new lap's warmth: drag along the purr graph",
  valueText: (x) => probeWords(x),
  onInput: (x) => { state.probe = x; tour.draw(); },
});
function probeWords(x) {
  const t = state.p.w * x + state.p.b;
  return `a new lap at warmth ${x.toFixed(2)}: the helper's total would be ${fmt(t)}, ${t > 0 ? "on the ramp" : "on the flat side"}`;
}

// ---------- learning ----------
function oneStep(press = false) {
  const before = practiceOnRamp();
  const next = step(state.p, state.laps, leak(), state.rate);
  // runaway guard: a step that size overshoots further every time; stop before the numbers blow up
  if (!finite(next)) { state.runaway = true; return false; }
  state.p = next;
  state.steps++;
  state.sinceAdd++;
  const after = practiceOnRamp();
  if (after === 0 && before > 0) { state.deadAt = state.steps; state.backAfter = null; }
  if (after > 0 && before === 0 && state.deadAt !== null) { state.backAfter = state.steps - state.deadAt; state.deadAt = null; }
  // "every practice lap off the ramp in one step": a press of One step, the way the challenge says. Train
  // is a hundred steps (at a giant rate its third step can sweep all five off; that isn't one step), and a
  // press that pushes off what an earlier giant press left is the second of two. A recovery (more laps
  // back on the ramp) starts the count again.
  const twoSteps = state.cut;
  if (after > before) state.cut = false;
  if (press && state.rate > GIANT && after < before && after > 0) state.cut = true;
  if (!crediting()) return true;
  if (state.shape === "relu" && before > 0 && after === 0 && !state.done.has("knock")) {
    if (!press) state.event = "trained";
    else if (twoSteps) state.event = "twostep";
    else { state.done.add("knock"); state.event = "knock"; }
  }
  if (after === 0) { state.wasDead = true; if (state.shape !== "relu") state.deadLeak = true; }
  if (after > 0 && state.wasDead) {
    if (state.deadLap && state.shape === "relu" && !state.done.has("lap")) { state.done.add("lap"); state.event = "lap"; }
    if (state.deadLeak && state.shape !== "relu" && !added().some((l) => state.p.w * l.warmth + state.p.b > 0) && !state.done.has("leak")) { state.done.add("leak"); state.event = "leak"; }
    if (state.event === "lap" || state.event === "leak") { state.wasDead = false; state.deadLap = false; state.deadLeak = false; }
  }
  return true;
}
function train(n) {
  if (state.running) return;
  state.running = true;
  state.event = null;
  state.last = null;
  const chunk = reduced() ? n : 5;
  let left = n;
  const tick = () => {
    const k = Math.min(chunk, left);
    for (let i = 0; i < k; i++) if (!oneStep()) { left = k; break; }
    left -= k;
    tour.draw();
    if (left > 0) requestAnimationFrame(tick);
    else { state.running = false; tour.draw(); need("#announce").textContent = `${state.steps} steps. ${practiceOnRamp()} of 5 practice laps on the ramp.`; }
  };
  tick();
}
function restart(p = state.origin) {
  state.p = { ...p };
  state.origin = { ...p };
  state.laps = [...LAPS];
  state.steps = 0;
  state.event = null; state.deadLap = false; state.deadLeak = false; state.runaway = false;
  state.cut = false; state.last = null;
  state.wasDead = practiceOnRamp() === 0;
  state.deadAt = state.wasDead ? 0 : null; state.backAfter = null;
}

// ---------- render ----------
let cardNow = {};
function render() {
  const show = showNow();
  // a group can belong to several ("shape newlap": the tracker shows with either); the old test compared
  // the whole string and hid the tracker on every step
  $$("[data-group]").forEach((g) => { g.hidden = !g.dataset.group.split(" ").some((k) => show.includes(k)); });
  const L = leak();
  const rows = run(state.p, state.laps, L);
  const { ouch, g } = blame(state.p, state.laps, L);
  const pr = practiceOnRamp(), nAdded = added().length;

  // the ramp: every lap at its total
  const probeTotal = state.p.w * state.probe + state.p.b;
  ramp.set({
    fns: [rampCurve()], showFlat: state.shape === "relu",
    crowd: [
      ...rows.map((r, k) => ({ x: r.total, kind: k < LAPS.length ? "lap" : "new", label: `lap ${k + 1}` })),
      ...(show.includes("newlap") ? [{ x: probeTotal, kind: "ghost", label: "the new lap" }] : []),
    ],
    name: `The helper's ${SHAPES.find((s) => s.key === state.shape).name} shape, with each lap's total on it: ${pr} of 5 practice laps on the ramp`,
  });
  // the purr graph: her guess, the laps, the wake zone, the marker
  const wz = wakeZone(state.p);
  purr.set({
    fns: [guessCurve()], value: state.probe,
    points: [...LAPS.map((l) => ({ x: l.warmth, y: l.purr, kind: "practice" })), ...added().map((l) => ({ x: l.warmth, y: l.purr, kind: "new" }))],
    bands: wz.empty ? [] : [{ from: wz.from, to: wz.to, kind: "wake" }],
  });

  // the readouts
  need("#on-ramp").textContent = `${pr} of 5`;
  need("#on-ramp").dataset.dead = String(pr === 0);
  need("#new-on-ramp").textContent = nAdded ? ` · new laps on the ramp: ${added().filter((l) => state.p.w * l.warmth + state.p.b > 0).length} of ${nAdded}` : "";
  need("#ouch").textContent = fmtOuch(ouch);
  need("#steps").textContent = state.steps.toLocaleString("en-US");
  need("#dead-line").textContent = state.runaway
    ? "That learning rate made the numbers run away toward infinity, so training stopped. Press Start over, and use a gentler rate."
    : pr === 0 && nAdded === 0
      ? (state.shape === "relu" ? "Every lap is on the flat side: no blame reaches the helper." : "Every lap is still below zero, but with the leak blame gets through: watch the numbers move before a dot crosses zero.")
      : "";
  need("#back-line").textContent = state.backAfter !== null ? `A practice lap came back onto the ramp ${state.backAfter} step${state.backAfter === 1 ? "" : "s"} after the helper went quiet.` : "";
  need("#rate-note").textContent = state.rateNote;
  const nums = { w: state.p.w, b: state.p.b, v: state.p.v, c: state.p.c };
  for (const k of ["w", "b", "v", "c"]) {
    need(`[data-num="${k}"]`).textContent = fmt(nums[k], 3);
    const cell = need(`[data-blame="${k}"]`);
    cell.textContent = fmtBlame(g[k]);
    cell.dataset.zero = String(g[k] === 0);
  }
  need("#probe-words").textContent = `${probeWords(state.probe)[0].toUpperCase()}${probeWords(state.probe).slice(1)}.`;
  need("#probe-words").dataset.ramp = String(probeTotal > 0);
  need("#add-lap").disabled = state.running || nAdded >= MAX_NEW;
  need("#wake-line").textContent = wz.empty
    ? (state.p.w <= 0 ? "No orange band: with a pull of zero or less, a warmer lap only makes the helper's total lower." : `No orange band: only a lap warmer than ${fmt(-state.p.b / state.p.w)} would land on the ramp, past the end of this graph.`)
    : `Orange band: a lap warmer than ${fmt(wz.from)} would land on the ramp.`;

  // the controls mirror state
  $$('input[name="shape"]').forEach((i) => { i.checked = i.value === state.shape; });
  need("#rate").value = state.rate;
  need("#rate-out").textContent = state.rate.toFixed(1);
  ["#one-step", "#train"].forEach((s) => { need(s).disabled = state.running; });

  // the tracker
  const parts = ["knock", "lap", "leak"];
  parts.forEach((k) => {
    const t = need(`[data-part="${k}"]`);
    t.dataset.right = String(state.done.has(k));
    t.setAttribute("aria-label", `${t.dataset.name}: ${state.done.has(k) ? "done" : "not yet"}`);
  });
  const n = parts.filter((k) => state.done.has(k)).length;
  need("#tracker-count").textContent = `${n} of 3`;
  const solved = n === 3;
  need("[data-bench]").dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All three: you knocked a helper out with one giant step, and woke it twice, once with a new lap and once through a leak."
    : verdict({ n, pr, wz, nAdded });
  const saved = tour.load();
  if ((saved.done || []).length !== state.done.size || (solved && !saved.solved)) tour.save({ done: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved, pr, wz, nAdded };
}

// The sentence after every move on "Your turn" and in free play (#challenge-status, mirrored into the
// pinned stage by lib/tour.js): which part just landed, or what's in the way, from the same flags that
// award the parts. Siggy's card says the longer story; this is the one line a player can't miss.
const NEXT = { knock: "knock it out, every practice lap off the ramp in one step", lap: "wake it with a new lap in the orange band", leak: "wake it with a leak" };
function verdict({ n, pr, wz, nAdded }) {
  const left = ["knock", "lap", "leak"].filter((k) => !state.done.has(k));
  const next = (skip) => { const k = left.find((x) => x !== skip); return k ? ` Next: ${NEXT[k]}.` : ""; };
  const relu = state.shape === "relu";
  const landed = added().some((l) => state.p.w * l.warmth + state.p.b > 0);
  if (state.event === "trained") return "Knocked out, but by Train, which is a hundred steps. The challenge wants one: Start over, pick a big rate and press One step.";
  if (state.runaway) return "Not yet: that rate made the numbers run away, so training stopped. Press Start over and use a gentler rate.";
  if (state.event === "knock") {
    return wz.empty || state.p.v <= 0
      ? `\u2713 Knocked out in one step! ${n} of 3 done. But that step was so big that only a leak can wake it now, or Start over with a smaller giant step.`
      : `\u2713 Knocked out in one step! ${n} of 3 done.${next("knock")}`;
  }
  if (state.event === "lap") return `\u2713 Awake, with a new lap! ${n} of 3 done.${left.length ? " Next: Start over, knock it out again, then wake it with a leak." : ""}`;
  if (state.event === "leak") return `\u2713 Awake, through the leak! ${n} of 3 done.${left.includes("lap") ? " Next: Start over, knock it out again, then wake it with a new lap." : left.includes("knock") ? next() : ""}`;
  if (state.event === "twostep") return "Knocked out, but it took two big steps. Every practice lap has to go in one step: Start over and try a bigger rate.";
  if (pr > 0) {
    if (state.last && state.last.before > 0 && relu && !state.done.has("knock"))
      return `Not yet: ${pr} of 5 practice laps ${pr === 1 ? "is" : "are"} still on the ramp. Every one has to go in one step: ${state.cut ? "Start over and try " : "try "}a bigger rate.`;
    if (!state.done.has("knock")) return `First, knock it out: every practice lap off the ramp in one step. Pick a big learning rate and press One step. ${n} of 3 done.`;
    return `${n} of 3 done.${left.length ? ` Next: ${state.done.has("lap") ? "Start over, knock it out again, then wake it with a leak" : state.done.has("leak") ? "Start over, knock it out again, then wake it with a new lap" : NEXT[left[0]]}.` : ""}`;
  }
  // knocked out (no practice lap on the ramp)
  if (!relu) return `Leak on: every lap is below zero, but blame still trickles through. Press Train and watch the numbers move.`;
  if (nAdded > 0 && !landed) return "Not yet: that new lap's total is below zero too, so it can't send blame back. Add a warmer one, inside the orange band.";
  if (nAdded > 0 && state.sinceAdd >= TRAIN) return "Not yet: that lap lands on the ramp, but Siggy's pull from the helper is about zero or below, so it pushes the wrong way. Try a leak, or Start over with a smaller giant step.";
  if (nAdded > 0) return "That lap lands on the ramp, so it sends blame back. Press Train to see if it wakes the helper.";
  if (wz.empty) return "Knocked out, and no orange band is left: no lap on this graph can wake it. A leak still can, or Start over with a smaller giant step.";
  if (state.steps - (state.deadAt ?? state.steps) >= TRAIN) return "Still knocked out: its blame is exactly 0, so training alone won't wake it. Add a lap in the orange band, or switch on a leak.";
  return `Knocked out: every practice lap is off the ramp. ${n} of 3 done.${state.done.has("knock") ? next("knock") : ""}`;
}

function card({ mode, step: st }) {
  if (mode !== "free" && st.id !== "challenge") return {};
  const { solved, pr, wz, nAdded } = cardNow;
  const lines = {
    knock: { face: "amazed", say: wz.empty
      ? "Knocked out! Every practice lap is on the flat side, and the blame on my helper's pull and mood is exactly 0. But that step was so big it left no orange band on the graph, so no new lap can wake it now. A leak still can, or start over with a smaller giant step."
      : state.p.v <= 0
        ? "Knocked out! Every practice lap is on the flat side. But that step also flipped my pull from the helper to zero or below, so a new lap may push the wrong way. A leak is the sure way back, or start over with a smaller giant step."
        : "Knocked out! Every practice lap is on the flat side, and the blame on my helper's pull and mood is exactly 0. Now wake it up: a new lap in the orange band, or a leak." },
    lap: { face: "blep", say: "Awake! That warm lap landed on the ramp, so it sent blame back, my helper's numbers moved, and practice laps came back onto the ramp. Now try the leak: start over, knock it out again, and switch shapes." },
    leak: { face: "blep", say: "Awake, through the leak! Even below zero, every lap sent back a trickle of blame, and my helper learned its way back to the ramp." },
  };
  if (state.event && lines[state.event]) return lines[state.event];
  if (pr === 0 && state.shape === "relu" && nAdded === 0 && wz.empty) {
    return { face: "puzzled", say: state.p.w <= 0 ? "That step flipped my helper's pull to zero or below, so no warmer lap can wake it now. A leak still can, or start over and use a smaller giant step." : "That step knocked my helper so far that no lap on this graph would wake it. A leak still can, or start over and use a smaller giant step." };
  }
  if (pr === 0 && state.shape === "relu" && nAdded > 0 && !added().some((l) => state.p.w * l.warmth + state.p.b > 0)) {
    return { face: "puzzled", say: "That new lap's total is below zero too, so it can't send blame back. Try a warmer one, inside the orange band." };
  }
  if (pr === 0 && state.shape === "relu" && nAdded > 0 && state.sinceAdd >= TRAIN) {
    return { face: "puzzled", say: "That lap does land on the ramp, but it isn't pulling my helper back this time: my pull from the helper is about zero or below, so the lap's blame points the other way. Try a leak, or Start over with a smaller giant step." };
  }
  if (pr === 0 && state.shape === "relu" && state.steps >= TRAIN && nAdded === 0) {
    return { face: "puzzled", say: "Still quiet. More training won't wake it: its blame is exactly 0, every step. Add a lap in the orange band, or switch on a leak." };
  }
  if (solved) return { face: "blep", say: "All three done. In free play, try the gentlest rate that still knocks it out, or see how long Leaky 0.01 takes." };
  if (mode === "free") return { face: "happy", say: "Everything's on the bench: the learning rate, the shapes, new laps. Knock my helper out, wake it up, and watch the blame." };
  return {};
}

function apply(st) {
  const set = st.set || {};
  state.shape = set.shape || "relu";
  state.rate = set.rate ?? RATE.start;
  state.rateNote = "";
  if (set.probe !== undefined) state.probe = set.probe;
  restart(PRESETS[set.from || "start"]);
}

// ---------- wiring ----------
need("#one-step").addEventListener("click", () => {
  if (state.running) return;
  state.event = null;
  const giant = state.rate > GIANT;
  const before = practiceOnRamp();
  oneStep(true);
  state.last = { before, after: practiceOnRamp() };
  // after one giant step, the rate goes back to the usual 0.5: a rescue at a giant rate runs away
  if (giant) { state.rate = RATE.start; state.rateNote = `That was one giant step. The learning rate is back to ${RATE.start} for what comes next.`; }
  tour.draw();
});
need("#train").addEventListener("click", () => train(TRAIN));
need("#restart").addEventListener("click", () => { restart(); tour.draw(); });
need("#rate").addEventListener("input", (e) => { state.rate = +e.target.value; state.rateNote = ""; need("#rate-out").textContent = state.rate.toFixed(1); });
$$('input[name="shape"]').forEach((i) => i.addEventListener("change", () => {
  state.shape = i.value;
  state.event = null;
  if (crediting() && state.shape !== "relu" && practiceOnRamp() === 0) state.deadLeak = true;
  tour.draw();
}));
need("#add-lap").addEventListener("click", () => {
  if (added().length >= MAX_NEW || state.running) return;
  const x = Math.round(state.probe * 100) / 100;
  if (state.laps.some((l) => Math.abs(l.warmth - x) < 1e-9)) return;
  state.laps = [...state.laps, lap(x)];
  state.event = null;
  state.sinceAdd = 0;
  if (crediting() && state.shape === "relu" && practiceOnRamp() === 0 && state.p.w * x + state.p.b > 0) state.deadLap = true;
  need("#announce").textContent = `Added a lap at warmth ${x.toFixed(2)}; its total is ${fmt(state.p.w * x + state.p.b)}.`;
  tour.draw();
});
need("#clear-laps").addEventListener("click", () => { state.laps = [...LAPS]; state.deadLap = false; tour.draw(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  need("[data-bench]").scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:dying-relu", apply, render, card });
for (const k of tour.load().done || []) state.done.add(k);
tour.start();
