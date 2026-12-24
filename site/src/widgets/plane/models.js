// models.js · learners the plane widget can train, each wrapped in the same small shape.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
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
//   tick(points)          one training beat; returns what happened, e.g.
//                         { kind: "nudge", index, before, after } or { kind: "step", loss }
//   done(points)          true when training has nothing left to do (play stops by itself)
//   reset()               back to the model's own starting point
//   mistakes(points)      how many points sit on the wrong side
//   numbers()             [{ id, label, value, digits }] for the read-out beside the map
//   focus                 index of the point being judged right now (Siggy's marker), or −1
//   speeds                { slow, medium, fast } training beats per second
//   onPoints(points)      optional: the learner changed the points (adapters reset their streaks)
//
// Later toys add adapters here, not new widgets: least squares and logistic regression (a
// line() plus a step), a linear SVM (line() plus overlays() for the margins), softmax (predict
// returns 0…K−1), RBF networks (overlays() of kind "circle" for the centres), ensembles
// (overlays() of faint member lines).
//
// Philosophical: the map is the same notebook page for every learner. Only the pencil changes.

import * as P from "./perceptron.js";
import * as N from "./mlp.js";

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
