// toy.js · the bench for Toy 2.5, "Check Your Homework": pick a step, pick a nudge, check Siggy's answer.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (a 14-year-old's "I can't tell when I've won"): after every change, a mission line under the
//   tracker and in #challenge-status says which mission just landed or what the one being tried still
//   needs: "Not yet for “Too big a nudge”: this check is off by 1 part in 4,000 (0.025%); it needs more
//   than 1 part in 100." Grading all four now answers at once, right or not. (widgets/graph/missions.js)
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). The relay (graph widget) shows Siggy's homework in green on the
// four steps she worked out. The check panel under it runs the nudge the learner chose, one way or both
// ways, and writes it out: the ouches with the digits they share grayed (those cancel), what moved, the
// measured slope beside Siggy's, and the gap in words with the CS231n rule of thumb. The chart (errchart.js)
// draws the gap at every nudge size. The homework sheet takes the learner's verdicts. Missions tick once met
// by a setting the learner made (state.touched) and stay ticked (saved with the tour).
//
// Philosophical: Siggy's homework is a claim; the nudge is an experiment. The bench never shows the answer
// key, only the experiment, so a learner's verdict is theirs.

import { createGraph, fmt } from "../../widgets/graph/view.js";
import { createErrChart } from "../../widgets/graph/errchart.js";
import { sharedDigits, verdict } from "../../widgets/graph/check.js";
import { gapWords, oneIn, NUDGE_WORDS, nudgeDecimal } from "../../widgets/graph/words.js";
import { RELAY, LOOK, END, RANGES, START, CHECKABLE, MISSIONS, work, check, valley, meets, fair } from "./homework.js";
import { missionLine, showLine } from "../../widgets/graph/missions.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`gradcheck/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  inputs: { ...START },
  picked: null,
  k: 2,          // which nudge: 1 = a tenth ... 15 = a quadrillionth
  way: "one",    // "one" (up only) or "both" (up and down)
  verdicts: {},  // { a: "right" | "wrong", ... } the learner's grades
  touched: false,
  done: new Set(),
  fresh: null,   // the mission ticked most recently, praised while it's still met
  graded: false, // was the last change a grade on the homework sheet? (then the line is about grading)
};

// ---------- the widgets ----------
const bench = need("[data-bench]");
// Siggy's slopes on the drawing get four significant figures, the same digits the panel and her sheet show
const sig4 = (v) => (v === 0 ? "0" : (v > 0 ? "+" : "\u2212") + Number(Math.abs(v).toPrecision(4)).toString());
const view = createGraph(need("#graph-relay"), {
  graph: RELAY, look: LOOK, end: END, blameWord: "Siggy:", blameFmt: sig4,
  // taller than Toy 2.1's, so the words under the bottom row clear the key printed below the drawing
  wide: { w: 556, h: 316, col: 113, row: 128, x0: 50, y0: 98, r: 24 },
  narrow: { w: 344, h: 372, col: 98, row: 73, x0: 113, y0: 34, r: 22 },
  onPick: (id, how) => {
    state.picked = state.picked === id ? null : id;
    state.graded = false;
    tour.draw();
    if (how === "key" && state.picked) ($("#gc-slider:not([hidden])") || $("#gc-k"))?.focus();
  },
});
const chart = createErrChart(need("#gc-chart"));

// ---------- formatting ----------
const name = (id) => LOOK[id].name;
// a decimal written out in full, never "1e-13", with `sig` significant digits
function plain(v, sig) {
  if (v === 0) return "0";
  const d = Math.max(0, Math.min(40, sig - 1 - Math.floor(Math.log10(Math.abs(v)))));
  return fmt(v, d);
}
// where the first n significant digits of a written-out number end
function cutAfter(s, n) {
  let cut = 0, seen = 0, lead = true;
  for (; cut < s.length && seen < n; cut++) {
    if (s[cut] >= "1" && s[cut] <= "9") lead = false;
    if (!lead && s[cut] >= "0" && s[cut] <= "9") seen++;
  }
  return cut;
}
// an ouch written out in full with its 16 significant digits (never "2e-9"), and the leading characters it
// shares with its partner grayed: those cancel when the two are subtracted
function ouchCells(v, other) {
  const s = plain(v, 16), t = plain(other, 16);
  let cut = 0;
  while (cut < s.length && s[cut] === t[cut]) cut++;
  return `<span class="gc-same">${s.slice(0, cut)}</span><b>${s.slice(cut)}</b>`;
}
// the measured slope and Siggy's, with the digits they agree on underlined green and the rest orange
function agreeCells(v, other, sig) {
  const s = plain(v, sig), cut = cutAfter(s, Math.min(sig, sharedDigits(v, other)));
  return `<span class="gc-agree">${s.slice(0, cut)}</span><span class="gc-differ">${s.slice(cut)}</span>`;
}

// ---------- the check panel ----------
function panel(show, w) {
  const id = state.picked;
  const head = need("#gc-head"), row = need("#gc-row"), should = need("#gc-should");
  const nudge = need("#gc-nudge"), way = need("#gc-way"), out = need("#gc-out"), say = need("#gc-say");
  const checkable = CHECKABLE.includes(id);
  if (!id) {
    head.innerHTML = "Tap a green step in the relay (score, mood, clue or pull) to check Siggy's slope for it.";
    for (const e of [row, should, nudge, way]) e.hidden = true;
    out.innerHTML = ""; say.textContent = "";
    return;
  }
  const v = w.value[id];
  head.innerHTML = `<b>${name(id)}</b> <span class="note">${LOOK[id].note}</span> = <b class="v">${fmt(v, 3)}</b>` +
    (checkable ? ` <span class="bl">Siggy's slope ${plain(w.hw[id], 4)}</span>` : "");
  row.hidden = !RANGES[id];
  should.hidden = id !== "y";
  if (!row.hidden) {
    const sl = need("#gc-slider"), r = RANGES[id];
    Object.assign(sl, { min: r.min, max: r.max, step: r.step });
    sl.value = state.inputs[id];
    sl.dataset.input = id;
    need("#gc-label").textContent = name(id);
    need("#gc-val").textContent = fmt(state.inputs[id], r.step < 0.5 ? 2 : 1);
  }
  if (!should.hidden) $$('input[name="gc-should"]').forEach((i) => { i.checked = +i.value === state.inputs.y; });
  nudge.hidden = !show.includes("check") || !checkable;
  way.hidden = nudge.hidden || !show.includes("both");
  if (nudge.hidden) {
    out.innerHTML = "";
    say.textContent = checkable ? "" : `Siggy didn't work out a slope for the ${name(id)}. Her homework covers the score, the mood, the clue and the pull.`;
    return;
  }
  const kEl = need("#gc-k");
  kEl.value = state.k;
  need("#gc-kout").innerHTML = `${nudgeDecimal(state.k)} <span>(${NUDGE_WORDS[state.k]})</span>`;
  $$('input[name="gc-way"]').forEach((i) => { i.checked = i.value === state.way; });

  // the experiment, written out
  const c = check(state.inputs, id, state.k, state.way);
  const hs = nudgeDecimal(state.k), nm = name(id);
  const both = state.way === "both";
  const kept = Math.max(1, 16 - sharedDigits(c.up, c.down));
  const sig = Math.max(4, Math.min(16, Math.ceil(-Math.log10(c.gap || 1e-17)) + 2));
  const rows = [
    [`ouch with ${nm} + ${hs}`, ouchCells(c.up, c.down)],
    [both ? `ouch with ${nm} \u2212 ${hs}` : `ouch with ${nm} as it is`, ouchCells(c.down, c.up)],
    [both ? "moved (up minus down)" : "moved", c.moved === 0 ? "<b>0</b> (not at all)" : `<b>${plain(c.moved, kept)}</b>`],
    [both ? `\u00f7 (2 \u00d7 ${hs}) = measured slope` : `\u00f7 ${hs} = measured slope`, agreeCells(c.slope, c.homework, sig)],
    ["Siggy's slope", agreeCells(c.homework, c.slope, sig)],
  ];
  // the gap, worked out where it's shown: the difference, divided by the bigger of the two sizes
  const diff = Math.abs(c.slope - c.homework), big = Math.max(Math.abs(c.slope), Math.abs(c.homework));
  const sum = c.gap === 0 ? "" : `<span class="gc-sum">${plain(diff, 3)} \u00f7 ${plain(big, 4)}:</span> `;
  out.innerHTML = rows.map(([k, v], i) => `<div class="gc-r${i === 1 ? " gc-sub" : ""}${i === 3 ? " gc-meas" : ""}"><span class="k">${k}</span><span class="n">${v}</span></div>`).join("") +
    `<p class="gc-verdict" data-v="${verdict(c.gap).replace(/ /g, "-")}">${sum}<b>${gapWords(c.gap)}</b> \u00b7 ${verdict(c.gap)}</p>`;
  const shared = sharedDigits(c.up, c.down);
  say.textContent = !show.includes("digits") ? "" : c.up === c.down
    ? "The two ouches came out exactly the same: the nudge was too small for the computer to notice at all."
    : `The two ouches are only ${oneIn(Math.abs(c.up - c.down) / Math.max(Math.abs(c.up), Math.abs(c.down)))} apart, so they agree on about ${shared} of their 16 digits (gray shows where they match exactly). Subtracting cancels those, so what moved is good to at most about ${kept} digit${kept === 1 ? "" : "s"}.`;
  need("#announce").textContent = `${gapWords(c.gap)}, ${verdict(c.gap)}.`;
}

// ---------- the homework sheet ----------
function sheet(w) {
  for (const id of CHECKABLE) {
    need(`[data-hw-val="${id}"]`).textContent = plain(w.hw[id], 4);
    $$(`input[name="gc-v-${id}"]`).forEach((i) => { i.checked = state.verdicts[id] === i.value; });
  }
}

// ---------- render ----------
let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const w = work(state.inputs);
  view.draw({ run: w, blame: w.hw, picked: state.picked, show: { blame: true, local: false } });
  panel(show, w);
  if (show.includes("chart")) {
    const id = CHECKABLE.includes(state.picked) ? state.picked : null;
    need("#gc-chart-cap").innerHTML = id
      ? `<b>Fig. 2.</b> How far the measured slope lands from Siggy's slope for the <span class="nm">${name(id)}</span>, at every nudge size: <span class="one">one way</span> (dashed) and <span class="both">both ways</span> (solid). Each step right makes the nudge ten times smaller; lower means closer. The big dot is the check you're running.`
      : "<b>Fig. 2.</b> Pick a green step to draw its chart.";
    if (id) chart.draw({ ...valley(state.inputs, id), k: state.k, way: state.way });
    need("#gc-chart").style.visibility = id ? "" : "hidden";
  }
  sheet(w);

  // missions: met now, by the learner's own setting, and remembered once met
  const now = meets(state);
  for (const m of MISSIONS) if (now[m.key] && state.touched && !state.done.has(m.key)) { state.done.add(m.key); state.fresh = m.key; }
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
  const graded = CHECKABLE.filter((id) => state.verdicts[id]).length;
  const said = solved
    ? "All four missions done. You can check a slope like a programmer: the right nudge, both ways, at more than one setting."
    : missionLine({ missions: MISSIONS, done: state.done, now, touched: state.touched, fresh: state.fresh, why: (m) => why(m, w, graded), fits });
  need("#challenge-status").textContent = said;
  showLine(need("#mission-say"), said, tour.mode === "free" || step.id === "challenge" || said.startsWith("\u2713"));
  // right under the homework sheet, where the grading happens: an answer once anything is graded
  showLine(need("#gc-sheet-say"), graded === 0 ? "" : state.done.has("grade") && now.grade ? "\u2713 All four grades right."
    : graded < 4 ? `${graded} of 4 graded.`
    : "Not yet: at least one grade is off. One of Siggy's mistakes only shows at some settings.");
  const saved = tour.load();
  const keep = { missions: [...state.done], verdicts: state.verdicts };
  if ((saved.missions || []).length !== n || JSON.stringify(saved.verdicts || {}) !== JSON.stringify(state.verdicts) || (solved && !saved.solved))
    tour.save({ ...keep, ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}

// Which mission the player is plausibly trying, from what they just did: a grade means grading; a
// nudge of a billionth or smaller means "too small"; the mood means the sweet spot; a one-way check
// with a bigger nudge means "too big".
function fits(m) {
  if (state.graded) return m.key === "grade";
  if (!CHECKABLE.includes(state.picked)) return false;
  if (m.key === "big") return state.way === "one" && state.k < 9;
  if (m.key === "small") return state.k >= 9;
  if (m.key === "sweet") return state.picked === "b";
  return false;
}
// What a mission still needs, first unmet condition first (the same tests as homework.js's MISSIONS).
// It never says which of Siggy's slopes are wrong: only the rule, which "Try this" already states.
function why(m, w, graded) {
  if (m.key === "grade") return graded < 4 ? `${graded} of 4 slopes graded on her homework sheet` : "at least one grade is off, and one of Siggy's mistakes only shows at some settings";
  if (!CHECKABLE.includes(state.picked)) return "tap a green step (score, mood, clue or pull) and run a check";
  const c = check(state.inputs, state.picked, state.k, state.way);
  const off = `this check is ${gapWords(c.gap)}`;
  const rightOne = "it needs a slope Siggy got right that isn't tiny (her score and mood slopes are right everywhere)";
  if (m.key === "big") {
    if (state.way !== "one") return "it needs a one-way check (up only)";
    if (!(c.gap > 1e-2)) return `${off}; it needs more than 1 part in 100`;
    return rightOne;
  }
  if (m.key === "small") {
    if (state.k < 9) return `the nudge is ${NUDGE_WORDS[state.k]}; it needs a billionth or smaller`;
    if (!(c.gap > 1e-4)) return `${off}; it needs more than 1 part in 10,000`;
    return rightOne;
  }
  if (state.picked !== "b") return "it needs a check of Siggy's slope for the mood";
  if (!fair(w, "b")) return "her slope for the mood is too close to 0 here to judge: change a setting";
  return `${off}; it needs to be within 1 part in a billion`;
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Four for four, and my homework is graded. Next time I'll check mine, at more than one setting, before I hand it in."
      : "Everything's on the bench. Tap a step, pick a nudge, and check. My homework sheet is waiting for your grades.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.inputs) state.inputs = { ...set.inputs };
  if ("picked" in set) state.picked = set.picked;
  if (set.k) state.k = set.k;
  if (set.way) state.way = set.way;
  state.touched = false;
}

// ---------- wiring ----------
function changed(grading = false) { state.touched = true; state.graded = grading; tour.draw(); }
need("#gc-slider").addEventListener("input", (e) => { state.inputs[e.target.dataset.input] = +e.target.value; changed(); });
$$('input[name="gc-should"]').forEach((i) => i.addEventListener("change", () => { state.inputs.y = +i.value; changed(); }));
need("#gc-k").addEventListener("input", (e) => { state.k = +e.target.value; changed(); });
$$('input[name="gc-way"]').forEach((i) => i.addEventListener("change", () => { state.way = i.value; changed(); }));
for (const id of CHECKABLE) $$(`input[name="gc-v-${id}"]`).forEach((i) => i.addEventListener("change", () => { state.verdicts[id] = i.value; changed(true); }));
$$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
  state.picked = b.dataset.pick; state.graded = false; tour.draw();
  need(".gr-stage").scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}));
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:gradcheck", apply, render, card });
{
  const saved = tour.load();
  for (const k of saved.missions || []) if (MISSIONS.some((m) => m.key === k)) state.done.add(k);
  for (const [id, v] of Object.entries(saved.verdicts || {})) if (CHECKABLE.includes(id) && (v === "right" || v === "wrong")) state.verdicts[id] = v;
}
tour.start();
