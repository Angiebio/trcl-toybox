// toy.js · the bench for "Where to Look": aim the word "it"'s query and watch where it looks.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: right or not, in words, on every aim. An audit found the
//   player comparing "0.56" in the stage with "0.70" in the card by hand. #challenge-status now
//   says, live, the share this ending's target judges, how far it is from the target, and which
//   way to go; the stage's challenge line shows it.)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: one state object, one render(). The query moves by dragging on the compass or with
// the two sliders (the same numbers either way, on a 0.1 grid). render() runs attention.js (the
// code the page shows) for "it" in the chosen ending and draws the sentence's share bars, the
// compass, the score table with one dot product worked out, and the mix. A target counts only
// when the learner's own aim meets it, in the last step or free play, and stays ticked.
//
// Philosophical: every number on the bench comes from one call to attend(). If "it" looks at the
// mouse, a dot product made it so, and the page shows which one.

import { createSentence, createCompass, createMix, fmt, printShares } from "../../widgets/attention/view.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { ENDINGS, LOOKER, SIGGY, MOUSE, RANGE, START_QUERY, VALUE_RANGE, TARGETS, look, shown, hits } from "./world.js";
import { attend } from "../../widgets/attention/attention.js";

const KEY = "trcl-toys:attention";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f1 = (v) => fmt(v, 1), f2 = (v) => fmt(v, 2);
const snap = (v) => +(Math.round(Math.max(RANGE.min, Math.min(RANGE.max, v)) / RANGE.step) * RANGE.step).toFixed(1);

const fresh = () => Object.fromEntries(ENDINGS.map((e) => [e.key, [...START_QUERY]]));
const state = {
  ending: "squeaked",
  query: fresh(),        // each ending keeps its own aim
  picked: MOUSE,         // the word whose score is worked out
  found: new Set(),      // targets the learner has met
  event: null,           // the target just met, for Siggy's face
};
const q = () => state.query[state.ending];

// ---------- the views ----------
const sentence = createSentence(need("#sentence"), { onPick: (i) => { state.picked = i; tour.draw(); } });
const compass = createCompass(need("#compass"), {
  range: RANGE.max, snap: RANGE.step, ariaLabel: "The query (orange) and every word's key",
  onQuery: (v, { dragging }) => { state.query[state.ending] = v; learnerMoved({ dragging }); },
});
const mix = createMix(need("#mix"), { range: VALUE_RANGE, ariaLabel: "Every word's value, and the mix \u201cit\u201d takes away" });

// ---------- the targets ----------
const hunting = () => tour.mode === "free" || tour.step.id === "endings";
function learnerMoved({ dragging = false } = {}) {
  const now = hits(state.ending, q()) ? state.ending : null;
  if (state.event !== now) state.event = null;
  if (hunting() && now && !state.found.has(now)) {
    state.found.add(now);
    state.event = now;
    need("#announce").textContent = `Target met: ${TARGETS.find((t) => t.key === now).name}. ${state.found.size} of ${TARGETS.length}.`;
    tour.save({ found: [...state.found] });
  }
  tour.draw({ dragging });
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const r = look(state.ending, q());
  const printed = printShares(r.shares);
  if (state.picked >= r.words.length) state.picked = MOUSE;

  sentence.draw({ words: r.words, shares: r.shares, looker: LOOKER, picked: show.includes("scores") ? state.picked : -1 });
  compass.draw({ keys: r.words.map((w, i) => ({ label: i === LOOKER ? "it (own key)" : w, vec: r.keys[i] })), query: q(), picked: show.includes("scores") ? state.picked : -1, queryLabel: "query" });
  need("#compass").setAttribute("aria-label", `The query points ${f1(q()[0])} across and ${f1(q()[1])} up. It looks most at ${r.words[r.shares.indexOf(Math.max(...r.shares))]}.`);

  // the sliders
  for (const [id, j] of [["#qx", 0], ["#qy", 1]]) {
    const s = need(id);
    s.value = String(q()[j]);
    s.setAttribute("aria-valuetext", f1(q()[j]));
    need(`[data-out="${id.slice(1)}"]`).textContent = f1(q()[j]);
  }
  need("#q-len").textContent = f2(Math.hypot(...q()));

  // the score table: every word's key, score and share; one dot product worked out
  const rows = r.words.map((w, i) => {
    const tr = document.createElement("tr");
    tr.dataset.picked = String(i === state.picked);
    tr.dataset.looker = String(i === LOOKER);
    tr.innerHTML = `<th scope="row"><button type="button" class="link-btn" data-pick="${i}">${w}</button></th><td>(${f1(r.keys[i][0])}, ${f1(r.keys[i][1])})</td><td>${f2(r.scores[i])}</td><td><span class="att-bar" style="--s:${r.shares[i].toFixed(3)}" aria-hidden="true"></span>${printed[i]}</td>`;
    return tr;
  });
  need("#score-body").replaceChildren(...rows);
  const k = r.keys[state.picked];
  need("#score-work").textContent = `\u201c${r.words[state.picked]}\u201d: query \u00b7 key = (${f1(q()[0])} \u00d7 ${f1(k[0])}) + (${f1(q()[1])} \u00d7 ${f1(k[1])}) = ${f2(r.scores[state.picked])}.`;
  need("#share-sum").textContent = printed.reduce((a, b) => a + Number(b), 0).toFixed(2);
  // Two exactly equal shares can print 0.01 apart (we round so the printed total is exactly 1.00);
  // say so when it happens, so nobody reads a hidden preference into it.
  const tiedApart = r.shares.some((s, i) => r.shares.some((t, j) => j > i && Math.abs(s - t) < 1e-12 && printed[i] !== printed[j]));
  need("#share-note").textContent = tiedApart ? "(rounded so they total 1.00: equal shares can print 0.01 apart)"
    : printed.some((p, i) => p === "0.00" && r.shares[i] > 0) ? "(rounded: a 0.00 is a sliver, never zero)" : "(rounded)";

  // the mix
  mix.draw({ values: r.words.map((w, i) => ({ label: w, vec: r.values[i] })), shares: r.shares, mix: r.mix, mixLabel: "what \u201cit\u201d takes" });
  // "mostly" only when one word really has most of the attention (GPT's and Gemini's catch)
  const top = r.shares.indexOf(Math.max(...r.shares));
  const rest = (1 - Number(printed[top])).toFixed(2);
  need("#mix-read").textContent = r.shares[top] >= 0.5
    ? `\u201cIt\u201d takes away (${f2(r.mix[0])}, ${f2(r.mix[1])}): mostly ${r.words[top]}'s value, with ${printed[top]} of its attention.`
    : r.shares[top] >= 0.2
      ? `\u201cIt\u201d takes away (${f2(r.mix[0])}, ${f2(r.mix[1])}): a mix led by ${r.words[top]} (${printed[top]}), pulled toward the other words (${rest} together).`
      : `\u201cIt\u201d takes away (${f2(r.mix[0])}, ${f2(r.mix[1])}): a nearly even mix of every word's value.`;

  // endings, tracker and rows
  $$('input[name="ending"]').forEach((i) => { i.checked = i.value === state.ending; });
  for (const t of TARGETS) {
    const got = state.found.has(t.key);
    const now = hits(t.key, state.query[t.key]);
    const b = need(`[data-target-key="${t.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now);
    b.setAttribute("aria-label", `${t.name}: ${got ? "met" : "not yet"}`);
    const row = $(`[data-target-row="${t.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "met" : "not yet");
      const p = shown(look(t.key, state.query[t.key]).shares);
      $("[data-now]", row).textContent = `now: Siggy ${p[SIGGY].toFixed(2)}, mouse ${p[MOUSE].toFixed(2)}`;
    }
  }
  const solved = state.found.size === TARGETS.length;
  need("#target-count").textContent = `${state.found.size} of ${TARGETS.length}`;
  need("#challenge-status").textContent = solved
    ? "All three. One word, three sentences, three different places to look: and the only thing that changed was the query."
    : verdict();
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// The challenge's verdict, live on every aim (the stage's challenge line shows it too): the printed
// share the target judges, how far it is from the target, and a direction. The direction is a fact
// about softmax, not a guess: when the wanted word already has the biggest share, a longer query
// pointing the same way only ever raises it; otherwise the query has to turn toward it.
const or = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`;
function verdict() {
  const n = state.found.size, done = `${n} of ${TARGETS.length} done.`;
  if (!hunting()) return `${done} Targets count from the tour's last step on, or in free play.`;
  const t = TARGETS.find((x) => x.key === state.ending);
  const left = TARGETS.filter((x) => !state.found.has(x.key)).map((x) => x.name);
  const next = left.length ? ` Next: pick ${or(left)}.` : "";
  const p = shown(look(state.ending, q()).shares);
  const s2 = (v) => v.toFixed(2);
  if (hits(state.ending, q())) {
    const said = t.key === "fast" ? `Siggy ${s2(p[SIGGY])}, mouse ${s2(p[MOUSE])}` : `${t.key === "hungry" ? "Siggy" : "the mouse"} gets ${s2(p[t.key === "hungry" ? SIGGY : MOUSE])}`;
    return `\u2713 ${t.name}: ${said}${state.event === t.key ? "!" : " (already ticked)."} ${done}${next}`;
  }
  if (state.found.has(t.key)) return `${t.name} is already ticked. ${done}${next}`;
  const canGrow = Math.max(Math.abs(q()[0]), Math.abs(q()[1])) < RANGE.max; // room to lengthen the query
  if (t.key === "fast") {
    // One over 0.50 means the other is the one to turn toward; both short means the rest of the
    // sentence is taking too much, and pointing between them, longer, gathers it back.
    const loName = p[SIGGY] < p[MOUSE] ? "Siggy" : "the mouse";
    const tip = Math.max(p[SIGGY], p[MOUSE]) > 0.5 || !canGrow ? `turn toward ${loName}` : "aim between them, and longer";
    return `Not yet: Siggy ${s2(p[SIGGY])}, mouse ${s2(p[MOUSE])}. Each needs 0.40 to 0.50: ${tip}.`;
  }
  const i = t.key === "hungry" ? SIGGY : MOUSE, who = t.key === "hungry" ? "Siggy" : "the mouse";
  const top = p[i] >= Math.max(...p);
  const tip = top && canGrow ? "Make the arrow longer." : `Aim closer to ${who}.`;
  return `Not yet: ${who === "Siggy" ? "Siggy" : "mouse"} ${s2(p[i])}, needs 0.70 (${s2(0.7 - p[i])} to go). ${tip}`;
}

// What Siggy says beyond the step's words.
function card({ mode, step }) {
  const said = {
    squeaked: "Squeaked: \u201cit\u201d is the mouse, and now I'm looking right at it.",
    hungry: "Hungry: \u201cit\u201d is me! Siggy, hungry as usual.",
    fast: "Fast: could be either of us, so I look at both. Honest.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === TARGETS.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${TARGETS.length}.`}` };
  }
  if (mode !== "free" && step.id === "dot") {
    const r = look(state.ending, q()), k = r.keys[state.picked];
    return { note: `\u201c${r.words[state.picked]}\u201d: (${f1(q()[0])} \u00d7 ${f1(k[0])}) + (${f1(q()[1])} \u00d7 ${f1(k[1])}) = ${f2(r.scores[state.picked])}.` };
  }
  if (mode !== "free" && step.id === "longer") {
    const r = look(state.ending, q());
    const top = r.shares.indexOf(Math.max(...r.shares));
    const doubled = attend(q().map((v) => 2 * v), r.keys, r.values).shares[top];
    return { note: `Right now ${r.words[top]} gets ${f2(r.shares[top])}. With a query twice as long, pointing the same way, it would get ${f2(doubled)}.` };
  }
  if (mode === "free") {
    const done = state.found.size === TARGETS.length;
    return { face: done ? "blep" : "happy", say: done ? "All three endings found. Try pointing straight down: who wins then, and why?" : "Everything's on the bench. Find where \u201cit\u201d should look in each ending." };
  }
  return {};
}

function apply(step) {
  state.query = fresh();
  state.ending = step.set?.ending || "squeaked";
  state.picked = MOUSE;
  state.event = null;
}

// ---------- wiring ----------
for (const [id, j] of [["#qx", 0], ["#qy", 1]]) {
  const s = need(id);
  Object.assign(s, { min: RANGE.min, max: RANGE.max, step: RANGE.step });
  s.addEventListener("input", () => { state.query[state.ending][j] = snap(Number(s.value)); learnerMoved(); });
}
$$('input[name="ending"]').forEach((i) => i.addEventListener("change", () => { state.ending = i.value; state.event = null; learnerMoved(); }));
need("#score-body").addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (b) { state.picked = Number(b.dataset.pick); tour.draw(); } });
need("#q-reset").addEventListener("click", () => { state.query[state.ending] = [...START_QUERY]; learnerMoved(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (TARGETS.some((t) => t.key === k)) state.found.add(k);
tour.start();
