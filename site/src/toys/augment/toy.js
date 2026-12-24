// toy.js · the bench for "Same Cat, New Angle": choose the changes, teach a reader, nudge the test.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: every Teach gets an answer. Angie's 14-year-old "can't
//   tell when I've won"; here a recipe that earned nothing never said so, and the card's verdict was
//   off screen. #challenge-status, mirrored in the stage on the new Your turn step, names the part a
//   recipe earned, or the line it missed and by how much.)
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
//   v0.2 (GPT's review): a share is "its biggest share", a score, not a promise; the grids' sums show
//   both of the challenge's numbers; "helped much more" rather than "exactly those".
//
// Practical: two 5 x 5 grids on the stage, the plain lessons' reader and the learner's recipe's,
// each square the share of 500 strangers' digits read right after a nudge of (dx, dy). Teaching
// runs in the browser (changes.js teach, then test), a slice at a time so the page stays live and
// the meter moves; results are kept per recipe and run, so going back to a recipe is instant. The
// plain reader of run 1 shows at once from survey.json, then is taught here too, and its live
// numbers replace the survey's. The panel holds the recipe toggles, one lesson and eight versions
// of it, a digit-by-digit table, and one test digit up close. Credit (score.js judge) needs a
// recipe the learner chose; progress is kept on this device.
//
// Philosophical: a learner should never wait without knowing why. The meter says which reader is
// studying and how far along it is, and the grid it's about to fill says "teaching" until then.

import { paintGrid } from "../../widgets/pixels/paint.js";
import { createGrid } from "../../widgets/pixels/grid.js";
import { look } from "../../widgets/pixels/cnn.js";
import { createTour } from "../../lib/tour.js";
import { SIZE, STEPS as LESSON_STEPS, teach, test, nudge } from "./changes.js";
import { summarize, floorPct, recipeKey, recipeName, KEYS, judge, newProgress, doneCount, PARTS, versions, swaps69, hurtMost, LINES } from "./score.js";
import { LESSONS, TEST, N, EACH, FIRST, lessonsOf, way, CHANGE_NAMES } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";

const KEY = "trcl-toys:augment";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const pause = () => new Promise((r) => setTimeout(r, 0));
const band = (right) => { const p = right / N; return p >= 0.9 ? 4 : p >= 0.8 ? 3 : p >= 0.6 ? 2 : p >= 0.4 ? 1 : 0; };

const state = {
  allowed: [],        // the changes the toggles show
  run: 1,
  own: false,         // did the learner choose this recipe (not a tour preset)?
  cell: [0, 0],       // the grid square shown up close, as [dx, dy]
  digit: 7, pick: 0,  // the lesson strip: which digit, which of its 20 lessons
  probe: 0,           // the up-close test digit (an index into TEST)
  busy: null,         // { label, step, of } while a reader studies
  fresh: null,        // a part of the challenge earned just now
  react: false,       // a result just arrived for the learner's recipe: Siggy comments
  progress: newProgress(),
};
// Results by `${recipe}|${run}`: { y (score.js summary), net (null until taught here) }.
const results = new Map();
results.set("none|1", { y: FIRST, net: null, survey: true });
let job = 0;

const bench = need("[data-bench]");
const gridEls = { plain: need("#grid-plain"), yours: need("#grid-yours") };

// ---------- teaching ----------
const keyOf = (allowed, run) => `${recipeKey(allowed)}|${run}`;
async function study(allowed, run, label, myJob) {
  const walk = teach(LESSONS, allowed, run);
  let r = walk.next();
  while (!r.done) {
    state.busy = { label, step: r.value.step, of: LESSON_STEPS, what: "studying" };
    paintBusy();
    await pause();
    if (myJob !== job) return null;
    r = walk.next();
  }
  const net = r.value;
  const t = test(net, TEST);
  let q = t.next();
  while (!q.done) {
    state.busy = { label, step: q.value.seen, of: N, what: "taking the test" };
    paintBusy();
    await pause();
    if (myJob !== job) return null;
    q = t.next();
  }
  const entry = { y: summarize(q.value), net };
  results.set(keyOf(allowed, run), entry);
  return entry;
}

async function teachNow({ fromLearner = true } = {}) {
  const myJob = ++job;
  const allowed = state.allowed.slice(), run = state.run;
  const plainKey = keyOf([], run), yourKey = keyOf(allowed, run);
  // the plain reader for this run comes first: the comparison needs it (a survey entry has no net)
  if (!results.get(plainKey)?.net) {
    const got = await study([], run, run === 1 ? "The plain reader" : `The plain reader (run ${run})`, myJob);
    if (!got) return;
  }
  if (!results.get(yourKey)?.net) {
    const got = await study(allowed, run, "Your recipe's reader", myJob);
    if (!got) return;
  }
  state.busy = null;
  if (fromLearner) settle();
  findProbe(false);
  tour.draw();
  announce(`${stageStatus()} ${summaryOf(results.get(yourKey).y)}`);
}

// A result for the recipe on show: tick any parts it earns, and let Siggy react.
function settle() {
  const yours = results.get(keyOf(state.allowed, state.run))?.y, plain = results.get(keyOf([], state.run))?.y;
  if (!yours || !plain) return;
  const fresh = judge(state.progress, { yours, plain, own: state.own });
  state.fresh = fresh[0] ?? null;
  state.react = state.own && recipeKey(state.allowed) !== "none";
  if (fresh.length) saveProgress();
}

// ---------- render ----------
const pct = (right, of = N) => floorPct(right, of);
function paintGridEl(el, y, picked) {
  if (!el.children.length) {
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const s = document.createElement("span");
      s.dataset.dx = dx; s.dataset.dy = dy;
      if (!dx && !dy) s.dataset.center = "true";
      el.append(s);
    }
  }
  [...el.children].forEach((s) => {
    const dx = +s.dataset.dx, dy = +s.dataset.dy;
    const right = y ? y.right[dy + 2][dx + 2] : null;
    s.textContent = y ? pct(right) : "";
    s.dataset.band = y ? band(right) : "";
    s.dataset.picked = String(dx === picked[0] && dy === picked[1]);
  });
}
const summaryOf = (y) =>
  `As written: ${y.center} of ${N} right (${pct(y.center)}%). Nudged one square: ${pct(y.ring1, y.ring1Of)}% on average. Nudged two squares: ${pct(y.ring2, y.ring2Of)}% on average.`;

function paintBusy() {
  const b = state.busy;
  need("#meter").hidden = !b;
  if (b) {
    need("#meter i").style.width = `${Math.round((100 * b.step) / b.of)}%`;
    need("#status").textContent = `${b.label} is ${b.what}: ${b.step.toLocaleString("en-US")} of ${b.of.toLocaleString("en-US")}${b.what === "studying" ? " steps" : " digits"}.`;
  }
  need("#teach").disabled = !!b || !!results.get(keyOf(state.allowed, state.run))?.net;
}
function stageStatus() {
  const r = results.get(keyOf(state.allowed, state.run));
  return `Run ${state.run} · your recipe: ${recipeName(state.allowed)}${r?.net ? "" : r ? "" : " · not taught yet"}.`;
}

function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const focus = tour.mode === "free" ? null : tour.step.focus;
  $$("[data-group]").forEach((g) => {
    g.hidden = !show.includes(g.dataset.group);
    g.style.order = g.dataset.group === focus ? "-1" : "";
  });
  const both = show.includes("yours");
  need("#box-yours").hidden = !both;
  need(".ag-grids").dataset.one = String(!both);

  const plain = results.get(keyOf([], state.run)), yours = results.get(keyOf(state.allowed, state.run));
  paintGridEl(gridEls.plain, plain?.y, state.cell);
  paintGridEl(gridEls.yours, yours?.y, state.cell);
  gridEls.yours.dataset.stale = String(!yours);
  gridEls.plain.dataset.stale = String(!plain);
  need("#stale-yours").hidden = !!yours;
  need("#stale-yours").textContent = state.busy ? "Teaching…" : "Press Teach to train this recipe";
  need("#stale-plain").hidden = !!plain;
  need("#cap-yours").textContent = recipeName(state.allowed);
  need("#run-plain").textContent = `run ${state.run}`;
  need("#run-yours").textContent = `run ${state.run}`;
  gridEls.plain.setAttribute("aria-label", plain ? `Plain lessons, run ${state.run}. ${summaryOf(plain.y)} Worst square: ${way(plain.y.worst.dx, plain.y.worst.dy)}, ${pct(plain.y.worst.right)}%.` : "Plain lessons: still being taught.");
  gridEls.yours.setAttribute("aria-label", yours ? `Your recipe (${recipeName(state.allowed)}), run ${state.run}. ${summaryOf(yours.y)} Worst square: ${way(yours.y.worst.dx, yours.y.worst.dy)}, ${pct(yours.y.worst.right)}%.` : `Your recipe (${recipeName(state.allowed)}): not taught yet.`);
  const sums = (y) => `Outer ring: <b>${pct(y.ring2, y.ring2Of)}%</b> · as written: <b>${pct(y.center)}%</b>`;
  need("#sum-plain").innerHTML = plain ? sums(plain.y) : "";
  need("#sum-yours").innerHTML = yours ? sums(yours.y) : "";

  // status and controls
  if (!state.busy) {
    need("#meter").hidden = true;
    need("#status").textContent = stageStatus();
  }
  paintBusy();
  $$("[data-change]").forEach((el) => { el.checked = state.allowed.includes(el.value); });
  need("#run").textContent = `Run ${state.run}`;

  // the challenge tracker and rows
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
    ? "All three found. Siggy's notebook now says: a change teaches what you tell it, true or not."
    : recipeVerdict(yours?.y, plain?.y);
  bench.dataset.solved = String(got === PARTS.length);

  renderLesson();
  renderDigits(plain?.y, yours?.y);
  renderClose(plain, yours);
}

function renderLesson() {
  $$("[data-digit]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.digit === state.digit)));
  const list = lessonsOf(state.digit), lesson = list[state.pick % list.length];
  const strip = need("#strip");
  const none = !state.allowed.length;
  const pics = none ? [lesson.img] : [lesson.img, ...versions(lesson, state.allowed, 8)];
  strip.textContent = "";
  pics.forEach((img, i) => {
    const fig = document.createElement("figure");
    const cv = document.createElement("canvas");
    cv.width = cv.height = SIZE * 3;
    const g = createGrid(SIZE, SIZE); g.v.set(img);
    paintGrid(cv, g, { cell: 3, lines: false, max: 1 });
    cv.setAttribute("role", "img");
    cv.setAttribute("aria-label", i === 0 ? `Lesson ${state.pick % list.length + 1} of ${list.length} for the digit ${state.digit}, as written.` : `Version ${i}, still labeled ${state.digit}.`);
    const cap = document.createElement("figcaption");
    cap.innerHTML = i === 0 ? `<b>lesson</b>` : `taught <b>${state.digit}</b>`;
    fig.append(cv, cap);
    strip.append(fig);
  });
  need("#lesson-note").textContent = none
    ? `With no changes allowed, the reader sees exactly this picture every time this lesson comes up (it's one of ${list.length} lessons for ${state.digit}).`
    : `Eight versions it might be shown, out of endless possible ones, each still labeled ${state.digit}. Does every one still look like a ${state.digit}?`;
}

function renderDigits(plainY, yoursY) {
  const row = (y) => [...Array(10)].map((_, d) => (y ? y.perDigit[d] : "")).map((v, d) =>
    `<td${y && plainY && plainY.perDigit[d] - v >= 5 ? ' data-drop="true"' : ""}>${v}</td>`).join("");
  need("#digits-body").innerHTML = `<tr><th scope="row">Plain</th>${row(plainY)}</tr><tr><th scope="row">Yours</th>${row(yoursY)}</tr>`;
  const mix = need("#mix");
  if (!plainY || !yoursY) { mix.textContent = "Teach your recipe to compare."; return; }
  const top = yoursY.mixups.slice(0, 3).map((m) => `${m.drawn} read as ${m.read}: ${m.count}`).join(" · ") || "none";
  const hurt = hurtMost(yoursY, plainY);
  mix.innerHTML = `<b>Sixes and nines mixed up:</b> ${swaps69(yoursY)} (plain lessons: ${swaps69(plainY)}). <b>Most common mix-ups now:</b> ${top}.`
    + (hurt && hurt.drop >= 5 ? ` <b>Hurt most:</b> the ${hurt.digit}s, ${hurt.plain} → ${hurt.now} of ${hurt.of}.` : "");
}

function renderClose(plain, yours) {
  const [dx, dy] = state.cell;
  const t = TEST[state.probe];
  const img = nudge(t.img, dx, dy);
  const g = createGrid(SIZE, SIZE); g.v.set(img);
  const cv = need("#close");
  paintGrid(cv, g, { cell: 6, lines: false, max: 1 });
  cv.setAttribute("aria-label", `A test digit ${t.digit}, ${way(dx, dy)}.`);
  const said = (r, who) => {
    if (!r?.net) return `<span>${who}: still being taught.</span>`;
    const { guess, shares } = look(r.net, img);
    return `<span class="${guess === t.digit ? "ok" : "no"}">${who} read it as ${guess}</span>${guess === t.digit ? " ✓" : " ✗"} (its biggest share: ${Math.round(shares[guess] * 100)}%)`;
  };
  need("#close-where").textContent = `A ${t.digit} written by a stranger, ${way(dx, dy)}. (Test digit no. ${state.probe + 1} of ${N}.)`;
  need("#close-plain").innerHTML = said(plain, "Plain lessons");
  need("#close-yours").innerHTML = need("#box-yours").hidden ? "" : said(yours, "Your recipe");
}

// ---------- the plain verdict for a recipe (24 Dec) ----------
// Practical: from the same summaries and lines score.js judges, one sentence after each Teach: what
// the recipe earned, or the part it was closest to and the numbers it missed by. Philosophical:
// Angie's 14-year-old "can't tell when I've won"; two grids of percentages are evidence, not an
// answer. The answer should name the line and how far off it was.
const PART_OF = Object.fromEntries(PARTS.map((x) => [x.key, x]));
const NEXT = { proof: "Nudge-proof", only: "Only what it's shown", six: "Six or nine?" };
function andNext() {
  const got = doneCount(state.progress), k = PARTS.find((x) => !state.progress[x.key])?.key;
  return `${got} of ${PARTS.length} found.${k ? ` Next: ${NEXT[k]}.` : ""}`;
}
function missBy(key, y) {
  if (key === "proof") return `outer ring ${pct(y.ring2, y.ring2Of)}% (needs ${LINES.ring2 * 100}), as written ${pct(y.center)}% (needs ${LINES.center * 100})`;
  if (key === "only") return `up and down ${pct(y.updown2, y.pairOf)}% (needs ${LINES.shown * 100}), sideways ${pct(y.side2, y.pairOf)}% (needs under ${LINES.other * 100})`;
  return `${swaps69(y)} sixes and nines mixed up (needs ${LINES.swaps})`;
}
function recipeVerdict(yours, plain) {
  const p = state.progress;
  if (state.fresh) return `\u2713 ${PART_OF[state.fresh].name}! ${andNext()}`;
  if (state.busy) return `Teaching\u2026 ${doneCount(p)} of ${PARTS.length} found.`;
  if (!state.own) return `The tour's recipe doesn't count: flip a switch under Your recipe, then press Teach. ${andNext()}`;
  if (!state.allowed.length) return `Plain lessons can't earn a part: flip a switch, then press Teach. ${andNext()}`;
  if (!yours || !plain) return `Press Teach to try this recipe. ${doneCount(p)} of ${PARTS.length} found.`;
  const met = PARTS.filter((x) => x.test(yours, plain));
  if (met.length) return `${met.map((x) => x.name).join(" and ")} again: you have ${met.length > 1 ? "those" : "that one"}. ${andNext()}`;
  // the part this recipe was aiming at, by its switches; or else the first one still to find
  const has = (k) => state.allowed.includes(k);
  const aim = [has("upside") && "six", has("updown") && !has("sideways") && "only", "proof", "only", "six"].find((k) => k && !p[k]);
  return `Not yet: ${missBy(aim, yours)}.`; // the count is in the tracker just above; two lines at most
}

// Siggy's card reacts to the learner's own result; a part earned just now comes first.
function card({ mode, step }) {
  const live = mode === "free" || ["sideways", "updown", "upside", "true", "learned", "challenge"].includes(step.id);
  if (!live) return {};
  const yours = results.get(keyOf(state.allowed, state.run))?.y, plain = results.get(keyOf([], state.run))?.y;
  if (state.fresh) {
    const words = {
      proof: `Nudge-proof! Two-square nudges: ${pct(yours.ring2, yours.ring2Of)}% on average, and ${pct(yours.center)}% as written. Same digits, any spot (well, any spot up to two squares away).`,
      only: `The other way round: two squares up or down, ${pct(yours.updown2, yours.pairOf)}%; two squares left or right, ${pct(yours.side2, yours.pairOf)}%. It got much better at the nudges it was shown, and no better at the ones it wasn't.`,
      six: `There it is. ${swaps69(yours)} sixes and nines mixed up, against ${swaps69(plain)} with plain lessons. I taught it that an upside-down 6 is a 6, and it believed me.`,
    };
    return { face: "blep", say: words[state.fresh] };
  }
  if (!state.react || !yours || !plain) {
    if (mode === "free") return { say: doneCount(state.progress) === PARTS.length ? "All three! Try a few runs of your favorite recipe: how much does the luck of the draw move it?" : "Everything's yours: any mix of changes, any run. Press Teach to try it." };
    return {};
  }
  const bits = [];
  const has = (k) => state.allowed.includes(k);
  if (has("sideways") && !has("updown")) bits.push(`Two squares left or right: ${pct(yours.side2, yours.pairOf)}% now (plain lessons: ${pct(plain.side2, plain.pairOf)}%). Two squares up or down: ${pct(yours.updown2, yours.pairOf)}%.`);
  else if (has("updown") && !has("sideways")) bits.push(`Two squares up or down: ${pct(yours.updown2, yours.pairOf)}% now (plain lessons: ${pct(plain.updown2, plain.pairOf)}%). Two squares left or right: ${pct(yours.side2, yours.pairOf)}%.`);
  else if (has("sideways") && has("updown")) {
    bits.push(`The outer ring: ${pct(yours.ring2, yours.ring2Of)}% on average (plain lessons: ${pct(plain.ring2, plain.ring2Of)}%).`);
    // a near miss on an unlucky run deserves a word, not silence
    const ring = yours.ring2 / yours.ring2Of, mid = yours.center / yours.n;
    if (!state.progress.proof && !has("upside") && !has("mirror") && (ring < LINES.ring2 || mid < LINES.center)) {
      bits.push(`So close to the line (80% out there, 90% in the middle). Some runs are luckier than others: try New run, or add small turns.`);
    }
  }
  bits.push(`As written: ${pct(yours.center)}% (plain lessons: ${pct(plain.center)}%).`);
  if (has("upside") || has("mirror")) {
    const hurt = hurtMost(yours, plain);
    if (hurt && hurt.drop >= 5) bits.push(`The ${hurt.digit}s took the worst of it: ${hurt.plain} right of ${hurt.of} before, ${hurt.now} now.`);
  }
  return { face: yours.center < plain.center - 10 ? "puzzled" : "happy", say: bits.join(" ") };
}

function saveProgress() {
  const p = state.progress;
  tour.save({ parts: p, ...(doneCount(p) === PARTS.length ? { solved: true } : {}) });
}
const announce = (text) => { need("#announce").textContent = text; };

// ---------- the learner's changes ----------
function setRecipe(allowed, own) {
  state.allowed = KEYS.filter((k) => allowed.includes(k));
  state.own = own;
  state.fresh = null;
  state.react = false;
  if (own && results.get(keyOf(state.allowed, state.run))?.net) settle(); // seen before: no need to teach again
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  // a step that changes the recipe or the run stops any teaching in progress; the others leave
  // the learner's teaching alone
  if (set.recipe || set.run) { job++; state.busy = null; }
  if (set.recipe) setRecipe(set.recipe, false);
  if (set.run) state.run = set.run;
  if (set.cell) state.cell = set.cell.slice();
  if (set.digit !== undefined) { state.digit = set.digit; state.pick = 0; }
  state.fresh = null;
  state.react = false;
  findProbe(false);
  ensurePlain();
}

// The plain reader of the run on show is taught quietly whenever it's missing: it's the
// comparison for everything else, and the up-close digit needs it. Only the plain reader: the
// learner's own recipe waits for the learner's Teach.
function ensurePlain() {
  if (state.busy || results.get(keyOf([], state.run))?.net) return;
  const myJob = ++job, run = state.run;
  queueMicrotask(async () => {
    const got = await study([], run, run === 1 ? "The plain reader" : `The plain reader (run ${run})`, myJob);
    if (!got) return;
    state.busy = null;
    findProbe(false);
    tour.draw();
  });
}

// Up close: start from a test digit the plain reader gets wrong at this nudge, if there is one,
// so the square's number has a face. `next`: move on to the next such digit.
function findProbe(next) {
  const plain = results.get(keyOf([], state.run));
  const [dx, dy] = state.cell;
  const start = next ? state.probe + 1 : 0;
  if (!plain?.net) { if (next) state.probe = (state.probe + 1) % N; return; }
  for (let k = 0; k < N; k++) {
    const i = (start + k) % N, t = TEST[i];
    if (look(plain.net, nudge(t.img, dx, dy)).guess !== t.digit) { state.probe = i; return; }
  }
  state.probe = start % N;
}

// ---------- wiring ----------
$$("[data-change]").forEach((el) => el.addEventListener("change", () => {
  const allowed = $$("[data-change]").filter((x) => x.checked).map((x) => x.value);
  setRecipe(allowed, true);
  tour.draw();
  announce(`${stageStatus()}${results.get(keyOf(state.allowed, state.run)) ? "" : " Press Teach."}`);
}));
need("#teach").addEventListener("click", () => teachNow());
need("#new-run").addEventListener("click", () => {
  state.run += 1;
  state.fresh = null; state.react = false;
  findProbe(false);
  tour.draw();
  teachNow();
});
$$("[data-digit]").forEach((b) => b.addEventListener("click", () => { state.digit = +b.dataset.digit; state.pick = 0; tour.draw(); }));
need("#another").addEventListener("click", () => { state.pick += 1; tour.draw(); });
need("#probe-next").addEventListener("click", () => { findProbe(true); tour.draw(); announce(need("#close-where").textContent); });
for (const el of Object.values(gridEls)) {
  el.addEventListener("click", (e) => {
    const s = e.target.closest("span[data-dx]");
    if (!s) return;
    state.cell = [+s.dataset.dx, +s.dataset.dy];
    findProbe(false);
    tour.draw();
    announce(`${way(...state.cell)}: ${need("#close-plain").textContent} ${need("#close-yours").textContent}`);
  });
  el.addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (!moves[e.key]) return;
    e.preventDefault();
    const [mx, my] = moves[e.key];
    state.cell = [Math.max(-2, Math.min(2, state.cell[0] + mx)), Math.max(-2, Math.min(2, state.cell[1] + my))];
    findProbe(false);
    tour.draw();
    const r = results.get(el === gridEls.plain ? keyOf([], state.run) : keyOf(state.allowed, state.run));
    const [dx, dy] = state.cell;
    announce(`${way(dx, dy)}: ${r ? `${pct(r.y.right[dy + 2][dx + 2])}% right.` : "not taught yet."} ${need("#close-where").textContent}`);
  });
}

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.parts) for (const p of PARTS) if (saved.parts[p.key] === true) state.progress[p.key] = true;
tour.start();
// for the play-through script and the curious: the bench's own numbers, read-only
window.__augment = { results, state, CHANGE_NAMES, LINES, EACH };
