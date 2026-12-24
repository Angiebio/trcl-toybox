// toy.js · the bench for "Shrink the Weights": a leash and its strength in, a calmer curve out,
// its weights as bars, and the two-weight picture that shows why L1 makes exact zeros.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (verdict fixer vC): the word under the paper is green only when it's right: "Tamed" for
//   L2 at its best for the quiz (it said a green "Leashed" for any strength, right or wrong), and
//   "n terms kept" green only at the few-terms note. Every move gets an answer in words: the note
//   just earned and what's next, why the tour's setting doesn't count, or what's wrong (this L2's
//   quiz miss against L2's best, the terms L1 still keeps, the dot off its corner).
//   v0.2 (reviews/shrink-gemini/): Fig. 2's caption gives the biggest weight with its sign and its
//   term ("−26.3, on u⁴"), not its size alone.
// v0.1: first bench.
//
// Practical: one state object, one render(). The curve is always wiggle 11 on day 1's practice dots
// (which the learner may drag); the leash (none, L2, L1) and its strength (a notch in LEASH) are
// what change. render() fits the curve (widgets/fit), draws it over a faint copy of the no-leash
// curve, fills the readouts (practice miss, quiz miss, terms in use), draws Fig. 2 (misses at every
// strength, for this leash), Fig. 3 (the weights) and Fig. 4 (the same leash on a two-term curve),
// and ticks the field notes, which count only for leashes the learner sets after a tour preset.
//
// Philosophical: two leashes, one difference in arithmetic (a square or a size), and a world of
// difference in what they leave behind. The bars make the difference visible; Fig. 4 explains it.

import { DEGREE, DAY, WINDOW, LEASH, LEN_STEPS, NOTES, RULES, day1, lamText, notesFor, clock, HOUR_TICKS, biggestWeight } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createFitPlot } from "../../widgets/fit/plot.js";
import { fitter, byLeash, twoTerms } from "../../widgets/fit/measure.js";
import { miss } from "../../widgets/fit/fit.js";
import { drawErrors, drawWeights, drawLeash, pretty } from "../../widgets/fit/charts.js";
import { createNews, noteNews } from "../../widgets/fit/news.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:shrink";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`shrink/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (!Number.isFinite(n) ? "–" : n >= 100 ? "100+" : n.toFixed(2));

const state = {
  kind: "none", at: 0, len: LEN_STEPS,
  practice: day1().practice, hidden: day1().hidden.map((d) => ({ ...d, role: "hidden" })),
  version: 0, touched: false,
  notes: { tamed: false, few: false, corner: false, flat: false },
  moves: 0,       // every learner action counts one: the "just earned" words last until the next
  last: "",       // the learner's last kind of move: "kind", "strength", "len" or "dots"
};
const news = createNews();
const moved = (kind) => { state.moves += 1; state.last = kind; };

const plot = createFitPlot(need("#plot"), {
  x: DAY, y: WINDOW, xTicks: HOUR_TICKS, yTicks: [0, 5, 10], editable: true, maxDots: 24,
  describe: (d) => `${clock(d.x)}, liveliness ${d.y.toFixed(1)}`,
  // moving dots explores; credit waits for a leash the learner sets
  onEdit: (dots) => { state.practice = dots.filter((d) => d.role === "practice"); state.version++; moved("dots"); schedule(); },
});

let raf = 0;
const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tour.draw(); }); };

// every strength for a leash, on the dots as they are now (Fig. 2 and the L2 note need them)
const tables = new Map();
function table(kind) {
  const key = `${kind}:${state.version}`;
  if (!tables.has(key)) {
    if (tables.size > 8) tables.clear();
    tables.set(key, byLeash(state.practice, state.hidden, { degree: DEGREE, domain: DAY, leash: kind }));
  }
  return tables.get(key);
}

let lastSay = "";
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const lam = state.kind === "none" ? 0 : LEASH[state.at];
  const fit = fitter({ degree: DEGREE, domain: DAY, leash: lam ? state.kind : "none", lam });
  const model = state.practice.length ? fit(state.practice) : { ok: false, status: "empty" };
  const free = state.practice.length ? fitter({ degree: DEGREE, domain: DAY })(state.practice) : { ok: false };
  const pMiss = model.ok ? miss(model.predict, state.practice) : NaN;
  const qMiss = model.ok ? miss(model.predict, state.hidden) : NaN;

  const curves = [];
  if (free.ok && lam) curves.push({ f: free.predict, kind: "ghost" });
  if (model.ok) curves.push({ f: model.predict, kind: "main" });
  plot.set({ dots: [...state.practice, ...state.hidden], curves, misses: null });

  // readouts and controls
  need("#r-prac").textContent = fmt(pMiss);
  need("#r-quiz").textContent = fmt(qMiss);
  need("#r-used").textContent = model.ok ? `${model.used} of ${DEGREE}` : "–";
  // the survivors, named beside the paper, so nobody has to scroll to Fig. 3 to see them change
  const names = Array.from({ length: DEGREE }, (_, k) => pretty(k ? `u^${k + 1}` : "u"));
  need("#r-kept").textContent = model.ok && state.kind === "l1" && lam ? (model.used ? `Kept: ${names.filter((_, k) => model.weights[k] !== 0).join(", ")}` : "Kept: none (a flat line)") : "";
  $$('input[name="kind"]').forEach((r) => { r.checked = r.value === state.kind; });
  const slider = need("#strength");
  slider.value = String(Math.max(1, state.at));
  slider.disabled = state.kind === "none";
  slider.setAttribute("aria-valuetext", state.kind === "none" ? "no leash" : `leash strength ${lamText(LEASH[state.at])}`);
  need("#strength-out").textContent = state.kind === "none" ? "off" : lamText(LEASH[state.at]);
  // L2's best quiz miss on the slider, for these dots (the tamed note and the word both need it)
  const bestL2 = state.practice.length ? Math.min(...table("l2").slice(1).map((r) => r.hidden).filter(Number.isFinite)) : NaN;
  const tamedNow = state.kind === "l2" && lam > 0 && model.ok && Number.isFinite(qMiss) && qMiss <= bestL2 * RULES.sweet;
  // green only when it's right (24 Dec audit: a green "Leashed" at any strength read as a win)
  const word = need("#fit-word");
  const kept = state.kind === "l1" && model.ok && model.used > 0 && model.used < DEGREE;
  const w = !model.ok ? "Can't draw" : !lam ? (pMiss < 0.005 ? "Wild" : "") : model.used === 0 ? "Flat" : kept ? `${model.used} term${model.used === 1 ? "" : "s"} kept` : tamedNow ? "Tamed" : "Leashed";
  word.textContent = w;
  word.dataset.tone = w === "Wild" || w === "Can't draw" || w === "Flat" ? "bad" : tamedNow || (kept && model.used <= RULES.few) ? "good" : "";
  const warn = need("#fit-warn");
  warn.textContent = !model.ok
    ? (model.status === "empty" ? "No practice dots. Tap the paper to add some, or go back to day 1."
      : `With no leash, ${DEGREE + 1} numbers can't be pinned down by ${state.practice.length} dots. Put on a leash, or add dots.`)
    : model.status === "slow" ? "The L1 fit couldn't settle exactly here; the curve is close but not exact." : "";

  // Fig. 2: misses at every strength for this leash
  const kindForChart = state.kind === "none" ? "l2" : state.kind;
  const rows = state.practice.length ? table(kindForChart) : [];
  if (show.includes("chart")) {
    drawErrors(need("#chart"), {
      ticks: LEASH.map((l, i) => (i === 0 ? "none" : i === 1 ? "10⁻⁹" : i === 11 ? "10⁻⁴" : i === 21 ? "10" : "")),
      at: state.kind === "none" ? 0 : state.at, yMax: 4, xTitle: "leash strength →",
      series: [{ values: rows.map((r) => r.practice), cls: "prac" }, { values: rows.map((r) => r.hidden), cls: "hid" }],
    });
    need("#chart-kind").textContent = kindForChart === "l1" ? "L1" : "L2";
  }
  // Fig. 3: the weights
  if (show.includes("weights")) {
    drawWeights(need("#weights"), { names: Array.from({ length: DEGREE }, (_, k) => (k ? `u^${k + 1}` : "u")), weights: model.ok ? model.weights : new Array(DEGREE).fill(0), max: 20 });
    const bw = model.ok ? biggestWeight(model.weights) : null;
    const size = bw ? Math.abs(bw.value) : NaN, sign = bw && bw.value < 0 ? "\u2212" : "";
    const bigText = bw ? (bw.value === 0 ? "every weight is 0" : `the biggest weight in size is ${sign}${size >= 100 ? Math.round(size).toLocaleString("en-US") : size.toFixed(1)} (on ${pretty(bw.k ? `u^${bw.k + 1}` : "u")})`) : "";
    need("#weights-read").textContent = model.ok ? `${bigText}; ${model.used} of ${DEGREE} terms in use${model.used < DEGREE ? `; dropped: ${model.weights.map((v, k) => (v === 0 ? pretty(k ? `u^${k + 1}` : "u") : null)).filter(Boolean).join(", ")}` : ""}` : "no curve";
  }
  // Fig. 4: the same kind of leash on a two-term curve, as a length (its own slider)
  let two = null;
  const leashed = state.kind !== "none";
  if (state.practice.length >= 3) {
    const t = twoTerms(state.practice, DAY);
    const len = leashed ? (state.len / LEN_STEPS) * t.budget(state.kind, t.ols) : 0;
    const wv = leashed ? t.within(state.kind, len) : t.ols;
    two = wv;
    if (show.includes("leash")) {
      drawLeash(need("#leash"), { two: t, kind: state.kind, w: wv, budget: len });
      const z = (v) => (v === 0 ? "exactly 0" : v.toFixed(3));
      const oneZero = (wv[0] === 0) !== (wv[1] === 0);
      need("#leash-read").textContent = !leashed ? `no leash: u's weight ${z(wv[0])}, u²'s ${z(wv[1])}. Pick L1 or L2 to see its shape.`
        : `u's weight ${z(wv[0])}, u²'s weight ${z(wv[1])}${oneZero ? (state.kind === "l1" ? ": on a corner" : ": on an axis") : wv[0] === 0 && wv[1] === 0 ? ": both zero (no room at all)" : ""}`;
    }
  }
  const lenSlider = need("#len");
  lenSlider.value = String(state.len);
  lenSlider.disabled = !leashed;
  lenSlider.setAttribute("aria-valuetext", leashed ? `leash length ${Math.round((100 * state.len) / LEN_STEPS)}% of the no-leash answer's size` : "no leash");
  need("#len-out").textContent = leashed ? `${Math.round((100 * state.len) / LEN_STEPS)}%` : "off";

  const say = `${state.kind === "none" ? "No leash" : `${state.kind.toUpperCase()} leash ${lamText(lam)}`}: practice miss ${fmt(pMiss)}, quiz miss ${fmt(qMiss)}, ${model.ok ? model.used : 0} terms in use.`;
  if (say !== lastSay) { need("#announce").textContent = say; lastSay = say; }

  // field notes
  const fresh = [];
  if (state.touched && model.ok && model.status !== "slow") {
    const earned = notesFor({ touched: true, kind: state.kind, lam, quiz: qMiss, bestL2, used: model.used, two });
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; fresh.push(n.key); }
    const all = NOTES.every((n) => state.notes[n.key]);
    if (fresh.length) tour.save({ notes: state.notes, ...(all ? { solved: true } : {}) });
  }
  news.earned(fresh, state.moves);
  const got = NOTES.filter((n) => state.notes[n.key]).length;
  for (const n of NOTES) {
    for (const chip of $$(`[data-note="${n.key}"]`)) {
      chip.dataset.done = state.notes[n.key] ? "true" : "";
      chip.setAttribute("aria-label", `${n.name}: ${state.notes[n.key] ? "found" : "not yet"}`);
    }
    const row = $(`[data-note-row="${n.key}"]`);
    if (row) {
      row.dataset.right = String(state.notes[n.key]);
      const c = $("[data-check]", row);
      c.textContent = state.notes[n.key] ? "\u2713" : "\u00b7";
      c.setAttribute("aria-label", state.notes[n.key] ? "found" : "not yet");
    }
  }
  need("#notes-count").textContent = `${got} of ${NOTES.length}`;
  const solved = got === NOTES.length;
  // the answer to this move, in words (tour.js shows it in the pinned stage too)
  need("#challenge-status").textContent = noteNews({
    NOTES, notes: state.notes, fresh: news.fresh(state.moves), counts: state.touched,
    why: "The tour set this leash, so it doesn't count: pick or slide one yourself.",
    ...advice({ model, lam, qMiss, bestL2, two }),
    win: "All four field notes! L2 shrank every weight; L1 threw terms out. Read what we found below.",
  });
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
}

// What to say when a move earns nothing new, and what to look for next: the note nearest what the
// learner just moved, in the numbers the readouts show. The conditions are notesFor()'s.
function advice({ model, lam, qMiss, bestL2, two }) {
  const n = state.notes;
  const how = {
    tamed: "L2 at the strength with the lowest quiz miss",
    few: `L1 down to ${RULES.few} terms or fewer`,
    corner: "L1, then shorten the leash under Fig. 4 to a corner",
    flat: "L1 so strong it drops every term",
  };
  const first = ["tamed", "few", "corner", "flat"].find((k) => !n[k]);
  const next = first ? how[first] : "";
  const terms = (k) => `${k} term${k === 1 ? "" : "s"}`;
  const onCorner = Boolean(two) && (two[0] === 0) !== (two[1] === 0);
  let miss;
  if (!model.ok) miss = "there's no curve to judge here";
  else if (model.status === "slow") miss = "the L1 fit couldn't settle here: nudge the strength";
  else if (state.kind === "none") miss = "no leash on. Pick L2 or L1";
  else if (!n.corner && state.last === "len") miss = state.kind === "l2" ? "L2's circle has no corners: pick L1 for that" : onCorner ? "" : "Fig. 4's dot isn't on a corner yet: shorten the leash more";
  else if (state.kind === "l2" && !n.tamed) miss = `L2 at ${lamText(lam)}: quiz miss ${fmt(qMiss)}; L2's best here is ${fmt(bestL2)}`;
  else if (state.kind === "l1" && !n.few && model.used > RULES.few) miss = `L1 keeps ${terms(model.used)}; A few terms needs ${RULES.few} or fewer`;
  else if (state.kind === "l1" && !n.flat && model.used > 0) miss = `L1 keeps ${terms(model.used)}; Too tight needs none: a stronger leash`;
  if (!miss) miss = `nothing new here. Next: ${next}`;
  return { miss, next };
}

function card({ mode, step }) {
  const solved = NOTES.every((n) => state.notes[n.key]);
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All four! Same wiggle, calmer curve. L2 shrank everything a little; L1 threw some terms out entirely. Big neural networks use the same two leashes on their weights."
        : "Everything's yours: the leash, its strength, and the dots. Try to fill in all four field notes.",
    };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set || {};
  state.kind = set.kind ?? state.kind;
  state.at = set.at ?? state.at;
  state.len = set.len ?? LEN_STEPS;
  const d = day1();
  state.practice = d.practice; state.hidden = d.hidden.map((x) => ({ ...x, role: "hidden" }));
  state.version++;
  state.touched = false;
  state.moves += 1; state.last = ""; // a preset is a fresh start: no "just earned" carried over
}

// ---------- wiring ----------
$$('input[name="kind"]').forEach((r) => r.addEventListener("change", () => {
  state.kind = r.value;
  if (state.kind !== "none" && state.at === 0) state.at = 1;
  state.touched = true;
  moved("kind");
  tour.draw();
}));
need("#strength").addEventListener("input", (e) => { state.at = +e.target.value; state.touched = true; moved("strength"); schedule(); });
need("#len").addEventListener("input", (e) => { state.len = +e.target.value; state.touched = true; moved("len"); schedule(); });
need("#reset-dots").addEventListener("click", () => { const d = day1(); state.practice = d.practice; state.version++; moved("dots"); tour.draw(); });
need("#clear-dots").addEventListener("click", () => { state.practice = []; state.version++; moved("dots"); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
