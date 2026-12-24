// toy.js · the bench for Toy 12.3, "Next Word, Please": a word table, a ruler of shares, seeded dice.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3, verdict fixer vC: every sentence gets an answer in words in
//   #challenge-status, which tour.js shows under the sentence: the kind just written and what's next,
//   or why this one isn't one yet ("Not hot but tidy yet: only 1 word and 1 long shot. Try a cut."),
//   from the same counts judge() uses.)
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews): shares printed one by one (two words with the same score
//   print the same share; under 0.01 prints as <0.01), not forced to add up to 1.00; the ruler says
//   which moment it shows (the next word's, or the last roll's, and no dice when picking the top);
//   the nucleus shows its running total; the stopping rule said plainly.
// v0.1: first build.
//
// Practical: one state object, one render(). The rows are the bars widget with fixed scores (the
// table gives them) and Toy 1.5's temperature slider; its transform is sampler.js (temperature,
// then the cut), the code the page shows. Each pick takes the next roll of seeded(seed), even when
// picking the top, so the bench writes exactly what world.js's writeSentence writes for the same
// seed and settings (a test checks the pair). The stage shows the sentence and the ruler the last
// word was rolled on, with the dart where the roll landed.
// The challenge (world.js judge()) counts only sentences written in the tour's last step or free
// play: fresh (finished, no long shots, not always-the-top's), runaway (two or more long shots),
// tidy (every pick at HOT or hotter, finished, TIDY_WORDS+ words, no long shots).
//
// Philosophical: the dart is the whole secret of sampling, so it's drawn, not described. A word
// that owns a long stretch of the ruler gets hit often; a sliver gets hit rarely, but sometimes.

import { createBars } from "../../widgets/bars/bars.js";
import { softmax, cut } from "../../widgets/bars/sampler.js";
import { seeded } from "../../widgets/plane/mlp.js";
import { WORDS, FIRST, END, MAX_WORDS, TEMPS, SETTINGS0, HOT, TIDY_WORDS, scoresAfter, pickAfter, longShot, sentenceText, judge, finished, longCount, repeats, wordCount, greedySentence } from "./world.js";
import { STEPS, SHOW_ALL, START_SEED } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:temperature";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f2 = (v) => v.toFixed(2);
const q = (w) => `\u201c${w}\u201d`;
const NAMES = { fresh: "out of the loop", runaway: "runaway", tidy: "hot but tidy" };
// the three as the verdict line names them, and each in a few words for "Next: ..."
const PART_NAMES = { fresh: "Out of the loop", runaway: "Runaway", tidy: "Hot but tidy" };
const PART_HOW = {
  fresh: "a sentence always-the-top can't write",
  runaway: "two or more long shots in one sentence",
  tidy: `${HOT} or hotter, ${TIDY_WORDS}+ words, no long shots`,
};
const GREEDY = sentenceText(greedySentence().picks);
/** A word as Siggy says it out loud: the full stop by name. */
const spoken = (i) => (i === END ? "the full stop" : WORDS[i].label);

const state = {
  s: { ...SETTINGS0 },
  seed: START_SEED,
  rnd: seeded(START_SEED),
  picks: [],
  prev: null,           // the last sentence finished, with its seed and settings (for the replay step)
  done: { fresh: false, runaway: false, tidy: false },
  event: null,
  acted: false,         // the learner has done something since the last preset
};
const cutOf = (s) => ({ k: s.cut === "k" ? s.k : null, p: s.cut === "p" ? s.p : null });
const lastKey = () => (state.picks.length ? WORDS[state.picks.at(-1).index].key : FIRST);
const over = () => finished(state.picks) || state.picks.length >= MAX_WORDS;
/** The table row on show: the one after the last word, or, once the full stop is down, the one it was rolled from. */
const tableKey = () => (finished(state.picks) ? state.picks.at(-1).after : lastKey());
const nextShares = () => cut(softmax(scoresAfter(tableKey()), state.s.temperature), cutOf(state.s));
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";
const sig = () => JSON.stringify({ seed: state.seed, ...state.s });

// ---------- the bars ----------
/**
 * Shares as printed, each on its own: two decimals, "<0.01" for a sliver, "cut" for a cut word. (Forcing
 * printed shares to add up to 1.00 would print two words with the same score differently: Gemini and
 * GPT caught that. They add up to 1 before rounding, and the page says so.)
 */
const printShares = (vals) => vals.map((v) => (v === 0 ? "cut" : v < 0.005 ? "<0.01" : f2(v)));
const bars = createBars(need("#bars"), {
  items: WORDS.map((w) => ({ key: w.key, label: w.label })),
  scores: scoresAfter(FIRST), range: { min: -4, max: 4, step: 0.5 },
  temperature: 1, tempRange: { values: TEMPS, label: "Temperature", low: "cooler: sharper", high: "warmer: more even" },
  transform: (scores, T) => cut(softmax(scores, T), cutOf(state.s)),
  format: printShares,
  left: { label: "Score · from her table", digits: 1 },
  right: { label: "Share · of the next ruler", digits: 2, min: 0, max: 1 },
  pickLabel: "top", tieLabel: "tied", idPrefix: "nw", editable: false,
  onTemp: (t) => { state.s.temperature = t; state.event = null; tour.draw(); },
});

// ---------- writing ----------
function pickOne() {
  if (over()) return;
  const u = state.rnd(); // the k-th pick always takes the k-th roll, top or dice
  const after = lastKey();
  const r = pickAfter(after, state.s, u);
  state.picks.push({ after, u, index: r.index, shares: r.shares, long: longShot(after, r.index), by: state.s.by, temperature: state.s.temperature });
  if (over()) sentenceDone();
  if (hunting()) {
    const j = judge(state.picks);
    for (const k of Object.keys(j)) if (j[k] && !state.done[k]) finish(k);
  }
}
function sentenceDone() {
  const text = sentenceText(state.picks);
  if (state.event?.kind !== "done") state.event = state.prev && state.prev.sig === sig() ? { kind: "replayed", same: state.prev.text === text } : { kind: "ended" };
  state.prev = { sig: sig(), text };
}
function finish(k) {
  state.done[k] = true;
  state.event = { kind: "done", k };
  const n = Object.values(state.done).filter(Boolean).length;
  need("#announce").textContent = `Written: ${NAMES[k]}. ${n} of 3.`;
  tour.save({ done: { ...state.done }, ...(n === 3 ? { solved: true } : {}) });
}
function startOver() { state.picks = []; state.rnd = seeded(state.seed); }

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  need('[data-group="challenge"]').hidden = !hunting();
  const last = tableKey(), picks = state.picks;

  // the bars: every word's score after the last word, and its share of the next ruler
  bars.set({ scores: scoresAfter(last), temperature: state.s.temperature, showTemp: show.includes("temp") });
  const nx = nextShares();
  WORDS.forEach((w, i) => {
    const row = need(`.bars__row[data-key="${w.key}"]`);
    row.dataset.cut = String(nx[i] === 0);
    row.dataset.long = String(longShot(last, i));
  });
  need("#after-word").textContent = q(last === FIRST ? FIRST : WORDS.find((w) => w.key === last).label);

  // the sentence
  const sent = need("#sentence");
  sent.replaceChildren();
  const word = (text, cls) => { const s = document.createElement("span"); s.className = cls; s.textContent = text; return s; };
  sent.append(word(FIRST, "w"));
  picks.forEach((p) => {
    if (p.index === END) { sent.append(word(".", "w")); return; }
    sent.append(" ");
    const s = word(WORDS[p.index].label, `w${p.long ? " long" : ""}`);
    if (p.long) { s.title = "a long shot"; s.append(word(" (long shot)", "sr")); }
    sent.append(s);
  });
  const nLong = longCount(picks);
  need("#nw-status").textContent = finished(picks) ? `Finished, ${picks.length} picks.${nLong ? ` ${nLong} long ${nLong === 1 ? "shot" : "shots"}.` : " No long shots."}`
    : picks.length >= MAX_WORDS ? `Stopped after ${MAX_WORDS} more words, still going.${repeats(picks) ? " It's repeating itself." : ""}`
    : picks.length ? `${picks.length} ${picks.length === 1 ? "word" : "words"} so far${nLong ? `, ${nLong} long ${nLong === 1 ? "shot" : "shots"}` : ""}.` : "Not started.";

  // the ruler: the last pick's, with the dart; or, before any pick, the next one's
  const lp = picks.at(-1);
  const sh = lp ? lp.shares : nx, ctx = lp ? lp.after : last;
  const ruler = need("#ruler"), dart = need("#dart");
  ruler.querySelectorAll(".nw-seg").forEach((e) => e.remove());
  WORDS.forEach((w, i) => {
    if (sh[i] <= 0) return;
    const seg = document.createElement("span");
    seg.className = `nw-seg${longShot(ctx, i) ? " long" : ""}${lp && lp.index === i ? " hit" : ""}`;
    seg.style.width = `${sh[i] * 100}%`;
    seg.textContent = sh[i] >= 0.09 ? (w.text || w.label) : "";
    ruler.insertBefore(seg, dart);
  });
  const ctxLabel = ctx === FIRST ? FIRST : WORDS.find((w) => w.key === ctx).label;
  const shown = WORDS.map((w, i) => [w, sh[i]]).filter(([, v]) => v > 0);
  ruler.setAttribute("aria-label", `The ruler after ${q(ctxLabel)}: ${shown.map(([w, v]) => `${w.text || w.label} ${f2(v)}`).join(", ")}.`);
  dart.hidden = !(lp && lp.by === "dice");
  if (lp && lp.by === "dice") dart.style.left = `${lp.u * 100}%`;
  const hitW = lp ? spoken(lp.index) : "";
  need("#roll").textContent = !lp ? `The next word's ruler, after ${q(ctxLabel)}: each word owns a stretch as long as its share.`
    : lp.by === "dice" ? `Last roll, after ${q(ctxLabel)}: the dice rolled ${f2(lp.u)}, and the dart landed in ${lp.index === END ? hitW : q(hitW)}, which owns ${f2(lp.shares[lp.index])} of the ruler.`
    : `Last pick, after ${q(ctxLabel)}: always the top, so no dice. ${lp.index === END ? hitW[0].toUpperCase() + hitW.slice(1) : q(hitW)} had the biggest share, ${f2(lp.shares[lp.index])}.`;

  // the controls
  $$('input[name="by"]').forEach((r) => { r.checked = r.value === state.s.by; });
  $$('input[name="cut"]').forEach((r) => { r.checked = r.value === state.s.cut; });
  need("#k-row").hidden = state.s.cut !== "k";
  need("#p-row").hidden = state.s.cut !== "p";
  need("#k").value = String(state.s.k); need("#k-out").textContent = String(state.s.k);
  need("#p").value = String(state.s.p); need("#p-out").textContent = f2(state.s.p);
  const kept = nx.filter((v) => v > 0).length;
  // the cut, worked out in words: which ones it keeps, and (for the nucleus) the running total
  const hot = softmax(scoresAfter(last), state.s.temperature);
  const order = hot.map((v, i) => i).filter((i) => nx[i] > 0).sort((a, b) => hot[b] - hot[a]);
  const lbl = (i) => (i === END ? "the full stop" : WORDS[i].label);
  const when = `${finished(picks) ? "For that last roll" : "For the next roll"}, after ${q(last === FIRST ? FIRST : WORDS.find((w) => w.key === last).label)}`;
  need("#cut-note").textContent = state.s.cut === "none" ? "Every word keeps its share of the ruler."
    : state.s.cut === "p" ? `${when}: ${order.map((i) => `${lbl(i)} ${f2(hot[i])}`).join(" + ")} = ${f2(order.reduce((a, i) => a + hot[i], 0))}, which reaches ${f2(state.s.p)}, so ${kept} of ${WORDS.length} words are kept. They share the whole ruler.`
    : `${when}: the top ${kept} (${order.map(lbl).join(", ")}) are kept. They share the whole ruler.`;
  need("#seed").textContent = String(state.seed);
  need("#next").disabled = over();
  need("#finish").disabled = over();
  need("#sum-note").textContent = `Shares add up to 1 before rounding; a sliver under 0.01 shows as <0.01.${nx.some((v) => v === 0) ? " A cut word owns none of the ruler." : ""} A dotted word is a long shot here: under 0.05 after this word, at temperature 1 with every word kept.`;

  // the challenge
  const d = state.done, n = Object.values(d).filter(Boolean).length;
  for (const k of Object.keys(d)) {
    $$(`[data-tick="${k}"]`).forEach((el) => { el.dataset.done = String(d[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) {
      row.dataset.right = String(d[k]);
      $("[data-check]", row).textContent = d[k] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[k] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = verdict(n);
  need("[data-bench]").dataset.solved = String(n === 3);
}

// ---------- the answer to each sentence, in words ----------
// tour.js shows #challenge-status under the sentence on the challenge step and in free play. The
// reasons are judge()'s own conditions (world.js), counted on the sentence on the bench.
const listOf = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, xs.length - 1).join(", ")} and ${xs[xs.length - 1]}`);
function verdict(n) {
  const d = state.done, e = state.event, picks = state.picks, tally = `${n} of 3 written.`;
  if (n === 3) return "All three. You can steer a language model's dice: that's what the temperature and the cuts are for.";
  if (!hunting()) return tally;
  const first = ["fresh", "runaway", "tidy"].find((k) => !d[k]);
  if (e?.kind === "done") return `\u2713 ${PART_NAMES[e.k]}! ${tally} Next: ${PART_HOW[first]}.`;
  if (!picks.length) return state.acted ? `Ready for a new sentence: press Finish, or Next word. ${tally}` : `Now it counts: try ${PART_HOW[first]}. ${tally}`;
  const nLong = longCount(picks), wc = wordCount(picks), done = finished(picks);
  const shots = (k) => `${k} long shot${k === 1 ? "" : "s"}`;
  // (the same count as the status under the sentence: words picked after "Siggy")
  if (!over()) return `${picks.length} word${picks.length === 1 ? "" : "s"} so far${nLong ? `, ${shots(nLong)}` : ""}. Finish it to see. ${tally}`;
  // a finished (or stopped) sentence that isn't a new kind: say why, for the kind nearest it
  const tidyWhy = () => {
    const r = [];
    if (wc < TIDY_WORDS) r.push(`only ${wc} word${wc === 1 ? "" : "s"}`);
    if (nLong) r.push(shots(nLong));
    if (picks.some((q) => q.temperature < HOT)) r.push(`a pick below ${HOT}`);
    if (!done) r.push("no full stop");
    return `Not hot but tidy yet: ${listOf(r)}.${nLong && state.s.cut === "none" ? " Try a cut." : ""}`;
  };
  const freshWhy = () => `Not out of the loop yet: ${nLong ? shots(nLong) : !done ? "it never reached a full stop" : sentenceText(picks) === GREEDY ? "that's always-the-top's own sentence" : "it's not new"}.`;
  let why;
  // nothing cut and one long shot: the learner is likely after a runaway; with a cut on, hot but tidy
  if (!d.runaway && nLong === 1 && state.s.cut === "none") why = `Not a runaway yet: ${shots(1)}, and it needs 2 or more.`;
  else if (!d.tidy && picks.some((q) => q.temperature >= HOT)) why = tidyWhy();
  else if (!d.runaway && nLong === 1) why = `Not a runaway yet: ${shots(1)}, and it needs 2 or more.`;
  else if (!d.fresh) why = freshWhy();
  else if (!d.runaway) why = `Not a runaway yet: ${nLong ? shots(nLong) : "no long shots"}, and it needs 2 or more.`;
  else why = tidyWhy();
  return `${why} ${tally}`;
}

// ---------- Siggy's card, where it depends on what just happened ----------
function card({ mode, step }) {
  const e = state.event, picks = state.picks, lp = picks.at(-1);
  const id = mode === "free" ? "free" : step.id;
  const hitW = lp ? spoken(lp.index) : "";
  if (e?.kind === "done" && (id === "challenge" || id === "free")) {
    const n = Object.values(state.done).filter(Boolean).length;
    const said = {
      fresh: "Out of the loop! No long shots, and nothing my always-the-top self could write. Now read it aloud: does it really make sense? Likely words, one at a time, don't guarantee that.",
      runaway: "Runaway! Long shots everywhere. That's what a hot temperature with nothing cut can do.",
      tidy: "Hot but tidy! Plenty of heat, and the cut kept the long shots off the ruler.",
    };
    return { face: "amazed", say: `${said[e.k]} ${n === 3 ? "That's all three!" : `${n} of 3.`}` };
  }
  if (!lp) return {};
  if (id === "next") return { face: "happy", say: `I picked ${q(hitW)}: it had the biggest share after ${q(lp.after === FIRST ? FIRST : WORDS.find((w) => w.key === lp.after).label)}, ${f2(lp.shares[lp.index])}.${repeats(picks) ? " Hang on, haven't I said this before?" : ""}` };
  if (id === "loop" && repeats(picks)) return { face: "puzzled", say: `There it is: ${q("chased the yarn and")} again, and again. Always taking the top word, the same word always follows the same word, so once I'm in the loop I can't get out. ${picks.length >= MAX_WORDS ? `I stopped at ${MAX_WORDS} words, or I'd go on forever.` : ""}` };
  if ((id === "dice" || id === "seed") && lp.by === "dice" && e?.kind !== "replayed") return { face: "amazed", say: `The dice rolled ${f2(lp.u)} and the dart landed in ${q(hitW)}, which owns ${f2(lp.shares[lp.index])} of the ruler.${lp.shares[lp.index] < 0.3 ? " Not the top word this time!" : ""}` };
  if (id === "seed" && e?.kind === "replayed") return e.same
    ? { face: "blep", say: `Same seed (${state.seed}), same settings, and the very same sentence, roll for roll. Press ${q("New dice")} for a different one.` }
    : { face: "puzzled", say: "A different sentence with the same seed? Something else must have changed: the temperature, the cut, or how I pick." };
  if (id === "temp" && finished(picks)) {
    const n = longCount(picks);
    return { face: n ? "puzzled" : "happy", say: `At temperature ${state.s.temperature}, that sentence has ${n || "no"} long ${n === 1 ? "shot" : "shots"}.${state.s.temperature >= 2 ? " Heat evens out the shares, so the long shots win more rolls." : state.s.temperature < 1 ? " Cold sharpens the shares, so my top words win more of the rolls." : ""}` };
  }
  if (id === "cut" && state.s.cut !== "none") {
    const n = nextShares().filter((v) => v > 0).length;
    return { face: "happy", say: `With the cut, ${n} ${n === 1 ? "word is" : "words are"} left on my next ruler, sharing all of it. ${longCount(picks) ? `This sentence still caught ${longCount(picks)} long ${longCount(picks) === 1 ? "shot" : "shots"}: at a hot temperature a long shot can sneak into the top few.` : "No long shots so far."}` };
  }
  if (id === "free") return { face: "happy", say: "Everything's on the bench. Write me something lively that still makes sense." };
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  state.s = { ...SETTINGS0, ...(set.by ? { by: set.by } : {}) };
  state.seed = START_SEED;
  state.prev = null;
  startOver();
  state.event = null;
  state.acted = false;
}

// ---------- wiring ----------
need("#next").addEventListener("click", () => { state.event = null; state.acted = true; pickOne(); tour.draw(); });
need("#finish").addEventListener("click", () => { state.event = null; state.acted = true; while (!over()) pickOne(); tour.draw(); });
need("#again").addEventListener("click", () => { state.event = null; state.acted = true; startOver(); tour.draw(); });
need("#new-dice").addEventListener("click", () => { state.event = null; state.acted = true; state.seed++; startOver(); tour.draw(); });
$$('input[name="by"]').forEach((r) => r.addEventListener("change", () => { state.s.by = r.value; state.event = null; state.acted = true; tour.draw(); }));
$$('input[name="cut"]').forEach((r) => r.addEventListener("change", () => { state.s.cut = r.value; state.event = null; state.acted = true; tour.draw(); }));
need("#k").addEventListener("input", (e) => { state.s.k = Number(e.target.value); state.event = null; state.acted = true; tour.draw(); });
need("#p").addEventListener("input", (e) => { state.s.p = Number(e.target.value); state.event = null; state.acted = true; tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const [k, v] of Object.entries(tour.load().done || {})) if (k in state.done) state.done[k] = Boolean(v);
tour.start();
