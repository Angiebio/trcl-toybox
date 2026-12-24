// toy.js · the bench for "Which Treat Jar?": four jars, one kitten at a time, and 200 kittens at once.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found "Dip 100: the moon
//   jar. A treat!" headlining a run that isn't a find, and a 200-kitten miss left as "61.7" in a
//   table against a goal of 40 the player had to remember. A finished run's headline now names her
//   favorite, and #challenge-status says after every run whether it counts, how far off it is, and
//   which way to turn the dial: the bands come from the page's build-time sweep, in #kitten-data.)
// v0.2 · 24DEC2026 · Flame Johnson (rl builder)
//   v0.2 (reviews/bandits-v1/): missed treats hidden until the lids lift; UCB1 scores as numbers.
//
// Practical: one state object, one render(). A single kitten's run is bandit.js's kitten() and
// dip(), the same code the page shows and run() uses, so a run on the bench and a run in the tests
// are the same dips. Changing the rule or the curiosity dial replays the kitten from the start, so
// two rules are always compared on the same luck. "Many kittens" runs the curious rule live
// (kittens.js, in slices so phones don't freeze); greedy and UCB1 don't depend on the dial, so the
// page worked them out at build time and hands them over in #kitten-data. Challenge ticks count
// only in the last tour step and free play, and only for runs and dial settings the learner made.
//
// Philosophical: dips are the only way to learn about a jar, here as for Siggy. Even the "you pick"
// mode uses the kitten's own luck, so a learner who plays by hand meets exactly the jars she does.

import { dip, doubt, guess, kitten } from "../../widgets/rl/bandit.js";
import { createJars } from "../../widgets/rl/jars.js";
import { createClock, wireBar } from "../../widgets/rl/clock.js";
import { drawLines } from "../../widgets/rl/chart.js";
import { kittensAsync } from "./kittens.js";
import { BEST, EPS, GOALS, JARS, KITTENS, RATES, SHORT_RUN, SUMMERS, favorite, ruleName } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const e = $(sel);
  if (!e) throw new Error(`toy.js: the page is missing ${sel}`);
  return e;
};
const n = (v) => v.toLocaleString("en-US");
const one = (v) => v.toFixed(1);
const pct = (v) => `${Math.round(v * 100)}%`;
const BUILT = JSON.parse(need("#kitten-data").textContent);

const state = {
  rule: "you", eps: EPS.tour, seed: 7, lids: false, summer: "short",
  kit: kitten(RATES, 7), last: null, dips: 0,
  live: { short: null, long: null },   // { eps, result } for the curious rule, per summer
  shown: { short: false, long: false }, // has the learner pressed Run for this summer (this step)?
  busy: false, progress: 0,
  found: new Set(), event: null,
  touchedEps: false,
  act: "kitten", // which the player did last: one kitten's dips, or a 200-kitten run (the verdict follows it)
};
const CASES = [
  { key: "stuck", name: "Greedy gets stuck" },
  { key: "short", name: `Short summer: under ${GOALS.short}` },
  { key: "long", name: `Long summer: under ${GOALS.long}` },
];

// ---------- one kitten ----------
function restart() {
  clock.pause();
  state.kit = kitten(RATES, state.seed);
  state.last = null;
  state.dips = 0;
}
function oneDip(j) {
  if (state.dips >= SHORT_RUN) return false;
  const e = j === undefined ? dip(state.kit, state.rule, state.eps) : dip(state.kit, "you", 0, j);
  state.dips += 1;
  state.last = { ...e, n: state.dips };
  return state.dips < SHORT_RUN;
}
const clock = createClock({
  rate: 6, fastRate: 240,
  tick: (k) => {
    if (state.rule === "you") return false;
    state.act = "kitten";
    let more = true;
    for (let i = 0; i < k && more; i++) more = oneDip();
    afterMove();
    return more;
  },
  onChange: () => tour.draw(),
});
const syncBar = wireBar(need("[data-group='play']"), clock);
const jars = createJars(need("[data-rl-jars]"), {
  names: JARS.map((j) => j.name),
  onPick: (j) => { if (state.rule === "you") { state.act = "kitten"; oneDip(j); afterMove(); } },
});

// ---------- the challenge ----------
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";
function found(key) {
  if (state.found.has(key)) return;
  state.found.add(key);
  state.event = key;
  need("#announce").textContent = `Found: ${CASES.find((c) => c.key === key).name}. ${state.found.size} of ${CASES.length}.`;
  tour.save({ found: [...state.found], ...(state.found.size === CASES.length ? { solved: true } : {}) });
}
function checkCases() {
  if (!hunting()) return;
  if (state.rule === "greedy" && state.dips >= SHORT_RUN && favorite(state.kit.beliefs) !== BEST) found("stuck");
  for (const s of ["short", "long"]) {
    const live = state.live[s];
    if (state.touchedEps && live && live.eps === state.eps && live.result.mean < GOALS[s]) found(s);
  }
}
function afterMove() {
  checkCases();
  tour.draw();
}

// ---------- many kittens ----------
async function runKittens() {
  if (state.busy) return;
  state.busy = true; state.progress = 0; state.act = "many";
  const summer = state.summer, eps = state.eps;
  tour.draw();
  const result = await kittensAsync("epsilon", SUMMERS[summer], eps, {
    onProgress: (p) => { state.progress = p; need("#kitten-progress").textContent = `Running kitten ${Math.round(p * KITTENS)} of ${KITTENS}…`; },
  });
  state.live[summer] = { eps, result };
  state.shown[summer] = true;
  state.busy = false;
  checkCases();
  tour.draw();
}

// ---------- render ----------
let lastMode = null;
function render() {
  if (tour.mode !== lastMode) { if (lastMode !== null) state.event = null; lastMode = tour.mode; }
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { if (g.dataset.group !== "play") g.hidden = !show.includes(g.dataset.group); });
  need("[data-group='play']").hidden = !show.includes("play");
  const b = state.kit.beliefs;
  const auto = state.rule !== "you";

  jars.draw({ beliefs: b, rates: RATES, lids: state.lids, doubt: state.rule === "ucb", last: state.last,
    pickable: !auto && state.dips < SHORT_RUN, guess, bonus: doubt });

  // the controls
  $$('input[name="rule"]').forEach((r) => { r.checked = r.value === state.rule; });
  need("#eps").value = String(state.eps);
  need("#eps-out").textContent = state.eps.toFixed(2);
  need("#eps").setAttribute("aria-valuetext", `${state.eps.toFixed(2)}: a random jar about ${Math.round(state.eps * 100)} dips in 100`);
  need("#eps-row").classList.toggle("rl-dim", state.rule !== "epsilon");
  need("#lids").checked = state.lids;
  $$('input[name="summer"]').forEach((r) => { r.checked = r.value === state.summer; });
  ["[data-rl-step]", "[data-rl-play]", "[data-rl-fast]"].forEach((s) => { need(s).disabled = !auto || state.dips >= SHORT_RUN; });
  syncBar();

  // the stage's words
  const last = state.last;
  const jarName = last ? JARS[last.j].name : "";
  // A finished run's headline is her favorite, the thing find 1 judges; the last dip's treat moves
  // to the small line (a big "A treat!" over a run that found nothing read like a win: the audit).
  const over = state.dips >= SHORT_RUN;
  const head = !last
    ? (auto ? `Kitten no. ${state.seed}, ready. Press Play or Step.` : "Tap a jar to give me a dip.")
    : over ? `All ${SHORT_RUN} dips done. Favorite: ${JARS[favorite(b)].name} (${b.tries[favorite(b)]} dips).`
    : `Dip ${state.dips}: ${jarName}. ${last.treat ? "A treat!" : "Empty."}`;
  const sub = over
    ? `Last dip: ${jarName}, ${last.treat ? "a treat" : "empty"}. Replay, or try the next kitten.`
    : auto ? `Choosing: ${ruleName(state.rule)}${state.rule === "epsilon" ? `, ${state.eps.toFixed(2)}` : ""}.` : `${SHORT_RUN - state.dips} dips left for this kitten.`;
  need("#status").innerHTML = `${head}<small>${sub}</small>`;
  need("#t-dips").textContent = `${state.dips} of ${SHORT_RUN}`;
  need("#t-treats").textContent = String(state.kit.treats);
  // missed treats are worked out from the hidden chances, so they'd give the answer away: they show
  // only once the lids are lifted (GPT's and Gemini's reviews)
  need("#t-missed").textContent = state.lids ? one(state.kit.missed) : "lift the lids";
  need("#kitten-no").textContent = String(state.seed);
  need("#face").src = `/art/siggy-face-${last && last.treat ? "happy" : last ? "puzzled" : "happy"}.webp`;

  // many kittens
  drawKittens();

  // the tracker and the rows below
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
    ? "All three. Exploring has a price and a payoff, and the right amount depends on how long you have."
    : verdict();
  need("[data-bench]").dataset.solved = String(all);
}

// The challenge's verdict after every move (the stage's challenge line shows it too), about whatever
// the player did last: one kitten's 100 dips, or a 200-kitten run. Which way to turn the dial comes
// from the page's build-time sweep (each summer's settings that clear the line are one unbroken
// band, the page checks), so "smaller" or "bigger" is a fact about these jars, not a guess.
const NEXT = { stuck: "Greedy and Next kitten, till one gets stuck", short: `under ${GOALS.short} in ${n(SUMMERS.short)} dips`, long: `under ${GOALS.long} in ${n(SUMMERS.long)} dips` };
function verdict() {
  const k = state.found.size, done = `${k} of ${CASES.length} done.`;
  if (!hunting()) return `${done} Finds count from the tour's last step on, or in free play.`;
  const todo = CASES.filter((c) => !state.found.has(c.key)).map((c) => c.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  const b = state.kit.beliefs, f = favorite(b);
  if (state.event === "stuck") return `\u2713 Stuck: kitten no. ${state.seed}'s favorite is ${JARS[f].name}, a worse jar. ${done}${next}`;
  if (state.event) return `\u2713 Under ${GOALS[state.event]}: ${one(state.live[state.event].result.mean)} missed at ${state.eps.toFixed(2)}. ${done}${next}`;
  if (state.act === "many") {
    const s = state.summer, live = state.live[s], dips = `${n(SUMMERS[s])} dips`;
    if (state.busy) return `Running ${n(KITTENS)} kittens\u2026`;
    if (!live || !state.shown[s]) return `Press Run ${n(KITTENS)} kittens for ${dips}. ${done}`;
    if (live.eps !== state.eps) return `The dial moved since that run: press Run ${n(KITTENS)} kittens again.`;
    const m = live.result.mean;
    if (m < GOALS[s]) return `\u2713 Under ${GOALS[s]} for ${dips} (already ticked). ${done}${next}`;
    const hi = BUILT.bands[s][1];
    return `Not yet: curious at ${state.eps.toFixed(2)} missed ${one(m)} on average; goal under ${GOALS[s]}. Try a ${state.eps > hi ? "smaller" : "bigger"} dial.`;
  }
  if (state.dips < SHORT_RUN) return todo[0] === "stuck" && state.rule === "greedy" && !state.dips
    ? `Greedy, kitten no. ${state.seed}: press Play to watch her ${SHORT_RUN} dips.`
    : `${done}${next}`;
  if (!todo.includes("stuck")) return `${done}${next}`;
  if (state.rule !== "greedy") return `Find 1 needs Greedy: choose it, then Next kitten. ${done}`;
  return `Not stuck: kitten no. ${state.seed}'s favorite is ${JARS[f].name}, the best one. Press Next kitten.`;
}

function drawKittens() {
  const s = state.summer, H = SUMMERS[s];
  const live = state.live[s];
  const ready = state.shown[s] && live;
  const stale = ready && live.eps !== state.eps;
  const built = BUILT[s];
  const series = ready ? [
    { key: "greedy", label: "greedy", points: built.greedy.curve },
    { key: "epsilon", label: `curious ${live.eps.toFixed(2)}`, points: live.result.curve },
    { key: "ucb", label: "doubt (UCB1)", points: built.ucb.curve },
  ] : [];
  const yMax = ready ? Math.max(...series.map((x) => x.points.at(-1)[1])) : 10;
  drawLines(need("#kitten-chart"), { series, xMax: H, yMax, xLabel: "dips", yLabel: "missed treats (average)" });
  need("#kitten-progress").textContent = state.busy ? `Running kitten ${Math.round(state.progress * KITTENS)} of ${KITTENS}…`
    : !ready ? `Not run yet for ${n(H)} dips.`
    : stale ? `The dial has moved since this run (it was ${live.eps.toFixed(2)}). Run again to compare.`
    : `${n(KITTENS)} kittens, ${n(H)} dips each.`;
  need("#run-kittens").disabled = state.busy;
  need("#run-kittens").textContent = `Run ${n(KITTENS)} kittens`;
  const rows = ready ? [
    ["greedy", "Greedy", built.greedy],
    ["epsilon", `Curious, ${live.eps.toFixed(2)}`, live.result],
    ["ucb", "Benefit of the doubt (UCB1)", built.ucb],
  ] : [];
  need("#kitten-rows").innerHTML = rows.map(([k, name, r]) =>
    `<tr><td><span class="rl-sw rl-sw--${k}" aria-hidden="true"></span>${name}</td><td>${one(r.mean)}</td><td>${Math.round(r.bestShare * KITTENS)} (${pct(r.bestShare)})</td><td>${one(r.lastStretch)}</td></tr>`).join("");
  need("#kitten-table").hidden = !ready;
  need("#kitten-chart").setAttribute("aria-label", ready
    ? `Average missed treats over ${n(H)} dips: greedy ${one(built.greedy.mean)}, curious at ${live.eps.toFixed(2)} ${one(live.result.mean)}, benefit of the doubt ${one(built.ucb.mean)}.`
    : "The chart is empty until you run the kittens.");
}

// ---------- Siggy's words beyond the step's own ----------
function card({ mode, step }) {
  const b = state.kit.beliefs, f = favorite(b), done = state.dips >= SHORT_RUN;
  if (state.event) {
    const said = {
      stuck: () => `Found one: kitten no. ${state.seed} got stuck on ${JARS[f].name} and dipped into the moon jar only ${b.tries[BEST]} time${b.tries[BEST] === 1 ? "" : "s"}.`,
      short: () => `Under ${GOALS.short}! At ${state.eps.toFixed(2)}, ${n(KITTENS)} kittens missed ${one(state.live.short?.result.mean ?? 0)} treats on average in ${n(SUMMERS.short)} dips.`,
      long: () => `Under ${GOALS.long}! At ${state.eps.toFixed(2)}, ${n(KITTENS)} kittens missed ${one(state.live.long?.result.mean ?? 0)} treats on average in ${n(SUMMERS.long)} dips.`,
    }[state.event]();
    return { face: "amazed", say: `${said} ${state.found.size === CASES.length ? "That's all three!" : `${state.found.size} of ${CASES.length}.`}` };
  }
  if (mode === "free") {
    return { face: state.found.size === CASES.length ? "blep" : "happy",
      say: state.found.size === CASES.length
        ? "Everything found. Try “More to try” below, or play the jars by hand and see if you can beat my rules."
        : "Everything's on the bench. The three things to find: a greedy kitten who gets stuck, and curiosity settings that beat the line for each summer." };
  }
  if (step.id === "lids" && state.dips < 5) return { note: "You haven't given me many dips yet. Tap the jars now: this step keeps counting." };
  if (step.id === "greedy" && done) {
    const stuck = f !== BEST;
    const first = b.tries[BEST] === 1 && b.treats[BEST] === 0;
    return { face: stuck ? "puzzled" : "happy", note: stuck
      ? `Stuck! My favorite is ${JARS[f].name}.${first ? " The moon jar came up empty on my first taste, so I never went back." : ""} Lift the lids: the moon jar is really the best, ${pct(RATES[BEST])}.`
      : `This kitten found the moon jar, the best one (${b.tries[BEST]} of ${SHORT_RUN} dips). Greedy doesn't always get stuck. Kitten no. ${STEPS.find((s) => s.id === "greedy").set.seed} did.` };
  }
  if (step.id === "curious" && done) {
    return { note: `This time my favorite is ${JARS[f].name}: ${b.tries[f]} of my ${SHORT_RUN} dips. ${f === BEST ? "That's the best jar." : "Not the best jar: try Replay with a different dial."}` };
  }
  const live = state.live[state.summer], built = BUILT[state.summer];
  if (step.id === "kittens" && state.shown.short && state.live.short) {
    const g = built.greedy, e = state.live.short;
    return { note: `Greedy: ${one(g.mean)} missed treats on average, and ${Math.round((1 - g.bestShare) * KITTENS)} of ${KITTENS} kittens ended up favoring a worse jar. Curious at ${e.eps.toFixed(2)}: ${one(e.result.mean)}, and ${Math.round((1 - e.result.bestShare) * KITTENS)} of ${KITTENS}.` };
  }
  if (step.id === "summer" && state.summer === "long" && state.shown.long && live) {
    return { note: `In the last 1,000 of ${n(SUMMERS.long)} dips, greedy kittens missed ${one(built.greedy.lastStretch)} treats on average, curious ones (${live.eps.toFixed(2)}) ${one(live.result.lastStretch)}, and the benefit of the doubt ${one(built.ucb.lastStretch)}. ${step.note}` };
  }
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set;
  clock.pause();
  state.rule = set.rule;
  state.eps = set.eps;
  state.lids = set.lids;
  state.summer = set.summer;
  state.touchedEps = false;
  state.event = null;
  state.act = "kitten";
  state.shown = { short: false, long: false };
  if (!set.keep) { state.seed = set.seed; restart(); }
}

// ---------- wiring ----------
$$('input[name="rule"]').forEach((r) => r.addEventListener("change", () => {
  if (!r.checked) return;
  state.rule = r.value; state.event = null; state.act = "kitten";
  restart(); tour.draw();
}));
need("#eps").addEventListener("input", (e) => {
  state.eps = Number(e.target.value);
  state.touchedEps = true; state.event = null;
  if (state.live[state.summer]) state.act = "many"; // the run on screen is now from another dial setting
  if (state.rule === "epsilon") restart();
  tour.draw();
});
need("#lids").addEventListener("change", (e) => { state.lids = e.target.checked; tour.draw(); });
$$('input[name="summer"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { state.summer = r.value; state.act = "many"; tour.draw(); } }));
need("#run-kittens").addEventListener("click", () => { state.event = null; runKittens(); });
need("#replay").addEventListener("click", () => { state.event = null; state.act = "kitten"; restart(); tour.draw(); });
need("#next-kitten").addEventListener("click", () => { state.event = null; state.act = "kitten"; state.seed = (state.seed % 9999) + 1; restart(); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:bandits", apply, render, card });
for (const k of tour.load().found || []) if (CASES.some((c) => c.key === k)) state.found.add(k);
tour.start();
