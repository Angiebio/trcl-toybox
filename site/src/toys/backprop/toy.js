// toy.js · the bench for Toy 2.2, "Backprop by Hand": walk the blame back, check it, step downhill.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/backprop-v1/): moods on the diagram; a neuron's blame is labelled "blame at
//   total"; written-out multiplications use four significant figures and "≈", so the shown numbers
//   multiply to the shown result; the nudge check uses backprop.js for moods too, and says a clue
//   can't be checked; "Take a step" waits in the challenge until the four blanks are done.
//
// Practical: one state object, one render(). The net widget draws the 2-2-1 network in backward
// mode; `state.stage` says how far the blame has walked (the tour sets it, one layer per step).
// Tapping a line or circle writes out how its numbers were worked out, forward and (once the walk
// has reached it) backward; "Check with a nudge" compares the blame with a centered nudge; "Take a
// step" moves every number against its blame. The challenge checks four typed blames against the
// live network and the ouch against half its starting value; parts stay ticked once done.
//
// Philosophical: every number a learner needs for the next multiplication is already on screen,
// next to the thing it belongs to. Backprop by hand should feel like following a recipe, not
// solving a riddle.

import { backward, step, nudgeCheck } from "../../widgets/net/backprop.js";
import { createNet, createEditor, fmt, key } from "../../widgets/net/view.js";
import { NAMES, HELPER, CLUE, TOUR, CHALLENGE, RANGES, BLANKS, net, closeEnough, readNumber } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`backprop/toy.js: the page is missing ${sel}`);
  return el;
};
const f3 = (v) => fmt(v, 3), f2 = (v) => fmt(v, 2);
// four significant figures for the numbers being multiplied, so that multiplying what's shown
// gives (to the three decimals shown) the result that's shown
const p4 = (v) => (v === 0 ? "0" : fmt(Number(v.toPrecision(4)), Math.max(0, 3 - Math.floor(Math.log10(Math.abs(v))))).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, ""));
const paren = (v) => (v < 0 ? `(${f2(v)})` : f2(v));
const EXAMPLES = { tour: TOUR, challenge: CHALLENGE };

const state = {
  example: "tour",
  x: [...TOUR.x], y: [...TOUR.y],
  layers: net(TOUR.start),
  stage: 0,
  picked: null,
  rate: RANGES.rate.start,
  history: [],
  steps: 0,
  startLoss: 0,
  done: new Set(),
};
const thingNow = () => {
  const ex = EXAMPLES[state.example];
  return ex.x.every((v, i) => Math.abs(v - state.x[i]) < 1e-9) ? ex : null;
};

// ---------- the widget ----------
const bench = need("[data-bench]");
const view = createNet(need("#net"), {
  sizes: [2, 2, 1], names: NAMES,
  // each line's label sits near its start, where lines are still apart: the pull, and under it
  // (once the walk reaches it) its blame. The space under each helper is left for its own blame.
  w: 480, h: 304, pad: { l: 96, r: 56, t: 52, b: 60 }, maxGap: 136,
  weightT: [0.3, 0.5], gradBelow: true, tagOffset: [0, 22],
  narrow: { w: 344, h: 320, pad: { l: 40, r: 44, t: 62, b: 64 }, maxGap: 136, weightT: [0.3, 0.55], gradBelow: true, tagOffset: [0, 24] },
  valueDigits: 3, weightDigits: 2, showMood: true, blameLabel: "at total",
  face: "/art/siggy-face-happy.webp",
  onPick: (pick, how) => {
    state.picked = key(state.picked) === key(pick) ? null : pick;
    need("#check-out").textContent = "";
    openEditor(how === "key");
    tour.draw();
  },
});
const editor = createEditor(need("#editor"));

function specFor(p) {
  if (!p) return null;
  const L = state.layers;
  if (p.kind === "edge") return { kind: "pull", label: "pull", ...RANGES.pull, fmt: f2, get: () => L[p.l].pull[p.j][p.i], set: (v) => { state.layers[p.l].pull[p.j][p.i] = v; } };
  if (p.l === 0) return { kind: "clue", label: CLUE[p.j], ...RANGES.clue, fmt: f2, get: () => state.x[p.j], set: (v) => { state.x[p.j] = v; } };
  return { kind: "mood", label: "mood", ...RANGES.mood, fmt: f2, get: () => L[p.l - 1].mood[p.j], set: (v) => { state.layers[p.l - 1].mood[p.j] = v; } };
}
function openEditor(focus = false) {
  const s = specFor(state.picked);
  if (!s) { editor.close(); return; }
  editor.open({ ...s, value: s.get(), onInput: (v) => { s.set(v); restartHistory(); tour.draw(); } }, { focus });
}

// ---------- the words for whatever's picked ----------
const who = (l, j) => (l === 0 ? CLUE[j] : l === 1 ? `helper ${HELPER[j]}` : "Siggy");
function sum(l, j, b) {
  const L = state.layers[l - 1], prev = b.answers[l - 1];
  const terms = prev.map((x, i) => `${who(l - 1, i)} ${f3(x)} × ${paren(L.pull[j][i])}`);
  return `${terms.join(" + ")} + mood ${paren(L.mood[j])} = ${f3(b.totals[l - 1][j])} → S → score <b>${f3(b.answers[l][j])}</b>`;
}
// st: how far the blame has walked (what's on screen), so the words never get ahead of the drawing
function explain(p, b, st) {
  const y = state.y[0];
  if (p.kind === "node" && p.l === 2) {
    const o = b.out[0], sl = o * (1 - o);
    let t = `<b>Siggy</b>: ${sum(2, 0, b)}.`;
    if (st >= 1) t += ` <span class="bk">Her miss: ${f3(o)} − ${y} = ${f3(o - y)}, and that's the blame on her score. Her S's slope: ${f3(o)} × (1 − ${f3(o)}) = ${f3(sl)}. Blame at her total: ${p4(o - y)} × ${p4(sl)} ≈ <b>${f3(b.blameTotal[1][0])}</b>.</span>`;
    return t;
  }
  if (p.kind === "node" && p.l === 1) {
    const h = b.answers[1][p.j], v = state.layers[1].pull[0][p.j], up = b.blameTotal[1][0] * v;
    let t = `<b>Helper ${HELPER[p.j]}</b>: ${sum(1, p.j, b)}.`;
    if (st >= 3) t += ` <span class="bk">Blame on its score: ${p4(b.blameTotal[1][0])} × ${f2(v)} (its pull into Siggy) ≈ ${f3(up)}. Its S's slope: ${f3(h)} × (1 − ${f3(h)}) = ${f3(h * (1 - h))}. Blame at its total: ${p4(up)} × ${p4(h * (1 - h))} ≈ <b>${f3(b.blameTotal[0][p.j])}</b>.</span>`;
    return t;
  }
  if (p.kind === "node") return `<b>${CLUE[p.j]}</b> = ${f2(state.x[p.j])}, a clue from 0 (not at all) to 1 (very).`;
  const wv = state.layers[p.l].pull[p.j][p.i];
  let t = `<b>${who(p.l, p.i)} → ${who(p.l + 1, p.j)}</b>: a pull of ${f2(wv)}.`;
  const shown = (p.l === 1 && st >= 2) || (p.l === 0 && st >= 4);
  if (shown) {
    const into = p.l === 1 ? "Siggy's" : `helper ${HELPER[p.j]}'s`;
    t += ` <span class="bk">Its blame: blame at ${into} total × ${who(p.l, p.i)} = ${p4(b.blameTotal[p.l][p.j])} × ${p4(b.answers[p.l][p.i])} ≈ <b>${f3(b.blamePull[p.l][p.j][p.i])}</b>.</span>`;
  } else if (st > 0) t += " The walk backward hasn't reached it yet.";
  return t;
}

// The honest test, with the code the page shows (backprop.js's nudgeCheck): a line checks its
// pull; a neuron checks its mood, whose blame equals the blame at its total (a mood adds straight
// in). A clue isn't one of Siggy's settings, so there's nothing to check there.
function nudgeFor(p) {
  const L = state.layers, x = state.x, y = state.y;
  if (p.kind === "edge") return nudgeCheck(L, x, y, p.l, p.j, p.i);
  return nudgeCheck(L, x, y, p.l - 1, p.j, "mood");
}
const blameFor = (p, b) => (p.kind === "edge" ? b.blamePull[p.l][p.j][p.i] : b.blameTotal[p.l - 1][p.j]);

// ---------- the history of the ouch, one dot per step ----------
function restartHistory() {
  state.history = [backward(state.layers, state.x, state.y).loss];
  state.steps = 0;
}
function drawHistory() {
  const svg = need("#hist"), hs = state.history;
  const W = 320, H = 120, P = 24, n = Math.max(8, hs.length - 1), top = Math.max(0.25, ...hs);
  const X = (k) => P + (k / n) * (W - 2 * P), Y = (v) => H - P + 4 - (v / top) * (H - 2 * P);
  const pts = hs.map((v, k) => `${X(k).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
  svg.innerHTML = `<line class="axis" x1="${P}" y1="${H - P + 4}" x2="${W - 8}" y2="${H - P + 4}"/><line class="axis" x1="${P}" y1="8" x2="${P}" y2="${H - P + 4}"/>` +
    `<text x="${W - 8}" y="${H - 6}" text-anchor="end">steps →</text><text x="${P + 4}" y="16">ouch</text>` +
    (state.example === "challenge" && state.startLoss ? `<line class="goal" x1="${P}" x2="${W - 8}" y1="${Y(state.startLoss / 2).toFixed(1)}" y2="${Y(state.startLoss / 2).toFixed(1)}"/><text class="goal-t" x="${W - 8}" y="${(Y(state.startLoss / 2) - 4).toFixed(1)}" text-anchor="end">half</text>` : "") +
    `<polyline class="line" points="${pts}"/>` + hs.map((v, k) => `<circle class="dot" cx="${X(k).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${k === hs.length - 1 ? 5 : 3}"/>`).join("");
  const shown = hs.slice(-6).map((v) => f3(v));
  need("#hist-text").textContent = hs.length > 1 ? (hs.length > 6 ? "… " : "") + shown.join(" → ") : `${f3(hs[0])}, no steps yet`;
}

// ---------- render ----------
let cardNow = { solved: false };
function render() {
  const step_ = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step_.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const b = backward(state.layers, state.x, state.y);
  const inChallenge = show.includes("blanks");
  const allBlanks = BLANKS.every((bk) => state.done.has(bk.key));
  // the blame stays hidden in the challenge until the four blanks are done, then it's the reward
  const stage = inChallenge ? (allBlanks ? 4 : 0) : state.stage;
  view.draw({ layers: state.layers, run: b, back: b, stage, picked: state.picked, show: { weights: true, grads: true } });

  // under the network: the thing, her answer, the ouch
  const th = thingNow();
  need("#ex-name").textContent = th ? th.name : "something new";
  need("#ex-img").src = `/art/thing-${th ? th.thing : "grass"}.webp`;
  need("#out-val").textContent = f3(b.out[0]);
  need("#should-val").textContent = String(state.y[0]);
  need("#ouch-val").textContent = f3(b.loss);
  $$('input[name="should"]').forEach((i) => { i.checked = +i.value === state.y[0]; });

  // the inspector
  need("#inspect").hidden = !state.picked;
  if (state.picked) {
    need("#bp-what").innerHTML = explain(state.picked, b, stage);
    const s = specFor(state.picked);
    editor.sync(s.get());
  }
  // in the challenge, a step waits for the blanks: it would change the numbers they're about
  const wait = inChallenge && !allBlanks;
  need("#take-step").disabled = wait;
  need("#step-wait").hidden = !wait;
  need("#rate").value = state.rate;
  need("#rate-out").textContent = state.rate.toFixed(1);
  drawHistory();

  // the challenge: four blanks (checked as typed, against the network as it is) and halving
  // halving counts for the dog as set (same clues, same "should"), after at least one step of the learner's
  if (state.example === "challenge" && thingNow() && state.y[0] === CHALLENGE.y[0] && state.steps > 0 && b.loss <= state.startLoss / 2) state.done.add("halve");
  BLANKS.forEach((bk) => {
    const row = need(`[data-blank="${bk.key}"]`);
    row.dataset.right = String(state.done.has(bk.key));
  });
  const parts = [...BLANKS.map((bk) => bk.key), "halve"];
  parts.forEach((k) => {
    const t = need(`[data-part="${k}"]`);
    t.dataset.right = String(state.done.has(k));
  });
  const n = parts.filter((k) => state.done.has(k)).length;
  need("#tracker-count").textContent = `${n} of 5`;
  need("#halve-line").innerHTML = state.example === "challenge"
    ? `The ouch started at <b>${f3(state.startLoss)}</b>. Half is <b>${f3(state.startLoss / 2)}</b>. It's <b>${f3(b.loss)}</b> now${state.done.has("halve") ? ": halved ✓" : "."}`
    : "";
  const solved = n === 5;
  bench.dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All five done: four blames by hand, and the ouch halved. That's backpropagation, and that's learning."
    : `${n} of 5 parts done so far.`;
  const saved = tour.load();
  if ((saved.done || []).length !== state.done.size || (solved && !saved.solved)) tour.save({ done: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved };
}

function card({ mode, step: st }) {
  if (mode !== "free" && st.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Five for five. Try a different learning rate, or tap the clues to make a new thing and walk its blame back."
      : "Everything's on the bench. Tap anything to see how it was worked out, walk the blame back, check it with a nudge, and take steps.",
  };
}

function apply(st) {
  const set = st.set || {};
  if (set.example) {
    const ex = EXAMPLES[set.example];
    state.example = set.example;
    state.x = [...ex.x]; state.y = [...ex.y];
    state.layers = net(ex.start);
  }
  if (set.stage !== undefined) state.stage = set.stage;
  if ("picked" in set) state.picked = set.picked;
  if (set.rate) state.rate = set.rate;
  restartHistory();
  state.startLoss = state.history[0];
  need("#check-out").textContent = "";
  if (state.picked) openEditor(); else editor.close();
  const sweep = st.id !== "forward" && st.id !== "challenge" && set.stage > 0 && ["start", "lastPulls", "helpers", "firstPulls"].includes(st.id);
  queueMicrotask(() => (sweep ? view.sweep(state.stage) : st.id === "forward" ? view.pulse() : view.settle()));
}

// ---------- wiring ----------
need("#run-forward").addEventListener("click", () => view.pulse());
need("#walk-back").addEventListener("click", () => { if (state.stage < 4 && tour.mode === "free") state.stage = 4; tour.draw(); view.sweep(state.stage); });
need("#check-nudge").addEventListener("click", () => {
  const p = state.picked;
  if (!p) return;
  if (p.kind === "node" && p.l === 0) {
    need("#check-out").textContent = "A clue comes from the world, not from Siggy's settings, so there's nothing to check here. Tap a line or a neuron.";
    return;
  }
  const b = backward(state.layers, state.x, state.y);
  const m = nudgeFor(p), g = blameFor(p, b);
  const what = p.kind === "edge" ? "this pull" : `${who(p.l, p.j)}'s mood`;
  const said = p.kind === "edge" ? "its blame" : "the blame at its total";
  need("#check-out").innerHTML = `Nudging ${what} a hair up and down measures <b>${fmt(m, 6)}</b>; the walk backward says ${said} is <b>${fmt(g, 6)}</b>.`;
});
need("#take-step").addEventListener("click", () => {
  if (need("#take-step").disabled) return;
  const b = backward(state.layers, state.x, state.y);
  state.layers = step(state.layers, b, state.rate);
  state.history.push(backward(state.layers, state.x, state.y).loss);
  state.steps++;
  tour.draw();
  need("#announce").textContent = `Step ${state.steps}: ouch ${f3(state.history.at(-1))}.`;
});
need("#start-over").addEventListener("click", () => {
  state.layers = net(EXAMPLES[state.example].start);
  state.x = [...EXAMPLES[state.example].x]; state.y = [...EXAMPLES[state.example].y];
  restartHistory();
  if (state.picked) openEditor();
  tour.draw();
});
need("#rate").addEventListener("input", (e) => { state.rate = +e.target.value; need("#rate-out").textContent = state.rate.toFixed(1); });
$$('input[name="should"]').forEach((i) => i.addEventListener("change", () => { state.y = [+i.value]; restartHistory(); tour.draw(); }));
$$("[data-blank-input]").forEach((inp) => inp.addEventListener("input", () => {
  const bk = BLANKS.find((x) => x.key === inp.dataset.blankInput);
  const mark = $("[data-mark]", inp.closest("[data-blank]"));
  const v = readNumber(inp.value);
  if (inp.value.trim() === "") { mark.textContent = ""; return; }
  if (v === null) { mark.textContent = "a number, like 0.123"; return; }
  const truth = bk.of(backward(state.layers, state.x, state.y));
  if (closeEnough(v, truth)) { state.done.add(bk.key); mark.textContent = "\u2713 right"; }
  else mark.textContent = "not yet: check each number in the formula";
  tour.draw();
}));
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:backprop", apply, render, card });
for (const k of tour.load().done || []) state.done.add(k);
tour.start();
