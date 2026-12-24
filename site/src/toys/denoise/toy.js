// toy.js · the bench for "Clean Up the Picture": a smudged digit in, a cleaned one out.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words, after every try. Angie's 14-year-old
//   "can't tell when I've won"; here the plain "A rescue: ticked." went only to screen readers. Now
//   #challenge-status, which the stage mirrors, says what each try earned or what it still lacks.)
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the reviews' wording; Clean again in the toolbar; the
//   ruler's figure stays blank until there's a drawing, and shows both closest digits)
//
// Practical: the pad (widgets/pixels/pad.js, 16 × 16) holds the learner's picture, usually a
// stranger's real digit they smudge; every change runs cleaner.js (the same file the page shows)
// and repaints the cleaned picture, what the digit reader makes of both, the difference map, the
// lit hidden units and the closest real digit. The twin that never saw a smudge loads only when
// asked for (its weights are another 100 KB). Ticks are judged when a stroke or a smudge ends,
// never mid-stroke, and only for pictures the learner changed (world.js).
//
// Philosophical: two pictures side by side, yours and the cleaner's, and two judges under them.
// The learner should be able to catch the cleaner rescuing a digit, and catch it lying.

import { createPad } from "../../widgets/pixels/pad.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid, cloneGrid, inkTotal } from "../../widgets/pixels/grid.js";
import { seeded } from "../../widgets/fit/rng.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import weights from "./cleaner-weights.json";
import {
  SIDE, N, PEN, ERASER, SMUDGES, examplesOf, readPicture, squaresWrong, cleanPicture, nearestReal, newProgress,
  solvedCount, judge, CLOSER, MIN_INK,
} from "./world.js";

const KEY = "trcl-toys:denoise";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const pct = (x) => (x >= 0.995 ? ">99%" : x < 0.005 ? "<1%" : `${Math.round(x * 100)}%`);

const state = {
  from: null,        // the stranger's digit the picture began as, or null for an empty pad
  own: false,        // has the learner changed the picture since the last tour preset?
  plain: false,      // clean with the twin that never saw a smudge?
  plainNet: null,    // its weights, once loaded
  loading: false,
  last: null,        // the latest reading: { x, cleaned, hidden, rs, rc, nearS, nearC }
  earned: [],
  verdict: "",       // what the last try earned or lacked, in words (cleared when a new picture goes down)
  progress: newProgress(),
};

// ---------- the pieces ----------
const bench = need("[data-bench]");
let quiet = false;
const pad = createPad(need("#pad"), {
  cols: SIDE, rows: SIDE, pen: PEN, eraser: ERASER,
  onInput: (e) => { if (!quiet) onPad(e); },
});
pad.mode = $("[data-tool]:checked")?.value || "pen";
const tiles = $$("[data-tile]");
// each hidden unit's 256 links, painted once: they never change
const Wmax = Math.max(...weights.W.flat().map(Math.abs));
tiles.forEach((t, j) => {
  const g = createGrid(SIDE, SIDE);
  g.v.set(weights.W[j]);
  paintGrid($("canvas", t), g, { signed: true, max: 0.6 * Wmax, gamma: 0.7, cell: 4, lines: false });
});
const net = () => (state.plain && state.plainNet ? state.plainNet : weights);
const gridOf = (vals) => { const g = createGrid(SIDE, SIDE); g.v.set(vals); return g; };

function measure() {
  const x = Array.from(pad.grid.v);
  const { cleaned, hidden } = cleanPicture(x, net());
  state.last = { x, cleaned, hidden, rs: readPicture(x), rc: readPicture(cleaned), nearS: nearestReal(x), nearC: nearestReal(cleaned) };
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  measure();
  const L = state.last;
  const blank = inkTotal(pad.grid) < 0.5;
  paintGrid(need("#cleaned"), gridOf(L.cleaned), { cell: 15 });
  need("#cleaned").setAttribute("aria-label", `The cleaned picture. The digit reader reads it as ${L.rc.digit}, a ${pct(L.rc.share)} share.`);
  need("#cleaner-lab").textContent = state.plain ? "by the twin" : "by the cleaner";

  // the status: what the reader makes of each, and how far each is from the original or a digit
  const line1 = blank ? "Draw something, or put a stranger's digit on the pad. (Even a blank pad gets a faint picture: the cleaner's biases draw something with no ink given.)"
    : `Yours: the reader reads ${L.rs.digit} (${pct(L.rs.share)}). ${state.plain ? "The twin's copy" : "Cleaned"}: ${L.rc.digit} (${pct(L.rc.share)}).`;
  let line2 = "";
  if (!blank && state.from) {
    const o = state.from.grid.v;
    const misread = readPicture(o).digit !== state.from.digit;
    line2 = `A stranger's ${state.from.digit}${misread ? `, which the reader misreads even unsmudged (as ${readPicture(o).digit}), so it can't earn a tick` : ""}. Squares wrong from the original: yours ${squaresWrong(L.x, o)}, ${state.plain ? "the copy" : "cleaned"} ${squaresWrong(L.cleaned, o)}.`;
  } else if (!blank) {
    line2 = `Closest real digit it learned from: yours ${L.nearS.dist} squares away, ${state.plain ? "the copy" : "cleaned"} ${L.nearC.dist} (a ${L.nearC.digit}).`;
  }
  need("#status").textContent = line1;
  need("#status2").textContent = line2;
  bench.dataset.rescue = String(Boolean(state.from && L.rs.digit !== state.from.digit && L.rc.digit === state.from.digit));

  // the tools
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });
  need("#original").disabled = !state.from;
  $$('input[name="cleaner"]').forEach((el) => { el.checked = el.value === (state.plain ? "plain" : "dae"); });
  need("#plain-cap").textContent = state.loading ? "Loading the twin…"
    : state.plain ? "Now cleaning: the twin, trained to copy clean digits and never shown a smudge."
    : "Now cleaning: the cleaner, trained to fix smudged digits.";

  // the hidden units: lit when their total is above zero for this picture
  const top = Math.max(1e-9, ...L.hidden);
  let lit = 0;
  tiles.forEach((t, j) => {
    const h = state.plain ? 0 : L.hidden[j];
    if (h > 0) lit++;
    t.style.setProperty("--a", (h / top).toFixed(3));
    t.dataset.on = String(h > 0);
  });
  need("#lit").textContent = state.plain ? "These tiles are the cleaner's; the twin has its own links." : `${lit} of 64 hidden units are lit for this picture.`;

  // the difference map: what the cleaner changed
  paintGrid(need("#diff"), gridOf(L.cleaned.map((c, i) => c - L.x[i])), { cell: 10, signed: true, max: 1, lines: false });
  const added = L.cleaned.filter((c, i) => c - L.x[i] > 0.5).length, removed = L.cleaned.filter((c, i) => L.x[i] - c > 0.5).length;
  need("#diff-cap").textContent = `It added ink to ${added} squares and took ink away from ${removed} (counting changes in darkness of more than 0.5, on a scale of 0 to 1).`;

  // the closest real digit to the cleaned picture (an outside ruler; blank until there's a drawing)
  paintGrid(need("#near"), gridOf(blank ? new Array(N).fill(0) : L.nearC.v), { cell: 10, lines: false });
  need("#near-cap").textContent = blank ? "Draw something first."
    : `Shown: the real ${L.nearC.digit} closest to the cleaned picture, ${L.nearC.dist} squares different. Your own picture's closest real digit is a ${L.nearS.digit}, ${L.nearS.dist} squares different.`;

  // the tracker and the challenge
  const p = state.progress;
  for (const k of ["rescued", "fooled", "doodle"]) {
    $$(`[data-item="${k}"]`).forEach((el) => {
      el.dataset.done = String(p[k]);
      const c = $("[data-check]", el);
      if (c) { c.textContent = p[k] ? "\u2713" : "\u00b7"; c.setAttribute("aria-label", p[k] ? "found" : "not yet"); }
    });
  }
  const n = solvedCount(p);
  need("#goal-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3 // once solved, the win line stays: the banner quoted it, and there's nothing left to judge
    ? "All three found. Siggy is delighted: you've seen a cleaner rescue a digit, tip one into another, and redraw a doodle."
    : state.verdict || `${n} of 3 found. Next: ${nextPart()}.`;
  bench.dataset.solved = String(n === 3);
}

// Siggy's face where it depends on the picture.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = state.earned.length ? "blep" : bench.dataset.rescue === "true" ? "happy" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: solvedCount(state.progress) === 3
      ? "All three! Try pressing Clean again on a doodle, a few times. Where does it end up?"
      : "Everything's yours: strangers' digits, smudges, the twin, an empty pad. The tracker under the pictures still counts.",
  };
}

function saveProgress() { tour.save({ found: state.progress, ...(solvedCount(state.progress) === 3 ? { solved: true } : {}) }); }

// Judge the picture as it stands, after a stroke, a smudge, or a change of cleaner.
const words = { rescued: "A rescue: ticked.", fooled: "Tipped into another digit: ticked.", doodle: "A doodle made more digit-like: ticked." };
// The three parts in the order the tracker shows them, said short enough for the stage's line.
const NEXT = {
  rescued: "a rescue (smudge it till only the cleaned one reads right)",
  fooled: "tip it (smudge it till the cleaned one reads another digit)",
  doodle: `a doodle the cleaner makes ${CLOSER} squares more digit-like`,
};
const PART = { rescued: "A rescue", fooled: "Tipped into another digit", doodle: "A doodle made more digit-like" };
const nextPart = () => NEXT[["rescued", "fooled", "doodle"].find((k) => !state.progress[k])] || "";
const andNext = () => { const n = solvedCount(state.progress); return `${n} of 3 found.${n < 3 ? ` Next: ${nextPart()}.` : ""}`; };
// Practical: one sentence for the try just made, from the same readings judge() used (world.js).
// Philosophical: a try that earns nothing still taught the player something; say what it was.
function verdictNow() {
  const L = state.last, p = state.progress;
  if (inkTotal(pad.grid) < 0.5) return "";
  if (state.plain) return "The twin's cleaning doesn't count: switch back to the cleaner to earn a tick.";
  if (state.earned.length) return `\u2713 ${state.earned.map((k) => PART[k]).join(", and ")}! ${andNext()}`;
  const d = state.from?.digit;
  if (state.from) {
    if (readPicture(state.from.grid.v).digit !== d) return `The reader misreads this ${d} even unsmudged, so it can't count. Press ${d} for another.`;
    if (L.rc.digit !== d) return `Tipped again: you have that one. ${andNext()}`;
    if (L.rs.digit !== d) return `A rescue again: you have that one. ${andNext()}`;
    return `Not yet: the reader still reads both pictures as ${d}. Smudge more. ${solvedCount(p)} of 3 found.`;
  }
  if (inkTotal({ v: L.x }) < MIN_INK) return `Keep drawing: a doodle needs more ink before it counts. ${solvedCount(p)} of 3 found.`;
  const closer = L.nearS.dist - L.nearC.dist;
  if (closer >= CLOSER) return `A doodle again: you have that one. ${andNext()}`;
  return `Not yet: cleaning brought it ${Math.max(0, closer)} ${closer === 1 ? "square" : "squares"} closer to a real digit, and a doodle needs ${CLOSER}. ${solvedCount(p)} of 3 found.`;
}
function judgeNow() {
  measure();
  const L = state.last;
  state.earned = state.plain ? [] : judge(state.progress, { smudged: L.x, cleaned: L.cleaned, from: state.from, own: state.own });
  if (state.earned.length) saveProgress();
  state.verdict = verdictNow();
  const blank = inkTotal(pad.grid) < 0.5;
  if (!blank) need("#announce").textContent = `${need("#status").textContent} ${state.earned.map((k) => words[k]).join(" ")}`;
}

// ---------- the learner's actions ----------
function onPad(e) {
  if (e.type === "move") { state.own = true; tour.draw(); return; }
  state.own = true;
  if (e.type === "clear") state.from = null;
  if (["end", "undo", "draw", "clear"].includes(e.type)) { tour.draw(); judgeNow(); tour.draw(); return; }
  tour.draw();
}
function putPicture(grid, from) {
  quiet = true;
  pad.load(grid);
  quiet = false;
  state.from = from;
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.example) { const [d, k] = set.example; putPicture(examplesOf(d)[k].grid, examplesOf(d)[k]); state.own = false; }
  if (set.blank) { quiet = true; pad.clear(); quiet = false; state.from = null; state.own = false; }
  if (set.plain !== undefined) state.plain = set.plain && Boolean(state.plainNet);
  state.earned = [];
  state.verdict = "";
}

// ---------- wiring ----------
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; tour.draw(); }));
let smudgeNo = 0;
$$("[data-smudge]").forEach((b) => b.addEventListener("click", () => {
  smudgeNo++;
  // Seeded by the press count alone (24 Dec): the clock made each smudge unrepeatable, against the
  // house rule and smudge.js's own promise, and a lucky speck could tick a box the play check didn't expect.
  const g = SMUDGES[b.dataset.smudge](cloneGrid(pad.grid), seeded(31 * smudgeNo + 7));
  const from = state.from;
  // keep the smudges as part of the picture (a new base), so Undo still undoes strokes drawn after
  putPicture(g, from);
  state.own = true;
  tour.draw(); judgeNow(); tour.draw();
}));
need("#undo").addEventListener("click", () => pad.undo());
need("#original").addEventListener("click", () => { if (state.from) { putPicture(state.from.grid, state.from); state.own = true; tour.draw(); judgeNow(); tour.draw(); } });
need("#blank").addEventListener("click", () => pad.clear());
need("#again").addEventListener("click", () => {
  measure();
  putPicture(gridOf(state.last.cleaned), state.from);
  state.own = true;
  tour.draw(); judgeNow(); tour.draw();
});
$$("[data-example]").forEach((b) => b.addEventListener("click", () => {
  const list = examplesOf(+b.dataset.example);
  const k = state.from && state.from.digit === +b.dataset.example ? (list.indexOf(state.from) + 1) % list.length : 0;
  putPicture(list[k].grid, list[k]);
  state.own = false;
  state.verdict = "";
  if (tour.mode === "tour" && !["challenge", "lessons", "inside"].includes(tour.step.id)) tour.leave();
  tour.draw();
  need("#announce").textContent = `A real ${list[k].digit} by a stranger is on the pad.`;
}));
$$('input[name="cleaner"]').forEach((el) => el.addEventListener("change", async () => {
  state.plain = el.value === "plain";
  if (state.plain && !state.plainNet) {
    // the twin's weights load only when asked for; until they arrive the caption says so
    state.loading = true; tour.draw();
    state.plainNet = (await import("./plain-weights.json")).default;
    state.loading = false;
  }
  tour.draw();
  need("#announce").textContent = `${state.plain ? "The twin that never saw a smudge" : "The cleaner"} is cleaning now. ${need("#status").textContent}`;
}));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.found && typeof saved.found === "object") for (const k of ["rescued", "fooled", "doodle"]) state.progress[k] = Boolean(saved.found[k]);
tour.start();
export { CLOSER, MIN_INK, N };
