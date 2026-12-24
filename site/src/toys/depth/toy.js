// toy.js · the bench for "Why Go Deep?": fold a line into a zigzag, then try to copy it wide.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
//
// Practical: one state object, one render(). Deep mode runs fold.js's stack (exact lines from
// pieces.js) and folds on screen; wide mode is eight pegs, each a neuron in one wide layer, with
// pulls solved in world.js so the line passes through the zigzag at each neuron's spot. The jiggle
// nudges every pull and mood of the stack (seeded, numbered) and re-counts the pieces exactly.
// "Your turn" ticks only after the learner's own tap (a peg, a target, Check), never from a tour
// preset, and progress stays on this device through lib/tour.js.
//
// Philosophical: the fold is the lesson, so the fold is shown happening: the top half really
// swings over the dashed line and the whole thing really stretches. A learner who has watched
// it twice can predict the third, and that prediction is what "depth" means here.

import { createTour } from "../../lib/tour.js";
import { census } from "./pieces.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createNet, createPlot, foldFrame, shareOf } from "./view.js";
import {
  CHALLENGE, MAX_FOLDS, PEGS, PEG_NAMES, GALLIVAN_FOLDS, deepCount, jiggledLine, judgeChallenge,
  judgeGuess, judgeWide, newProgress, wideNeeds, zigzag,
} from "./world.js";

const KEY = "trcl-toys:depth";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const n = (x) => x.toLocaleString("en-US");
const teethWord = (t) => `${n(t)} ${t === 1 ? "tooth" : "teeth"}`;
const piecesWord = (p) => `${n(p)} straight ${p === 1 ? "piece" : "pieces"}`;
// a gap that isn't 0 never prints as 0.00 (so "copied" is never claimed by rounding)
const gapText = (g) => (g === 0 ? "0" : g < 0.005 ? "under 0.005" : g.toFixed(2));

const state = {
  mode: "deep",
  folds: 0,
  target: 1,
  on: PEGS.map(() => false),
  jiggle: 0, // 0 = off; otherwise the jiggle's number (its seed)
  lastJiggle: 1,
  event: null, // what the learner just did, for Siggy's card
  fresh: [], // challenge ticks earned just now
  progress: newProgress(),
  guess: null, // the last judgeGuess() result
  moving: false, // a fold is being drawn
};

const plot = createPlot(need("#plot"));
const net = createNet(need("#net"));

// ---------- what's on the bench now ----------
function deepLine() {
  return state.jiggle ? jiggledLine(state.folds, state.jiggle) : zigzag(state.folds);
}
function now() {
  if (state.mode === "wide") {
    const r = judgeWide(state.on, state.target);
    return { kind: "wide", line: r.line, wide: r, c: census(r.line) };
  }
  const line = deepLine();
  return { kind: "deep", line, c: census(line), full: deepCount(state.folds) };
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  // a mode's own controls show only in that mode (the outside reviews: two modes' instructions at
  // once, with pegs that weren't there, confused more than they taught)
  const offMode = { wide: state.mode !== "wide", fold: state.mode !== "deep", jiggle: state.mode !== "deep" };
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group) || Boolean(offMode[g.dataset.group]); });
  const bench = need("[data-bench]");
  bench.dataset.view = state.mode;
  bench.dataset.jiggled = String(state.mode === "deep" && state.jiggle > 0);

  need("#pegs").hidden = state.mode !== "wide";
  $$('input[name="mode"]').forEach((r) => { r.checked = r.value === state.mode; });
  $$('input[name="target"]').forEach((r) => { r.checked = Number(r.value) === state.target; });
  need("#fold").disabled = state.folds >= MAX_FOLDS || state.moving;
  need("#unfold").disabled = state.folds <= 0 || state.moving;
  need("#folds-out").textContent = String(state.folds);
  need("#jiggle").checked = state.jiggle > 0;
  need("#rejiggle").disabled = !state.jiggle;
  need("#jiggle-no").textContent = state.jiggle ? `jiggle no. ${state.jiggle}` : "off";

  const s = now();
  if (!state.moving) {
    if (s.kind === "deep") {
      plot.draw({ main: s.line, ghost: state.jiggle ? zigzag(state.folds) : null, crease: !state.jiggle && state.folds < MAX_FOLDS, creaseAt: s.c.corner, fit: state.jiggle > 0 });
    } else {
      plot.draw({ main: s.line, faint: zigzag(state.target), creaseAt: s.c.corner });
    }
  }
  net.draw({ mode: state.mode, folds: state.folds, on: state.on });

  // the readout under the graph: every number from census() or the bill
  const neurons = s.kind === "deep" ? 2 * state.folds : s.wide.count;
  need("#r-mode").textContent = s.kind === "deep" ? `Stacked · ${state.folds} ${state.folds === 1 ? "fold" : "folds"}${state.jiggle ? ` · jiggle no. ${state.jiggle}` : ""}` : `One wide layer · copying ${teethWord(2 ** (state.target - 1))}`;
  need("#r-neurons").textContent = n(neurons);
  need("#r-pieces").textContent = n(s.c.pieces);
  need("#r-corners").textContent = n(s.c.corners);
  need("#r-teeth").textContent = n(s.c.teeth);
  need("#u-neurons").textContent = neurons === 1 ? "neuron" : "neurons";
  need("#u-pieces").textContent = s.c.pieces === 1 ? "piece" : "pieces";
  need("#u-corners").textContent = s.c.corners === 1 ? "corner" : "corners";
  need("#u-teeth").textContent = s.c.teeth === 1 ? "tooth" : "teeth";
  const verdict = need("#r-verdict");
  if (s.kind === "wide") {
    const w = s.wide;
    verdict.dataset.ok = String(w.copied);
    verdict.textContent = w.count === 0 ? "No neurons on yet: tap a peg."
      : w.copied ? `Copied, with ${w.count} ${w.count === 1 ? "neuron" : "neurons"}${w.idle.length ? ` (${w.idle.length} bend nothing)` : ""}.`
      : `Not copied yet: the biggest gap is ${gapText(w.miss)}.`;
  } else {
    verdict.dataset.ok = "";
    verdict.textContent = state.jiggle
      ? `The exact stack has ${piecesWord(s.full.pieces)}; this jiggle left ${n(s.c.pieces)}.`
      : s.c.corners === 0 ? "No creases on the strip yet: it's flat." : `Crease marks on the strip: ${n(s.c.corners)}, one at every corner.`;
  }
  need("#plot").setAttribute("aria-label", plotLabel(s));

  // the pegs
  const w = s.kind === "wide" ? s.wide : null;
  $$("[data-peg]").forEach((b) => {
    const j = Number(b.dataset.peg);
    b.setAttribute("aria-pressed", String(state.on[j]));
    const idle = w && w.idle.includes(j);
    b.dataset.idle = String(Boolean(idle));
    b.setAttribute("aria-label", `Neuron at ${PEG_NAMES[j]}: ${state.on[j] ? (idle ? "on, but its pull came out 0" : "on") : "off"}`);
  });

  // the bill
  $$("[data-bill-row]").forEach((tr) => { tr.dataset.here = String(state.mode === "deep" && Number(tr.dataset.billRow) === state.folds); });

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
    ? `All three. A wide layer pays a neuron for every straight piece; a stack pays two per fold. At ${GALLIVAN_FOLDS} folds that's ${n(wideNeeds(GALLIVAN_FOLDS))} against ${2 * GALLIVAN_FOLDS}.`
    : `${done} of ${CHALLENGE.length} done so far.`;
  bench.dataset.solved = String(done === CHALLENGE.length);
  const g = state.guess;
  need("#guess-out").textContent = g ? guessText(g) : "";
  need("#guess-out").dataset.ok = g ? String(g.ok) : "";
}

function plotLabel(s) {
  if (s.kind === "wide") {
    return `One wide layer with ${s.wide.count} neurons, against a dashed ${teethWord(2 ** (state.target - 1))} zigzag. Its line has ${piecesWord(s.c.pieces)}. ${s.wide.copied ? "It matches the zigzag exactly." : `Biggest gap from the zigzag: ${gapText(s.wide.miss)}.`}`;
  }
  if (state.folds === 0) return "A straight line from 0 up to 1: the answer is the spot itself.";
  return `${state.jiggle ? "A jiggled" : "A"} zigzag with ${teethWord(s.c.teeth)} and ${piecesWord(s.c.pieces)}, made by ${state.folds} ${state.folds === 1 ? "fold" : "folds"} of 2 neurons each.`;
}

function guessText(g) {
  const full = wideNeeds(GALLIVAN_FOLDS);
  return {
    right: `Yes: ${n(full)} straight pieces, so ${n(full)} neurons side by side (one per corner, ${n(full - 1)}, plus the one at 0 that starts the climb). The stack needs ${2 * GALLIVAN_FOLDS}.`,
    corners: `So close. That's one neuron per corner. Remember the peg at 0? A wide layer needs one more to start the climb.`,
    deep: `That's the stack's bill: 2 neurons a fold. One wide layer pays far more.`,
    teeth: `That's how many teeth. A wide layer pays for every straight piece, and each tooth has two.`,
    folds: `That's the number of folds. How many straight pieces do 12 folds make? Each fold doubles them.`,
    low: `Too few. Each fold doubles the straight pieces, and one wide layer needs a neuron for each.`,
    high: `Too many. Each fold doubles the straight pieces, and one wide layer needs a neuron for each.`,
    empty: "Type a number first.",
  }[g.kind];
}

// ---------- Siggy's card, after the learner does something ----------
function card({ mode, step }) {
  const ev = state.event;
  if (!ev) return mode === "free" ? { face: "happy", say: "Everything's on the bench: fold, spread out, jiggle, and read the bill." } : {};
  const s = now();
  if (ev === "fold" && s.kind === "deep") {
    if (mode === "tour" && step.id === "double" && s.c.teeth === 16) return { face: "amazed", say: `Sixteen teeth, for ${2 * state.folds} neurons! One more fold would make 32, for just two more.` };
    if (mode === "tour" && step.id === "paper" && state.folds === 3) return { face: "amazed", say: `Three folds: ${n(s.c.corners)} corners, and ${n(s.c.corners)} creases on the strip, every eighth of the way along. Just like real paper.` };
    if (mode === "tour" && step.id === "bill" && state.folds === MAX_FOLDS) return { face: "amazed", say: `Ten folds: ${n(s.c.teeth)} teeth for 20 neurons. One wide layer would need ${n(wideNeeds(MAX_FOLDS))}.` };
    if (mode === "tour") return {}; // the step's own words stay; the counts are under the graph
    if (state.folds === 0) return { face: "happy", say: "Back to one straight piece." };
    return { face: state.folds >= 6 ? "amazed" : "blep", say: `${state.folds} ${state.folds === 1 ? "fold" : "folds"}: ${teethWord(s.c.teeth)}, ${piecesWord(s.c.pieces)}, for ${2 * state.folds} neurons.` };
  }
  if (ev === "jiggle" && s.kind === "deep") {
    const full = deepCount(state.folds).pieces;
    if (!state.jiggle) return { face: "happy", say: `No jiggle: back to exactly ${piecesWord(full)}.` };
    const kept = s.c.pieces;
    return {
      face: kept >= full ? "amazed" : kept <= 2 ? "puzzled" : "puzzled",
      say: kept >= full
        ? `Jiggle no. ${state.jiggle}: ${n(kept)} pieces, no fewer than the exact ${n(full)}. A rare one! Look how lopsided the teeth are, though.`
        : kept <= 2
          ? `Jiggle no. ${state.jiggle}: just ${piecesWord(kept)}. A neuron early in the stack went quiet for the whole strip, and every layer after it had nothing to fold.`
          : `Jiggle no. ${state.jiggle}: ${n(kept)} pieces of the exact ${n(full)}.`,
    };
  }
  if (ev === "peg" && s.kind === "wide") {
    const w = s.wide;
    if (state.fresh.includes("lean")) return { face: "blep", say: `Copied with exactly ${wideNeeds(2)}, no spares. My stack needs 4 for two teeth too: a tie, so far.` };
    if (state.fresh.includes("four")) return { face: "amazed", say: `All ${w.count} pegs! For 4 teeth one wide layer needs ${w.count} neurons, and my stack needs 6. The gap grows with every fold.` };
    if (w.count === 0) return { face: "puzzled", say: "No neurons on: every neuron is asleep, so the line lies flat at 0." };
    if (w.flatStart) return { face: "puzzled", say: "See the flat start? Before the first neuron's spot, every neuron answers 0, so the line can't climb. Something has to wake up at 0." };
    if (w.count === 1) return { face: "puzzled", say: "One neuron bends once and then runs straight, and my line has to end where the zigzag ends, at 0. So one neuron alone can't climb at all. Switch on a second." };
    if (w.copied && w.idle.length) return { face: "happy", say: `Copied! But ${w.idle.length === 1 ? "one neuron sits" : `${w.idle.length} neurons sit`} on a straight stretch, with a pull of 0: ${w.idle.length === 1 ? "it bends" : "they bend"} nothing. Can you copy it with fewer?` };
    if (w.copied) return { face: "blep", say: `Copied, with ${w.count} neurons, one for every straight piece.` };
    return { face: "happy", say: `Not yet: the biggest gap from the dashed line is ${gapText(w.miss)}. Where does the zigzag turn a corner that my line doesn't?` };
  }
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.mode) state.mode = set.mode;
  if (set.folds !== undefined) state.folds = set.folds;
  if (set.target !== undefined) state.target = set.target;
  if (set.on) state.on = [...set.on];
  if (set.jiggle !== undefined) { state.jiggle = set.jiggle; if (set.jiggle) state.lastJiggle = set.jiggle; }
  state.event = null;
  state.fresh = [];
}

// ---------- the learner's hands ----------
function announce(text) { need("#announce").textContent = text; }

function fold(dir) {
  if (state.moving) return;
  const before = state.folds;
  const after = Math.max(0, Math.min(MAX_FOLDS, before + dir));
  if (after === before) return;
  state.mode = "deep";
  state.event = "fold";
  const from = zigzag(before);
  state.folds = after;
  const s = now();
  announce(`${after} ${after === 1 ? "fold" : "folds"}: ${teethWord(s.c.teeth)}, ${piecesWord(s.c.pieces)}, ${2 * after} neurons.`);
  if (dir > 0 && !state.jiggle && !reducedMotion()) { animateFold(from); return; }
  tour.draw();
}

// The fold, drawn as it happens: the top half swings over the dashed line, then it all stretches.
function animateFold(from) {
  state.moving = true;
  tour.draw();
  const T = 1100, t0 = performance.now();
  const frame = (t) => {
    const s = Math.min(1, (t - t0) / T);
    const ease = s < 0.5 ? 2 * s * s : 1 - 2 * (1 - s) * (1 - s);
    plot.draw({ main: foldFrame(from, ease), crease: true, creaseAt: census(from).corner });
    if (s < 1) requestAnimationFrame(frame);
    else { state.moving = false; tour.draw(); }
  };
  requestAnimationFrame(frame);
}

function setMode(mode) {
  state.mode = mode;
  state.event = null;
  tour.draw();
}

function togglePeg(j) {
  state.mode = "wide";
  state.on[j] = !state.on[j];
  learnerWide();
}
function learnerWide() {
  state.event = "peg";
  const { result, fresh } = judgeChallenge(state.progress, state.on, state.target);
  state.fresh = fresh;
  if (fresh.length) tour.save({ progress: state.progress });
  announce(result.count === 0 ? "No neurons on." : result.copied ? `Copied with ${result.count} neurons.` : `Not copied yet: biggest gap ${gapText(result.miss)}.`);
  saveSolved();
  tour.draw();
}
function saveSolved() {
  if (CHALLENGE.every((c) => state.progress[c.key]) && !tour.load().solved) tour.save({ solved: true, progress: state.progress });
}

function setJiggle(on) {
  state.mode = "deep";
  state.jiggle = on ? state.lastJiggle : 0;
  state.event = "jiggle";
  tour.draw();
}
function newJiggle() {
  if (!state.jiggle) return;
  state.jiggle = state.lastJiggle = state.jiggle + 1;
  state.event = "jiggle";
  const s = now();
  announce(`Jiggle no. ${state.jiggle}: ${n(s.c.pieces)} straight pieces.`);
  tour.draw();
}

// ---------- wiring ----------
need("#fold").addEventListener("click", () => fold(+1));
need("#unfold").addEventListener("click", () => fold(-1));
$$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => setMode(r.value)));
$$('input[name="target"]').forEach((r) => r.addEventListener("change", () => { state.target = Number(r.value); state.mode = "wide"; learnerWide(); }));
$$("[data-peg]").forEach((b) => b.addEventListener("click", () => togglePeg(Number(b.dataset.peg))));
need("#clear-pegs").addEventListener("click", () => { state.on = PEGS.map(() => false); learnerWide(); });
need("#jiggle").addEventListener("change", (e) => setJiggle(e.target.checked));
need("#rejiggle").addEventListener("click", newJiggle);
// a tap on the graph in wide mode switches the nearest peg (the pegs themselves are the buttons)
need("#plot").addEventListener("click", (e) => {
  if (state.mode !== "wide") return;
  const box = need("#plot").getBoundingClientRect();
  const share = (e.clientX - box.left) / box.width;
  let best = 0;
  PEGS.forEach((x, j) => { if (Math.abs(shareOf(x) - share) < Math.abs(shareOf(PEGS[best]) - share)) best = j; });
  if (Math.abs(shareOf(PEGS[best]) - share) < (shareOf(1 / 8) - shareOf(0)) / 2) togglePeg(best);
});
need("#guess-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.guess = judgeGuess(need("#guess").value);
  if (state.guess.ok && !state.progress.guess) { state.progress.guess = true; tour.save({ progress: state.progress }); }
  saveSolved();
  tour.draw();
});
// the pegs sit under their spots on the graph, whatever its width
$$("[data-peg]").forEach((b) => { b.style.left = `${(shareOf(PEGS[Number(b.dataset.peg)]) * 100).toFixed(3)}%`; });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load().progress || {};
for (const c of CHALLENGE) if (saved[c.key] === true) state.progress[c.key] = true;
tour.start();
