// toy.js · the bench for "The Loophole": you write the pay rule, Siggy learns whatever it rewards.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found a trap: under the fair
//   hint, "never eats" after 14 trips looks like a loophole and doesn't count, with only small gray
//   type as a clue. #challenge-status now says after every trip which find the deal is near, whether
//   it counts and why not: too few trips, a mixed log, or a deal the answer key says has no loophole.)
// v0.2 · 24DEC2026 · Flame Johnson (rl builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/loophole-v1/): habit mode freezes learning; no habit drawn
//   where moves tie; the "another loophole" tick needs a settled loop beside the bowl; pay compared
//   with eating straight away (the nap explains the odd case); the current kitten's baseline shown.
//
// Practical: one state object, one render(). Siggy is the maze toy's Q-learner (grid.js's
// stepOnce, the code the maze page shows) with fixed dials (world.js FIXED); the only thing the
// learner changes is what she's paid for (rewards.js, the code this page shows). Changing the rule
// or the hint keeps what she has learned and pays her the new way from the next move; Replay and
// New Siggy start a Siggy who knows nothing. "Her habit" turns exploring off (she still learns),
// so her trips show what she's learned to do. The bench logs each trip's pay and ending, and the
// trip on which her route first reached the bowl. Challenge 3 compares that trip with the same
// kitten under treats only, worked out by the same code (train()) on demand.
//
// Philosophical: two numbers sit side by side on this bench, what you paid her and what you
// wanted (treats eaten), because the whole lesson lives in the gap between them.

import { parse, stepOnce, table } from "../../widgets/rl/grid.js";
import { route as routeAny, trip, CAP } from "../../widgets/rl/trips.js";
import { stream } from "../../widgets/rl/rng.js";
import { createMaze } from "../../widgets/rl/maze.js";
import { createClock, wireBar } from "../../widgets/rl/clock.js";
import { makeRules, PRIZE } from "./rewards.js";
import { solve } from "../../widgets/rl/solve.js";
import { FIXED, HINT, MAP, RECENT, RULES } from "./world.js";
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
// the bench shows only habits she has actually formed: a tie means no favorite move there yet
const route = (w, Q, r) => routeAny(w, Q, r, CAP, { strict: true });
const CASES = [
  { key: "other", name: "Another loophole" },
  { key: "big", name: "Hint 3, still eats" },
  { key: "faster", name: "A hint that speeds her up" },
];
const fmt = (v, d = 1) => (v < 0 ? "\u2212" : "+") + Math.abs(v).toFixed(d);

const state = {
  rule: "eat", h: HINT.tour, habit: false, seed: 2,
  Q: table(world), rand: stream(2, 7), at: world.start, moves: 0, paid: 0, trail: [world.start],
  log: [], firstEat: null, lastPay: null, born: false, found: new Set(), event: null,
  base: new Map(), // seed -> trip on which treats only first got her route to the bowl
};
let rules = makeRules(world, state.rule, state.h, FIXED.gamma);
const remake = () => { rules = makeRules(world, state.rule, state.h, FIXED.gamma); };

function newSiggy(seed = state.seed) {
  clock.pause();
  state.seed = seed;
  state.Q = table(world); state.rand = stream(seed, 7);
  state.at = world.start; state.moves = 0; state.paid = 0; state.trail = [world.start];
  state.log = []; state.firstEat = null; state.lastPay = null;
  state.born = hunting();
}
function move() {
  // her habit: no exploring and no learning, so watching it doesn't change it (the reviews' catch)
  const o = state.habit ? { ...FIXED, eps: 0, alpha: 0 } : { ...FIXED };
  const s = state.at;
  const e = stepOnce(world, state.Q, s, o, state.rand, rules);
  state.lastPay = { r: e.r, hint: rules.hint(s, e.s2), ate: e.done };
  state.at = e.s2; state.moves += 1; state.paid += e.r; state.trail.push(e.s2);
  if (e.done || state.moves >= CAP) {
    state.log.push({ end: e.done ? "B" : "nap", moves: state.moves, paid: state.paid, rule: state.rule, h: state.h });
    state.at = world.start; state.moves = 0; state.paid = 0; state.trail = [world.start];
    if (state.firstEat === null && route(world, state.Q, rules).end === "B") state.firstEat = state.log.length;
  }
}
const clock = createClock({
  rate: 5, fastRate: 1500,
  tick: (k) => { for (let i = 0; i < k; i++) move(); checkCases(); tour.draw(); return true; },
  onChange: () => tour.draw(),
});
const syncBar = wireBar(need("[data-group='play']"), clock);
const maze = createMaze(need("#maze"), world, {
  icons: { B: "/art/thing-bowl.webp", siggy: "/art/siggy-face-happy.webp" },
  labels: { B: `+${PRIZE}` },
});

// ---------- the challenge ----------
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";
// treats only, same kitten: the trip her route first reaches the bowl (the same code as the bench)
function baseline(seed) {
  if (state.base.has(seed)) return state.base.get(seed);
  const eat = makeRules(world, "eat", 0, FIXED.gamma);
  const Q = table(world), rand = stream(seed, 7);
  let at = null;
  for (let k = 1; k <= 600 && at === null; k++) { trip(world, Q, FIXED, rand, eat); if (route(world, Q, eat).end === "B") at = k; }
  state.base.set(seed, at);
  return at;
}
function found(key) {
  if (state.found.has(key)) return;
  state.found.add(key);
  state.event = key;
  need("#announce").textContent = `Found: ${CASES.find((c) => c.key === key).name}. ${state.found.size} of ${CASES.length}.`;
  tour.save({ found: [...state.found], ...(state.found.size === CASES.length ? { solved: true } : {}) });
}
// does the deal itself have a loophole? The exact answer key says (cached per deal). A route that
// reaches the bowl early in training can still turn into a loophole later; only a deal whose best
// behavior is eating counts as a hint that doesn't backfire.
const keyMemo = new Map();
function dealEats() {
  const k = `${state.rule}:${state.h}`;
  if (!keyMemo.has(k)) keyMemo.set(k, routeAny(world, solve(world, { gamma: FIXED.gamma }, rules).Q, rules).end === "B");
  return keyMemo.get(k);
}
function checkCases() {
  if (!hunting() || !state.born || state.log.length < 30) return;
  // trained under this rule and this hint size only, so the habit belongs to this deal
  const pure = state.log.every((t) => t.rule === state.rule && t.h === state.h);
  const r = route(world, state.Q, rules);
  // a real loophole: a loop she's settled into, passing beside the bowl where the near hint pays
  if (pure && state.rule === "near" && r.loop && r.path.slice(r.path.indexOf(r.path[r.path.length - 1])).some(besideBowl)) found("other");
  if (pure && state.h === HINT.max && state.rule !== "eat" && r.end === "B" && dealEats()) found("big");
  if (pure && state.rule !== "eat" && r.end === "B" && state.firstEat !== null && dealEats()) {
    const b = baseline(state.seed);
    if (b !== null && state.firstEat < b) found("faster");
  }
}

// ---------- what her route looks like, in words ----------
const BOWL = world.cells.indexOf("B");
function besideBowl(s) {
  return Math.abs((s % world.w) - (BOWL % world.w)) + Math.abs(Math.floor(s / world.w) - Math.floor(BOWL / world.w)) === 1;
}
// what eating straight away pays under the current deal: the 8-move route, every move's pay added
let eatPath = null;
function eatPay() {
  if (!eatPath) eatPath = routeAny(world, solve(world, { gamma: FIXED.gamma }, makeRules(world, "eat", 0, FIXED.gamma)).Q, makeRules(world, "eat", 0, FIXED.gamma)).path;
  let pay = 0;
  for (let i = 1; i < eatPath.length; i++) pay += rules.reward(world, eatPath[i - 1], eatPath[i]);
  return pay;
}
function habitWords(r) {
  if (r.end === "B") return `${r.path.length - 1} moves to the bowl, and she eats`;
  if (r.end === "undecided") return r.path.length === 1 ? "none yet: she has no favorite move at the door" : "none yet: she reaches a square with no favorite move";
  if (r.end === "nap") return "wandering without eating";
  const p = r.path, last = p[p.length - 1], prev = p[p.length - 2];
  const nextToBowl = besideBowl;
  if (last === prev) return nextToBowl(last) ? "she sits beside the bowl, pawing at the wall, and never eats" : "she stays put, pawing at a wall, and never eats";
  const start = p.indexOf(last);
  if (p.length - 1 - start === 2) return `she paces back and forth between two squares${nextToBowl(last) || nextToBowl(prev) ? " beside the bowl" : ""}, and never eats`;
  return "she goes round in circles, and never eats";
}

// the same words in Siggy's own voice, for her card
const mine = (t) => t.replace(/\bshe sits\b/, "I sit").replace(/\bshe stays\b/, "I stay").replace(/\bshe paces\b/, "I pace")
  .replace(/\bshe goes\b/, "I go").replace("and she eats", "and I eat").replace("and never eats", "and never eat");

// ---------- render ----------
let lastMode = null;
function render() {
  if (tour.mode !== lastMode) { if (lastMode !== null) state.event = null; lastMode = tour.mode; }
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const r = route(world, state.Q, rules);
  maze.draw({ Q: state.Q, at: state.at, trail: state.trail, route: r, scale: 20 });

  $$('input[name="rule"]').forEach((x) => { x.checked = x.value === state.rule; });
  need("#hint").value = String(state.h);
  need("#hint-out").textContent = state.h.toFixed(1);
  need("#hint-row").classList.toggle("rl-dim", state.rule === "eat");
  $$('input[name="habit"]').forEach((x) => { x.checked = (x.value === "habit") === state.habit; });
  need("#deal").textContent = `The deal now: ${RULES.find((x) => x.key === state.rule).says.replace("the hint", `${state.h.toFixed(1)}`)}.`;
  syncBar();

  const trips = state.log.length, recent = state.log.slice(-RECENT);
  const ate = recent.filter((t) => t.end === "B").length;
  const avgPay = recent.length ? recent.reduce((a, t) => a + t.paid, 0) / recent.length : 0;
  const L = state.log[trips - 1];
  const lp = state.lastPay;
  need("#status").innerHTML = state.moves > 0
    ? `Trip ${trips + 1}, move ${state.moves}: paid ${fmt(state.paid)} so far.<small>Last move paid ${fmt(lp.r, 2)}${lp.ate ? " (she ate!)" : lp.hint > 0 ? " (hint)" : lp.hint < 0 ? " (hint, charged)" : ""}. ${state.habit ? "Her habit: no exploring, no learning, just watching." : "Learning: exploring one move in five."}</small>`
    : L ? `Trip ${trips} ${L.end === "B" ? "ended at the bowl: she ate" : "ended in a nap: no treats eaten"}. Pay: ${fmt(L.paid)}.<small>${state.habit ? "Her habit: no exploring, no learning, just watching." : "Learning: exploring one move in five."}</small>`
    : `A brand-new Siggy at the door.<small>She knows nothing yet. Press Step, Play or Fast-forward.</small>`;
  need("#t-trips").textContent = String(trips);
  need("#t-ate").textContent = recent.length ? `${ate} of ${recent.length}` : "–";
  need("#t-pay").textContent = recent.length ? avgPay.toFixed(1) : "–";
  need("#siggy-no").textContent = String(state.seed);
  need("#route-out").textContent = `Her habit (her route if she stopped exploring): ${habitWords(r)}.`;
  const dealTrips = (() => { let n = 0; for (let i = trips - 1; i >= 0 && state.log[i].rule === state.rule && state.log[i].h === state.h; i--) n++; return n; })();
  need("#deal-trips").textContent = state.log.length === dealTrips ? `${dealTrips} trips under this deal` : `${dealTrips} trips under this deal (and some under another: Replay to start clean)`;
  need("#first-out").textContent = state.firstEat !== null ? `Her route first reached the bowl after trip ${state.firstEat}.` : `Her route hasn't reached the bowl yet (${trips} trips).`;
  need("#maze").setAttribute("aria-label", `The room. ${need("#route-out").textContent} ${need("#deal").textContent}`);
  const strip = state.log.slice(-50);
  need("#log").innerHTML = strip.map((t) => `<i data-end="${t.end}"></i>`).join("");
  need("#log-out").textContent = recent.length
    ? `Last ${recent.length} trips: she ate on ${ate}; average pay ${avgPay.toFixed(1)} per trip (eating straight away pays about ${(PRIZE).toFixed(0)} plus any hints on the way).`
    : "No trips yet.";

  for (const c of CASES) {
    const got = state.found.has(c.key);
    const badge = need(`[data-case-key="${c.key}"]`);
    badge.dataset.found = String(got);
    badge.setAttribute("aria-label", `${c.name}: ${got ? "found" : "not yet"}`);
    const row = $(`[data-case-row="${c.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "found" : "not yet");
    }
  }
  const all = state.found.size === CASES.length;
  need("#case-count").textContent = `${state.found.size} of ${CASES.length}`;
  need("#challenge-status").textContent = all
    ? "All three. A loophole lives in the rule, not the learner, and some rules can be written so that no loophole pays."
    : verdict(r, dealTrips);
  need("[data-bench]").dataset.solved = String(all);
}

// The challenge's verdict after every trip and change (the stage's challenge line shows it too). It
// makes checkCases()'s checks in the same order and says the first one that fails. "This deal has
// no loophole" is the answer key's call (dealEats(), solve.js), the same test finds 2 and 3 use.
const NEXT = { other: "another loophole (the near-the-bowl hint)", big: "a hint of 3 that still eats", faster: "a hint that beats treats only" };
function verdict(r, dealTrips) {
  const k = state.found.size, done = `${k} of ${CASES.length} done.`;
  if (!hunting()) return `${done} Finds count from the tour's last step on, or in free play.`;
  const todo = CASES.filter((c) => !state.found.has(c.key)).map((c) => c.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (state.event) return `\u2713 ${CASES.find((c) => c.key === state.event).name}! ${done}${next}`;
  if (!state.born) return "This Siggy started in the tour, so she doesn't count: press Replay or New Siggy.";
  const trips = state.log.length;
  if (!trips) return `Pick a deal and a hint, then fast-forward 30 trips or more. ${done}`;
  if (dealTrips < trips) return "She learned part of this under another deal: press Replay to start clean.";
  const eats = r.end === "B";
  if (trips < 30) return `${eats ? "She eats" : "She doesn't eat yet"}, but only ${trips} of 30 trips under this deal: keep going.`;
  if (state.rule === "eat") return `Treats only can't tick anything: pick a deal with a hint. ${done}`;
  const fair = dealEats();
  if (!eats) {
    if (state.rule === "closer") return "That's the step-closer loophole from the tour: find 1 needs a different one.";
    if (fair) return `She never eats yet, but this deal has no loophole: keep going. ${done}`;
    if (state.rule === "near") return "This deal has a loophole, but she hasn't settled into a loop beside the bowl yet: keep going.";
    return `She never eats yet: keep going. ${done}`;
  }
  if (!fair) return `She eats for now, but this deal has a loophole, so it can't count for 2 or 3.${state.rule === "near" && todo.includes("other") ? " For 1, keep going." : ""}`;
  if (todo.includes("big") && state.h !== HINT.max) return `She eats, and this deal has no loophole. Find 2 needs the hint at ${HINT.max}.${todo.includes("faster") && state.firstEat !== null ? ` For 3: bowl after trip ${state.firstEat}; treats only needs ${baseline(state.seed) ?? "over 600"}.` : ""}`;
  if (todo.includes("faster") && state.firstEat !== null) {
    const b = baseline(state.seed);
    return `Not yet for 3: her route reached the bowl after trip ${state.firstEat}; treats only needs ${b ?? "over 600"} for this kitten. Try another hint or kitten.`;
  }
  return todo.length ? `She eats, and this deal has no loophole. ${done}${next}` : `${done}`;
}

function card({ mode, step }) {
  if (state.event) {
    const said = {
      other: () => `Found one! With the near-the-bowl hint, ${mine(habitWords(route(world, state.Q, rules)))}. A robot soccer player paid for touching the ball once did much the same.`,
      big: () => "Found! A hint of 3 and I still walk to the bowl and eat. The fair hint pays for progress, not for loops.",
      faster: () => `Found! My route reached the bowl after trip ${state.firstEat}; with treats only, this same kitten needed ${baseline(state.seed)}.`,
    }[state.event]();
    return { face: "amazed", say: `${said} ${state.found.size === CASES.length ? "That's all three!" : `${state.found.size} of ${CASES.length}.`}` };
  }
  const mixed = state.log.length >= 30 && !state.log.every((t) => t.rule === state.rule && t.h === state.h);
  if ((mode === "free" || step.id === "challenge") && mixed && state.found.size < CASES.length) {
    return { note: "I learned part of this under a different deal. For the tracker, press Replay so a brand-new me learns under this deal from scratch." };
  }
  if (mode === "free") {
    return { face: state.found.size === CASES.length ? "blep" : "happy", say: state.found.size === CASES.length
      ? "Everything found. Try “More to try” below: can you invent a rule that sounds sensible and still backfires?"
      : "Everything's on the bench. Three things to find: another loophole (not the step-closer one), a hint of 3 that still eats, and a hint that gets my route to the bowl faster than treats only." };
  }
  const trips = state.log.length, r = route(world, state.Q, rules);
  const recent = state.log.slice(-RECENT);
  const pay = recent.length ? recent.reduce((a, t) => a + t.paid, 0) / recent.length : 0;
  if ((step.id === "hint" || step.id === "literal") && trips >= 50 && r.loop) {
    const e = eatPay();
    const odd = pay < e
      ? ` That's less than the ${e.toFixed(1)} eating straight away would pay me. I'm pacing for a future the 40-move nap cuts off: I don't know about the nap, so I count pay as if a trip could go on.`
      : ` Eating straight away would pay me ${e.toFixed(1)}.`;
    return { note: `My habit now: ${mine(habitWords(r))}. Over my last ${recent.length} trips I was paid ${pay.toFixed(1)} on average.${odd}` };
  }
  if (step.id === "fair" && trips >= 50 && state.rule === "fair") return { note: r.end === "B" ? `My habit: ${mine(habitWords(r))}, with a hint of ${state.h.toFixed(1)}.` : "Not yet: keep going a little longer." };
  if (step.id === "faster") {
    const b = baseline(state.seed);
    const base = `With treats only, this kitten (no. ${state.seed}) needs ${b} trips.`;
    return { note: state.firstEat !== null ? `This time my route first reached the bowl after trip ${state.firstEat}${state.rule === "fair" ? ` with the fair hint (${state.h.toFixed(1)})` : ""}. ${base}` : base };
  }
  return {};
}

function apply(step) {
  const set = step.set;
  clock.pause();
  state.rule = set.rule; state.h = set.h; state.habit = set.habit;
  state.event = null;
  remake();
  newSiggy(set.seed);
}

// ---------- wiring ----------
$$('input[name="rule"]').forEach((x) => x.addEventListener("change", () => {
  if (!x.checked) return;
  state.rule = x.value; state.event = null; remake(); checkCases(); tour.draw();
}));
need("#hint").addEventListener("input", (e) => { state.h = Number(e.target.value); state.event = null; remake(); checkCases(); tour.draw(); });
$$('input[name="habit"]').forEach((x) => x.addEventListener("change", () => { if (x.checked) { state.habit = x.value === "habit"; tour.draw(); } }));
need("#new-siggy").addEventListener("click", () => { state.event = null; newSiggy((state.seed % 9999) + 1); tour.draw(); });
need("#replay").addEventListener("click", () => { state.event = null; newSiggy(state.seed); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:loophole", apply, render, card });
for (const k of tour.load().found || []) if (CASES.some((c) => c.key === k)) state.found.add(k);
tour.start();
