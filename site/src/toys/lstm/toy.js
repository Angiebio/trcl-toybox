// toy.js · the bench for Toy 8.4, "Gates for Remembering": a memory belt, three gates, forty rustly steps.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the plain verdict, as in 8.1: Siggy's "✓ right" names its tape, and
//   #challenge-status, mirrored in the stage, judges all five tapes and names the ones still wrong.)
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). The tape widget draws the sounds, the belt (cell state) as a conveyor
// with a write chip coming down onto it and a keep chip between steps, her answer under it with a show chip, and,
// from step 4 of the tour, how much each step's belt still matters at the end. Every chip carries its gate's
// openness as a thin green fill. Under the tape: what she says, and the five tapes with their checks. The
// challenge counts a setting only when the learner made it (state.by === "hand"); solved stays solved.
//
// Philosophical: every chip on this tape is a multiplication by a number between 0 and 1. That's all a gate is.
// The magic is only in where the multiplications sit: one of them, keep, sits on the only road back.

import { createTape, tapeNum, sureNum, stillWrong } from "../../widgets/tape/tape.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { TAPES, DIALS, DIAL_RANGE, HALF, U, isSound, hear } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`lstm/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const n2 = (v) => tapeNum(v);
const num = (s) => Number(String(s).replace("\u2212", "-"));
// a gate's value on a chip: "1", "0", "0.5", "0.95"
const gnum = (v) => Number(v.toFixed(2)).toString();
// a number as the second thing in a sum or product: in brackets when it's negative, "+ (\u22120.96)"
const par = (v) => (num(n2(v)) < 0 ? `(${n2(v)})` : n2(v));

const state = { tape: 0, ...HALF, look: 0, by: "tour", solved: false };
const bench = need("[data-bench]");
const tape = createTape(need("#ls-tape"), {
  label: "The tape: forty sounds, the memory belt with its gates, and Siggy's answer at each step",
  onPick: (i) => { state.look = i; tour.draw(); },
});
const SAYS = {
  squeak: "Squeak! The mouse is still there.",
  woof: "Woof. The mouse ran off.",
  unsure: "Hmm. I can't remember.",
};
const soundWords = (x) => (x === 1 ? "a squeak" : x === -1 ? "a woof" : `a rustle, ${n2(x)}`);
const dials = () => Object.fromEntries(DIALS.map((k) => [k, state[k]]));

function inspect(r, k) {
  const s = r.steps[k], prev = k === 0 ? 0 : r.steps[k - 1].c;
  const kept = num(n2(s.f)) * num(n2(prev)), wrote = num(n2(s.i)) * num(n2(s.g));
  const e1 = n2(kept) === n2(s.kept) ? "=" : "\u2248", e2 = n2(wrote) === n2(s.i * s.g) ? "=" : "\u2248";
  const e3 = n2(num(n2(s.kept)) + num(n2(s.i * s.g))) === n2(s.c) ? "=" : "\u2248";
  const e4 = n2(num(n2(s.o)) * num(n2(Math.tanh(s.c)))) === n2(s.h) ? "=" : "\u2248";
  need("#ls-look-max").max = String(r.steps.length);
  need("#ls-look-max").value = String(k + 1);
  need("#ls-look-out").textContent = `${k + 1} of ${r.steps.length}`;
  need("#ls-look-say").innerHTML =
    `<b>Step ${k + 1}</b> (${soundWords(s.x)}; the gates for ${isSound(s.x) ? "a squeak or woof" : "a rustle"}). ` +
    `Kept: keep × belt = ${n2(s.f)} × ${par(prev)} ${e1} <b>${n2(s.kept)}</b>. ` +
    `The new sound, ready to write: tanh(${U} × ${par(s.x)}) = ${n2(s.g)}; written: write × that = ${n2(s.i)} × ${par(s.g)} ${e2} <b>${n2(s.i * s.g)}</b>. ` +
    `Belt: ${n2(s.kept)} + ${par(s.i * s.g)} ${e3} <b>${n2(s.c)}</b>. ` +
    `Answer: show × tanh(belt) = ${n2(s.o)} × ${par(Math.tanh(s.c))} ${e4} <b>${sureNum(s.h)}</b>. ` +
    `Signal along the belt to this step: <b class="g">${sizeWords(r.belt[k])}</b> (of a tiny bit added to the belt here, that much is still on the belt at the end).`;
}

let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  // a gate's fieldset shows only when at least one of its dials does
  $$(".ls-gate").forEach((fs) => { fs.hidden = !$$(".row", fs).some((r) => !r.hidden); });
  const T = TAPES[state.tape], d = dials();
  const r = hear(T, d);
  const n = T.sounds.length;
  state.look = Math.max(0, Math.min(n - 1, state.look));
  const rows = [
    { type: "signed", look: "belt", name: "belt", sym: "c", key: ["write \u2193", "keep \u2192"], values: r.steps.map((s) => s.c), range: 2, start: "0",
      down: { text: (i) => `\u00d7${gnum(r.steps[i].i)}`, fill: (i) => r.steps[i].i, cls: "gate" },
      across: { text: (i) => `\u00d7${gnum(r.steps[i].f)}`, fill: (i) => r.steps[i].f, cls: "gate" } },
    { type: "signed", name: "answer", sym: "h", key: "show \u2193", values: r.steps.map((s) => s.h), fmt: sureNum, lines: [0.5],
      down: { text: (i) => `\u00d7${gnum(r.steps[i].o)}`, fill: (i) => r.steps[i].o, cls: "gate" } },
  ];
  if (show.includes("matters")) rows.push({ type: "log", name: "signal", sym: "along the belt", values: r.belt });
  tape.draw({
    items: T.sounds.map((x) => x === 1 ? { kind: "squeak", img: "/art/thing-mouse.webp", sub: "+1.00" } : x === -1 ? { kind: "woof", img: "/art/thing-dog.webp", sub: n2(-1) } : { kind: "rustle", img: "/art/thing-grass.webp", sub: n2(x) }),
    rows, upTo: null, picked: show.includes("look") ? state.look : null, follow: null,
    aria: `Tape ${state.tape + 1}, ${T.title.toLowerCase()}. Gates: keep ${gnum(d.kS)} on a squeak or woof and ${gnum(d.kR)} on a rustle; write ${gnum(d.wS)} and ${gnum(d.wR)}; show ${gnum(d.o)}. ` +
      `The belt ends at ${n2(r.steps[n - 1].c)} and her answer at ${sureNum(r.steps[n - 1].h)}. The signal along the belt to step 1: ${sizeWords(r.belt[0])}.`,
  });

  const last = r.steps[n - 1];
  need("#ls-face").src = `/art/siggy-face-${r.says === "unsure" ? "puzzled" : r.right ? "blep" : "puzzled"}.webp`;
  // "Tape 1": this line judges the one tape on the bench; the five-tape verdict is the challenge line (24 Dec)
  need("#ls-say").innerHTML = `Tape ${state.tape + 1}, step ${n}: <b data-says="${r.says}">${SAYS[r.says]}</b> <span class="num">answer ${sureNum(last.h)} \u00b7 belt ${n2(last.c)}</span>` +
    (r.says === "unsure" ? "" : r.right ? ` \u2713 right for tape ${state.tape + 1}` : ` \u2717 the last noise was ${T.want === "squeak" ? "a squeak" : "a woof"}`);

  for (const k of DIALS) {
    const sl = need(`#ls-${k}`);
    Object.assign(sl, { min: DIAL_RANGE.min, max: DIAL_RANGE.max, step: DIAL_RANGE.step });
    sl.value = state[k];
    need(`#ls-${k}-out`).textContent = n2(state[k]);
  }
  if (show.includes("look")) inspect(r, state.look);

  const results = TAPES.map((t) => hear(t, d));
  const right = results.filter((x) => x.right).length;
  TAPES.forEach((t, i) => {
    const b = need(`[data-tape="${i}"]`);
    b.dataset.right = String(results[i].right);
    b.setAttribute("aria-pressed", String(i === state.tape));
    b.setAttribute("aria-label", `Tape ${i + 1}, ${t.title.toLowerCase()}: ${results[i].right ? "right" : "not yet"}${i === state.tape ? " (on the bench)" : ""}`);
    const rowEl = need(`[data-tape-row="${i}"]`);
    rowEl.dataset.right = String(results[i].right);
    $("[data-says]", rowEl).textContent = results[i].says === "unsure" ? "can't remember" : results[i].says;
    $("[data-mem]", rowEl).textContent = sureNum(results[i].steps[results[i].steps.length - 1].h);
    $("[data-check]", rowEl).textContent = results[i].right ? "\u2713" : "\u00b7";
    $("[data-check]", rowEl).setAttribute("aria-label", results[i].right ? "right" : "not yet");
  });
  need("#tracker-count").textContent = `${right} of ${TAPES.length}`;
  if (right === TAPES.length && state.by === "hand") state.solved = true;
  bench.dataset.solved = String(state.solved);
  need("#challenge-status").textContent = state.solved
    ? (right === TAPES.length && state.by === "hand"
      ? "All five, forty steps each. Keep on the belt, shut out the rustles, and let go when a new noise comes."
      : `Solved earlier. Right now: ${right === 5 ? "all 5 tapes right" : `${right} of 5 tapes right; still wrong: ${stillWrong(results.map((x) => x.right))}`}.`)
    : right === TAPES.length
      ? "All five with the tour's gates, so it doesn't count: move a dial to make it yours."
      : `Not yet: ${right} of ${TAPES.length} tapes right. Still wrong: ${stillWrong(results.map((x) => x.right))}.`;
  const saved = tour.load();
  if (state.solved && !saved.solved) tour.save({ solved: true });
  cardNow = { solved: state.solved };
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Five for five, forty steps each. The belt carried the memory, and the road back for learning, the whole way."
      : "Everything's on the bench: five dials, the five tapes, and the bottom row. Can you get all five right?",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["tape", "look", ...DIALS]) if (k in set) state[k] = set[k];
  state.by = "tour";
}

for (const k of DIALS) need(`#ls-${k}`).addEventListener("input", (e) => { state[k] = +e.target.value; state.by = "hand"; tour.draw(); });
need("#ls-look-max").addEventListener("input", (e) => { state.look = +e.target.value - 1; tour.draw(); tape.show(state.look); });
$$("[data-tape]").forEach((b) => b.addEventListener("click", () => { state.tape = +b.dataset.tape; tour.draw(); }));
$$("[data-load-tape]").forEach((b) => b.addEventListener("click", () => {
  state.tape = +b.dataset.loadTape;
  tour.draw();
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}));
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.findIndex((s) => s.id === "challenge"), { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:lstm", apply, render, card });
state.solved = Boolean(tour.load().solved);
tour.start();
