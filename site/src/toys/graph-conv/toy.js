// toy.js · the bench for "Neighborhood Watch": graph convolution on Zachary's karate club.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found a wrong try got only
//   "25 of 32 right · 2 wrong · 2 ties" in small mono, with nothing saying "not yet", and a find's
//   words in a card scrolled away and cleared on the next round. #challenge-status now says, after
//   every move, which job the clues are trying, what's missing (by member), and which way to go.)
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//   v0.2 (reviews/graph-conv-v1/): step 5's note compares the two clues' voices at the picked member;
//   the GCN's note says what a weight of 0 does; the legend says what darker means.
//
// Practical: one state object, one render(). Scores are never stored; render replays every round
// from the two revealed members with conv.js (the code the page shows) and judges each member's
// guess against the club it really joined. The map is the graphnet widget's dot view: a purple or
// orange tint for the guess (or for the real club, when the map shows the real clubs), a dashed
// outline for "hasn't heard yet", a ✗ or = tag for a wrong guess or a tie, a green outline for the
// revealed pair. The panel shows, for the picked member, exactly how much each friend's score
// counts under the rule in use. A job counts only from the learner's own moves, in the tour's last
// step or in free play, and stays ticked.
//
// Philosophical: "how much should a friend count?" is the whole chapter in one question. The panel
// answers it with a number for every friendship, so the learner never has to take the map's word.

import { createGraphView } from "../../widgets/graphnet/view.js";
import { num, big } from "../../widgets/graphnet/format.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { weightsFor, runLayers } from "./conv.js";
import { KARATE, NODES, F, CLUB, SIZE, R, HIT, HOW, WEIGHTS, MAX_ROUND, JOBS, JOB_PAIR, LEADERS, QUIET, EARSHOT, startScores, judge, tally, jobsNow, sweep, short, label } from "./world.js";

const KEY = "trcl-toys:graph-conv";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const h = (tag, attrs = {}, text) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };
const list = (xs) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const CLUBNAME = { hi: "Mr. Hi's club", off: "the officers' club" };

const state = {
  revealed: [0, 33], how: "sum", self: 1, friend: 1,
  round: 0, view: "guess", picked: 0,
  found: new Set(), event: null,
};
const opts = () => ({ how: state.how, self: state.self, friend: state.friend });
const show = () => (tour.mode === "free" ? SHOW_ALL : tour.step.show);
const rowsNow = () => judge(state.revealed, opts(), state.round);

// ---------- the map ----------
const view = createGraphView(need("#gc-map"), {
  nodes: NODES, size: SIZE, shape: "dot", r: R, hit: HIT, numPill: false,
  ariaLabel: "The karate club's friendship map. Use the arrow keys to move between members and Enter to pick one.",
  onPick: (i) => { state.picked = i; tour.draw(); },
  describe: (i) => {
    const r = rowsNow()[i];
    const bits = [label(i), `${F[i].length} friend${F[i].length > 1 ? "s" : ""}`];
    if (r.revealed) bits.push(`revealed: ${CLUBNAME[CLUB[i]]}`);
    else if (!r.reached) bits.push("hasn't heard yet");
    else if (!r.guess) bits.push("a tie, no guess");
    else bits.push(`guess: ${CLUBNAME[r.guess]}, ${r.right ? "right" : "wrong"}`);
    return bits.join(", ");
  },
});

// ---------- jobs ----------
const hunting = () => tour.mode === "free" || tour.step.id === "jobs";
function learnerMoved() {
  const now = jobsNow({ revealed: state.revealed, opts: opts(), round: state.round });
  if (!now.includes(state.event)) state.event = null;
  if (hunting()) {
    for (const j of now) {
      if (state.found.has(j)) continue;
      state.found.add(j);
      state.event = j;
      need("#announce").textContent = `Job done: ${JOBS.find((x) => x.key === j).name}. ${state.found.size} of ${JOBS.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw();
}
function rounds(n) {
  state.round = Math.max(0, Math.min(MAX_ROUND, state.round + n));
  const t = tally(rowsNow());
  need("#announce").textContent = `Round ${state.round}: ${t.right} of ${t.of} right.`;
  learnerMoved();
}
function reveal(i) {
  // one revealed member per club: a new one replaces its club's old one
  const k = CLUB[i] === "hi" ? 0 : 1;
  const next = [...state.revealed];
  next[k] = i;
  state.revealed = next;
  learnerMoved();
}

// ---------- render ----------
function render() {
  const sh = show();
  $$("[data-group]").forEach((g) => { g.hidden = !sh.includes(g.dataset.group); });
  const all = runLayers(startScores(state.revealed), F, state.round, opts());
  const hs = all[state.round], prev = state.round > 0 ? all[state.round - 1] : null;
  const rows = judge(state.revealed, opts(), state.round);
  const t = tally(rows);
  const biggest = Math.max(...hs.map(Math.abs));
  const real = state.view === "real";
  view.draw({
    edges: KARATE,
    text: NODES.map((_, i) => String(i + 1)),
    tint: rows.map((r, i) => (real
      ? { side: CLUB[i] === "hi" ? "a" : "b", strength: 0.8 }
      : r.revealed ? { side: CLUB[i] === "hi" ? "a" : "b", strength: 0.9 }
        : r.guess ? { side: r.guess === "hi" ? "a" : "b", strength: 0.25 + 0.6 * Math.min(1, Math.abs(r.score) / biggest) } : null)),
    badge: real ? [] : rows.map((r) => (r.revealed || !r.reached ? null : !r.guess ? "=" : r.right ? null : "\u2717")),
    dashed: real ? [] : rows.map((r) => !r.reached),
    cls: rows.map((r) => (r.revealed ? "is-source" : "")),
    picked: state.picked,
  });

  // the stage readout
  need("#gc-round").textContent = String(state.round);
  need("#gc-read").textContent = `${t.right} of ${t.of} right${t.wrong ? ` · ${t.wrong} wrong` : ""}${t.tie ? ` · ${t.tie} tie${t.tie > 1 ? "s" : ""}` : ""}${t.unheard ? ` · ${t.unheard} not reached` : ""}`;
  need("#gc-big").textContent = state.round === 0 ? "" : `biggest score ${big(biggest)}`;
  $$('input[name="gc-view"]').forEach((r) => { r.checked = r.value === state.view; });

  // revealed members
  need("#gc-hi").value = String(state.revealed[0]);
  need("#gc-off").value = String(state.revealed[1]);

  // how messages count
  $$('input[name="gc-how"]').forEach((r) => { r.checked = r.value === state.how; });
  for (const k of ["self", "friend"]) {
    const s = need(`#gc-${k}`);
    s.value = String(state[k]);
    s.setAttribute("aria-valuetext", num(state[k], 1));
    need(`[data-out="gc-${k}"]`).textContent = num(state[k], 1);
  }
  const gcn = state.how === "gcn";
  need("#gc-self-row").dataset.inactive = String(gcn);
  need("#gc-self").disabled = gcn;
  need("#gc-friend-label").textContent = gcn ? "Shared weight" : "Friends' weight";
  need("#gc-how-note").textContent = {
    sum: "New score = own weight × its score + friends' weight × (the friends' scores added up). A member with many friends adds up many numbers.",
    mean: "New score = own weight × its score + friends' weight × (the average of its friends' scores). GraphSAGE keeps these two weights apart.",
    gcn: "New score = weight × (its score ÷ (friends + 1), plus each friend's score ÷ √((its friends + 1) × (that friend's friends + 1))). One weight for all of it: any setting above 0 gives the same guesses here, only bigger or smaller scores; at 0 every score becomes 0 after one round.",
  }[state.how];

  // the picked member
  const i = state.picked, r = rows[i], w = weightsFor(i, F, opts());
  need("#gc-who").textContent = label(i);
  need("#gc-who-line").textContent = `${F[i].length} friend${F[i].length > 1 ? "s" : ""} · joined ${CLUBNAME[CLUB[i]]}${r.revealed ? " · revealed" : ""}`;
  need("#gc-score").textContent = `${num(hs[i])} after round ${state.round}`;
  need("#gc-guess").textContent = r.revealed ? "revealed (its club is one of the two clues)" : !r.reached ? "no guess: it hasn't heard from either revealed member yet" : !r.guess ? "no guess: a tie" : `${CLUBNAME[r.guess]} (${r.right ? "right \u2713" : "wrong \u2717"})`;
  const tb = need("#gc-weights");
  const line = (who, factor, old) => { const tr = h("tr"); tr.append(h("th", { scope: "row" }, who), h("td", {}, num(factor, 3)), h("td", {}, prev ? num(old) : "\u2013")); return tr; };
  tb.replaceChildren(line("its own score", w.own, prev ? prev[i] : 0), ...w.from.map(([j, c]) => line(short(j), c, prev ? prev[j] : 0)));
  need("#gc-weights-k").textContent = prev
    ? `New score: each weight × that score from round ${state.round - 1}, added up = ${num(hs[i])} (scores shown to 2 decimals; the toy keeps every digit).`
    : "Press One round to see these weights at work.";
  need("#gc-reveal-this").textContent = r.revealed ? `${short(i)} is revealed` : `Reveal ${short(i)} (for ${CLUBNAME[CLUB[i]]})`;
  need("#gc-reveal-this").disabled = r.revealed;

  // the check
  const wrong = rows.map((x, k) => (!x.revealed && x.guess && !x.right ? k : -1)).filter((k) => k >= 0);
  need("#gc-wrong").textContent = wrong.length ? `Wrong: ${list(wrong.map((k) => short(k)))}.` : t.right === t.of ? "Every guess is right." : "";

  // jobs
  const now = jobsNow({ revealed: state.revealed, opts: opts(), round: state.round });
  for (const j of JOBS) {
    const got = state.found.has(j.key);
    const b = need(`[data-job-key="${j.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now.includes(j.key));
    b.setAttribute("aria-label", `${j.name}: ${got ? "done" : "not yet"}`);
    const row = $(`[data-job-row="${j.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "done" : "not yet");
      $("[data-now]", row).textContent = now.includes(j.key) ? "the bench does this right now" : "";
    }
  }
  const solved = state.found.size === JOBS.length;
  need("#gc-job-count").textContent = `${state.found.size} of ${JOBS.length}`;
  need("#challenge-status").textContent = solved
    ? "All three. Well-placed clues travel far, turning down popular voices rescued a lopsided pair, and the right two clues can get every member right."
    : verdict(rows, t, now);
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// ---------- the challenge's verdict, after every move ----------
// The stage's challenge line shows this sentence too. The clues say which job is being tried: Mr. Hi
// with member 25 is Quiet the crowd, two clues that aren't leaders can be Within earshot (judged at
// round 2 or before), and any pair can be Perfect score. Every number is the toy's own tally.
const NEXT = { earshot: "two quiet clues, everyone by round 2", quiet: `Mr. Hi and member 25, ${QUIET} right`, perfect: "all 32 right" };
const members = (ks) => (ks.length > 4 ? `${ks.length} members` : `member${ks.length > 1 ? "s" : ""} ${list(ks.map((k) => String(k + 1)))}`);
function verdict(rows, t, now) {
  const n = state.found.size, done = `${n} of ${JOBS.length} done.`, r = state.round;
  if (!hunting()) return `${done} Jobs count from the tour's last step on, or in free play.`;
  const todo = JOBS.filter((j) => !state.found.has(j.key)).map((j) => j.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (state.event) return `\u2713 ${JOBS.find((j) => j.key === state.event).name}! ${done}${next}`;
  const isPair = JOB_PAIR.every((k) => state.revealed.includes(k));
  const quiet = !state.revealed.some((k) => LEADERS.includes(k));
  const unheardAt = (rs) => rs.map((x, k) => (!x.revealed && !x.reached ? k : -1)).filter((k) => k >= 0);
  // Quiet the crowd: only the GCN rule gets there (tests/graph-conv.test.js checks), and under it
  // the guesses depend only on the round, so the toy can say which way the right round lies.
  if (isPair && todo.includes("quiet")) {
    const say = `Not yet: ${t.right} of ${t.of} right with Mr. Hi and member 25; Quiet the crowd needs ${QUIET}.`;
    if (state.how !== "gcn") return `${say} Try the rule that turns popular voices down.`;
    if (state.friend === 0) return `${say} At weight 0 every score is 0: turn it up.`;
    const best = sweep(state.revealed, opts(), MAX_ROUND).findIndex((x) => x.right >= QUIET);
    return `${say} ${best > r ? "Keep pressing One round." : "It was better a few rounds back: press Back one."}`;
  }
  if (quiet && todo.includes("earshot") && r <= EARSHOT) {
    const left = unheardAt(rows);
    if (r < EARSHOT) return `${members(left)} not reached at round ${r}. Within earshot needs everyone by round ${EARSHOT}: press One round.`;
    return `Not yet: at round ${EARSHOT}, ${members(left)} haven't heard. Within earshot needs everyone: try a clue nearer them.`;
  }
  if (todo.includes("perfect") && !(isPair && todo.includes("quiet"))) {
    if (r === 0) return `Perfect score needs all ${t.of} right. Press One round.`;
    const wrong = rows.map((x, k) => (!x.revealed && x.guess && !x.right ? k : -1)).filter((k) => k >= 0);
    const missing = [wrong.length ? `wrong: ${members(wrong)}` : "", t.tie ? `${t.tie} tie${t.tie > 1 ? "s" : ""}` : "", t.unheard ? `${t.unheard} not reached` : ""].filter(Boolean).join("; ");
    return `Not yet: ${t.right} of ${t.of} right at round ${r} (${missing}). Perfect needs all ${t.of}.`;
  }
  if (quiet && todo.includes("earshot")) {
    const left = unheardAt(judge(state.revealed, opts(), EARSHOT));
    return left.length
      ? `Not yet for Within earshot: at round ${EARSHOT}, ${members(left)} hadn't heard. Try a clue nearer them.`
      : `Everyone had heard by round ${EARSHOT}, but it's judged round by round: press Back to 0, then One round twice.`;
  }
  const again = now.find((k) => state.found.has(k));
  if (again) return `\u2713 ${JOBS.find((j) => j.key === again).name} again (already ticked). ${done}${next}`;
  if (todo.includes("earshot")) return `Within earshot can't use Mr. Hi or John A.: pick two other clues. ${done}`;
  return `${done}${next}`;
}

// ---------- what Siggy says beyond the step's words ----------
function card({ mode, step }) {
  const said = {
    earshot: "Within earshot! Two quiet members, and everyone has heard by round 2. Somebody had to be near member 17's corner.",
    quiet: "Quiet the crowd! Turning down the popular voices let member 25's side be heard.",
    perfect: "A perfect score: all 32 right from just two clues.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === JOBS.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${JOBS.length}.`}` };
  }
  if (mode === "free") {
    const done = state.found.size === JOBS.length;
    return { face: done ? "blep" : "happy", say: done ? "Every job done. Try More to try: can any two clues keep someone out of earshot past round 3?" : "Everything's on the bench. Three jobs are waiting under the map." };
  }
  const t = tally(rowsNow());
  if (step.id === "reveal" && state.round >= 1) {
    const rows = rowsNow();
    const ties = rows.map((x, k) => (!x.revealed && x.reached && !x.guess ? k + 1 : null)).filter(Boolean);
    return { note: `Round ${state.round}: ${t.right} of ${t.of} right so far.${ties.length ? ` Members ${list(ties.map(String))} are friends with both leaders, so +1 and −1 cancel: a tie.` : ""}${t.unheard ? ` ${t.unheard} haven't heard from either leader yet.` : ""}` };
  }
  if (step.id === "check" && state.round >= 1) {
    const rows = rowsNow(), wrong = rows.map((x, k) => (!x.revealed && x.guess && !x.right ? k + 1 : null)).filter(Boolean);
    return { note: `Round ${state.round}: ${t.right} of ${t.of} right.${wrong.length ? ` Wrong: member ${list(wrong.map(String))}.` : ""}${t.unheard ? ` Not reached yet: ${t.unheard}.` : " Everyone has heard."}` };
  }
  if ((step.id === "loud" || step.id === "average") && state.round >= 1) {
    return { note: `Round ${state.round}: ${t.right} of ${t.of} right. Biggest score: ${big(Math.max(...runLayers(startScores(state.revealed), F, state.round, opts())[state.round].map(Math.abs)))}.` };
  }
  if (step.id === "gcn") {
    // the two clues' voices at the picked member, under the rule in use
    const w = weightsFor(state.picked, F, opts());
    const heard = state.revealed.map((c) => [c, w.from.find(([j]) => j === c)]).filter(([, x]) => x);
    if (heard.length) {
      const r = rowsNow()[state.picked];
      return { note: `Right now (${HOW[state.how].short}) ${short(state.picked)} takes ${list(heard.map(([c, x]) => `${num(x[1], 3)} × ${short(c)}'s score`))} each round, and ${num(w.own, 3)} × its own.${state.round >= 1 && !r.revealed ? ` Its guess after round ${state.round}: ${r.guess ? `${CLUBNAME[r.guess]} (${r.right ? "right" : "wrong"})` : r.reached ? "a tie" : "none yet"}.` : ""}` };
    }
  }
  if (step.id === "long" && state.round >= 1) return { note: `Round ${state.round}: ${t.right} of ${t.of} right.` };
  return {};
}

function apply(step) {
  const s = step.set || {};
  state.revealed = [...(s.revealed || [0, 33])];
  state.how = s.how || "sum";
  state.self = s.self ?? 1;
  state.friend = s.friend ?? 1;
  state.round = 0;
  state.view = s.view || "guess";
  state.picked = s.picked ?? 0;
  state.event = null;
}

// ---------- wiring ----------
need("#gc-one").addEventListener("click", () => rounds(1));
need("#gc-ten").addEventListener("click", () => rounds(10));
need("#gc-back").addEventListener("click", () => rounds(-1));
need("#gc-restart").addEventListener("click", () => { state.round = 0; learnerMoved(); });
$$('input[name="gc-view"]').forEach((r) => r.addEventListener("change", () => { state.view = r.value; tour.draw(); }));
$$('input[name="gc-how"]').forEach((r) => r.addEventListener("change", () => { state.how = r.value; learnerMoved(); }));
for (const k of ["self", "friend"]) {
  const s = need(`#gc-${k}`);
  Object.assign(s, { min: WEIGHTS.min, max: WEIGHTS.max, step: WEIGHTS.step });
  s.addEventListener("input", () => { state[k] = Number(s.value); learnerMoved(); });
}
need("#gc-hi").addEventListener("change", (e) => reveal(Number(e.target.value)));
need("#gc-off").addEventListener("change", (e) => reveal(Number(e.target.value)));
need("#gc-reveal-this").addEventListener("click", () => reveal(state.picked));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (JOBS.some((j) => j.key === k)) state.found.add(k);
tour.start();
