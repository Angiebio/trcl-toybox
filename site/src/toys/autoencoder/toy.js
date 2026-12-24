// toy.js · the bench for Toy 3.3, "Squeeze and Rebuild": a linear autoencoder, one number wide.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (GPT's review): "settled" is checked against the best any line can do, and a squeezer
//   stuck on a saddle says so (and "Start the squeezer over" tries a new first guess); a live
//   "turn" reading for the swing challenge; step 5 waits for training before it names the odd one.
//
// Practical: autoencoderModel (models.js) runs the squeezer and rebuilder from autoencoder.js and
// draws its line, each thing's rebuild and the gap between them, through the plane widget (no
// kinds, no wash). This file adds the read-out for one tapped thing (the probe brush picks the
// nearest thing), Pearson's line, the ring on the worst rebuild, and the challenge:
//   close   trained by the learner until settled, within CLOSE_DEG of Pearson's line
//   odd     after settling, the worst-rebuilt thing is one the learner added or moved
//   swing   after settling, the line is at least SWING_DEG from where it settles on the starting points
// Presets never train (a fresh squeezer has 0 steps), so every tick is the learner's.
//
// Philosophical: the gap is the honest part of the picture. A rebuild that lands close says "you
// fit my pattern"; a long gap says "you don't", and that sentence is what outlier detection is.

import { createPlane } from "../../widgets/plane/plane.js";
import { autoencoderModel } from "../../widgets/plane/models.js";
import { squeeze, unsqueeze } from "../../widgets/plane/autoencoder.js";
import { POINTS, RATE, CAP, CLOSE_DEG, SWING_DEG, lineAngle, pearson, worst, bestOuch, startNumber } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:autoencoder";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f2 = (n) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(2);
const P0 = pearson(POINTS); // where the line settles on the starting points

const state = {
  touched: false,   // the learner added, moved or removed a thing since the last preset
  pca: false,
  picked: -1,       // the thing the probe last landed on
  start: 0,         // which first guess the squeezer started from (0: the tour's)
  done: { close: false, odd: false, swing: false },
};

const fresh = () => autoencoderModel({ start: startNumber(state.start), rate: RATE, cap: CAP });
let tour = null;
const plane = createPlane({ root: need("[data-plane]"), points: POINTS, model: fresh(), names: ["a thing"], marker: false, onUpdate });
plane.model.onPoints(plane.points);
plane.brush = "probe";
const svg = need(".plane-svg");

function onUpdate(evt) {
  if (evt.kind === "points" && evt.change !== "drop") state.touched = true;
  if (evt.kind === "probe" && evt.at) {
    // the probe picks the nearest thing (if it's close enough to mean it)
    let best = -1, bd = 0.08;
    plane.points.forEach((p, i) => { const d = Math.hypot(p.x[0] - evt.at[0], p.x[1] - evt.at[1]); if (d < bd) { bd = d; best = i; } });
    state.picked = best;
  }
  if (evt.kind === "points" && state.picked >= plane.points.length) state.picked = -1;
  tour?.draw();
}

function setFresh() {
  plane.setModel(fresh());
  plane.model.onPoints(plane.points);
  plane.clearMarks();
}

const nameOf = (p) => p.name || "this thing";
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  plane.showModel = show.includes("line");
  plane.editable = show.includes("points");
  svg.classList.toggle("probing", plane.brush === "probe");
  const pts = plane.points;
  const m = plane.model;
  m.points = pts;
  const P = pts.length >= 2 ? pearson(pts) : null;
  const W = pts.length >= 2 ? worst(m.ae, pts) : null;
  // Pearson's line, labelled a little way down-left of the middle, off to its upper-left side
  const lab = P ? (() => { const s = Math.sign(P.dir[0]) || 1, u = [s * P.dir[0], s * P.dir[1]];
    const q = [P.mean[0] - 0.22 * u[0] - 0.06 * u[1], P.mean[1] - 0.22 * u[1] + 0.06 * u[0]];
    return [Math.min(0.95, Math.max(0.05, q[0])), Math.min(0.95, Math.max(0.05, q[1]))]; })() : null;
  m.extra = state.pca && show.includes("pca") && P ? [{ kind: "line", w: P.w, b: P.b, cls: "pca", label: "PCA", labelAt: lab }] : [];
  m.odd = show.includes("odd") && W ? W.index : -1;
  plane.draw();

  const trained = m.steps > 0;
  const angle = P && m.squeezeLine() ? lineAngle(m.ae.d, P.dir) : NaN;
  const swing = m.squeezeLine() ? lineAngle(m.ae.d, P0.dir) : NaN;
  // settled but well short of the best any line can do: balanced on a saddle, not at the bottom
  const best = bestOuch(pts), now = pts.length ? m.avgOuch(pts) : 0;
  const stuck = m.settled && now > best + Math.max(1e-6, 0.02 * best);
  $$('input[name="brush"]').forEach((r) => { r.checked = r.value === plane.brush; });
  need("#show-pca").checked = state.pca;

  // numbers
  need("#n-steps").textContent = String(m.steps);
  need("#n-ouch").textContent = pts.length ? m.avgOuch(pts).toFixed(4) : "–";
  need("#n-angle").textContent = Number.isFinite(angle) ? `${angle.toFixed(angle < 1 ? 2 : 1)}°` : "–";
  need("#n-kept").textContent = P ? `${(P.kept * 100).toFixed(1)}%` : "–";
  need("#n-turn").textContent = Number.isFinite(swing) ? `${swing.toFixed(swing < 1 ? 2 : 0)}°` : "–";
  need("#n-best").textContent = pts.length >= 2 ? best.toFixed(4) : "–";

  // one thing, squeezed and rebuilt
  const i = state.picked;
  const p = i >= 0 ? pts[i] : null;
  const h = p ? squeeze(m.ae, p.x) : 0;
  const y = p ? unsqueeze(m.ae, h) : [0, 0];
  need("#sq-who").textContent = p ? `${nameOf(p)[0].toUpperCase()}${nameOf(p).slice(1)}` : "Tap a thing on the map to read it.";
  need("#sq-in1").textContent = p ? f2(p.x[0]) : "–";
  need("#sq-in2").textContent = p ? f2(p.x[1]) : "–";
  need("#sq-h").textContent = p ? f2(h) : "–";
  need("#sq-out1").textContent = p ? f2(y[0]) : "–";
  need("#sq-out2").textContent = p ? f2(y[1]) : "–";
  const miss = p ? Math.hypot(y[0] - p.x[0], y[1] - p.x[1]) : 0;
  need("#sq-miss").textContent = !p ? "" : `Missed by ${miss.toFixed(3)}${W && W.index === i && pts.length > 1 ? ` (the worst; the next worst misses by ${W.next.toFixed(3)})` : ""}.`;

  // the status line
  const st = need("#st-mistakes");
  st.textContent = !plane.showModel ? `${pts.length} things on the map` : stuck ? "Stuck" : m.settled ? "Settled" : m.capped ? "Paused: still creeping" : trained ? "Learning" : "First guess";
  st.dataset.good = String(plane.showModel && m.settled && !stuck);
  need("#st-more").textContent = !plane.showModel ? ""
    : stuck ? `my misses stopped shrinking, but Pearson's line does better (${best.toFixed(4)} against my ${now.toFixed(4)}); try “Start the squeezer over”`
    : m.settled ? `after ${m.steps} steps · ${Number.isFinite(angle) ? angle.toFixed(2) : "–"}° from Pearson's line`
    : m.capped ? `${CAP} steps since the last change; the ouch still falls, too slowly to see`
    : `${m.steps} steps · average squared miss ${m.avgOuch(pts).toFixed(4)}`;

  // the challenge
  const d = state.done;
  if (trained && m.settled && !stuck && angle < CLOSE_DEG) d.close = true;
  if (trained && m.settled && !stuck && W && pts[W.index]?.mine && W.miss > W.next) d.odd = true;
  if (trained && m.settled && !stuck && state.touched && swing >= SWING_DEG) d.swing = true;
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
    ? "All three. One number rebuilt the pattern, the misses found the odd one, and a crowd showed how odd ones can hide."
    : `${n} of 3 done.`;
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === 3 && !saved.solved)) tour.save({ done: { ...d }, ...(n === 3 ? { solved: true } : {}) });
  cardNow = { trained, settled: m.settled, stuck, steps: m.steps, angle, swing, W, pts, picked: i, touched: state.touched };
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  const nm = (k) => (c.pts[k]?.name || "an ordinary thing");
  if (c.stuck) return { face: "puzzled", say: "Stuck! My misses stopped shrinking, but Pearson's line does better. My first guess must be balanced on a saddle, where every slope is flat. Press “Start the squeezer over” for a different first guess." };
  if (mode === "tour" && step.id === "train" && c.settled) return { face: "blep", say: `Settled after ${c.steps} steps. My line now runs right along the cloud: the one direction where a single number can say the most about both size and weight.` };
  if (mode === "tour" && (step.id === "pearson" || step.id === "odd") && !c.trained) return { face: "puzzled", say: "I haven't trained yet, so my line is still my first guess. Press Play (or go back a step) and let me settle first." };
  if (mode === "tour" && step.id === "pearson" && c.settled) return { face: "amazed", say: `${c.angle.toFixed(2)} degrees apart. My squeezer found Pearson's line on its own, just by shrinking its squared misses. Each rebuild now lands at the foot of a straight-across line from its thing, to within a thousandth of the map's width.` };
  if (mode === "tour" && step.id === "odd" && c.settled && c.W) return { face: "happy", say: `Now the ring is on ${nm(c.W.index)}. Its gap is ${(c.W.miss / c.W.next).toFixed(1)} times as long as the next longest. Everything else fits my one-number pattern well; that one is my first candidate for odd.` };
  if (mode === "tour" && step.id === "odd" && c.trained && !c.settled) return { face: "happy", say: "Keep going: press Play until I settle, and watch who wears the ring when I do." };
  if (mode === "tour" && step.id === "masking" && c.settled && c.touched && c.swing >= SWING_DEG) return { face: "puzzled", say: `There it goes: my line turned ${c.swing.toFixed(0)} degrees. Now the odd things rebuild well, hiding their oddness (masking), and the one I rebuild worst is ${nm(c.W.index)}, an ordinary thing that now looks odd (swamping).` };
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = c.settled ? "blep" : "happy";
  if (mode !== "free") return { face };
  return { face, say: "Everything's yours: add things, drag them, press Play, and tap a thing to read its squeeze." };
}

function apply(step) {
  const set = step.set || {};
  plane.pause();
  if (set.points === "start") { plane.setPoints(POINTS); state.touched = false; state.picked = -1; }
  if (set.fresh) { state.start = 0; setFresh(); }
  if (set.brush) plane.brush = set.brush;
  if ("pca" in set) state.pca = set.pca;
  plane.clearMarks();
}

// ---------- wiring ----------
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { plane.brush = r.value; tour.draw(); } }));
need("#show-pca").addEventListener("change", (e) => { state.pca = e.target.checked; tour.draw(); });
need("#restore-points").addEventListener("click", () => { plane.setPoints(POINTS); state.touched = false; state.picked = -1; tour.draw(); });
need("#new-start").addEventListener("click", () => { state.start += 1; setFresh(); tour.draw(); });

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();
