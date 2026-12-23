// toy.js · the bench for "To Pounce or Not to Pounce": sliders in, Siggy's glow out.
// v0.2 · 23DEC2026 · Flame Johnson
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
  mode: "tour",   // "tour" walks the steps; "free" shows everything
  step: 0,
  touched: false, // has the learner moved a pull or her mood since the last tour preset?
};

// Progress lives on this device only (no accounts yet). Storage can be switched off in private
// browsing; losing the bookmark is fine, so a storage error must not break the toy.
function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function save(extra = {}) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...load(), step: state.step, mode: state.mode, ...extra })); } catch { /* see load() */ }
}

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

// ---------- sparks: light travelling from whiskers to the chest flame (the summing) ----------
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
function judge() {
  return THINGS.map((t) => {
    const r = neuron(t.clues, state.pull, state.mood, state.activation);
    return { ...t, total: r.total, does: r.pounce, right: r.pounce === t.pounce };
  });
}

// ---------- render ----------
let lastDecision = null;
function render({ sparkle = false } = {}) {
  const step = STEPS[state.step];
  const show = state.mode === "free" ? SHOW_ALL : step.show;
  const r = neuron(state.clues, state.pull, state.mood, state.activation);
  const deciding = show.includes("decide");

  // which groups are on the bench right now
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  bench.dataset.mode = state.mode;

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
  const mystery = state.mode === "tour" && step.id !== "challenge";
  const thing = mystery ? null : matchThing(state.clues);
  need("#thing-img").src = `/art/thing-${thing ? thing.key : "grass"}.webp`;
  need("#thing-img").alt = thing ? thing.name : "a tuft of grass with something hidden in it";
  need("#thing-name").textContent = thing ? thing.name : "something";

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
    g.setAttribute("aria-label", `${v.name}: ${v.right ? "right" : "not yet"}`);
  });
  need("#goal-count").textContent = `${nRight} of ${THINGS.length}`;
  const bee = neuron(SURPRISE.clues, state.pull, state.mood, state.activation);
  need("#surprise").hidden = !solved && !load().solved;
  need("#bee-does").textContent = bee.pounce ? "POUNCE" : "stay put";
  need("#bee-total").textContent = fmt(bee.total);
  need("#challenge-status").textContent = solved
    ? "All five right. Siggy is delighted: you just tuned a neuron by hand."
    : `${nRight} of 5 right so far.`;
  bench.dataset.solved = String(solved);
  if (solved && !load().solved) save({ solved: true });

  // Siggy's face and words
  let face = step.face;
  if (state.mode === "free" || step.id === "challenge") {
    // What's in the grass right now decides first: about to make a mistake (even after a solve,
    // as with the bee) is puzzled; then a solved challenge is a blep; otherwise happy.
    const wrongNow = thing && neuron(thing.clues, state.pull, state.mood, state.activation).pounce !== thing.pounce;
    face = wrongNow ? "puzzled" : solved ? "blep" : "happy";
  }
  need("#tour-face").src = `/art/siggy-face-${face}.webp`;
  need("#tour-step").textContent = state.mode === "free" ? "Free play · Siggy says" : `Step ${state.step + 1} of ${STEPS.length} · Siggy says`;
  need("#tour-title").textContent = state.mode === "free" ? "Everything's on the bench" : step.title;
  need("#tour-say").textContent = state.mode === "free"
    ? (solved ? "Every thing in the grass, handled. Try a different activation and see what my tail does." : "All the knobs are yours. Pick a thing from the grass, or invent your own.")
    : step.say;
  need("#tour-task").textContent = state.mode === "free" ? "" : step.task;
  need("#tour-note").textContent = state.mode === "free" ? "" : step.note || "";
  need("#tour-note").hidden = !(state.mode === "tour" && step.note);
  need("#tour-back").disabled = state.mode === "tour" && state.step === 0;
  need("#tour-next").hidden = state.mode === "free";
  need("#tour-next").textContent = state.step === STEPS.length - 1 ? "Free play" : "Next";
  need("#tour-back").textContent = state.mode === "free" ? "Back to the tour" : "Back";
  $$("[data-dot]").forEach((d, i) => { d.dataset.on = String(state.mode === "tour" && i === state.step); });
}

// ---------- moving through the tour ----------
// On a phone Siggy is pinned to the top, and a new step's words can land underneath her.
// Bring the tour card into view just below her when that happens.
function revealTour() {
  if (!matchMedia("(max-width: 960px)").matches) return;
  const tour = need(".tour"), stage = need(".stage-col");
  const under = stage.getBoundingClientRect().bottom;
  if (tour.getBoundingClientRect().top < under) {
    tour.style.scrollMarginTop = `${stage.offsetHeight + 8}px`;
    tour.scrollIntoView({ block: "start", behavior: reducedMotion ? "auto" : "smooth" });
  }
}

function goto(i, { user = false } = {}) {
  state.mode = "tour";
  state.step = Math.max(0, Math.min(STEPS.length - 1, i));
  const set = STEPS[state.step].set || {};
  if (set.clues) state.clues = [...set.clues];
  if (set.pull) state.pull = [...set.pull];
  if (set.mood !== undefined) state.mood = set.mood;
  if (set.activation) state.activation = set.activation;
  if (set.pull || set.mood !== undefined) state.touched = false;
  save();
  render();
  if (user) revealTour();
}
function free({ user = false } = {}) {
  state.mode = "free";
  save();
  render();
  if (user) revealTour();
}

// ---------- wiring ----------
bench.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.clue !== undefined) state.clues[+t.dataset.clue] = +t.value;
  else if (t.dataset.pull !== undefined) { state.pull[+t.dataset.pull] = +t.value; state.touched = true; }
  else if (t.dataset.mood !== undefined) { state.mood = +t.value; state.touched = true; }
  else if (t.name === "activation") state.activation = t.value;
  else return;
  render({ sparkle: true });
});
const user = { user: true };
need("#tour-next").addEventListener("click", () => (state.step === STEPS.length - 1 ? free(user) : goto(state.step + 1, user)));
need("#tour-back").addEventListener("click", () => (state.mode === "free" ? goto(STEPS.length - 1, user) : goto(state.step - 1, user)));
need("#tour-free").addEventListener("click", () => free(user));
$$("[data-dot]").forEach((d, i) => d.addEventListener("click", () => goto(i, user)));
$$("[data-load-thing]").forEach((b) => b.addEventListener("click", () => {
  const t = [...THINGS, SURPRISE].find((x) => x.key === b.dataset.loadThing);
  state.clues = [...t.clues];
  if (state.mode === "tour" && STEPS[state.step].id !== "challenge") state.mode = "free";
  render({ sparkle: true });
  need("[data-bench]").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}));
need("#reset").addEventListener("click", () => goto(0, user));

// instructor view: the same page, big, for a projector
const root = document.documentElement;
function setInstructor(on) {
  root.classList.toggle("instructor", on);
  need("#instructor-toggle").setAttribute("aria-pressed", String(on));
  need("#instructor-toggle").textContent = on ? "Reading view" : "Instructor view";
  // The ?view=instructor address lets a teacher bookmark the big view. Some embedded frames
  // refuse history changes; the view still works without the bookmark, so that's not an error.
  const u = new URL(location.href);
  if (on) u.searchParams.set("view", "instructor"); else u.searchParams.delete("view");
  try { history.replaceState(null, "", u); } catch { /* bookmark unavailable here */ }
}
need("#instructor-toggle").addEventListener("click", () => setInstructor(!root.classList.contains("instructor")));
document.addEventListener("keydown", (e) => {
  if (!root.classList.contains("instructor") || e.target.matches("input, button, select, textarea")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); state.mode === "free" ? null : state.step === STEPS.length - 1 ? free() : goto(state.step + 1); }
  if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); state.mode === "free" ? goto(STEPS.length - 1) : goto(state.step - 1); }
});

// start where they left off
const saved = load();
setInstructor(new URL(location.href).searchParams.get("view") === "instructor");
if (saved.mode === "free") { goto(STEPS.length - 1); free(); } else goto(Number.isInteger(saved.step) ? saved.step : 0);
bench.dataset.ready = "true";
