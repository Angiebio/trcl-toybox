// toy.js · the bench for "Queries, Keys and Values": self-attention, places, √d and two heads.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: right or not, in words, on every dial move. An audit found
//   places-off heads sitting at 0.25 everywhere with no words, near misses that meant scanning 32
//   grid cells, and a find's words still up during the next, failing try. #challenge-status now
//   names the one row that falls short and by how much, says when places are off, and a find's
//   words last only until the next move.)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: one state object, one render(). The heads run heads.js (the code the page shows), on
// whichever sentence is up; the jobs are judged on both sentences every time. The grids are the
// attention widget's heat tables; the sentence chips show the picked word's row; the numbers table
// shows the picked word's four numbers, its query, key and value, and what each head hands it. The
// √d box draws fresh random arrows and shows what dividing does to softmax. A job counts only from
// the learner's own dials, in the last step or free play, and stays ticked.
//
// Philosophical: the toy never draws a picture the arithmetic didn't make. If "chased" looks back
// at "Siggy", a clock hand turned one tick and a dot product did it, and the table says which.

import { createSentence, createHeat, fmt, printShares } from "../../widgets/attention/view.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { queryRecipe, clockHand, wordNumbers } from "./heads.js";
import { SENTENCES, DIALS, TURN_WORDS, JOBS, DIMS, START_DRAW, meaningsOf, run, jobsNow, spread, weakest } from "./world.js";
import { softmax } from "../../widgets/bars/softmax.js";

const KEY = "trcl-toys:self-attention";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f2 = (v) => fmt(v, 2);
const vec = (v) => `(${v.map(f2).join(", ")})`;

const state = {
  sentence: "a",
  heads: [{ meaning: 1, place: 0, turn: 0 }, { meaning: 1, place: 0, turn: 0 }],
  places: false,
  scaled: true,
  picked: "chased",     // the word whose numbers are shown (kept across a flip)
  dim: 2, draw: START_DRAW, sqScaled: false,   // the √d box: an index into DIMS, a draw number, dividing on/off
  found: new Set(),
  event: null,
};

// ---------- the views ----------
const sentence = createSentence(need("#sa-sentence"), { onPick: (i) => { state.picked = words()[i]; tour.draw(); } });
const grids = [createHeat(need("#sa-grid1"), { caption: "Head 1: each row is one word looking" }), createHeat(need("#sa-grid2"), { caption: "Head 2: each row is one word looking" })];
const words = () => SENTENCES.find((s) => s.key === state.sentence).words;
const twoHeads = () => (tour.mode === "free" || tour.step.show.includes("head2") ? 2 : 1);
const opts = () => ({ dials: state.heads.slice(0, twoHeads()), places: state.places, scaled: state.scaled });

// ---------- the jobs ----------
const hunting = () => tour.mode === "free" || tour.step.id === "heads";
function learnerMoved() {
  const now = jobsNow(opts());
  state.event = null; // a new move: the last find's words have had their moment (they went stale before)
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

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const ws = words();
  const pi = Math.max(0, ws.indexOf(state.picked));
  const out = run(state.sentence, opts());

  // the grids, and the picked word's row on the sentence chips
  out.heads.forEach((h, k) => grids[k].draw({ words: ws, rows: h.rows.map((r) => r.shares), picked: pi, rowLabels: true, title: twoHeads() > 1 ? `Head ${k + 1}` : "" }));
  need("#sa-grid2").hidden = twoHeads() < 2;
  sentence.draw({ words: ws, shares: out.heads[0].rows[pi].shares, looker: pi, picked: pi });
  need("#sa-row-name").textContent = `\u201c${ws[pi]}\u201d`;
  $$("#sa-grid1 tbody tr, #sa-grid2 tbody tr").forEach((tr) => { tr.style.cursor = "pointer"; });

  // the clock hands (places)
  need("#sa-clocks").hidden = !state.places || !show.includes("places");
  need("#sa-clocks").replaceChildren(...ws.map((w, t) => {
    const [x, y] = clockHand(t);
    const fig = document.createElement("span");
    fig.className = "sa-clock";
    fig.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10.5" class="face"/><line x1="0" y1="0" x2="${(9 * x).toFixed(1)}" y2="${(-9 * y).toFixed(1)}" class="hand"/><circle r="1.6" class="pin"/></svg><small>${w}</small>`;
    fig.setAttribute("role", "img");
    fig.setAttribute("aria-label", `${w}: place ${t + 1}, a clock hand at ${[12, 2, 4, 6][t]} o'clock`);
    return fig;
  }));

  // the dials
  state.heads.forEach((d, k) => {
    for (const name of ["meaning", "place", "turn"]) {
      const s = $(`#h${k + 1}-${name}`);
      if (!s) continue;
      s.value = String(d[name]);
      const text = name === "turn" ? TURN_WORDS[d.turn] : f2(d[name]);
      s.setAttribute("aria-valuetext", text);
      need(`[data-out="h${k + 1}-${name}"]`).textContent = name === "turn" ? text : fmt(d[name], 1);
    }
  });
  need("#places").checked = state.places;
  // place and turn do nothing until words have places: say so, rather than leave dead sliders
  $$("[data-needs-places]").forEach((el) => { el.dataset.inactive = String(!state.places); });
  need("#places-note").hidden = state.places;
  need("#scaled").checked = state.scaled;
  $$('input[name="sentence"]').forEach((i) => { i.checked = i.value === state.sentence; });

  // the picked word's numbers
  const xs = wordNumbers(meaningsOf(state.sentence), state.places);
  const h1 = out.heads[0];
  const rows = [
    ["its four numbers (meaning, place)", vec(xs[pi])],
    ["head 1 query", vec(h1.Q[pi])],
    ["its key", vec(h1.K[pi])],
    ["its value (meaning)", vec(h1.V[pi])],
    ["head 1's blend of values", vec(h1.rows[pi].mix)],
  ];
  if (twoHeads() > 1) {
    rows.push(["head 2 query", vec(out.heads[1].Q[pi])], ["head 2's blend of values", vec(out.heads[1].rows[pi].mix)], ["both blends, joined", vec(out.joined[pi])]);
  }
  need("#sa-qkv").replaceChildren(...rows.map(([a, b]) => { const tr = document.createElement("tr"); tr.innerHTML = `<th scope="row">${a}</th><td>${b}</td>`; return tr; }));
  const R = queryRecipe(state.heads[0]);
  need("#sa-recipe").replaceChildren(...R.map((row) => { const tr = document.createElement("tr"); tr.innerHTML = row.map((v) => `<td>${f2(v)}</td>`).join(""); return tr; }));
  need("#sa-scale-note").textContent = state.scaled ? "Scores are divided by \u221a4 = 2 (a key has 4 numbers)." : "Dividing is off: scores are the raw dot products.";

  // the √d box
  const d = DIMS[state.dim];
  const sp = spread(d, state.draw, state.sqScaled);
  need("#sq-dim").value = String(state.dim);
  need("#sq-dim").setAttribute("aria-valuetext", `${d} numbers`);
  need('[data-out="sq-dim"]').textContent = String(d);
  need("#sq-scaled").checked = state.sqScaled;
  need("#sq-draw-no").textContent = String(state.draw);
  const big = Math.max(1, ...sp.scores.map(Math.abs));
  const printed = printShares(sp.shares);
  need("#sq-body").replaceChildren(...sp.scores.map((s, i) => {
    const tr = document.createElement("tr");
    const w = (Math.abs(s) / big) * 50;
    tr.innerHTML = `<th scope="row">key ${i + 1}</th><td><span class="sq-score" aria-hidden="true"><i style="${s >= 0 ? `left:50%;width:${w.toFixed(1)}%` : `left:${(50 - w).toFixed(1)}%;width:${w.toFixed(1)}%`}" data-sign="${s >= 0 ? "pos" : "neg"}"></i></span>${f2(s)}</td><td><span class="att-bar" style="--s:${sp.shares[i].toFixed(3)}" aria-hidden="true"></span>${printed[i]}</td>`;
    return tr;
  }));
  need("#sq-rms").textContent = f2(sp.rms);
  need("#sq-root").textContent = f2(Math.sqrt(d));
  // Near 1 the computer stores the top share as exactly 1; softmax itself never gets there.
  need("#sq-top").textContent = sp.shares[sp.top] >= 0.9995 ? "1.000 when rounded (softmax never quite reaches 1)" : sp.shares[sp.top].toFixed(3);
  // the real change for a small nudge (GPT's review: p(1 − p) is a rate, not a change)
  const nudged = softmax(sp.scores.map((s, i) => (i === sp.top ? s + 0.01 : s)))[sp.top] - sp.shares[sp.top];
  need("#sq-slope").textContent = nudged < 0.000001 ? "less than 0.000001 (almost nothing)" : nudged < 0.001 ? nudged.toPrecision(2) : nudged.toFixed(4);

  // the jobs
  const now = jobsNow(opts());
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
      $("[data-now]", row).textContent = now.includes(j.key) ? "your heads do this right now" : "";
    }
  }
  const solved = state.found.size === JOBS.length;
  need("#sa-job-count").textContent = `${state.found.size} of ${JOBS.length}`;
  need("#challenge-status").textContent = solved
    ? "All three. Places made order visible, a turn of the clock picked the direction, and two heads did two jobs at once."
    : verdict();
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// The challenge's verdict on every dial move (the stage's challenge line shows it too). It reads the
// dials for what each head is trying (turn −1 is a look back, +1 a look ahead), then names the one
// row that keeps it from the job and the share that row gives. The tips are checked in
// tests/self-attention.test.js: turning Place up never lowers that row's share, and at full Place
// a Meaning nearer 0 always does the job.
const NEXT = { back: "a head that looks one word back", ahead: "a head that looks one word ahead", both: "one head back, the other ahead" };
function verdict() {
  const n = state.found.size, done = `${n} of ${JOBS.length} done.`;
  if (!hunting()) return `${done} Jobs count from the tour's last step on, or in free play.`;
  const todo = JOBS.filter((j) => !state.found.has(j.key)).map((j) => j.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (state.event) return `\u2713 ${JOBS.find((j) => j.key === state.event).name}, in both sentences! ${done}${next}`;
  if (!state.places) return `Not yet: places are off, so Place and Turn do nothing. Switch places on. ${done}`;
  const hs = state.heads.slice(0, twoHeads());
  const aims = hs.map((d) => (d.place === 0 ? null : d.turn === -1 ? "back" : d.turn === 1 ? "ahead" : null));
  if (hs.every((d) => d.place === 0)) return `Not yet: Place is at 0, so places don't count. Turn Place up. ${done}`;
  if (todo.includes("both") && hs.length > 1 && aims[0] && aims[0] === aims[1] && state.found.has(aims[0]))
    return `Both at once needs one head back, one ahead: turn head 2 the other way. ${done}`;
  for (const [k, d] of hs.entries()) {
    if (!aims[k] || !(todo.includes(aims[k]) || todo.includes("both"))) continue;
    const w = weakest(d, aims[k] === "back" ? -1 : 1, opts());
    if (w.share >= 0.5) continue;
    const tip = d.place < DIALS.place.max ? "Try more Place." : d.meaning !== 0 ? "Try Meaning nearer 0." : "";
    return `Not yet: head ${k + 1}, \u201c${w.from}\u201d gives \u201c${w.to}\u201d ${w.share.toFixed(2)}${w.sentence === "b" ? " (flipped)" : ""}; needs 0.50. ${tip}`.trim();
  }
  if (hs.some((d) => d.place > 0 && Math.abs(d.turn) === 2)) return `Two words away isn't a job: turn it to one word back or ahead. ${done}`;
  if (aims.every((a) => !a)) return `Not yet: each word asks for its own place. Turn a head one word back or ahead. ${done}`;
  return `${done}${next}`;
}

// What Siggy says beyond the step's words.
function card({ mode, step }) {
  const said = {
    back: "A look-back head! Every word now takes from the word before it, in both sentences.",
    ahead: "A look-ahead head! Every word takes from the word after it.",
    both: "Two heads, two jobs, at the same time. That's why transformers have many.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === JOBS.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${JOBS.length}.`}` };
  }
  if (mode !== "free" && step.id === "all") {
    const ws = words(), pi = ws.indexOf(state.picked), r = run(state.sentence, opts()).heads[0].rows[pi], p = printShares(r.shares);
    return { note: `So \u201c${state.picked}\u201d blends ${ws.map((w, i) => `${p[i]} of ${w === state.picked ? "its own value" : `\u201c${w}\u201d's`}`).join(", ")}: that blend, ${vec(r.mix)}, is what it carries away.` };
  }
  if (mode !== "free" && step.id === "flip") {
    const ws = words(), pi = ws.indexOf(state.picked);
    const r = run(state.sentence, opts()).heads[0].rows[pi];
    const p = printShares(r.shares);
    return { note: `Right now \u201c${state.picked}\u201d gives: ${ws.map((w, i) => `${w} ${p[i]}`).join(", ")}.` };
  }
  if (mode === "free") {
    const done = state.found.size === JOBS.length;
    return { face: done ? "blep" : "happy", say: done ? "Every job done. Try a head that looks two words back. What happens to the first two words?" : "Everything's on the bench. Build a look-back head and a look-ahead head." };
  }
  return {};
}

function apply(step) {
  const s = step.set || {};
  state.sentence = s.sentence || "a";
  state.heads = [{ ...(s.head1 || { meaning: 1, place: 0, turn: 0 }) }, { ...(s.head2 || { meaning: 1, place: 0, turn: 0 }) }];
  state.places = !!s.places;
  state.scaled = s.scaled !== false;
  state.picked = SENTENCES[0].words[s.pick ?? 1];
  state.dim = s.dim ?? 2;
  state.draw = START_DRAW;
  state.sqScaled = false;
  state.event = null;
}

// ---------- wiring ----------
for (const k of [0, 1]) for (const name of ["meaning", "place", "turn"]) {
  const s = $(`#h${k + 1}-${name}`);
  if (!s) continue;
  Object.assign(s, { min: DIALS[name].min, max: DIALS[name].max, step: DIALS[name].step });
  s.addEventListener("input", () => { state.heads[k][name] = Number(s.value); learnerMoved(); });
}
need("#places").addEventListener("change", (e) => { state.places = e.target.checked; learnerMoved(); });
need("#scaled").addEventListener("change", (e) => { state.scaled = e.target.checked; learnerMoved(); });
$$('input[name="sentence"]').forEach((i) => i.addEventListener("change", () => { state.sentence = i.value; learnerMoved(); }));
for (const id of ["#sa-grid1", "#sa-grid2"]) need(id).addEventListener("click", (e) => {
  const tr = e.target.closest("tbody tr");
  if (tr) { state.picked = words()[Number(tr.dataset.row)]; tour.draw(); }
});
need("#sq-dim").addEventListener("input", (e) => { state.dim = Number(e.target.value); tour.draw(); });
need("#sq-scaled").addEventListener("change", (e) => { state.sqScaled = e.target.checked; tour.draw(); });
need("#sq-new").addEventListener("click", () => { state.draw++; tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (JOBS.some((j) => j.key === k)) state.found.add(k);
tour.start();
