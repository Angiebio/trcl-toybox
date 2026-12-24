// toy.js · the bench for "The Optimizer Race": a hill and a start in, six racers and a winner out.
// v0.4 · 24DEC2026 · Flame Johnson
//   v0.4 (a 14-year-old's "I can't tell when I've won"): every race on "Your turn" and in free play ends
//   with a verdict in #challenge-status, which lib/tour.js shows in the pinned stage: "Plain wins, but
//   this race doesn't count: pick a hill yourself, or tap a new start." / "✓ Trophy: Plain wins! 1 of
//   4." The big "Plain wins!" is green only when the race counts.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/optimizers-gemini/): before a race the six tokens wait on a starting grid beside
//   the paw print instead of in one stack (only the top token, Ad, showed, and it hid the paw print); every
//   race watched to the end goes in the log an upset compares with, the tour's paw-print races too.
//   v0.2 (reviews/optimizers-v1/, GPT): Siggy explains a tour race only after it's run (`after`),
//   and only for the race from the paw print it describes; before a race the status says all six
//   are stacked on the paw print.
// v0.1: first bench.
//
// Practical: picking a hill or tapping a start runs the whole race at once (world.js race(): six
// walkers, up to 300 steps each, in a blink), then Race replays it on the map step by step; Step
// moves everyone one step; Skip jumps to the end. render() draws the racers as lettered tokens with
// dashed trails (view.js), the board (each racer's status at the replayed step), and Fig. 2 (each
// racer's ouch, charts.js drawRace). When a replay reaches its end, a race the learner set up herself
// (she picked the hill or tapped the start since the last tour preset) can earn trophies
// (world.js trophiesFor); tests/optimizers.test.js checks that tour presets never can.
//
// Philosophical: the race is decided before the replay starts, the way any experiment is: the walks
// are what they are. The replay is for the eye. The board says, in words, what the map shows.

import { RULES, TROPHIES, hillOf, racerOf, race, winnerOf, trophiesFor, endWords, counts } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createLandscape } from "../../widgets/landscape/view.js";
import { drawRace } from "../../widgets/landscape/charts.js";
import { createTour } from "../../lib/tour.js";
import { andList, stillWords, say } from "../../widgets/landscape/say.js";

const KEY = "trcl-toys:optimizers";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`optimizers/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  hill: "round",
  start: [...hillOf("round").start],
  results: null,
  t: 0,
  end: 0,
  playing: false,
  pickedHill: false,  // has the learner picked the hill herself since the last tour preset?
  tappedStart: false, // ...or tapped a start?
  log: [],       // every race watched to the end: { hill, start, winner, mine }
  trophies: { plain: false, momentum: false, own: false, upset: false },
  scored: false, // has this race's ending been scored yet?
  news: [],      // trophies first won by the race on screen, for its verdict
};

const bench = need("[data-bench]");
const map = createLandscape(need("#map"), {
  surface: hillOf(state.hill), ring: hillOf(state.hill).ring, gap: hillOf(state.hill).gap, start: state.start,
  onPick: (w) => { state.start = w; state.tappedStart = true; fresh(); tour.draw(); },
});
const chart = need("#race-chart");
const hill = () => hillOf(state.hill);
const atPaw = () => Math.hypot(state.start[0] - hill().start[0], state.start[1] - hill().start[1]) < 1e-9;

// ---------- races ----------
function fresh() {
  stop();
  state.results = race(hill(), state.start);
  // replay until everyone has settled or flown (plus a few steps to see them sit), else to the end
  const ends = state.results.map((r) => (r.flew ? r.walk.t : r.settle));
  state.end = ends.every((e) => e !== null) ? Math.min(RULES.maxSteps, Math.max(...ends) + 5) : RULES.maxSteps;
  state.t = 0;
  state.scored = false;
  state.news = [];
}
let timer = 0;
function stop() { state.playing = false; clearTimeout(timer); }
function tick() {
  if (!state.playing) return;
  state.t = Math.min(state.end, state.t + (reducedMotion() ? 5 : 1));
  tour.draw();
  if (state.t >= state.end) { stop(); tour.draw(); return; }
  timer = setTimeout(tick, reducedMotion() ? 200 : Math.max(22, 200 - 9 * state.t));
}
function play() {
  if (state.t >= state.end) { state.t = 0; state.scored = false; state.news = []; }
  state.playing = true;
  tick();
}

// What each racer is doing at replay step t, in words (the board, and the map's text equivalent).
function statusAt(r, t) {
  const w = r.walk;
  if (r.flew && t >= w.t) return { word: `flew off at step ${w.t}`, kind: "flew" };
  if (r.settle !== null && t >= r.settle) return { word: `home at step ${r.settle}`, kind: "home" };
  if (t < state.end) {
    if (t === 0) return { word: "ready", kind: "ready" };
    if (r.touch !== null && t >= r.touch && w.losses[Math.min(t, w.losses.length - 1)] <= hill().ring) return { word: "on the cushion, still moving", kind: "on" };
    return { word: "racing", kind: "racing" };
  }
  return { word: endWords(r), kind: "out" };
}
// Before a race the six tokens wait on a little starting grid beside the paw print (three by two, or
// two by three), so the paw print and every racer show; stacked, only the top token did. Of sixteen
// ways to lay the grid out from the paw print (off a corner of it, or beside it), it takes one that
// stays on the map and keeps farthest from the cushion (on a phone's small map a grid can reach it). Display only: every walk still starts
// on the paw print itself, its trail is drawn from there, and the first replayed step moves each token
// to its real first stride.
// Philosophical: runners line up on a grid behind the start line, not on top of each other.
function waitingSpots(n) {
  const plot = $("#map .ls__plot"), size = plot ? plot.clientWidth : 0;
  if (!size) return Array.from({ length: n }, () => state.start);
  const h = hill(), { x: [x0, x1], y: [y0, y1] } = h.window;
  const toPx = ([x, y]) => [((x - x0) / (x1 - x0)) * size, (1 - (y - y0) / (y1 - y0)) * size];
  const [px, py] = toPx(state.start), [gx, gy] = toPx(h.goal ?? h.best ?? [0, 0]);
  // a token is 28 px; on a phone's small map the grid packs a little tighter (they may just touch)
  const cell = Math.min(30, size / 8), first = 12 + 14, edge = 14; // half the paw, half a token
  // each layout: which way the columns and rows run from the paw print (+1 or −1), or 0 for "centered
  // on the paw print" (the grid sits beside it rather than off its corner)
  const along = (side, i, count) => (side ? side * (first + cell * i) : (i - (count - 1) / 2) * cell);
  let best = null;
  for (const [cols, rows] of [[3, 2], [2, 3]]) for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const spots = Array.from({ length: n }, (_, k) => [px + along(sx, k % cols, cols), py + along(sy, Math.floor(k / cols), rows)]);
    const inside = spots.every(([cx, cy]) => cx >= edge && cx <= size - edge && cy >= edge && cy <= size - edge);
    const clear = Math.min(...spots.map(([cx, cy]) => Math.hypot(cx - gx, cy - gy)));
    const score = (inside ? 1e6 : 0) + clear;
    if (!best || score > best.score) best = { score, spots };
  }
  return best.spots.map(([cx, cy]) => [x0 + (cx / size) * (x1 - x0), y1 - (cy / size) * (y1 - y0)]);
}

// ---------- render ----------
let lastEnd = null;
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const h = hill(), t = state.t, done = t >= state.end;
  const winner = winnerOf(state.results);

  const waiting = t === 0 ? waitingSpots(state.results.length) : null;
  map.set({
    surface: h, ring: h.ring, gap: h.gap, start: state.start,
    walkers: state.results.map((r, k) => {
      const R = racerOf(r.key), st = statusAt(r, t);
      return { path: waiting ? [waiting[k]] : r.walk.path.slice(0, t + 1), token: R.token, color: R.color, dash: R.dash, status: st.kind === "home" ? "home" : st.kind === "flew" ? "flew" : "walking" };
    }),
  });

  // readouts
  need("#r-step").textContent = String(t);
  need("#r-hill").textContent = h.name;
  const st = need("#race-status");
  const home = state.results.filter((r) => r.settle !== null && t >= r.settle).sort((a, b) => a.settle - b.settle);
  st.textContent = !done ? (t === 0 ? "Ready at the paw print" : home.length ? `${racerOf(home[0].key).short} is home!` : "Racing\u2026")
    : winner ? `${racerOf(winner).short} wins!` : home.length ? "A tie!" : "No one settled";
  st.dataset.state = !done ? (t === 0 ? "ready" : "walking") : winner ? "arrived" : "tired";
  // on "Your turn" and in free play, a win is green only when the race counts toward the trophies
  st.dataset.verdict = (tour.mode === "free" || tour.step.id === "challenge") && done && winner && !counts(state) ? "short" : "";

  // the board
  for (const r of state.results) {
    const row = $(`[data-racer="${r.key}"]`);
    const s = statusAt(r, t);
    $("[data-status]", row).textContent = s.word;
    row.dataset.kind = s.kind;
    row.dataset.winner = String(done && winner === r.key);
  }

  // Fig. 2: the race, step by step
  if (show.includes("chart")) {
    drawRace(chart, {
      series: state.results.map((r) => ({ values: r.walk.losses.map((L) => L - (h.floor ?? 0) + 1e-12), color: racerOf(r.key).color, dash: r.key === "plain" || r.key === "adagrad" ? null : racerOf(r.key).dash })),
      steps: Math.max(10, state.end), upTo: t, lo: 1e-5, hi: 10, ring: h.ring - (h.floor ?? 0),
    });
  }

  // controls
  need("#race-btn").textContent = state.playing ? "Pause" : done && t > 0 ? "Race again" : "Race";
  need("#race-btn").setAttribute("aria-pressed", String(state.playing));
  need("#skip-btn").disabled = done;
  need("#paw-btn").disabled = atPaw() && t === 0;
  for (const input of $$('input[name="hill"]')) input.checked = input.value === state.hill;

  // the end of a replay: say who won, and score it if the learner set it up
  if (done && !state.scored) {
    state.scored = true;
    const order = state.results.filter((r) => r.settle !== null).sort((a, b) => a.settle - b.settle);
    need("#announce").textContent = (winner ? `${racerOf(winner).name} wins the ${h.name.toLowerCase()}, home at step ${state.results.find((r) => r.key === winner).settle}.` : "No single winner.")
      + (order.length > 1 ? ` Then ${order.slice(1).map((r) => `${racerOf(r.key).short} at ${r.settle}`).join(", ")}.` : "");
    if (t > 0) {
      // every race watched to the end goes in the log (it's what an upset compares with), but only
      // a race she set up herself can earn a trophy
      const entry = { hill: state.hill, start: [...state.start], winner, mine: counts(state) };
      if (entry.mine) {
        for (const k of trophiesFor(entry, state.log)) if (!state.trophies[k]) { state.trophies[k] = true; state.news.push(k); }
        tour.save({ trophies: state.trophies, ...(Object.values(state.trophies).every(Boolean) ? { solved: true } : {}) });
      }
      state.log.push(entry);
    }
  }
  if (done !== lastEnd) lastEnd = done;

  // trophies
  const got = TROPHIES.filter((x) => state.trophies[x.key]).length;
  TROPHIES.forEach((x) => {
    for (const chip of $$(`[data-note="${x.key}"]`)) {
      chip.dataset.done = state.trophies[x.key] ? "true" : "";
      chip.setAttribute("aria-label", `${x.name}: ${state.trophies[x.key] ? "won" : "not yet"}`);
    }
    const row = $(`[data-note-row="${x.key}"]`);
    if (!row) return;
    row.dataset.right = String(state.trophies[x.key]);
    const c = $("[data-check]", row);
    c.textContent = state.trophies[x.key] ? "\u2713" : "\u00b7";
    c.setAttribute("aria-label", state.trophies[x.key] ? "won" : "not yet");
  });
  need("#notes-count").textContent = `${got} of ${TROPHIES.length}`;
  const all = got === TROPHIES.length;
  need("#challenge-status").textContent = verdict(got, all, done, winner);
  bench.dataset.solved = String(all);
  need("#found").hidden = !all;
}

// The sentence after every race (#challenge-status, which the tour mirrors into the pinned stage): did
// it count, which trophy it won, and what's still to win. Only what trophiesFor() and the race decided.
function verdict(got, all, done, winner) {
  const t = state.t, h = hill();
  const won = state.news.map((k) => TROPHIES.find((x) => x.key === k).name);
  if (all) return won.length ? `\u2713 ${andList(won)}! All ${TROPHIES.length} trophies: no racer wins everywhere.` : `All ${TROPHIES.length} trophies: no racer wins everywhere.`;
  const still = stillWords(TROPHIES, state.trophies, "win");
  if (!counts(state)) {
    if (done && t > 0) return `${winner ? `${racerOf(winner).short} wins` : "No single winner"}, but this race doesn't count: pick a hill yourself, or tap a new start, then Race.`;
    return "The tour's race doesn't count: pick a hill yourself, or tap the map for a new start, then Race.";
  }
  if (!done || t === 0) return t ? `Racing on the ${h.name.toLowerCase()}\u2026` : "Press Race, or Skip to the end.";
  if (won.length) return say(`\u2713 Trophy: ${andList(won)}!`, `${got} of ${TROPHIES.length}.`, still);
  if (!winner) return say("No single winner this time, so no trophy.", still);
  const fam = TROPHIES.find((x) => x.key === racerOf(winner).family);
  return say(`${racerOf(winner).short} wins, but you already have \u201c${fam.name}\u201d.`,
    !state.trophies.upset ? "An upset needs a new start that changes the winner on a hill you've seen raced." : "", still);
}

function card({ mode, step }) {
  // a tour race is explained once it has been run, and only the paw-print race the words describe
  if (mode !== "free" && step.after) return state.t >= state.end && state.t > 0 && atPaw() ? { say: step.after } : {};
  if (mode !== "free" && step.id !== "challenge") return {};
  const done = state.t >= state.end, all = Object.values(state.trophies).every(Boolean);
  const face = all ? "blep" : done && !winnerOf(state.results) ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: all
      ? "All four trophies! So who's the best racer? It depends on the hill, and on where you start. Try to find the start that makes your favorite racer win somewhere unlikely."
      : "Everything's yours: the hill, the start, the race. Tap the map to start them somewhere new.",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.hill) state.hill = set.hill;
  state.start = [...hill().start];
  state.pickedHill = false;
  state.tappedStart = false;
  fresh();
}

// ---------- wiring ----------
// a click, not a change: picking the hill that's already showing is still the learner's own pick
for (const input of $$('input[name="hill"]')) {
  input.addEventListener("click", () => {
    if (input.value !== state.hill) {
      state.hill = input.value;
      state.start = [...hill().start];
      fresh();
    }
    state.pickedHill = true;
    tour.draw();
  });
}
need("#race-btn").addEventListener("click", () => { if (state.playing) { stop(); tour.draw(); } else play(); });
need("#step-btn").addEventListener("click", () => {
  stop();
  if (state.t >= state.end) { state.t = 0; state.scored = false; state.news = []; }
  state.t = Math.min(state.end, state.t + 1);
  tour.draw();
});
need("#skip-btn").addEventListener("click", () => { stop(); state.t = state.end; tour.draw(); });
need("#paw-btn").addEventListener("click", () => { state.start = [...hill().start]; fresh(); tour.draw(); });

fresh();
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.trophies) Object.assign(state.trophies, saved.trophies);
tour.start();
