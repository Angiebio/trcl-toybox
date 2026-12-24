// toy.js · the bench for "Recommend Me a Toy": a ratings grid with blanks, two hidden numbers for
// every cat and toy, an envelope of sealed ratings, a dial that turns the tastes, and a new kitten.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found the envelope clear but
//   the "turned" and Nova parts silent: 45 degrees when 90 are needed, or one rating when two are,
//   changed nothing near the stage. #challenge-status now says after every move which part it was,
//   whether it counts, and what's missing.)
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/recommend-v1/): the sum shown adds up with the rounded numbers it shows (and
//   gives the all-digits answer beside it when they differ); Nova's guesses are described as her
//   random numbers times the toys' learned ones; the new-kitten step opens on Nova's square.
//
// Practical: one training run at a time (world.js's newRun, the same nudges as mf.js's round()).
// Train animates the rounds (all at once with reduced motion); Step is one rating's nudge; New
// start moves to the next start number. The grid (widgets/matrix/grid.js) shows real ratings, the
// sealed envelope and the guesses; the taste map and the practice curve are widgets/matrix/
// tastes.js. Turning only changes the picture and the numbers shown: guesses come from the turned
// numbers and are checked to be unchanged. Anything that changes what the model learns from (rounds,
// start, Nova's ratings) starts it again untrained and seals the envelope. Credit: "beat" needs an
// envelope opened on a model the learner trained; "turned" the learner's own turn of a trained
// model; "warmed" ratings the learner gave Nova (world.js judges).
//
// Philosophical: every guess on this grid can be taken apart into four multiplications and two
// additions, and the readout always shows them. A recommendation is arithmetic about the past;
// the page never lets it look like more.

import { createRatingsGrid } from "../../widgets/matrix/grid.js";
import { createTasteMap, createCurve } from "../../widgets/matrix/tastes.js";
import { fmtGuess } from "../../widgets/matrix/grid.js";
import { createTour } from "../../lib/tour.js";
import { guess, turn } from "./mf.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import {
  CATS, ALL_CATS, NOVA, TOYS, TOY_WORDS, GRID, SEALED, kindOf, newRun, trainingSet, yardstickMiss, envelopeMiss,
  practiceMiss, DEFAULT_ROUNDS, ROUND_CHOICES, FINDS, TURN_MIN, NOVA_LOVE, NOVA_MIN, newProgress, solvedCount,
  judgeEnvelope, judgeTurn, judgeNova,
} from "./world.js";

const KEY = "trcl-toys:recommend";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const f2 = (x) => (x < 0 ? "\u2212" : "") + Math.abs(x).toFixed(2);
const paws = (n) => `${n} ${n === 1 ? "paw" : "paws"}`;

const state = {
  seed: 1,
  rounds: DEFAULT_ROUNDS,
  nova: {},            // Nova's ratings, {toy index: paws}, given by the learner
  run: null,
  nudges: 0,           // nudges taken in this run (guesses show once training has begun)
  trainedBy: null,     // "preset" or "learner", once the run has finished
  open: false,         // is the envelope open?
  opens: 0,            // how many times the learner has opened it
  angle: 0,            // the turn dial, degrees
  picked: [1, 3],      // Mochi and the box
  last: null,          // the last single nudge
  running: false,
  progress: newProgress(),
  event: null,
  act: null,           // what the player did last: "train", "nova", "envelope" or "turn" (the verdict follows it)
  earnedNow: null,     // the find that move earned, named until the next move
};

// ---------- the pictures ----------
const bench = need("[data-bench]");
const grid = createRatingsGrid(need("#grid"), {
  rows: ALL_CATS, cols: TOYS, max: 5,
  caption: "The ratings grid: six cats and Nova (rows) rate six toys (columns), 1 to 5 paws.",
  onPick: (r, c) => { state.picked = [r, c]; tour.draw(); },
  onRate: (r, c, v) => {
    if (r !== NOVA) return;
    if (v) state.nova[c] = v; else delete state.nova[c];
    moved("nova");
    fresh();
    tour.draw();
    need("#announce").textContent = `${v ? `Nova gives the ${TOYS[c]} ${paws(v)}.` : `Nova's rating for the ${TOYS[c]} is gone.`} The model starts again untrained; press Train.`;
  },
});
const map = createTasteMap(need("#tastes"), { range: 2.5, ariaLabel: "The tastes map: every cat and toy placed by its two hidden numbers" });
const curve = createCurve(need("#curve"), { ariaLabel: "The practice miss after each round of training" });

// ---------- runs ----------
function fresh() {
  stop();
  state.run = newRun(state.seed, state.nova, state.rounds);
  state.nudges = 0;
  state.trainedBy = null;
  state.open = false;
  state.last = null;
}
const shown = () => turn(state.run.m, state.angle);   // the numbers as the learner sees them

function finished(by) {
  state.running = false;
  state.trainedBy = by;
  if (by !== "learner") return;
  const earned = judgeNova(state.progress, { nova: state.nova, m: state.run.m, trained: true });
  if (earned.length) { state.event = "earned"; state.earnedNow = "warmed"; saveProgress(); need("#announce").textContent = `Trained. ${EARNED.warmed}`; }
  else need("#announce").textContent = `Trained: ${state.rounds} rounds, practice miss ${f2(practiceMiss(state.run.m, state.nova))} paws.`;
}

let raf = 0;
function train() {
  if (state.running) { stop(); tour.draw(); return; }
  moved("train");
  if (state.run.done) fresh();
  state.open = false;
  state.running = true;
  state.last = null;
  if (reducedMotion) {
    while (!state.run.done) { state.run.finishRound(); }
    state.nudges += 1;
    finished("learner");
    tour.draw();
    return;
  }
  tour.draw();
  const per = Math.max(1, Math.ceil(state.rounds / 120));
  const tick = () => {
    if (!state.running) return;
    for (let k = 0; k < per && !state.run.done; k++) state.run.finishRound();
    state.nudges += 1;
    if (state.run.done) finished("learner");
    tour.draw();
    if (state.running) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}
function stop() { state.running = false; cancelAnimationFrame(raf); }

function stepOnce() {
  stop();
  moved("train");
  if (state.run.done) fresh();
  state.open = false;
  state.last = state.run.next();
  state.nudges += 1;
  state.picked = [state.last.c, state.last.t];
  if (state.run.done) finished("learner");
  tour.draw();
  need("#announce").textContent = nudgeWords(state.last);
}

function openEnvelope() {
  moved("envelope");
  state.open = true;
  state.opens++;
  const miss = envelopeMiss(state.run.m);
  const earned = judgeEnvelope(state.progress, { miss, own: state.trainedBy === "learner" });
  if (earned.length) { state.event = "earned"; state.earnedNow = "beat"; saveProgress(); }
  else state.event = miss < yardstickMiss() ? "good" : "bad";
  tour.draw();
  // say why a winning envelope didn't tick, when the tour (not the learner) trained the model
  const why = !earned.length && !state.progress.beat && state.trainedBy !== "learner" && miss < yardstickMiss()
    ? " The tour trained this model, so it doesn't count for the challenge: press Train again yourself, then open it." : "";
  need("#announce").textContent = envelopeWords() + (earned.length ? ` ${EARNED.beat}` : why);

}

// every move ends the last find's moment, and says which part the verdict should talk about
function moved(act) { state.act = act; state.earnedNow = null; }

// ---------- words ----------
const EARNED = {
  beat: "Beat the yardstick: ticked.",
  turned: "Same guesses, new picture: ticked.",
  warmed: "Nova warmed up: ticked.",
};
function nudgeWords(s) {
  if (!s) return "";
  return `${ALL_CATS[s.c]} and the ${TOYS[s.t]}: guess ${f2(s.before)}, real rating ${s.r}, a miss of ${f2(s.miss)}. After the nudge, the guess is ${f2(s.after)}.`;
}
function envelopeWords() {
  const miss = envelopeMiss(state.run.m), y = yardstickMiss();
  return `The envelope: these guesses miss the six sealed ratings by ${f2(miss)} paws (typical miss); the toy averages miss by ${f2(y)}. ${miss < y ? "The hidden tastes win." : "The yardstick wins this time."}`;
}
function cellWords(r, c) {
  const m = shown(), cat = m.cats[r], toy = m.toys[c];
  const g = guess(cat, toy), kind = kindOf(r, c, state.nova);
  // the sum must add up as printed: multiply the rounded numbers shown, and give the model's
  // all-digits answer beside it when the two differ in the second decimal (GPT's catch)
  const r2 = (x) => Math.round(x * 100) / 100;
  const asShown = r2(cat[0]) * r2(toy[0]) + r2(cat[1]) * r2(toy[1]);
  const sum = `(${f2(cat[0])} × ${f2(toy[0])}) + (${f2(cat[1])} × ${f2(toy[1])}) = ${f2(asShown)}${f2(asShown) !== f2(g) ? ` (${f2(g)} with all the digits)` : ""}`;
  const tail = {
    known: `The real rating is ${paws(GRID[r]?.[c])}; training used it.`,
    sealed: state.open ? `The sealed rating is ${paws(GRID[r][c])}; training never saw it.` : "The real rating is sealed in the envelope.",
    never: `${ALL_CATS[r]} never tried ${TOY_WORDS[TOYS[c]]}, so nobody can check this guess.`,
    nova: "Nova hasn't rated it. Her two numbers are still their random start (the toy's were learned from the other cats), so this guess says nothing about her.",
    novaRated: `Nova gave it ${paws(state.nova[c])} (your rating); training uses it.`,
  }[kind];
  const off = g < 1 ? " (below 1 paw: the arithmetic doesn't know the scale stops at 1)" : g > 5 ? " (above 5 paws: the arithmetic doesn't know the scale stops at 5)" : "";
  return `${ALL_CATS[r]} and the ${TOYS[c]}: ${sum}${state.nudges ? ` paws${off}` : " (untrained: random starting numbers)"}. ${tail}`;
}

// ---------- render ----------
function render() {
  const free = tour.mode === "free";
  const show = free ? SHOW_ALL : tour.step.show;
  const focus = free ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  $$("[data-show]").forEach((el) => { el.hidden = !show.includes(el.dataset.show); });

  const r = state.run, m = shown(), started = state.nudges > 0;
  const cells = ALL_CATS.map((_, ci) => TOYS.map((__, ti) => {
    const kind = kindOf(ci, ti, state.nova);
    const g = started ? guess(m.cats[ci], m.toys[ti]) : NaN;
    if (kind === "nova" || kind === "novaRated") return { kind: "edit", value: state.nova[ti] || 0, guess: g };
    if (kind === "known") return { kind, value: GRID[ci][ti] };
    if (kind === "sealed") return { kind, value: GRID[ci][ti], open: state.open, guess: g };
    return { kind: "never", guess: g };
  }));
  grid.draw({ cells, picked: state.picked });
  map.draw({
    rows: ALL_CATS.map((label, i) => ({ label, vec: m.cats[i] })),
    cols: TOYS.map((label, i) => ({ label, vec: m.toys[i] })),
    picked: state.picked,
  });
  need("#tastes svg").setAttribute("aria-label", `The tastes map, turned ${state.angle} degrees: ${ALL_CATS.map((c, i) => `${c} at ${f2(m.cats[i][0])}, ${f2(m.cats[i][1])}`).join("; ")}; ${TOYS.map((t, i) => `${t} at ${f2(m.toys[i][0])}, ${f2(m.toys[i][1])}`).join("; ")}.`);

  // the numbers under the grid
  const prac = practiceMiss(r.m, state.nova);
  need("#start-now").textContent = String(state.seed);
  need("#round-now").textContent = String(r.round);
  need("#round-total").textContent = String(r.rounds);
  need("#prac-now").textContent = f2(prac);
  const status = need("#status");
  // When the stage's challenge line is showing (the last step and free play), it says whether a move
  // counts, so the status line here keeps to what the model did: on a phone the two together must
  // stay under half the screen (play_recommend checks).
  const lineShown = free || tour.step.id === "challenge";
  if (state.running) status.textContent = `Training: round ${r.round} of ${r.rounds}, practice miss ${f2(prac)} paws.`;
  else if (state.last && !r.done) status.textContent = nudgeWords(state.last);
  else if (state.open) status.textContent = envelopeWords() + (!lineShown && state.trainedBy !== "learner" && !state.progress.beat ? " The tour trained this model, so it doesn't count for the challenge: press Train again yourself, then open it." : "");
  else if (r.done) status.textContent = `Trained: start no. ${state.seed}, ${r.rounds} rounds, practice miss ${f2(prac)} paws.${show.includes("envelope") ? " Open the envelope to check." : ""}`;
  else status.textContent = `Start no. ${state.seed}, untrained: random hidden numbers. Press Train${show.includes("read") ? " or Step" : ""}.`;
  bench.dataset.result = state.open ? (envelopeMiss(r.m) < yardstickMiss() ? "good" : "bad") : "";
  need("#train").textContent = state.running ? "Pause" : r.done ? "Train again" : r.round > 0 || state.nudges ? "Keep going" : "Train";
  need("#train").setAttribute("aria-pressed", String(state.running));
  need("#open").disabled = state.running;
  need("#open").textContent = state.open ? "Envelope open" : matchMedia("(max-width: 560px)").matches ? "Open envelope" : "Open the envelope";

  // the panel
  need("#cell-read").textContent = cellWords(...state.picked);
  curve.draw({ values: r.curve, rounds: r.rounds, yardstick: state.open ? yardstickMiss() : null, extra: state.open ? envelopeMiss(r.m) : null });
  need("#curve-now").textContent = `After ${r.round} of ${r.rounds} rounds: practice miss ${f2(prac)} paws${state.open ? `; on the envelope, ${f2(envelopeMiss(r.m))} (yardstick ${f2(yardstickMiss())})` : ""}.`;
  need("#env-read").textContent = state.open
    ? `${envelopeWords()} You've opened it ${state.opens} ${state.opens === 1 ? "time" : "times"}; each look is a peek, and choosing settings by these six ratings would make them a less honest test.`
    : `Six ratings, one per cat, are sealed: ${SEALED.map((x) => `${CATS[x.c]}'s ${TOYS[x.t]}`).join(", ")}. Training never sees them.`;
  // turning: the biggest change any guess makes, against the unturned numbers
  let biggest = 0;
  ALL_CATS.forEach((_, ci) => TOYS.forEach((__, ti) => { biggest = Math.max(biggest, Math.abs(guess(m.cats[ci], m.toys[ti]) - guess(r.m.cats[ci], r.m.toys[ti]))); }));
  state.biggest = biggest;
  need("#turn").value = String(state.angle);
  need("#turn-out").textContent = `${state.angle}\u00b0`;
  need("#turn-read").textContent = `Siggy's two numbers now: ${f2(m.cats[0][0])} and ${f2(m.cats[0][1])}. Biggest change in any of the 42 guesses: ${biggest < 1e-9 ? "0 paws (any difference is the computer's rounding, under a billionth of a paw)" : `${biggest.toFixed(6)} paws`}.`;
  need("#rounds").value = String(ROUND_CHOICES.indexOf(state.rounds));
  need("#rounds-out").textContent = String(state.rounds);
  const rated = Object.keys(state.nova).length;
  need("#nova-read").textContent = rated
    ? `Nova has ${rated} ${rated === 1 ? "rating" : "ratings"} from you: ${Object.entries(state.nova).map(([t, v]) => `${TOYS[t]} ${v}`).join(", ")}.${r.done ? ` Her top guess for a toy she hasn't rated: ${topNova()}.` : " Press Train to use them."}`
    : "Nova has no ratings. Her two numbers are still their random start, so her guesses say nothing about her yet.";

  // the tracker and the challenge rows
  const p = state.progress;
  for (const k of FINDS) {
    $$(`[data-item="${k}"]`).forEach((el) => {
      el.dataset.done = String(p[k]);
      const check = $("[data-check]", el);
      if (check) { check.textContent = p[k] ? "\u2713" : "\u00b7"; check.setAttribute("aria-label", p[k] ? "found" : "not yet"); }
    });
  }
  const n = solvedCount(p);
  need("#goal-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3
    ? "All three found. Siggy is delighted: you've checked a recommender honestly, turned its tastes without changing a guess, and warmed up a brand-new kitten."
    : verdictLine(p, n, free);
  bench.dataset.solved = String(n === 3);
}
// The challenge's verdict after every move (the stage's challenge line shows it too), about whatever
// the player did last, from the same numbers the three judges in world.js use: the envelope's miss
// against the yardstick, the turn against TURN_MIN, Nova's ratings against NOVA_MIN and her best
// unrated guess against NOVA_LOVE.
// short, so a verdict fits two lines in a phone's pinned stage; the names match the tracker's chips
const NEXT = { beat: "train it, then open the envelope", turned: `turn a trained model ${TURN_MIN}\u00b0+`, warmed: `rate ${NOVA_MIN} toys for Nova, then Train` };
const NAME = { beat: "Beat it", turned: "Turned", warmed: "Nova warmed up" };
function verdictLine(p, n, free) {
  const done = `${n} of 3 done.`, r = state.run;
  const todo = FINDS.filter((k) => !p[k]);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (!free && tour.step.id !== "challenge") return `${done} Finds count from the tour's last step on, or in free play.`;
  if (state.running) return "Training\u2026";
  if (state.earnedNow) return `\u2713 ${NAME[state.earnedNow]}! ${done}${next}`;
  const rated = Object.keys(state.nova).length;
  if (state.act === "envelope" && todo.includes("beat")) {
    const miss = envelopeMiss(r.m), y = yardstickMiss();
    if (state.trainedBy !== "learner") return "The tour trained this model, so it doesn't count: press Train yourself, then open it.";
    if (miss >= y) return `Not yet: these guesses miss by ${f2(miss)}, the yardstick by ${f2(y)}. Try New start or other rounds, train, open it.`;
  }
  if (state.act === "turn" && todo.includes("turned")) {
    if (!r.done) return `Turned ${state.angle}\u00b0, but the model isn't trained yet: press Train, then turn.`;
    if (Math.abs(state.angle) < TURN_MIN) return `Turned ${state.angle}\u00b0: every guess stayed the same. Turn to ${TURN_MIN}\u00b0 or more.`;
  }
  if ((state.act === "nova" || state.act === "train") && todo.includes("warmed") && (rated || state.act === "nova")) {
    if (rated < NOVA_MIN) return `Nova has ${rated} ${rated === 1 ? "rating" : "ratings"}: give her ${NOVA_MIN - rated} more, then Train.`;
    if (!r.done) return `Nova has ${rated} ratings. Press Train to use them.`;
    const open = TOYS.map((_, t) => t).filter((t) => !state.nova[t]);
    const best = open.length ? Math.max(...open.map((t) => guess(r.m.cats[NOVA], r.m.toys[t]))) : 0;
    return `Not yet: Nova's best unrated guess is ${fmtGuess(best)} paws; she needs ${NOVA_LOVE} or more. Try other ratings.`;
  }
  if (r.done && state.trainedBy === "preset" && todo.includes("beat")) return `I trained this one: press Train to make it yours. ${done}`;
  return `${done}${next}`;
}

function topNova() {
  const m = state.run.m;
  const open = TOYS.map((_, t) => t).filter((t) => !state.nova[t]);
  if (!open.length) return "none left to guess";
  const best = open.reduce((a, b) => (guess(m.cats[NOVA], m.toys[b]) > guess(m.cats[NOVA], m.toys[a]) ? b : a));
  return `the ${TOYS[best]}, ${fmtGuess(guess(m.cats[NOVA], m.toys[best]))} paws`;
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const e = state.event;
  const face = e === "earned" ? "blep" : e === "bad" ? "puzzled" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: solvedCount(state.progress) === 3
      ? "All three found! Now try 10 rounds of practice and open the envelope. And give Nova a rating that disagrees with everyone: what does she get then?"
      : "Everything's yours: Train, Step, the envelope, the turn dial, the rounds and Nova's menus. The tracker under the grid still counts.",
  };
}

function saveProgress() {
  const p = state.progress;
  tour.save({ found: { ...p }, ...(solvedCount(p) === 3 ? { solved: true } : {}) });
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.keep) { if (!state.run) fresh(); return; }
  state.seed = set.seed ?? state.seed;
  state.rounds = DEFAULT_ROUNDS;
  state.nova = {};
  state.angle = 0;
  state.event = null;
  state.act = null; state.earnedNow = null;
  // the new-kitten step opens on one of Nova's squares, so the readout shows her random-start sum
  if (step.id === "nova") state.picked = [NOVA, 0];
  fresh();
  if (set.trained) {
    while (!state.run.done) state.run.finishRound();
    state.nudges = 1;
    finished("preset");
  }
}

// ---------- wiring ----------
need("#train").addEventListener("click", train);
need("#step").addEventListener("click", stepOnce);
need("#open").addEventListener("click", openEnvelope);
need("#newstart").addEventListener("click", () => {
  moved("train");
  state.seed++;
  fresh();
  tour.draw();
  need("#announce").textContent = `Start no. ${state.seed}: new random hidden numbers. Press Train.`;
});
need("#rounds").addEventListener("input", (e) => {
  moved("train");
  state.rounds = ROUND_CHOICES[Number(e.target.value)];
  fresh();
  tour.draw();
});
need("#turn").addEventListener("input", (e) => {
  moved("turn");
  state.angle = Number(e.target.value);
  tour.draw();
  const earned = judgeTurn(state.progress, { degrees: state.angle, trained: state.run.done, biggestChange: state.biggest });
  if (earned.length) { state.event = "earned"; state.earnedNow = "turned"; saveProgress(); tour.draw(); need("#announce").textContent = EARNED.turned; }
});
need("#nova-clear").addEventListener("click", () => { moved("nova"); state.nova = {}; fresh(); tour.draw(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.found && typeof saved.found === "object") for (const k of FINDS) state.progress[k] = Boolean(saved.found[k]);
state.run = newRun(state.seed, state.nova, state.rounds);
tour.start();
export { TURN_MIN, NOVA_LOVE, NOVA_MIN, trainingSet };
