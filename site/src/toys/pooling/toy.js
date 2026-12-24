// toy.js · the bench for "Pool It Down": a map in, a smaller map out, and a wiggle test.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: every slide gets an answer. Angie's 14-year-old "can't
//   tell when I've won"; here a slide that earned nothing (a diagonal, a repeat) got silence. Now
//   #challenge-status, mirrored in the stage on the new Your turn step, and Siggy's card say what
//   each slide earned, or why it isn't one of the three.)
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews): the captions count numbers (256, 64); a whole-window slide that pushes
//   ink off the edge says it moved the small map over, clipped, and why the challenge wants none
//   lost; "changed" is measured from the starting map, said.
//
// Practical: the picture is a pad (widgets/pixels/pad.js, 16 × 16, heavier lines on the pooling
// windows) showing the starting picture slid by (dx, dy). pool.js, the file the page shows, makes
// the small map; squares that differ from the small map before the slide get a dashed orange
// outline. Drawing on the picture makes the drawing the new start (the slide goes back to 0, 0).
// Tapping a square of the small map shows its window's numbers and what max or average made of
// them. Credit (world.js judge) needs a slide the learner made; progress is kept on this device.
//
// Philosophical: the wiggle test is a fair one only if the learner can see both sides of it at
// once: what the small map was, and what it is now. So the outlines mark every square that
// changed, and the count says how many.

import { createPad } from "../../widgets/pixels/pad.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid, toRows } from "../../widgets/pixels/grid.js";
import { createTour } from "../../lib/tour.js";
import { slideMap } from "./pool.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { SIZE, REACH, PICTURES, wiggle, judge, newProgress, doneCount, CHALLENGE, ink } from "./world.js";

const KEY = "trcl-toys:pooling";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const ORANGE = "#cf690f";
// Numbers exactly as they are when four decimals hold them (every value in these pictures, and
// every 2-by-2 average); otherwise "about", so a sum on screen never quietly disagrees with itself.
const num = (x) => {
  const r = Math.round(x * 10000) / 10000;
  const s = String(r);
  return Math.abs(r - x) < 1e-12 ? s : `about ${x.toFixed(4)}`;
};
const way = (dx, dy) => {
  const parts = [];
  if (dx) parts.push(`${Math.abs(dx)} ${dx > 0 ? "right" : "left"}`);
  if (dy) parts.push(`${Math.abs(dy)} ${dy > 0 ? "down" : "up"}`);
  return parts.length ? parts.join(" and ") : "not slid";
};

const state = {
  picture: "siggy",
  start: PICTURES.siggy.make(), // the picture before any slide (rows of 0..1)
  dx: 0, dy: 0,
  kind: "max", size: 2,
  mine: false,       // did the learner make the current slide?
  spot: [1, 2],      // the small map's square shown up close
  fresh: null,       // a challenge part earned just now, for Siggy's card
  progress: newProgress(),
};

const bench = need("[data-bench]");
let quiet = false;
const pad = createPad(need("#pad"), {
  cols: SIZE, rows: SIZE, pen: { radius: 0.55, soft: 0 }, eraser: { radius: 0.9, soft: 0 }, cursor: 0, major: 2,
  onInput: (e) => { if (!quiet) onPad(e); },
});
const smallCanvas = need("#small");
const gridOf = (rows) => { const g = createGrid(rows[0].length, rows.length); g.v = Float64Array.from(rows.flat()); return g; };

function showPicture() {
  quiet = true;
  const g = createGrid(SIZE, SIZE);
  g.v.set(slideMap(state.start, state.dx, state.dy).flat());
  pad.load(g);
  quiet = false;
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  $$("[data-show]").forEach((el) => { el.hidden = !show.includes(el.dataset.show); });

  const { size, kind, dx, dy } = state;
  const n = SIZE / size;
  const w = wiggle(state.start, dx, dy, size, kind);
  const now = slideMap(state.start, dx, dy);
  state.spot = [Math.min(state.spot[0], n - 1), Math.min(state.spot[1], n - 1)];
  const [sr, sc] = state.spot;

  // the small map: as wide on screen as the picture, so each square sits over its window
  const cell = Math.round(240 / n);
  const outline = [{ c0: sc, r0: sr, c1: sc, r1: sr, color: ORANGE, width: 3 }];
  if (dx || dy) w.pooled.forEach((row, r) => row.forEach((x, c) => {
    if (Math.abs(x - w.before[r][c]) > 1e-12 && !(r === sr && c === sc)) outline.push({ c0: c, r0: r, c1: c, r1: r, color: ORANGE, width: 2, dash: [5, 4] });
  }));
  paintGrid(smallCanvas, gridOf(w.pooled), { cell, max: 1, outline });
  smallCanvas.setAttribute("aria-label", `The small map, ${n} by ${n} squares, made by ${kind} pooling over ${size}-by-${size} windows.`);
  need("#small-cap").textContent = `${n} × ${n}`;
  need("#small-count").textContent = ` = ${n * n}`;
  pad.major = size;
  pad.box({ c0: sc * size, r0: sr * size, c1: sc * size + size - 1, r1: sr * size + size - 1 }, { color: ORANGE, dash: null, width: 3 });

  // the controls
  $$('input[name="kind"]').forEach((el) => { el.checked = el.value === kind; });
  $$('input[name="size"]').forEach((el) => { el.checked = +el.value === size; });
  $$('input[name="picture"]').forEach((el) => { el.checked = el.value === state.picture; });
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });
  need("#slid").textContent = `Slid: ${way(dx, dy)}`;
  $$("[data-slide]").forEach((b) => {
    const [x, y] = b.dataset.slide.split(",").map(Number);
    b.disabled = Math.abs(dx + x) > REACH || Math.abs(dy + y) > REACH;
  });
  need("#home").disabled = !dx && !dy;

  // one window, up close
  const vals = [];
  for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) vals.push(now[sr * size + i][sc * size + j]);
  const best = Math.max(...vals), avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const box = need("#win");
  box.style.gridTemplateColumns = `repeat(${size}, minmax(0, 1fr))`;
  box.innerHTML = vals.map((v) => `<span data-v="${v > 0}"${kind === "max" && v === best && best > 0 ? ' data-best="true"' : ""}>${num(v)}</span>`).join("");
  need("#win-where").textContent = `Square ${sr + 1}, ${sc + 1} of the small map comes from rows ${sr * size + 1} to ${sr * size + size} and columns ${sc * size + 1} to ${sc * size + size} of the picture.`;
  need("#win-result").textContent = kind === "max"
    ? `Max keeps the biggest: ${num(best)}. (The average would be ${num(avg)}.)`
    : `Average: ${vals.map(num).join(" + ")}, divided by ${vals.length}, is ${num(avg)}. (Max would keep ${num(best)}.)`;

  // the wiggle test
  const total = n * n;
  need("#wiggle-read").textContent = !dx && !dy
    ? "Not slid yet. Use the slide buttons under the picture."
    : `${w.lost ? "Some ink slid off the edge. " : ""}Compared with the starting map, ${w.changed} of the small map's ${total} squares changed${w.changed ? " (dashed outlines)" : ""}. Before pooling, ${w.pixels} of the picture's ${SIZE * SIZE} squares changed.`;
  need("#wiggle-verdict").textContent = !dx && !dy ? ""
    : w.moved ? "A whole window, straight: the small map is the old one moved over by exactly one square."
    : w.shifted ? "A whole window, straight: the small map moved over by one square, but some ink fell off the edge with it. For the challenge, find a whole-window slide that keeps all the ink."
    : Math.abs(dx) + Math.abs(dy) === 1 ? (w.changed === 0 ? `Forgiven: ${kind} pooling didn't notice this one-square slide.` : `Noticed: this one-square slide changed ${w.changed} of the small map's ${total} squares; the rest stayed the same.`)
    : "";

  // tracker and rows
  const p = state.progress;
  $$("[data-part]").forEach((el) => {
    const k = el.dataset.part;
    el.dataset.found = String(p[k]);
    el.setAttribute("aria-label", `${el.dataset.name}${p[k] ? ": found" : ": not yet"}`);
  });
  const got = doneCount(p);
  need("#goal-count").textContent = `${got} of ${CHALLENGE.length}`;
  $$("[data-part-row]").forEach((row) => {
    const k = row.dataset.partRow;
    row.dataset.right = String(p[k]);
    $("[data-check]", row).textContent = p[k] ? "\u2713" : "\u00b7";
    $("[data-check]", row).setAttribute("aria-label", p[k] ? "found" : "not yet");
  });
  const all = got === CHALLENGE.length;
  need("#challenge-status").textContent = all ? "All three found. Siggy has written it in her notebook: pooling forgives some wiggles, and you know which." : slideVerdict(w);
  bench.dataset.solved = String(all);
}

// ---------- the plain verdict for a slide (24 Dec) ----------
// Practical: from the same wiggle() numbers judge() uses (world.js), one sentence: what the slide
// earned, that it's one you already have, or which rule it missed. Philosophical: silence after a
// try reads as "wrong, and I won't say why"; even "not one of the three" points at the next try.
const NAME = { forgiven: "A slide it forgives", noticed: "A slide it notices", over: "A whole window" };
const NEXT = { forgiven: "a one-square slide it forgives", noticed: "a one-square slide it notices", over: "a whole-window slide, straight" };
function andNext() {
  const got = doneCount(state.progress), k = CHALLENGE.find((c) => !state.progress[c.key])?.key;
  return `${got} of ${CHALLENGE.length} found.${k ? ` Next: ${NEXT[k]}.` : ""}`;
}
function slideMiss(w) {
  const { dx, dy, size, kind } = state;
  const steps = Math.abs(dx) + Math.abs(dy);
  if (steps === 1) {
    if (kind !== "max") return "Average pooling doesn't count for these: switch to Max.";
    if (w.changed > 0) return `Noticed again: you have that one. ${andNext()}`;
    if (!w.lost) return `Forgiven again: you have that one. ${andNext()}`;
    return "Some ink slid off the edge, so it can't count as forgiven. Back to start and try another way.";
  }
  if (w.moved) return `A whole window again: you have that one. ${andNext()}`;
  if (w.shifted) return "The small map moved over, but ink fell off the edge. Back to start and try another direction.";
  // (the slide itself is named right above, "Slid: 1 right and 1 down"; two lines at most on a phone)
  return `Not one of the three: back to start, then 1 square or ${size} straight.`;
}
function slideVerdict(w) {
  if (state.fresh) return `\u2713 ${NAME[state.fresh]}! ${andNext()}`;
  if (!state.dx && !state.dy) return andNext();
  if (!state.mine) return `The tour's own slide doesn't count: press Back to start and slide it yourself. ${andNext()}`;
  if (ink(state.start) === 0) return "There's no ink to slide: pick a picture, or draw one.";
  return slideMiss(w);
}

function card({ mode, step }) {
  const playing = mode === "free" || ["wiggle", "whole", "forgive", "challenge"].includes(step.id);
  if (!playing) return {};
  const words = {
    forgiven: "Forgiven! The dot moved, and the small map didn't change at all: it stayed inside the same window, and the biggest number there is still 1.",
    noticed: "Noticed! That slide took the dot into a different window, so a different square of the small map holds the 1 now.",
    over: "Whole window, straight: the small map is exactly the old one, moved over by one square. Pooling doesn't forgive that, it just follows along.",
  };
  if (state.fresh) return { face: "blep", say: words[state.fresh] };
  // A slide that earned nothing still gets words (the audit: misses and repeats were silent).
  if ((state.dx || state.dy) && state.mine && ink(state.start) > 0) {
    return { face: "happy", say: slideMiss(wiggle(state.start, state.dx, state.dy, state.size, state.kind)) };
  }
  if (mode === "free") return { say: doneCount(state.progress) === CHALLENGE.length ? "All three! Try 4-by-4 windows, or average pooling, or draw two dots and see what pooling makes of them." : "All of it's yours: pictures, max or average, 2 or 4, the slide buttons. Draw on the picture to make your own." };
  return {};
}

function saveProgress() {
  const p = state.progress;
  tour.save({ parts: p, ...(doneCount(p) === CHALLENGE.length ? { solved: true } : {}) });
}

// ---------- the learner's changes ----------
function slideBy(x, y) {
  state.dx += x; state.dy += y;
  state.mine = true;
  showPicture();
  const fresh = judge(state.progress, state.start, state.dx, state.dy, state.size, state.kind, state.mine);
  state.fresh = fresh[0] ?? null;
  if (fresh.length) saveProgress();
  tour.draw();
  need("#announce").textContent = `${need("#slid").textContent}. ${need("#wiggle-read").textContent} ${need("#wiggle-verdict").textContent}`;
}
function setPicture(key) {
  state.picture = key;
  state.start = PICTURES[key].make();
  state.dx = 0; state.dy = 0; state.mine = false; state.fresh = null;
  showPicture();
}
function onPad(e) {
  // a drawing is the new start: the slide goes back to zero, counted from here
  if (e.type === "end" || e.type === "undo" || e.type === "clear") {
    state.start = toRows(pad.grid).map((row) => row.map((x) => x));
    state.dx = 0; state.dy = 0; state.mine = false; state.fresh = null;
    if (state.picture !== "draw" && e.type === "clear") state.picture = "draw";
  }
  tour.draw();
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.picture) setPicture(set.picture);
  else { state.dx = 0; state.dy = 0; state.mine = false; showPicture(); }
  if (set.kind) state.kind = set.kind;
  if (set.size) state.size = set.size;
  if (set.spot) state.spot = set.spot.slice();
  state.fresh = null;
}

// ---------- wiring ----------
$$("[data-slide]").forEach((b) => b.addEventListener("click", () => {
  const [x, y] = b.dataset.slide.split(",").map(Number);
  slideBy(x, y);
}));
need("#home").addEventListener("click", () => { state.dx = 0; state.dy = 0; state.mine = false; state.fresh = null; showPicture(); tour.draw(); need("#announce").textContent = "Back where it started."; });
$$('input[name="kind"]').forEach((el) => el.addEventListener("change", () => { state.kind = el.value; state.fresh = null; tour.draw(); }));
$$('input[name="size"]').forEach((el) => el.addEventListener("change", () => { state.size = +el.value; state.fresh = null; tour.draw(); }));
$$('input[name="picture"]').forEach((el) => el.addEventListener("change", () => { setPicture(el.value); tour.draw(); }));
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; tour.draw(); }));
need("#clear").addEventListener("click", () => pad.clear());
smallCanvas.addEventListener("click", (e) => {
  const rect = smallCanvas.getBoundingClientRect(), n = SIZE / state.size;
  state.spot = [Math.floor(((e.clientY - rect.top) / rect.height) * n), Math.floor(((e.clientX - rect.left) / rect.width) * n)];
  tour.draw();
});
smallCanvas.addEventListener("keydown", (e) => {
  const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
  if (!moves[e.key]) return;
  e.preventDefault();
  const n = SIZE / state.size;
  state.spot = [Math.max(0, Math.min(n - 1, state.spot[0] + moves[e.key][0])), Math.max(0, Math.min(n - 1, state.spot[1] + moves[e.key][1]))];
  tour.draw();
  need("#announce").textContent = `${need("#win-where").textContent} ${need("#win-result").textContent}`;
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.parts) for (const c of CHALLENGE) if (saved.parts[c.key] === true) state.progress[c.key] = true;
showPicture();
tour.start();
