// toy.js · the bench for "Draw a Digit": a pad in, a reader's ten shares out.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): a digit is always picked (the first without a tick), so the first
//   drawing can already earn one; the pad says what to draw; its 4-by-4 lines show only when
//   they're the blocks really counted; switching sizing re-judges your drawing; pinning
//   mistakes is for the challenge and free play, not for the tour's deliberate edits.
//
// Practical: the pad (widgets/pixels/pad.js) holds the drawing; every change runs eye.js (size,
// centre, squint to 64 counts) and reader.js (the network), the same two files the page shows,
// then repaints: the 8 × 8 view, the sized 32 × 32 view, the shares, the hidden neurons, the
// tracker. A tick is judged when a stroke ends (world.js), never while the learner is mid-digit.
// Progress (ticks and pinned mistakes) is kept on this device through lib/tour.js.
//
// Philosophical: the learner should be able to follow one drawing all the way through: the ink
// they made, the box it was stretched into, the 64 numbers, the 32 hidden answers, the ten
// shares. Nothing the reader does is hidden from them; it's only small.

import { createPad } from "../../widgets/pixels/pad.js";
import { createBars } from "../../widgets/pixels/bars.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid, isBlank } from "../../widgets/pixels/grid.js";
import { bbox } from "../../widgets/pixels/resample.js";
import { createTour } from "../../lib/tour.js";
import { read } from "./reader.js";
import weights from "./reader-weights.json";
import { see, PEN, ERASER } from "./eye.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { DIGITS, MISREADS, MISTAKES_GOAL, MIN_INK, examplesOf, newProgress, judge, pin, ownDrawing, solvedCount, nextUnsolved } from "./world.js";
import { inkTotal } from "../../widgets/pixels/grid.js";

const KEY = "trcl-toys:digits";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const share = (x) => (x >= 0.995 ? ">99%" : x < 0.005 ? "<1%" : `${Math.round(x * 100)}%`);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  target: 0,          // the digit the learner is aiming for: always one, the first without a tick
  fit: true,          // size and centre the drawing before the reader looks
  shown: null,        // { kind: "example" | "misread", item } when a stranger's digit is on the pad
  misread: -1,        // which misread was shown last
  reading: null,      // the reader's latest answer, or null for a blank pad
  result: null,       // what the last finished stroke earned: "solved" | "again" | "miss" | null
  progress: newProgress(),
  last: DIGITS.map(() => null), // the latest reading of the learner's own drawing of each digit
};

// ---------- the pieces ----------
const bench = need("[data-bench]");
let quiet = false; // true while a tour step's presets are being applied
const pad = createPad(need("#pad"), {
  cols: 32, rows: 32, pen: PEN, eraser: ERASER, major: 4,
  onInput: (e) => { if (!quiet) onPad(e); },
});
const bars = createBars(need("#bars"), { labels: DIGITS.map(String), name: "share" });
const eyeMini = need("#eye-mini"), eyeBig = need("#eye-big"), sizedView = need("#sized");
const tiles = $$("[data-tile]");
const W1 = weights.layers[0].W;
// each hidden neuron's 64 pulls, painted once: they never change after training. One shared
// scale for all 32, so a neuron with tiny pulls (the quiet one) looks as empty as it is.
const W1max = Math.max(...W1.flat().map(Math.abs));
tiles.forEach((t, j) => {
  const g = createGrid(8, 8);
  g.v.set(W1[j]);
  paintGrid($("canvas", t), g, { signed: true, max: 0.7 * W1max, gamma: 0.7, cell: 8, lines: false });
});

// ---------- render: the drawing, through the eye and the reader, onto the bench ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  // the step's new thing goes first, right under Siggy's card, so nobody has to hunt for it
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  $$("[data-show]").forEach((el) => { el.hidden = !show.includes(el.dataset.show); });

  const blank = isBlank(pad.grid);
  const { sized, counts } = see(pad, state.fit);
  const r = blank ? null : read(counts);
  state.reading = r;
  const eye = createGrid(8, 8);
  eye.v.set(counts);
  paintGrid(eyeMini, eye, { max: 16, cell: 12 });
  paintGrid(eyeBig, eye, { max: 16, cell: 30, numbers: true });
  paintGrid(sizedView, sized, { cell: 8, major: 4 });
  // The pad's 4-by-4 lines are drawn only when they're the blocks the reader really counts:
  // sizing off, or a stranger's digit (already sized) on the pad. Otherwise the tidied copy in
  // Fig. 1 is what's counted, and the dashed box marks the part of the pad that gets stretched.
  const direct = !state.fit || Boolean(pad.base);
  pad.major = direct ? 4 : 0;
  pad.box((show.includes("eye") || show.includes("fit")) && !direct && !blank ? bbox(pad.grid) : null);
  need("#pad-hint").hidden = !blank;
  need("#hint-digit").textContent = String(state.target);
  need("#fit").checked = state.fit;
  need("#fit-state").textContent = pad.base
    ? "A stranger's digit was already sized by NIST's programs, so it goes straight to the reader."
    : state.fit
      ? "On: your strokes are redrawn with the same pen at one standard height, stretched to fill a box 32 squares tall and up to 20 wide (a thin digit like a 1 isn't widened more than twice as much as it's lengthened), centered, and their lines thinned or thickened to match the forms."
      : "Off: the reader counts the pad's own 4-by-4 blocks, the darker lines, exactly as your drawing sits.";
  need("#eye-from").textContent = pad.base
    ? "Left: a stranger's digit, as NIST's programs tidied it; nothing more is done to it."
    : state.fit
      ? "Left: the tidied copy of your drawing, which is what gets counted, with its 4-by-4 blocks marked."
      : "Left: your drawing exactly as it sits on the pad, with its 4-by-4 blocks marked.";
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });

  // the reading, in words (the text a screen reader hears) and as bars
  const own = ownDrawing(pad);
  const t = state.target;
  need("#guess").textContent = r ? String(r.guess) : "?";
  need("#guess-share").textContent = r ? `${share(r.shares[r.guess])} share` : "draw a digit";
  let note = "";
  if (r && state.shown) {
    const it = state.shown.item;
    const yours = state.shown.changed ? ", with your changes" : "";
    note = `A real ${it.digit} by someone it never met${yours}${r.guess === it.digit ? "." : ". It reads it wrong."}`;
  } else if (r && own) {
    note = state.result === "solved" && r.guess === t ? `Tick! That's your ${t}.`
      : r.guess === t ? `That's your ${t}.`
      : `Drawing a ${t}? It reads ${r.guess}.`;
  } else if (r && pad.strokes.some((s) => !s.erase) && inkTotal(pad.grid) < MIN_INK) {
    note = "Keep going: too little ink to count yet.";
  }
  need("#guess-note").textContent = note;
  if (r) bars.update(r.shares, { target: t ?? undefined }); else bars.clear();

  // the hidden layer: each tile glows with its neuron's answer
  const top = r ? Math.max(...r.hidden, 1e-9) : 1;
  let lit = 0;
  tiles.forEach((tile, j) => {
    const a = r ? r.hidden[j] / top : 0;
    if (r && r.hidden[j] > 0) lit++;
    tile.style.setProperty("--a", a.toFixed(3));
    tile.dataset.on = String(Boolean(r && r.hidden[j] > 0));
  });
  need("#lit").textContent = r ? `${lit} of ${tiles.length} hidden neurons are lit for this drawing.` : "Draw something to light them up.";

  // the tracker and the challenge rows
  const p = state.progress;
  $$("[data-pick]").forEach((b) => {
    const d = +b.dataset.pick;
    b.setAttribute("aria-pressed", String(d === t));
    b.dataset.solved = String(p.solved[d]);
    b.setAttribute("aria-label", `${d}${p.solved[d] ? ", read right" : ""}${d === t ? ", the digit to draw now" : ""}`);
  });
  const n = solvedCount(p);
  need("#goal-count").textContent = `${n} of 10`;
  $$("[data-digit-row]").forEach((row) => {
    const d = +row.dataset.digitRow;
    row.dataset.right = String(p.solved[d]);
    $("[data-check]", row).textContent = p.solved[d] ? "\u2713" : "\u00b7";
    $("[data-check]", row).setAttribute("aria-label", p.solved[d] ? "read right" : "not yet");
    const last = state.last[d];
    $("[data-last]", row).textContent = last === null ? "not drawn yet" : last.guess === d ? `read as ${d} (${share(last.share)})` : `last read as ${last.guess} (${share(last.share)})`;
  });
  const all = n === DIGITS.length;
  need("#challenge-status").textContent = all
    ? "All ten read right. Siggy is delighted: you can write for a machine."
    : `${n} of 10 read right so far.`;
  bench.dataset.solved = String(all);

  // after a stroke: the next step to offer
  const pinBtn = need("#pin"), nextBtn = need("#next-digit");
  const playing = tour.mode === "free" || tour.step.id === "challenge";
  const canPin = Boolean(playing && r && own && r.guess !== t);
  pinBtn.hidden = !canPin;
  if (canPin) pinBtn.textContent = `Pin this mistake: your ${t} read as ${r.guess}`;
  nextBtn.hidden = !(r && own && r.guess === t && p.solved[t] && !all);

  // the mistakes found
  need("#mistake-count").textContent = `${Math.min(p.mistakes.length, MISTAKES_GOAL)} of ${MISTAKES_GOAL}`;
  need("#mistake-list").innerHTML = p.mistakes.length
    ? p.mistakes.map((m) => `<li>Your <b>${m.drawn}</b> read as <b>${m.read}</b></li>`).join("")
    : "<li class=\"none\">None pinned yet.</li>";
  need("#mistake-status").textContent = p.mistakes.length >= MISTAKES_GOAL
    ? "Three caught. Every reader has blind spots; now you've seen a few of this one's."
    : "";
}

// Siggy's face and words where they depend on the drawing (lib/tour.js asks through card()).
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = state.result === "solved" ? "blep" : state.result === "miss" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  const all = solvedCount(state.progress) === DIGITS.length;
  return {
    face,
    say: all
      ? "All ten! Now try to fool it: pin three mistakes, or draw a cat and see what it makes of that."
      : "All of it's yours: draw, erase, load a stranger's digit, switch sizing off. Pick a digit under the pad to keep chasing ten ticks.",
  };
}

function saveProgress() {
  const p = state.progress;
  tour.save({ digits: p.solved, mistakes: p.mistakes, ...(solvedCount(p) === DIGITS.length ? { solved: true } : {}) });
}

// ---------- the pad's events ----------
function onPad(e) {
  if (e.type === "clear") state.shown = null;
  if ((e.type === "start" || e.type === "draw") && state.shown) state.shown.changed = true;
  if (e.type === "end" || e.type === "draw") {
    judgeNow();
  } else if (e.type === "clear") {
    state.result = null;
    need("#announce").textContent = "The pad is clear.";
  }
  tour.draw();
}

// Judge the learner's drawing as it stands: after a stroke, or after the sizing switch changes
// what the reader sees of the same drawing (it's still their drawing, so a tick is fair).
function judgeNow() {
  const r = isBlank(pad.grid) ? null : read(see(pad, state.fit).counts);
  state.result = r ? judge(state.progress, pad, state.target, r.guess) : null;
  if (r && ownDrawing(pad)) state.last[state.target] = { guess: r.guess, share: r.shares[r.guess] };
  if (state.result === "solved") saveProgress();
  if (r) need("#announce").textContent = `The reader reads it as ${r.guess}, a ${share(r.shares[r.guess])} share.${state.result === "solved" ? ` Your ${state.target} is ticked.` : ""}`;
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  quiet = true;
  if (set.clear) { pad.clear(); state.shown = null; }
  if (set.example) {
    const [digit, n] = set.example;
    const item = examplesOf(digit)[n];
    state.shown = { kind: "example", item };
    pad.load(item.grid);
  }
  if (set.fit !== undefined) state.fit = set.fit;
  if (set.target !== undefined) state.target = set.target === "next" ? nextUnsolved(state.progress) : set.target;
  state.result = null;
  quiet = false;
}

// ---------- wiring ----------
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; tour.draw(); }));
need("#undo").addEventListener("click", () => pad.undo());
need("#clear").addEventListener("click", () => pad.clear());
need("#fit").addEventListener("change", (e) => { state.fit = e.target.checked; judgeNow(); tour.draw(); });
$$("[data-pick]").forEach((b) => b.addEventListener("click", () => { state.target = +b.dataset.pick; state.result = null; tour.draw(); }));
$$("[data-example]").forEach((b) => b.addEventListener("click", () => {
  const list = examplesOf(+b.dataset.example);
  // alternate between the two examples of each digit
  const i = state.shown?.kind === "example" && state.shown.item.digit === +b.dataset.example ? (list.indexOf(state.shown.item) + 1) % list.length : 0;
  state.shown = { kind: "example", item: list[i] };
  pad.load(list[i].grid);
  state.result = null;
  tour.draw();
  need("#announce").textContent = `A real ${list[i].digit} from a stranger is on the pad. The reader reads it as ${state.reading?.guess}.`;
}));
need("#misread").addEventListener("click", () => {
  state.misread = (state.misread + 1) % MISREADS.length;
  const item = MISREADS[state.misread];
  state.shown = { kind: "misread", item };
  pad.load(item.grid);
  state.result = null;
  tour.draw();
  need("#announce").textContent = `A real ${item.digit} that the reader reads as ${state.reading?.guess}.`;
});
need("#pin").addEventListener("click", () => {
  if (pin(state.progress, pad, state.target, state.reading?.guess)) saveProgress();
  tour.draw();
  const k = state.progress.mistakes.length;
  need("#announce").textContent = `Pinned. ${k} ${k === 1 ? "mistake" : "mistakes"} caught.`;
});
need("#next-digit").addEventListener("click", () => {
  const p = state.progress;
  state.target = nextUnsolved(p, state.target);
  pad.clear();
  need("#pad").focus({ preventScroll: true });
});
$$("[data-choose]").forEach((b) => b.addEventListener("click", () => {
  state.target = +b.dataset.choose;
  if (tour.mode === "tour" && tour.step.id !== "challenge") tour.leave();
  pad.clear();
  bench.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
// bring back ticks and pinned mistakes from an earlier visit
const saved = tour.load();
if (Array.isArray(saved.digits) && saved.digits.length === 10) state.progress.solved = saved.digits.map(Boolean);
if (Array.isArray(saved.mistakes)) state.progress.mistakes = saved.mistakes.filter((m) => Number.isInteger(m?.drawn) && Number.isInteger(m?.read));
state.target = nextUnsolved(state.progress);
tour.start();
