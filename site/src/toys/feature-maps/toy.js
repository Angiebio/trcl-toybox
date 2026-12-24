// toy.js · the bench for "What the Filters Saw": a digit, six filters' maps, the answer, and a cover.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: every cover gets an answer. Angie's 14-year-old "can't tell
//   when I've won"; here a cover that changed nothing left "right ✓" on the stage. #challenge-status,
//   mirrored in the stage on the new Your turn step, says what each cover found or didn't change, and a
//   cover that earns two parts names both; the answer line says "reads it correctly".)
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: GPT's review: the selected map
//   is outlined in purple, the cover alone is orange; the sweep names the digit it tracks)
//
// Practical: the stage shows the digit as the network sees it (20 x 20), the six maps after ReLU
// (18 x 18, on one shared scale, so a weak map looks weak), and the answer. The panel holds the
// digit picker (strangers' digits, misreads, or your own drawing through Toy 1.9's sizing steps),
// one filter up close with its favorite spots, the cover (paper or ink, tap or arrow keys, and a
// sweep of every spot), the untrained network for comparison, and the ten shares. Credit
// (rules.js) needs a cover the learner placed, on the trained network; progress stays on this
// device.
//
// Philosophical: the page puts the tempting picture (bright maps) next to the test that keeps it
// honest (the same maps from a network that learned nothing). Both are one tap away, always.

import { createPad } from "../../widgets/pixels/pad.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { createBars } from "../../widgets/pixels/bars.js";
import { standardize } from "../../widgets/pixels/strokes.js";
import { blockMean } from "../../widgets/pixels/resample.js";
import { look } from "../../widgets/pixels/cnn.js";
import { createTour } from "../../lib/tour.js";
import { SIZE, COVER, cover, sweep, mapOf } from "./inside.js";
import { NET, BLANK, FILTERS, EXAMPLES, MISREADS, FAVORITES, examplesOf, SCORE, coverTests } from "./world.js";
import { PARTS, newProgress, doneCount, judge, earns } from "./rules.js";
import { STEPS, SHOW_ALL, STAR } from "./steps.js";

const KEY = "trcl-toys:feature-maps";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const ORANGE = "#cf690f";
// Toy 1.9's pen and eraser on its 32 x 32 pad: the drawing goes through the same sizing steps
const PEN = { radius: 2.5, soft: 1 }, ERASER = { radius: 3, soft: 1 };
// shares as the score bars write them: never 100% or 0% unless it is (a score, not a promise)
const pct = (x) => (x >= 0.995 ? ">99%" : x > 0 && x < 0.005 ? "<1%" : `${Math.round(x * 100)}%`);
const gridOf = (cols, rows, values) => { const g = createGrid(cols, rows); g.v = Float64Array.from(values); return g; };

const state = {
  source: "example",  // "example", "misread" or "drawing"
  digit: 3, pick: 0, misread: 0,
  drawn: null,        // the drawing as the network sees it (20 x 20), or null
  filter: STAR,
  fill: "paper",
  net: "trained",
  at: null,           // the cover's top-left square [r, c], or null
  cursor: [8, 8],     // where the keyboard would put it
  own: false,         // did the learner place this cover?
  sweep: false,
  fresh: null,
  freshAll: [],       // every part the last cover earned (one cover can earn two; name both)
  last: null,         // what judge() saw for the cover on show, for the plain verdict
  progress: newProgress(),
};

const bench = need("[data-bench]");
const bars = createBars(need("#bars"), { labels: [...Array(10).keys()].map(String), name: "share" });
const digitCanvas = need("#digit");
const mapCanvases = $$("[data-map]");
let quiet = false;
const pad = createPad(need("#pad"), {
  cols: 32, rows: 32, pen: PEN, eraser: ERASER, major: 0,
  onInput: (e) => { if (!quiet) onPad(e); },
});

// ---------- what's on show ----------
function current() {
  if (state.source === "misread") { const m = MISREADS[state.misread % MISREADS.length]; return { img: m.img, digit: m.digit, label: `a stranger's ${m.digit} it misreads` }; }
  if (state.source === "drawing") return { img: state.drawn ?? new Float64Array(SIZE * SIZE), digit: null, label: "your drawing" };
  const list = examplesOf(state.digit), e = list[state.pick % list.length];
  return { img: e.img, digit: e.digit, label: `a stranger's ${e.digit}` };
}
const netNow = () => (state.net === "blank" ? BLANK : NET);

// Your drawing, the way the training digits were made: Toy 1.9's sizing steps on the 32 x 32
// pad, then 2 x 2 averages (16 x 16) framed in 2 squares of paper.
function drawingToCard() {
  const sized = standardize(pad.strokes, pad.grid, { padPen: PEN, padEraser: ERASER, pen: PEN }).grid;
  const small = blockMean(sized, 2);
  const img = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) img[(r + 2) * SIZE + c + 2] = small.v[r * 16 + c];
  return img;
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });

  const { img, digit, label } = current();
  const net = netNow();
  const shown = state.at ? cover(img, state.at[0], state.at[1], state.fill === "ink" ? 1 : 0) : img;
  const seen = look(net, shown), plain = look(net, img);
  const blank = state.source === "drawing" && !state.drawn;

  // the digit, and the cover's box (solid when placed, dashed where the keyboard cursor is)
  const outline = [];
  if (state.at) outline.push({ r0: state.at[0], c0: state.at[1], r1: state.at[0] + COVER - 1, c1: state.at[1] + COVER - 1, color: ORANGE, width: 3 });
  else if (digitCanvas === document.activeElement) outline.push({ r0: state.cursor[0], c0: state.cursor[1], r1: state.cursor[0] + COVER - 1, c1: state.cursor[1] + COVER - 1, color: ORANGE, width: 2, dash: [4, 3] });
  paintGrid(digitCanvas, gridOf(SIZE, SIZE, shown), { cell: 12, max: 1, lines: true, outline });
  digitCanvas.setAttribute("aria-label", `${label}${state.at ? `, with a ${state.fill} cover at row ${state.at[0] + 1}, column ${state.at[1] + 1}` : ""}. Tap to put a 4-by-4 cover on it, or use the arrow keys and Enter.`);
  need("#digit-cap").textContent = label;

  // the six maps, on one scale (the brightest square of any map is full purple)
  const maps = [...Array(FILTERS).keys()].map((k) => mapOf(net, seen, k));
  const top = Math.max(1e-9, ...maps.flat(2));
  maps.forEach((m, k) => {
    paintGrid(mapCanvases[k], gridOf(net.map, net.map, m.flat()), { cell: 4, max: top, lines: false });
    mapCanvases[k].closest("button").dataset.on = String(k === state.filter);
    mapCanvases[k].closest("button").setAttribute("aria-pressed", String(k === state.filter));
  });
  need("#maps-cap").textContent = state.net === "blank" ? "before its lessons" : "trained";

  // the answer
  const right = digit === null ? null : seen.guess === digit;
  need("#answer").textContent = blank ? "–" : String(seen.guess);
  // "reads it correctly", not "right ✓": a tick here read as the player's win, when the cover steps ask
  // for the opposite, a cover that changes its mind (the 24 Dec audit)
  need("#answer-note").textContent = blank ? "Draw a digit first." : `its biggest share: ${pct(seen.shares[seen.guess])}${right === null ? "" : right ? " · reads it correctly" : ` · reads it wrong (it's a ${digit})`}`;
  need("#answer").dataset.right = right === null ? "" : String(right);
  bars.update(Array.from(seen.shares), { target: digit ?? undefined });

  renderPick();
  renderFilter(net);
  renderCover(img, digit, plain, seen);
  $$('input[name="net"]').forEach((el) => { el.checked = el.value === state.net; });
  need("#net-note").textContent = state.net === "blank"
    ? `Before its lessons, it read ${SCORE.blank.right} of the ${SCORE.blank.n.toLocaleString("en-US")} strangers' digits right (${SCORE.blank.pct}%). The maps still follow the ink.`
    : `Trained, it reads ${SCORE.test.right.toLocaleString("en-US")} of the ${SCORE.test.n.toLocaleString("en-US")} strangers' digits right (${SCORE.test.pct}%).`;

  // tracker and rows
  const p = state.progress;
  $$("[data-part]").forEach((el) => {
    const k = el.dataset.part;
    el.dataset.found = String(p[k]);
    el.setAttribute("aria-label", `${el.dataset.name}${p[k] ? ": found" : ": not yet"}`);
  });
  const got = doneCount(p);
  need("#goal-count").textContent = `${got} of ${PARTS.length}`;
  $$("[data-part-row]").forEach((row) => {
    const k = row.dataset.partRow;
    row.dataset.right = String(p[k]);
    $("[data-check]", row).textContent = p[k] ? "\u2713" : "\u00b7";
    $("[data-check]", row).setAttribute("aria-label", p[k] ? "found" : "not yet");
  });
  need("#challenge-status").textContent = got === PARTS.length
    ? "All three found. A cover can hurt, help, or ask a different question: Siggy has written all three down."
    : coverVerdict();
  bench.dataset.solved = String(got === PARTS.length);
}

function renderPick() {
  $$("[data-digit]").forEach((b) => b.setAttribute("aria-pressed", String(state.source === "example" && +b.dataset.digit === state.digit)));
  need("#pick-misread").setAttribute("aria-pressed", String(state.source === "misread"));
  need("#pick-draw").setAttribute("aria-pressed", String(state.source === "drawing"));
  need("#drawbox").hidden = state.source !== "drawing";
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });
}

function renderFilter(net) {
  const k = state.filter, w = Array.from(net.F.subarray(k * 9, k * 9 + 9));
  const big = Math.max(...w.map(Math.abs), 1e-9);
  // the sign written in each square, so plus and minus don't rest on color alone (Gemini's review)
  paintGrid(need("#weights"), gridOf(3, 3, w), { cell: 44, signed: true, max: big, numbers: true, format: (x) => (x > 0 ? "+" : "") + x.toFixed(1), lines: true });
  need("#weights").setAttribute("aria-label", `Filter ${k + 1}'s nine numbers, row by row: ${w.map((x) => x.toFixed(2)).join(", ")}.`);
  $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.filter === k)));
  need("#filter-num").textContent = String(k + 1);
  const favBox = need("#favorites");
  favBox.textContent = "";
  for (const f of FAVORITES[k]) {
    const fig = document.createElement("figure"), cv = document.createElement("canvas");
    cv.width = cv.height = SIZE * 3;
    paintGrid(cv, gridOf(SIZE, SIZE, f.img), { cell: 3, max: 1, lines: false, outline: [{ r0: f.r, c0: f.c, r1: f.r + 2, c1: f.c + 2, color: ORANGE, width: 2 }] });
    cv.setAttribute("role", "img");
    cv.setAttribute("aria-label", `A training ${f.digit}, filter ${k + 1}'s window outlined at row ${f.r + 1}, column ${f.c + 1}.`);
    const cap = document.createElement("figcaption");
    cap.textContent = `a ${f.digit}`;
    fig.append(cv, cap);
    favBox.append(fig);
  }
  const kinds = [...new Set(FAVORITES[k].map((f) => f.digit))];
  need("#fav-note").textContent = state.net === "blank"
    ? `These are the trained filter ${k + 1}'s favorite spots; the untrained filter's numbers above are random.`
    : `Its 8 brightest squares in all ${SCORE.train.n.toLocaleString("en-US")} lessons (one per picture) were in ${kinds.length} different digits: ${kinds.join(", ")}.`;
}

function renderCover(img, digit, plain, seen) {
  $$('input[name="fill"]').forEach((el) => { el.checked = el.value === state.fill; });
  need("#uncover").disabled = !state.at;
  need("#sweep-on").checked = state.sweep;
  const read = need("#cover-read");
  if (!state.at) read.textContent = "No cover yet. Tap the digit (or focus it and use the arrow keys and Enter).";
  else {
    const other = look(netNow(), cover(img, state.at[0], state.at[1], state.fill === "ink" ? 0 : 1)).guess;
    read.textContent = `Covered with ${state.fill} at row ${state.at[0] + 1}, column ${state.at[1] + 1}: it reads ${seen.guess} (uncovered: ${plain.guess}). With ${state.fill === "ink" ? "paper" : "ink"} there instead: ${other}.`;
  }
  const box = need("#sweepbox");
  box.hidden = !state.sweep;
  if (!state.sweep) return;
  // the sweep: the share of the right digit (or of its uncovered answer, for a drawing) at every spot
  const target = digit ?? plain.guess;
  const s = sweep(netNow(), img, target, state.fill === "ink" ? 1 : 0);
  const base = plain.shares[target];
  const drop = s.share.flat().map((x) => base - x);
  const big = Math.max(0.05, ...drop.map(Math.abs));
  // drawn on the digit's own 20 x 20 grid: each cover's fall sits on the square nearest its middle
  // (the tapped square, when you tap), so the sweep lines up with the digit beside it
  const heat = new Float64Array(SIZE * SIZE).fill(NaN);
  drop.forEach((d, i) => { heat[(Math.floor(i / s.spots) + 1) * SIZE + (i % s.spots) + 1] = d; });
  paintGrid(need("#sweep"), gridOf(SIZE, SIZE, heat), { cell: 7, signed: true, max: big, lines: false });
  let worst = 0;
  drop.forEach((d, i) => { if (d > drop[worst]) worst = i; });
  const wr = Math.floor(worst / s.spots), wc = worst % s.spots;
  const flips = s.answer.flat().filter((a) => a !== plain.guess).length;
  need("#sweep-note").textContent = `Tracking the share of ${digit === null ? `${target} (its answer for your drawing)` : target}. Each square is one position of the whole cover: how much that share fell with the cover centered there, as near as a 4-by-4 cover can be (warm: fell; cool: rose; plain: the cover can't center there). Biggest fall: the cover over rows ${wr + 1} to ${wr + 4} and columns ${wc + 1} to ${wc + 4}, from ${pct(base)} to ${pct(s.share[wr][wc])}. The answer changed at ${flips} of the ${s.spots * s.spots} spots.`;
}

// ---------- the plain verdict for a cover (24 Dec) ----------
// Practical: from the same answers judge() saw (rules.js earns()), one sentence: what the cover found,
// or what it didn't change. Philosophical: a cover that changes nothing is a result too ("that spot
// didn't matter to it"); saying so turns a silent miss into the next thing to try.
const NAME = Object.fromEntries(PARTS.map((x) => [x.key, x.name]));
const NEXT = { mind: "Change its mind", fix: "Fix a misread", fill: "Paper or ink?" };
function andNext() {
  const got = doneCount(state.progress), k = PARTS.find((x) => !state.progress[x.key])?.key;
  return `${got} of ${PARTS.length} found.${k ? ` Next: ${NEXT[k]}.` : ""}`;
}
function coverVerdict() {
  const p = state.progress, t = state.last, got = `${doneCount(p)} of ${PARTS.length} found.`;
  if (state.freshAll.length) return `\u2713 ${state.freshAll.map((k) => NAME[k]).join(", and ")}! ${andNext()}`;
  if (!state.at || !t) return `Tap the digit to put a cover on it. ${got}`;
  if (state.net !== "trained") return `Covers on the network before its lessons don't count: switch to Trained. ${got}`;
  const again = earns(t);
  if (again.length) return `${again.map((k) => NAME[k]).join(" and ")} again: you have ${again.length > 1 ? "those" : "that one"}. ${andNext()}`;
  const now = t.fill === "ink" ? t.ink : t.paper;
  const both = !p.fill && t.paper === t.ink; // say the paper-or-ink part too, while it's still to find
  const what = t.digit === null ? `A drawing counts only for Paper or ink?: here both read ${t.paper}.`
    : t.plain === t.digit ? `Still a ${now}${both ? ", with paper or ink" : ""}: that spot didn't change its mind.`
    : `Still reads ${now}, not ${t.digit}${both ? ", with paper or ink" : ""}: no fix there.`;
  return `${what} ${got}`;
}

function card({ mode, step }) {
  if (state.fresh) {
    const words = {
      mind: "Changed its mind! One cover, and a digit it read right reads as something else. That spot mattered to it, or the cover made a pattern it never practiced on, or the picture really looks like another digit now. The test alone can't say which.",
      fix: "A cover that fixed it! Hiding part of a misread digit brought back the right answer. Would you still call the covered picture that digit? Maybe the trouble was in that part, as far as this network is concerned.",
      fill: "Paper and ink disagree here! Same spot, different filling, different answer. What “cover it up” means is a choice, and it changes the result.",
    };
    // one cover can earn two parts (the audit caught the card naming only one): name the rest too
    const more = state.freshAll.slice(1).map((k) => NAME[k]);
    return { face: "blep", say: words[state.fresh] + (more.length ? ` And that cover found ${more.join(" and ")} too!` : "") };
  }
  if (mode === "free") return { say: doneCount(state.progress) === PARTS.length ? "All three! Try the sweep on your own drawing, then on the network before its lessons." : "Everything's on the bench. Pick or draw a digit, look at the maps, and try the cover." };
  return {};
}

function saveProgress() {
  const p = state.progress;
  tour.save({ parts: p, ...(doneCount(p) === PARTS.length ? { solved: true } : {}) });
}
const announce = (t) => { need("#announce").textContent = t; };

// ---------- the learner's moves ----------
function placeCover(r, c) {
  state.at = [Math.max(0, Math.min(SIZE - COVER, r)), Math.max(0, Math.min(SIZE - COVER, c))];
  state.cursor = state.at.slice();
  state.own = true;
  const { img, digit } = current();
  const net = netNow();
  const t = {
    own: true, net: state.net, covered: true, digit, fill: state.fill,
    plain: look(net, img).guess,
    paper: look(net, cover(img, state.at[0], state.at[1], 0)).guess,
    ink: look(net, cover(img, state.at[0], state.at[1], 1)).guess,
  };
  const fresh = judge(state.progress, t);
  state.fresh = fresh[0] ?? null;
  state.freshAll = fresh;
  state.last = t;
  if (fresh.length) saveProgress();
  tour.draw();
  announce(need("#cover-read").textContent);
}
function changed() { state.at = null; state.own = false; state.fresh = null; state.freshAll = []; state.last = null; }
function onPad(e) {
  if (e.type === "end" || e.type === "undo" || e.type === "clear") {
    state.drawn = pad.strokes.length ? drawingToCard() : null;
    changed();
  }
  if (e.type !== "move") tour.draw();
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.digit) { state.source = "example"; state.digit = set.digit[0]; state.pick = set.digit[1]; }
  if (set.misread !== undefined) { state.source = "misread"; state.misread = set.misread; }
  if (set.filter !== undefined) state.filter = set.filter;
  if (set.fill) state.fill = set.fill;
  if (set.net) state.net = set.net;
  if (set.sweep !== undefined) state.sweep = set.sweep;
  changed(); // no step places a cover
}

// ---------- wiring ----------
$$("[data-digit]").forEach((b) => b.addEventListener("click", () => { state.source = "example"; state.digit = +b.dataset.digit; state.pick = 0; changed(); tour.draw(); }));
need("#another").addEventListener("click", () => { if (state.source !== "example") state.source = "example"; else state.pick += 1; changed(); tour.draw(); });
need("#pick-misread").addEventListener("click", () => { if (state.source === "misread") state.misread += 1; state.source = "misread"; changed(); tour.draw(); });
need("#pick-draw").addEventListener("click", () => { state.source = "drawing"; changed(); tour.draw(); });
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; tour.draw(); }));
need("#clear").addEventListener("click", () => pad.clear());
$$("[data-filter]").forEach((b) => b.addEventListener("click", () => { state.filter = +b.dataset.filter; state.fresh = null; tour.draw(); }));
mapCanvases.forEach((cv, k) => cv.closest("button").addEventListener("click", () => { state.filter = k; state.fresh = null; tour.draw(); }));
$$('input[name="fill"]').forEach((el) => el.addEventListener("change", () => {
  state.fill = el.value;
  if (state.at && state.own) placeCover(...state.at); else { state.fresh = null; tour.draw(); }
}));
$$('input[name="net"]').forEach((el) => el.addEventListener("change", () => {
  state.net = el.value; state.fresh = null; state.freshAll = [];
  if (state.at && state.own) placeCover(...state.at); else tour.draw(); // the cover on show, judged on this network
}));
need("#uncover").addEventListener("click", () => { changed(); tour.draw(); announce("Cover removed."); });
need("#sweep-on").addEventListener("change", (e) => { state.sweep = e.target.checked; state.fresh = null; tour.draw(); });
digitCanvas.addEventListener("click", (e) => {
  const rect = digitCanvas.getBoundingClientRect();
  const c = Math.floor(((e.clientX - rect.left) / rect.width) * SIZE), r = Math.floor(((e.clientY - rect.top) / rect.height) * SIZE);
  placeCover(r - 1, c - 1); // the tapped square sits near the cover's middle
});
digitCanvas.addEventListener("keydown", (e) => {
  const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
  if (moves[e.key]) {
    e.preventDefault();
    const [dr, dc] = moves[e.key];
    const [r, c] = state.at ?? state.cursor;
    if (state.at) placeCover(r + dr, c + dc);
    else { state.cursor = [Math.max(0, Math.min(SIZE - COVER, r + dr)), Math.max(0, Math.min(SIZE - COVER, c + dc))]; tour.draw(); }
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (state.at) { changed(); tour.draw(); announce("Cover removed."); } else placeCover(...state.cursor);
  } else if (e.key === "Escape" && state.at) { changed(); tour.draw(); announce("Cover removed."); }
});
digitCanvas.addEventListener("focus", () => tour.draw());
digitCanvas.addEventListener("blur", () => tour.draw());

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.parts) for (const p of PARTS) if (saved.parts[p.key] === true) state.progress[p.key] = true;
tour.start();
// for the play-through script and the curious: the bench's state, and every cover's answers for
// the digit on show (read-only)
window.__featureMaps = { state, EXAMPLES, MISREADS, spots: () => { const { img, digit } = current(); return coverTests(img, digit ?? 0); } };
