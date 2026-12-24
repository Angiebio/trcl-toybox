// toy.js · the bench for "Connect the Bumps": a bump on every dot, wide or narrow, exact or wobbly
// dots, a leash or a few bumps, the weights, the shakiness, and a nudge that tests them.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (verdict fixer vC): every move gets an answer in words: the note just earned and what's
//   next, why the tour's setting doesn't count, or what's wrong (off her rhythm by this much against
//   the hug's 0.1, the wobbly day's best to beat, the exact-reading notes needing a bump on every dot).
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2 (GPT's and Gemini's reviews): misses to three decimals, a tiny miss never shown as 0; the
//   wobbly day's own benchmark on screen, and the smoothing note measured against it; weights on a
//   powers-of-ten scale with the before-nudge weights as dashed outlines (bars clipped at ±10 froze).
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: one state object, one render(). The fit comes from bumps.js through world.js fitFor;
// the paper shows the dots, the curve (orange), each weighted bump (thin purple, "each bump × its
// weight"), her real rhythm (dashed green) and where the bumps sit (green marks on the floor).
// Fig. 2 is the weights as bars on a powers-of-ten scale, Fig. 3 the condition number on a
// powers-of-ten gauge. Nudge lifts the 1 pm dot by 0.01 and keeps the curve from before as a faint
// line, so learners can compare how far the weights and the curve each moved.
// Field notes count only for what the learner sets after the last tour preset (state.touched).
//
// Philosophical: the toy puts the weights beside the curve on purpose. A curve can look calm while
// the numbers holding it up are screaming; you only see that if someone shows you both.

import { HOURS, WIDTHS, LEASHES, FEW, NUDGE, NUDGE_DOT, PAGE_DAY, RULES, NOTES, DAY, WINDOW, HOUR_TICKS, RHYTHM, SHAKY, NONSENSE, clock, exactDots, dayDots, fitFor, offBy, sag, through, notesFor, words, throughBest } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createFitPlot } from "../../widgets/fit/plot.js";
import { drawWeights, drawGauge } from "../../widgets/fit/charts.js";
import { createNews, noteNews } from "../../widgets/fit/news.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:interpolate";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`interpolate/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 3) => (!Number.isFinite(n) ? "–" : (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d));
// a miss to three decimals; exactly through the dots is "0", and a tiny miss is never shown as 0
const fmtMiss = (n) => (!Number.isFinite(n) ? "–" : n < 1e-9 ? "0" : n < 0.0005 ? "<0.001" : n.toFixed(3));
const state = {
  data: "exact", day: PAGE_DAY, mode: "every", count: FEW.start, wi: 0, li: 0,
  parts: false, truth: false, nudged: false, touched: false,
  notes: { picket: false, hug: false, shaky: false, smooth: false },
  moves: 0,       // every learner action counts one: the "just earned" words last until the next
};
const news = createNews();

const plot = createFitPlot(need("#plot"), { x: DAY, y: WINDOW, xTicks: HOUR_TICKS, yTicks: [0, 5, 10], editable: false });

const dotsNow = () => (state.data === "exact" ? exactDots() : dayDots(state.day));
const nudgedDots = (dots) => dots.map((d, i) => (i === NUDGE_DOT ? { ...d, y: d.y + NUDGE } : d));
const setting = () => ({ mode: state.mode, count: state.count, sigma: WIDTHS[state.wi], leash: LEASHES[state.li] });

let lastSay = "";
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const base = dotsNow();
  const dots = state.nudged ? nudgedDots(base) : base;
  const fit = fitFor({ dots, ...setting() });
  const before = state.nudged ? fitFor({ dots: base, ...setting() }) : null;
  const sigma = WIDTHS[state.wi], leash = LEASHES[state.li];
  const bench = state.data === "day" ? throughBest(base) : null;

  // ---- the paper ----
  const curves = [];
  // each weighted bump, drawn only where it's more than a hair off zero (twelve tails lying on the
  // floor would otherwise stack into a thick line that looks like an axis)
  if (fit.ok && state.parts) fit.centers.forEach((_, j) => { const g = fit.part(j); curves.push({ f: (x) => { const v = g(x); return Math.abs(v) < 0.03 ? NaN : v; }, kind: "part" }); });
  if (state.truth) curves.push({ f: RHYTHM, kind: "truth" });
  if (before && before.ok) curves.push({ f: before.predict, kind: "ghost" });
  if (fit.ok) curves.push({ f: fit.predict, kind: "main" });
  plot.set({
    dots: dots.map((d) => ({ ...d, role: "practice" })),
    curves,
    misses: fit.ok && (leash > 0 || state.mode === "few") ? "practice" : null,
    centers: fit.ok ? fit.centers : [],
  });

  // ---- readouts ----
  need("#r-through").textContent = fit.ok ? fmtMiss(through(fit.predict, dots)) : "–";
  need("#r-off").textContent = fit.ok ? fmt(offBy(fit.predict)) : "–";
  need("#r-shaky").textContent = Number.isFinite(fit.cond) ? words(fit.cond) : "–";
  const word = need("#fit-word");
  const exactEvery = state.data === "exact" && state.mode === "every" && !leash;
  let w = "", tone = "";
  if (!fit.ok) { w = fit.status === "nonsense" ? "Can't trust it" : ""; tone = "bad"; }
  else if (fit.status === "shaky") { w = "Shaky"; tone = "bad"; }
  else if (exactEvery && sag(fit.predict) < RULES.picket) w = "Picket fence";
  else if (through(fit.predict, dots) < 1e-6) { w = "Through every dot"; tone = exactEvery && offBy(fit.predict) < RULES.hug ? "good" : ""; }
  else { w = "Smoothed"; tone = bench && offBy(fit.predict) < bench.off ? "good" : ""; }
  word.textContent = w;
  word.dataset.tone = tone;
  need("#fit-warn").textContent = !fit.ok
    ? (fit.status === "nonsense"
      ? `I won't draw this one. These bumps overlap so much that the weights would need more digits than the computer keeps (shakiness ${words(fit.cond)}, past my limit of ${words(NONSENSE)}).`
      : "Pick a width.")
    : fit.status === "shaky" ? `Shaky (${words(fit.cond)}): in the worst case a small slip in the dots can grow about that many times over in the weights, as a share of their size.` : "";

  // ---- controls ----
  $$('input[name="data"]').forEach((r) => { r.checked = r.value === state.data; });
  need("#new-day").disabled = state.data !== "day";
  need("#day-out").textContent = state.data === "day" ? `day no. ${state.day}` : "";
  need("#bench-read").textContent = bench
    ? `The best a curve through every dot can do on this day: off by ${fmt(bench.off)} (at ${bench.sigma} h wide).`
    : "Exact readings: her real rhythm with no wobble.";
  const ws = need("#width");
  ws.value = String(state.wi);
  need("#width-out").textContent = `${sigma} h`;
  ws.setAttribute("aria-valuetext", `${sigma} hours`);
  $$('input[name="bumps"]').forEach((r) => { r.checked = r.value === state.mode; });
  need("#count-row").hidden = state.mode !== "few";
  need("#count").value = String(state.count);
  need("#count-out").textContent = String(state.count);
  const ls = need("#leash");
  ls.value = String(state.li);
  need("#leash-out").textContent = leash ? String(leash) : "none";
  ls.setAttribute("aria-valuetext", leash ? `leash ${leash}` : "no leash");
  need("#parts").checked = state.parts;
  need("#truth").checked = state.truth;
  const nb = need("#nudge");
  nb.setAttribute("aria-pressed", String(state.nudged));
  nb.textContent = state.nudged ? "Put the dot back" : "Nudge a dot";
  const at = clock(HOURS[NUDGE_DOT]);
  need("#nudge-read").textContent = !state.nudged
    ? `Lifts the ${at} dot by ${NUDGE} of a point, about ${(100 * NUDGE / base[NUDGE_DOT].y).toFixed(1)}% of its height: too small to see.`
    : fit.ok && before && before.ok
      ? `The ${at} dot went up by ${NUDGE}. The weights moved by up to ${words(Math.max(...fit.weights.map((v, j) => Math.abs(v - before.weights[j]))))}; the curve moved by at most ${fmt(Math.max(...gridAll.map((x) => Math.abs(fit.predict(x) - before.predict(x)))), 3)} (the faint line is the curve from before; dashed outlines in Fig. 2 are the weights from before).`
      : `The ${at} dot went up by ${NUDGE}, and at this width there's no curve I trust to compare.`;

  // ---- Fig. 2 and Fig. 3 ----
  if (show.includes("weights")) {
    const names = fit.ok ? fit.centers.map((_, j) => `b${j + 1}`) : [];
    drawWeights(need("#weights"), { names, weights: fit.ok ? fit.weights : [], max: 1e8, log: true, ghost: fit.ok && before && before.ok ? before.weights : null });
    need("#weights-read").textContent = fit.ok
      ? `the biggest is ${words(Math.max(...fit.weights.map(Math.abs)))}${Math.max(...fit.weights.map(Math.abs)) > 1e8 ? " (bars stop at 100 million)" : ""}.`
      : "no weights I trust at this width.";
  }
  if (show.includes("gauge")) {
    drawGauge(need("#gauge"), { value: fit.cond ?? Infinity, max: 1e16, marks: [{ at: SHAKY, label: "shaky" }, { at: NONSENSE, label: "I give up", cls: "limit" }] });
    need("#gauge-read").textContent = Number.isFinite(fit.cond) ? `${words(fit.cond)}.` : "no answer at all.";
  }

  const say = `Width ${sigma} hours${state.mode === "few" ? `, ${state.count} bumps` : ", a bump on every dot"}${leash ? `, leash ${leash}` : ""}. ${fit.ok ? `Off her real rhythm by ${fmt(offBy(fit.predict))}. Shakiness ${words(fit.cond)}.` : "No curve: too shaky to trust."}`;
  if (say !== lastSay) { need("#announce").textContent = say; lastSay = say; }

  // ---- field notes ----
  const fresh = [];
  if (state.touched) {
    const earned = notesFor({ touched: true, data: state.data, mode: state.mode, leash, fit, bench });
    for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; fresh.push(n.key); }
    if (fresh.length) tour.save({ notes: state.notes, ...(NOTES.every((n) => state.notes[n.key]) ? { solved: true } : {}) });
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
    why: "The tour set this width, so it doesn't count: move a slider yourself.",
    ...advice({ fit, sigma, exactEvery, bench, smoothing: Boolean(leash) || state.mode === "few" }),
    win: "All four field notes! Through exact dots, loose for wobbly ones, and wary of shaky weights.",
  });
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
  cardNow = { fit, sigma, leash, exactEvery, bench, smoothing: Boolean(leash) || state.mode === "few", touched: state.touched };
}
const gridAll = Array.from({ length: 480 }, (_, i) => DAY[0] + ((i + 0.5) / 480) * (DAY[1] - DAY[0]));

// What to say when a move earns nothing new, and what to look for next: the note nearest the setting
// on the bench, in the numbers the readouts show. The conditions are notesFor()'s.
function advice({ fit, sigma, exactEvery, bench, smoothing }) {
  const n = state.notes;
  const how = {
    picket: "Picket fence, a width so narrow it sags",
    hug: `Hug the rhythm, off by under ${RULES.hug}, not shaky`,
    shaky: `Shaky, a width so wide it passes ${words(SHAKY)}`,
    smooth: "Smooth the wobbles: a wobbly day, then a leash",
  };
  const first = ["picket", "hug", "shaky", "smooth"].find((k) => !n[k]);
  const next = first ? how[first] : "";
  const exactLeft = !n.picket || !n.hug || !n.shaky;
  let miss = "";
  if (!fit.ok) miss = "there's no curve I trust at this width";
  else if (state.data === "exact" && !exactEvery && exactLeft) miss = "those notes need a bump on every dot and no leash";
  else if (state.data === "exact" && exactEvery && fit.status === "ok" && sag(fit.predict) >= RULES.picket && !n.hug) miss = `off her rhythm by ${fmt(offBy(fit.predict))} at ${sigma} h; Hug the rhythm needs under ${RULES.hug}`;
  else if (state.data === "day" && !n.smooth) {
    miss = !smoothing ? "a curve through every dot. Smoothing needs a leash or a few bumps"
      : bench ? `off by ${fmt(offBy(fit.predict))}; beat ${fmt(bench.off)}, the best through every dot today` : "";
  } else if (state.data === "day" && exactLeft) miss = "the other notes need exact readings";
  if (!miss) miss = `nothing new at ${sigma} h. Next: ${next}`;
  return { miss, next };
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow, f = c.fit;
  const solved = NOTES.every((n) => state.notes[n.key]);
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All four! Pass through the dots when they're exact, loosen up when they wobble, and don't trust weights the computer can barely hold."
        : "Everything's on the bench: the dots, the width, the bumps, the leash, the nudge. Try to fill in all four field notes.",
    };
  }
  if (!c.touched || !f) return {};
  if (step.id === "fence" && f.ok && c.exactEvery && sag(f.predict) >= RULES.picket) {
    return { face: "blep", say: "The gaps filled in! Wider bumps reach the next dot, so the curve no longer slumps to the floor between them." };
  }
  if (step.id === "giveup" && !f.ok && f.status === "nonsense") {
    return { face: "puzzled", say: `There: I won't draw it. My shakiness would be ${words(f.cond)}, past my limit of ${words(NONSENSE)}, and the weights would be mostly rounding error. Bring the width back down to one I can trust.` };
  }
  if (step.id === "leash" && f.ok && c.bench && c.smoothing && offBy(f.predict) < c.bench.off) {
    return { face: "blep", say: `Off my real rhythm by ${fmt(offBy(f.predict))}: closer than any curve through all twelve dots can get today (${fmt(c.bench.off)}). My curve misses each dot a little, and the wobbles partly cancel. Now try going past your best.` };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set || {};
  state.data = set.data ?? state.data;
  state.mode = set.mode ?? state.mode;
  state.wi = set.wi ?? state.wi;
  state.li = set.li ?? 0;
  state.parts = set.parts ?? state.parts;
  state.truth = set.truth ?? state.truth;
  state.day = PAGE_DAY;
  state.count = FEW.start;
  state.nudged = false;
  state.touched = false;
  state.moves += 1; // a preset is a fresh start: no "just earned" carried over
}

// ---------- wiring ----------
const touch = () => { state.touched = true; state.moves += 1; tour.draw(); };
$$('input[name="data"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { state.data = r.value; state.nudged = false; touch(); } }));
need("#new-day").addEventListener("click", () => { state.day += 1; touch(); });
need("#width").addEventListener("input", (e) => { state.wi = +e.target.value; touch(); });
$$('input[name="bumps"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { state.mode = r.value; touch(); } }));
need("#count").addEventListener("input", (e) => { state.count = +e.target.value; touch(); });
need("#leash").addEventListener("input", (e) => { state.li = +e.target.value; touch(); });
need("#parts").addEventListener("change", (e) => { state.parts = e.target.checked; tour.draw(); });
need("#truth").addEventListener("change", (e) => { state.truth = e.target.checked; tour.draw(); });
need("#nudge").addEventListener("click", () => { state.nudged = !state.nudged; state.moves += 1; tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
