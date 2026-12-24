// toy.js · the bench for "Newton's Shortcut": a hill and a start in, two walks out (Newton's, which
// reads the curve, and plain gradient descent's, which feels only the slope), plus the dial for what
// the curve costs.
// v0.4 · 24DEC2026 · Flame Johnson
//   v0.4 (a 14-year-old's "I can't tell when I've won"): every walk and every turn of the dial on "Your
//   turn" and in free play gets a verdict in #challenge-status, which lib/tour.js shows in the pinned
//   stage: "Siggy's home, but walks from the tour's start don't count: tap the map to choose her start."
//   / "Not yet: Newton got home without flying off. On the soft valley, tap a start farther from the
//   middle." "Siggy's home!" is green only when the walk counts.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/newton-gemini/): Fig. 2's words name the sketch's real shape (world.js sketchKind):
//   a pass can slice as an upright curve along a leap, so "upside down" is said only when it is;
//   before a walk the GD token waits beside Siggy instead of on her face.
//   v0.2 (reviews/newton-v1/, GPT): the soft valley and the pass explain only after the walk
//   (`after`, for the paw-print walk the words describe); a curve with no bend in some direction
//   stops Newton with a message instead of a division by zero.
// v0.1: first bench.
//
// Practical: one state object, one render(). A pair of walks (world.js walkPair) steps together:
// Step moves both once, Walk plays until both are done (home, flown, tired, or stopped on a flat
// spot). render() hands both to the map (view.js: Siggy's face is Newton, the GD token is plain
// descent), tints the dome-shaped band on the double dip when the tour shows it, draws Fig. 2 (the
// hill along Newton's leap and the bowl Newton guessed, charts.js drawGuess) and fills the dial's
// readouts. Field notes need a start the learner tapped (or, for the dial, her own drag), so no
// tour preset can earn one; tests/newton.test.js checks.
//
// Philosophical: two Siggies, one map. The only difference between them is one extra thing Newton
// knows, the curve, and the page lets that one difference play out three ways.

import { HILLS, hillOf, GD_RATE, RULES, SIZES, NOTES, DRIVE, walkPair, finished, stopped, notesFor, cost, sketchKind } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { big, bytes } from "./format.js";
import { solve, flipDown } from "../../widgets/landscape/newton.js";
import { curveAt } from "../../widgets/landscape/surface.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawGuess } from "../../widgets/landscape/charts.js";
import { createTour } from "../../lib/tour.js";
import { andList, stillWords, say } from "../../widgets/landscape/say.js";
import { overshootLine } from "./search.js";

const KEY = "trcl-toys:newton";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`newton/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const PURPLE = "#4a0873";
const DOME = { test: (w) => hillOf("dip").dome(w), rgba: [91, 181, 69, 0.2] };

const state = {
  hill: "bowl",
  start: [...hillOf("bowl").start],
  saddleFree: false,
  pair: null,
  playing: false,
  tapped: false,      // has the learner tapped this start herself since the last tour preset?
  dialTouched: false, // has she moved the dial herself?
  size: 0,
  notes: { leap: false, wrong: false, over: false, big: false },
  news: [],     // field notes first earned by the walk (or dial turn) on screen, for its verdict
  lastAct: "",  // "dial" after a turn of the dial, "walk" otherwise: which one the verdict is about
};

const bench = need("[data-bench]");
const hill = () => hillOf(state.hill);
const map = createLandscape(need("#map"), {
  surface: hill(), ring: hill().ring, gap: hill().gap, start: state.start,
  onPick: (w) => { state.start = w; state.tapped = true; fresh(); tour.draw(); },
});
const guessFig = need("#guess");
const atPaw = () => Math.hypot(state.start[0] - hill().start[0], state.start[1] - hill().start[1]) < 1e-9;

// ---------- walks ----------
function fresh() {
  stop();
  state.news = [];
  state.lastAct = "walk";
  state.pair = walkPair(state.hill, state.start, { saddleFree: state.saddleFree });
}
const bothDone = () => finished(state.pair.newton) && finished(state.pair.gd);
function stepBoth() {
  for (const w of [state.pair.newton, state.pair.gd]) if (!finished(w)) w.step();
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  stepBoth();
  tour.draw();
  if (bothDone()) { stop(); tour.draw(); return; }
  timer = setTimeout(tick, reducedMotion() ? 220 : Math.max(60, 420 - 40 * state.pair.gd.t));
}
function play() {
  if (bothDone()) fresh();
  state.playing = true;
  tick();
}

// how a walk is doing, in words (the readouts and the live region)
function words(walk, who) {
  const h = hill();
  if (walk.strides.at(-1)?.note === "flat") return `stuck at step ${walk.t}: the ground has no bend in one direction here, so there's no single leap (try a nearby start)`;
  if (walk.status === "arrived") return `on the cushion in ${walk.arrivedAt}`;
  if (walk.status === "flew") return `flew off the map at step ${walk.t}`;
  if (stopped(walk)) return h.key === "dip" && Math.hypot(walk.at[0] - h.saddle[0], walk.at[1] - h.saddle[1]) < 0.05 ? `stopped on the pass at step ${walk.t}` : `stopped on flat ground at step ${walk.t}`;
  if (walk.status === "tired") return `still walking at step ${RULES.maxSteps}`;
  return walk.t ? "walking" : who === "gd" ? `ready (learning rate ${GD_RATE[h.key]})` : "ready";
}

// Newton's guess along one leap: from `w`, the step Newton takes and the bowl it fits there
function guessAt(w) {
  const h = hill(), g = h.grad(w);
  const H = state.saddleFree ? flipDown(curveAt(h, w)) : curveAt(h, w);
  const d = solve(H, g), len = Math.hypot(d[0], d[1]);
  if (!(len > 1e-12) || !Number.isFinite(len)) return null;
  const dir = [-d[0] / len, -d[1] / len];
  const slope = g[0] * dir[0] + g[1] * dir[1];
  const curve = H[0][0] * dir[0] ** 2 + 2 * H[0][1] * dir[0] * dir[1] + H[1][1] * dir[1] ** 2;
  const L0 = h.loss(w);
  return { dir, len, curve, kind: sketchKind(H), guess: (t) => L0 + slope * t + 0.5 * curve * t * t };
}

// Fig. 2's words: what her sketch is, and what the slice along her leap shows. A pass can slice as an
// upright curve along one leap and an arch along another, so the words follow both numbers.
function sketchWords(gq) {
  if (state.saddleFree) return "it lands at the bottom of the saddle-free bowl (her sketch with its downward bends flipped up)";
  if (gq.kind === "bowl") return "it lands at the bottom of the bowl she sketched";
  if (gq.kind === "dome") return "her sketch here is a dome, and the leap lands on its top";
  return gq.curve < 0
    ? "her sketch here is a pass; along this leap it arches down, and the leap lands on its top"
    : "her sketch here is a pass, though along this leap it curves up; the leap lands on the pass's flat point";
}

// Before a walk, GD's token waits beside Siggy, on the side facing the middle of the map, instead of
// sitting on her face (Gemini's review). Display only: both walks start on the paw print, GD's trail
// is drawn from there, and its first step moves the token to its real first stride.
function besideSiggy() {
  const plot = $("#map .ls__plot"), size = plot ? plot.clientWidth : 0;
  if (!size) return state.start;
  const { x: [x0, x1], y: [y0, y1] } = hill().window;
  const px = ((state.start[0] - x0) / (x1 - x0)) * size, py = (1 - (state.start[1] - y0) / (y1 - y0)) * size;
  const face = Math.min(62, Math.max(34, 0.13 * size)); // Siggy's width on the map (landscape.css)
  const R = face / 2 + 16, edge = 14, a = Math.atan2(size / 2 - py, size / 2 - px);
  const cx = Math.max(edge, Math.min(size - edge, px + R * Math.cos(a)));
  const cy = Math.max(edge, Math.min(size - edge, py + R * Math.sin(a)));
  return [x0 + (cx / size) * (x1 - x0), y1 - (cy / size) * (y1 - y0)];
}

// ---------- render ----------
let lastDone = false;
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const h = hill(), { newton: nw, gd } = state.pair;
  const nFace = nw.status === "flew" ? "amazed" : nw.status === "arrived" ? "blep" : stopped(nw) ? "puzzled" : "happy";

  map.set({
    surface: h, ring: h.ring, gap: h.gap, start: state.start,
    tint: h.key === "dip" && show.includes("band") ? DOME : null,
    walkers: [
      { path: gd.t === 0 ? [besideSiggy()] : gd.path, token: "GD", color: PURPLE, dash: [5, 3], status: gd.status === "arrived" ? "home" : gd.status },
      { path: nw.path, face: `/art/siggy-face-${nFace}.webp`, status: nw.status },
    ],
  });

  // readouts
  need("#r-step").textContent = String(Math.max(nw.t, gd.t));
  need("#r-newton").textContent = words(nw, "newton");
  need("#r-gd").textContent = words(gd, "gd");
  const st = need("#walk-status");
  st.textContent = nw.status === "arrived" ? "Siggy's home!" : nw.status === "flew" ? "Siggy flew off!" : stopped(nw) ? "Siggy stopped" : nw.t ? "Walking\u2026" : "Ready";
  st.dataset.state = nw.status === "arrived" ? "arrived" : nw.status === "flew" ? "flew" : stopped(nw) ? "tired" : nw.t ? "walking" : "ready";
  // on "Your turn" and in free play, "Siggy's home!" is green only when the walk counts for the notes
  st.dataset.verdict = (tour.mode === "free" || tour.step.id === "challenge") && nw.status === "arrived" && !(state.tapped && !state.saddleFree) ? "short" : "";
  need("#gd-rate").textContent = String(GD_RATE[h.key]);
  need("#hill-about").textContent = h.about;

  // Fig. 2: Newton's next leap (or, once she's done, the last one she took)
  if (show.includes("guess")) {
    // before she's done: the leap she's about to take; once she's done: her first leap, the telling one
    const first = finished(nw) && nw.t > 0;
    const from = first ? nw.path[0] : nw.at;
    const gq = guessAt(from);
    const span = Math.max(h.window.x[1] - h.window.x[0], h.window.y[1] - h.window.y[0]);
    if (gq) {
      const land = gq.len, show2 = Math.min(Math.max(land * 1.35, span * 0.08), span * 0.9);
      drawGuess(guessFig, { loss: h.loss, w: from, dir: gq.dir, span: show2, guess: gq.guess, land: Math.min(land, show2) });
      need("#guess-read").textContent = land > show2
        ? `the guessed bowl's flat point is ${big(land)} away, off this chart`
        : (first ? "her first leap: " : "") + sketchWords(gq);
    } else {
      guessFig.replaceChildren();
      need("#guess-read").textContent = "the slope is flat here: no leap to make";
    }
  }

  // the dial
  const c = cost(SIZES[state.size]);
  need("#size").value = String(state.size);
  need("#size").setAttribute("aria-valuetext", `${big(SIZES[state.size])} settings`);
  need("#size-out").textContent = big(SIZES[state.size]);
  need("#size-who").textContent = state.size === SIZES.length - 1 ? "175 billion is the size of GPT-3, a big language model (Brown et al. 2020). " : state.size === 0 ? "2 is this map. " : "";
  need("#c-slope").textContent = `${big(c.slope)} numbers (${bytes(c.slopeBytes)})`;
  need("#c-curve").textContent = `${big(c.curve)} numbers (${bytes(c.bytes)})`;
  need("#c-drives").textContent = c.bytes > DRIVE ? `${big(c.drives)} one-terabyte drives` : "fits on one drive";
  need("#c-work").textContent = `${big(c.work)} multiplications`;

  // controls
  need("#flip").checked = state.saddleFree;
  const wb = need("#walk-btn");
  wb.textContent = state.playing ? "Pause" : bothDone() ? "Walk again" : "Walk";
  wb.setAttribute("aria-pressed", String(state.playing));
  need("#paw-btn").disabled = atPaw() && nw.t === 0;
  for (const input of $$('input[name="hill"]')) input.checked = input.value === state.hill;

  // when both are done, say so once
  const done = bothDone();
  if (done && !lastDone) need("#announce").textContent = `Siggy, reading the curve: ${words(nw, "newton")}. GD, feeling only the slope: ${words(gd, "gd")}.`;
  lastDone = done;

  // field notes: from a start the learner tapped (and, for the dial, her own drag)
  if (state.tapped && done && !state.saddleFree) {
    const earned = notesFor(state.hill, state.pair);
    for (const k of ["leap", "wrong", "over"]) if (earned[k] && !state.notes[k]) { state.notes[k] = true; state.news.push(k); }
  }
  if (state.dialTouched && c.bytes > DRIVE && !state.notes.big) { state.notes.big = true; state.news.push("big"); }
  const got = NOTES.filter((n) => state.notes[n.key]).length;
  if (got) tour.save({ notes: state.notes, ...(got === NOTES.length ? { solved: true } : {}) });
  NOTES.forEach((n) => {
    for (const chip of $$(`[data-note="${n.key}"]`)) {
      chip.dataset.done = state.notes[n.key] ? "true" : "";
      chip.setAttribute("aria-label", `${n.name}: ${state.notes[n.key] ? "found" : "not yet"}`);
    }
    const row = $(`[data-note-row="${n.key}"]`);
    if (!row) return;
    row.dataset.right = String(state.notes[n.key]);
    const ck = $("[data-check]", row);
    ck.textContent = state.notes[n.key] ? "\u2713" : "\u00b7";
    ck.setAttribute("aria-label", state.notes[n.key] ? "found" : "not yet");
  });
  need("#notes-count").textContent = `${got} of ${NOTES.length}`;
  const all = got === NOTES.length;
  need("#challenge-status").textContent = verdict(got, all, c);
  bench.dataset.solved = String(all);
  need("#found").hidden = !all;
}

// The sentence after every walk or turn of the dial (#challenge-status, which the tour mirrors into the
// pinned stage): did it count, which note it earned, and if not, what that hill's note needs. The soft
// valley's line is search.js's overshootLine(), worked out from the hill itself.
const SOFT_LINE = overshootLine();
// what a finished walk did, as a verb phrase ("reached a dip in 4 steps"), from the same tests words() uses
function did(walk) {
  const h = hill();
  if (walk.strides.at(-1)?.note === "flat") return "got stuck where the ground has no bend";
  if (walk.status === "arrived") return `reached ${h.key === "dip" ? "a dip" : "the cushion"} in ${walk.arrivedAt} step${walk.arrivedAt === 1 ? "" : "s"}`;
  if (walk.status === "flew") return `flew off the map at step ${walk.t}`;
  if (stopped(walk)) return h.key === "dip" && Math.hypot(walk.at[0] - h.saddle[0], walk.at[1] - h.saddle[1]) < 0.05 ? "stopped on the pass" : "stopped on flat ground";
  return `was still walking at step ${walk.t}`;
}
function verdict(got, all, c) {
  const nw = state.pair.newton, gd = state.pair.gd, h = hill();
  const won = state.news.map((k) => NOTES.find((n) => n.key === k).name);
  const still = stillWords(NOTES, state.notes);
  const tally = `${got} of ${NOTES.length}.`;
  if (all) return won.length ? `\u2713 Field note: ${andList(won)}! All ${NOTES.length} field notes.` : `All ${NOTES.length} field notes.`;
  if (state.lastAct === "dial") {
    if (won.length) return say(`\u2713 Field note: ${andList(won)}!`, tally, still);
    if (c.bytes <= DRIVE) return say(`Not yet: that curve still fits on one drive (${bytes(c.bytes)}).`, "Turn the dial bigger.");
    return say(`That curve needs ${big(c.drives)} drives: you have that note.`, still);
  }
  if (!bothDone()) {
    if (nw.t || gd.t) return "Walking\u2026";
    return state.tapped ? (state.saddleFree ? "Saddle-free is on, so this walk won't count: switch it off for the field notes." : "Press Walk.") : "Tap the map to choose my start (the tour's start doesn't count), then press Walk.";
  }
  const told = `Newton ${did(nw)}`;
  if (!state.tapped) return `${nw.status === "arrived" ? "Siggy's home" : told}, but walks from the tour's start don't count: tap the map to choose her start, then Walk.`;
  if (state.saddleFree) return "Saddle-free is on, so this walk doesn't count: switch it off for the field notes.";
  if (won.length) return say(`\u2713 Field note: ${andList(won)}!`, tally, still);
  const have = { bowl: "leap", soft: "over", dip: "wrong" }[h.key];
  if (state.notes[have]) return say(`${told}: you already have this hill's note.`, still);
  if (h.key === "soft") return `Not yet: ${told}. To overshoot on the soft valley, tap a start farther out, with a setting past \u00b1${SOFT_LINE.toFixed(2)}.`;
  if (h.key === "dip") return h.dome(state.start)
    ? `Not yet: ${told}, and plain steps ${did(gd)}. The wrong way needs Newton stopped on the pass while plain steps reach a dip.`
    : `Not yet: ${told}. For the wrong way, tap a start in the band between the dips, near the middle line.`;
  return `Not yet: ${told}. One leap means the cushion in 1 step.`;
}

function card({ mode, step }) {
  // a tour walk is explained once it has happened, and only the paw-print walk the words describe
  if (mode !== "free" && step.after) return state.pair.newton.t > 0 && finished(state.pair.newton) && atPaw() ? { say: step.after } : {};
  if (mode !== "free" && step.id !== "challenge") return {};
  const all = Object.values(state.notes).every(Boolean);
  const nw = state.pair.newton;
  const face = all ? "blep" : nw.status === "flew" ? "amazed" : stopped(nw) ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: all
      ? "All four! A shortcut that's perfect on a bowl, lost on a pass, reckless where the ground flattens out, and too big to carry for a big network. Try the saddle-free switch on the double dip from a few starts."
      : "Everything's yours: the hill, the start, and the saddle-free switch. Tap the map to put us somewhere new.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.hill) state.hill = set.hill;
  if (set.saddleFree !== undefined) state.saddleFree = set.saddleFree;
  if (set.size !== undefined) { state.size = set.size; state.dialTouched = false; }
  if (set.paw) state.start = [...hill().start];
  state.tapped = false;
  fresh();
}

// ---------- wiring ----------
for (const input of $$('input[name="hill"]')) {
  input.addEventListener("click", () => {
    if (input.value === state.hill) return;
    state.hill = input.value;
    state.start = [...hill().start];
    state.tapped = false;
    fresh();
    tour.draw();
  });
}
need("#flip").addEventListener("change", (e) => { state.saddleFree = e.target.checked; fresh(); tour.draw(); });
need("#size").addEventListener("input", (e) => { state.size = +e.target.value; state.dialTouched = true; state.lastAct = "dial"; state.news = []; tour.draw(); });
need("#step-btn").addEventListener("click", () => { stop(); if (bothDone()) fresh(); stepBoth(); tour.draw(); });
need("#walk-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...hill().start]; state.tapped = false; fresh(); tour.draw(); });

fresh();
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
// HILLS is imported so the page's hill picker and this file agree on the list
if (!HILLS.length) throw new Error("newton: no hills");
