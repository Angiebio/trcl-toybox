// models.js · learners the plane widget can train, each wrapped in the same small shape.
// v0.4 · 24DEC2026 · Flame Johnson (v0.4: fourLinesModel's pull arrows point into their points, from the
//   line's side, because the LINE is what moves toward a far point; Gemini caught them backwards)
// v0.3 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.3 (Toy 6.1): rbfModel, a radial basis function network: up to two bumps (draggable handles,
//   rings at one and two widths) and a straight line in bump space read from another map's
//   perceptron. Uses the v0.3 handles() / moveHandle() shape (plane.js).
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (batch 2, Chapter 3): fourLinesModel (perceptron, least squares, SVM and logistic
//   regression on one map, one of them in focus), softmaxModel and mcPerceptronModel (three kinds,
//   exact territories), autoencoderModel (no kinds and no wash: a line, and each point's rebuild).
//
// Practical: plane.js knows nothing about perceptrons or networks. It talks to a "model" with
// this shape (documented once here, and at the top of plane.js):
//
//   id                    "perceptron", "mlp", …
//   predict(x)            the class (0 or 1; later toys may return 0…K−1) at map point x = [x1, x2]
//   sure(x)               optional, 0…1: how strongly; the shading gets deeper with it
//   line()                optional: { w, b } when the boundary is one straight line, drawn exactly
//   setLine({ w, b })     optional: a hand-drawn line (the widget's knobs call this)
//   pinned                optional boolean: the line must pass through the origin (no bias)
//   overlays()            optional: extra marks, e.g. [{ kind: "line", w, b, label: "h1" }]
//   tick(points)          one training beat; returns what happened, e.g. ("nudge-k"/"check-k":
//                         a judged point with no single line, v0.2)
//                         { kind: "nudge", index, before, after } or { kind: "step", loss }
//   done(points)          true when training has nothing left to do (play stops by itself)
//   reset()               back to the model's own starting point
//   mistakes(points)      how many points sit on the wrong side
//   numbers()             [{ id, label, value, digits }] for the read-out beside the map
//   focus                 index of the point being judged right now (Siggy's marker), or −1
//   speeds                { slow, medium, fast } training beats per second
//   onPoints(points)      optional: the learner changed the points (adapters reset their streaks)
//   v0.2 additions, all optional (plane.js v0.2 reads them):
//   regions()             [{ c, poly }]: exact territories, drawn instead of the sampled wash
//   edges()               [[a, b], …]: border segments, drawn in ink instead of line()
//   edgeClass             extra CSS class for the line() border (a teacher's own color)
//   isWrong(p)            whether a point counts as a mistake (else predict() ≠ c, or on the line)
//   wash                  false: no territories or border at all (an unsupervised map)
//   unlabeled             true: points have no kinds (drawn neutral, never "wrong")
//   summary(points)       a sentence for the screen reader when the map is unlabeled
//   v0.3 additions, optional (plane.js v0.3 reads them):
//   handles()             [{ at, label, cls }]: things the learner drags that aren't points
//   moveHandle(i, at)     a handle was dragged to `at`
//
// Later toys add adapters here, not new widgets: least squares and logistic regression (a
// line() plus a step), a linear SVM (line() plus overlays() for the margins), softmax (predict
// returns 0…K−1), RBF networks (overlays() of kind "circle" for the centers), ensembles
// (overlays() of faint member lines).
//
// Philosophical: the map is the same notebook page for every learner. Only the pencil changes.

import * as P from "./perceptron.js";
import * as N from "./mlp.js";
import * as Lin from "./linear.js";
import * as SM from "./softmax.js";
import * as AE from "./autoencoder.js";
import * as R from "./rbf.js";
import { BOX } from "./geometry.js";
import { clipPoly } from "./geometry.js";
import { clip } from "./lines.js";

const copyLine = (l) => ({ w: [...l.w], b: l.b, bias: l.bias });

/**
 * Rosenblatt's perceptron, one point checked per beat, in order, round and round.
 * start: { w: [w1, w2], b }; bias: may the mood change; rate: the nudge size.
 */
export function perceptronModel({ start, bias = true, rate = 0.5 }) {
  const m = {
    id: "perceptron",
    rate,
    line0: { w: [...start.w], b: start.b, bias },
    state: null,
    cursor: 0,     // the next point to check
    streak: 0,     // checks in a row with no nudge (n in a row means every point is right)
    checks: 0,     // points checked since the reset
    nudges: 0,     // mistakes learned from since the reset
    passes: 0,     // full rounds of the points since the reset
    focus: -1,
    speeds: { slow: 2, medium: 8, fast: 600 },
    get pinned() { return !m.state.bias; },
    set bias(on) {
      m.state.bias = on;
      if (!on) m.state.b = 0; // no mood: the line goes back through the corner
      m.streak = 0;
    },
    get bias() { return m.state.bias; },
    reset() {
      // back to the starting line, keeping the mood switch where the learner left it
      const bias = m.state ? m.state.bias : m.line0.bias;
      m.state = { w: [...m.line0.w], b: bias ? m.line0.b : 0, bias };
      m.cursor = 0; m.streak = 0; m.checks = 0; m.nudges = 0; m.passes = 0; m.focus = -1;
    },
    predict: (x) => (P.score(m.state, x) > 0 ? 1 : 0),
    // how far from the line, squashed: points near the line get a paler wash
    sure: (x) => {
      const n = Math.hypot(m.state.w[0], m.state.w[1]) || 1;
      return Math.min(1, Math.abs(P.score(m.state, x)) / n / 0.25);
    },
    line: () => ({ w: [...m.state.w], b: m.state.b }),
    setLine({ w, b }) {
      m.state.w = [...w];
      m.state.b = m.state.bias ? b : 0;
      m.streak = 0;
    },
    tick(points) {
      if (!points.length) return { kind: "idle" };
      const index = m.cursor % points.length;
      const before = copyLine(m.state);
      const nudged = P.learn(m.state, points[index], m.rate);
      m.focus = index;
      m.checks++;
      m.cursor = index + 1;
      if (m.cursor >= points.length) { m.cursor = 0; m.passes++; }
      if (nudged) { m.nudges++; m.streak = 0; } else m.streak++;
      return { kind: nudged ? "nudge" : "check", index, before, after: copyLine(m.state) };
    },
    done: (points) => points.length > 0 && m.streak >= points.length,
    mistakes: (points) => P.mistakes(m.state, points),
    onPoints(points) {
      m.streak = 0;
      if (m.cursor >= points.length) m.cursor = 0;
      if (m.focus >= points.length) m.focus = -1;
    },
    numbers() {
      const out = [
        { id: "w1", label: "pull of wiggle (w₁)", value: m.state.w[0], digits: 2 },
        { id: "w2", label: "pull of size (w₂)", value: m.state.w[1], digits: 2 },
        { id: "b", label: m.state.bias ? "mood (bias, b)" : "mood (bias, b): pinned at 0", value: m.state.b, digits: 2 },
      ];
      return out;
    },
  };
  m.reset();
  return m;
}

/**
 * A tiny two-layer network: `hidden` units with a bend ("tanh") or none ("none"), one sigmoid
 * output, plain gradient descent on log loss. One beat is one step over all the points.
 */
export function mlpModel({ hidden = 2, bend = "tanh", seed = 1, rate = 1, solvedLoss = 0.15 }) {
  const m = {
    id: "mlp",
    hidden, bend, seed, rate,
    net: null,
    steps: 0,
    loss: NaN,
    focus: -1,
    speeds: { slow: 20, medium: 80, fast: 400 },
    reset() { m.net = N.makeNet({ hidden: m.hidden, bend: m.bend, seed: m.seed }); m.steps = 0; m.loss = NaN; },
    predict: (x) => (N.run(m.net, x).a > 0.5 ? 1 : 0),
    sure: (x) => Math.min(1, Math.abs(N.run(m.net, x).a - 0.5) * 2.4),
    score: (x) => N.run(m.net, x).a - 0.5,
    // each hidden unit's own line, where its total crosses zero
    overlays: () => m.net.units.map((u, i) => ({ kind: "line", w: [...u.w], b: u.b, label: `h${i + 1}` })),
    tick(points) {
      if (!points.length) return { kind: "idle" };
      m.loss = N.step(m.net, points, m.rate);
      m.steps++;
      return { kind: "step", loss: m.loss };
    },
    // solved: every point right, and the log loss low enough that the answer isn't a coin flip
    done: (points) => points.length > 0 && N.mistakes(m.net, points) === 0 && lossOf(m.net, points) < solvedLoss,
    mistakes: (points) => N.mistakes(m.net, points),
    numbers: () => [
      { id: "steps", label: "steps downhill", value: m.steps, digits: 0 },
      { id: "loss", label: "ouch (log loss)", value: Number.isFinite(m.loss) ? m.loss : NaN, digits: 3 },
    ],
  };
  m.reset();
  return m;
}

/** Average log loss of a network on the points (the number training pushes down). */
export function lossOf(net, points) {
  if (!points.length) return 0;
  let s = 0;
  for (const p of points) {
    const a = N.run(net, p.x).a;
    s -= Math.log(Math.max(p.c === 1 ? a : 1 - a, 1e-12));
  }
  return s / points.length;
}


// ---------- v0.2: Chapter 3 ----------

/** The four teachers of Toy 3.1, in the order the page introduces them. */
export const TEACHERS = ["perceptron", "squares", "svm", "logistic"];
const SHORT = { perceptron: "P", squares: "LS", svm: "SVM", logistic: "LR" };

/**
 * Four ways to draw a line on the same points (linear.js), each at its own best, recomputed
 * whenever the points change. One teacher is in focus: its line is the ink and the wash, its
 * mistakes are the dashed rings, and (with `tugs`) each point wears a halo as big as its tug.
 * The others are thin colored lines. Nothing trains step by step here, except a perceptron that
 * can't settle: `wander(points)` gives it one more round (the toy calls it on a timer).
 * C: the SVM's price per unit of trespass; lambda: logistic regression's penalty on big pulls.
 */
export function fourLinesModel({ C = 100, lambda = 0.1, rounds = 1000 } = {}) {
  const m = {
    id: "four-lines",
    C, lambda, rounds,
    fits: {},                     // teacher → { w, b, … } or null (one kind missing)
    shown: new Set(TEACHERS),     // which teachers' lines are on the map
    tugs: false,                  // halos on the focused teacher's points
    street: false,                // the SVM's street edges
    points: [],
    focus: -1,                    // (the plane's: no point is being judged here)
    teacher_: "svm",
    /** The teacher in focus: its line is the ink and the wash. */
    get teacher() { return m.teacher_; },
    set teacher(t) { if (!TEACHERS.includes(t)) throw new Error(`fourLinesModel: no teacher "${t}"`); m.teacher_ = t; },
    speeds: { slow: 1, medium: 1, fast: 1 },
    fit(points) {
      m.points = points;
      m.fits = {
        perceptron: Lin.perceptron(points, m.rounds),
        squares: points.length ? Lin.leastSquares(points) : null,
        svm: Lin.svm(points, m.C),
        logistic: Lin.logistic(points, m.lambda),
      };
    },
    /** One more round for a perceptron that can't settle. Returns true if its line moved. */
    wander(points) {
      const f = m.fits.perceptron;
      if (!f || f.settled) return false;
      const line = { w: [...f.w], b: f.b, bias: true };
      const n = P.pass(line, points, 1);
      m.fits.perceptron = { w: line.w, b: line.b, settled: n === 0, rounds: f.rounds + 1 };
      return true;
    },
    lineOf: (t) => (m.fits[t] ? { w: [...m.fits[t].w], b: m.fits[t].b } : null),
    line: () => m.lineOf(m.teacher) || { w: [0, 0], b: -1 },
    get edgeClass() { return `t-${m.teacher}`; },
    predict: (x) => (Lin.score(m.line(), x) > 0 ? 1 : 0),
    mistakesOf: (t, points) => {
      const l = m.lineOf(t);
      return l ? points.filter((p) => Lin.margin(l, p) <= 0).length : points.length;
    },
    mistakes: (points) => m.mistakesOf(m.teacher, points),
    /** Each point's tug on teacher t's line, in the units of its own ouch. */
    tugsOf(t, points) {
      const l = m.lineOf(t);
      if (!l) return points.map(() => 0);
      if (t === "svm") return [...m.fits.svm.tugs];
      return points.map((p) => Lin.tug[t === "squares" ? "squares" : t === "logistic" ? "log" : "perceptron"](Lin.margin(l, p)));
    },
    // Where a teacher's label sits: near the upper end of its line, each teacher a little further
    // along it, and a hair to the right, so four labels don't pile up where the lines meet.
    labelSpot(t) {
      const l = m.lineOf(t);
      const seg = l && clip(l.w, l.b);
      if (!seg) return null;
      const [top, bot] = seg[0][1] >= seg[1][1] ? seg : [seg[1], seg[0]];
      const f = 0.05 + 0.09 * TEACHERS.indexOf(t);
      return [top[0] + (bot[0] - top[0]) * f + 0.035, top[1] + (bot[1] - top[1]) * f];
    },
    overlays() {
      const out = [];
      for (const t of TEACHERS) {
        if (!m.shown.has(t)) continue;
        const l = m.lineOf(t);
        if (!l) continue;
        if (t !== m.teacher) out.push({ kind: "line", w: l.w, b: l.b, cls: `teacher t-${t}`, label: SHORT[t], labelAt: m.labelSpot(t) || undefined });
        else if (m.labelSpot(t)) out.push({ kind: "text", at: m.labelSpot(t), text: SHORT[t], cls: `teacher inked t-${t}` });
      }
      if (m.street && m.fits.svm && (m.shown.has("svm"))) {
        const { w, b } = m.fits.svm;
        out.push({ kind: "line", w, b: b - 1, cls: "street" }, { kind: "line", w, b: b + 1, cls: "street" });
      }
      if (m.tugs && m.lineOf(m.teacher)) {
        const tg = m.tugsOf(m.teacher, m.points);
        const top = Math.max(0, ...tg);
        const l = m.lineOf(m.teacher);
        m.points.forEach((p, i) => {
          if (top <= 0 || tg[i] <= 1e-6 * top) return;
          // the halo's width beyond the point's own mark carries the tug, pictured or not
          const r = (p.key ? 21 : 9) + 3 + 13 * Math.sqrt(tg[i] / top);
          out.push({ kind: "dot", at: p.x, r, cls: `tug t-${m.teacher}` });
          // least squares is the one teacher that tugs a point's score DOWN when it's past ±1, so it
          // pulls its line toward that point. The arrow shows the line's motion: it starts on the line's
          // side of the mark and points into the point (least squares' line follows a far point's drag)
          if (m.teacher === "squares" && Lin.margin(l, p) > 1) {
            const n = Math.hypot(l.w[0], l.w[1]), s = Lin.score(l, p.x) > 0 ? -1 : 1;
            const u = [s * l.w[0] / n, s * l.w[1] / n];          // toward the line
            const r0 = (p.key ? 25 : 13) / 348, r1 = r0 + 0.055;  // from the mark's edge, a short way
            out.push({ kind: "arrow", a: [p.x[0] + u[0] * r1, p.x[1] + u[1] * r1], b: [p.x[0] + u[0] * r0, p.x[1] + u[1] * r0], cls: "pull" });
          }
        });
      }
      return out;
    },
    tick: () => ({ kind: "idle" }),
    done: () => true,
    reset() {},
    onPoints(points) { m.fit(points); },
    numbers: () => [],
  };
  return m;
}

/** True while every kind's numbers are identical (a fresh start): a dead heat everywhere, no guess yet. */
export const deadHeat = (c) => c.w.every((w, k) => w[0] === c.w[0][0] && w[1] === c.w[0][1] && c.b[k] === c.b[0]);

/** Each kind's territory (where its score wins) inside the map, and the borders between them. */
export function territories(c) {
  const K = c.b.length;
  const box = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const out = [];
  for (let k = 0; k < K; k++) {
    let poly = box;
    for (let j = 0; j < K && poly.length; j++) {
      if (j === k) continue;
      const w = [c.w[k][0] - c.w[j][0], c.w[k][1] - c.w[j][1]], b = c.b[k] - c.b[j];
      if (Math.abs(w[0]) < 1e-12 && Math.abs(w[1]) < 1e-12 && Math.abs(b) < 1e-12) { poly = []; break; } // a dead heat everywhere
      poly = clipPoly(poly, w, b);
    }
    if (poly.length >= 3) out.push({ c: k, poly });
  }
  return out;
}
/** The borders: territory edges that aren't the map's own frame, each drawn once. */
export function borders(regions) {
  const onFrame = (a, b) => [0, 1].some((v) => (Math.abs(a[0] - v) < 1e-9 && Math.abs(b[0] - v) < 1e-9) || (Math.abs(a[1] - v) < 1e-9 && Math.abs(b[1] - v) < 1e-9));
  const seen = new Set(), out = [];
  for (const { poly } of regions) {
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9 || onFrame(a, b)) continue;
      const key = [a, b].map((p) => p.map((v) => v.toFixed(6)).join(",")).sort().join(";");
      if (seen.has(key)) continue;
      seen.add(key);
      out.push([a, b]);
    }
  }
  return out;
}

/**
 * A softmax classifier (softmax.js): one score per kind, plain gradient descent on the average log
 * ouch plus a small penalty on big pulls. One beat is one step over all the points. Done when every
 * point is right and the average ouch is under `solvedLoss`.
 */
export function softmaxModel({ kinds = 3, rate = 2, lambda = 0.001, solvedLoss = 0.15 } = {}) {
  const m = {
    id: "softmax",
    kinds, rate, lambda, solvedLoss,
    c: null, steps: 0, loss: NaN, focus: -1,
    speeds: { slow: 3, medium: 12, fast: 60 },
    reset() { m.c = SM.makeClassifier(m.kinds); m.steps = 0; m.loss = NaN; },
    predict: (x) => SM.winner(m.c, x),
    isWrong: (p) => !deadHeat(m.c) && SM.isWrong(m.c, p), // no rings before there's any guess
    shares: (x) => SM.shares(SM.scores(m.c, x)),
    regions: () => territories(m.c),
    edges: () => borders(territories(m.c)),
    extra: [],                    // marks from the toy (each kind's rubber band, say)
    overlays: () => m.extra,
    tick(points) {
      if (!points.length) return { kind: "idle" };
      m.loss = SM.step(m.c, points, m.rate, m.lambda);
      m.steps++;
      return { kind: "step", loss: m.loss };
    },
    avgOuch: (points) => (points.length ? points.reduce((s, p) => s + SM.ouch(m.c, p), 0) / points.length : 0),
    done: (points) => points.length > 0 && SM.mistakes(m.c, points) === 0 && m.avgOuch(points) < m.solvedLoss,
    summary: (points) => (deadHeat(m.c) ? "No guess yet." : `${SM.mistakes(m.c, points)} in the wrong territory.`),
    mistakes: (points) => SM.mistakes(m.c, points),
    numbers: () => [],
  };
  m.reset();
  return m;
}

/** The multiclass perceptron (softmax.js, perceptronLearn): one point per beat, in order. */
export function mcPerceptronModel({ kinds = 3 } = {}) {
  const m = {
    id: "mc-perceptron",
    kinds,
    c: null, cursor: 0, streak: 0, nudges: 0, passes: 0, focus: -1,
    speeds: { slow: 2, medium: 8, fast: 400 },
    reset() { m.c = SM.makeClassifier(m.kinds); m.cursor = 0; m.streak = 0; m.nudges = 0; m.passes = 0; m.focus = -1; },
    predict: (x) => SM.winner(m.c, x),
    isWrong: (p) => !deadHeat(m.c) && SM.isWrong(m.c, p), // no rings before there's any guess
    regions: () => territories(m.c),
    edges: () => borders(territories(m.c)),
    extra: [],
    overlays: () => m.extra,
    tick(points) {
      if (!points.length) return { kind: "idle" };
      const index = m.cursor % points.length;
      const nudged = SM.perceptronLearn(m.c, points[index]);
      m.focus = index;
      m.cursor = index + 1;
      if (m.cursor >= points.length) { m.cursor = 0; m.passes++; }
      if (nudged) { m.nudges++; m.streak = 0; } else m.streak++;
      return { kind: nudged ? "nudge-k" : "check-k", index };
    },
    done: (points) => points.length > 0 && m.streak >= points.length,
    mistakes: (points) => SM.mistakes(m.c, points),
    summary: (points) => (deadHeat(m.c) ? "No guess yet." : `${SM.mistakes(m.c, points)} in the wrong territory.`),
    onPoints(points) { m.streak = 0; if (m.cursor >= points.length) m.cursor = 0; if (m.focus >= points.length) m.focus = -1; },
    numbers: () => [],
  };
  m.reset();
  return m;
}

/**
 * A linear autoencoder (autoencoder.js) squeezing each point through one number. No kinds and no
 * wash: overlays draw the line every rebuild lands on, and a thin gap from each point to its
 * rebuild. One beat is one step downhill over all the points. Settled (done) after ten steps in a
 * row that each lower the average ouch by less than a ten-millionth of itself, or by less than
 * 1e-12 outright; or stopped (capped) after `cap` steps since the points changed, still creeping.
 * On a nearly round cloud "settled" can come a degree or so short of Pearson's line:
 * the best line is barely better than its neighbors there, so descent creeps. (Rate 0.5 is at
 * the edge of stable here: its ouch sometimes rises for a step, so a "tiny change" test alone
 * would call a wobble settled. The tests check the rule against Pearson's line.)
 */
export function autoencoderModel({ start, rate = 0.3, cap = 6000 }) {
  if (!start) throw new Error("autoencoderModel: no start");
  const m = {
    id: "autoencoder",
    rate, start0: structuredClone(start),
    ae: null, steps: 0, loss: NaN, prev: NaN, calm: 0, since: 0, cap, focus: -1,
    wash: false, unlabeled: true,
    points: [],
    odd: -1,                      // a point to ring (the worst rebuilt), or -1
    extra: [],                    // more marks from the toy (Pearson's line, say)
    speeds: { slow: 20, medium: 80, fast: 400 },
    reset() { m.ae = structuredClone(m.start0); m.steps = 0; m.loss = NaN; m.prev = NaN; m.calm = 0; m.since = 0; },
    /** Settled: the ouch has stopped falling (ten tiny steps in a row). */
    get settled() { return m.calm >= 10; },
    /** Stopped by the cap: `cap` steps since the points changed and still creeping, too slowly to see. */
    get capped() { return m.calm < 10 && m.since >= m.cap; },
    predict: () => 0,
    rebuild: (x) => AE.rebuild(m.ae, x),
    ouchOf: (x) => AE.ouch(m.ae, x),
    avgOuch: (points) => (points.length ? points.reduce((s, p) => s + AE.ouch(m.ae, p.x), 0) / points.length : 0),
    /** The line every rebuild lands on: { w, b } in the plane's form, or null if it has collapsed. */
    squeezeLine() {
      const { d, a } = m.ae;
      if (Math.hypot(d[0], d[1]) < 1e-12) return null;
      const w = [-d[1], d[0]];
      return { w, b: -(w[0] * a[0] + w[1] * a[1]) };
    },
    overlays() {
      const out = [];
      const l = m.squeezeLine();
      if (l) out.push({ kind: "line", w: l.w, b: l.b, cls: "squeeze" });
      m.points.forEach((p) => {
        const y = AE.rebuild(m.ae, p.x);
        out.push({ kind: "seg", a: p.x, b: y, cls: "rebuild-gap" });
        out.push({ kind: "dot", at: y, r: 4.5, cls: "rebuild" });
      });
      if (m.odd >= 0 && m.odd < m.points.length) out.push({ kind: "ring", at: m.points[m.odd].x, r: m.points[m.odd].key ? 30 : 16, cls: "odd" });
      return [...out, ...m.extra]; // the toy's marks on top (Pearson's line can sit right on the squeeze line)
    },
    tick(points) {
      if (!points.length) return { kind: "idle" };
      m.prev = m.loss;
      m.loss = AE.step(m.ae, points, m.rate);
      m.steps++;
      m.since++;
      const fell = m.prev - m.loss;
      // tiny relative to the ouch, or tiny outright (a very thin cloud has almost no ouch left)
      m.calm = Number.isFinite(fell) && fell >= 0 && (fell < 1e-7 * m.loss || fell < 1e-12) ? m.calm + 1 : 0;
      return { kind: "step", loss: m.loss };
    },
    done: (points) => points.length > 0 && (m.settled || m.capped),
    mistakes: () => 0,
    onPoints(points) { m.points = points; m.prev = NaN; m.calm = 0; m.since = 0; },
    summary: (points) => `Average rebuild ouch ${m.avgOuch(points).toFixed(4)}.`,
    numbers: () => [],
  };
  m.reset();
  return m;
}


// ---------- v0.3: Chapter 6 ----------

/**
 * A radial basis function network on the map (Toy 6.1). bumps: [A, B], each [x, y] or null (no bump
 * there); width: every bump's width, in map units; cut(): the straight line in bump space,
 * { w: [wA, wB], b }, usually read from a perceptron on a second map that shows bump space. The
 * border here is that cut pulled back onto the map: a circle for one bump, a curve for two.
 * (It is called `cut`, not `line`, on purpose: plane.js draws any model's line() as a straight
 * border on its own map, and this model's border isn't straight. The play-through caught that.)
 * Mistakes use the perceptron's rule (on the border counts as wrong), through the very same score,
 * so the two maps always agree. marks: [{ at, href, size, cls }] landmark pictures from the toy.
 */
export function rbfModel({ bumps, width = 0.13, cut }) {
  if (typeof cut !== "function") throw new Error("rbfModel: cut must be a function returning { w, b }");
  const LABELS = ["A", "B"];
  const m = {
    id: "rbf",
    bumps, width, cut,
    marks: [],
    focus: -1,
    speeds: { slow: 1, medium: 1, fast: 1 },
    score: (x) => R.score(x, m.bumps, m.width, m.cut()),
    predict: (x) => (m.score(x) > 0 ? 1 : 0),
    sure: (x) => {
      const l = m.cut();
      return Math.min(1, Math.abs(m.score(x)) / (0.25 * Math.max(0.5, Math.hypot(l.w[0], l.w[1]))));
    },
    isWrong: (p) => (p.c === 1 ? 1 : -1) * m.score(p.x) <= 0,
    mistakes: (points) => points.filter((p) => m.isWrong(p)).length,
    overlays() {
      const out = m.marks.map((k) => ({ kind: "image", at: k.at, href: k.href, size: k.size, cls: k.cls }));
      m.bumps.forEach((c) => {
        if (!c) return;
        out.push({ kind: "ring", at: c, r: m.width * BOX.size, cls: "bump" });
        out.push({ kind: "ring", at: c, r: 2 * m.width * BOX.size, cls: "bump far" });
      });
      return out;
    },
    handles: () => m.bumps.map((c, k) => (c ? { at: [...c], label: LABELS[k] } : null)).filter(Boolean),
    moveHandle(i, at) {
      const live = m.bumps.map((c, k) => (c ? k : -1)).filter((k) => k >= 0);
      if (live[i] === undefined) return;
      m.bumps[live[i]] = [...at];
    },
    tick: () => ({ kind: "idle" }),
    done: () => true,
    reset() {},
    numbers: () => [],
  };
  return m;
}
