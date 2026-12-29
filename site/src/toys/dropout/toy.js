// toy.js · the bench for Toy 5.5, "Practice with Missing Whiskers": two networks practice the same
// slides from the same start, one with dropout; compare them on slides neither has seen.
// v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: a comment put right. The plot already puts a dot on
//   every shown curve (curves plot.js, riders: "shown", which this toy uses); the printed guesses stay
//   because they give the two numbers, which the dots don't, and two near-equal guesses share one spot.)
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every try gets a plain answer
//   in #challenge-status, which tour.js mirrors into the pinned stage: keep 1 is no dropout at all;
//   each whisker tap says how much the no-dropout ouch rose and whether it's the most fragile one
//   ("That's the one!" was in the card, scrolled away under the stage). The stage's verdict compares
//   the same new-slide ouch as the table above it, with the typical miss beside it (it gave only the
//   miss, so the two read as different contests).
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dropout-gemini/): both guesses printed at the probe (the plot's rider only marks
//   one curve); the verdict gives each network's typical miss beside the ouch; every single-whisker
//   try is remembered in a list under the whiskers, so finding the worst one isn't a memory test.
//
// Practical: one state object, one render(). "Practice" trains both networks for 8,000 rounds
// (world.js trainRun's arithmetic, a few hundred rounds per frame so the curves move and the
// whiskers flicker with the real dropout masks). The curves widget draws both guesses, the
// practice slides and the new slides; the net widget draws the dropout network's eight whiskers,
// and tapping one switches it off in both networks at test time. Finished runs are cached by
// their settings, since the same seed always gives the same run.
// The challenge counts only the learner's own practice, in the challenge step or free play:
//   helps    a keep below 1 where dropout's new-slide ouch is lower than no dropout's
//   hurts    a keep below 1 where it's higher
//   fragile  exactly one whisker off, and it's the one that hurts the no-dropout guess the most
//
// Philosophical: the toy never tells the learner dropout is good. It puts two networks side by
// side on the same slides and lets the new slides decide, run by run, including the runs where
// dropout loses.

import { dice, fresh, guess, practice, averageThinned } from "./dropout.js";
import { NEW, ROUNDS, RATE, KEEP, practiceSlides, testOuch, damage } from "./world.js";
import { STEPS, SHOW_ALL, typicalMiss } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { createCurves } from "../../widgets/curves/plot.js";
import { createNet } from "../../widgets/net/view.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`dropout/toy.js: the page is missing ${sel}`);
  return el;
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const f4 = (v) => (v < 0.00005 ? "under 0.0001" : v.toFixed(4));
const N = 8;

const state = {
  seed: 17, keep: KEEP.start, world: "few", mode: "inverted",
  plain: null, drop: null, // finished runs: { net, testScale, data }
  live: null, // a run in progress: { plain, drop, t, rollP, rollD, data }
  probe: 0.5, off: new Set(), flicker: null, avg: false, teams: false, tried: new Map(),
  done: new Set(), event: null, running: false,
};
const crediting = () => tour.mode === "free" || tour.step.id === "challenge";
const showNow = () => (tour.mode === "free" ? SHOW_ALL : tour.step.show);
const keyOf = (seed, keep, world, mode) => `${seed}|${keep}|${world}|${mode}`;
const cache = new Map();

// ---------- practice, a slice at a time ----------
function begin() {
  const data = practiceSlides(state.seed, state.world);
  return {
    data, t: 0,
    plain: fresh(state.seed), drop: fresh(state.seed),
    rollP: dice(state.seed * 7919 + 13), rollD: dice(state.seed * 7919 + 13),
  };
}
function advance(live, n) {
  const scaleUp = state.mode === "inverted";
  for (let i = 0; i < n && live.t < ROUNDS; i++, live.t++) {
    live.plain = practice(live.plain, live.data, { keep: 1, rate: RATE, roll: live.rollP }).net;
    const r = practice(live.drop, live.data, { keep: state.keep, rate: RATE, roll: live.rollD, scaleUp });
    live.drop = r.net;
    state.flicker = state.keep < 1 ? r.on : null;
  }
}
const asRun = (net, data, keep) => ({ net, data, testScale: state.mode === "test" && keep < 1 ? keep : 1 });
function finish(live) {
  state.plain = asRun(live.plain, live.data, 1);
  state.drop = asRun(live.drop, live.data, state.keep);
  cache.set(keyOf(state.seed, state.keep, state.world, state.mode), { plain: state.plain, drop: state.drop });
  state.live = null;
  state.flicker = null;
}
function practiceAll(animate = true) {
  if (state.running) return;
  const hit = cache.get(keyOf(state.seed, state.keep, state.world, state.mode));
  state.off.clear(); state.tried.clear();
  state.event = null;
  if (hit && !animate) { state.plain = hit.plain; state.drop = hit.drop; return; }
  state.live = begin();
  state.plain = null; state.drop = null;
  if (!animate || reduced()) { advance(state.live, ROUNDS); finish(state.live); afterPractice(); return; }
  state.running = true;
  const tick = () => {
    advance(state.live, 200);
    if (state.live.t >= ROUNDS) { finish(state.live); state.running = false; afterPractice(); tour.draw(); return; }
    tour.draw();
    requestAnimationFrame(tick);
  };
  tick();
}
function afterPractice() {
  if (!crediting() || state.keep >= 1) return;
  const p = testOuch(state.plain), d = testOuch(state.drop);
  if (d < p && !state.done.has("helps")) { state.done.add("helps"); state.event = "helps"; }
  if (d > p && !state.done.has("hurts")) { state.done.add("hurts"); state.event = "hurts"; }
  need("#announce").textContent = `Practice done. New-slide ouch: ${f4(p)} without dropout, ${f4(d)} with it.`;
}
function unpractice() { state.plain = null; state.drop = null; state.live = null; state.off.clear(); state.tried.clear(); state.event = null; }

// ---------- the plot ----------
const curveOf = (key, run, label, tone, dash) => ({
  key, label, tone, dash, slope: () => null,
  f: (x) => guess(run.net, x, run.on || null, run.testScale).y,
});
const onMask = () => (state.off.size ? Array.from({ length: N }, (_, j) => !state.off.has(j)) : null);
const fit = createCurves(need("#fit"), {
  x: { min: 0, max: 1, step: 0.01, ticks: [0, 0.5, 1], label: "how hard she bats it →" },
  y: { min: -0.3, max: 1.5, ticks: [0, 0.5, 1, 1.5], label: "where it stops (from the chalk mark)" },
  fns: [{ key: "none", f: () => NaN, slope: () => null }], active: "none", show: [], riders: "shown", tangent: false,
  value: state.probe, height: 260,
  name: "How hard she bats the mouse: drag along the graph to read both guesses",
  valueText: (x) => probeWords(x),
  onInput: (x) => { state.probe = x; tour.draw(); },
});
function probeWords(x) {
  const parts = [`strength ${x.toFixed(2)}`];
  if (state.plain) parts.push(`no dropout guesses ${guess(state.plain.net, x, onMask(), state.plain.testScale).y.toFixed(2)}`);
  if (state.drop && showNow().includes("drop")) parts.push(`with dropout ${guess(state.drop.net, x, onMask(), state.drop.testScale).y.toFixed(2)}`);
  return parts.join(", ");
}

// ---------- the whiskers ----------
const view = createNet(need("#net"), {
  sizes: [1, N, 1], names: [["strength"], Array.from({ length: N }, (_, j) => `whisker ${j + 1}`), ["Siggy"]],
  w: 300, h: 300, r: 12, rOut: 24, pad: { l: 74, r: 40, t: 18, b: 22 }, maxGap: 34,
  narrow: { w: 300, h: 300, r: 12, rOut: 24, pad: { l: 30, r: 40, t: 30, b: 22 }, maxGap: 34 },
  valueDigits: 2, hideValues: [0, 1], face: "/art/siggy-face-happy.webp",
  pickable: (p) => p.kind === "node" && p.l === 1,
  onPick: (p) => {
    if (!state.plain || state.running) { need("#whisker-note").textContent = "Practice first: whiskers can be switched off once both networks have practiced."; return; }
    if (state.off.has(p.j)) state.off.delete(p.j); else state.off.add(p.j);
    state.event = null;
    // remember each single-whisker try: how much it raised the no-dropout network's new-slide ouch
    if (state.off.size === 1) { const j = [...state.off][0]; state.tried.set(j, damage(state.plain, j)); }
    if (crediting() && state.off.size === 1) {
      const worstJ = worstWhisker(state.plain);
      if (state.off.has(worstJ) && !state.done.has("fragile")) { state.done.add("fragile"); state.event = "fragile"; }
    }
    tour.draw();
  },
});
const worstWhisker = (run) => {
  let best = 0, at = 0;
  for (let j = 0; j < N; j++) { const d = damage(run, j); if (d > best) { best = d; at = j; } }
  return at;
};

// ---------- render ----------
let cardNow = {};
function render() {
  const show = showNow();
  $$("[data-group]").forEach((g) => { g.hidden = !g.dataset.group.split(" ").some((w) => show.includes(w)); });
  const showDrop = show.includes("drop");
  const live = state.live;
  const plainRun = live ? asRun(live.plain, live.data, 1) : state.plain;
  const dropRun = live ? asRun(live.drop, live.data, state.keep) : state.drop;
  const on = onMask();
  const fns = [], shown = [];
  if (plainRun) { fns.push(curveOf("plain", { ...plainRun, on }, "no dropout", "purple", true)); shown.push("plain"); }
  if (dropRun && showDrop) { fns.push(curveOf("drop", { ...dropRun, on }, "with dropout", "orange", false)); shown.push("drop"); }
  // the crowd: the 256-team average (exact), and five single teams
  let avgWords = "";
  if (show.includes("crowd") && state.drop && state.keep < 1) {
    if (state.avg) {
      const keep = state.keep, net = state.drop.net;
      const up = state.mode === "inverted";
      fns.push({ key: "avg", label: "256-team average", tone: "green", dash: true, slope: () => null, f: (x) => averageThinned(net, x, keep, up) });
      shown.push("avg");
      const x = state.probe, full = guess(net, x, null, state.drop.testScale).y;
      if (state.mode === "inverted") {
        // the teams practiced sending 1/keep times as much; their weighted average is the full network
        const avg = averageThinned(net, x, keep, true), short = averageThinned(net, x, keep, false);
        avgWords = `At strength ${x.toFixed(2)}: the 256-team average is ${avg.toFixed(4)}, the full network says ${full.toFixed(4)}. Without the 1/keep, the teams' average would be ${short.toFixed(4)}.`;
      } else {
        // the 2014 paper's way: teams practiced unscaled; at test every outgoing pull is times keep
        const avg = averageThinned(net, x, keep, false), plainFull = guess(net, x, null, 1).y;
        avgWords = `At strength ${x.toFixed(2)}: the 256-team average is ${avg.toFixed(4)}, and the full network with every outgoing pull × ${keep.toFixed(2)} says ${full.toFixed(4)}. Without the × keep, the full network would say ${plainFull.toFixed(4)}.`;
      }
    }
    if (state.teams) {
      const roll = dice(4242);
      for (let k = 0; k < 5; k++) {
        const team = Array.from({ length: N }, () => roll() < state.keep);
        const net = state.drop.net, sc = state.mode === "inverted" ? 1 / state.keep : 1;
        fns.push({ key: `team${k}`, f: (x) => guess(net, x, team, sc).y, slope: () => null });
      }
    }
  }
  if (!fns.length) fns.push({ key: "none", f: () => NaN, slope: () => null });
  const data = live ? live.data : practiceSlides(state.seed, state.world);
  fit.set({
    fns, show: shown, active: shown.includes("drop") ? "drop" : shown[0] || "none",
    faint: state.teams && show.includes("crowd") && state.drop ? [0, 1, 2, 3, 4].map((k) => `team${k}`) : [],
    riders: shown.length ? "shown" : "none", value: state.probe,
    points: [...NEW.map(([x, y]) => ({ x, y, kind: "test", r: 3.6 })), ...data.map(([x, y]) => ({ x, y, kind: "practice", r: 5 }))],
  });
  need("#avg-words").textContent = avgWords;

  // the readout: practice and new-slide ouch for each network
  const row = (run, sel) => {
    need(`${sel} [data-practice]`).textContent = run ? f4(testOuchOn(run, run.data)) : "…";
    need(`${sel} [data-new]`).textContent = run ? f4(testOuchOn(run, NEW)) : "…";
  };
  row(plainRun && !live ? state.plain : null, "#row-plain");
  row(dropRun && !live ? state.drop : null, "#row-drop");
  need("#keep-label").textContent = state.keep >= 1 ? "keep 1: no whisker ever sits out" : `keep ${state.keep.toFixed(2)}`;
  need("#rounds").textContent = live ? `${live.t.toLocaleString("en-US")} of ${ROUNDS.toLocaleString("en-US")} rounds` : state.plain ? `${ROUNDS.toLocaleString("en-US")} rounds done` : "not practiced yet";
  const better = state.plain && state.drop && state.keep < 1 ? testOuchOn(state.drop, NEW) < testOuchOn(state.plain, NEW) : null;
  // the new-slide ouch (the table's own column) and the typical miss beside it, each with as many
  // digits as it takes for "better" or "worse" to show in the numbers
  let missD = "", missP = "", ouchD = "", ouchP = "";
  if (better !== null) {
    const od = testOuchOn(state.drop, NEW), op = testOuchOn(state.plain, NEW);
    const md = typicalMiss(od), mp = typicalMiss(op);
    let k = 3;
    while (k < 6 && md.toFixed(k) === mp.toFixed(k)) k++;
    missD = md.toFixed(k); missP = mp.toFixed(k);
    let j = 4;
    while (j < 7 && od.toFixed(j) === op.toFixed(j)) j++;
    ouchD = od.toFixed(j); ouchP = op.toFixed(j);
  }
  need("#verdict").textContent = better === null ? ""
    : `Dropout did ${better ? "better" : "worse"} on the new slides this time: an ouch of ${ouchD} against ${ouchP} (a typical miss of ${missD} against ${missP}).`;
  // both guesses at the probe, in print: the plot marks each shown curve with a dot (riders: "shown"),
  // but a dot carries no number, and when the two guesses nearly agree one dot sits on the other
  const at = (run) => guess(run.net, state.probe, on, run.testScale).y.toFixed(2);
  need("#probe-words").textContent = !plainRun ? ""
    : `At ${state.probe.toFixed(2)}: no dropout ${at(plainRun)}${dropRun && showDrop ? ` · dropout ${at(dropRun)}` : ""}`;

  // the whiskers: the dropout network at the probe, flickering while it practices
  const netRun = dropRun || plainRun;
  if (netRun) {
    const layers = [
      { pull: netRun.net.w.map((w) => [w]), mood: netRun.net.b, bend: "tanh" },
      { pull: [netRun.net.v.map((v) => v * netRun.testScale)], mood: [netRun.net.c], bend: "none" },
    ];
    const g = guess(netRun.net, state.probe, on, netRun.testScale);
    const off = new Set();
    if (state.flicker) state.flicker.forEach((o, j) => { if (!o) off.add(`1:${j}`); });
    else state.off.forEach((j) => off.add(`1:${j}`));
    view.draw({ layers, run: { totals: [netRun.net.w.map((w, j) => w * (2 * state.probe - 1) + netRun.net.b[j]), [g.y]], answers: [[state.probe], g.h, [g.y]] }, off, show: { weights: false, grads: false } });
  }
  const dmg = state.off.size && state.plain ? [...state.off] : null;
  need("#whisker-note").textContent = !state.plain ? "Practice first; then tap a whisker to switch it off in both networks."
    : !dmg ? "Tap a whisker to switch it off in both networks (at test time)."
      : `With whisker${dmg.length > 1 ? "s" : ""} ${dmg.map((j) => j + 1).join(", ")} off: new-slide ouch without dropout ${f4(testOuchOn(state.plain, NEW, null))} → ${f4(testOuchOn(state.plain, NEW))}; with dropout ${f4(testOuchOn(state.drop, NEW, null))} → ${f4(testOuchOn(state.drop, NEW))}.`;
  need("#all-on").hidden = !state.off.size;
  const tried = [...state.tried.entries()].sort((a, b) => a[0] - b[0]);
  need("#tried-words").textContent = !tried.length ? ""
    : `Tried one at a time (no-dropout new-slide ouch, how much it rose): ${tried.map(([j, d]) => `whisker ${j + 1} ${Math.abs(d) < 0.00005 ? "under 0.0001" : `${d < 0 ? "\u2212" : "+"}${Math.abs(d).toFixed(4)}`}`).join(" · ")}`;

  // controls mirror state
  need("#keep").value = state.keep; need("#keep-out").textContent = state.keep.toFixed(2);
  $$('input[name="world"]').forEach((i) => { i.checked = i.value === state.world; });
  $$('input[name="mode"]').forEach((i) => { i.checked = i.value === state.mode; });
  need("#show-avg").checked = state.avg; need("#show-teams").checked = state.teams;
  need("#practice").disabled = state.running;

  // the tracker
  const parts = ["helps", "hurts", "fragile"];
  parts.forEach((k) => {
    const t = need(`[data-part="${k}"]`);
    t.dataset.right = String(state.done.has(k));
    t.setAttribute("aria-label", `${t.dataset.name}: ${state.done.has(k) ? "done" : "not yet"}`);
  });
  const n = parts.filter((k) => state.done.has(k)).length;
  need("#tracker-count").textContent = `${n} of 3`;
  const solved = n === 3;
  need("[data-bench]").dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All three: a keep where dropout helped, one where it hurt, and the whisker the memorizer leaned on most."
    : verdict({ n, better });
  const saved = tour.load();
  if ((saved.done || []).length !== state.done.size || (solved && !saved.solved)) tour.save({ done: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}
// Right or not, in words (24 Dec): the sentence the stage shows after every try. A part just done and
// what's next; keep 1 (no dropout at all); how this keep did; or, for a whisker tap, how much the
// no-dropout ouch rose and whether that's the most fragile one. Short: two lines in the pinned stage.
const NEXT = { helps: "a keep where it helps", hurts: "a keep where it hurts", fragile: "the most fragile whisker" };
const rose = (d) => (Math.abs(d) < 0.00005 ? "barely moved" : `${d < 0 ? "fell" : "rose"} ${Math.abs(d).toFixed(4)}`);
function verdict({ n, better }) {
  const of = `${n} of 3 done.`;
  const next = NEXT[["helps", "hurts", "fragile"].find((k) => !state.done.has(k))];
  const said = {
    helps: `\u2713 Dropout helped at keep ${state.keep.toFixed(2)}.`,
    hurts: `\u2713 Dropout hurt at keep ${state.keep.toFixed(2)}.`,
    fragile: `\u2713 That's the one: whisker ${[...state.off][0] + 1} is the most fragile.`,
  };
  if (state.event && said[state.event]) return `${said[state.event]} ${of} Next: ${next}.`;
  if (!crediting()) return `The tour is practice: parts count from its last step. ${of}`;
  if (state.running) return `Practicing\u2026 ${state.live ? state.live.t.toLocaleString("en-US") : ""} of ${ROUNDS.toLocaleString("en-US")} rounds. ${of}`;
  if (state.keep >= 1) return `Keep 1 is no dropout at all: lower the keep, then Practice. ${of}`;
  if (!state.plain) return `Keep ${state.keep.toFixed(2)}: press Practice to train both. ${of}`;
  if (state.off.size === 1) {
    const j = [...state.off][0];
    if (state.done.has("fragile")) return `Whisker ${j + 1} off: the no-dropout ouch ${rose(damage(state.plain, j))}. ${of}`;
    return `Whisker ${j + 1} off: the no-dropout ouch ${rose(damage(state.plain, j))}. Not the most fragile. ${of}`;
  }
  if (state.off.size > 1) return `${state.off.size} whiskers off: switch them back, then try one at a time. ${of}`;
  const run = better === null ? "" : `Keep ${state.keep.toFixed(2)}: dropout did ${better ? "better" : "worse"}. `;
  if (!state.done.has("helps") || !state.done.has("hurts")) return `${run}Now find ${next}. ${of}`;
  return `${run}Next: tap a whisker to switch it off. ${of}`;
}

// a run's ouch on some slides, with the whiskers the learner switched off left out (or `on` given)
function testOuchOn(run, slides, on = onMask()) {
  return slides.reduce((s, [x, y]) => s + 0.5 * (guess(run.net, x, on, run.testScale).y - y) ** 2, 0) / slides.length;
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const lines = {
    helps: { face: "amazed", say: "Dropout won this one: a lower ouch on the new slides. Now find a keep where it loses." },
    hurts: { face: "puzzled", say: "And here dropout lost: too much missing, or not enough to fix. It's a tool, not a promise." },
    fragile: { face: "blep", say: "That's the one! Without that whisker, my no-dropout guess falls apart. My dropout guess barely notices." },
  };
  if (state.event && lines[state.event]) return lines[state.event];
  if (cardNow.solved) return { face: "blep", say: "All three. In free play, try the 2014 paper's way of scaling, or 24 practice slides at every keep." };
  if (mode === "free") return { face: "happy", say: "Everything's on the bench: keep, practice slides, scaling, the 256-team average. Practice, compare the new-slide ouch, and switch whiskers off." };
  return {};
}

function apply(st) {
  const set = st.set || {};
  state.seed = set.seed ?? state.seed;
  state.keep = set.keep ?? state.keep;
  state.world = set.world || "few";
  state.mode = "inverted";
  state.avg = false; state.teams = false;
  unpractice();
  if (set.trained) practiceAll(false);
}

// ---------- wiring ----------
need("#practice").addEventListener("click", () => practiceAll(true));
need("#restart").addEventListener("click", () => { if (!state.running) { unpractice(); tour.draw(); } });
need("#keep").addEventListener("input", (e) => { if (state.running) return; state.keep = +e.target.value; unpractice(); tour.draw(); });
$$('input[name="world"]').forEach((i) => i.addEventListener("change", () => { if (state.running) return; state.world = i.value; unpractice(); tour.draw(); }));
$$('input[name="mode"]').forEach((i) => i.addEventListener("change", () => { if (state.running) return; state.mode = i.value; unpractice(); tour.draw(); }));
need("#show-avg").addEventListener("change", (e) => { state.avg = e.target.checked; tour.draw(); });
need("#show-teams").addEventListener("change", (e) => { state.teams = e.target.checked; tour.draw(); });
need("#all-on").addEventListener("click", () => { state.off.clear(); state.event = null; tour.draw(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  need("[data-bench]").scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:dropout", apply, render, card });
for (const k of tour.load().done || []) state.done.add(k);
tour.start();

