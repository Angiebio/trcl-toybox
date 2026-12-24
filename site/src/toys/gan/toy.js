// toy.js · the bench for "Forger and Detective": train a forger and a detective against each
// other, watch the fakes, the score and the two ouches, catch the hops, train twenty forgers at
// once, and change the settings to change the odds.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/gan-v1/): "neither hump" for fakes in neither zone (it
//   counts fakes off either end too, not only those between); the batch's readout names each verdict.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: one state object, one render(). Play trains a few rounds per animation frame (gan.js
// round()), and every EVERY rounds the judge (widgets/gan/judge.js) looks at the forger's 400 fakes
// exactly as world.js runOnce() does, so the bench, the survey and the page agree. "Train 20
// forgers" trains runs 1 to 20 at the current settings in the background, a slice of time per frame,
// filling in a tile as each finishes; finished batches are kept per setting, and a tile loads that
// run onto the bench. Field notes count only when the learner chose the run or the settings (own),
// never for a tour preset's run.
//
// Philosophical: the bench shows one run, and the twenty show that one run is a story, not a law.
// Both views matter: a forger's whole life, and how often that life turns out the same way.

import { round, fake, score } from "../../widgets/gan/gan.js";
import { fakesOf, verdict, hopCounter } from "../../widgets/gan/judge.js";
import { drawNaps, drawOuch, drawTile, stateName } from "../../widgets/gan/draw.js";
import { newGan, judge, toX, toNap, DIARY_MIN, ZONES, SHOWN, REAL_SHARES, RATES_G, RATES_D, TURNS, ROUNDS, EVERY, PAGE, PAGE_RUN, BATCH, ODDS_NEED, NOTES, notesFor, settingsKey } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:gan";
const SPEEDS = { slow: 2, medium: 6, fast: 24 };   // rounds per animation frame
const BUDGET = 12;                                   // ms of batch training per frame
const ARROWS = Array.from({ length: 21 }, (_, i) => -1 + i / 10);
const SCORE_AT = Array.from({ length: 121 }, (_, m) => m);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`gan/toy.js: the page is missing ${sel}`);
  return el;
};
const n0 = (n) => n.toLocaleString("en-US");
const f2 = (n) => (Number.isFinite(n) ? n.toFixed(2) : "\u2013");
const pc = (v) => `${Math.round(100 * v)}%`;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const WORD = { both: "Both humps", catnap: "Catnaps only", long: "Long naps only", neither: "Neither hump" };

const state = {
  s: { ...PAGE }, run: PAGE_RUN, gan: null,
  checks: [], states: "", hop: null, acc: { d: 0, g: 0, n: 0 }, ended: null,
  playing: false, raf: 0, speed: reducedMotion() ? "fast" : "medium",
  own: false, ownSettings: false,
  batch: null,            // the batch being trained or shown: { key, own, results: [], done, gan, run }
  kept: new Map(),        // settings key -> finished results
  braf: 0,
  notes: { hop: false, both: false, odds: false },
  said: "",
};

// ---------- the run on the bench ----------
function fresh() {
  pause();
  state.gan = newGan(state.s, state.run);
  state.checks = []; state.states = ""; state.hop = hopCounter();
  state.acc = { d: 0, g: 0, n: 0 }; state.ended = null;
}
/** Train n rounds (or to the end). */
function advance(n) {
  const g = state.gan;
  for (let i = 0; i < n && g.rounds < ROUNDS; i++) {
    round(g);
    state.acc.d += g.ouchD; state.acc.g += g.ouchG; state.acc.n++;
    if (g.rounds % EVERY) continue;
    const v = verdict(judge(g));
    const before = state.hop.hops;
    state.hop.see(v, g.rounds);
    state.checks.push({ t: g.rounds, d: state.acc.d / state.acc.n, g: state.acc.g / state.acc.n, v });
    state.states += v[0];
    state.acc = { d: 0, g: 0, n: 0 };
    if (state.hop.hops > before) say(`Hop at round ${n0(g.rounds)}: the fakes moved to the ${v === "catnap" ? "catnaps" : "long naps"}.`);
  }
  if (g.rounds >= ROUNDS && !state.ended) {
    state.ended = verdict(judge(g));
    say(`Round ${n0(ROUNDS)}: ${WORD[state.ended].toLowerCase()}, after ${state.hop.hops} ${state.hop.hops === 1 ? "hop" : "hops"}.`);
  }
}
function frame() {
  if (!state.playing) return;
  advance(SPEEDS[state.speed]);
  if (state.gan.rounds >= ROUNDS) pause();
  tour.draw();
  if (state.playing) state.raf = requestAnimationFrame(frame);
}
function play() {
  if (state.playing || state.gan.rounds >= ROUNDS || busy()) return;
  state.playing = true;
  state.raf = requestAnimationFrame(frame);
}
function pause() { state.playing = false; cancelAnimationFrame(state.raf); }
function say(text) { state.said = text; }

// ---------- the twenty ----------
const busy = () => Boolean(state.batch && !state.batch.done);
function showBatch() {
  const key = settingsKey(state.s);
  if (state.batch && state.batch.key === key) return;
  stopBatch();
  const kept = state.kept.get(key);
  state.batch = kept ? { key, own: state.ownSettings, results: kept, done: true } : null;
}
function stopBatch() {
  cancelAnimationFrame(state.braf);
  if (busy()) state.batch = null;
}
function startBatch() {
  const key = settingsKey(state.s);
  const kept = state.kept.get(key);
  pause();
  state.batch = { key, own: state.ownSettings, results: kept ? kept : [], done: Boolean(kept), gan: null, run: 0, s: { ...state.s } };
  if (!kept) state.braf = requestAnimationFrame(batchFrame);
}
function batchFrame() {
  const b = state.batch;
  if (!b || b.done) return;
  const t0 = performance.now();
  while (performance.now() - t0 < BUDGET) {
    if (!b.gan) { b.run += 1; b.gan = newGan(b.s, b.run); }
    for (let i = 0; i < 50 && b.gan.rounds < ROUNDS; i++) round(b.gan);
    if (b.gan.rounds >= ROUNDS) {
      const sh = judge(b.gan);
      b.results.push({ run: b.run, verdict: verdict(sh), shares: sh, fakes: fakesOf(b.gan, toNap) });
      b.gan = null;
      if (b.run >= BATCH) {
        b.done = true;
        state.kept.set(b.key, b.results);
        const both = b.results.filter((r) => r.verdict === "both").length;
        say(`Twenty forgers trained: ${both} of ${BATCH} cover both humps.`);
        break;
      }
    }
  }
  tour.draw();
  if (!b.done) state.braf = requestAnimationFrame(batchFrame);
}
const batchBoth = (b) => b.results.filter((r) => r.verdict === "both").length;

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((el) => { el.hidden = !show.includes(el.dataset.group); });
  const g = state.gan;
  const fakes = fakesOf(g, toNap);
  const sh = judge(g);
  const v = verdict(sh);

  // phones get shorter drawings at full width (the stage is pinned there); short phones shorter still
  const phone = matchMedia("(max-width: 960px)").matches, short = innerHeight < 700;
  drawNaps(need("#naps"), {
    real: DIARY_MIN, fakes, zones: ZONES, shown: SHOWN,
    score: SCORE_AT.map((m) => [m, score(g, toX(m))]),
    arrows: ARROWS.map((z) => [z, toNap(fake(g, z))]),
    h: phone ? (short ? 150 : 172) : 214, arrowsH: phone ? (short ? 56 : 62) : 80,
  });
  drawOuch(need("#ouch"), { checks: state.checks, rounds: ROUNDS, at: g.rounds, states: state.states, every: EVERY,
    h: phone ? (short ? 88 : 98) : 132, yStep: phone ? 1 : 0.5 });

  // readouts
  need("#r-round").textContent = n0(g.rounds);
  need("#r-catnap").textContent = pc(sh.catnap);
  need("#r-long").textContent = pc(sh.long);
  need("#r-hops").textContent = String(state.hop.hops);
  const word = need("#fit-word");
  word.textContent = WORD[v];
  word.dataset.tone = v === "both" ? "good" : v === "neither" ? "" : "bad";
  const last = state.checks[state.checks.length - 1];
  need("#ouch-read").textContent = last
    ? `round ${n0(last.t)}: detective ${f2(last.d)}, forger ${f2(last.g)}.`
    : "no rounds yet.";
  need("#strip-read").textContent = describeStates(state.states);
  need("#naps-read").textContent = `Round ${n0(g.rounds)}. Fakes from ${Math.round(Math.min(...fakes))} to ${Math.round(Math.max(...fakes))} minutes: ${pc(sh.catnap)} in the catnap zone, ${pc(sh.long)} in the long-nap zone. Score of a 20-minute nap ${f2(score(g, toX(20)))}, of an 80-minute nap ${f2(score(g, toX(80)))}.`;
  need("#announce").textContent = state.said;

  // controls
  // the panel's Play and the stage's (phones: the stage is pinned, the panel scrolls away)
  for (const pb of [need("#train-play"), need("#stage-play")]) {
    pb.textContent = state.playing ? "Pause" : g.rounds >= ROUNDS ? "Finished" : g.rounds ? "Play on" : "Play";
    pb.disabled = g.rounds >= ROUNDS || busy();
    pb.setAttribute("aria-pressed", String(state.playing));
  }
  need("#step10").disabled = g.rounds >= ROUNDS || busy() || state.playing;
  need("#speed").value = state.speed;
  const ig = RATES_G.indexOf(state.s.rateG), id = RATES_D.indexOf(state.s.rateD);
  need("#rate-g").value = String(ig); need("#rate-g-out").textContent = String(state.s.rateG);
  need("#rate-g").setAttribute("aria-valuetext", `forger's learning rate ${state.s.rateG}`);
  need("#rate-d").value = String(id); need("#rate-d-out").textContent = String(state.s.rateD);
  need("#rate-d").setAttribute("aria-valuetext", `detective's learning rate ${state.s.rateD}`);
  $$("input[name=turns]").forEach((r) => { r.checked = +r.value === state.s.k; });
  need("#settings-read").textContent = `Each round: ${state.s.k} detective ${state.s.k === 1 ? "step" : "steps"}, then 1 forger step.${settingsKey(state.s) === settingsKey(PAGE) ? " These are the page's settings." : ""}`;
  need("#run-no").value = String(state.run);
  need("#run-out").textContent = `run no. ${state.run}`;

  // the twenty
  const b = state.batch;
  const bb = need("#batch-go");
  bb.disabled = busy();
  bb.textContent = busy() ? `Training forger ${Math.min(BATCH, b.run)} of ${BATCH}\u2026` : `Train ${BATCH} forgers`;
  const tiles = need("#tiles");
  tiles.hidden = !b;
  if (b) drawTiles(tiles, b);
  need("#batch-read").textContent = !b
    ? `Runs 1 to ${BATCH} at these settings, each trained for ${n0(ROUNDS)} rounds. A hump counts as covered when at least a fifth of the fakes land in its zone (real naps: ${pc(REAL_SHARES.catnap)} and ${pc(REAL_SHARES.long)}). That checks for some of each kind, not the whole shape.`
    : !b.done ? `${b.results.length} of ${BATCH} done: ${batchBoth(b)} cover both humps so far.`
    : `${batchBoth(b)} of ${BATCH} cover both humps (${tallyWords(b.results)}). Tap a forger to watch its run.`;

  // field notes
  const earned = notesFor({ own: state.own, hops: state.hop.hops, end: state.ended, batch: b && b.done ? { own: b.own, both: batchBoth(b) } : null });
  let changed = false;
  for (const n of NOTES) if (earned[n.key] && !state.notes[n.key]) { state.notes[n.key] = true; changed = true; }
  if (changed) tour.save({ notes: state.notes, ...(NOTES.every((n) => state.notes[n.key]) ? { solved: true } : {}) });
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
  need("#challenge-status").textContent = solved ? `All ${NOTES.length} field notes. Now read what we found below.` : `${got} of ${NOTES.length} field notes so far.`;
  need("[data-bench]").dataset.solved = String(solved);
  need("#found").hidden = !solved;
}

function tallyWords(results) {
  const c = { catnap: 0, long: 0, neither: 0 };
  for (const r of results) if (r.verdict in c) c[r.verdict]++;
  return `${c.catnap} catnaps only, ${c.long} long naps only, ${c.neither} on neither hump`;
}

function drawTiles(box, b) {
  if (box.dataset.key !== b.key || box.children.length !== BATCH) {
    box.dataset.key = b.key;
    box.replaceChildren(...Array.from({ length: BATCH }, (_, i) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "gn-tile"; btn.dataset.run = String(i + 1);
      btn.innerHTML = `<svg aria-hidden="true"></svg><span class="tn">no. ${i + 1}</span><span class="tv">\u2026</span>`;
      btn.disabled = true;
      return btn;
    }));
  }
  [...box.children].forEach((btn, i) => {
    const r = b.results[i];
    if (!r || btn.dataset.drawn === "true") return;
    drawTile($("svg", btn), { real: DIARY_MIN, fakes: r.fakes, zones: ZONES, shown: SHOWN });
    btn.dataset.verdict = r.verdict;
    btn.dataset.drawn = "true";
    $(".tv", btn).textContent = r.verdict === "both" ? "\u2713 both" : r.verdict === "neither" ? "neither" : r.verdict === "catnap" ? "catnaps" : "long naps";
    btn.setAttribute("aria-label", `Forger no. ${r.run}: ${WORD[r.verdict].toLowerCase()} (${pc(r.shares.catnap)} catnaps, ${pc(r.shares.long)} long naps). Watch this run.`);
    btn.disabled = false;
  });
  // a fresh batch under the same key: clear the drawn marks
  if (!b.results.length) [...box.children].forEach((btn) => { btn.dataset.drawn = ""; btn.dataset.verdict = ""; $(".tv", btn).textContent = "\u2026"; btn.disabled = true; });
}

/** The strip in words: "long naps only from round 30 to 570, then catnaps only from 600 ...". */
function describeStates(states) {
  if (!states) return "No checks yet.";
  const parts = [];
  let i = 0;
  while (i < states.length) {
    let j = i;
    while (j + 1 < states.length && states[j + 1] === states[i]) j++;
    parts.push(`${stateName(states[i])}, rounds ${n0((i + 1) * EVERY)} to ${n0((j + 1) * EVERY)}`);
    i = j + 1;
  }
  return `What the fakes covered: ${parts.join("; ")}.`;
}

function card({ mode, step }) {
  const solved = NOTES.every((n) => state.notes[n.key]);
  const g = state.gan;
  if (mode === "free") {
    return {
      face: solved ? "blep" : "happy",
      say: solved
        ? "All three! One run is a story, twenty runs are odds, and the settings change the odds. Try a few runs of your best settings and watch how they get there."
        : "Everything's on the bench: Play, +10 rounds, the three settings, run numbers, and twenty forgers at once. Try to fill in all three field notes.",
    };
  }
  const sc = (m) => f2(score(g, toX(m)));
  const sh = judge(g);
  if (step.id === "blind" && g.rounds > 0) {
    const f = fakesOf(g, toNap);
    const lo = Math.round(Math.min(...f)), hi = Math.round(Math.max(...f));
    return { say: `${step.say} Round ${g.rounds}: my fakes are between ${lo} and ${hi} minutes now${sh.long >= 0.2 ? `, ${pc(sh.long)} of them in the long-nap zone` : ""}${sh.catnap >= 0.2 ? `, ${pc(sh.catnap)} in the catnap zone` : ""}.` };
  }
  if (step.id === "collapse" && g.rounds === 300) {
    return { say: `${step.say} It scores a 20-minute nap ${sc(20)} and an 80-minute nap ${sc(80)}.` };
  }
  if (step.id === "hop" && g.rounds >= ROUNDS) {
    const h = state.hop;
    return { face: "amazed", say: `${h.hops} ${h.hops === 1 ? "hop" : "hops"}${h.at.length ? `, at ${h.at.map((t) => `round ${n0(t)}`).join(", ")}` : ""}. It never settled on both humps at once: it ended on ${WORD[state.ended].toLowerCase()}. My detective ended up scoring a catnap ${sc(20)} and a long nap ${sc(80)}.` };
  }
  const b = state.batch;
  if (step.id === "twenty" && b && b.done) {
    return { say: `${batchBoth(b)} of ${BATCH} covered both humps (${tallyWords(b.results)}). Same settings, different luck. Tap a tile to watch that forger's run.` };
  }
  if (step.id === "odds" && b && b.done && b.key !== settingsKey(PAGE)) {
    const base = state.kept.get(settingsKey(PAGE));
    const nb = batchBoth(b);
    return { face: nb >= ODDS_NEED ? "amazed" : "happy", say: `With these settings, ${nb} of ${BATCH} covered both humps${base ? `, against ${base.filter((r) => r.verdict === "both").length} of ${BATCH} at the page's settings` : ""}. ${nb >= ODDS_NEED ? "That's a field note's worth!" : "Try another change: which way does each setting push the odds?"}` };
  }
  if (step.id === "challenge" && solved) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set;
  if (!set) return; // keep going from where the last step left off
  state.s = { ...PAGE }; state.run = PAGE_RUN;
  stopBatch();
  state.batch = null;
  fresh();
  if (set.train) advance(set.train);
  state.said = "";
  state.own = false; state.ownSettings = false;
  showBatch();
}

// ---------- wiring ----------
const mine = ({ settings = false } = {}) => { state.own = true; if (settings) state.ownSettings = true; };
const playPause = () => { if (state.playing) pause(); else play(); tour.draw(); };
need("#train-play").addEventListener("click", playPause);
need("#stage-play").addEventListener("click", playPause);
need("#step10").addEventListener("click", () => { if (busy()) return; pause(); advance(10); tour.draw(); });
need("#restart").addEventListener("click", () => { fresh(); state.said = ""; tour.draw(); });
need("#speed").addEventListener("change", (e) => { state.speed = e.target.value; });
const setting = (fn) => { mine({ settings: true }); fn(); fresh(); showBatch(); tour.draw(); };
need("#rate-g").addEventListener("input", (e) => setting(() => { state.s.rateG = RATES_G[+e.target.value]; }));
need("#rate-d").addEventListener("input", (e) => setting(() => { state.s.rateD = RATES_D[+e.target.value]; }));
$$("input[name=turns]").forEach((r) => r.addEventListener("change", () => setting(() => { state.s.k = +r.value; })));
const goRun = (n) => { if (!Number.isInteger(n) || n < 1) return; mine(); state.run = n; fresh(); tour.draw(); };
need("#new-run").addEventListener("click", () => goRun(state.run + 1));
need("#run-no").addEventListener("change", (e) => goRun(Math.min(9999, Math.max(1, Math.round(+e.target.value) || 1))));
need("#batch-go").addEventListener("click", () => { startBatch(); tour.draw(); });
need("#tiles").addEventListener("click", (e) => {
  const btn = e.target.closest(".gn-tile");
  if (!btn || btn.disabled) return;
  goRun(+btn.dataset.run);
  const stage = $(".stage-col");
  if (stage && !matchMedia("(max-width: 960px)").matches && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
});

addEventListener("resize", () => { if (!state.playing) tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.notes) Object.assign(state.notes, saved.notes);
fresh();
tour.start();
