// toy.js · the bench for "Padding and Strides": settings in, a window that jumps, a map of some size.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews): squares never looked at are hatched in every view, not just "how
//   often", so holes in the middle (a step wider than the window) show too; the readout names
//   the top-left and bottom-right corners; leftover room is just "left over".
//
// Practical: four settings (picture width n, window width k, padding p, step s) drive size.js, the
// file the page shows. The picture canvas draws the padded picture (pretend paper dotted, squares
// the window never reaches hatched) with the window on it; the map canvas fills in as the window
// slides. The map and its count wait for Slide after every change, so the learner can predict
// first. In a challenge round the settings lock, the learner types a width, and "Slide to check"
// judges it (world.js) before the map is shown. Both canvases share one square size, worked out
// from the room on screen, so the map is never drawn bigger than it is.
//
// Philosophical: the map's size is a promise made before the slide. The bench keeps the answer
// out of sight until the learner has made theirs, then shows the window keeping it, spot by spot.

import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { visits } from "../../widgets/pixels/conv.js";
import { createTour } from "../../lib/tour.js";
import { mapSize, slide } from "./size.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { N, KS, PS, SS, ROUNDS, picture, explain, tryOf, judge, newProgress, doneCount, nextRound } from "./world.js";

const KEY = "trcl-toys:stride";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ORANGE = "#cf690f";
const times = (x) => `${x} ${x === 1 ? "time" : "times"}`;

const state = {
  n: 8, k: 3, p: 0, s: 1,
  visits: false,
  slid: false,          // has the map for these settings been shown?
  revealed: 0,          // map squares showing (fewer while sliding)
  spot: 0,              // which spot the window is on (reading order)
  round: null,          // the challenge round being played, or null
  verdict: null,        // { result, guess, size } after "Slide to check"
  fresh: null,          // "right" just now, for Siggy's card
  progress: newProgress(),
};

const bench = need("[data-bench]");
const picCanvas = need("#pic"), mapCanvas = need("#map");
const settings = () => ({ n: state.n, k: state.k, p: state.p, s: state.s });

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });

  const { n, k, p, s } = state;
  const P = n + 2 * p, O = mapSize(n, k, p, s);
  const pic = picture(n);
  const map = slide(pic, k, p, s);
  const ex = explain(settings());
  const reach = ex.spots[ex.spots.length - 1] + k; // padded squares the window ever covers, per row

  // one square size for both canvases: room for the padded picture and a map as wide (the most
  // a map can be), so a hidden map's space never gives its size away
  const pair = need(".cv2-pair");
  const room = Math.max(120, pair.clientWidth - 40);
  let px = Math.floor(room / (2 * P));
  if (matchMedia("(max-width: 960px)").matches) px = Math.min(px, Math.floor((innerHeight * 0.27) / P));
  px = Math.max(7, Math.min(30, px));
  const W = px * P;

  // the picture, padded: ink, pretend paper (dots), squares never reached (hatched)
  const g = createGrid(P, P);
  g.v = new Float64Array(P * P);
  const vAll = visits(n, k, p, s);
  const vis = state.visits ? vAll : null;
  for (let r = 0; r < P; r++) for (let c = 0; c < P; c++) {
    const inside = r >= p && c >= p && r < p + n && c < p + n;
    g.v[r * P + c] = !inside ? NaN : vis ? vis.v[(r - p) * n + (c - p)] : pic[r - p][c - p];
  }
  const sp = state.slid ? state.spot : 0;
  const wy = ex.spots[Math.floor(sp / O)] ?? 0, wx = ex.spots[sp % O] ?? 0;
  paintGrid(picCanvas, g, {
    cell: px, max: vis ? k * k : 1, numbers: Boolean(vis) && px >= 16, format: String,
    // hatched: never under the window (past the last stop, or jumped over); dotted: pretend paper
    hatch: (c, r) => {
      const inside = r >= p && c >= p && r < p + n && c < p + n;
      if (!inside) return c >= reach || r >= reach ? "lines" : "dots";
      return vAll.v[(r - p) * n + (c - p)] === 0 ? "lines" : false;
    },
    outline: [{ c0: wx, r0: wy, c1: wx + k - 1, r1: wy + k - 1, color: ORANGE, width: Math.max(2, Math.round(px / 6)) }],
  });
  picCanvas.style.width = `${W}px`;
  picCanvas.setAttribute("aria-label", `The picture, ${n} by ${n} squares of Siggy's portrait${p ? `, with ${p} ${p === 1 ? "ring" : "rings"} of pretend paper around it (${P} by ${P} in all)` : ""}. The orange box is the ${k}-wide window.${state.visits ? " Each square shows how many times the window looks at it." : ""}`);
  need("#pic-cap").textContent = p ? `${n} × ${n}, padded to ${P} × ${P}` : `${n} × ${n}`;

  // the map: hidden (a box as big as the picture) until Slide
  const shownMap = state.slid;
  const mg = createGrid(O, O);
  mg.v = new Float64Array(O * O).fill(NaN);
  for (let i = 0; i < Math.min(state.revealed, O * O); i++) mg.v[i] = map[Math.floor(i / O)][i % O];
  paintGrid(mapCanvas, mg, {
    cell: px, max: k * k, numbers: px >= 18, format: String,
    outline: shownMap && state.revealed > 0 ? [{ c0: sp % O, r0: Math.floor(sp / O), c1: sp % O, r1: Math.floor(sp / O), color: ORANGE, width: Math.max(2, Math.round(px / 6)) }] : [],
  });
  mapCanvas.style.width = `${px * O}px`;
  mapCanvas.hidden = !shownMap;
  const hold = need("#map-hold");
  hold.hidden = shownMap;
  hold.style.width = `${W}px`; hold.style.height = `${W}px`;
  need("#map-cap").textContent = shownMap && !sliding ? `${O} × ${O}` : "? × ?";
  mapCanvas.setAttribute("aria-label", `The map, ${O} by ${O} squares. Each square is how much ink was under the window at one spot.`);

  // the controls
  const locked = state.round !== null;
  need("#n").value = String(n); need("#n-out").textContent = String(n);
  $$('input[name="k"]').forEach((el) => { el.checked = +el.value === k; });
  $$('input[name="p"]').forEach((el) => { el.checked = +el.value === p; });
  $$('input[name="s"]').forEach((el) => { el.checked = +el.value === s; });
  $$("[data-setting]").forEach((el) => { el.disabled = locked || sliding; });
  $$("[data-locked]").forEach((el) => { el.hidden = !locked; });
  need("#slide").hidden = locked;
  need("#slide").textContent = sliding ? "Finish" : "Slide";

  // counting the spots (after the slide, so it can't give the answer away first)
  const pos = ex.spots.map((x) => x + 1);
  need("#count-spots").textContent = shownMap
    ? `Across the ${p ? "padded " : ""}row of ${P}, the window's left edge starts at square ${pos.length > 1 ? `${pos.slice(0, -1).join(", ")} and ${pos[pos.length - 1]}` : pos[0]}: ${O} ${O === 1 ? "spot" : "spots"}.`
    : "Press Slide, then count the spots.";
  need("#count-rule").textContent = shownMap
    ? `Room to move: ${n}${p ? ` + 2 × ${p}` : ""} − ${k} = ${ex.room}. Whole steps of ${s} in ${ex.room}: ${ex.steps}${ex.left ? ` (${ex.left} left over)` : ""}. Plus the first spot: ${ex.steps} + 1 = ${O}. So the map is ${O} by ${O}.`
    : "";

  // how often each square is looked at
  need("#visits").checked = state.visits;
  const at = (r, c) => vAll.v[r * n + c];
  const mid = Math.floor(n / 2);
  const never = Array.from(vAll.v).filter((x) => x === 0).length;
  const tl = at(0, 0), br = at(n - 1, n - 1);
  need("#visits-read").textContent = `Top-left corner: looked at ${times(tl)}${br !== tl ? `; bottom-right corner: ${times(br)}` : ""}. A middle square: ${times(at(mid, mid))}. ${never ? `${never} ${never === 1 ? "square is" : "squares are"} never looked at (hatched).` : "Every square is looked at at least once."}`;

  // the challenge round
  const p2 = state.progress;
  if (locked) {
    const r = ROUNDS[state.round];
    need("#round-name").textContent = `Round ${state.round + 1} of ${ROUNDS.length}: ${r.name}`;
    need("#round-setting").textContent = `A picture ${n} wide, a window ${k} wide, ${p ? `${p} ${p === 1 ? "ring" : "rings"} of padding` : "no padding"}, steps of ${s}. How wide will the map be?`;
  }
  $$("[data-in-round]").forEach((el) => { el.hidden = !locked; });
  $$("[data-no-round]").forEach((el) => { el.hidden = locked; });
  need("#check").disabled = !locked || sliding || Boolean(state.verdict);
  need("#guess").disabled = !locked || sliding || Boolean(state.verdict);
  const v = state.verdict;
  need("#round-result").textContent = !v || sliding ? ""
    : v.result === "right" || v.result === "again" ? `Right! The window stopped at ${v.size} spots across, so the map is ${v.size} wide.${v.result === "again" ? " (You'd already ticked this round.)" : ""}`
    : `It came out ${v.size} wide, not ${v.guess}. ${v.why}`;
  need("#round-result").dataset.right = String(Boolean(v && v.result !== "wrong"));
  need("#another").hidden = !v || sliding || v.result !== "wrong";
  const nr = nextRound(p2, state.round ?? -1);
  need("#next-round").hidden = !v || sliding || v.result === "wrong" || nr === null;
  need("#start-round").textContent = nr === null ? "Play a round again" : `Play round ${nr + 1}`;

  // the tracker and the rows below
  $$("[data-round-chip]").forEach((el) => {
    const i = +el.dataset.roundChip;
    el.dataset.found = String(p2.done[i]);
    el.setAttribute("aria-label", `Round ${i + 1}${p2.done[i] ? ": predicted right" : ": not yet"}`);
  });
  const got = doneCount(p2);
  need("#goal-count").textContent = `${got} of ${ROUNDS.length}`;
  $$("[data-round-row]").forEach((row) => {
    const i = +row.dataset.roundRow;
    row.dataset.right = String(p2.done[i]);
    $("[data-check]", row).textContent = p2.done[i] ? "\u2713" : "\u00b7";
    $("[data-check]", row).setAttribute("aria-label", p2.done[i] ? "predicted right" : "not yet");
  });
  const all = got === ROUNDS.length;
  need("#challenge-status").textContent = all ? "All five predicted. Siggy is taking notes: you can size a map before it exists." : `${got} of ${ROUNDS.length} predicted so far.`;
  bench.dataset.solved = String(all);
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "predict") return {};
  if (state.fresh === "right") return { face: "blep", say: doneCount(state.progress) === ROUNDS.length ? "All five! You worked out every map before it was made. That's the size rule, and now it's yours." : "Right before it slid! That's one more round ticked. Ready for the next?" };
  if (state.verdict?.result === "wrong" && !sliding) return { face: "puzzled", say: "Not that time. Look at the count under the result, then try another like it: new numbers, same idea." };
  if (mode === "free") return { say: "All the settings are yours. Change one, guess the map, press Slide. The rounds are in the Predict box when you want them." };
  return {};
}

function saveProgress() {
  const p = state.progress;
  tour.save({ rounds: p.done, tries: p.tries, ...(doneCount(p) === ROUNDS.length ? { solved: true } : {}) });
}

// ---------- sliding ----------
let sliding = false, raf = 0, onDone = null;
function startSlide(then = null) {
  if (sliding) { finishSlide(); return; }
  const O = mapSize(state.n, state.k, state.p, state.s);
  state.slid = true;
  onDone = then;
  if (reducedMotion) { state.revealed = O * O; state.spot = O * O - 1; finishSlide(); return; }
  sliding = true;
  state.revealed = 0;
  const per = Math.max(55, Math.min(320, 2600 / (O * O))), t0 = performance.now();
  const tick = (t) => {
    const k = Math.min(O * O, Math.floor((t - t0) / per) + 1);
    state.revealed = k; state.spot = k - 1;
    tour.draw();
    if (k < O * O && sliding) raf = requestAnimationFrame(tick); else finishSlide();
  };
  raf = requestAnimationFrame(tick);
}
function finishSlide() {
  cancelAnimationFrame(raf);
  sliding = false;
  const O = mapSize(state.n, state.k, state.p, state.s);
  state.revealed = O * O; state.spot = O * O - 1;
  const then = onDone; onDone = null;
  if (then) then();
  tour.draw();
  if (!then) need("#announce").textContent = `The map is ${O} by ${O}. ${need("#count-rule").textContent}`;
}

// ---------- changes ----------
function change(patch) {
  Object.assign(state, patch);
  state.slid = false; state.revealed = 0; state.spot = 0;
  state.fresh = null;
  tour.draw();
}
function startRound(i) {
  state.round = i;
  const x = tryOf(i, state.progress.tries[i]);
  Object.assign(state, x, { visits: false, slid: false, revealed: 0, spot: 0, verdict: null, fresh: null });
  need("#guess").value = "";
}
function endRound() { state.round = null; state.verdict = null; }
function check() {
  if (state.round === null || state.verdict || sliding) return;
  const raw = need("#guess").value.trim();
  const guess = Number(raw);
  if (!raw || !Number.isInteger(guess) || guess < 1) {
    need("#round-result").textContent = "Type a whole number first: how many squares wide will the map be?";
    return;
  }
  const x = settings(), ex = explain(x);
  const result = judge(state.progress, state.round, guess, !state.slid);
  if (!result) return;
  state.verdict = {
    result, guess, size: ex.size,
    why: `Room to move: ${x.n}${x.p ? ` + 2 × ${x.p}` : ""} − ${x.k} = ${ex.room}. Whole steps of ${x.s} in ${ex.room}: ${ex.steps}${ex.left ? ` (${ex.left} left over)` : ""}. Plus the first spot: ${ex.steps + 1}.`,
  };
  if (result === "right") saveProgress();
  if (result === "wrong") saveProgress(); // the next try's numbers are new, even after a reload
  startSlide(() => {
    state.fresh = result === "right" ? "right" : null;
    need("#announce").textContent = need("#round-result").textContent || (result === "wrong" ? `It came out ${ex.size} wide.` : `Right: ${ex.size} wide.`);
  });
  tour.draw();
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (sliding) { cancelAnimationFrame(raf); sliding = false; onDone = null; }
  endRound();
  for (const key of ["n", "k", "p", "s", "visits"]) if (set[key] !== undefined) state[key] = set[key];
  if (set.round !== undefined) startRound(nextRound(state.progress, set.round - 1) ?? set.round);
  state.slid = false; state.revealed = 0; state.spot = 0; state.fresh = null;
}

// ---------- wiring ----------
need("#slide").addEventListener("click", () => startSlide());
need("#n").addEventListener("input", (e) => change({ n: +e.target.value }));
for (const name of ["k", "p", "s"]) $$(`input[name="${name}"]`).forEach((el) => el.addEventListener("change", () => change({ [name]: +el.value })));
need("#visits").addEventListener("change", (e) => { state.visits = e.target.checked; tour.draw(); });
need("#check").addEventListener("click", check);
need("#guess").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } });
need("#another").addEventListener("click", () => { startRound(state.round); tour.draw(); need("#guess").focus(); });
need("#next-round").addEventListener("click", () => { const i = nextRound(state.progress, state.round ?? -1); if (i !== null) startRound(i); tour.draw(); need("#guess").focus(); });
need("#start-round").addEventListener("click", () => { startRound(nextRound(state.progress) ?? 0); tour.draw(); need("#guess").focus(); });
need("#leave").addEventListener("click", () => { endRound(); change({}); });
$$("[data-play]").forEach((b) => b.addEventListener("click", () => {
  if (tour.mode === "tour" && tour.step.id !== "predict") tour.leave();
  startRound(+b.dataset.play);
  tour.draw();
  bench.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  need("#guess").focus({ preventScroll: true });
}));
addEventListener("resize", () => tour.draw());

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (Array.isArray(saved.rounds) && saved.rounds.length === ROUNDS.length) state.progress.done = saved.rounds.map(Boolean);
if (Array.isArray(saved.tries) && saved.tries.length === ROUNDS.length) state.progress.tries = saved.tries.map((t) => (Number.isInteger(t) && t >= 0 ? t : 0));
tour.start();
