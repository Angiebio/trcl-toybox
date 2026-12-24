// toy.js · the bench for Toy 3.2, "More Than Two Kinds": three scores, three territories, one probe.
// v0.4 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.4 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every attempt gets a plain
//   answer in #challenge-status, mirrored into the pinned stage by tour.js. "No mistakes" before
//   "solved" now says why it isn't done ("not sure enough yet"); a probe tap says its shares against
//   the near-tie's band, where the player is looking (the read-out was 1250px down). Ticks are judged
//   with the map at rest (plane.dragging): a probe dragged through a tie counts where it's let go.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.3 (Gemini's review): the average ouch shows from step 0 (ln 3 ≈ 1.10, a third each), so its
//   fall is visible; Siggy's "something stays wrong" names holes AND dents (convexity), not holes alone.
//   v0.2 (GPT's review): "no island" means something stays wrong (the hidden thing, or a neighbor
//   given up for it), and Siggy says which; the near-tie has a ceiling (no kind above TIE_MAX);
//   the gap between "every thing right" (step 9) and "solved" (step 335) is explained when it
//   happens; the perceptron's read-out says its scores aren't turned into percentages.
//
// Practical: two brains on one map through the plane widget (models.js):
//   softmax      softmaxModel: one score per kind, gradient descent on log ouch (rate, λ in world.js)
//   perceptron   mcPerceptronModel: raise the right kind, lower the wrong winner, one thing per beat
// Territories and borders are exact polygons (models.js territories()). The probe brush reads the
// map without adding a point; the shares there show as bars. The challenge:
//   sort    softmax, trained by the learner, solves the points (all right, average ouch < SOLVED_LOSS)
//   tie     with softmax solved, the probe sits where every kind's share is between TIE and TIE_MAX
//   island  a thing sits inside another kind's rubber band and softmax has trained WATCH_STEPS
//           steps since the points last changed: something stays wrong (territories are convex, so
//           it can't get that thing AND everything around it right)
// Presets never train (a fresh brain has 0 steps), so every tick is the learner's.
//
// Philosophical: the probe is the honest instrument here. It lets a learner put a finger anywhere
// on the map and ask "how sure are you, here?", and then notice that "sure" is a fact about scores,
// not about the world.

import { createPlane } from "../../widgets/plane/plane.js";
import { softmaxModel, mcPerceptronModel } from "../../widgets/plane/models.js";
import { hull, insideHull } from "../../widgets/plane/geometry.js";
import { scores } from "../../widgets/plane/softmax.js";
import { NAMES, SHORT, POINTS, NET, SOLVED_LOSS, WATCH_STEPS, TIE, TIE_MAX, percents } from "./world.js";
import { isWrong } from "../../widgets/plane/softmax.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:multiclass";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const fmt = (n, d = 2) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);

const state = {
  brain: "softmax",
  touched: false,      // the learner added, moved or removed a point since the last preset
  stepsAtChange: 0,    // the softmax's step count when the points last changed
  bands: false,
  news: null,          // the part that just ticked, said until the learner's next move
  done: { sort: false, tie: false, island: false },
};

const fresh = () => (state.brain === "softmax"
  ? softmaxModel({ kinds: 3, rate: NET.rate, lambda: NET.lambda, solvedLoss: SOLVED_LOSS })
  : mcPerceptronModel({ kinds: 3 }));
let tour = null;
const plane = createPlane({ root: need("[data-plane]"), points: POINTS, model: fresh(), names: NAMES, onUpdate });
plane.brush = "probe";

function onUpdate(evt) {
  // a new move by the learner ends the "✓ just ticked" line (beats during Play don't: a tick can land mid-Play)
  if (evt.kind === "grab" || evt.kind === "play" || evt.kind === "reset" || (evt.kind === "beat" && evt.by === "step")
    || (evt.kind === "probe" && !evt.done) || (evt.kind === "points" && (evt.change === "add" || evt.change === "remove"))) state.news = null;
  if (evt.kind === "points" && evt.change !== "drop") {
    state.touched = true;
    state.stepsAtChange = plane.model.steps || 0;
  }
  tour?.draw();
}
const sinceChange = () => (plane.model.id === "softmax" ? plane.model.steps - state.stepsAtChange : 0);
const svg = need(".plane-svg");

function setBrain(brain) {
  state.brain = brain;
  state.news = null;
  plane.setModel(fresh());
  state.stepsAtChange = 0;
  plane.clearMarks();
}

// ---------- the rubber bands, remembered per arrangement ----------
let memo = { sig: "", hulls: [], hidden: -1 };
function bands(points) {
  const sig = points.map((p) => `${p.x[0].toFixed(4)},${p.x[1].toFixed(4)},${p.c}`).join(";");
  if (sig !== memo.sig) {
    const hulls = [0, 1, 2].map((k) => hull(points.filter((p) => p.c === k).map((p) => p.x)));
    // a thing strictly inside another kind's rubber band: no straight-bordered sort can get it right
    const hidden = points.findIndex((p) => hulls.some((h, k) => k !== p.c && insideHull(h, p.x)));
    memo = { sig, hulls, hidden };
  }
  return memo;
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  plane.showModel = show.includes("line");
  plane.editable = show.includes("points");
  const pts = plane.points;
  const m = plane.model;
  const B = bands(pts);
  m.extra = state.bands && show.includes("bands") ? B.hulls.map((h, k) => ({ kind: "poly", pts: h, cls: `band k${k}` })).filter((o) => o.pts.length >= 2) : [];
  svg.classList.toggle("probing", plane.brush === "probe");
  plane.draw();

  const isSoft = m.id === "softmax";
  const wrong = m.mistakes(pts);
  const solved = isSoft && m.done(pts);
  const trained = isSoft ? m.steps > 0 : m.nudges > 0 || m.passes > 0;
  $$('input[name="brain"]').forEach((r) => { r.checked = r.value === state.brain; });
  $$('input[name="brush"]').forEach((r) => { r.checked = r.value === plane.brush; });
  need("#show-bands").checked = state.bands;

  // numbers
  $$("[data-for]").forEach((row) => { row.hidden = row.dataset.for !== (isSoft ? "soft" : "perc"); });
  if (isSoft) {
    need("#n-steps").textContent = String(m.steps);
    // four decimals: "solved under 0.15" happens at 0.1499…, which three would print as 0.150.
    // Shown from step 0 (Gemini's review): a third each is an ouch of ln 3 ≈ 1.0986, and watching it
    // fall from there is half the story
    need("#n-ouch").textContent = pts.length ? m.avgOuch(pts).toFixed(4) : "–";
  } else {
    need("#n-nudges").textContent = String(m.nudges);
    need("#n-rounds").textContent = String(m.passes);
  }
  need("#n-wrong").textContent = trained ? String(wrong) : "–";

  // the probe's read-out
  const at = plane.probe;
  const s = at ? scores(m.c, at) : null;
  need("#probe-where").textContent = !at ? "Tap the map with “Read the map” on to put the probe down." : `At the probe: moves ${at[0].toFixed(2)}, loud ${at[1].toFixed(2)}.`;
  const q = s ? m.shares?.(at) : null;
  const tied = s && Math.max(...s) - Math.min(...s) < 1e-12;
  const pc = q ? percents(q) : null;
  [0, 1, 2].forEach((k) => {
    const row = need(`[data-share="${k}"]`);
    $("i", row).style.width = q ? `${(q[k] * 100).toFixed(2)}%` : "0%";
    $("output", row).textContent = !s ? "–" : isSoft ? (tied ? "1/3" : `${pc[k]}%`) : fmt(s[k]);
  });
  need("#share-head").textContent = isSoft ? "Softmax's shares" : "The perceptron's three scores (it doesn't turn them into percentages; the biggest wins)";
  const win = s ? s.indexOf(Math.max(...s)) : -1;
  need("#probe-verdict").textContent = !s ? "" : tied ? "A dead heat: every score is the same." : `Here ${NAMES[win]} wins${isSoft && q ? ` (with ${pc[win]}%)` : ""}.`;

  // the status line
  const st = need("#st-mistakes");
  st.textContent = !plane.showModel ? `${pts.length} things on the map` : !trained ? "No guess yet" : wrong === 0 ? "No mistakes" : `${wrong} ${wrong === 1 ? "mistake" : "mistakes"} now`;
  st.dataset.good = String(plane.showModel && trained && wrong === 0);
  need("#st-more").textContent = !plane.showModel ? ""
    : isSoft ? (solved ? `solved in ${m.steps} steps` : trained && wrong === 0 ? `every thing right; getting surer (ouch ${m.avgOuch(pts).toFixed(4)}, solved under ${SOLVED_LOSS})` : `softmax · ${m.steps} steps`)
    : m.done(pts) ? `settled after ${m.nudges} nudges` : `perceptron · ${m.nudges} nudges · ${m.passes} rounds`;

  // the challenge. Judged with the map at rest: a probe dragged across a tie counts where it's let go,
  // and a point mid-drag isn't a map anyone made yet (the 24 Dec audit's catch on the plane toys).
  const d = state.done, before = { ...d };
  const rest = !plane.dragging;
  const kinds = new Set(pts.map((p) => p.c)).size;
  if (rest && isSoft && solved && kinds === 3) d.sort = true;
  if (rest && isSoft && solved && q && Math.min(...q) >= TIE && Math.max(...q) <= TIE_MAX) d.tie = true;
  if (rest && isSoft && state.touched && B.hidden >= 0 && sinceChange() >= WATCH_STEPS && wrong >= 1) d.island = true;
  for (const k of Object.keys(d)) if (d[k] && !before[k]) state.news = k;
  const n = Object.values(d).filter(Boolean).length;
  for (const k of Object.keys(d)) {
    $$(`[data-tick="${k}"]`).forEach((el) => { el.dataset.done = String(d[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) {
      row.dataset.right = String(d[k]);
      $("[data-check]", row).textContent = d[k] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[k] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3
    ? "All three. One score per kind, straight borders, shares that aren't promises, and territories without dents or holes."
    : verdict({ d, n, isSoft, solved, trained, wrong, kinds, q, pc, B, m, pts });
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  const wrongNames = pts.filter((p) => isWrong(m.c, p));
  cardNow = { isSoft, solved, trained, wrong, tied, q, hidden: B.hidden, since: sinceChange(), settled: !isSoft && m.done(pts), steps: isSoft ? m.steps : 0, pc,
    hiddenWrong: B.hidden >= 0 && isWrong(m.c, pts[B.hidden]), others: wrongNames.filter((p) => pts.indexOf(p) !== B.hidden).map((p) => p.name || ["a nap thing", "a chase toy", "a run-away thing"][p.c]) };
}

// Right or not, in words (24 Dec): the sentence the stage shows after every move. A part that just
// ticked and what's next, or what the part in play still needs, with the numbers beside the target
// (the probe's shares against the near-tie's band). Short: on a phone it's two lines under the map.
const NEXT = { sort: "sort all three", tie: "a near-tie", island: "stump her" };
const PCT = Math.round(TIE * 100), PCT_MAX = Math.round(TIE_MAX * 100);
function verdict({ d, n, isSoft, solved, trained, wrong, kinds, q, pc, B, m, pts }) {
  const of = `${n} of 3 done.`;
  const next = NEXT[["sort", "tie", "island"].find((k) => !d[k])];
  if (state.news) {
    // built only for the part that ticked (with no probe down there are no shares to print)
    const said = {
      sort: () => `\u2713 Sorted, sure enough, in ${m.steps} steps.`,
      tie: () => `\u2713 A near-tie: ${pc.join("%, ")}%.`,
      island: () => "\u2713 Stumped: something stays wrong.",
    }[state.news]();
    return `${said} ${of} Next: ${next}.`;
  }
  if (!isSoft) return `The challenge needs softmax: switch back to it. ${of}`;
  if (kinds < 3) return `Keep all three kinds on the map. ${of}`;
  // a thing hidden in another kind's band: the stump is under way (and the sort can't be done)
  if (state.touched && B.hidden >= 0 && !d.island) return `Hidden in another band: ${Math.min(sinceChange(), WATCH_STEPS)} of ${WATCH_STEPS} steps. Keep playing. ${of}`;
  if (d.sort && d.tie) return `Next: hide a thing in another kind's band, then Play. ${of}`;
  if (!solved) {
    if (!trained) return `Not yet: press Play until every thing is in its territory. ${of}`;
    if (wrong > 0) return `Not yet: ${wrong} in the wrong territory. Keep playing. ${of}`;
    return `No mistakes, not sure enough yet (ouch ${m.avgOuch(pts).toFixed(2)}; under ${SOLVED_LOSS}). ${of}`;
  }
  if (!d.tie) {
    if (!q) return `Next: tap the map. A near-tie is every kind ${PCT}% to ${PCT_MAX}%. ${of}`;
    if (plane.dragging) return `Here: ${pc.join("%, ")}%. Let go at ${PCT}% to ${PCT_MAX}% each. ${of}`;
    const lo = q.indexOf(Math.min(...q)), hi = q.indexOf(Math.max(...q));
    return q[hi] > TIE_MAX ? `Not yet: ${NAMES[hi]} gets ${pc[hi]}% here (${PCT_MAX}% at most). ${of}`
      : `Not yet: ${NAMES[lo]} gets ${pc[lo]}% here (${PCT}% at least). ${of}`;
  }
  return `Next: ${next}. ${of}`;
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  if (mode === "tour" && step.id === "scores" && c.tied && c.q) return { face: "blep", say: "A third, a third, a third. All my numbers are still zero, so every kind's score is zero everywhere, and softmax splits it evenly. I haven't learned a thing yet." };
  if (mode === "tour" && step.id === "train" && c.solved) return { face: "blep", say: `Solved in ${c.steps} steps: all twelve in their own territories, and sure enough that my average ouch is under ${SOLVED_LOSS}. Three straight borders, meeting at one spot.` };
  if (mode === "tour" && step.id === "train" && c.isSoft && c.trained && c.wrong === 0 && !c.solved) return { face: "happy", say: `Every thing is already in its own territory, after ${c.steps} steps. So why keep going? My ouch measures how little share the right answers get, even when they're already winning. I'll stop when my average ouch drops under ${SOLVED_LOSS}.` };
  if (mode === "tour" && (step.id === "borders" || step.id === "shares") && !c.trained) return { face: "puzzled", say: "I haven't been trained yet, so there are no borders to find. Go back a step and press Play, or press Play here." };
  if (mode === "tour" && step.id === "shares" && c.solved && c.q && Math.min(...c.q) >= TIE && Math.max(...c.q) <= TIE_MAX) return { face: "amazed", say: `There: ${c.pc.join("%, ")}%. Right next to where my three borders meet. Here I'm torn three ways.` };
  if (mode === "tour" && step.id === "island" && c.hidden >= 0 && c.since >= WATCH_STEPS && c.wrong >= 1) {
    return { face: "puzzled", say: c.hiddenWrong
      ? "See? I keep training and the hidden thing stays wrong. To reach it, its own kind would need an island, or a bay cut into the territory around it, and territories made of straight-line scores can't have holes or dents."
      : `I got the hidden thing right, but only by giving up ${c.others.join(" and ")}. Something always stays wrong here: territories made of straight-line scores can't have holes or dents.` };
  }
  if (mode === "tour" && step.id === "perceptron" && c.settled) return { face: "happy", say: "Settled: no mistakes in a whole round, so the perceptron stops. Its borders are straight, but they sit wherever its first working sort happened to land. Its probe shows raw scores, not percentages." };
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = c.solved || (c.trained && c.wrong === 0) ? "blep" : "happy";
  if (mode !== "free") return { face };
  return { face, say: c.isSoft ? "Softmax: press Play, then read the map with the probe." : "The multiclass perceptron: press Play and watch it settle." };
}

function apply(step) {
  const set = step.set || {};
  plane.pause();
  state.news = null;
  if (set.points === "start") { plane.setPoints(POINTS); state.touched = false; }
  if (set.brain) state.brain = set.brain;
  if (set.fresh) setBrain(state.brain);
  if (set.brush) plane.brush = set.brush;
  if ("bands" in set) state.bands = set.bands;
  if (set.points === "start") plane.probe = null;
  plane.clearMarks();
}

// ---------- wiring ----------
$$('input[name="brain"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { plane.pause(); setBrain(r.value); tour.draw(); } }));
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { plane.brush = r.value; tour.draw(); } }));
need("#show-bands").addEventListener("change", (e) => { state.bands = e.target.checked; tour.draw(); });
need("#restore-points").addEventListener("click", () => { plane.setPoints(POINTS); state.touched = false; setBrain(state.brain); tour.draw(); });

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
