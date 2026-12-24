// toy.js · the bench for Toy 1.7, "Layers of Whiskers": tap a line or a circle, watch clues flow.
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): Toy 1.1's right-or-not line
//   under Siggy's decision ("✓ Right: pounce on the mouse" / "✗ Not yet: she should leave the vacuum
//   alone"), in the challenge and free play; and #challenge-status, which tour.js mirrors into the
//   stage, names what the first unfinished part still gets wrong ("Not yet: helper B lights for the
//   sock (danger only)."). The tour's own settings don't count, and the line says so.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/layers-v1/): moods printed on the diagram; the one-neuron box compares totals and
//   scores, and says its pulls can outrun the sliders; a button into the challenge.
//
// Practical: one state object, one render(). The net widget draws the network; this file decides
// what a tap means (a line is a pull, a helper or Siggy is a mood, a clue is a clue), writes the
// sums out in words, keeps the challenge's three parts and the tracker honest, and works out the
// one-neuron version when the helpers lose their bend.
//   state.pullA, moodA   helper A (pulls on wiggle, squeak, huge)
//   state.pullB, moodB   helper B
//   state.pullS, moodS   Siggy (pulls on helper A, helper B)
//   state.clues          what's in the grass right now
// Credit only for settings the learner made (state.touched), as in Toy 1.1.
//
// Philosophical: a learner should never wonder why a circle lit up. Tap it and its sum is written
// out, clue by clue, the way Toy 1.1 wrote Siggy's.

import { forward, lit } from "../../widgets/net/forward.js";
import { createNet, createEditor, fmt, fmtScore, key } from "../../widgets/net/view.js";
import { CLUES, THINGS, NAMES, RANGES, PARTS, net, judge, parts, collapse } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`layers/toy.js: the page is missing ${sel}`);
  return el;
};
const paren = (v, d = 1) => (v < 0 ? `(${fmt(v, d)})` : fmt(v, d));
// Short names for the plain verdicts ("helper B lights for the sock and the mouse"), as in Toy 1.1.
const SHORT = { mouse: "the mouse", feather: "the feather", vacuum: "the vacuum", sock: "the sock", dog: "the dog" };
const andList = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const sign = (v) => (v > 0 ? "pos" : v < 0 ? "neg" : "zero");
const HELPER = ["A", "B"];

const state = {
  pullA: [0, 4, 0], moodA: -2, pullB: [0, 0, 4], moodB: -2, pullS: [3, -3], moodS: -1,
  bend: "sigmoid",
  clues: [...THINGS[0].clues],
  picked: null,
  touched: false,
};
const layersNow = () => net(state);
const thingNow = () => THINGS.find((t) => t.clues.every((v, i) => Math.abs(v - state.clues[i]) < 1e-9)) || null;

// ---------- the widget ----------
const bench = need("[data-bench]");
const view = createNet(need("#net"), {
  sizes: [3, 2, 1],
  names: NAMES,
  w: 440, h: 300,
  pad: { l: 92, r: 50, t: 44, b: 64 },
  showMood: true,
  // phones: clue names above their circles, so the drawing can be narrow and its text big
  narrow: { w: 340, h: 304, pad: { l: 36, r: 40, t: 54, b: 54 }, maxGap: 104 },
  face: "/art/siggy-face-happy.webp",
  onPick: (pick, how) => {
    state.picked = key(state.picked) === key(pick) ? null : pick;
    openEditor(how === "key");
    tour.draw();
  },
});
const editor = createEditor(need("#editor"));

// What a pick means, as a slider: its label, range, current value and what changing it does.
function specFor(p) {
  if (!p) return null;
  if (p.kind === "edge" && p.l === 0) {
    const arr = p.j === 0 ? "pullA" : "pullB";
    return { kind: "pull", label: `${CLUES[p.i].key} → ${HELPER[p.j]}`, ...RANGES.pull, get: () => state[arr][p.i],
      set: (v) => { state[arr][p.i] = v; state.touched = true; } };
  }
  if (p.kind === "edge" && p.l === 1) {
    return { kind: "pull", label: `${HELPER[p.i]} → Siggy`, ...RANGES.pull, get: () => state.pullS[p.i],
      set: (v) => { state.pullS[p.i] = v; state.touched = true; } };
  }
  if (p.kind === "node" && p.l === 0) {
    return { kind: "clue", label: CLUES[p.j].key, ...RANGES.clue, fmt: (v) => fmt(v, 2), get: () => state.clues[p.j],
      set: (v) => { state.clues[p.j] = v; } };
  }
  if (p.kind === "node" && p.l === 1) {
    const m = p.j === 0 ? "moodA" : "moodB";
    return { kind: "mood", label: `mood of ${HELPER[p.j]}`, ...RANGES.mood, get: () => state[m],
      set: (v) => { state[m] = v; state.touched = true; } };
  }
  return { kind: "mood", label: "Siggy's mood", ...RANGES.mood, get: () => state.moodS,
    set: (v) => { state.moodS = v; state.touched = true; } };
}
function openEditor(focus = false) {
  const s = specFor(state.picked);
  if (!s) { editor.close(); return; }
  editor.open({ ...s, value: s.get(), what: explain(state.picked), hint: hintFor(s),
    onInput: (v) => { s.set(v); tour.draw(); } }, { focus });
}
const hintFor = (s) => ({
  pull: "Orange pulls toward lighting up, lilac holds back. Thicker is harder.",
  mood: "A mood is added to the total whatever the clues say (the bias).",
  clue: "Moving a clue puts something new in the grass.",
})[s.kind];

// A sum, written out in Toy 1.1's style: clue × pull + … + mood = total → answer.
function sumLine(names, xs, ws, mood, z, a, bend) {
  const terms = xs.map((x, i) => `<span class="term ${sign(x * ws[i])}"><span class="who">${names[i]}</span> ${fmt(x)} × ${paren(ws[i])}</span>`);
  const bent = bend === "none" ? "no bend" : "S";
  return terms.join('<span class="op">+</span>') +
    `<span class="op">+</span><span class="term ${sign(mood)}"><span class="who">mood</span> ${paren(mood)}</span>` +
    `<span class="op">=</span><b class="total ${z > 0 ? "pos" : "neg"}">${fmt(z)}</b>` +
    `<span class="op">→ ${bent} →</span><b class="ans">${bend === "none" ? fmt(a) : fmtScore(a)}</b>`;
}
function explain(p) {
  if (!p) return "";
  const r = forward(layersNow(), state.clues);
  const L = layersNow();
  if (p.kind === "edge") {
    const x = r.answers[p.l][p.i], w = L[p.l].pull[p.j][p.i];
    const from = p.l === 0 ? CLUES[p.i].key : `helper ${HELPER[p.i]}`;
    const to = p.l === 0 ? `helper ${HELPER[p.j]}` : "Siggy";
    return `<b>${from} → ${to}</b>: adds ${fmt(x)} × ${paren(w)} = <b>${fmt(x * w)}</b> to ${to}'s total.`;
  }
  if (p.l === 0) return `<b>${CLUES[p.j].label}</b>: ${fmt(state.clues[p.j])}, from 0 (not at all) to 1 (very).`;
  const names = p.l === 1 ? CLUES.map((c) => c.key) : ["A", "B"];
  const who = p.l === 1 ? `Helper ${HELPER[p.j]}` : "Siggy";
  return `<b>${who}</b>: <span class="sum">${sumLine(names, r.answers[p.l - 1], L[p.l - 1].pull[p.j], L[p.l - 1].mood[p.j], r.totals[p.l - 1][p.j], r.answers[p.l][p.j], L[p.l - 1].bend)}</span>`;
}

// ---------- render ----------
let lastDecision = null;
let cardNow = { wrongNow: false, solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  const L = layersNow();
  const r = forward(L, state.clues);
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });

  view.draw({ layers: L, run: r, picked: state.picked, show: { weights: true } });
  if (state.picked) {
    const s = specFor(state.picked);
    editor.sync(s.get());
    $(".net-editor__what").innerHTML = explain(state.picked);
  }

  // what's in the grass
  const thing = thingNow();
  $$("[data-thing]").forEach((b) => b.setAttribute("aria-pressed", String(thing?.key === b.dataset.thing)));
  need("#thing-name").textContent = thing ? thing.name : "something new";

  // Siggy's decision
  const pounce = lit(r.totals[1][0]);
  need("#decision").textContent = pounce ? "POUNCE!" : "Stays put.";
  need("#decision").dataset.pounce = String(pounce);
  need("#answer-readout").textContent = `score ${fmtScore(r.out[0])}`;
  if (lastDecision !== null && lastDecision !== pounce) need("#announce").textContent = pounce ? "Siggy pounces." : "Siggy stays put.";
  lastDecision = pounce;
  // Right or not, beside her decision (Toy 1.1's line), once the network is the learner's to fix:
  // in the challenge and free play, and only for the five things the challenge judges.
  const verdictEl = need("#verdict");
  if (thing && (tour.mode === "free" || step.id === "challenge")) {
    const right = pounce === thing.pounce;
    const should = thing.pounce ? `pounce on ${SHORT[thing.key]}` : `leave ${SHORT[thing.key]} alone`;
    verdictEl.hidden = false;
    verdictEl.dataset.right = String(right);
    verdictEl.textContent = right ? `\u2713 Right: ${should}` : `\u2717 Not yet: she should ${should}`;
  } else {
    verdictEl.hidden = true;
    verdictEl.textContent = "";
  }

  // the helpers' bend, and the one neuron they fold into without it
  $$('input[name="bend"]').forEach((i) => { i.checked = i.value === state.bend; });
  if (state.bend === "none") {
    // Compare totals, not answers: with big pulls both answers round to 1.000, which proves little.
    const one = collapse(L);
    const single = forward([{ pull: [one.pull], mood: [one.mood], bend: "sigmoid" }], state.clues);
    need("#collapse").innerHTML = `One neuron with pulls <b>${one.pull.map((v) => fmt(v, 1)).join(", ")}</b> and mood <b>${fmt(one.mood, 1)}</b> gets a total of <b>${fmt(single.totals[0][0])}</b> (score <b>${fmtScore(single.out[0])}</b>) for what's in the grass. Siggy's total, through her helpers: <b>${fmt(r.totals[1][0])}</b> (score <b>${fmtScore(r.out[0])}</b>). They match whatever's in the grass: without the S, two layers do only what one neuron could. (That neuron's pulls can be bigger than the sliders go.)`;
  } else {
    need("#collapse").innerHTML = "With the S on, the helpers' bends don't fold away, so there's no shortcut like this. Switch the bend to “none” and this box finds the one neuron the network turns into.";
  }

  // the challenge: every thing, every part
  const rows = judge(L);
  const ok = parts(L);
  rows.forEach((row) => {
    PARTS.forEach((p) => {
      const cell = need(`[data-cell="${row.key}:${p.key}"]`);
      const now = p.unit === undefined ? row.does : row.lit[p.unit];
      const should = p.lightsFor.includes(row.key);
      cell.dataset.right = String(now === should);
      $(".now", cell).textContent = p.unit === undefined ? (now ? "pounces" : "stays put") : (now ? "lights" : "dark");
      $("i", cell).textContent = now === should ? "\u2713" : "\u2717";
    });
  });
  const nParts = PARTS.filter((p) => ok[p.key]).length;
  PARTS.forEach((p) => {
    const t = need(`[data-part="${p.key}"]`);
    t.dataset.right = String(ok[p.key]);
    t.setAttribute("aria-label", `${p.name}: ${ok[p.key] ? "done" : "not yet"}`);
  });
  need("#tracker-count").textContent = `${nParts} of 3`;
  const solved = nParts === 3 && state.touched;
  bench.dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All three parts done. Siggy decides from features you built: that's a hidden layer at work."
    : verdict(rows, ok, nParts);
  if (solved && !tour.load().solved) tour.save({ solved: true });

  const wrongNow = Boolean(thing) && pounce !== thing.pounce;
  cardNow = { wrongNow, solved };
}

// Right or not, in words (24 Dec): what the first part not done still gets wrong, thing by thing,
// from the same judge() the grid and the tracker use. Short: on a phone it's two lines in the stage.
function verdict(rows, ok, nParts) {
  const of = `${nParts} of 3 done.`;
  if (nParts === 3) return "All three, with the tour's settings: change a pull or a mood to make it yours.";
  const p = PARTS.find((x) => !ok[x.key]);
  const now = (r) => (p.unit === undefined ? r.does : r.lit[p.unit]);
  const on = rows.filter((r) => now(r) && !p.lightsFor.includes(r.key)).map((r) => SHORT[r.key]);
  const off = rows.filter((r) => !now(r) && p.lightsFor.includes(r.key)).map((r) => SHORT[r.key]);
  const issues = p.unit === undefined
    ? [on.length ? `pounces on ${andList(on)}` : "", off.length ? `stays put for ${andList(off)}` : ""]
    : [on.length ? `lights for ${andList(on)}` : "", off.length ? `is dark for ${andList(off)}` : ""];
  const who = p.unit === undefined ? "Siggy" : `helper ${HELPER[p.unit]}`;
  return `Not yet: ${who} ${issues.filter(Boolean).join(" and ")}. ${of}`;
}

// Siggy's face in free play and the challenge: puzzled about to get something wrong, a blep when
// all three parts hold, happy otherwise.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.wrongNow ? "puzzled" : cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Toy spotter, danger spotter, and me deciding from both. Try taking away the bend and see who still gets it right."
      : "Everything's yours. Tap any line or circle to change it, and put things in the grass to test your helpers.",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["pullA", "pullB", "pullS"]) if (set[k]) state[k] = [...set[k]];
  for (const k of ["moodA", "moodB", "moodS"]) if (set[k] !== undefined) state[k] = set[k];
  if (set.bend) state.bend = set.bend;
  if (set.thing) state.clues = [...THINGS.find((t) => t.key === set.thing).clues];
  if (set.pullA || set.pullS) state.touched = false;
  state.picked = null;
  editor.close();
  // a new step starts with the forward pass, so learners see the order things happen in
  queueMicrotask(() => view.pulse());
}

// ---------- wiring ----------
function putInGrass(k) {
  state.clues = [...THINGS.find((t) => t.key === k).clues];
  if (state.picked?.kind === "node" && state.picked.l === 0) openEditor();
  tour.draw();
  view.pulse();
}
$$("[data-thing]").forEach((b) => b.addEventListener("click", () => putInGrass(b.dataset.thing)));
$$("[data-load-thing]").forEach((b) => b.addEventListener("click", () => {
  if (tour.mode === "tour" && tour.step.id !== "challenge") tour.leave();
  putInGrass(b.dataset.loadThing);
  bench.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}));
need("#run-forward").addEventListener("click", () => view.pulse());
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
});
bench.addEventListener("change", (e) => {
  if (e.target.name !== "bend") return;
  state.bend = e.target.value;
  tour.draw();
  if (state.picked) openEditor();
});
const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:layers", apply, render, card });
tour.start();
