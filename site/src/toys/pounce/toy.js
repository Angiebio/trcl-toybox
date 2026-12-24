// toy.js · the bench for "To Pounce or Not to Pounce": sliders in, Siggy's glow out.
// v0.3 · 23DEC2026 · Flame Johnson
//   v0.3: the tour (steps, card, dots, keys, progress, instructor view) moved to lib/tour.js, shared
//   by every toy; this file keeps Siggy's world and how she's drawn.
//   v0.2: "pull" for weights; a live goal tracker under Siggy; the decision rule named for each
//   activation; credit only for settings the learner made; the bumblebee after a solve; ReLU's
//   overflow and corner said out loud (GPT's and the naive readers' reviews, Angie's UX note).
//
// Practical: one state object, one render(). Every input writes state and calls render(); render
// reads the neuron (neuron.js, the same code the page shows) and lights Siggy from its numbers:
//   whisker row i  <- clue i times pull i (orange pushes toward pouncing, lilac holds back)
//   aura           <- mood (the bias)
//   chest flame    <- the total
//   tail, along S  <- the answer, filling from base to tip
//   toe beans      <- the answer
// That mapping is Ying's table (23 Dec 2026), the glow doing the teaching.
//
// Philosophical: the glow is never decoration. If Siggy lights up, a number made her do it, and
// the number is on screen beside her. A learner should be able to believe what they see.

import { neuron } from "./neuron.js";
import { CLUES, THINGS, SURPRISE } from "./things.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:pounce";
const WARM = "#ffa63d";
const COOL = "#b48cff";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  clues: [0.8, 0.9, 0.05],
  pull: [1, 1, 1],
  mood: 0,
  activation: "sigmoid",
  touched: false, // has the learner moved a pull or her mood since the last tour preset?
};


// ---------- the bench's pieces ----------
const bench = need("[data-bench]");
const glow = {
  rows: [0, 1, 2].map((i) => $$(`[data-whisker="${i}"]`)),
  chest: need("#chest-glow"),
  tail: need("#tail-glow"),
  beans: $$("[data-bean]"),
  aura: need("#aura"),
  roots: [0, 1, 2].map((i) => need(`[data-root="${i}"]`)),
  sparks: need("#sparks"),
};
const curve = { path: need("#curve-path"), dot: need("#curve-dot"), tangent: need("#curve-tangent"), zero: need("#curve-zero") };

// ---------- the S-curve plot ----------
const PLOT = { w: 320, h: 180, pad: 18, zMax: 8 };
const yRange = (act) => (act === "tanh" ? [-1, 1] : act === "relu" ? [0, 6] : [0, 1]);
const px = (z) => PLOT.pad + ((z + PLOT.zMax) / (2 * PLOT.zMax)) * (PLOT.w - 2 * PLOT.pad);
const py = (a, act) => {
  const [lo, hi] = yRange(act);
  return PLOT.h - PLOT.pad - ((Math.min(a, hi) - lo) / (hi - lo)) * (PLOT.h - 2 * PLOT.pad);
};
function drawCurve(act) {
  let d = "";
  if (act === "step") {
    // the step is a cliff at zero: two flat lines, no slope between them
    d = `M${px(-PLOT.zMax)} ${py(0, act)} L${px(0)} ${py(0, act)} M${px(0)} ${py(1, act)} L${px(PLOT.zMax)} ${py(1, act)}`;
  } else {
    for (let k = 0; k <= 160; k++) {
      const z = -PLOT.zMax + (2 * PLOT.zMax * k) / 160;
      // mood = z with no clues makes the total exactly z: the neuron draws its own curve
      const a = neuron([], [], z, act).answer;
      d += (k === 0 ? "M" : "L") + px(z).toFixed(1) + " " + py(a, act).toFixed(1) + " ";
    }
  }
  curve.path.setAttribute("d", d);
  curve.zero.setAttribute("y1", py(yRange(act)[0] < 0 ? 0 : yRange(act)[0], act));
  curve.zero.setAttribute("y2", py(yRange(act)[0] < 0 ? 0 : yRange(act)[0], act));
}

// ---------- sparks: light traveling from whiskers to the chest flame (the summing) ----------
let lastSpark = 0;
function spark(parts) {
  if (reducedMotion) return;
  const now = performance.now();
  if (now - lastSpark < 220) return;
  lastSpark = now;
  const [cx, cy] = [glow.chest.cx.baseVal.value, glow.chest.cy.baseVal.value];
  parts.forEach((p, i) => {
    if (Math.abs(p) < 0.05) return;
    const r = glow.roots[i];
    const [x0, y0] = [r.cx.baseVal.value, r.cy.baseVal.value];
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("r", "9");
    c.setAttribute("fill", p >= 0 ? WARM : COOL);
    c.setAttribute("filter", "url(#soft)");
    glow.sparks.append(c);
    const t0 = now;
    const tick = (t) => {
      const u = Math.min(1, (t - t0) / 520);
      const e = u * u * (3 - 2 * u);
      c.setAttribute("cx", x0 + (cx - x0) * e);
      c.setAttribute("cy", y0 + (cy - y0) * e - Math.sin(Math.PI * u) * 30);
      c.setAttribute("opacity", String(1 - u * 0.6));
      if (u < 1) requestAnimationFrame(tick); else c.remove();
    };
    requestAnimationFrame(tick);
  });
}

// ---------- reading the world ----------
const matchThing = (clues) => [...THINGS, SURPRISE].find((t) => t.clues.every((v, i) => Math.abs(v - clues[i]) < 1e-9));
// Short names for the plain verdicts ("Still wrong: she pounces on the vacuum and the dog").
const SHORT = { mouse: "the mouse", feather: "the feather", vacuum: "the vacuum", sock: "the sock", dog: "the dog" };
const short = (t) => SHORT[t.key] || t.name;

function judge() {
  return THINGS.map((t) => {
    const r = neuron(t.clues, state.pull, state.mood, state.activation);
    return { ...t, total: r.total, does: r.pounce, right: r.pounce === t.pounce };
  });
}

// ---------- render ----------
let lastDecision = null;
function render({ sparkle = false } = {}) {
  const step = tour.step;
  const show = tour.mode === "free" ? SHOW_ALL : step.show;
  const r = neuron(state.clues, state.pull, state.mood, state.activation);
  const deciding = show.includes("decide");

  // which groups are on the bench right now
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });

  // sliders and their read-outs
  CLUES.forEach((c, i) => {
    need(`[data-clue="${i}"]`).value = state.clues[i];
    need(`[data-out="clue-${i}"]`).textContent = fmt(state.clues[i]);
    need(`[data-pull="${i}"]`).value = state.pull[i];
    need(`[data-out="pull-${i}"]`).textContent = fmt(state.pull[i], 1);
  });
  need("[data-mood]").value = state.mood;
  need('[data-out="mood"]').textContent = fmt(state.mood, 1);
  $$('input[name="activation"]').forEach((el) => { el.checked = el.value === state.activation; });

  // whiskers: what each clue added
  r.parts.forEach((p, i) => {
    const k = clamp01(Math.abs(p) / 2.5);
    glow.rows[i].forEach((el) => {
      el.style.setProperty("--c", p >= 0 ? WARM : COOL);
      el.style.opacity = String(show.includes("pull") ? k : clamp01(state.clues[i]));
    });
  });
  // aura: the mood
  glow.aura.style.setProperty("--c", state.mood >= 0 ? WARM : COOL);
  glow.aura.style.opacity = show.includes("mood") ? String(clamp01(Math.abs(state.mood) / 4) * 0.85) : "0";
  // chest: the total
  glow.chest.style.setProperty("--c", r.total >= 0 ? WARM : COOL);
  glow.chest.style.opacity = show.includes("sum") ? String(clamp01(Math.abs(r.total) / 4)) : "0";
  // tail and beans: the answer
  const fill = !deciding ? 0
    : state.activation === "relu" ? clamp01(r.answer / 6)
    : state.activation === "tanh" ? Math.abs(r.answer)
    : r.answer;
  const outColor = state.activation === "tanh" && r.answer < 0 ? COOL : WARM;
  glow.tail.style.setProperty("--c", outColor);
  glow.tail.style.strokeDashoffset = String(1 - fill);
  glow.beans.forEach((b) => { b.style.setProperty("--c", outColor); b.style.opacity = String(fill); });
  if (sparkle && show.includes("sum")) spark(r.parts);

  // the sum, written out
  // Written as clue × pull, the order the legend says it; negatives in brackets; zero is neutral.
  const sign = (v) => (v > 0 ? "pos" : v < 0 ? "neg" : "zero");
  const paren = (v) => (v < 0 ? `(${fmt(v, 1)})` : fmt(v, 1));
  const terms = r.parts.map((p, i) =>
    `<span class="term ${sign(p)}"><span class="sr">${CLUES[i].label}: </span>${fmt(state.clues[i])} × ${paren(state.pull[i])}</span>`);
  need("#sum-line").innerHTML =
    terms.join('<span class="op">+</span>') +
    `<span class="op">+</span><span class="term ${sign(state.mood)}">mood ${paren(state.mood)}</span>` +
    `<span class="op">=</span><b class="total ${r.total >= 0 ? "pos" : "neg"}">${fmt(r.total)}</b>`;

  // the decision
  const decision = need("#decision");
  if (deciding) {
    decision.textContent = r.pounce ? "POUNCE!" : "Stays put.";
    decision.dataset.pounce = String(r.pounce);
    const rule = { step: "pounce at 1", sigmoid: "pounce above 0.5", tanh: "pounce above 0", relu: "pounce above 0" }[state.activation];
    const over = state.activation === "relu" && r.answer > 6 ? " (tail full at 6; ReLU keeps going)" : "";
    // The rule rides along on wide screens; on a phone it lives in the Answer panel instead.
    need("#answer-readout").innerHTML = `answer ${fmt(r.answer)}<span class="wide-only"> · ${rule}${over}</span>`;
    if (lastDecision !== null && lastDecision !== r.pounce) need("#announce").textContent = r.pounce ? "Siggy pounces." : "Siggy stays put.";
    lastDecision = r.pounce;
  } else {
    decision.textContent = "Thinking\u2026";
    decision.dataset.pounce = "";
    need("#answer-readout").textContent = "";
    lastDecision = null;
  }

  // the curve
  drawCurve(state.activation);
  const zc = Math.max(-PLOT.zMax, Math.min(PLOT.zMax, r.total));
  curve.dot.setAttribute("cx", px(zc));
  curve.dot.setAttribute("cy", py(r.answer, state.activation));
  const dz = 1.6;
  const [lo, hi] = yRange(state.activation);
  const yScale = (PLOT.h - 2 * PLOT.pad) / (hi - lo);
  const xScale = (PLOT.w - 2 * PLOT.pad) / (2 * PLOT.zMax);
  const tx = dz * xScale, ty = r.slope * dz * yScale;
  curve.tangent.setAttribute("x1", px(zc) - tx); curve.tangent.setAttribute("y1", py(r.answer, state.activation) + ty);
  curve.tangent.setAttribute("x2", px(zc) + tx); curve.tangent.setAttribute("y2", py(r.answer, state.activation) - ty);
  curve.tangent.style.display = state.activation === "step" ? "none" : "";
  need("#slope-readout").textContent =
    state.activation === "step" ? (r.total === 0 ? "no slope right at the cliff" : "slope 0: flat, except the cliff at 0")
    : state.activation === "relu" && r.total === 0 ? "no single slope at the corner"
    : `slope ${fmt(r.slope, 3)}`;
  need("#curve-name").textContent = { step: "step", sigmoid: "sigmoid", tanh: "tanh", relu: "ReLU" }[state.activation];

  // the thing in the grass (a mystery until the tour's last step)
  const mystery = tour.mode === "tour" && step.id !== "challenge";
  const thing = mystery ? null : matchThing(state.clues);
  need("#thing-img").src = `/art/thing-${thing ? thing.key : "grass"}.webp`;
  need("#thing-img").alt = thing ? thing.name : "a tuft of grass with something hidden in it";
  need("#thing-name").textContent = thing ? thing.name : "something";

  // Right or not, said in words beside her decision (24 Dec: Angie's 14-year-old couldn't tell a
  // right answer from a wrong one). Only for the five things the challenge judges: an invented
  // thing, or the bumblebee, has no right answer here.
  const verdict = need("#verdict");
  const judged = thing && deciding && THINGS.find((t) => t.key === thing.key);
  if (judged) {
    const right = neuron(judged.clues, state.pull, state.mood, state.activation).pounce === judged.pounce;
    verdict.hidden = false;
    verdict.dataset.right = String(right);
    // Name the thing: a bare "Right!" read as the whole challenge (the 24 Dec audit's catch).
    const should = judged.pounce ? `pounce on ${short(judged)}` : `leave ${short(judged)} alone`;
    verdict.textContent = right ? `\u2713 Right: ${should}` : `\u2717 Not yet: she should ${should}`;
  } else {
    verdict.hidden = true;
    verdict.textContent = "";
  }

  // the challenge
  const verdicts = judge();
  verdicts.forEach((v) => {
    const row = need(`[data-thing-row="${v.key}"]`);
    row.dataset.right = String(v.right);
    $("[data-does]", row).textContent = v.does ? "pounces" : "stays put";
    $("[data-total]", row).textContent = fmt(v.total);
    $("[data-check]", row).textContent = v.right ? "\u2713" : "\u2717";
    $("[data-check]", row).setAttribute("aria-label", v.right ? "right" : "not yet");
  });
  const nRight = verdicts.filter((v) => v.right).length;
  // Credit only for settings the learner made: no tour preset solves it (a test checks), and
  // this guard keeps it that way if a preset ever changes.
  const solved = nRight === THINGS.length && state.touched;
  verdicts.forEach((v) => {
    const g = need(`[data-goal="${v.key}"]`);
    g.dataset.right = String(v.right);
    g.setAttribute("aria-label", `Put ${v.name} in the grass (${v.right ? "right" : "not yet"})`);
  });
  need("#goal-count").textContent = `${nRight} of ${THINGS.length} right`;
  const bee = neuron(SURPRISE.clues, state.pull, state.mood, state.activation);
  need("#surprise").hidden = !solved && !tour.load().solved;
  need("#bee-does").textContent = bee.pounce ? "POUNCE" : "stay put";
  need("#bee-total").textContent = fmt(bee.total);
  // Say what's still wrong, by name (the stage's challenge line shows this sentence too).
  const andList = (xs) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
  const wrong = verdicts.filter((v) => !v.right);
  const pouncesWrongly = wrong.filter((v) => v.does).map(short);
  const staysWrongly = wrong.filter((v) => !v.does).map(short);
  const still = [pouncesWrongly.length ? `she pounces on ${andList(pouncesWrongly)}` : "",
                 staysWrongly.length ? `she leaves ${andList(staysWrongly)} alone` : ""].filter(Boolean).join(", and ");
  need("#challenge-status").textContent = solved
    ? "All five right. Siggy is delighted: you just tuned a neuron by hand."
    : nRight === THINGS.length
      ? "All five right with the tour's settings: move a slider to make it yours."
      : `${nRight} of 5 right. Still wrong: ${still}.`;
  bench.dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true });

  // what the card should say beyond the step's own words (lib/tour.js asks via card())
  const wrongNow = thing && neuron(thing.clues, state.pull, state.mood, state.activation).pounce !== thing.pounce;
  cardNow = { wrongNow: Boolean(wrongNow), solved };
}

// Siggy's face and words, where they depend on the world. In free play and the challenge, what's in
// the grass decides first: about to make a mistake (even after a solve, as with the bee) is
// puzzled; then a solved challenge is a blep; otherwise happy.
let cardNow = { wrongNow: false, solved: false };
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.wrongNow ? "puzzled" : cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "Every thing in the grass, handled. Try a different activation and see what my tail does."
      : "All the knobs are yours. Pick a thing from the grass, or invent your own.",
  };
}

// a tour step's presets, applied to Siggy's world
function apply(step) {
  const set = step.set || {};
  if (set.clues) state.clues = [...set.clues];
  if (set.pull) state.pull = [...set.pull];
  if (set.mood !== undefined) state.mood = set.mood;
  if (set.activation) state.activation = set.activation;
  if (set.pull || set.mood !== undefined) state.touched = false;
}

// ---------- wiring ----------
bench.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.clue !== undefined) state.clues[+t.dataset.clue] = +t.value;
  else if (t.dataset.pull !== undefined) { state.pull[+t.dataset.pull] = +t.value; state.touched = true; }
  else if (t.dataset.mood !== undefined) { state.mood = +t.value; state.touched = true; }
  else if (t.name === "activation") state.activation = t.value;
  else return;
  tour.draw({ sparkle: true });
});
$$("[data-load-thing]").forEach((b) => b.addEventListener("click", () => {
  const t = [...THINGS, SURPRISE].find((x) => x.key === b.dataset.loadThing);
  state.clues = [...t.clues];
  if (tour.mode === "tour" && tour.step.id !== "challenge") tour.leave();
  tour.draw({ sparkle: true });
  // From the challenge list below, bring the bench into view; the tracker is already on it.
  if (!b.closest("[data-bench]")) need("[data-bench]").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}));
const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
tour.start();
