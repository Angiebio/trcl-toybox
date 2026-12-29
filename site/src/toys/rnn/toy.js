// toy.js · the bench for Toy 8.1, "Remember the Last Squeak": a tape of sounds, one unit unrolled under it.
// v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the shared stage line in tour.js now shows on any step with
//   id "challenge", so this toy's own copy of it (#rn-verdict) is gone and the line never shows twice)
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the plain verdict. Angie's 14-year-old "can't tell when I've won";
//   here a big "✓ right" judged the one tape in the player while three of five were wrong. Siggy's line now
//   names its tape, and #challenge-status, mirrored in the stage, judges all five: "Still wrong: tapes 2 and 3.")
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: one state object, one render(). The tape widget draws the sounds, her memory after each one (with
// the same two knobs on every arrow), and, while she's learning, each copy's share of the blame on the memory
// pull. Under it: what she says at the end, the reading buttons, and the five tapes with their checks. The
// challenge counts a setting only when the learner made it by hand (state.by === "hand"): neither a tour preset
// nor a lesson of learning can solve it for them. Solved stays solved (saved with the tour).
//
// Philosophical: reading one sound at a time is the whole idea, so the first thing a learner does is press a
// button and hear one. The memory is never shown all at once until they've watched it travel.

import { createTape, tapeNum, sureNum, stillWrong } from "../../widgets/tape/tape.js";
import { createTanhSketch } from "../../widgets/tape/sketch.js";
import { SOUNDS, TAPES, RANGES, LEARN, SURE, hear, score, lesson, ouchAt, shares } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`rnn/toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const n2 = (v) => tapeNum(v);

const state = { tape: 0, w: 0, u: 1, upTo: -1, look: 0, by: "tour", lessons: 0, solved: false, follow: null };
const bench = need("[data-bench]");
const sketch = createTanhSketch(need("#rn-sketch"));
const tape = createTape(need("#rn-tape"), {
  label: "The tape: the sounds in order, and Siggy's memory after each one",
  onPick: (i) => { state.look = i; if (state.upTo !== null && i > state.upTo) state.upTo = i; tour.draw(); },
});

const SAYS = {
  squeak: "Squeak! The mouse is still there.",
  woof: "Woof. The mouse ran off.",
  unsure: "Hmm. I can't remember.",
};
// inside the line she won't say, but her memory may still lean one way: say so
const lean = (h) => (h > 0 ? " (it leans squeak, but not past my line)" : h < 0 ? " (it leans woof, but not past my line)" : "");
const kindWords = (k) => SOUNDS[k].name;

// The sum at one step, written out. "=" only when the numbers as shown give the total as shown.
function sumLine(steps, i) {
  const s = steps[i], k = TAPES[state.tape].sounds[i];
  const shown = Number(n2(state.w).replace("\u2212", "-")) * Number(n2(s.before).replace("\u2212", "-")) + Number(n2(state.u).replace("\u2212", "-")) * s.x;
  const eq = n2(shown) === n2(s.z) ? "=" : "\u2248";
  const was = i === 0 ? "her starting memory 0" : `her memory ${n2(s.before)}`;
  return `<b>Step ${i + 1}</b> (${kindWords(k)}): total = memory pull × old memory + ear pull × sound = ` +
    `${n2(state.w)} × ${s.before < 0 && n2(s.before) !== "0.00" ? `(${n2(s.before)})` : n2(s.before)} + ${n2(state.u)} × ${s.x === 0 ? "0" : s.x > 0 ? "1" : "(\u22121)"} ${eq} <b>${n2(s.z)}</b>. ` +
    `Memory = tanh(${n2(s.z)}) = <b>${sureNum(s.h)}</b>. (Before this step: ${was}.) ` +
    `The sketch shows where that total sits on the S.`;
}

let cardNow = { solved: false };
function render() {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const T = TAPES[state.tape];
  const n = T.sounds.length;
  const knobs = { w: state.w, u: state.u };
  const heard = hear(T, knobs);
  const hs = heard.steps.map((s) => s.h);
  if (state.upTo !== null && state.upTo >= n - 1) state.upTo = null;
  const upTo = state.upTo;
  const learning = show.includes("learn");
  const sh = learning ? shares(T, knobs) : null;

  const rows = [{
    type: "signed", name: "memory", sym: "h", key: "u\u2193 w\u2192", values: hs, start: "0", fmt: sureNum, lines: [SURE],
    down: { text: () => `u ${n2(state.u)}`, cls: "u" },
    across: { text: () => `w ${n2(state.w)}` },
  }];
  if (learning) rows.push({ type: "bars", name: "blame on w", sym: "each copy", values: sh.perCopy });
  const done = upTo === null;
  const nowH = done ? hs[n - 1] : upTo >= 0 ? hs[upTo] : 0;
  state.look = Math.max(0, Math.min(n - 1, state.look));
  tape.draw({
    items: T.sounds.map((k) => ({ kind: k, img: SOUNDS[k].img, sub: k })),
    rows, upTo, picked: show.includes("look") ? state.look : null, follow: state.follow,
    aria: `Tape ${state.tape + 1}, ${T.title.toLowerCase()}: ${n} sounds. ` +
      (upTo === -1 ? "Nothing heard yet." : `Her memory after each sound heard: ${hs.slice(0, done ? n : upTo + 1).map(n2).join(", ")}.`) +
      ` Memory pull ${n2(state.w)} and ear pull ${n2(state.u)} at every step.`,
  });
  state.follow = null;

  // what she says
  const face = need("#rn-face"), say = need("#rn-say");
  if (upTo === -1) {
    face.src = "/art/siggy-face-happy.webp";
    say.innerHTML = `<b>Listening\u2026</b> <span class="num">memory 0.00</span>`;
  } else if (!done) {
    const v = hs[upTo];
    face.src = "/art/siggy-face-happy.webp";
    say.innerHTML = `Heard ${upTo + 1} of ${n}: ${kindWords(T.sounds[upTo])}. <span class="num">memory ${sureNum(v)}</span>` +
      ` ${Math.abs(v) >= SURE ? `(past my line: ${v > 0 ? "squeak" : "woof"})` : "(inside my line: not sure)"}`;
  } else {
    face.src = `/art/siggy-face-${heard.says === "unsure" ? "puzzled" : heard.right ? "blep" : "puzzled"}.webp`;
    // "Tape 1", not "At the end": this line judges the one tape in the player, and a bare "right" read as the
    // whole challenge (the 24 Dec audit). The five-tape verdict is the challenge line under the chips.
    say.innerHTML = `Tape ${state.tape + 1}, at the end: <b data-says="${heard.says}">${SAYS[heard.says]}</b> <span class="num">memory ${sureNum(nowH)}</span>` +
      (heard.says === "unsure" ? lean(nowH) : heard.right ? ` \u2713 right for tape ${state.tape + 1}` : ` \u2717 the last noise was ${T.want === "squeak" ? "a squeak" : "a woof"}`);
  }
  need("#rn-next").disabled = done;
  need("#rn-all").disabled = done;
  need("#rn-restart").disabled = upTo === -1;

  // knobs
  for (const id of ["w", "u"]) {
    const sl = need(`#rn-${id}`);
    Object.assign(sl, { min: RANGES[id].min, max: RANGES[id].max, step: RANGES[id].step });
    sl.value = state[id];
    need(`#rn-${id}-out`).textContent = n2(state[id]);
  }

  // one step up close
  if (show.includes("look")) {
    const lk = need("#rn-look");
    lk.max = String(n);
    lk.value = String(state.look + 1);
    need("#rn-look-out").textContent = `${state.look + 1} of ${n}`;
    need("#rn-look-say").innerHTML = upTo !== null && state.look > upTo
      ? `<b>Step ${state.look + 1}</b>: she hasn't heard it yet. Press Hear the next sound, or tap it on the tape.`
      : sumLine(heard.steps, state.look);
    sketch.draw({ total: heard.steps[state.look].z });
  }

  // learning
  if (learning) {
    need("#rn-learn-out").innerHTML = `Lessons so far: <b>${state.lessons}</b> \u00b7 ouch over all five tapes: <b>${tapeNum(ouchAt(knobs), 3)}</b> \u00b7 ` +
      `memory pull <b>${n2(state.w)}</b>, ear pull <b>${n2(state.u)}</b>`;
    const sum = sh.perCopy.reduce((a, b) => a + b, 0);
    need("#rn-share-out").innerHTML = `On this tape, the ${n} copies' shares of blame on the memory pull add up to <b class="g">${tapeNum(sum, 4)}</b>` +
      ` (${sum < 0 ? "a negative blame: raising the pull would lower the ouch" : sum > 0 ? "a positive blame: lowering the pull would lower the ouch" : "no blame at all"}).`;
  }

  // the five tapes
  const results = TAPES.map((t) => hear(t, knobs));
  const right = results.filter((r) => r.right).length;
  TAPES.forEach((t, i) => {
    const b = need(`[data-tape="${i}"]`);
    b.dataset.right = String(results[i].right);
    b.setAttribute("aria-pressed", String(i === state.tape));
    b.setAttribute("aria-label", `Tape ${i + 1}, ${t.title.toLowerCase()}: ${results[i].right ? "right" : "not yet"}${i === state.tape ? " (in the player)" : ""}`);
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
  const st = need("#challenge-status");
  st.textContent = state.solved
    ? (right === TAPES.length && state.by === "hand"
      ? "All five, by hand. That memory holds through the quiet and lets go when a new noise comes."
      : `Solved earlier, by hand. Right now: ${right === 5 ? "all 5 tapes right" : `${right} of 5 tapes right; still wrong: ${stillWrong(results.map((x) => x.right))}`}.`)
    : right === TAPES.length && state.by === "learning"
      ? "Learning found a setting that gets all five, so it doesn't count: find one of your own by hand."
      : right === TAPES.length
        ? "All five with the tour's knobs, so it doesn't count: move a knob to make it yours."
        : `Not yet: ${right} of ${TAPES.length} tapes right. Still wrong: ${stillWrong(results.map((x) => x.right))}.`;
  // The challenge is step 6 of 7 here (learning comes after it); tour.js mirrors this sentence into the
  // stage on any step whose id is "challenge", so it shows there too without a copy of our own.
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
      ? "Five for five. In The Forgetting Problem, next door, we find out why a long quiet is hard to learn across, even when the memory holds."
      : "Everything's on the bench: the tapes, both knobs, one step up close, and learning. Can you get all five tapes right by hand?",
  };
}

function apply(step) {
  const set = step.set || {};
  for (const k of ["tape", "w", "u", "upTo", "look"]) if (k in set) state[k] = set[k];
  state.by = "tour";
  state.lessons = 0;
}

function changed(by = "hand") { state.by = by; tour.draw(); }
for (const id of ["w", "u"]) need(`#rn-${id}`).addEventListener("input", (e) => { state[id] = +e.target.value; changed(); });
need("#rn-look").addEventListener("input", (e) => { state.look = +e.target.value - 1; tour.draw(); });
need("#rn-next").addEventListener("click", () => {
  state.upTo = state.upTo === null ? null : state.upTo + 1;
  state.look = Math.max(0, state.upTo ?? state.look);
  state.follow = state.upTo;
  tour.draw();
});
need("#rn-all").addEventListener("click", () => { state.upTo = null; tour.draw(); });
need("#rn-restart").addEventListener("click", () => { state.upTo = -1; state.look = 0; state.follow = 0; tour.draw(); });
$$("[data-tape]").forEach((b) => b.addEventListener("click", () => { state.tape = +b.dataset.tape; state.upTo = null; state.follow = 0; tour.draw(); }));
$$("[data-load-tape]").forEach((b) => b.addEventListener("click", () => {
  state.tape = +b.dataset.loadTape; state.upTo = -1; state.look = 0; state.follow = 0;
  tour.draw();
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
}));
function learn(times) {
  let k = { w: state.w, u: state.u };
  for (let i = 0; i < times; i++) k = lesson(k);
  state.w = k.w; state.u = k.u; state.lessons += times;
  changed("learning");
}
need("#rn-learn1").addEventListener("click", () => learn(1));
need("#rn-learn10").addEventListener("click", () => learn(10));
need("#rn-learn-reset").addEventListener("click", () => { state.w = LEARN.start.w; state.u = LEARN.start.u; state.lessons = 0; changed("learning"); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.findIndex((s) => s.id === "challenge"), { user: true });
  bench.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:rnn", apply, render, card });
state.solved = Boolean(tour.load().solved);
tour.start();
