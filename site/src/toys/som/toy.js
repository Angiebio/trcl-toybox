// toy.js · the bench for "A Map That Sorts Itself": a messy map, a box of crayons, and the rule
// that sorts one into the other.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found untwisting a different
//   map number read "none of the 200 crayons is twisted" with no tick, the reason only below the
//   bench, and finds that said nothing past a small tick. #challenge-status now says after every
//   finished map which find it earned, or which rule it missed and how to meet it.)
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/som-v1/): a neighbor closes a share of its own gap; the reach and pull shown are
//   the last step's; corner squares read apart from the layout; a shelf map can be used again; the
//   challenge keeps the learner's map; a preset's map says it isn't the learner's yet.
//
// Practical: one run at a time (world.js's newRun, the same draws as som.js's train). Train
// animates it (all at once if the reader prefers less motion); Step shows one crayon, its best
// match and the reach; New map moves to the next map number. The map is drawn twice (widgets/
// som/view.js): as squares (a real table, every square named) and as a net over the crayons. The
// twisted-crayon count is worked out after every frame; the dark lines that join a twisted
// crayon's two best squares are drawn whenever the map is still. A finished map goes on the shelf
// and, if the learner made it (a dial moved or New map pressed since the last tour preset), it's
// judged for the challenge (world.js).
//
// Philosophical: no square is ever placed by hand. Every color on the map got there by being
// pulled toward crayons, and the counter under it says how well the pulling went.

import { createColorMap, createNet, createSchedule, paintThumb } from "../../widgets/som/view.js";
import { say, nameOf, rgb255 } from "../../widgets/som/colors.js";
import { createTour } from "../../lib/tour.js";
import { schedule, bestTwo, SIDE, N, FINE } from "./som.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import {
  BOX, DEFAULTS, START, ORDER_CHOICES, TWIST_MIN, newRun, homes, verdict, layoutWords,
  newProgress, judge, solvedCount, FINDS,
} from "./world.js";

const KEY = "trcl-toys:som";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const n0 = (x) => x.toLocaleString("en-US");
const f1 = (x) => x.toFixed(1), f2 = (x) => x.toFixed(2);
const where = (i) => `row ${Math.floor(i / SIDE) + 1}, column ${(i % SIDE) + 1}`;
const SHELF_MAX = 6;

const state = {
  seed: 1,
  dials: { ...DEFAULTS },
  run: null,
  last: null,         // the last step (crayon, best, reach, pull)
  running: false,
  paused: false,
  picked: 44,
  showCodes: false,
  showTwists: true,
  view: "squares",    // on phones: which picture shows
  own: false,         // has the learner moved a dial or pressed New map since the last preset?
  verdict: null,      // the finished map's verdict
  shelf: [],
  progress: newProgress(),
  event: null,        // the last thing that happened, for Siggy's face
};

// ---------- the pictures ----------
const bench = need("[data-bench]");
const mapView = createColorMap(need("#map"), {
  side: SIDE,
  caption: "The map: 10 rows of 10 squares. Each square is named for the nearest of 27 named colors.",
  onPick: (i) => { state.picked = i; if (!state.running) tour.draw(); else readPick(); },
});
const netView = createNet(need("#net"), {
  side: SIDE, data: BOX, axes: [0, 2], legend: "knot = square · dot = crayon",
  ariaLabel: "The map as a net: each square is a knot placed by its red (across) and blue (up), tied to its grid neighbors; the dots are the crayons.",
});
const sched = createSchedule(need("#sched"), { schedule, maxReach: START.max, maxPull: 0.5 });

// ---------- runs ----------
function fresh() {
  stop();
  state.run = newRun(state.seed, state.dials);
  state.last = null;
  state.verdict = null;
  state.paused = false;
}

function finish({ quiet = false } = {}) {
  const v = verdict(state.run.map);
  state.verdict = v;
  state.running = false;
  state.paused = false;
  const before = [...state.progress.tidyKeys];
  const earned = judge(state.progress, { seed: state.seed, count: v.count, key: v.key, layoutOk: v.layoutOk, own: state.own });
  state.earnedNow = earned;                            // for the verdict, until the next map
  state.repeatLayout = before.includes(v.key);         // a tidy map whose layout was already counted
  state.event = earned.length ? "earned" : v.count >= TWIST_MIN ? "twisted" : v.tidy ? "tidy" : "some";
  if (earned.length) saveProgress();
  // the same map number with the same dials always comes out the same, so it's shelved once
  state.shelf = state.shelf.filter((m) => !(m.seed === state.seed && m.dials.start === state.dials.start && m.dials.order === state.dials.order));
  state.shelf.unshift({ seed: state.seed, dials: { ...state.dials }, count: v.count, layout: v.layout, ok: v.layoutOk, map: state.run.map.map((c) => [...c]) });
  state.shelf = state.shelf.slice(0, SHELF_MAX);
  if (!quiet) need("#announce").textContent = doneWords(v) + (earned.length ? " " + earned.map((k) => EARNED[k]).join(" ") : "");
}

let raf = 0;
function train() {
  if (state.run.done) fresh();
  if (state.running) { stop(); state.paused = true; tour.draw(); return; }
  state.running = true;
  state.paused = false;
  if (reducedMotion) {
    while (!state.run.done) state.last = state.run.next();
    finish();
    tour.draw();
    return;
  }
  tour.draw();
  const tick = () => {
    if (!state.running) return;
    const r = state.run;
    // the ordering phase is where the sorting happens, so it gets most of the time on screen
    const per = r.t < state.dials.order ? Math.max(1, Math.ceil(state.dials.order / 150)) : Math.ceil(FINE / 50);
    for (let k = 0; k < per && !r.done; k++) state.last = r.next();
    if (r.done) finish();
    tour.draw();
    if (state.running) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
}
function stop() { state.running = false; cancelAnimationFrame(raf); }

function stepOnce() {
  if (state.running) { stop(); state.paused = true; }
  if (state.run.done) fresh();
  state.last = state.run.next({ keep: true });
  if (state.run.done) finish();
  else state.paused = state.run.t > 0;
  tour.draw();
  need("#announce").textContent = stepWords(state.last);
}

// ---------- words ----------
const EARNED = {
  twisted: "Twisted: ticked.",
  untwisted: "Untwisted, same map number: ticked.",
  two: "Two right answers: ticked.",
};
const corner = (layout, name) => layout.corners.find((c) => c.name === name)?.where;
function doneWords(v) {
  if (v.tidy) return `Done: none of the ${BOX.length} crayons is twisted.${v.layoutOk ? ` Orange is toward the ${corner(v.layout, "orange")}.` : ""}`;
  return `Done: ${v.count} of ${BOX.length} crayons are twisted.${v.count >= TWIST_MIN ? " Look for the folds in the net." : ""}`;
}
// A square at grid distance d closes pull × exp(−d²/2·reach²) of ITS OWN gap to the crayon, so
// the words give shares of each square's way, never "as far as the best match" (GPT's catch).
function stepWords(s) {
  if (!s) return "";
  const c = BOX[s.k], [r, , b] = rgb255(c);
  const ring = s.pull * Math.exp(-0.5);
  return `Crayon: ${nameOf(c)} (red ${r}, blue ${b}). Best match: ${where(s.best)}; its color went ${f2(s.pull)} of its way to the crayon. A square on the circle, ${f1(s.reach)} squares off, went ${f2(ring)} of its own way.`;
}

function readPick() {
  const map = state.run.map, i = state.picked;
  const h = homes(map)[i];
  const home = h === 0 ? "Home to no crayons: none is closest to it, and its neighbors' pulls set its color." : `Home to ${h} ${h === 1 ? "crayon" : "crayons"}.`;
  need("#pick-read").textContent = `${where(i)[0].toUpperCase()}${where(i).slice(1)}: ${say(map[i])}. ${home}`;
}
const CORNERS = [[0, "top left"], [SIDE - 1, "top right"], [N - SIDE, "bottom left"], [N - 1, "bottom right"]];
const cornerWords = (map) => CORNERS.map(([i, w]) => `${w} ${nameOf(map[i])}`).join(", ");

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
  const netOn = show.includes("net");
  bench.dataset.net = String(netOn);
  bench.dataset.view = netOn ? state.view : "squares";
  $$('input[name="view"]').forEach((el) => { el.checked = el.value === state.view; });

  const r = state.run, map = r.map;
  const still = !state.running;
  const v = state.verdict || verdict(map);
  const pairs = [];
  // twist lines only on a finished map: on a messy one nearly every crayon is twisted, and the
  // lines would bury the colors
  if (still && state.showTwists && state.verdict) {
    const seen = new Set();
    for (const k of v.twisted) {
      const { best, second } = bestTwo(map, BOX[k]);
      const key = best < second ? `${best}-${second}` : `${second}-${best}`;
      if (!seen.has(key)) { seen.add(key); pairs.push([best, second]); }
    }
  }
  const s = state.last;
  const showStep = s && (still || state.paused) && r.t > 0 && !r.done;
  mapView.draw({
    map, best: s && !r.done ? s.best : -1, reach: showStep ? s.reach : 0,
    picked: show.includes("read") ? state.picked : -1, twists: pairs, showCodes: state.showCodes,
  });
  if (netOn) netView.draw({ map, best: s && !r.done ? s.best : -1, marked: still && state.showTwists && state.verdict ? v.twisted : [] });

  // the numbers above and below the map
  need("#seed-now").textContent = String(state.seed);
  need("#t-now").textContent = n0(r.t);
  need("#t-total").textContent = n0(r.total);
  // the reach and pull shown are the last step's, so they match the words under the map
  const now = s && !r.done ? { reach: s.reach, pull: s.pull } : schedule(Math.min(r.t, r.total - 1), state.dials);
  need("#reach-now").textContent = f1(now.reach);
  need("#pull-now").textContent = f2(now.pull);
  need("#tw-now").textContent = String(v.count);
  bench.dataset.result = state.verdict ? (state.verdict.tidy ? "tidy" : state.verdict.count >= TWIST_MIN ? "twisted" : "some") : "";
  const status = need("#status");
  if (state.running) status.textContent = `Training: step ${n0(r.t)}, reach ${f1(now.reach)}, pull ${f2(now.pull)}.`;
  else if (state.verdict) status.textContent = doneWords(state.verdict) + (!state.own && (free || tour.step.id === "challenge") ? " (A tour map: move a dial or press New map to make one yours.)" : "");
  else if (s) status.textContent = stepWords(s);
  else status.textContent = `Map no. ${state.seed}, messy: every square a random mix of red and blue. Press Train${show.includes("step") ? " or Step" : ""}.`;
  const trainBtn = need("#train");
  trainBtn.textContent = state.running ? "Pause" : state.paused ? "Keep going" : r.done ? "Train again" : "Train";
  trainBtn.setAttribute("aria-pressed", String(state.running));

  // the panel
  if (show.includes("read")) readPick();
  need("#codes").checked = state.showCodes;
  need("#show-twists").checked = state.showTwists;
  need("#layout-read").textContent = state.verdict
    ? (state.verdict.layoutOk
      ? `Its layout, from which way red and blue grow across it: ${layoutWords(state.verdict.layout).replace(/(top|bottom) (left|right)/g, "toward the $1 $2")}. The corner squares themselves: ${cornerWords(map)}.`
      : `Red and blue grow the same way across this map, so it has no layout by corners. Its corner squares: ${cornerWords(map)}.`)
    : "When the map is trained, its layout and its corner squares are read here.";
  sched.draw({ dials: state.dials, total: r.total, t: r.t });
  need("#sched-now").textContent = `Step ${n0(r.t)} of ${n0(r.total)}: reach ${f1(now.reach)} squares, pull ${f2(now.pull)}.`;
  need("#start").value = String(state.dials.start);
  need("#start-out").textContent = `${state.dials.start} ${state.dials.start === 1 ? "square" : "squares"}`;
  need("#order").value = String(ORDER_CHOICES.indexOf(state.dials.order));
  need("#order-out").textContent = `${n0(state.dials.order)} steps`;
  drawShelf();

  // the tracker and the challenge rows
  const p = state.progress;
  for (const k of FINDS) {
    $$(`[data-item="${k}"]`).forEach((el) => {
      el.dataset.done = String(p[k]);
      const check = $("[data-check]", el);
      if (check) { check.textContent = p[k] ? "\u2713" : "\u00b7"; check.setAttribute("aria-label", p[k] ? "found" : "not yet"); }
    });
  }
  const nDone = solvedCount(p);
  need("#goal-count").textContent = `${nDone} of 3`;
  const twistedList = p.twistedSeeds.length ? ` Your twisted ${p.twistedSeeds.length === 1 ? "map" : "maps"}: no. ${p.twistedSeeds.join(", ")}.` : "";
  need("#challenge-status").textContent = nDone === 3
    ? "All three found. Siggy is delighted: you've hurried a map into a twist, talked the same map out of it, and found two right answers."
    : verdictLine(p, nDone, free) || `${nDone} of 3 found so far.${p.twisted && !p.untwisted ? twistedList : ""}`;
  bench.dataset.solved = String(nDone === 3);
}

// The challenge's verdict after each finished map (the stage's challenge line shows it too): the find
// it just earned, or the rule it missed, from the same numbers judge() used. null means nothing new
// to say, and the plain progress line stands.
const NEXT = { twisted: "hurry a map into a twist", untwisted: "untwist that same map number", two: "a second tidy layout" };
function verdictLine(p, nDone, free) {
  const done = `${nDone} of 3 done.`, v = state.verdict;
  if (!free && tour.step.id !== "challenge") return null;
  if (state.running) return `Training map no. ${state.seed}\u2026`;
  if (!v) return `Map no. ${state.seed}: press Train. ${done}`;
  const todo = FINDS.filter((k) => !p[k]);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}${todo[0] === "untwisted" && p.twistedSeeds.length ? ` (no. ${p.twistedSeeds.join(", ")})` : ""}.` : "";
  if (!state.own) return "A tour map doesn't count: move a dial or press New map to make one yours.";
  if (state.earnedNow?.length) return `\u2713 ${state.earnedNow.map((k) => ({ twisted: "Twisted", untwisted: "Untwisted, same map", two: "Two right answers" })[k]).join(" and ")}! ${done}${next}`;
  if (v.count >= TWIST_MIN) return p.untwisted || !todo.length ? `${done}${next}` : `Twisted again (${v.count} crayons). ${done}${next}`;
  if (v.count > 0) return `Not yet: ${v.count} twisted crayons. Twisted needs ${TWIST_MIN} or more; untwisted needs none.`;
  // a tidy map that earned nothing: say which rule it missed
  if (todo.includes("untwisted") && p.twistedSeeds.length && !p.twistedSeeds.includes(state.seed))
    return `Tidy, but Untwisted needs the same map as your twisted one (no. ${p.twistedSeeds.join(", ")}): bring it back from the shelf.`;
  if (todo.includes("untwisted") && !p.twistedSeeds.length) return `Tidy! Untwisted needs a map you twisted first.${todo.includes("two") ? ` Two right answers: ${p.tidyKeys.length} of 2 layouts.` : ""}`;
  if (todo.includes("two")) return !v.layoutOk
    ? "Tidy, but this map has no layout by corners, so it can't count for Two right answers."
    : state.repeatLayout ? `Tidy, but the same layout as before: Two right answers needs a different one. Try another map.` : `${done}${next}`;
  return `${done}${next}`;
}

let shelfKey = "";
function drawShelf() {
  const key = state.shelf.map((m) => `${m.seed}/${m.dials.start}/${m.dials.order}/${m.count}`).join("|");
  if (key === shelfKey) return;
  shelfKey = key;
  const ol = need("#shelf");
  ol.replaceChildren();
  if (!state.shelf.length) {
    const li = document.createElement("li");
    li.className = "som-shelf__empty";
    li.textContent = "Finished maps line up here, newest first.";
    ol.append(li);
    return;
  }
  for (const m of state.shelf) {
    const li = document.createElement("li");
    const cv = document.createElement("canvas");
    cv.width = 50; cv.height = 50; cv.setAttribute("aria-hidden", "true");
    paintThumb(cv, m.map, SIDE);
    const txt = document.createElement("p");
    const head = document.createElement("b");
    head.textContent = `Map no. ${m.seed}`;
    txt.append(head, ` · start ${m.dials.start}, ordering ${n0(m.dials.order)} · ${m.count ? `${m.count} twisted` : "none twisted"}`, document.createElement("br"),
      m.ok ? `orange ${corner(m.layout, "orange")}, pink ${corner(m.layout, "pink")}` : "not laid out by corners");
    // bring this map number back, with the dials as they are now: the way to untwist a map
    const again = document.createElement("button");
    again.type = "button"; again.className = "link-btn"; again.dataset.again = String(m.seed);
    again.textContent = `Map no. ${m.seed} again`;
    again.setAttribute("aria-label", `Use map number ${m.seed} again, with the dials as they are now`);
    li.append(cv, txt, again);
    li.dataset.tidy = String(m.count === 0);
    ol.append(li);
  }
}

// Siggy's face and words where they depend on the map.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge" && step.id !== "hurry") return {};
  const e = state.event;
  const face = e === "earned" ? "blep" : e === "twisted" ? "puzzled" : e === "tidy" ? "happy" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: solvedCount(state.progress) === 3
      ? "All three found! Try a starting reach of 1 with a slow ordering time: Kohonen's other warning. Or find the shortest ordering time that still sorts most maps."
      : "Everything's yours: the dials, New map, Step and Train. The tracker under the map still counts.",
  };
}

function saveProgress() {
  const p = state.progress;
  tour.save({ found: { twisted: p.twisted, untwisted: p.untwisted, two: p.two }, ...(solvedCount(p) === 3 ? { solved: true } : {}) });
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  if (set.keep) { if (!state.run) fresh(); return; } // the learner's map, dials and credit stay
  state.seed = set.seed ?? state.seed;
  state.dials = { ...DEFAULTS };
  state.own = false;
  state.event = null;
  state.earnedNow = null;
  fresh();
  if (set.trained) {
    while (!state.run.done) state.last = state.run.next();
    state.last = null;
    finish({ quiet: true });
    state.event = null;
  }
}

// ---------- wiring ----------
need("#train").addEventListener("click", train);
need("#step").addEventListener("click", stepOnce);
need("#newmap").addEventListener("click", () => {
  state.seed++;
  state.own = true;
  fresh();
  tour.draw();
  need("#announce").textContent = `Map no. ${state.seed}: a new messy start. Press Train.`;
});
need("#start").addEventListener("input", (e) => {
  state.dials.start = Number(e.target.value);
  state.own = true;
  fresh();
  tour.draw();
});
need("#order").addEventListener("input", (e) => {
  state.dials.order = ORDER_CHOICES[Number(e.target.value)];
  state.own = true;
  fresh();
  tour.draw();
});
need("#shelf").addEventListener("click", (e) => {
  const b = e.target.closest?.("[data-again]");
  if (!b) return;
  state.seed = Number(b.dataset.again);
  state.own = true;
  fresh();
  tour.draw();
  need("#announce").textContent = `Map no. ${state.seed} again, from its messy start, with the dials as they are now. Press Train.`;
});
need("#codes").addEventListener("change", (e) => { state.showCodes = e.target.checked; tour.draw(); });
need("#show-twists").addEventListener("change", (e) => { state.showTwists = e.target.checked; tour.draw(); });
$$('input[name="view"]').forEach((el) => el.addEventListener("change", () => { state.view = el.value; tour.draw(); }));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.found && typeof saved.found === "object") {
  for (const k of FINDS) state.progress[k] = Boolean(saved.found[k]);
}
state.run = newRun(state.seed, state.dials);
tour.start();
export { N };
