// toy.js · the bench for "Dream a Little Dream": a pile of real handwriting in, dreams out.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3: caught or not, in words, after every dream. Angie's 14-year-old "can't tell when I've
//   won"; here the status said copy or new but never caught, and "A new 4: ticked." went only to
//   screen readers. #challenge-status (mirrored in the stage) now says caught, or the rule it missed.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (the reviews): three different new dreams of one digit, caught into slots; the gallery shows
//   each dream as judged, with its pile size; the tiles on one fixed scale; honest captions.
//
// Practical: the left canvas is the lesson pile (real digits, world.js), the right one is Siggy's
// latest dream. Study runs world.js's studier a few rounds per frame (rbm.js's learn(), CD-1), so
// the tiles of hidden-unit links change as you watch; Dream runs rbm.js's dream() from a numbered
// seed and plays some of its 200 turns, then judges the last picture (copy, nearly a copy, or new;
// and what Toy 1.9's reader makes of it). A preset never studies: only the learner's Study does,
// so every tick comes from a machine the learner trained.
//
// Philosophical: a dream you can replay is a dream you can check. The dream number is the toy's
// promise that nothing on screen is cherry-picked: the same machine and number, the same dream.

import { paintGrid } from "../../widgets/pixels/paint.js";
import { outlineCells } from "../../widgets/pixels/marks.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { seeded } from "../../widgets/fit/rng.js";
import { createTour } from "../../lib/tour.js";
import { create, hiddenGiven, pictureGiven } from "./rbm.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import {
  SIDE, N, HIDDEN, TURNS, COUNTS, DIGITS, LOOKS, NEW_MIN, COPY_MAX, GOAL, pileOf, studier, dreamOf, judgeDream,
  studySeed, newProgress, solvedCount, judgeChallenge, whyNot, round01,
} from "./world.js";

const blankDream = new Array(256).fill(0);

const KEY = "trcl-toys:rbm";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const n = (x) => x.toLocaleString("en-US");
const pct = (x) => (x >= 0.995 ? ">99%" : x < 0.005 ? "<1%" : `${Math.round(x * 100)}%`);

const state = {
  digit: 7, count: 30, pile: pileOf(7, 30),
  machine: null,      // the RBM: untrained until the learner presses Study
  studied: false,     // trained by the learner's own Study (presets never study)
  studyNo: 0,         // how many times this pile has been studied (each Study is its own seed)
  studying: null,     // the studier, while a Study is going
  dreamNo: 0,         // the last dream's number
  dream: null,        // { number, frames, shown, judged, again }
  dreaming: false,
  picked: 0,          // the lesson the hidden lights and "show me one" use
  cmp: null,          // the last "show me one": { v0, v1 }
  cmpNo: 0,
  gallery: [],        // the last few dreams: { number, p, judged, digit, studied }
  verdict: "",        // caught or not, for the last dream, in words (cleared by a new pile or Study)
  progress: newProgress(),
};

// ---------- the pieces ----------
const bench = need("[data-bench]");
const pileCanvas = need("#pile"), dreamCanvas = need("#dream");
const tiles = $$("[data-tile]");
const lights = $$("[data-light]");

function freshMachine() {
  // untrained: tiny random links, and square biases from how often each square is ink in the pile
  state.machine = create(state.pile, HIDDEN, seeded(studySeed(state.digit, state.count, 0)));
  state.studied = false;
  state.dream = null;
  state.cmp = null;
  state.verdict = "";
}
function setPile(digit, count) {
  stopAll();
  state.digit = digit; state.count = count;
  state.pile = pileOf(digit, count);
  state.studyNo = 0;
  state.picked = 0;
  freshMachine();
}

// ---------- drawing ----------
const layout = (count) => { const cols = Math.ceil(Math.sqrt(count)); return { cols, rows: Math.ceil(count / cols) }; };
const PILE_CELL = 3; // canvas pixels per square in the pile mosaic; CSS scales it
function paintPile() {
  const { cols, rows } = layout(state.count);
  const tile = SIDE * PILE_CELL, gap = 4;
  const W = cols * tile + (cols - 1) * gap, H = rows * tile + (rows - 1) * gap;
  if (pileCanvas.width !== W) pileCanvas.width = W;
  if (pileCanvas.height !== H) pileCanvas.height = H;
  const ctx = pileCanvas.getContext("2d");
  ctx.fillStyle = "#f5f1e8"; ctx.fillRect(0, 0, W, H);
  state.pile.forEach((v, k) => {
    const x0 = (k % cols) * (tile + gap), y0 = Math.floor(k / cols) * (tile + gap);
    ctx.fillStyle = "#fffdf8"; ctx.fillRect(x0, y0, tile, tile);
    ctx.fillStyle = "#4a0873";
    for (let i = 0; i < N; i++) if (v[i]) ctx.fillRect(x0 + (i % SIDE) * PILE_CELL, y0 + Math.floor(i / SIDE) * PILE_CELL, PILE_CELL, PILE_CELL);
    if (k === state.picked && state.count > 1) {
      ctx.strokeStyle = "#cf690f"; ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, y0 + 1, tile - 2, tile - 2);
    }
  });
  pileCanvas.setAttribute("aria-label", `The lesson pile: ${state.count} real handwritten ${state.digit}s. Lesson ${state.picked + 1} is picked.`);
}
const gridOf = (vals) => { const g = createGrid(SIDE, SIDE); g.v.set(vals); return g; };
// One fixed color scale for the tiles (full color at a link of ±TILE_MAX), so the tiny random
// links before studying really do look nearly blank, and you can watch them grow (the reviews).
const TILE_MAX = 0.6;
function paintTiles() {
  const W = state.machine.W;
  tiles.forEach((t, j) => {
    const g = createGrid(SIDE, SIDE);
    for (let i = 0; i < N; i++) g.v[i] = W[i][j];
    paintGrid($("canvas", t), g, { signed: true, max: TILE_MAX, gamma: 0.8, cell: 4, lines: false });
  });
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });

  paintPile();
  need("#pile-lab").textContent = `${state.count} real ${state.digit}s`;
  // the dream on the right: the frame being shown, as ink chances
  const d = state.dream;
  const shownP = d ? d.frames[d.shown] : new Array(N).fill(0);
  paintGrid(dreamCanvas, gridOf(shownP), { cell: 15 });
  dreamCanvas.setAttribute("aria-label", d ? `Siggy's dream number ${d.number}, turn ${d.shown + 1} of ${TURNS}.${d.judged ? " " + judgedWords(d.judged) : ""}` : "No dream yet.");
  need("#dream-lab").textContent = d ? `dream no. ${d.number}${state.dreaming ? `, turn ${d.shown + 1}` : ""}` : "no dream yet";

  // buttons and the status line
  const busy = Boolean(state.studying) || state.dreaming;
  need("#study").disabled = busy;
  need("#dream-btn").disabled = busy;
  need("#again").disabled = busy || !d;
  need("#study").textContent = state.studied ? "Study again" : "Study";
  const status = need("#status");
  if (state.studying) {
    const s = state.studying;
    status.textContent = `Studying: round ${s.done} of ${s.total} through the pile (${n(LOOKS)} looks in all)…`;
  } else if (state.dreaming) {
    status.textContent = "Dreaming…";
  } else if (d?.judged) {
    status.textContent = `${d.again ? `Dream no. ${d.number} again: the same dream. ${judgedWords(d.judged)}` : `Dream no. ${d.number}: ${judgedWords(d.judged, false)}`}${state.studied ? "" : " (She hasn't studied yet: this dream only knows how often each square is inky.)"}`;
  } else if (state.studied) {
    status.textContent = `Studied ${state.count} ${state.digit}s, ${n(LOOKS)} looks. Press Dream.`;
  } else {
    status.textContent = `Her pile: ${state.count} real ${state.digit}s. Press Study.`;
  }
  bench.dataset.kind = d?.judged ? d.judged.kind : "";

  // the hidden units, lit for the picked lesson
  const h = hiddenGiven(state.machine, state.pile[state.picked]);
  lights.forEach((el, j) => {
    el.style.setProperty("--a", h[j].toFixed(3));
    el.setAttribute("aria-label", `Hidden unit ${j + 1}: ${pct(h[j])} chance of switching on`);
  });
  const on = h.filter((x) => x > 0.5).length;
  need("#lights-cap").textContent = state.studied
    ? `Lesson ${state.picked + 1} of the pile: ${on} of ${HIDDEN} hidden units are more likely on than off.`
    : `Lesson ${state.picked + 1} of the pile. Before studying, every hidden unit sits near a coin toss, 50/50.`;

  // dream and compare, one lesson slowly
  const c = state.cmp;
  const blank = new Array(N).fill(0);
  paintGrid(need("#cmp-real"), gridOf(c ? c.v0 : blank), { cell: 8, lines: false });
  paintGrid(need("#cmp-dream"), gridOf(c ? c.v1 : blank), { cell: 8, lines: false });
  paintGrid(need("#cmp-diff"), gridOf(c ? c.v0.map((x, i) => x - c.v1[i]) : blank), { cell: 8, lines: false, signed: true, max: 1 });
  need("#cmp-cap").textContent = c
    ? `Lesson ${c.k + 1}. ${c.off} of 256 squares differ by more than half between the real ${state.digit} and the quick dream. Orange: ink the quick dream missed. Lilac: ink it added. Showing one changes nothing; studying makes these nudges, 3,000 times.`
    : "Press Show me one.";

  // the tiles
  paintTiles();
  need("#tiles-cap").textContent = state.studied
    ? `After studying ${state.count} ${state.digit}s. Full color is a link of ±${TILE_MAX} or more.`
    : `Before studying: the links are tiny and random (about ±0.01), so on this scale, where full color is ±${TILE_MAX}, the tiles are nearly blank.`;

  // the gallery
  const gal = need("#gallery");
  gal.textContent = "";
  state.gallery.forEach((g) => {
    const li = document.createElement("li");
    const cv = document.createElement("canvas");
    cv.className = "px-view";
    cv.setAttribute("aria-hidden", "true");
    paintGrid(cv, gridOf(g.v), { cell: 4, lines: false });
    const cap = document.createElement("span");
    cap.textContent = `no. ${g.number} · ${g.count} ${g.count === 1 ? "lesson" : "lessons"}${g.studied ? "" : ", unstudied"}: ${{ copy: "a copy", close: "nearly a copy", new: "new" }[g.judged.kind]}, reads ${g.judged.reads}${g.caught ? ", caught" : ""}`;
    li.dataset.kind = g.judged.kind;
    li.append(cv, cap);
    gal.append(li);
  });
  if (!state.gallery.length) { const li = document.createElement("li"); li.className = "none"; li.textContent = "No dreams yet."; gal.append(li); }

  // the lesson choosers
  $$("[data-digit]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.digit === state.digit)));
  $$('input[name="count"]').forEach((el) => { el.checked = +el.value === state.count; });

  // the tracker and the challenge
  const p = state.progress;
  const mine = p.caught[state.digit];
  need("#slot-digit").textContent = String(state.digit);
  $$("[data-slot]").forEach((el) => {
    const k = +el.dataset.slot;
    paintGrid($("canvas", el), gridOf(mine[k] || blankDream), { cell: 2, lines: false });
    el.dataset.done = String(Boolean(mine[k]));
    el.setAttribute("aria-label", mine[k] ? `Caught dream ${k + 1} of ${state.digit}s` : `Slot ${k + 1}: empty`);
  });
  $$("[data-row]").forEach((row) => {
    const k = +row.dataset.row, c = p.caught[k].length;
    row.dataset.done = String(c >= GOAL);
    $("[data-caught]", row).textContent = c ? `${c} of ${GOAL} different new ${k}s caught` : `no ${k}s caught yet`;
  });
  const got = solvedCount(p);
  need("#goal-count").textContent = `${mine.length} of ${GOAL}`;
  need("#challenge-status").textContent = got >= GOAL // once solved, the win line stays: the banner quoted it
    ? "Three different new dreams of one digit. Siggy is delighted: you've watched a machine learn handwriting well enough to dream it, more than one way."
    : state.verdict || `Best so far: ${got} of ${GOAL}. ${state.studied ? `Press Dream to catch a new ${state.digit}.` : "Press Study, then Dream."}`;
  bench.dataset.solved = String(got >= GOAL);
}

// Caught or not, in one sentence (24 Dec). Practical: from whyNot(), which walks judgeChallenge's
// rules in order. Philosophical: "not caught" alone is a shrug; the rule it missed is a next move.
function dreamVerdict(judged, picture, earned) {
  const d = state.digit, mine = state.progress.caught[d].length;
  if (earned) return `\u2713 Caught a new ${d}! ${mine} of ${GOAL}.${mine < GOAL ? ` Next: Dream again for a different ${d}.` : ""}`;
  const w = whyNot(state.progress, { judged, digit: d, own: state.studied, picture });
  const tail = ` ${mine} of ${GOAL} caught.`;
  if (!w) return "";
  if (w.why === "unstudied") return "Not caught: she hasn't studied, so this dream can't count. Press Study first.";
  if (w.why === "copy") return `Not caught: a copy of lesson ${w.closest + 1}. More lessons may help.${tail}`;
  if (w.why === "close") return `Not caught: nearly a copy, ${w.dist} squares from a lesson (new needs ${NEW_MIN}).${tail}`;
  if (w.why === "reads") return `Not caught: it's new, but the reader sees a ${w.reads}, not a ${d}.${tail}`;
  if (w.why === "near") return w.dist === 0 ? `Not caught: you already have this one. Press Dream for another.${tail}`
    : `Not caught: only ${w.dist} squares from a ${d} you caught (needs ${NEW_MIN}).${tail}`;
  return `You already have ${GOAL} different ${d}s.`;
}

function judgedWords(j, capital = true) {
  const kind = j.kind === "copy" ? `a copy of lesson ${j.closest + 1} (${j.dist} ${j.dist === 1 ? "square" : "squares"} different)`
    : j.kind === "close" ? `nearly a copy: ${j.dist} squares from lesson ${j.closest + 1}`
    : `new, ${j.dist} squares from the closest lesson`;
  return `${capital ? kind[0].toUpperCase() + kind.slice(1) : kind}. The digit reader reads it as ${j.reads} (${pct(j.share)} share).`;
}

// Siggy's face and words where they depend on the dreams.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const j = state.dream?.judged;
  const face = state.dream?.earned ? "blep" : j?.kind === "copy" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: solvedCount(state.progress) >= GOAL
      ? "Three different dreams! Try teaching me 10 lessons: am I copying, or dreaming? Somewhere in between, maybe."
      : "Everything's yours: pick a digit and a pile, study, dream. The tracker under the grids still counts.",
  };
}

// Caught dreams are saved as hex strings, 64 characters each, so they come back on the next visit.
const toHex = (v) => Array.from({ length: 64 }, (_, k) => parseInt(v.slice(4 * k, 4 * k + 4).join(""), 2).toString(16)).join("");
const fromHex = (h) => h.split("").flatMap((c) => parseInt(c, 16).toString(2).padStart(4, "0").split("").map(Number));
function saveProgress() { tour.save({ caught: state.progress.caught.map((list) => list.map(toHex)), ...(solvedCount(state.progress) >= GOAL ? { solved: true } : {}) }); }

// ---------- studying and dreaming ----------
let raf = 0;
function stopAll() { cancelAnimationFrame(raf); state.studying = null; state.dreaming = false; }

function startStudy() {
  stopAll();
  state.studyNo++;
  const s = studier(state.pile, studySeed(state.digit, state.count, state.studyNo));
  state.machine = s.machine;
  state.studied = false;
  state.dream = null;
  state.cmp = null;
  state.verdict = "";
  state.studying = s;
  const perFrame = reducedMotion ? s.total : Math.max(1, Math.ceil(s.total / 36));
  const tick = () => {
    s.next(perFrame);
    if (s.done >= s.total) {
      state.studying = null;
      state.studied = true;
      need("#announce").textContent = `Studied ${state.count} ${state.digit}s. Press Dream.`;
    }
    tour.draw();
    if (state.studying) raf = requestAnimationFrame(tick);
  };
  tour.draw();
  raf = requestAnimationFrame(tick);
}

// the turns to show while a dream comes out of the static: every one of the first ten, then every tenth
const SHOWN = [...Array(10).keys(), ...Array.from({ length: (TURNS - 10) / 10 }, (_, k) => 19 + 10 * k)];
function startDream(number, again = false) {
  stopAll();
  state.dreamNo = Math.max(state.dreamNo, number);
  const frames = dreamOf(state.machine, number);
  const judged = judgeDream(frames[frames.length - 1], state.pile);
  state.dream = { number, frames, shown: 0, judged: null, again };
  state.dreaming = true;
  let k = 0;
  const finish = () => {
    state.dreaming = false;
    state.dream.shown = TURNS - 1;
    state.dream.judged = judged;
    const picture = round01(frames[frames.length - 1]);
    const earned = state.studied && judgeChallenge(state.progress, { judged, digit: state.digit, own: state.studied, picture });
    state.dream.earned = earned;
    state.verdict = dreamVerdict(judged, picture, earned);
    if (!again) {
      state.gallery.unshift({ number, v: picture, judged, digit: state.digit, count: state.count, studied: state.studied, caught: earned });
      state.gallery = state.gallery.slice(0, 8);
    }
    if (earned) saveProgress();
    need("#announce").textContent = `Dream number ${number}. ${judgedWords(judged)}${earned ? ` A new ${state.digit}: ticked.` : ""}`;
    tour.draw();
  };
  if (reducedMotion) { finish(); return; }
  const tick = () => {
    state.dream.shown = SHOWN[k++];
    tour.draw();
    if (k < SHOWN.length) raf = requestAnimationFrame(() => setTimeout(tick, 28));
    else finish();
  };
  tour.draw();
  raf = requestAnimationFrame(tick);
}

function showOne() {
  state.cmpNo++;
  const rand = seeded(9000 + state.cmpNo);
  const k = state.picked;
  const v0 = state.pile[k];
  const hs = hiddenGiven(state.machine, v0).map((p) => (rand() < p ? 1 : 0));
  const v1 = pictureGiven(state.machine, hs);
  state.cmp = { k, v0, v1, off: v0.filter((x, i) => Math.abs(x - v1[i]) > 0.5).length };
  tour.draw();
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.digit !== undefined || set.count !== undefined) setPile(set.digit ?? state.digit, set.count ?? state.count);
  else stopAll();
}

// ---------- wiring ----------
need("#study").addEventListener("click", startStudy);
need("#dream-btn").addEventListener("click", () => startDream(state.dreamNo + 1));
need("#again").addEventListener("click", () => { if (state.dream) startDream(state.dream.number, true); });
need("#show-one").addEventListener("click", showOne);
$$("[data-digit]").forEach((b) => b.addEventListener("click", () => {
  setPile(+b.dataset.digit, state.count);
  if (tour.mode === "tour" && !["challenge", "handful"].includes(tour.step.id)) tour.leave();
  tour.draw();
  need("#announce").textContent = `A new pile: ${state.count} real ${state.digit}s. She hasn't studied them yet.`;
}));
$$('input[name="count"]').forEach((el) => el.addEventListener("change", () => {
  setPile(state.digit, +el.value);
  tour.draw();
  need("#announce").textContent = `A new pile: ${state.count} real ${state.digit}s. She hasn't studied them yet.`;
}));
// tap (or arrow-key) a lesson in the pile
function pickAt(e) {
  const r = pileCanvas.getBoundingClientRect();
  const { cols } = layout(state.count);
  const tile = r.width / cols;
  const k = Math.floor((e.clientY - r.top) / tile) * cols + Math.floor((e.clientX - r.left) / tile);
  if (k >= 0 && k < state.count) { state.picked = k; state.cmp = null; tour.draw(); }
}
pileCanvas.addEventListener("click", pickAt);
pileCanvas.addEventListener("keydown", (e) => {
  const { cols } = layout(state.count);
  const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
  if (d === undefined) return;
  e.preventDefault();
  state.picked = Math.max(0, Math.min(state.count - 1, state.picked + d));
  state.cmp = null;
  tour.draw();
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (Array.isArray(saved.caught) && saved.caught.length === 10) {
  state.progress.caught = saved.caught.map((list) => (Array.isArray(list) ? list.filter((h) => typeof h === "string" && /^[0-9a-f]{64}$/.test(h)).slice(0, GOAL).map(fromHex) : []));
}
freshMachine();
tour.start();
export { COPY_MAX, NEW_MIN, COUNTS, DIGITS };
