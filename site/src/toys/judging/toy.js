// toy.js · the bench for "Judging a Model": 1,000 synthetic cats, one quick test, two places.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3, verdict fixer vC: every attempt gets an answer in words in
//   #challenge-status, which tour.js mirrors under the dots: the case just cracked and what's next, or
//   "Not yet: 94% caught, but one notch higher catches 9 in 10 and flags fewer" from nearMiss(). It was
//   #case-status, which nothing mirrored, so cases 2 and 3, played below the card, got no words.)
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: scores under the columns, wins and ties, the mirror case)
//
// Practical: one state object (how common whisker wilt is, the cutoff, the update), one render().
// The judge widget does the drawing: dots.js (the crowd and the cutoff slider), tables.js (the
// matrix and the measures), charts.js (ROC and calibration); judge.js does the counting, and the
// page shows it. render() also writes the readouts, reveals the step's parts, and ticks the
// cases. A case counts only when the learner's own move made it, in the challenge or free play.
//
// Philosophical: nothing on this bench is estimated. Every number is whole cats counted from the
// same 1,000, so a learner who doubts a percent can count the dots behind it, and be right.

import { auc, calibration, pairs, roc } from "../../widgets/judge/judge.js";
import { createDots } from "../../widgets/judge/dots.js";
import { drawCalibration, drawRoc } from "../../widgets/judge/charts.js";
import { fillMatrix, fillMeasures } from "../../widgets/judge/tables.js";
import { count, pct, score } from "../../widgets/judge/display.js";
import { CATS, COMMON, SHOW, clinic } from "./world.js";
import { CASES, LEVELS, NEXT, START, casesOf, cutoffText, judge, nearMiss, placeName } from "./cases.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const e = $(sel);
  if (!e) throw new Error(`toy.js: the page is missing ${sel}`);
  return e;
};

const state = {
  ...START,
  found: new Set(),  // cases the learner has cracked
  event: null,       // the case just cracked, for Siggy's face
  moved: { cut: false, common: false, update: false }, // what the learner touched this step
  last: "cut",       // what the learner moved last, so a near miss speaks about the case they're on
};
const settings = () => ({ common: state.common, cut: state.cut, update: state.update });

// The plot keeps one height for every place: room for the tallest stacks any setting makes. On a
// phone the dots pack 8 to a row (the pinned stage has to stay short); elsewhere 7.
const perRow = (width) => (width < 480 ? 8 : 7);
const rowsMemo = new Map();
const rowsFor = (per) => {
  if (rowsMemo.has(per)) return rowsMemo.get(per);
  let most = 0;
  for (let c = COMMON.min; c <= COMMON.max; c += COMMON.step) {
    const lv = clinic(c);
    const up = Math.max(...lv.map((l) => Math.ceil(l.healthy / per)));
    const down = Math.max(...lv.map((l) => Math.ceil(l.sick / per)));
    most = Math.max(most, up + down);
  }
  rowsMemo.set(per, most);
  return most;
};
// The ROC curve and its area never change on this bench (only the mix and the scores' labels
// do), but they're computed from the cats on screen every time, not remembered.

// ---------- the widget ----------
const dots = createDots(need("#dots"), need("#cut"), {
  levels: LEVELS, rows: rowsFor, perRow, labeled: true,
  onCut: (c) => { state.cut = c; state.moved.cut = true; state.last = "cut"; learnerMoved(); },
});
need("#common").addEventListener("input", (e) => {
  state.common = Number(e.target.value);
  state.moved.common = true;
  state.last = "common";
  learnerMoved();
});
$$('input[name="update"]').forEach((r) => r.addEventListener("change", () => {
  state.update = r.value === "on" && r.checked;
  state.moved.update = true;
  state.last = "update";
  learnerMoved();
}));

// ---------- the cases ----------
const hunting = () => tour.mode === "free" || tour.step.id === "cases";
function learnerMoved() {
  const now = casesOf(settings());
  // each move is a new attempt: the "cracked!" words last until the next one, which gets its own
  // answer (a case still held from before shouldn't hide the near miss of the case being tried now)
  state.event = null;
  if (hunting()) {
    for (const k of now) {
      if (state.found.has(k)) continue;
      state.found.add(k);
      state.event = k;
      need("#announce").textContent = `Case cracked: ${CASES.find((c) => c.key === k).name}. ${state.found.size} of ${CASES.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw();
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  // table cells can't be [hidden] without shifting their neighbors, so the margins only fade out
  $$("[data-mgroup]").forEach((c) => c.classList.toggle("jd-off", !show.includes(c.dataset.mgroup)));
  // ...and a margin row or column with nothing in it yet folds away, so the pinned stage stays short
  const mt = need("#matrix");
  const lit = (cells) => cells.some((c) => !c.classList.contains("jd-off"));
  mt.classList.toggle("jd-nocol", !lit($$("[data-margin='ppv'], [data-margin='npv']", mt)));
  need("#matrix tr.jd-margin").hidden = !lit($$("tr.jd-margin [data-mgroup]", mt));
  const s = settings();
  const { levels, box, m } = judge(s);

  // each column wears its score, so the update visibly relabels cats without moving one
  dots.draw({ levels, cut: s.cut, labels: levels.map((l) => score(l.score)) });
  fillMatrix(need("#matrix"), box);
  fillMeasures(need("#nums"), m);

  // the readouts beside the dots
  const flagged = box.caught + box.falseAlarm;
  need("#cut-out").textContent = cutoffText(levels, s.cut);
  need("#cut").setAttribute("aria-valuetext", `${need("#cut-out").textContent}: ${count(flagged)} of ${count(CATS)} cats flagged`);
  const sick = box.caught + box.missed;
  need("#place-out").textContent = `${placeName(s.common)}: ${count(sick)} of ${count(CATS)} have whisker wilt`;
  need("#dots").setAttribute("aria-label", `The ${count(CATS)} cats in ${placeName(s.common)}, lined up by test score: ${count(box.caught)} caught, ${count(box.falseAlarm)} false alarms, ${count(box.missed)} missed, ${count(box.cleared)} cleared.`);

  // the controls
  const common = need("#common");
  common.value = String(s.common);
  common.setAttribute("aria-valuetext", `${s.common}%: ${placeName(s.common)}, ${count(sick)} of ${count(CATS)} cats`);
  need("#common-out").textContent = `${s.common}%`;
  need("#common-place").textContent = placeName(s.common);
  for (const r of $$('input[name="update"]')) r.checked = (r.value === "on") === s.update;

  // the two charts
  const area = auc(levels);
  drawRoc(need("#roc"), { points: roc(levels), cut: s.cut, area });
  const bins = calibration(levels);
  drawCalibration(need("#cal"), { bins });
  const top = bins[bins.length - 1];
  need("#cal-note").textContent = top.cats
    ? `Scores above 0.9: they average ${score(top.said)}, and ${count(top.sick)} of those ${count(top.cats)} cats really have it (${pct(top.sick, top.cats)}).`
    : "No cat scores above 0.9.";
  const pr = pairs(levels);
  need("#roc-note").textContent = `Area ${area.toFixed(3)}. Pick a random sick cat and a random healthy one: the sick one scores higher ${pct(Math.round(pr.higher * 1000), 1000)} of the time and they tie ${pct(Math.round(pr.tied * 1000), 1000)}; a tie counts half.`;

  // the cases: tracker under the dots, rows below
  const now = casesOf(s);
  for (const c of CASES) {
    const got = state.found.has(c.key);
    const b = need(`[data-case-key="${c.key}"]`);
    b.dataset.found = String(got);
    b.setAttribute("aria-label", `${c.name}: ${got ? "cracked" : "not yet"}`);
    const row = $(`[data-case-row="${c.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "cracked" : "not yet");
      $("[data-now]", row).textContent = now.includes(c.key) ? "your settings do this right now" : "";
    }
  }
  const solved = state.found.size === CASES.length;
  need("#case-count").textContent = `${state.found.size} of ${CASES.length}`;
  need("#challenge-status").textContent = verdict(s, solved);
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// The answer to the attempt on the bench, in words (tour.js shows it under the dots on the challenge
// step and in free play, and the win banner quotes the last one). Shapes: the case just cracked and
// what's next; your settings count from here; or "Not yet:" and what these settings miss, by number.
function verdict(s, solved) {
  const n = state.found.size, tally = `${n} of ${CASES.length} cases.`;
  if (solved) return "All three cases. Same test, same cats: what a result means depends on the question, and on where you ask it.";
  if (!hunting()) return `${n} of ${CASES.length} cases cracked so far.`;
  if (state.event) {
    const c = CASES.find((x) => x.key === state.event);
    const next = CASES.find((x) => !state.found.has(x.key));
    return `\u2713 ${c.name}! ${tally}${next ? ` Next: ${NEXT[next.key]}.` : ""}`;
  }
  if (!Object.values(state.moved).some(Boolean)) return `Move the cutoff or the place: from here on, your settings count. ${tally}`;
  const miss = nearMiss(s, state.found, state.last);
  return miss ? `Not yet: ${miss.text}. ${tally}` : tally;
}

// What Siggy says beyond the step's words.
function card({ mode, step }) {
  const s = settings();
  const { box, m } = judge(s);
  const said = {
    catch: "Case cracked! At least 9 in 10 sick cats caught, and one notch higher would miss too many. That's the smallest share of healthy cats you can flag for it, at any place.",
    coin: s.cut === 0
      ? `Case cracked, sneakily! A test that flags every cat makes a positive mean exactly how common the illness is: ${count(box.caught)} of ${count(box.caught + box.falseAlarm)}. Can you find a coin flip with a cutoff that really tests?`
      : `Case cracked! ${count(box.caught)} of the ${count(box.caught + box.falseAlarm)} flagged cats are sick: a positive here is a coin flip.`,
    panicky: "Case cracked! It flags every cat, healthy or not, and it's still 95% \u201caccurate\u201d, because here nearly every cat is sick. Accuracy leans on whichever group is bigger, at either end.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === CASES.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${CASES.length}.`}` };
  }
  if (mode === "free") {
    const done = state.found.size === CASES.length;
    return { face: done ? "blep" : "happy", say: done ? "Every case cracked. Try the ideas under \u201cMore to try\u201d, or move to a clinic of your own and guess the numbers before you look." : "Everything's on the bench. Crack the three cases: (1) catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats; (2) a coin-flip positive, 45% to 55% of flagged cats truly sick; (3) flag every single cat and still score 95% on accuracy." };
  }
  if (step.id === "trap" && state.moved.cut && s.cut === LEVELS && s.common === SHOW) {
    return { note: `Right about ${count(box.cleared)} of ${count(CATS)} cats (${pct(m.accuracy.n, m.accuracy.d)}), and it found ${box.caught} of the ${count(box.missed)} sick cats. A useless test, and it beats the real one on accuracy.` };
  }
  if (step.id === "positive" && state.moved.common && s.common !== START.common) {
    return { note: `At ${placeName(s.common)}: caught still ${pct(m.sensitivity.n, m.sensitivity.d)}, cleared still ${pct(m.specificity.n, m.specificity.d)}, but only ${count(box.caught)} of ${count(box.caught + box.falseAlarm)} flagged cats are truly sick (${pct(m.ppv.n, m.ppv.d)}). ${step.note}` };
  }
  if (step.id === "roc" && state.moved.common) {
    return { note: "The curve didn't move. Each point is two shares counted inside a group (the sick, the healthy), and changing how common the illness is changes only how big the groups are." };
  }
  if (step.id === "update" && s.update) {
    const live = calibration(judge(s).levels).filter((b) => b.cats);
    const lo = live[0], hi = live[live.length - 1];
    return { note: `At ${placeName(s.common)}, the top bin's scores now average ${score(hi.said)}, but ${count(hi.sick)} of its ${count(hi.cats)} cats have it (${pct(hi.sick, hi.cats)}); the bottom bin's average ${score(lo.said)}, and ${count(lo.sick)} of its ${count(lo.cats)} have it (${pct(lo.sick, lo.cats)}). Same ranking, same area: only what the scores promise has changed.` };
  }
  return {};
}

function apply(step) {
  const set = step.set || START;
  state.common = set.common;
  state.cut = set.cut;
  state.update = set.update;
  state.moved = { cut: false, common: false, update: false };
  state.event = null;
}

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:judging", apply, render, card });
for (const k of tour.load().found || []) if (CASES.some((c) => c.key === k)) state.found.add(k);
tour.start();
