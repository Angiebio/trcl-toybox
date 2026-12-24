// toy.js · the bench for "Learn the Habit": four jars, Siggy's odds, one kitten at a time and 200 at once.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found a kitten's "Habit moon"
//   (the best jar, so not find 1) with nothing saying so, and a litter's result left as a sentence
//   to compare with "at least 199" by hand. #challenge-status now says after every run which find
//   it's about, whether it counts, how far off it is, and which way to move the nudge size: the
//   bands come from the page's build-time sweep, in #policy-data. A finished run's headline is her
//   habit, not the last dip's "A treat!".)
// v0.2 · 24DEC2026 · Flame Johnson (policy builder)
//   v0.2 (reviews/policy-v1/): Siggy's dip notes say what the bars really did (an unpicked bar can move
//   with the picked one); the exact line is an average over every way the next dip could go; the 4
//   points' note names the mechanism (pay and usual both rise by 4); "equal odds", not "even odds".
//
// Practical: one state object, one render(). A single kitten's run is gradient.js's kitten() and
// dip(), the same code the page shows and litter.js runs, so a run on the bench and a run in the
// tests are the same dips. Changing the nudge size, the comparison or the 4 points replays the
// kitten from the start, so two settings are always compared on the same luck. "Run 200 kittens"
// runs litter.js live (in slices, so phones don't freeze) and keeps the last two runs side by side.
// Toy 11.1's numbers and the challenge's line come from the page, worked out at build time, in
// #policy-data. Challenge ticks count only in the last tour step and in free play, and only for
// settings the learner made since the bench last took a preset.
//
// Philosophical: the learner holds the clock and the nudge size, never Siggy's paw. She chooses by
// rolling her own odds, because that is the one thing the method needs to stay honest.

import { BONUS, BEST, DIPS, HABIT, JARS, KITTENS, RATES, STOPS, TOUR, stopOf } from "./world.js";
import { dip, kitten, odds } from "../../widgets/rl/gradient.js";
import { habitOf, litterAsync, nextNudge } from "./litter.js";
import { createOdds, percents, pctText, signed } from "../../widgets/rl/odds.js";
import { drawSquares } from "../../widgets/rl/squares.js";
import { createClock, wireBar } from "../../widgets/rl/clock.js";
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
const two = (v) => v.toFixed(2);
const three = (v) => (Math.abs(v) < 0.0005 && v !== 0 ? `${v < 0 ? "\u2212" : "+"}<0.001` : signed(v, 3));
const DATA = JSON.parse(need("#policy-data").textContent);
const jarName = (j) => JARS[j].name;
const short = (j) => JARS[j].short.toLowerCase();

const state = {
  stop: stopOf(TOUR.step), compare: true, bonus: false, seed: STEPS[0].set.seed, lids: false,
  kit: null, last: null, was: null, first: null, firstWrong: null, cur: -1, firstAt: [],
  runs: [], busy: false, progress: 0,
  found: new Set(), event: null, touched: false, touchedStop: false,
  lastAct: "none", // which came last, a dip or a litter (Siggy talks about the newer one)
};
const opts = () => ({ step: STOPS[state.stop], compare: state.compare, bonus: state.bonus ? BONUS : 0 });
const label = (o) => `${two(o.step)}, ${o.compare ? "her usual" : "against 0"}${o.bonus ? ", +4 points" : ""}`;
const CASES = [
  { key: "wrong", name: "A habit for a worse jar" },
  { key: "good", name: `At least ${DATA.goals.good} moon habits` },
  { key: "missed", name: `Under ${one(DATA.target)} missed treats` },
];

// ---------- one kitten ----------
function restart() {
  clock.pause();
  state.kit = kitten(RATES, state.seed);
  state.last = null; state.was = null; state.first = null; state.firstWrong = null;
  state.cur = -1; state.firstAt = JARS.map(() => null);
  state.lastAct = "none";
}
function oneDip() {
  const kit = state.kit;
  if (kit.dips >= DIPS) return false;
  state.was = odds(kit.lean);
  const e = dip(kit, opts());
  state.last = { ...e, n: kit.dips };
  state.lastAct = "dip";
  const h = habitOf(odds(kit.lean));
  if (h >= 0 && !state.first) state.first = { t: kit.dips, j: h };
  if (h >= 0 && h !== BEST && !state.firstWrong) state.firstWrong = { t: kit.dips, j: h };
  state.cur = h;
  if (h >= 0 && state.firstAt[h] === null) state.firstAt[h] = kit.dips;
  return kit.dips < DIPS;
}
const clock = createClock({
  rate: 8, fastRate: 400,
  tick: (k) => {
    let more = true;
    for (let i = 0; i < k && more; i++) more = oneDip();
    afterMove();
    return more;
  },
  onChange: () => tour.draw(),
});
const syncBar = wireBar(need("[data-group='play']"), clock);
const view = createOdds(need("[data-pg-jars]"), { names: JARS.map((j) => j.name) });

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
  if (state.touched && state.compare && state.firstWrong) found("wrong");
  const r = state.runs[0];
  if (!r || !state.touchedStop || r.result.opts.step !== STOPS[state.stop]) return;
  if (r.result.good >= DATA.goals.good) found("good");
  if (r.result.missed < DATA.target) found("missed");
}
function afterMove() { checkCases(); tour.draw(); }

// ---------- 200 kittens ----------
async function runLitter() {
  if (state.busy) return;
  state.busy = true; state.progress = 0;
  const o = opts();
  tour.draw();
  const result = await litterAsync(o, {
    onProgress: (p) => { state.progress = p; need("#litter-progress").textContent = `Running kitten ${Math.round(p * KITTENS)} of ${KITTENS}…`; },
  });
  state.runs.unshift({ label: label(o), result });
  state.runs.length = Math.min(state.runs.length, 2);
  state.busy = false;
  state.lastAct = "litter";
  checkCases();
  tour.draw();
}

// ---------- render ----------
let lastMode = null;
function render() {
  if (tour.mode !== lastMode) { if (lastMode !== null) state.event = null; lastMode = tour.mode; }
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { if (g.dataset.group !== "play") g.hidden = !show.includes(g.dataset.group); });
  const kit = state.kit, p = odds(kit.lean), o = opts();

  view.draw({ p, lean: kit.lean, was: state.was, rates: RATES, lids: state.lids, last: state.last, line: HABIT });

  // the controls
  need("#nudge").value = String(state.stop);
  need("#nudge-out").textContent = two(o.step);
  need("#nudge").setAttribute("aria-valuetext", `${two(o.step)}${o.step === TOUR.step ? ", the tour's setting" : ""}`);
  need("#compare").checked = state.compare;
  need("#bonus").checked = state.bonus;
  need("#lids").checked = state.lids;
  ["[data-rl-step]", "[data-rl-play]", "[data-rl-fast]"].forEach((s) => { need(s).disabled = kit.dips >= DIPS; });
  syncBar();

  // the stage's words
  need("#status").innerHTML = `${headline(p)}<small>${subline(p)}</small>`;
  need("#t-dips").textContent = `${n(kit.dips)} of ${n(DIPS)}`;
  need("#t-treats").textContent = n(kit.treats);
  need("#t-usual").textContent = kit.dips ? two(kit.usual) : "none yet";
  need("#t-habit").textContent = state.cur >= 0 ? `${short(state.cur)} (first at dip ${n(state.firstAt[state.cur])})` : state.first ? "none now" : "none yet";
  need("#t-missed").textContent = state.lids ? one(kit.missed) : "lift the lids";
  need("#kitten-no").textContent = String(state.seed);
  need("#face").src = `/art/siggy-face-${!state.last ? "happy" : state.last.surprise > 0 ? "happy" : state.last.surprise < 0 ? "puzzled" : "blep"}.webp`;
  drawExact(p, o);
  drawLitter();
  drawCases();
}

function headline(p) {
  const kit = state.kit, e = state.last;
  if (!e) return `Kitten no. ${state.seed}, ready: equal odds, 25% each. Press Step or Play.`;
  // a finished run's headline is how it ended (her habit), not the last dip: a big "A treat!" over a
  // run that found nothing read like a win (the audit's catch on Toy 11.1, the same here)
  if (kit.dips >= DIPS) return finalLine(p);
  const what = `Dip ${n(e.n)}: ${jarName(e.j)}. ${e.treat ? "A treat!" : "Empty."}`;
  if (e.n === 1 && state.compare) return `${what} Her first dip is her usual (${two(e.pay)}): nothing to compare with yet, so no nudge.`;
  const pay = state.bonus ? `Pay ${e.pay} (${e.treat ? "a treat" : "no treat"} + 4 for dipping)` : `Pay ${e.pay}`;
  const vs = state.compare ? `her usual ${two(e.against)}` : "0";
  if (e.surprise === 0) return `${what} ${pay}, the same as ${vs}: no surprise, no nudge.`;
  const was = percents(state.was, HABIT)[e.j], now = percents(p, HABIT)[e.j];
  return `${what} ${pay} vs ${vs}: ${e.surprise > 0 ? "better" : "worse"} by ${two(Math.abs(e.surprise))}. ${JARS[e.j].short} odds ${pctText(was, state.was[e.j])} → ${pctText(now, p[e.j])}.`;
}
function subline(p) {
  const kit = state.kit, o = opts();
  const how = `Nudge size ${two(o.step)} · comparing with ${o.compare ? "her usual" : "0"}${o.bonus ? " · 4 points for every dip" : ""}`;
  if (kit.dips < DIPS) return how;
  const e = state.last;
  return `Last dip: ${jarName(e.j)}, ${e.treat ? "a treat" : "empty"}. Replay, or try the next kitten.`;
}
function finalLine(p) {
  const h = habitOf(p);
  const top = p.indexOf(Math.max(...p));
  return h >= 0
    ? `All ${n(DIPS)} dips done. A habit for ${jarName(h)} (${pctText(percents(p, HABIT)[h], p[h])}).`
    : `All ${n(DIPS)} dips done. No habit yet: her best odds are ${pctText(percents(p, HABIT)[top], p[top])}, for ${jarName(top)}.`;
}

// the next nudge, worked out exactly from the hidden chances (only with the lids lifted)
function drawExact(p, o) {
  const line = need("#exact");
  line.hidden = !state.lids;
  if (!state.lids) return;
  const kit = state.kit;
  if (!kit.dips) { line.textContent = "Behind the lids: once her first dip sets her usual, this line works out what her next nudge would be on average, over every way that dip could go."; return; }
  const a = nextNudge(p, RATES, o.step, o.bonus, kit.usual), b = nextNudge(p, RATES, o.step, o.bonus, 0);
  line.textContent = `Behind the lids, over every way her next dip could go: the moon jar's lean would move ${three(a.mean)} on average with her usual and ${three(b.mean)} against 0, with a typical swing of ${two(a.sd)} with her usual and ${two(b.sd)} against 0.`;
}

function drawLitter() {
  need("#run-litter").disabled = state.busy;
  need("#run-litter").textContent = `Run ${n(KITTENS)} kittens`;
  need("#run-settings").textContent = label(opts());
  need("#litter-progress").textContent = state.busy ? `Running kitten ${Math.round(state.progress * KITTENS)} of ${KITTENS}…`
    : !state.runs.length ? "Not run yet." : `Kittens no. 1 to ${KITTENS}, ${n(DIPS)} dips each.`;
  const names = JARS.map((j) => j.name);
  ["#squares-a", "#squares-b"].forEach((sel, i) => {
    const run = state.runs[i];
    const fig = need(sel).closest("figure");
    fig.hidden = !run;
    if (!run) return;
    drawSquares(need(sel), run.result.cells, { best: BEST, names, label: run.label });
    $("figcaption", fig).textContent = `${i === 0 ? "This run" : "The run before"}: ${run.label}`;
  });
  need("#litter-table").hidden = !state.runs.length;
  need("#litter-rows").innerHTML = state.runs.map((r) => {
    const x = r.result;
    return `<tr><td>${r.label}</td><td>${x.good}</td><td>${x.wrong}</td><td>${x.firstMedian == null ? "none" : n(x.firstMedian)}</td><td>${one(x.missed)}</td></tr>`;
  }).join("");
  const top = state.runs[0];
  need("#litter-story").hidden = !top;
  need("#nudge-check").hidden = !top;
  if (top) {
    const x = top.result, c = x.check, mineWord = x.opts.compare ? "her usual" : "0", otherWord = x.opts.compare ? "0" : "her usual";
    need("#litter-story").textContent = `${top.label}: ${x.good} kittens ended with a habit for the moon jar, ${x.wrong} with a habit for a worse jar, ${x.deciding} still deciding. ${x.formed ? `Half of the ${x.formed} habits had formed by dip ${n(x.firstMedian)}.` : "No kitten formed a habit."} ${x.ever ? `${x.ever} kitten${x.ever === 1 ? "" : "s"} had a habit for a worse jar at some point; ${x.climbed} of them climbed out.` : "No kitten ever had a habit for a worse jar."}`;
    need("#nudge-check").textContent = `The nudge check, dips 2 to 100 of all ${KITTENS} kittens: compared with ${mineWord}, the moon jar's lean moved ${three(c.mine.mean)} a dip on average, with a typical swing of ${two(c.mine.sd)}. Scored against ${otherWord} on the very same dips: ${three(c.other.mean)} on average, swinging ${two(c.other.sd)}.`;
  }
}

function drawCases() {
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
    ? "All three. The safest nudge and the thriftiest nudge aren't the same one, and comparing with her usual helps both."
    : verdict();
  need("[data-bench]").dataset.solved = String(all);
}

// ---------- the challenge's verdict, after every move ----------
// The stage's challenge line shows this sentence too. It follows whatever the player did last (one
// kitten's dips or a 200-kitten run) and makes the same checks checkCases() does. Which way to move
// the nudge comes from the page's build-time sweep: each line is cleared by one unbroken band of
// nudge sizes, and only when comparing with her usual (the page checks both).
const NEXT = { wrong: "a kitten with a worse-jar habit", good: `${DATA.goals.good}+ moon habits`, missed: `under ${one(DATA.target)} missed` };
function verdict() {
  const k = state.found.size, done = `${k} of ${CASES.length} done.`;
  if (!hunting()) return `${done} Finds count from the tour's last step on, or in free play.`;
  const todo = CASES.filter((c) => !state.found.has(c.key)).map((c) => c.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  const r = state.runs[0]?.result, step = STOPS[state.stop];
  if (state.event === "wrong") return `\u2713 Kitten no. ${state.seed}: a habit for ${jarName(state.firstWrong.j)}, a worse jar. ${done}${next}`;
  if (state.event === "good") return `\u2713 ${r.good} of ${KITTENS} moon habits at ${two(step)}! ${done}${next}`;
  if (state.event === "missed") return `\u2713 ${one(r.missed)} missed at ${two(step)}, under ${one(DATA.target)}! ${done}${next}`;
  if (state.lastAct === "litter" || state.busy) {
    if (state.busy) return `Running ${n(KITTENS)} kittens\u2026`;
    if (r.opts.step !== step || r.opts.compare !== state.compare || !!r.opts.bonus !== state.bonus) return `The settings moved since that run: press Run ${n(KITTENS)} kittens again.`;
    if (!r.opts.compare) return `Not yet: against 0 no nudge size gets there. Switch on comparing with her usual.`;
    const want = [];
    if (todo.includes("good") && r.good < DATA.goals.good) want.push({ say: `${r.good} moon habits (2 needs ${DATA.goals.good})`, tip: step > DATA.bands.good[1] ? "smaller" : "bigger", n: 2 });
    if (todo.includes("missed") && r.missed >= DATA.target) want.push({ say: `${one(r.missed)} missed (3 needs under ${one(DATA.target)})`, tip: step > DATA.bands.missed[1] ? "smaller" : "bigger", n: 3 });
    if (!want.length) return `\u2713 That run does what it can (already ticked). ${done}${next}`;
    if (!state.touchedStop) return `Not yet: ${want.map((w) => w.say).join(", ")}. That's the tour's nudge size: move it yourself.`;
    const tips = want.length > 1 && want[0].tip === want[1].tip ? `Try a ${want[0].tip} nudge.` : want.map((w, i) => `${i ? "for" : "For"} ${w.n}, try ${w.tip}`).join("; ") + ".";
    return `Not yet: ${want.map((w) => w.say).join(", ")}. ${tips}`;
  }
  if (!todo.includes("wrong")) return `${done}${next}`;
  const kit = state.kit;
  if (!kit.dips) return `Kitten no. ${state.seed}, ready. Press Play, or Run ${n(KITTENS)} kittens. ${done}`;
  if (state.firstWrong && !state.compare) return "A worse-jar habit, but against 0: find 1 needs comparing with her usual on.";
  if (state.firstWrong && !state.touched) return "A worse-jar habit, but on the tour's settings: change something (Next kitten, the nudge) to make it yours.";
  if (kit.dips < DIPS) return `Kitten no. ${state.seed}, dip ${n(kit.dips)} of ${n(DIPS)}: no worse-jar habit yet.`;
  const h = habitOf(odds(kit.lean));
  return h === BEST
    ? `Not yet: a moon habit (the best jar). Find 1 needs a worse one: try Next kitten.`
    : `Not yet: kitten no. ${state.seed} never formed a worse-jar habit. Try Next kitten, or a bigger nudge.`;
}

// ---------- Siggy's words beyond the step's own ----------
const bigNote = (r) => `At ${TOUR.big}, half of the kittens' habits had formed by dip ${n(r.firstMedian)}, and ${r.ever} of ${KITTENS} had a habit for a worse jar at some point. ${r.climbed} of those climbed out by dip ${n(DIPS)}; ${r.wrong} still had one.`;
function card({ mode, step }) {
  const kit = state.kit, p = odds(kit.lean), done = kit.dips >= DIPS;
  if (state.event) {
    const r = state.runs[0]?.result;
    const said = {
      wrong: () => `Found one: kitten no. ${state.seed} formed a habit for ${jarName(state.firstWrong.j)} at dip ${n(state.firstWrong.t)}, nudge size ${two(STOPS[state.stop])}.`,
      good: () => `At ${two(STOPS[state.stop])}, ${r.good} of ${KITTENS} kittens ended with a moon habit.`,
      missed: () => `At ${two(STOPS[state.stop])}, ${KITTENS} kittens missed ${one(r.missed)} treats on average, fewer than my ${one(DATA.target)}.`,
    }[state.event]();
    return { face: "amazed", say: `${said} ${state.found.size === CASES.length ? "That's all three!" : `${state.found.size} of ${CASES.length}.`}` };
  }
  if (mode === "free") {
    return { face: state.found.size === CASES.length ? "blep" : "happy",
      say: state.found.size === CASES.length
        ? "Everything found. Try “More to try” below, or hunt for the biggest nudge that still keeps every kitten honest."
        : "Everything's on the bench. The three things to find: a kitten with a habit for a worse jar (with her usual on), and nudge sizes that clear each line for 200 kittens." };
  }
  const id = step.id;
  if (id === "odds" && state.last && kit.dips <= 12) {
    const e = state.last;
    if (e.n === 1 && state.compare) return { note: "No nudge on the first dip: with nothing before it, it is its own usual." };
    if (e.surprise !== 0) {
      // say what the bars really did: the other leanings all move the other way, but odds are shared out
      // from all four at once, so an unpicked bar can move WITH the picked one (GPT's review caught this)
      const up = e.surprise > 0, others = [0, 1, 2, 3].filter((k) => k !== e.j);
      const against = others.filter((k) => (up ? p[k] < state.was[k] : p[k] > state.was[k]));
      const along = others.filter((k) => !against.includes(k));
      const list = (ks) => ks.map((k) => short(k)).join(" and ");
      const rest = !along.length
        ? ` The other three went ${up ? "down" : "up"} a little.`
        : ` My lean toward the other three went ${up ? "down" : "up"}, but odds are shared out from all four leanings at once, so the ${list(along)} ${along.length > 1 ? "jars'" : "jar's"} odds ${up ? "rose" : "fell"} a little too.`;
      return { note: `${up ? "Better" : "Worse"} than usual, so ${jarName(e.j)}'s odds went ${up ? "up" : "down"}.${rest}${up ? " One treat can't tell me whether that jar is any good, so it's only a nudge." : ""}` };
    }
    return { note: "Pay the same as my usual: no surprise, no nudge." };
  }
  if (id === "usual" && state.first) {
    return { note: `A habit! ${JARS[state.first.j].short}, at dip ${n(state.first.t)}.${state.lids ? ` It ${state.first.j === BEST ? "is" : "isn't"} the best jar.` : " Lift the lids: did I pick the best jar?"}` };
  }
  if (id === "zero") {
    if (state.compare && state.bonus && done) return { note: `The same dips as with no bonus at all: ${state.first ? `a habit for ${jarName(state.first.j)} at dip ${n(state.first.t)}` : "no habit"}. My pay and my usual both went up by 4, so their difference, the surprise, stayed the same.` };
    if (!state.compare && state.bonus && state.last && !done) {
      const e = state.last;
      return { note: `Every dip pays at least 4 points, so against 0 every dip is good news. After ${e.treat ? "a treat" : "an empty dip"} from ${jarName(e.j)}, its odds jumped to ${pctText(percents(p, HABIT)[e.j], p[e.j])}.` };
    }
    if (!state.compare && !state.bonus && state.firstWrong) return { note: `Against 0 I formed a habit for ${jarName(state.firstWrong.j)} at dip ${n(state.firstWrong.t)}, a worse jar.${done && habitOf(p) === BEST ? " I climbed out of it later; plenty of kittens don't." : ""}` };
  }
  const runs = state.runs;
  if (id === "litter" && runs.length >= 2 && runs[0].result.opts.compare !== runs[1].result.opts.compare) {
    const [u, z] = runs[0].result.opts.compare ? [runs[0].result, runs[1].result] : [runs[1].result, runs[0].result];
    return { note: `With my usual, ${u.wrong} of ${KITTENS} kittens ended with a habit for a worse jar; against 0, ${z.wrong}. And on the very same dips of my usual run, the nudges swung ${two(u.check.mine.sd)} with my usual and would have swung ${two(u.check.other.sd)} against 0, with almost the same average (${three(u.check.mine.mean)} and ${three(u.check.other.mean)}).` };
  }
  if (id === "big") {
    const r0 = runs[0]?.result, r = r0 && r0.opts.step === TOUR.big && r0.opts.compare ? r0 : null;
    const e = state.last;
    if (r && state.lastAct === "litter") return { note: bigNote(r) };
    if (!done && e && e.surprise > 0 && kit.dips <= 10) return { note: `One treat from ${jarName(e.j)}, better than usual by ${two(e.surprise)}, and at nudge size ${TOUR.big} its odds jumped from ${pctText(percents(state.was, HABIT)[e.j], state.was[e.j])} to ${pctText(percents(p, HABIT)[e.j], p[e.j])}.` };
    if (done && state.firstWrong) return { note: `A habit for ${jarName(state.firstWrong.j)} by dip ${n(state.firstWrong.t)}. In all ${n(DIPS)} dips I tried the moon jar ${kit.tries[BEST]} time${kit.tries[BEST] === 1 ? "" : "s"}.` };
    if (r) return { note: bigNote(r) };
  }
  if (id === "versus") {
    const r = runs[0]?.result, ref = DATA.ref;
    if (r && r.opts.step === TOUR.step && r.opts.compare && !r.opts.bonus) {
      return { note: `At ${two(TOUR.step)} I missed ${one(r.missed)} treats on average. Toy 11.1, same kittens: greedy ${one(ref.greedy)}, curious (${two(ref.epsTourAt)}) ${one(ref.epsTour)}, benefit of the doubt ${one(ref.ucb)}, and curious at its best (${two(ref.epsBestAt)}) ${one(ref.epsBest)}. Over only the first 100 dips, though, greedy missed ${one(ref.greedy100)} and I missed ${one(r.missed100)}.` };
    }
  }
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set;
  clock.pause();
  const same = state.kit && state.stop === stopOf(set.step) && state.compare === set.compare && state.bonus === set.bonus;
  state.stop = stopOf(set.step);
  state.compare = set.compare;
  state.bonus = set.bonus;
  state.lids = set.lids;
  state.touched = false; state.touchedStop = false;
  state.event = null;
  if (set.keep && same) return;
  if (!set.keep) state.seed = set.seed;
  restart();
}

// ---------- wiring ----------
const changed = () => { state.touched = true; state.event = null; restart(); tour.draw(); };
need("#nudge").addEventListener("input", (e) => { state.stop = Number(e.target.value); state.touchedStop = true; changed(); });
need("#compare").addEventListener("change", (e) => { state.compare = e.target.checked; changed(); });
need("#bonus").addEventListener("change", (e) => { state.bonus = e.target.checked; changed(); });
need("#lids").addEventListener("change", (e) => { state.lids = e.target.checked; tour.draw(); });
need("#run-litter").addEventListener("click", () => { state.event = null; runLitter(); });
need("#replay").addEventListener("click", () => { state.event = null; restart(); tour.draw(); });
need("#next-kitten").addEventListener("click", () => { state.seed = (state.seed % 9999) + 1; changed(); });

restart();
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:policy", apply, render, card });
for (const k of tour.load().found || []) if (CASES.some((c) => c.key === k)) state.found.add(k);
tour.start();
