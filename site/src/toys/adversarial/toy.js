// toy.js · the bench for "Fool the Reader": a stranger's digit, 64 squares you can change, and a
// reader you already trust.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
//
// Practical: the digit is painted with the pixels widget (paint.js, one square per count, 0 to 16)
// and read by Toy 1.9's reader through fool.js, the file the page shows. "Your squares": a tap (or
// Enter on the focused square) cycles one square through full ink, blank paper and the writer's
// own; every changed square wears an orange box. "The push": fool.js push() moves every square
// eps levels the way the gradient says. The records (search.js, every smaller set tried) are
// worked out when the page is built and handed over in #records. "Your turn" ticks only after the
// learner's own tap, never after a preset or "Show me the fewest" (world.js judgeChallenge).
//
// Philosophical: a learner should always be able to see exactly what they changed. The boxes, the
// count of squares and the change map are there so "I barely touched it" can be checked, square by
// square, against what the reader did with it.

import { createBars } from "../../widgets/pixels/bars.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { createTour } from "../../lib/tour.js";
import { SURE, push, tap, verdict } from "./fool.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { CHALLENGE, byKey, edited, judgeChallenge, newProgress } from "./world.js";

const KEY = "trcl-toys:adversarial";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
// a share is cut, never rounded up, so 89.97% can't print as 90% beside the "sure" line
const pct = (x) => (x >= 0.995 ? "over 99%" : x > 0 && x < 0.01 ? "under 1%" : `${Math.floor(x * 100)}%`);
const barPct = (x) => (x >= 0.995 ? ">99%" : x > 0 && x < 0.01 ? "<1%" : `${Math.floor(x * 100)}%`);
const n = (x) => x.toLocaleString("en-US");
const where = (s) => `row ${Math.floor(s / 8) + 1}, column ${(s % 8) + 1}`;

const RECORDS = JSON.parse(need("#records").textContent);
const state = {
  ex: "d5a",
  counts: [...byKey("d5a").counts],
  view: "yours", // "yours" or "push"
  eps: 1,
  diff: false,
  numbers: false,
  cursor: 27, // the keyboard's square
  assisted: false, // "Show me the fewest" was pressed: nothing ticks until the learner starts over
  event: null,
  fresh: [],
  progress: newProgress(),
};
const ex = () => byKey(state.ex);
const record = () => RECORDS[state.ex];
// what the reader is looking at right now
const shown = () => (state.view === "push" ? push(ex().counts, ex().digit, state.eps) : state.counts);

const bars = createBars(need("#bars"), { labels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(String), name: "share", format: barPct });
const gridCanvas = need("#grid"), diffCanvas = need("#diff");

// the picker's twenty little digits, painted once
$$("[data-pick]").forEach((b) => {
  const g = createGrid(8, 8);
  g.v.set(byKey(b.dataset.pick).counts);
  paintGrid($("canvas", b), g, { max: 16, cell: 6, lines: false });
});

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const bench = need("[data-bench]");
  bench.dataset.view = state.view;
  const e = ex(), counts = shown(), v = verdict(counts, e.digit);
  const changed = edited(counts, e.counts);
  const biggest = counts.reduce((m, c, i) => Math.max(m, Math.abs(c - e.counts[i])), 0);

  // the digit: changed squares boxed in orange; the keyboard's square dashed
  const g = createGrid(8, 8);
  g.v.set(counts);
  const boxes = [];
  if (state.view === "yours") counts.forEach((c, i) => { if (c !== e.counts[i]) boxes.push({ c0: i % 8, r0: Math.floor(i / 8), c1: i % 8, r1: Math.floor(i / 8), color: "#cf690f", width: 4 }); });
  // the keyboard's square shows only for keyboard focus, not after a tap or a click
  if (gridCanvas.matches(":focus-visible") && state.view === "yours") boxes.push({ c0: state.cursor % 8, r0: Math.floor(state.cursor / 8), c1: state.cursor % 8, r1: Math.floor(state.cursor / 8), color: "#47993a", width: 3, dash: [5, 4] });
  paintGrid(gridCanvas, g, { max: 16, cell: 40, numbers: state.numbers, major: 0, outline: boxes });
  const d = createGrid(8, 8);
  d.v.set(counts.map((c, i) => c - e.counts[i]));
  paintGrid(diffCanvas, d, { max: 16, signed: true, cell: 16, gamma: 0.6 });
  gridCanvas.setAttribute("aria-label", `A handwritten ${e.digit}, 8 by 8 squares${changed ? `, ${changed} changed` : ""}. The reader reads ${v.guess}. ${state.view === "yours" ? "Arrow keys move between squares; Enter or Space changes one." : "This is the push's version; switch to Your squares to tap."}`);

  bars.update(v.shares, { target: e.digit });
  need("#r-written").textContent = String(e.digit);
  need("#r-read").textContent = String(v.guess);
  need("#r-share").textContent = pct(v.top);
  need("#r-changed").textContent = `${changed} of 64`;
  need("#r-biggest").textContent = changed ? `${biggest} ${biggest === 1 ? "level" : "levels"}` : "none";
  const verdictEl = need("#r-verdict");
  verdictEl.dataset.state = v.sure ? "sure" : v.fooled ? "fooled" : "right";
  verdictEl.textContent = v.sure ? `Fooled, and sure: ${pct(v.top)} for ${v.guess}.`
    : v.fooled ? `Fooled: it reads ${v.guess} (share ${pct(v.top)}, under the ${Math.round(SURE * 100)}% for sure).`
    : changed ? `Still reads ${e.digit}.` : `Reads ${e.digit}, as written.`;

  // the controls mirror state
  $$('input[name="view"]').forEach((r) => { r.checked = r.value === state.view; });
  need("#eps").value = String(state.eps);
  need("#eps").disabled = state.view !== "push";
  need("#eps-out").textContent = String(state.eps);
  need("#show-diff").checked = state.diff;
  need("#show-numbers").checked = state.numbers;
  need("#diff-fig").hidden = !state.diff;
  need("#push-note").textContent = state.view === "push"
    ? `The push moved ${changed} of the 64 squares, each by up to ${state.eps} ${state.eps === 1 ? "level" : "levels"} (squares at or near 0 or 16 stop at the edge). Pushes don't count for Your turn.`
    : "Switch to “The push” to let the gradient change every square at once.";
  $$("[data-pick]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === state.ex)));

  // the record for this digit (worked out when the page was built)
  const rec = record();
  need("#rec-wrong").textContent = `${rec.wrong.size} ${rec.wrong.size === 1 ? "square" : "squares"}`;
  need("#rec-wrong-proof").textContent = rec.wrong.size === 1 ? `${rec.wrong.ways} of the ${n(rec.wrong.of)} single-square changes do it.` : `No smaller set does: all ${n(rec.below.wrong)} were tried. ${n(rec.wrong.ways)} of the ${n(rec.wrong.of)} sets of ${rec.wrong.size} work.`;
  need("#rec-sure").textContent = `${rec.sure.size} ${rec.sure.size === 1 ? "square" : "squares"}`;
  need("#rec-sure-proof").textContent = rec.sure.size === 1 ? `${rec.sure.ways} of the ${n(rec.sure.of)} single-square changes do it.` : `All ${n(rec.below.sure)} smaller sets were tried first. ${n(rec.sure.ways)} of the ${n(rec.sure.of)} sets of ${rec.sure.size} work.`;
  need("#rec-assist").hidden = !state.assisted;

  // the tracker and the challenge rows
  for (const c of CHALLENGE) {
    const got = state.progress[c.key];
    $$(`[data-chip="${c.key}"]`).forEach((chip) => { chip.dataset.done = String(got); chip.setAttribute("aria-label", `${c.text}: ${got ? "done" : "not yet"}`); });
    const row = $(`[data-row="${c.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "done" : "not yet");
    }
  }
  const done = CHALLENGE.filter((c) => state.progress[c.key]).length;
  need("#goal-count").textContent = `${done} of ${CHALLENGE.length}`;
  need("#challenge-status").textContent = done === CHALLENGE.length
    ? "All three. You fooled a reader that gets 96.8% of strangers' digits right, made it sure of a wrong answer, and matched a record that was proved by trying every smaller set."
    : `${done} of ${CHALLENGE.length} done so far.`;
  bench.dataset.solved = String(done === CHALLENGE.length);
}

// ---------- Siggy's card, after the learner does something ----------
function card({ mode, step }) {
  const e = ex(), v = verdict(shown(), e.digit), changed = edited(shown(), e.counts);
  if (state.event === "tap") {
    if (state.fresh.includes("record")) return { face: "amazed", say: `${changed} squares, and it reads ${v.guess}: you matched the record for this ${e.digit}! I proved nothing smaller works, and you found one of the ${n(record().wrong.ways)} ways that size does.` };
    if (state.fresh.includes("sure")) return { face: "amazed", say: `Sure, and wrong: ${pct(v.top)} for ${v.guess}, after ${changed} ${changed === 1 ? "square" : "squares"}. Would you still read it as a ${e.digit}?` };
    if (v.fooled && mode === "tour" && step.id === "one" && changed === 1) return { face: "amazed", say: `That's the one! One square, and the reader says ${v.guess}. Out of ${n(record().wrong.of)} single-square changes, ${record().wrong.ways === 1 ? "only this one does it" : `${record().wrong.ways} do it`}.` };
    if (v.sure) return { face: "blep", say: `Sure and wrong: ${pct(v.top)} for ${v.guess}, with ${changed} ${changed === 1 ? "square" : "squares"} changed.` };
    if (v.fooled && changed > 4) return { face: "puzzled", say: `It reads ${v.guess}, but you changed ${changed} squares. Does it still look like a ${e.digit}, or did you redraw it? Your turn's ticks need 4 squares or fewer.` };
    if (v.fooled) return { face: "blep", say: `Fooled! It reads ${v.guess} now, with ${changed} ${changed === 1 ? "square" : "squares"} changed (share ${pct(v.top)}). Does it still look like a ${e.digit} to you?${record().wrong.size < changed ? ` The record for this ${e.digit} is ${record().wrong.size}.` : ""}` };
    if (changed === 0) return { face: "happy", say: `Back as the writer left it: ${pct(v.top)} for ${e.digit}.` };
    return {};
  }
  if (state.event === "assist") return { face: "puzzled", say: `Here's one ${record().wrong.size}-square way (orange boxes): it reads ${v.guess}. Shown, not found, so it doesn't count for Your turn. Does it still look like a ${e.digit} to you?` };
  if (state.event === "push" && state.view === "push") {
    return v.fooled
      ? { face: v.sure ? "amazed" : "blep", say: `A push of ${state.eps} ${state.eps === 1 ? "level" : "levels"}: it reads ${v.guess} (${pct(v.top)}), with ${changed} squares nudged a little each.` }
      : { face: "happy", say: `A push of ${state.eps} ${state.eps === 1 ? "level" : "levels"}: still ${e.digit} (${pct(v.top)}).` };
  }
  if (mode === "free") return { face: "happy", say: "Everything's on the bench. Pick any digit, tap squares, or let the gradient push." };
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.ex) state.ex = set.ex;
  state.counts = [...ex().counts]; // every step starts from the writer's digit
  if (set.view) state.view = set.view;
  if (set.eps !== undefined) state.eps = Math.max(1, set.eps);
  if (set.diff !== undefined) state.diff = set.diff;
  state.assisted = false;
  state.event = null;
  state.fresh = [];
}

// ---------- the learner's hands ----------
function announce(text) { need("#announce").textContent = text; }

function tapSquare(s) {
  if (state.view !== "yours") { state.view = "yours"; state.counts = [...ex().counts]; }
  state.cursor = s;
  state.counts[s] = tap(state.counts[s], ex().counts[s]);
  state.event = "tap";
  state.fresh = judgeChallenge(state.progress, ex(), state.counts, record(), state.assisted);
  if (state.fresh.length) tour.save({ progress: state.progress });
  if (CHALLENGE.every((c) => state.progress[c.key]) && !tour.load().solved) tour.save({ solved: true, progress: state.progress });
  const v = verdict(state.counts, ex().digit);
  const c = state.counts[s];
  announce(`${where(s)}: ${c === 16 ? "full ink" : c === 0 ? "blank" : `back to ${c}`}. Reads ${v.guess}, ${pct(v.top)}.`);
  tour.draw();
}
function pick(key) {
  state.ex = key;
  state.counts = [...ex().counts];
  state.assisted = false;
  state.event = null;
  tour.draw();
}
function startOver() {
  state.counts = [...ex().counts];
  state.assisted = false;
  state.event = null;
  state.view = "yours";
  tour.draw();
}
function showFewest() {
  state.view = "yours";
  state.counts = [...ex().counts];
  for (const [s, v] of record().wrong.example.set) state.counts[s] = v;
  state.assisted = true;
  state.event = "assist";
  tour.draw();
}

// ---------- wiring ----------
function cellAt(evt) {
  const box = gridCanvas.getBoundingClientRect();
  const c = Math.floor(((evt.clientX - box.left) / box.width) * 8), r = Math.floor(((evt.clientY - box.top) / box.height) * 8);
  return c >= 0 && c < 8 && r >= 0 && r < 8 ? r * 8 + c : null;
}
gridCanvas.addEventListener("click", (evt) => { const s = cellAt(evt); if (s !== null) tapSquare(s); });
gridCanvas.addEventListener("keydown", (evt) => {
  const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 };
  if (evt.key in moves) {
    evt.preventDefault(); evt.stopPropagation();
    const c = state.cursor % 8, d = moves[evt.key];
    if ((d === -1 && c === 0) || (d === 1 && c === 7)) return;
    state.cursor = Math.max(0, Math.min(63, state.cursor + d));
    announce(`${where(state.cursor)}: ${state.counts[state.cursor]} of 16.`);
    render();
  } else if (evt.key === "Enter" || evt.key === " ") {
    evt.preventDefault();
    tapSquare(state.cursor);
  }
});
gridCanvas.addEventListener("focus", render);
gridCanvas.addEventListener("blur", render);
$$("[data-pick]").forEach((b) => b.addEventListener("click", () => pick(b.dataset.pick)));
$$('input[name="view"]').forEach((r) => r.addEventListener("change", () => {
  state.view = r.value;
  if (state.view === "yours") state.counts = [...ex().counts];
  state.event = "push";
  tour.draw();
}));
need("#eps").addEventListener("input", (e) => { state.eps = Number(e.target.value); state.view = "push"; state.event = "push"; tour.draw(); });
need("#show-diff").addEventListener("change", (e) => { state.diff = e.target.checked; tour.draw(); });
need("#show-numbers").addEventListener("change", (e) => { state.numbers = e.target.checked; tour.draw(); });
need("#start-over").addEventListener("click", startOver);
need("#show-fewest").addEventListener("click", showFewest);

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load().progress || {};
for (const c of CHALLENGE) if (saved[c.key] === true) state.progress[c.key] = true;
tour.start();
