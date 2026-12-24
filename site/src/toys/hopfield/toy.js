// toy.js · the bench for "Siggy Remembers": a cue you spoil, a memory that settles.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3: right or not, in words, after every Remember and every shelf change. Angie's 14-year-old
//   "can't tell when I've won"; here a too-easy cue got the same green "She remembered…" as a real
//   rebuild, and the ticked words went only to screen readers. #challenge-status (mirrored in the
//   stage) now says what each try earned or what it lacked, and a short cue says the rule it missed.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2: the pad starts with the tool the page shows (the eraser); Remember disables itself at once;
//   votes and links shown divided by 100 (the code keeps whole numbers, GPT's review).
//
// Practical: the left grid is the pad (widgets/pixels/pad.js), the cue the learner makes; the
// right grid is Siggy's memory, which starts as a copy of the cue and changes one square at a time
// when she remembers (world.js's recaller, which makes the same visits as hopfield.js's settle).
// Every change to the cue or the shelf resets her memory to the cue. A recall is judged when it
// finishes (world.js), never mid-way; credit needs a cue or a shelf the learner changed.
// The votes map shows, for one square, every other square's vote (link times state) or its links.
//
// Philosophical: the picture on the right is never drawn by us. Each square there is the sign of
// a sum the learner can read on the map. If the memory gets something wrong, it does so in plain
// sight, one square at a time.

import { createPad } from "../../widgets/pixels/pad.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { outlineCells } from "../../widgets/pixels/marks.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { toSpins, fromSpins, differ } from "../../widgets/pixels/codes.js";
import { flip } from "../../widgets/pixels/smudge.js";
import { seeded } from "../../widgets/fit/rng.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import {
  N, SIDE, PICTURES, byKey, DEFAULT_STORED, weightsFor, recaller, allAtOnce, holdsStill, nameState,
  energy, vote, newProgress, solvedCount, judgeRecall, judgeStore, REBUILD_MIN,
} from "./world.js";

const KEY = "trcl-toys:hopfield";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (x, d = 1) => (x < 0 ? "\u2212" : x > 0 ? "+" : "") + Math.abs(x).toFixed(d);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PEN = { radius: 0.45, soft: 0 }, ERASER = { radius: 1, soft: 0 };
const CELL = 24; // pixels per square on the memory and map canvases (CSS scales them)
const where = (i) => `row ${Math.floor(i / SIDE) + 1}, column ${(i % SIDE) + 1}`;

const state = {
  stored: [...DEFAULT_STORED],
  w: weightsFor(DEFAULT_STORED),
  mem: null,          // her memory, ±1 × 100
  from: null,         // the stored picture the cue began as, or null
  own: false,         // has the learner changed the cue since the last tour preset?
  ownStore: false,    // has the learner changed the shelf since the last tour preset?
  seed: 1,            // the visiting order's seed for the next recall
  recall: null,       // the stepping recall, while one is going
  running: false,     // animating a Remember
  trace: [],          // energy after each visit (or each all-at-once step)
  flips: 0,
  at: -1,             // the square being visited right now
  picked: 44,         // the square the map describes when nothing is being visited
  result: null,       // { kind, key, off, cueOff, earned }
  verdict: "",        // what the last Remember or shelf change earned or lacked, in words
  order: "one",       // "one" at a time, or "all" at once
  map: "votes",
  progress: newProgress(),
};

// ---------- the pieces ----------
const bench = need("[data-bench]");
let quiet = false; // true while a tour preset is being applied
const pad = createPad(need("#cue"), {
  cols: SIDE, rows: SIDE, pen: PEN, eraser: ERASER,
  onInput: (e) => { if (!quiet) onPad(e); },
});
// The tool the page shows as chosen is the tool the pad uses (the eraser first: step 1 asks to rub out).
pad.mode = $("[data-tool]:checked")?.value || "eraser";
const memCanvas = need("#mem"), mapCanvas = need("#map");
const cueSpins = () => toSpins(pad.grid);
const gridOf = (s) => fromSpins(s, SIDE);

function resetMemory() {
  stopRun();
  state.mem = cueSpins();
  state.recall = null;
  state.trace = [energy(state.w, state.mem)];
  state.flips = 0;
  state.at = -1;
  state.result = null;
  state.verdict = "";
}

// ---------- remembering ----------
function startRecall() {
  if (state.order === "one") state.recall = recaller(state.w, state.mem, state.seed);
  else state.recall = { done: false, history: [state.mem.join("")], steps: 0 };
}

/** One visit (one at a time) or one step (all at once). Returns false when there's nothing left. */
function advance() {
  if (!state.recall) startRecall();
  const r = state.recall;
  if (r.done) return false;
  if (state.order === "one") {
    const v = r.next();
    if (!v) return false;
    state.at = v.i;
    if (v.changed) state.flips++;
    state.trace.push(v.energy);
    if (r.done) finish();
    return true;
  }
  // all at once: every square follows the votes of the old picture together
  const next = allAtOnce(state.w, state.mem);
  const changed = differ(next, state.mem);
  state.mem.splice(0, N, ...next);
  state.flips += changed;
  state.trace.push(energy(state.w, state.mem));
  state.at = -1;
  r.steps++;
  const key = state.mem.join("");
  const cycle = r.history.length >= 2 && r.history[r.history.length - 2] === key && changed > 0;
  r.history.push(key);
  if (changed === 0 || cycle || r.steps >= 30) { r.done = true; r.cycle = cycle; finish(); }
  return true;
}

function finish() {
  const cue = cueSpins();
  const named = nameState(state.mem, state.stored);
  const cueOff = state.from ? differ(cue, byKey(state.from).spins) : null;
  const flicker = state.recall?.cycle;
  const earned = flicker ? null : judgeRecall(state.progress, { cue, end: state.mem, from: state.from, own: state.own, storedKeys: state.stored });
  state.result = { ...named, cueOff, earned, flicker };
  state.at = -1;
  if (earned) saveProgress();
  state.verdict = recallVerdict(state.result);
  need("#announce").textContent = resultWords(state.result) + (earned ? " " + earnedWords(earned) : "");
}

let raf = 0;
function run() {
  if (state.running) return;
  if (state.recall?.done) resetMemory();
  state.running = true;
  if (reducedMotion) {
    while (advance()) { /* straight to the end: no animation asked for */ }
    state.running = false;
    tour.draw();
    return;
  }
  tour.draw(); // Remember and Step are disabled from the first moment, not the first frame
  const perFrame = state.order === "one" ? 3 : 1;
  let last = 0;
  const tick = (t) => {
    if (!state.running) return;
    // all at once moves every square together, so it goes slowly enough to see each step
    if (state.order === "all" && t - last < 380) { raf = requestAnimationFrame(tick); return; }
    last = t;
    let more = true;
    for (let k = 0; k < perFrame && more; k++) more = advance();
    tour.draw();
    if (more && !state.recall.done) raf = requestAnimationFrame(tick);
    else { state.running = false; tour.draw(); }
  };
  raf = requestAnimationFrame(tick);
}
function stopRun() { state.running = false; cancelAnimationFrame(raf); }

// ---------- words ----------
const nameOf = (k) => byKey(k).name;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function resultWords(r) {
  if (!r) return "";
  if (r.flicker) return "Everyone at once: her memory flickers between two pictures and never settles.";
  if (r.kind === "memory") {
    // On the challenge, a cue too tidy to count says so here too, not only in the line below.
    const short = isShort(r);
    return `She remembered ${nameOf(r.key)}.${r.cueOff ? ` Your cue had ${short ? "only " : ""}${r.cueOff} squares wrong${short ? `; the challenge needs ${REBUILD_MIN}` : ""}.` : ""}`;
  }
  if (r.kind === "negative") return `${cap(nameOf(r.key))}, inside out: ink and paper swapped. Storing a picture stores its negative too.`;
  return `A ghost: a resting place that isn't one of her pictures. Closest: ${nameOf(r.key)}${r.negativeSide ? " inside out" : ""}, ${r.off} squares off.`;
}
const earnedWords = (k) => ({ rebuilt: "Rebuilt from a badly smudged cue: ticked.", ghost: "A ghost caught: ticked.", overfilled: "Overfilled: ticked." })[k];
const onChallenge = () => tour.mode === "free" || tour.step.id === "challenge";
// A rebuild of the very picture the cue began as, from a cue with fewer squares wrong than the rule asks.
const isShort = (r) => onChallenge() && r.kind === "memory" && state.from && r.key === state.from && r.cueOff < REBUILD_MIN;

// The plain verdict after each try (24 Dec). Practical: built from the same result finish() and
// judgeStore() computed, so it never claims more than the tracker does. Philosophical: a try that
// earns nothing still deserves an answer, and the answer should point at the next try.
const PART = { rebuilt: "Rebuilt from a badly smudged cue", ghost: "A ghost caught", overfilled: "Overfilled" };
const NEXT = {
  rebuilt: `rebuild a picture from a cue ${REBUILD_MIN}+ squares wrong`,
  ghost: "catch her settling on a ghost (try Static)",
  overfilled: "store pictures till one won't hold still",
};
const found = () => solvedCount(state.progress);
const andNext = () => {
  const k = ["rebuilt", "ghost", "overfilled"].find((x) => !state.progress[x]);
  return `${found()} of 3 found.${k ? ` Next: ${NEXT[k]}.` : ""}`;
};
function recallVerdict(r) {
  if (r.earned) return `\u2713 ${PART[r.earned]}! ${andNext()}`;
  if (!state.own) return "That was the tour's own cue, so it doesn't count: spoil it yourself, then press Remember.";
  if (r.flicker) return `Not yet: her memory flickered and never settled, so it can't count. ${found()} of 3 found.`;
  if (r.kind === "ghost") return `A ghost again: you have that one. ${andNext()}`;
  if (r.kind === "negative") return `Not a ghost: that's ${nameOf(r.key)} inside out (a stored picture's negative). ${found()} of 3 found.`;
  if (state.from && r.key === state.from) {
    if (r.cueOff >= REBUILD_MIN) return `Rebuilt again: you have that one. ${andNext()}`;
    return r.cueOff
      ? `Not yet: your cue had only ${r.cueOff} squares wrong, and a rebuild needs ${REBUILD_MIN}. Rub out more. ${found()} of 3 found.`
      : `Not yet: your cue was unspoiled, and a rebuild needs ${REBUILD_MIN} squares wrong. Rub some out. ${found()} of 3 found.`;
  }
  return `She settled on ${nameOf(r.key)}, one of her own pictures: not a ghost. ${found()} of 3 found.`;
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

  // her memory, with the square being asked outlined in orange
  paintGrid(memCanvas, gridOf(state.mem), { cell: CELL });
  const focusSq = state.at >= 0 ? state.at : state.picked;
  outlineCells(memCanvas, [
    ...(state.at >= 0 ? [{ c: state.at % SIDE, r: Math.floor(state.at / SIDE) }] : []),
    ...(show.includes("votes") && state.at < 0 ? [{ c: state.picked % SIDE, r: Math.floor(state.picked / SIDE), dash: true }] : []),
  ], { cell: CELL });
  memCanvas.setAttribute("aria-label", `Siggy's memory, 10 by 10 squares. ${describe(state.mem)}`);

  // the status line under the grids
  const e = state.trace[state.trace.length - 1];
  need("#energy-now").textContent = fmt(e);
  need("#flips-now").textContent = String(state.flips);
  const status = need("#status");
  if (state.running || (state.recall && !state.recall.done)) {
    if (state.order === "one" && state.at >= 0) {
      const v = vote(state.w, state.mem, state.at);
      status.textContent = `Asking the square in ${where(state.at)}: the votes add up to ${fmt(v / N, 2)}, so it's ${state.mem[state.at] > 0 ? "ink" : "paper"}.`;
    } else status.textContent = "Everyone at once…";
  } else if (state.result) {
    status.textContent = resultWords(state.result);
  } else {
    const off = state.from ? differ(cueSpins(), byKey(state.from).spins) : null;
    const need30 = off && off < REBUILD_MIN && (tour.mode === "free" || tour.step.id === "challenge") ? ` (the challenge needs ${REBUILD_MIN})` : "";
    status.textContent = state.from ? (off ? `Your cue: ${nameOf(state.from)} with ${off} squares wrong${need30}. Press Remember.` : `Your cue: ${nameOf(state.from)}, unspoiled.`) : "Your cue is ready. Press Remember.";
  }
  bench.dataset.result = state.result ? state.result.kind : "";
  bench.dataset.short = String(Boolean(state.result && isShort(state.result))); // not green: it didn't count
  need("#remember").disabled = state.running;
  need("#step").disabled = state.running;
  need("#remember").textContent = "Remember"; // the same word each time: it starts again from your cue, in a new order

  // the votes map: for one square, every other square's vote, or its links
  const i = focusSq;
  const vals = createGrid(SIDE, SIDE);
  for (let j = 0; j < N; j++) vals.v[j] = state.map === "votes" ? (state.w[i][j] * state.mem[j]) / N : state.w[i][j] / N;
  const top = Math.max(1e-9, ...Array.from(vals.v, Math.abs));
  paintGrid(mapCanvas, vals, { cell: CELL, signed: true, max: top, gamma: 0.8 });
  outlineCells(mapCanvas, [{ c: i % SIDE, r: Math.floor(i / SIDE), color: "#4a0873" }], { cell: CELL });
  $$('input[name="map"]').forEach((el) => { el.checked = el.value === state.map; });
  const total = vote(state.w, state.mem, i);
  need("#map-cap").textContent = state.map === "votes"
    ? `The square in ${where(i)} (outlined). Each other square's vote is its link times its state (+1 ink, −1 paper), divided by 100. They add up to ${fmt(total / N, 2)}: ${total > 0 ? "ink" : total < 0 ? "paper" : "a tie, so it stays as it is"}.`
    : `The square in ${where(i)} (outlined) and its links, from Hebb's rule over the ${state.stored.length} stored pictures. Each link is (pictures where the two match − pictures where they differ) ÷ 100: positive votes “be like me”, negative “be my opposite”. The strongest here is ${fmt(top, 2)}. It has no link to itself.`;

  // the energy curve
  drawEnergy();

  // the shelf
  PICTURES.forEach((p) => {
    const box = need(`[data-store="${p.key}"]`);
    box.checked = state.stored.includes(p.key);
    box.disabled = box.checked && state.stored.length === 1;
    const mark = need(`[data-holds="${p.key}"]`);
    if (!box.checked) { mark.textContent = "not stored"; mark.dataset.ok = ""; }
    else {
      const ok = holdsStill(state.w, p.spins);
      mark.textContent = ok ? "holds still \u2713" : "won't hold still \u2717";
      mark.dataset.ok = String(ok);
    }
  });
  $$('input[name="order"]').forEach((el) => { el.checked = el.value === state.order; });
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });

  // the tracker and the challenge rows
  const p = state.progress;
  for (const k of ["rebuilt", "ghost", "overfilled"]) {
    $$(`[data-item="${k}"]`).forEach((el) => {
      el.dataset.done = String(p[k]);
      const check = $("[data-check]", el);
      if (check) { check.textContent = p[k] ? "\u2713" : "\u00b7"; check.setAttribute("aria-label", p[k] ? "found" : "not yet"); }
    });
  }
  const n = solvedCount(p);
  need("#goal-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3 // once solved, the win line stays: the banner quoted it, and there's nothing left to judge
    ? "All three found. Siggy is delighted: you've seen a memory work, wander and overflow."
    : state.verdict || andNext();
  bench.dataset.solved = String(n === 3);
}

function describe(s) {
  const named = nameState(s, state.stored);
  return named.kind === "memory" ? `It shows ${nameOf(named.key)}.` : named.kind === "negative" ? `It shows ${nameOf(named.key)} inside out.` : `It is ${named.off} squares from ${nameOf(named.key)}.`;
}

function drawEnergy() {
  const svg = need("#energy-svg"), path = need("#energy-path"), dot = need("#energy-dot");
  const W = 320, H = 150, L = 34, R = 10, T = 12, B = 22;
  const t = state.trace;
  const lo = Math.min(...t, -N / 2), hi = Math.max(...t, 0);
  const x = (k) => L + (k / Math.max(1, t.length - 1)) * (W - L - R);
  const y = (e) => T + ((hi - e) / Math.max(1e-9, hi - lo)) * (H - T - B);
  path.setAttribute("d", t.map((e, k) => `${k ? "L" : "M"}${x(k).toFixed(1)} ${y(e).toFixed(1)}`).join(" "));
  dot.setAttribute("cx", x(t.length - 1).toFixed(1));
  dot.setAttribute("cy", y(t[t.length - 1]).toFixed(1));
  need("#energy-hi").textContent = fmt(hi, 0);
  need("#energy-lo").textContent = fmt(lo, 0);
  const rises = t.slice(1).filter((e, k) => e > t[k] + 1e-9).length;
  const what = state.order === "one" ? "visits" : "all-at-once steps";
  need("#energy-cap-n").textContent = t.length > 1
    ? `${t.length - 1} ${what}, ${state.flips} ${state.flips === 1 ? "flip" : "flips"}, from ${fmt(t[0])} to ${fmt(t[t.length - 1])}. ${rises ? `It went up ${rises} ${rises === 1 ? "time" : "times"}.` : "It never went up."}`
    : `Energy now ${fmt(t[0])}.`;
  svg.setAttribute("aria-label", `Energy over the recall: ${need("#energy-cap-n").textContent}`);
}

// Siggy's face and words where they depend on the memory.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const r = state.result;
  const face = r?.earned ? "blep" : r?.kind === "ghost" || r?.flicker ? "puzzled" : r?.kind === "memory" ? "happy" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: solvedCount(state.progress) === 3
      ? "All three found! Now try all at once under Update order: clear the grid, ink one square in the top row, third from the left, and press Remember."
      : "Everything's yours: spoil, store, remember, start from static. The tracker under the grids still counts.",
  };
}

function saveProgress() { tour.save({ found: state.progress, ...(solvedCount(state.progress) === 3 ? { solved: true } : {}) }); }

// ---------- the learner's actions ----------
function onPad(e) {
  if (e.type === "move") { state.own = true; resetMemory(); tour.draw(); return; }
  if (["start", "end", "undo", "clear", "draw"].includes(e.type)) {
    state.own = true;
    if (e.type === "clear") state.from = null;
    resetMemory();
    tour.draw();
  }
}

function putCue(spins, from) {
  quiet = true;
  pad.load(gridOf(spins));
  quiet = false;
  state.from = from;
  resetMemory();
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.stored) { state.stored = [...set.stored]; state.w = weightsFor(state.stored); state.ownStore = false; }
  if (set.seed !== undefined) state.seed = set.seed;
  if (set.cue !== undefined) {
    if (set.cue === null) { quiet = true; pad.clear(); quiet = false; state.from = null; }
    else {
      let g = gridOf(byKey(set.cue).spins);
      if (set.flips) g = flip(g, set.flips, seeded(1000 + set.flips));
      putCue(toSpins(g), set.cue);
    }
    state.own = false;
  }
  resetMemory();
}

// ---------- wiring ----------
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; }));
need("#remember").addEventListener("click", () => { state.seed++; run(); });
need("#step").addEventListener("click", () => {
  stopRun();
  if (state.recall?.done) resetMemory();
  advance();
  tour.draw();
});
// Smudges and static are numbered and seeded by their number (24 Dec), so "smudge no. 3" is the same
// ten flips for everyone; they used the clock, against the house rule that anything random replays.
let smudgeNo = 0, staticNo = 0;
need("#smudge").addEventListener("click", () => {
  smudgeNo++;
  const g = flip(pad.grid, 10, seeded(1009 * smudgeNo + 17));
  state.own = true;
  putCue(toSpins(g), state.from);
  tour.draw();
  need("#announce").textContent = `Ten squares flipped (smudge no. ${smudgeNo}). ${state.from ? `The cue is now ${differ(cueSpins(), byKey(state.from).spins)} squares off ${nameOf(state.from)}.` : ""}`;
});
need("#static").addEventListener("click", () => {
  staticNo++;
  const rand = seeded(2003 * staticNo + 29);
  state.own = true;
  putCue(Array.from({ length: N }, () => (rand() < 0.5 ? 1 : -1)), null);
  tour.draw();
  need("#announce").textContent = `Static no. ${staticNo} on the grid: every square ink or paper by a coin toss.`;
});
need("#clear").addEventListener("click", () => pad.clear());
need("#undo").addEventListener("click", () => pad.undo());
$$("[data-cue]").forEach((b) => b.addEventListener("click", () => {
  state.own = true;
  putCue(byKey(b.dataset.cue).spins, b.dataset.cue);
  if (tour.mode === "tour" && !["challenge", "overfill"].includes(tour.step.id)) tour.leave();
  tour.draw();
  need("#announce").textContent = `${cap(nameOf(b.dataset.cue))} is on the grid as your cue.`;
}));
$$("[data-store]").forEach((box) => box.addEventListener("change", () => {
  const k = box.dataset.store;
  state.stored = box.checked ? [...state.stored, k] : state.stored.filter((x) => x !== k);
  state.stored = PICTURES.map((p) => p.key).filter((x) => state.stored.includes(x)); // shelf order
  state.w = weightsFor(state.stored);
  state.ownStore = true;
  const earned = judgeStore(state.progress, { storedKeys: state.stored, own: state.ownStore });
  if (earned) saveProgress();
  resetMemory();
  const bad = state.stored.filter((x) => !holdsStill(state.w, byKey(x).spins));
  state.verdict = earned ? `\u2713 ${PART[earned]}! ${andNext()}`
    : bad.length ? `Overfilled again: ${bad.map((x) => nameOf(x)).join(" and ")} won't hold still. ${andNext()}`
    : `Not yet: all ${state.stored.length} stored pictures still hold still. Store more. ${found()} of 3 found.`;
  tour.draw();
  need("#announce").textContent = `${state.stored.length} pictures stored. ${bad.length ? `${bad.map((x) => cap(nameOf(x))).join(" and ")} won't hold still.` : "Every one holds still."}${earned ? " " + earnedWords(earned) : ""}`;
}));
$$('input[name="map"]').forEach((el) => el.addEventListener("change", () => { state.map = el.value; tour.draw(); }));
$$('input[name="order"]').forEach((el) => el.addEventListener("change", () => { state.order = el.value; resetMemory(); tour.draw(); }));
// tap (or arrow-key) a square on her memory to see its votes
function pick(i) { state.picked = Math.max(0, Math.min(N - 1, i)); if (!state.running) tour.draw(); }
memCanvas.addEventListener("click", (e) => {
  const r = memCanvas.getBoundingClientRect();
  pick(Math.floor(((e.clientY - r.top) / r.height) * SIDE) * SIDE + Math.floor(((e.clientX - r.left) / r.width) * SIDE));
});
memCanvas.addEventListener("keydown", (e) => {
  const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -SIDE, ArrowDown: SIDE }[e.key];
  if (d === undefined) return;
  e.preventDefault();
  const c = state.picked % SIDE;
  if ((d === -1 && c === 0) || (d === 1 && c === SIDE - 1)) return;
  pick(state.picked + d);
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.found && typeof saved.found === "object") {
  for (const k of ["rebuilt", "ghost", "overfilled"]) state.progress[k] = Boolean(saved.found[k]);
}
state.mem = cueSpins();
state.trace = [energy(state.w, state.mem)];
tour.start();
export { REBUILD_MIN };
