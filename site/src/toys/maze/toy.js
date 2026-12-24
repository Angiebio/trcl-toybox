// toy.js · the bench for "Siggy's Maze": a Q-learner in a small room, one move at a time or thousands.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found a trap: a patient
//   Siggy stuck at the door reads "2 moves to the treat by the door", exactly like find 2, and
//   doesn't count, with nothing saying why. #challenge-status now says after every trip which find
//   her route is near, whether it counts, and why not: stuck versus short-sighted is the answer
//   key's call at her patience, the same check find 2 makes.)
// v0.2 · 24DEC2026 · Flame Johnson (rl builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/maze-v1/): a route only where she has favorites; squares
//   she can't reach are hatched; the steady-floor line said as a count (fewer than 10 in 20 trips).
//
// Practical: one state object, one render(). Each move is grid.js's stepOnce() (choose, slide,
// land, learn), the code the page shows, with Siggy's own seeded luck, so a run on the bench is
// exactly train() in the tests. A trip ends at the treat, the bowl or the vacuum, or after CAP
// moves (a nap). After every trip the bench logs where it ended and how many squares changed their
// favorite move (the "flicker", for the slippery-floor lesson). Dials change how she learns from
// the next move on; New Siggy and Replay start a Siggy who knows nothing (a new kitten, or the
// same one again). Challenge ticks count only for a Siggy born in the last step or free play.
//
// Philosophical: everything on the board is either the room (ink) or her guess (pencil). The route
// line is the honest bridge between them: what those guesses would make her do, right now.

import { parse, stepOnce, table, PAYS } from "../../widgets/rl/grid.js";
import { route as routeAny, reachable, CAP, favorites as favs, changed } from "../../widgets/rl/trips.js";
import { solve } from "../../widgets/rl/solve.js";
import { stream } from "../../widgets/rl/rng.js";
import { createMaze } from "../../widgets/rl/maze.js";
import { createClock, wireBar } from "../../widgets/rl/clock.js";
import { MAP, NAMES, ROUTE_SHORT, SLIP } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const e = $(sel);
  if (!e) throw new Error(`toy.js: the page is missing ${sel}`);
  return e;
};
const world = parse(MAP);
// the bench shows only routes she has actually decided on: a tie means no favorite yet
const route = (w, Q) => routeAny(w, Q, undefined, CAP, { strict: true });
const OUT = (() => { const r = reachable(world); return new Set(world.cells.map((c, s) => s).filter((s) => ".S".includes(world.cells[s]) && !r.has(s))); })();
const STEADY = { trips: 20, below: 0.5 }; // challenge 3: average arrow changes per trip, last 20 trips
const CASES = [
  { key: "fast", name: "The bowl in 6 moves" },
  { key: "short", name: "A short-sighted Siggy" },
  { key: "steady", name: "Steady on a mopped floor" },
];

const state = {
  alpha: 0.5, gamma: 0.9, eps: 0.2, slip: 0, seed: 3,
  Q: table(world), rand: stream(3, 7), at: world.start, moves: 0, paid: 0, trail: [world.start],
  log: [], favs: null, born: false, // born: this Siggy started in the challenge step or free play
  last: null, found: new Set(), event: null, moved: { gamma: false },
};

const favorites = (Q) => favs(world, Q);

function newSiggy(seed = state.seed) {
  clock.pause();
  state.seed = seed;
  state.Q = table(world);
  state.rand = stream(seed, 7);
  state.at = world.start; state.moves = 0; state.paid = 0; state.trail = [world.start];
  state.log = []; state.favs = favorites(state.Q); state.last = null;
  state.born = hunting();
}

// one move; returns true while the clock may keep going
function move() {
  const o = { alpha: state.alpha, gamma: state.gamma, eps: state.eps, slip: state.slip };
  const e = stepOnce(world, state.Q, state.at, o, state.rand);
  state.at = e.s2; state.moves += 1; state.paid += e.r; state.trail.push(e.s2);
  if (e.done || state.moves >= CAP) {
    const end = e.done ? world.cells[e.s2] : "nap";
    const now = favorites(state.Q);
    const flick = changed(now, state.favs);
    state.favs = now;
    state.log.push({ end, moves: state.moves, paid: state.paid, flick, slip: state.slip });
    state.last = state.log[state.log.length - 1];
    state.at = world.start; state.moves = 0; state.paid = 0; state.trail = [world.start];
  }
  return true;
}
const clock = createClock({
  rate: 5, fastRate: 1800,
  tick: (k) => { for (let i = 0; i < k; i++) move(); checkCases(); tour.draw(); return true; },
  onChange: () => tour.draw(),
});
const syncBar = wireBar(need("[data-group='play']"), clock);
const maze = createMaze(need("#maze"), world, {
  icons: { t: "/art/thing-treat.webp", B: "/art/thing-bowl.webp", V: "/art/thing-vacuum.webp", siggy: "/art/siggy-face-happy.webp" },
  labels: { t: `+${PAYS.t}`, B: `+${PAYS.B}`, V: `${PAYS.V}`.replace("-", "\u2212") },
  out: OUT,
});

// ---------- the challenge ----------
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";
const steadiness = () => {
  const lastN = state.log.slice(-STEADY.trips);
  if (lastN.length < STEADY.trips || lastN.some((t) => t.slip !== SLIP)) return null;
  return lastN.reduce((a, t) => a + t.flick, 0) / STEADY.trips;
};
const optimumEnd = () => routeAny(world, solve(world, { gamma: state.gamma, slip: state.slip }).Q).end;
function found(key) {
  if (state.found.has(key)) return;
  state.found.add(key);
  state.event = key;
  need("#announce").textContent = `Taught: ${CASES.find((c) => c.key === key).name}. ${state.found.size} of ${CASES.length}.`;
  tour.save({ found: [...state.found], ...(state.found.size === CASES.length ? { solved: true } : {}) });
}
function checkCases() {
  if (!hunting() || !state.born || !state.log.length) return;
  const r = route(world, state.Q);
  if (state.slip === 0 && r.end === "B" && r.path.length - 1 === ROUTE_SHORT) found("fast");
  if (state.moved.gamma && r.end === "t" && optimumEnd() === "t") found("short");
  const st = steadiness();
  if (state.slip === SLIP && r.end === "B" && st !== null && st < STEADY.below) found("steady");
}

// ---------- render ----------
const fmt = (v, d = 2) => (v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(d);
let lastMode = null;
function render() {
  if (tour.mode !== lastMode) { if (lastMode !== null) state.event = null; lastMode = tour.mode; }
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const r = route(world, state.Q);
  maze.draw({ Q: state.Q, at: state.at, trail: state.trail, route: show.includes("route") ? r : null });

  // dials
  for (const k of ["alpha", "gamma", "eps"]) {
    need(`#${k}`).value = String(state[k]);
    need(`#${k}-out`).textContent = k === "eps" ? `${Math.round(state.eps * 100)}%` : state[k].toFixed(2);
  }
  need("#eps").setAttribute("aria-valuetext", `${Math.round(state.eps * 100)}% of moves at random`);
  need("#mopped").checked = state.slip === SLIP;
  syncBar();

  // words on the stage
  const trips = state.log.length;
  const count = (end) => state.log.filter((t) => t.end === end).length;
  const L = state.last;
  need("#status").innerHTML = state.moves > 0
    ? `Trip ${trips + 1}, move ${state.moves}.<small>Pay so far this trip: ${fmt(state.paid, 0)}</small>`
    : L ? `Trip ${trips} ended at ${NAMES[L.end]}${L.end === "nap" ? "" : ` (${PAYS[L.end] > 0 ? "+" : "\u2212"}${Math.abs(PAYS[L.end])})`} after ${L.moves} moves.<small>Back to the door for trip ${trips + 1}.</small>`
    : `A brand-new Siggy at the door.<small>She knows nothing yet. Press Step or Play.</small>`;
  need("#t-trips").textContent = String(trips);
  need("#t-bowl").textContent = String(count("B"));
  need("#t-treat").textContent = String(count("t"));
  need("#t-vac").textContent = String(count("V"));
  need("#siggy-no").textContent = String(state.seed);
  const words = r.end === "B" ? `${r.path.length - 1} moves to the bowl`
    : r.end === "t" ? `${r.path.length - 1} moves to the treat by the door`
    : r.end === "V" ? "straight into the vacuum"
    : r.end === "undecided" ? (r.path.length === 1 ? "none yet: she has no favorite move at the door" : `none yet: after ${r.path.length - 1} move${r.path.length === 2 ? "" : "s"} she reaches a square with no favorite move`)
    : r.end === "loop" ? "round in circles: her favorite moves point at each other"
    : "no ending within 40 moves";
  need("#route-out").textContent = `Her route now (her favorite moves, no exploring, no slips): ${words}.`;
  need("#maze").setAttribute("aria-label", `The maze. Siggy is ${state.at === world.start ? "at the door" : "on her way"}. ${need("#route-out").textContent} Trips so far: ${trips}; bowl ${count("B")}, treat by the door ${count("t")}, vacuum ${count("V")}.`);

  // the trip log
  const strip = state.log.slice(-50);
  need("#log").innerHTML = strip.map((t) => `<i data-end="${t.end}"></i>`).join("");
  const tally = (end) => strip.filter((t) => t.end === end).length;
  need("#log-out").textContent = strip.length
    ? `Last ${strip.length} trips: bowl ${tally("B")}, door treat ${tally("t")}, vacuum ${tally("V")}, naps ${tally("nap")}.`
    : "No trips yet.";
  const st = steadiness();
  const lastFlick = L ? L.flick : 0;
  need("#flick-out").textContent = `Arrows that changed in the last trip: ${lastFlick}${st !== null ? ` · in the last ${STEADY.trips} trips: ${Math.round(st * STEADY.trips)}` : state.slip === SLIP ? ` · the ${STEADY.trips}-trip count starts after ${STEADY.trips} trips on the mopped floor` : ""}`;

  // tracker and rows
  for (const c of CASES) {
    const got = state.found.has(c.key);
    const badge = need(`[data-case-key="${c.key}"]`);
    badge.dataset.found = String(got);
    badge.setAttribute("aria-label", `${c.name}: ${got ? "taught" : "not yet"}`);
    const row = $(`[data-case-row="${c.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "taught" : "not yet");
    }
  }
  const all = state.found.size === CASES.length;
  need("#case-count").textContent = `${state.found.size} of ${CASES.length}`;
  need("#challenge-status").textContent = all
    ? "All three. Exploring found the bowl, patience chose it, and a gentle learning rate kept her steady."
    : verdict(r);
  need("[data-bench]").dataset.solved = String(all);
}

// The challenge's verdict after every trip and dial move (the stage's challenge line shows it too).
// It reads her route the way checkCases() does and says which find it's near and what's missing.
// "Stuck, not short-sighted" is the answer key's verdict at her patience (solve.js), the very test
// find 2 uses, so the sentence can't disagree with the tick.
const NEXT = { fast: "the bowl in 6 moves, dry floor", short: "a short-sighted Siggy (patience down)", steady: "steady arrows on the mopped floor" };
const ROUTE = { V: "into the vacuum", loop: "round in circles", undecided: "nowhere settled yet", nap: "nowhere within 40 moves" };
function verdict(r) {
  const k = state.found.size, done = `${k} of ${CASES.length} done.`;
  if (!hunting()) return `${done} Teaching counts from the tour's last step on, or in free play.`;
  const todo = CASES.filter((c) => !state.found.has(c.key)).map((c) => c.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (state.event) return `\u2713 ${CASES.find((c) => c.key === state.event).name}! ${done}${next}`;
  if (!state.born) return "This Siggy started in the tour, so she doesn't count: press New Siggy.";
  if (!state.log.length) return `A new Siggy. Set the dials, then press Play or fast-forward. ${done}`;
  const len = r.path.length - 1, pat = state.gamma.toFixed(2);
  if (state.slip === SLIP) {
    if (!todo.includes("steady")) return `${done}${next}`;
    let onMop = 0; for (let i = state.log.length - 1; i >= 0 && state.log[i].slip === SLIP; i--) onMop++;
    if (onMop < STEADY.trips) return `Mopped floor: ${onMop} of ${STEADY.trips} trips so far. Keep going.`;
    if (r.end !== "B") return `Not yet: on the mopped floor her route goes ${r.end === "t" ? "to the door treat" : ROUTE[r.end] || "elsewhere"}. Steady needs a route to the bowl.`;
    return `Not yet: ${Math.round(steadiness() * STEADY.trips)} arrow changes in her last ${STEADY.trips} trips; steady needs fewer than 10. Try a lower learning rate.`;
  }
  if (r.end === "B") {
    if (len === ROUTE_SHORT) return `\u2713 The bowl in ${len} moves (already ticked). ${done}${next}`;
    return `Not yet: her route takes ${len} moves to the bowl, around the vacuum. Find 1 wants ${ROUTE_SHORT}: explore more.`;
  }
  if (r.end === "t") {
    if (state.moved.gamma && optimumEnd() === "t") return `\u2713 Short-sighted at patience ${pat} (already ticked). ${done}${next}`;
    if (optimumEnd() === "t") return `Short-sighted, but that patience is the tour's: move the patience dial yourself so it counts.`;
    return `She's stuck, not short-sighted: at patience ${pat} the bowl is worth more. For 2, turn patience down; for 1, explore more.`;
  }
  return `Her route goes ${ROUTE[r.end] || "nowhere yet"}. Keep fast-forwarding. ${done}`;
}

function card({ mode, step }) {
  if (state.event) {
    const said = {
      fast: () => "Taught! Six moves, straight to the bowl. Exploring found it; patience made it worth the walk.",
      short: () => `Taught! At patience ${state.gamma.toFixed(2)} the treat by the door really is my best bet: even the exact answer key agrees. Impatient, not stuck.`,
      steady: () => `Taught! On the mopped floor only ${Math.round(steadiness() * STEADY.trips)} arrows changed in my last ${STEADY.trips} trips, and my route still reaches the bowl.`,
    }[state.event]();
    return { face: "amazed", say: `${said} ${state.found.size === CASES.length ? "That's all three!" : `${state.found.size} of ${CASES.length}.`}` };
  }
  if (mode === "free") {
    return { face: state.found.size === CASES.length ? "blep" : "happy", say: state.found.size === CASES.length
      ? "Everything taught. Try “More to try” below, or invent a Siggy of your own: very patient, very curious, very forgetful."
      : "Everything's on the bench. Three things to teach a brand-new Siggy: the bowl in 6 moves; a short-sighted route to the door treat; steady arrows on the mopped floor." };
  }
  const r = route(world, state.Q), trips = state.log.length;
  if (step.id === "trap" && trips >= 100) return { note: r.end === "t" ? `After ${trips} trips my route still goes to the treat by the door, and I've reached the bowl on ${state.log.filter((t) => t.end === "B").length} trips. I keep going back to the first good thing I found.` : `My route now: ${need("#route-out").textContent.split(": ")[1]}` };
  if (step.id === "wander" && r.end === "B") return { face: "amazed", note: `There it is: ${r.path.length - 1} moves to the bowl, learned while wandering at random. Now turn exploring down to 0 and press Play.` };
  if (step.id === "patience" && state.moved.gamma) return { note: `At patience ${state.gamma.toFixed(2)}, the exact answer key says my best route goes to ${optimumEnd() === "B" ? "the bowl" : "the treat by the door"}. My own route now: ${need("#route-out").textContent.split(": ")[1]}` };
  if (step.id === "rate" && state.log.length >= 5) {
    const st = steadiness();
    return { note: st !== null ? `In my last 20 trips, ${Math.round(st * STEADY.trips)} arrows changed in all, at learning rate ${state.alpha.toFixed(2)}.` : "Keep going: I'll count my arrow changes once I've made 20 trips on the mopped floor." };
  }
  return {};
}

function apply(step) {
  const set = step.set;
  clock.pause();
  state.alpha = set.alpha; state.gamma = set.gamma; state.eps = set.eps; state.slip = set.slip;
  state.moved = { gamma: false };
  state.event = null;
  if (!set.keep) newSiggy(set.seed);
}

// ---------- wiring ----------
for (const k of ["alpha", "gamma", "eps"]) {
  need(`#${k}`).addEventListener("input", (e) => {
    state[k] = Number(e.target.value);
    if (k === "gamma") state.moved.gamma = true;
    state.event = null;
    checkCases(); tour.draw();
  });
}
need("#mopped").addEventListener("change", (e) => { state.slip = e.target.checked ? SLIP : 0; state.event = null; tour.draw(); });
need("#new-siggy").addEventListener("click", () => { state.event = null; newSiggy((state.seed % 9999) + 1); tour.draw(); });
need("#replay").addEventListener("click", () => { state.event = null; newSiggy(state.seed); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:maze", apply, render, card });
for (const k of tour.load().found || []) if (CASES.some((c) => c.key === k)) state.found.add(k);
state.favs = favorites(state.Q);
tour.start();

