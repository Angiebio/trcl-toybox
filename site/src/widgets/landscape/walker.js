// widgets/landscape/walker.js · a walker on a hill: where she is, where she's been, how it's going.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (Toys 4.3, 4.6, 4.7): an optimizer's next() also gets a fifth argument, the hill itself,
//   as { slope(w), curve(w) }, so Nesterov can feel the ground where it would coast to and Newton can
//   read the curvature; an optimizer can hand back a `note` (the leash keeps what it cut), kept on
//   the stride. Old optimizers ignore both, so Toys 2.3, 2.4 and 2.6 walk exactly as before.
// v0.1: first walker.
//
// Practical: createWalker() takes a surface (surface.js), a start, and an OPTIMIZER, and gives back
// a walk you can step one stride at a time. An optimizer is a small object:
//   { name, init(w) -> state, next(w, g, state, t, hill) -> { w, state, size, note? } }
// `g` is the slope the walker felt this step, `t` counts steps from 0, `size` is the learning rate it
// used (so a page can show it turning down). The stride itself is size × g, so its length depends on
// the slope too. gd() below is plain gradient descent, with or without
// shrinking steps. Later toys add their own beside it without touching the walker: momentum and
// Adam keep a velocity in `state` (Toy 4.6), Newton's method reads the surface's curvature (4.7),
// and gradient clipping wraps another optimizer and trims `g` first (4.3). Several walkers can
// share one surface and one map (the optimizer race): each is its own createWalker().
//
// The slope can come from somewhere other than the whole surface: pass `feel(w, t)` returning a
// slope, or { g, info } to keep notes about the step (Toy 2.4 keeps which weigh-ins were dealt).
//
// Philosophical: a walk is a record, not just a position. Every stride is kept (where, how wrong,
// which way, how big), because the lesson is often in the path: the crawl, the zigzag, the leap.

import { step } from "./hill.js";
import { shrink } from "./batch.js";
import { curveAt } from "./surface.js";

/** Plain gradient descent: w <- w − size × g, where `size` is the learning rate (a multiplier on the
 *  slope, not a distance), optionally turned down as 1/(1 + k·t). */
export function gd({ size, decay = 0 }) {
  if (!(size > 0)) throw new Error(`gd: the learning rate must be above zero, got ${size}`);
  return {
    name: decay ? "gd-decay" : "gd",
    init: () => ({}),
    next: (w, g, state, t) => {
      const s = decay ? shrink(size, t, decay) : size;
      return { w: step(w, g, s), state, size: s };
    },
  };
}

const dot = (a, b) => a[0] * b[0] + a[1] * b[1];

/**
 * A walk on a surface.
 * @param ring       a loss level: at or below it she's on her cushion ("arrived")
 * @param stopOnArrival  stop walking at the cushion (Toy 2.3), or keep going to see if she stays (2.4)
 * @param maxSteps   she gets tired after this many steps
 * @param margin     how far past the map's window (as a fraction of its span) counts as flying off
 */
export function createWalker({ surface, start, optimizer, feel = null, ring = -Infinity, stopOnArrival = true, maxSteps = 300, margin = 0 }) {
  if (!surface || typeof surface.loss !== "function" || typeof surface.grad !== "function") throw new Error("createWalker: needs a surface with loss() and grad()");
  if (!optimizer || typeof optimizer.next !== "function") throw new Error("createWalker: needs an optimizer with next()");
  const { x: [x0, x1], y: [y0, y1] } = surface.window;
  const mx = (x1 - x0) * margin, my = (y1 - y0) * margin;
  const offMap = ([x, y]) => !(x >= x0 - mx && x <= x1 + mx && y >= y0 - my && y <= y1 + my);
  let state = optimizer.init(start);
  // what an optimizer may ask of the hill beyond the slope it was handed (Nesterov, Newton)
  const hill = { slope: (w) => surface.grad(w), curve: (w) => curveAt(surface, w) };

  const walk = {
    start: [...start],
    path: [[...start]],            // every position, start first
    losses: [surface.loss(start)], // the ouch at each position
    strides: [],                   // { g, size, move, info, note? } for each step taken
    turns: 0,                      // steps that turned back on the one before (a zigzag)
    arrivedAt: null,               // the first step number on the cushion
    onRing: [],                    // for each step, was she on the cushion after it?
    t: 0,
    status: surface.loss(start) <= ring ? "arrived" : "ready", // ready | walking | arrived | flew | tired
    get at() { return walk.path[walk.path.length - 1]; },
    get loss() { return walk.losses[walk.losses.length - 1]; },
    get done() { return walk.status === "flew" || walk.status === "tired" || (stopOnArrival && walk.status === "arrived"); },
    step() {
      if (walk.done) return null;
      const w = walk.at;
      const felt = feel ? feel(w, walk.t) : surface.grad(w);
      const g = Array.isArray(felt) ? felt : felt.g;
      const info = Array.isArray(felt) ? null : felt.info ?? null;
      const r = optimizer.next(w, g, state, walk.t, hill);
      state = r.state;
      const move = [r.w[0] - w[0], r.w[1] - w[1]];
      const prev = walk.strides[walk.strides.length - 1];
      if (prev && dot(prev.move, move) < 0) walk.turns++;
      walk.strides.push(r.note === undefined ? { g, size: r.size, move, info } : { g, size: r.size, move, info, note: r.note });
      walk.path.push(r.w);
      const L = surface.loss(r.w);
      walk.losses.push(L);
      walk.t++;
      const on = L <= ring;
      walk.onRing.push(on);
      if (on && walk.arrivedAt === null) walk.arrivedAt = walk.t;
      if (!Number.isFinite(L) || offMap(r.w)) walk.status = "flew";
      else if (on && stopOnArrival) walk.status = "arrived";
      else if (walk.t >= maxSteps) walk.status = "tired";
      else walk.status = "walking";
      return walk.strides[walk.strides.length - 1];
    },
    /** Walk until done (or `limit` more steps). Returns the walk. */
    run(limit = Infinity) {
      for (let k = 0; k < limit && !walk.done; k++) walk.step();
      return walk;
    },
  };
  return walk;
}
