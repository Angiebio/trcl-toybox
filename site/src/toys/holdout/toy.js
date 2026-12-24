// toy.js · the bench for "Hide Some Answers": choose a wiggle with a quiz or by taking turns, then
// open a sealed envelope once, or peek, and see what peeking does.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (verdict fixer vC): every move gets an answer in words: the note just earned and what's
//   next, why the tour's setting doesn't count, or what's wrong (this wiggle's quiz miss against
//   the lowest, the pick the reshuffle kept, the peeks still to go), from the numbers on screen.
//   v0.2 (Gemini's review): the turns' readout is "All turns", the pooled miss over all 40 quiz
//   checks (it was "Turns' average", which it isn't: it's not the mean of the five turns).
//
// Practical: one state object, one render(). Modes: "all" (every notebook check practices), "quiz"
// (10 hollow checks sit out; Reshuffle picks another 10) and "turns" (five groups of 8 take turns
// sitting out; the Turn slider shows one turn, 0 shows the final curve on all 40). The envelope is
// sealed until the learner opens it; opening scores the curve on all 40 notebook checks at the
// current wiggle, and moving the wiggle afterwards stamps the score "peeked". Peeks try curves of
// random wiggle on random handfuls of the notebook and keep the envelope's favorite (world.js);
// Fig. 3 plots the favorite's envelope score against its real miss, which only the toy can know.
// Field notes count only for what the learner did since the last tour preset.
//
// Philosophical: the toy can show the one number nobody gets in real life, the real miss. It
// shows it so learners can feel what the envelope is for, and why peeking spends it.

import { DEGREES, DAY, WINDOW, WORLD, PAGE_WORLD, NOTEBOOK, QUIZ, TURNS, RULES, NOTES, notebookOf, envelopeOf, peeks, peekSeed, notesFor, clock, HOUR_TICKS } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createFitPlot } from "../../widgets/fit/plot.js";
import { fitter, byDegree, crossValidate, foldsOf, quizOf, argmin, expectedMiss } from "../../widgets/fit/measure.js";
import { miss } from "../../widgets/fit/fit.js";
import { drawErrors } from "../../widgets/fit/charts.js";
import { createNews, noteNews } from "../../widgets/fit/news.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:holdout";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`holdout/toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n) => (!Number.isFinite(n) ? "–" : n >= 100 ? "100+" : n.toFixed(2));
const NB = notebookOf(PAGE_WORLD);

const state = {
  degree: 1, mode: "all", quiz: 1, folds: 1, turn: 0,
  env: { n: 1, open: false, openedAt: null, peeked: false },
  peekCount: 0, showFav: false,
  keptFav: null,      // the last envelope's favorite, kept exactly as it was, to test on a fresh one
  touched: false, picksSeen: new Set(), openedHonest: false,
  notes: { quiz: false, luck: false, honest: false, flatter: false },
  moves: 0,           // every learner action counts one: the "just earned" words last until the next
  last: "",           // the learner's last kind of move: "wiggle", "mode", "shuffle", "open", "seal", "peek"
};
const news = createNews();
const moved = (kind) => { state.moves += 1; state.last = kind; };

const plot = createFitPlot(need("#plot"), { x: DAY, y: WINDOW, xTicks: HOUR_TICKS, yTicks: [0, 5, 10], editable: false });

// ---------- what each mode needs, cached by its shuffle ----------
const memo = new Map();
const cached = (key, f) => { if (!memo.has(key)) memo.set(key, f()); return memo.get(key); };
const quizSet = () => cached(`q${state.quiz}`, () => quizOf(NOTEBOOK, QUIZ, state.quiz));
const foldOf = () => cached(`f${state.folds}`, () => foldsOf(NOTEBOOK, TURNS, state.folds));
const quizTable = () => cached(`qt${state.quiz}`, () => { const q = quizSet(); return byDegree(NB.filter((_, i) => !q.has(i)), NB.filter((_, i) => q.has(i)), DEGREES, DAY); });
const cvTable = () => cached(`cv${state.folds}`, () => crossValidate(NB, foldOf(), DEGREES, DAY));
const envelope = () => cached(`e${state.env.n}`, () => envelopeOf(PAGE_WORLD, state.env.n).map((d) => ({ ...d, role: "test" })));
const wholeTable = () => cached(`w${state.env.n}`, () => byDegree(NB, envelope(), DEGREES, DAY));
const peekRun = () => cached(`p${state.env.n}`, () => peeks(NB, envelope(), 60, peekSeed(PAGE_WORLD, state.env.n)));
const quizPick = () => argmin(quizTable().map((r) => r.hidden));
const cvPick = () => argmin(cvTable().map((r) => r.average));

// ---------- render ----------
let lastSay = "";
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const fit = fitter({ degree: state.degree, domain: DAY });

  // which notebook checks practice, and which sit out, in this mode
  let practice = NB, out = [];
  if (state.mode === "quiz") { const q = quizSet(); practice = NB.filter((_, i) => !q.has(i)); out = NB.filter((_, i) => q.has(i)); }
  if (state.mode === "turns" && state.turn > 0) { const f = foldOf(); practice = NB.filter((_, i) => f[i] !== state.turn - 1); out = NB.filter((_, i) => f[i] === state.turn - 1); }
  const model = fit(practice);
  const fav = state.peekCount ? peekRun().favs[Math.min(state.peekCount, peekRun().favs.length) - 1] : null;

  // the paper
  const dots = NB.map((d, i) => {
    let role = "practice";
    if (state.mode === "quiz" && quizSet().has(i)) role = "hidden";
    if (state.mode === "turns" && state.turn > 0 && foldOf()[i] === state.turn - 1) role = "hidden";
    return state.mode === "turns" ? { ...d, role, fold: foldOf()[i] } : { ...d, role };
  });
  if (state.env.open) dots.push(...envelope());
  const main = state.showFav && fav ? fav.model : model;
  plot.set({ dots, curves: main.ok ? [{ f: main.predict, kind: "main" }] : [], misses: out.length && !state.showFav ? "hidden" : null });

  // readouts
  const whole = fit(NB);
  need("#r-prac").textContent = fmt(miss(main.predict, state.showFav ? NB : practice));
  const second = need("#r-quiz"), secondK = need("#r-quiz-k");
  if (state.mode === "quiz") { secondK.textContent = "Quiz miss"; second.textContent = fmt(miss(model.predict, out)); }
  else if (state.mode === "turns") {
    const row = cvTable()[state.degree];
    secondK.textContent = state.turn ? `Turn ${state.turn} quiz` : "All turns";
    second.textContent = state.turn ? fmt(row.perFold[state.turn - 1]) : fmt(row.average);
  } else { secondK.textContent = "Quiz miss"; second.textContent = "none"; }
  const envMiss = miss((state.showFav && fav ? fav.model : whole).predict, envelope());
  const realMiss = expectedMiss((state.showFav && fav ? fav.model : whole).predict, WORLD);
  need("#r-env").textContent = state.env.open ? fmt(envMiss) + (state.env.peeked || state.showFav ? " peeked" : "") : "sealed";
  need("#wiggle-out").textContent = String(state.degree);
  const slider = need("#wiggle");
  slider.value = String(state.degree);
  slider.setAttribute("aria-valuetext", `wiggle ${state.degree}`);
  $$('input[name="mode"]').forEach((r) => { r.checked = r.value === state.mode; });
  need("#reshuffle").textContent = state.mode === "turns" ? "Reshuffle the groups" : "Reshuffle the quiz";
  need("#reshuffle").disabled = state.mode === "all";
  need("#shuffle-out").textContent = state.mode === "quiz" ? `quiz no. ${state.quiz}` : state.mode === "turns" ? `grouping no. ${state.folds}` : "";
  need("#turn-row").hidden = state.mode !== "turns";
  need("#turn").value = String(state.turn);
  need("#turn-out").textContent = state.turn ? String(state.turn) : "all";
  need("#turn").setAttribute("aria-valuetext", state.turn ? `turn ${state.turn}: group ${state.turn} sits out` : "all turns: the final curve on all 40 checks");

  // the envelope
  need("#open-env").disabled = state.env.open;
  need("#env-read").textContent = !state.env.open
    ? `Envelope no. ${state.env.n}: ${envelope().length} checks, sealed. When you open it, it scores the curve with your wiggle, practiced on all ${NOTEBOOK} notebook checks.`
    : `${state.showFav && fav ? `Your peeked favorite (wiggle ${fav.degree})` : `Wiggle ${state.degree}, on all ${NOTEBOOK} checks`}: the envelope says ${fmt(envMiss)}. Its real miss on new checks, which only the toy knows: ${fmt(realMiss)}.${state.env.peeked || state.showFav ? " Peeked: the envelope helped choose this curve, so its score is no longer an independent test." : ""}${state.keptFav ? ` Your favorite from envelope no. ${state.env.n - 1} (wiggle ${state.keptFav.degree}), exactly as it was, scores ${fmt(miss(state.keptFav.model.predict, envelope()))} on this fresh envelope; its real miss is ${fmt(state.keptFav.real)}, and its old envelope said ${fmt(state.keptFav.envelope)}.` : ""}`;
  const word = need("#fit-word");
  const w = !state.env.open ? "" : state.env.peeked || state.showFav ? "Peeked" : state.openedHonest && state.degree === state.env.openedAt ? "Honest score" : "Opened";
  word.textContent = w;
  word.dataset.tone = w === "Peeked" ? "bad" : w === "Honest score" ? "good" : "";

  // Fig. 2
  if (show.includes("chart")) {
    const series = [];
    if (state.mode === "quiz") {
      series.push({ values: quizTable().map((r) => r.practice), cls: "prac" }, { values: quizTable().map((r) => r.hidden), cls: "hid" });
    } else if (state.mode === "turns") {
      for (let k = 0; k < TURNS; k++) series.push({ values: cvTable().map((r) => r.perFold[k]), cls: "fold" });
      series.push({ values: wholeTable().map((r) => r.practice), cls: "prac" }, { values: cvTable().map((r) => r.average), cls: "cv" });
    } else series.push({ values: wholeTable().map((r) => r.practice), cls: "prac" });
    // the envelope's score at every wiggle is itself a peek, so it only shows once the learner has peeked
    const peeking = state.env.open && (state.env.peeked || state.peekCount > 0);
    if (peeking) series.push({ values: wholeTable().map((r) => r.hidden), cls: "env" });
    drawErrors(need("#chart"), { ticks: DEGREES.map(String), at: state.degree, yMax: 3, yStep: 0.5, xTitle: "wiggle →", series });
    need("#chart-key-quiz").hidden = state.mode !== "quiz";
    need("#chart-key-turns").hidden = state.mode !== "turns";
    need("#chart-key-env").hidden = !peeking;
  }
  // Fig. 3: the peeks
  if (show.includes("peek")) {
    const n = Math.max(20, state.peekCount);
    const favs = peekRun().favs.slice(0, state.peekCount);
    drawErrors(need("#peeks"), {
      ticks: Array.from({ length: n }, (_, i) => ((i + 1) % 10 === 0 || i === 0 ? String(i + 1) : "")),
      at: state.peekCount ? state.peekCount - 1 : null, yMax: 2, yStep: 0.5, floor: WORLD.noise, xTitle: "peeks →",
      series: [{ values: favs.map((f) => f.real), cls: "real" }, { values: favs.map((f) => f.envelope), cls: "env" }],
    });
    need("#peek-read").textContent = fav
      ? `${state.peekCount} peek${state.peekCount > 1 ? "s" : ""}. Favorite: wiggle ${fav.degree}. The envelope says ${fmt(fav.envelope)}; its real miss is ${fmt(fav.real)}.`
      : state.env.open ? "No peeks yet." : "Open the envelope first.";
    need("#peek-one").disabled = need("#peek-ten").disabled = !state.env.open || state.peekCount >= peekRun().favs.length;
  }

  const say = `Wiggle ${state.degree}. ${secondK.textContent}: ${second.textContent}. Envelope: ${need("#r-env").textContent}.`;
  if (say !== lastSay) { need("#announce").textContent = say; lastSay = say; }

  // field notes
  const fresh = [];
  if (state.touched) {
    const earned = notesFor({ touched: true, mode: state.mode, degree: state.degree, quizPick: quizPick(), cvPick: cvPick(), picksSeen: state.picksSeen, openedHonest: state.openedHonest, peekCount: state.peekCount, fav });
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
    why: `The tour set wiggle ${state.degree}, so it doesn't count: move it yourself.`,
    ...advice(fav),
    win: "All four field notes! Choose with the notebook, judge with the envelope, once. Read what we found below.",
  });
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
}

// What to say when a move earns nothing new, and what to look for next: the note nearest what the
// learner just did, in the numbers the readouts and Fig. 2 show. The conditions are notesFor()'s.
function advice(fav) {
  const n = state.notes, d = state.degree;
  const how = {
    quiz: "the lowest quiz miss, with One quiz on",
    luck: "reshuffle until the quiz picks another wiggle",
    honest: "choose with Take turns, then open the envelope",
    flatter: `open the envelope and peek ${RULES.flatter} times`,
  };
  const first = ["quiz", "luck", "honest", "flatter"].find((k) => !n[k]);
  const next = first ? how[first] : "";
  const low = (rows, k) => Math.min(...rows.map((r) => r[k]).filter(Number.isFinite));
  let miss = "", now = "";
  const peeking = !n.flatter && state.env.open && state.peekCount > 0 && fav;
  const peekWords = () => (state.peekCount < RULES.flatter ? `${state.peekCount} of ${RULES.flatter} peeks so far: keep peeking`
    : `the favorite's envelope score (${fmt(fav.envelope)}) hasn't beaten its real miss (${fmt(fav.real)}) yet: peek more`);
  if (peeking && state.last === "peek") miss = peekWords();
  else if (!n.honest && state.last === "open" && state.env.open && !state.openedHonest) {
    miss = state.mode !== "turns" ? "opened, but not after choosing with Take turns. Seal a new envelope"
      : d !== cvPick() ? `opened at wiggle ${d}, not the turns' pick. Seal a new envelope`
      : "the tour set that wiggle. Seal a new envelope and set it yourself";
  } else if (!n.quiz && state.mode === "quiz") {
    miss = `quiz miss ${fmt(quizTable()[d].hidden)} at wiggle ${d}; the lowest in Fig. 2 is ${fmt(low(quizTable(), "hidden"))}`;
  } else if (!n.luck && state.mode === "quiz" && state.last === "shuffle") {
    miss = `quiz no. ${state.quiz} picks wiggle ${quizPick()} again. Reshuffle once more`;
  } else if (!n.honest && state.mode === "turns" && !state.env.open) {
    if (d === cvPick() && state.touched) now = "That's the turns' pick. Now open the envelope.";
    else miss = `all turns' miss ${fmt(cvTable()[d].average)} at wiggle ${d}; the lowest in Fig. 2 is ${fmt(low(cvTable(), "average"))}`;
  } else if (peeking) miss = peekWords();
  else miss = `nothing new at wiggle ${d}. Next: ${next}`;
  return { miss, now, next };
}

function card({ mode, step }) {
  const solved = NOTES.every((n) => state.notes[n.key]);
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All four! Choose with the notebook, judge with the envelope, once. And if I can't resist a peek, I owe myself a fresh envelope."
        : "Everything's yours: the wiggle, the quiz, the turns, the envelope and the peeks. Try to fill in all four field notes.",
    };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function sealFresh(n) {
  // keep the last favorite, exactly as it was, so a fresh envelope can test it (GPT's catch: refitting
  // at the same wiggle on all 40 checks would be a different curve)
  state.keptFav = state.peekCount && n > state.env.n ? peekRun().favs[Math.min(state.peekCount, peekRun().favs.length) - 1] : null;
  state.env = { n, open: false, openedAt: null, peeked: false };
  state.peekCount = 0; state.showFav = false; state.openedHonest = false;
}
function apply(step) {
  const set = step.set || {};
  state.degree = set.degree ?? state.degree;
  state.mode = set.mode ?? state.mode;
  state.quiz = set.quiz ?? 1;
  state.folds = set.folds ?? 1;
  state.turn = 0;
  sealFresh(1);
  if (set.open) { state.env.open = true; state.env.openedAt = state.degree; }
  state.touched = false;
  state.picksSeen = new Set();
  state.moves += 1; state.last = ""; // a preset is a fresh start: no "just earned" carried over
}

// ---------- wiring ----------
need("#wiggle").addEventListener("input", (e) => {
  state.degree = +e.target.value; state.touched = true; state.showFav = false;
  if (state.env.open && state.degree !== state.env.openedAt) state.env.peeked = true;
  moved("wiggle");
  tour.draw();
});
$$('input[name="mode"]').forEach((r) => r.addEventListener("change", () => { state.mode = r.value; state.turn = 0; state.showFav = false; moved("mode"); tour.draw(); }));
need("#reshuffle").addEventListener("click", () => {
  if (state.mode === "quiz") {
    state.picksSeen.add(quizPick());
    state.quiz += 1;
    state.picksSeen.add(quizPick());
  } else if (state.mode === "turns") state.folds += 1;
  state.touched = true;
  moved("shuffle");
  tour.draw();
});
need("#turn").addEventListener("input", (e) => { state.turn = +e.target.value; state.showFav = false; tour.draw(); });
need("#open-env").addEventListener("click", () => {
  if (state.env.open) return;
  state.env.open = true; state.env.openedAt = state.degree; state.env.peeked = false;
  // honest: the learner set the turns' pick, and this envelope played no part in choosing it
  state.openedHonest = state.touched && state.mode === "turns" && state.degree === cvPick();
  state.touched = true;
  moved("open");
  tour.draw();
});
need("#seal-env").addEventListener("click", () => { sealFresh(state.env.n + 1); moved("seal"); tour.draw(); });
const peek = (k) => {
  if (!state.env.open) return;
  state.peekCount = Math.min(peekRun().favs.length, state.peekCount + k);
  state.showFav = true; state.env.peeked = true; state.touched = true;
  moved("peek");
  tour.draw();
};
need("#peek-one").addEventListener("click", () => peek(1));
need("#peek-ten").addEventListener("click", () => peek(10));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
tour.start();
