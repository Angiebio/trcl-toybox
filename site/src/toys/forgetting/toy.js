// toy.js · the bench for Toy 8.3, "The Forgetting Problem": one squeak, a long quiet, and the signal back to it.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the plain verdict. Angie's 14-year-old "can't tell when I've won";
//   here the missions were four numbered chips and a near miss got no target. #challenge-status, mirrored in the
//   stage, now names the next mission and what the setting still lacks ("10 steps (needs 20+)"), or the tick.)
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). The tape widget draws the sounds, her memory after each step (the
// same memory pull on every arrow), and, under them, how much each step's memory still matters at the end, on
// Toy 4.2's scale (each gridline a thousand times smaller). Above the controls: the two headline numbers, the
// multiplication written out, and an inspector for one step. Missions tick once met by a setting the learner
// made (state.touched) and stay ticked (saved with the tour).
//
// Philosophical: two numbers sit side by side on purpose, her memory at the end and how much step 1 still
// matters. A learner can make one big and watch the other vanish.

import { createTape, tapeNum, sureNum } from "../../widgets/tape/tape.js";
import { slope } from "../../widgets/tape/rnn.js";
import { createTanhSketch } from "../../widgets/tape/sketch.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { RANGES, START, MISSIONS, SURE, U, work, meets, lacks } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`forgetting/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const n2 = (v) => tapeNum(v);
// four significant figures, trailing zeros dropped: 0.5813, 1.5, 0.003264
const p4 = (v) => (v === 0 ? "0" : Number(v.toPrecision(4)).toString().replace("-", "\u2212"));
const num = (s) => Number(String(s).replace("\u2212", "-"));

const state = { ...START, look: 1, touched: false, done: new Set(), news: "" };
const bench = need("[data-bench]");
const sketch = createTanhSketch(need("#fg-sketch"));
const tape = createTape(need("#fg-tape"), {
  label: "The tape: the first sound, the quiet after it, her memory at each step, and how much each step still matters at the end",
  onPick: (i) => { state.look = i; tour.draw(); },
});

// The multiplication, step 2 to the end: short tapes show every factor; long ones the first three and last two.
function line(r) {
  const f = r.factors.slice(1).map((v, i) => ({ v, k: i + 2 }));
  if (!f.length) return `<span class="lead-in">With one step there's nothing to multiply: step 1 is the end.</span>`;
  const shown = f.length <= 6 ? f : [...f.slice(0, 3), null, ...f.slice(-2)];
  const cell = (x) => x ? `<span class="f">${p4(x.v)}<small>step ${x.k}</small></span>` : `<span class="op">\u2026 ${f.length - 5} more \u2026</span>`;
  const exact = f.every((x) => num(p4(x.v)) === x.v);
  return `<span class="lead-in">Signal at step 1:</span> ` + shown.map(cell).join('<span class="op">\u00d7</span>') +
    `<span class="op">${exact ? "=" : "\u2248"}</span><b>${sizeWords(r.first)}</b>`;
}

function inspect(r) {
  const k = state.look, s = r.steps[k], sl = slope(s.z);
  need("#fg-look").max = String(state.length);
  need("#fg-look").value = String(k + 1);
  need("#fg-look-out").textContent = `${k + 1} of ${state.length}`;
  const sum = num(n2(state.w)) * num(n2(s.before)) + U * num(n2(s.x));
  const eq = n2(sum) === n2(s.z) ? "=" : "\u2248";
  const fEq = p4(state.w * num(p4(sl))) === p4(r.factors[k]) ? "=" : "\u2248";
  need("#fg-look-say").innerHTML =
    `<b>Step ${k + 1}</b>: total = ${n2(state.w)} × ${num(n2(s.before)) < 0 ? `(${n2(s.before)})` : n2(s.before)} + ${k === 0 ? `1 × ${num(n2(s.x)) < 0 ? `(${n2(s.x)})` : n2(s.x)}` : "1 × 0"} ${eq} <b>${n2(s.z)}</b>, ` +
    `memory = tanh(${n2(s.z)}) = <b>${n2(s.h)}</b>. tanh's slope there: <b class="g">${p4(sl)}</b>. ` +
    (k === 0
      ? `Step 1 is where the walk back ends. `
      : `On the way back this step multiplies by memory pull × slope = ${n2(state.w)} × ${p4(sl)} ${fEq} <b class="g">${p4(r.factors[k])}</b>. `) +
    `Signal reaching this step from the end: <b class="g">${sizeWords(r.matters[k])}</b>.`;
  sketch.draw({ total: s.z });
}

let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  state.look = Math.max(0, Math.min(state.length - 1, state.look));
  const r = work(state);
  const items = r.sounds.map((x, i) => i === 0
    ? (x > 0 ? { kind: "squeak", img: "/art/thing-mouse.webp", sub: n2(x) } : x < 0 ? { kind: "woof", img: "/art/thing-dog.webp", sub: n2(x) } : { kind: "quiet", sub: "0" })
    : { kind: "quiet" });
  tape.draw({
    items,
    rows: [
      { type: "signed", name: "memory", sym: "h", key: "w\u2192", values: r.steps.map((s) => s.h), start: "0", fmt: sureNum, lines: [SURE], across: { text: () => `w ${n2(state.w)}` } },
      { type: "log", name: "signal", sym: "from the end", values: r.matters },
    ],
    upTo: null, picked: show.includes("look") ? state.look : null, follow: null,
    aria: `${state.length} steps: a first sound of ${n2(state.first)}, then quiet, with a memory pull of ${n2(state.w)} at every step. ` +
      `Her memory at the end: ${n2(r.last)}. The signal reaching step 1 from the end: ${sizeWords(r.first)}; at the last step it is 1.`,
  });
  need("#fg-big").innerHTML = `Signal reaching step 1: <b>${sizeWords(r.first)}</b> <span class="tp-aside">after ${state.length} step${state.length === 1 ? "" : "s"}</span>`;
  const sure = Math.abs(r.last) >= SURE;
  need("#fg-mem").innerHTML = `<span class="tp-wide">Her memory at the end</span><span class="tp-narrow">Memory at the end</span>: <b>${sureNum(r.last)}</b> ` +
    `<span class="tp-aside"><span class="tp-wide">${sure ? `(past our ±0.5 line: sure it was a ${r.last > 0 ? "squeak" : "woof"})` : "(inside our ±0.5 line: not sure)"}</span>` +
    `<span class="tp-narrow">${sure ? `(sure: ${r.last > 0 ? "squeak" : "woof"})` : "(not sure)"}</span></span>`;
  need("#fg-line").innerHTML = show.includes("line") ? line(r) : "";
  for (const id of Object.keys(RANGES)) {
    const sl = need(`#fg-${id}`);
    Object.assign(sl, { min: RANGES[id].min, max: RANGES[id].max, step: RANGES[id].step });
    sl.value = state[id];
    need(`#fg-${id}-out`).textContent = id === "length" ? String(state[id]) : n2(state[id]);
  }
  if (show.includes("look")) inspect(r);

  const now = meets(state);
  const fresh = MISSIONS.filter((m) => now[m.key] && state.touched && !state.done.has(m.key));
  for (const m of fresh) state.done.add(m.key);
  MISSIONS.forEach((m) => {
    const ok = state.done.has(m.key);
    const tk = need(`[data-mission="${m.key}"]`);
    tk.dataset.right = String(ok);
    tk.setAttribute("aria-label", `${m.title}: ${ok ? "done" : "not yet"}`);
    const rowEl = need(`[data-mission-row="${m.key}"]`);
    rowEl.dataset.right = String(ok);
    $("[data-check]", rowEl).textContent = ok ? "\u2713" : "\u00b7";
    $("[data-check]", rowEl).setAttribute("aria-label", ok ? "done" : "not yet");
  });
  const n = state.done.size;
  need("#tracker-count").textContent = `${n} of ${MISSIONS.length}`;
  const solved = n === MISSIONS.length;
  bench.dataset.solved = String(solved);
  // The plain verdict (24 Dec): a tick names itself and the next mission; otherwise the next mission says the
  // first thing this setting still lacks, from world.js's lacks() (the same conditions the ticks check). One
  // condition at a time keeps the stage's line to two lines on a phone, and fixing it shows the next.
  const nextM = MISSIONS.find((m) => !state.done.has(m.key));
  if (fresh.length) state.news = `\u2713 ${fresh.map((m) => m.title).join(" and ")}! ${n} of ${MISSIONS.length} done.${nextM ? ` Next: ${nextM.title}.` : ""}`;
  const said = { pull: () => `pull ${n2(state.w)}`, steps: () => `${state.length} steps`, signal: () => `signal ${sizeWords(r.first)}`, memory: () => `memory ${sureNum(r.last)}` };
  need("#challenge-status").textContent = solved
    ? "All four missions done. Washed out, steady, blown up, and remembered but out of reach: one multiplication, the same pull at every step."
    : state.news || (() => { const x = lacks(nextM.key, state, r)[0]; return `Not yet, ${nextM.title}: ${said[x.k]()} (needs ${x.need}). ${n} of ${MISSIONS.length} done.`; })();
  const saved = tour.load();
  if ((saved.missions || []).length !== n || (solved && !saved.solved)) tour.save({ missions: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Four for four. Next door, in Gates for Remembering, a memory gets a belt that passes the signal back without shrinking."
      : "Everything's on the bench. Stretch the tape, change the pull and the first sound, and watch both numbers.",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["length", "w", "first", "look"]) if (k in set) state[k] = set[k];
  state.touched = false;
  state.news = "";
}

function changed() { state.touched = true; state.news = ""; tour.draw(); }
for (const id of Object.keys(RANGES)) need(`#fg-${id}`).addEventListener("input", (e) => { state[id] = +e.target.value; changed(); });
need("#fg-look").addEventListener("input", (e) => { state.look = +e.target.value - 1; tour.draw(); tape.show(state.look); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:forgetting", apply, render, card });
for (const k of tour.load().missions || []) if (MISSIONS.some((m) => m.key === k)) state.done.add(k);
tour.start();
