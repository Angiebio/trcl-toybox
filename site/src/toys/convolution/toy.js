// toy.js · the bench for "Sliding Filters": a picture in, a filter's map out.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words, after every change. Angie's
//   14-year-old "can't tell when I've won"; here a miss said nothing near the thumb. The verdict
//   line under the strip says finder or not and why; #challenge-status, mirrored in the stage on
//   the new Your turn step, adds the count, the next finder, and when a drawer filter can't count.)
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews): the test squares' results sit in a strip right above the filter's
//   numbers, so every change shows its verdict where the learner's thumb is; 0 is "blank", not
//   "dark" (ink is the dark thing here).
//
// Practical: the picture is a pad (widgets/pixels/pad.js, 16 × 16, a thin hard pen so every
// square is 0 or 1). Every change runs filter.js, the file the page shows, and repaints: the map
// (signed: orange above 0, lilac below), the window on the picture and its square on the map,
// one spot's nine products and their sum, the three test squares, the tracker. "Slide" builds
// the map square by square (at once if the learner prefers reduced motion); after that the map
// follows every change live. Credit (world.js judge) needs a filter the learner changed since
// the last preset, and progress is kept on this device through lib/tour.js.
//
// Philosophical: the map should never be a black box. Any square of it can be tapped, and the
// nine little multiplications that made it are right there, in numbers a kid can check.

import { createPad } from "../../widgets/pixels/pad.js";
import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid, toRows } from "../../widgets/pixels/grid.js";
import { reach, kernelOf } from "../../widgets/pixels/conv.js";
import { createTour } from "../../lib/tour.js";
import { slide, oneSpot } from "./filter.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { SIGGY, SIZE, K, RANGE, FILTERS, PROBES, copyRows, testSquares, finds, judge, newProgress, foundCount, CHALLENGE } from "./world.js";

const KEY = "trcl-toys:convolution";
const M = SIZE - K + 1; // the map's width: 14
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const signed = (x) => (x < 0 ? `\u2212${-x}` : String(x));
const PLACES = ["top-left", "top", "top-right", "left", "middle", "right", "bottom-left", "bottom", "bottom-right"];
const ORANGE = "#cf690f", PURPLE = "#4a0873";

const state = {
  filter: copyRows(FILTERS.copy.rows),
  mine: false,        // has the learner changed a number since the last preset?
  slid: true,         // has the map been built? (step 1 starts it empty)
  revealed: M * M,    // how many map squares are showing (fewer while sliding)
  spot: [0, 0],       // the map square shown up close: [row, col]
  fresh: null,        // a finder found just now, for Siggy's card
  drawer: false,      // is the filter one just loaded from Siggy's drawer? (it can't count)
  progress: newProgress(),
};

// ---------- the pieces ----------
const bench = need("[data-bench]");
let quiet = false; // true while a tour step's presets are being applied
const pad = createPad(need("#pad"), {
  cols: SIZE, rows: SIZE, pen: { radius: 0.55, soft: 0 }, eraser: { radius: 0.9, soft: 0 }, cursor: 0,
  onInput: (e) => { if (!quiet) onPad(e); },
});
const mapCanvas = need("#map");

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  // Free play always has a built map: someone who skips the tour shouldn't meet an empty one.
  if (tour.mode === "free" && !state.slid) { state.slid = true; state.revealed = M * M; }
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  $$("[data-show]").forEach((el) => { el.hidden = !show.includes(el.dataset.show); });

  const picture = toRows(pad.grid);
  const map = slide(picture, state.filter);
  const [lo, hi] = reach(kernelOf(state.filter));
  const scale = Math.max(-lo, hi, 1);

  // the map, up to the squares built so far
  const shown = createGrid(M, M);
  shown.v = new Float64Array(M * M).fill(NaN);
  const n = state.slid ? state.revealed : 0;
  for (let i = 0; i < Math.min(n, M * M); i++) shown.v[i] = map[Math.floor(i / M)][i % M];
  const [sr, sc] = state.spot;
  paintGrid(mapCanvas, shown, {
    signed: true, max: scale, cell: 24,
    outline: state.slid ? [{ c0: sc, r0: sr, c1: sc, r1: sr, color: ORANGE, width: 3 }] : [],
  });
  pad.box({ c0: sc, r0: sr, c1: sc + K - 1, r1: sr + K - 1 }, { color: ORANGE, dash: null, width: 3 });
  need("#map-empty").hidden = state.slid;
  need("#slide").textContent = sliding ? "Finish" : state.slid ? "Slide again" : "Slide";

  // one spot, up close: nine products and the sum
  const total = oneSpot(picture, state.filter, sr, sc);
  const cells = $$("[data-p]");
  const nonzero = [];
  cells.forEach((el, k) => {
    const i = Math.floor(k / 3), j = k % 3;
    const ink = picture[sr + i][sc + j], w = state.filter[i][j], prod = ink * w;
    el.querySelector("[data-ink]").textContent = String(ink);
    el.querySelector("[data-wt]").textContent = signed(w);
    el.querySelector("[data-prod]").textContent = signed(prod);
    el.dataset.sign = prod > 0 ? "pos" : prod < 0 ? "neg" : "zero";
    if (prod !== 0) nonzero.push(prod);
  });
  need("#spot-where").textContent = `Row ${sr + 1}, column ${sc + 1} of the map. Its window covers rows ${sr + 1} to ${sr + K} and columns ${sc + 1} to ${sc + K} of the picture.`;
  need("#spot-sum").textContent = nonzero.length
    ? `${nonzero.map((x, i) => (i === 0 ? signed(x) : x < 0 ? `\u2212 ${-x}` : `+ ${x}`)).join(" ")} = ${signed(total)}`
    : `Every product is 0, so the sum is 0.`;
  need("#spot-total").textContent = signed(total);
  need("#spot-total").dataset.sign = total > 0 ? "pos" : total < 0 ? "neg" : "zero";

  // the filter editor
  $$("[data-w]").forEach((el) => {
    const [i, j] = el.dataset.w.split(",").map(Number);
    const w = state.filter[i][j];
    el.textContent = signed(w);
    el.closest(".cv-w").dataset.sign = w > 0 ? "pos" : w < 0 ? "neg" : "zero";
  });
  $$("[data-dec]").forEach((b) => { const [i, j] = b.dataset.dec.split(",").map(Number); b.disabled = state.filter[i][j] <= RANGE.min; });
  $$("[data-inc]").forEach((b) => { const [i, j] = b.dataset.inc.split(",").map(Number); b.disabled = state.filter[i][j] >= RANGE.max; });
  const sum = state.filter.flat().reduce((a, b) => a + b, 0);
  need("#filter-sum").textContent = `Its nine numbers add up to ${signed(sum)}.`;
  need("#scale").textContent = `Full orange means ${signed(hi)}, the most this filter can say; full lilac means ${signed(lo)}, the least.`;

  // the three test squares
  const t = testSquares(state.filter);
  const f = finds(state.filter);
  for (const p of PROBES) {
    const pic = createGrid(6, 6); pic.v.set(p.rows.flat());
    paintGrid($(`[data-probe-pic="${p.key}"]`), pic, { cell: 12 });
    const pm = createGrid(4, 4); pm.v = Float64Array.from(slide(p.rows, state.filter).flat());
    paintGrid($(`[data-probe-map="${p.key}"]`), pm, { signed: true, max: scale, cell: 18 });
    const out = $(`[data-probe-val="${p.key}"]`);
    out.textContent = t[p.key] === 0 ? "0: blank" : `${signed(t[p.key])}: lit`;
    out.dataset.lit = String(t[p.key] !== 0);
  }
  // the same three results, in one line right above the filter's numbers
  $$("[data-strip]").forEach((el) => {
    const v = t[el.dataset.strip];
    el.textContent = signed(v);
    el.dataset.lit = String(v !== 0);
  });
  // Finder or not, and why, from the same three test squares world.js judges (24 Dec: said plainly).
  const why = t.flat !== 0 ? `it says ${signed(t.flat)} on flat ink, and a finder says 0 there`
    : t.updown !== 0 && t.side !== 0 ? "it lights up on both lines, and a finder lights up on one"
    : "it's blank on every test square, and a finder lights up on one line";
  const verdict = need("#verdict");
  verdict.textContent = f.updown ? "\u2713 This filter is an up-and-down finder."
    : f.side ? "\u2713 This filter is a side-to-side finder."
    : `\u2717 Not a finder yet: ${why}.`;
  verdict.dataset.right = String(f.updown || f.side);

  // the tracker and the challenge rows
  const p = state.progress;
  $$("[data-find]").forEach((el) => {
    const k = el.dataset.find;
    el.dataset.found = String(Boolean(p[k]));
    el.setAttribute("aria-label", `${el.dataset.name}${p[k] ? ": found" : ": not yet"}`);
  });
  const got = foundCount(p);
  need("#goal-count").textContent = `${got} of ${CHALLENGE.length}`;
  $$("[data-find-row]").forEach((row) => {
    const k = row.dataset.findRow;
    row.dataset.right = String(Boolean(p[k]));
    $("[data-check]", row).textContent = p[k] ? "\u2713" : "\u00b7";
    $("[data-check]", row).setAttribute("aria-label", p[k] ? "found" : "not yet");
    $("[data-yours]", row).textContent = p[k] ? `Your filter: ${p[k].map((r) => r.map(signed).join(" ")).join(" / ")}` : "not found yet";
  });
  const all = got === CHALLENGE.length;
  const other = CHALLENGE.find((c) => !p[c.key]);
  const nextBit = other ? ` Next: ${other.key === "updown" ? "up-and-down" : "side-to-side"}.` : "";
  const short = t.flat !== 0 ? `it says ${signed(t.flat)} on flat ink (a finder says 0)` : t.updown !== 0 && t.side !== 0 ? "it lights up on both lines" : "it's blank on every test square";
  need("#challenge-status").textContent = all ? "Both found. Siggy is impressed: you built the first layer of a network that sees, by hand."
    : state.fresh ? `\u2713 ${CHALLENGE.find((c) => c.key === state.fresh).name}! ${got} of ${CHALLENGE.length} found.${nextBit}`
    : state.drawer ? `Siggy's drawer filters don't count: change a number. ${got} of ${CHALLENGE.length} found.`
    : !state.mine ? `Change a number to make a finder. ${got} of ${CHALLENGE.length} found.${nextBit}`
    : f.updown || f.side ? `${f.updown ? "Up-and-down" : "Side-to-side"} again: you have that one. ${got} of ${CHALLENGE.length} found.${nextBit}`
    : `Not yet: ${short}. ${got} of ${CHALLENGE.length} found.`;
  bench.dataset.solved = String(all);
  $$("[data-tool]").forEach((el) => { el.checked = el.value === pad.mode; });
}

// Siggy's face and words where they depend on what the learner just did.
function card({ mode, step }) {
  const playing = mode === "free" || ["updown", "whiskers", "draw", "challenge"].includes(step.id);
  if (!playing) return {};
  if (state.fresh === "updown") return { face: "blep", say: "That's it! It lights up on the up-and-down line and says exactly 0 on the other two. Now look at my map: the sides of my head light up, and out along my whiskers it says 0.", note: "" };
  if (state.fresh === "side") return { face: "blep", say: "Whiskers found! It lights up on the side-to-side line and says exactly 0 on the other two. On my map, my whiskers light up, and along the sides of my head it says 0.", note: "" };
  if (mode === "free") {
    const all = foundCount(state.progress) === CHALLENGE.length;
    return { say: all ? "Both finders found! Try a slant finder for my ears, or draw something new and see what your filters make of it." : "All of it's yours: draw on the picture, change the filter, tap any square of the map. The test squares and the tracker keep count." };
  }
  return {};
}

function saveProgress() {
  const p = state.progress;
  tour.save({ found: p, ...(foundCount(p) === CHALLENGE.length ? { solved: true } : {}) });
}

// ---------- sliding: the map, square by square ----------
let sliding = false, raf = 0;
function startSlide() {
  if (sliding) { finishSlide(); return; }
  state.slid = true;
  if (reducedMotion) { state.revealed = M * M; state.spot = [M - 1, M - 1]; tour.draw(); return; }
  sliding = true;
  const t0 = performance.now(), ms = 3600;
  const tick = (t) => {
    const k = Math.min(M * M, Math.floor(((t - t0) / ms) * M * M) + 1);
    state.revealed = k;
    state.spot = [Math.floor((k - 1) / M), (k - 1) % M];
    tour.draw();
    if (k < M * M && sliding) raf = requestAnimationFrame(tick); else finishSlide();
  };
  state.revealed = 0;
  raf = requestAnimationFrame(tick);
}
function finishSlide() {
  cancelAnimationFrame(raf);
  sliding = false;
  state.revealed = M * M;
  tour.draw();
  need("#announce").textContent = "The map is built: 14 by 14 squares, one for every spot the filter fits.";
}

// ---------- the learner's changes ----------
function edited() {
  state.mine = true;
  state.drawer = false;
  const fresh = judge(state.progress, state.filter, state.mine);
  state.fresh = fresh[0] ?? null;
  if (fresh.length) {
    saveProgress();
    need("#announce").textContent = fresh.map((k) => `${CHALLENGE.find((c) => c.key === k).name} found.`).join(" ");
  }
  tour.draw();
}
function onPad(e) {
  if (e.type === "end" || e.type === "clear" || e.type === "undo" || e.type === "load" || e.type === "move") tour.draw();
}
function setSpot(r, c, say = false) {
  state.spot = [Math.max(0, Math.min(M - 1, r)), Math.max(0, Math.min(M - 1, c))];
  tour.draw();
  if (say) need("#announce").textContent = `Map row ${state.spot[0] + 1}, column ${state.spot[1] + 1}: ${need("#spot-sum").textContent}`;
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  quiet = true;
  if (sliding) { cancelAnimationFrame(raf); sliding = false; }
  if (set.picture === "siggy") pad.load(SIGGY());
  if (set.filter) { state.filter = copyRows(FILTERS[set.filter].rows); state.mine = false; }
  if (set.slid !== undefined) state.slid = set.slid;
  state.revealed = M * M;
  if (set.spot) state.spot = set.spot.slice();
  state.fresh = null;
  state.drawer = false;
  quiet = false;
}

// ---------- wiring ----------
need("#slide").addEventListener("click", startSlide);
$$("[data-tool]").forEach((el) => el.addEventListener("change", () => { pad.mode = el.value; tour.draw(); }));
need("#undo").addEventListener("click", () => pad.undo());
need("#clear").addEventListener("click", () => pad.clear());
need("#siggy").addEventListener("click", () => pad.load(SIGGY()));
const bump = (attr, d) => $$(`[${attr}]`).forEach((b) => b.addEventListener("click", () => {
  const [i, j] = b.getAttribute(attr).split(",").map(Number);
  const v = Math.max(RANGE.min, Math.min(RANGE.max, state.filter[i][j] + d));
  if (v === state.filter[i][j]) return;
  state.filter[i][j] = v;
  need("#announce").textContent = `The ${PLACES[i * 3 + j]} number is now ${signed(v)}.`;
  edited();
}));
bump("data-dec", -1);
bump("data-inc", +1);
$$("[data-preset]").forEach((b) => b.addEventListener("click", () => {
  state.filter = copyRows(FILTERS[b.dataset.preset].rows);
  state.mine = false; // a drawer filter is Siggy's, not the learner's
  state.fresh = null;
  state.drawer = true;
  tour.draw();
  need("#announce").textContent = `The ${FILTERS[b.dataset.preset].name} filter is loaded.`;
}));
mapCanvas.addEventListener("click", (e) => {
  const rect = mapCanvas.getBoundingClientRect();
  if (!state.slid) return;
  setSpot(Math.floor(((e.clientY - rect.top) / rect.height) * M), Math.floor(((e.clientX - rect.left) / rect.width) * M));
});
mapCanvas.addEventListener("keydown", (e) => {
  const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
  if (!moves[e.key] || !state.slid) return;
  e.preventDefault();
  setSpot(state.spot[0] + moves[e.key][0], state.spot[1] + moves[e.key][1], true);
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
// bring back the finders from an earlier visit
const saved = tour.load();
const okFilter = (f) => Array.isArray(f) && f.length === 3 && f.every((r) => Array.isArray(r) && r.length === 3 && r.every(Number.isInteger));
if (saved.found) for (const c of CHALLENGE) if (okFilter(saved.found[c.key]) && finds(saved.found[c.key])[c.key]) state.progress[c.key] = saved.found[c.key];
pad.load(SIGGY());
tour.start();
