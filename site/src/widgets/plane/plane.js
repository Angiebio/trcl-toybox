// plane.js · the plane widget: a map of two features where the learner places points and a model
// learns to split them. Reused by every toy that draws a boundary.
// v0.5 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.5: `plane.dragging`, true while a pointer or the keyboard is carrying a point, a knob, a
//   handle or the probe. Toys judge their challenge only when the map is at rest, so a tick can't be
//   earned halfway through a drag and then sit beside a map that's wrong again (the 24 Dec audit's
//   catch on Toys 1.2 and 1.8). Read-only; every earlier toy behaves exactly as before.
// v0.4 · 24DEC2026 · Flame Johnson (merging batch 3's two plane builders)
//   v0.4: both v0.3s below, together (the "path" and "image" overlay marks sit side by side).
// v0.3 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.3 (batch 3, Toy 5.6): a "path" overlay mark, many little segments drawn as one SVG path (a
//   kitten's curvy border, out of marching squares). Opt-in, so every earlier toy draws as before.
// v0.3 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.3 (Toy 6.1): handles, things the learner drags that aren't points (a model may offer
//   handles() → [{ at, label, cls }] and moveHandle(i, at); they're drawn in Plane.astro's handles
//   layer, grabbed before points with a finger-sized target, carried by keyboard with G like a
//   point, and reported as onUpdate({ kind: "handle", index, done })); an "image" overlay mark;
//   and the summary found by [data-plane-summary], so two maps can share a page. A model without
//   handles() draws and behaves exactly as in v0.2.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (batch 2, Chapter 3): more than two kinds (class 2 is a green triangle); exact region
//   polygons from model.regions(); maps with no wash at all (model.wash === false, for the
//   autoencoder); more overlay marks (seg, ring, dot, poly, an optional cls on each); a colored
//   boundary (model.edgeClass); unlabeled points (model.unlabeled); a "probe" brush that reads the
//   map without adding a point; a "grab" event when a drag starts; an "arrow" mark; and a keyboard
//   drag (G picks up the point nearest the cursor, the arrows carry it, G or Enter puts it down:
//   GPT's review of Toy 3.1, whose goal is a drag). Everything else is opt-in: toys 1.2, 1.3 and
//   1.8 draw exactly as before (tests/plane.test.js, their play scripts).
//
// Practical: markup comes from Plane.astro ([data-plane], the training bar, the summary line).
// A toy creates one plane and owns the rest of the page:
//
//   const plane = createPlane({
//     root,            // the [data-plane] element
//     points,          // [{ x: [x1, x2], c: 0|1, key?, name? }] (key: a thing's picture, /art/thing-<key>.webp)
//     model,           // a learner from models.js (its shape is documented there)
//     hand: false,     // show knobs so the learner can drag the line (straight models only)
//     marker: true,    // Siggy's face on the point being judged
//     names: ["not a toy", "a toy"],   // one name per kind (three for a three-kind map)
//     onUpdate(evt),   // evt.kind: "points" | "line" | "beat" | "settled" | "play" | "pause" | "reset"
//                      //   | "grab" (a drag of point evt.index begins) | "probe" (evt.at: the probe brush)
//                      //   | "handle" (v0.3: handle evt.index grabbed, moved, or dropped: evt.grab / evt.done)
//   });
//   plane.draw()                        // repaint from the model and points (call from your render)
//   plane.points / plane.setPoints(ps)  // the live points (copied in)
//   plane.model  / plane.setModel(m)
//   plane.hand = true | false
//   plane.editable = true | false       // may the learner add, move and erase points right now
//   plane.brush = "1" | "0" | "2" | "erase" | "probe"   // what a tap does: add that class, erase,
//                                       // or just read the map (plane.probe = [x, y], no point added)
//   plane.speed = "slow" | "medium" | "fast"
//   plane.step() · plane.play() · plane.pause() · plane.playing
//   plane.dragging                      // v0.5: a drag (pointer or keyboard) is under way right now
//
// The widget never repaints on its own: every change calls onUpdate, and the toy's render()
// calls plane.draw(), the same "input → tour.draw() → render()" loop the tour uses (lib/tour.js).
// Straight boundaries are drawn exactly (SVG half-planes); anything else is sampled onto a small
// canvas under the SVG and outlined with marching squares (geometry.js).
//
// Philosophical: the line is a claim the model makes about the whole map, not just the points it
// has seen. Shading the map makes that claim visible: everywhere orange, it would say "toy". The
// learner's job, and the toy's, is to make that claim honest and then to test it.

import { BOX, toSvg, fromSvg, clampPt, halfPlane, contour } from "./geometry.js";
import { clip } from "./lines.js";

const NS = "http://www.w3.org/2000/svg";
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
};
const need = (root, sel) => {
  const e = root.querySelector(sel);
  if (!e) throw new Error(`plane.js: the page is missing ${sel}`);
  return e;
};
const pts = (arr) => arr.map((p) => toSvg(p).map((v) => v.toFixed(1)).join(",")).join(" ");
const lerpLine = (a, b, t) => ({ w: [a.w[0] + (b.w[0] - a.w[0]) * t, a.w[1] + (b.w[1] - a.w[1]) * t], b: a.b + (b.b - a.b) * t });
const sameLine = (a, b) => a && b && a.w[0] === b.w[0] && a.w[1] === b.w[1] && a.b === b.b;

// The washes: warm where the model says class 1 (toy), lilac where it says class 0, green for 2.
const WASH = { 1: [255, 166, 61], 0: [155, 125, 173], 2: [91, 181, 69] };
const HIT = 20;      // SVG units: how close a tap must be to grab a point or knob
const KNOB_R = 0.62; // a pinned line's knob rides an arc this far from the origin

export function createPlane({ root, points = [], model, hand = false, marker = true, names = ["class 0", "class 1"], onUpdate = () => {} }) {
  if (!root) throw new Error("plane.js: no root element");
  if (!model) throw new Error("plane.js: no model");
  const svg = need(root, "svg");
  const canvas = need(root, "canvas.plane-wash");
  const ctx = canvas.getContext("2d");
  const layer = (name) => need(svg, `[data-layer="${name}"]`);
  const L = { regions: layer("regions"), overlays: layer("overlays"), ghost: layer("ghost"), boundary: layer("boundary"),
    knobs: layer("knobs"), points: layer("points"), marker: layer("marker"), cursor: layer("cursor"),
    handles: svg.querySelector('[data-layer="handles"]') }; // v0.3, optional
  const fig = root.closest("figure") || root;
  const summary = fig.querySelector("[data-plane-summary]") || fig.querySelector("#plane-summary");
  const bar = {
    step: fig.querySelector("[data-plane-step]"),
    play: fig.querySelector("[data-plane-play]"),
    reset: fig.querySelector("[data-plane-reset]"),
    flip: fig.querySelector("[data-plane-flip]"),
    recenter: fig.querySelector("[data-plane-recenter]"),
    speed: fig.querySelector("[data-plane-speed]"),
  };

  const S = {
    points: points.map((p) => ({ ...p, x: [...p.x] })),
    model,
    hand,
    showModel: true,         // false: just the points (a tour's first look at the map)
    editable: true,          // false: points can't be added, moved or erased (a tour step that needs the originals)
    brush: "1",
    speed: "medium",
    playing: false,
    raf: 0,
    last: 0,
    owed: 0,                 // fractional beats carried between frames
    anim: null,              // { from, to, t0, dur }: the line flinching toward its new place
    ghost: null,             // the line before the last nudge, drawn faint
    judged: null,            // { index, nudged } for Siggy's marker
    drag: null,              // { kind: "point" | "knob", index, moved }
    knobs: null,             // [[x, y], [x, y]] or [[x, y]] (pinned), in data coordinates
    cursor: null,            // keyboard cursor, data coordinates
    probe: null,             // where the probe brush last read the map, data coordinates
    kgrab: null,             // index of the point the keyboard is carrying, or null
    khandle: null,           // v0.3: index of the handle the keyboard is carrying, or null
  };

  const emit = (kind, extra = {}) => onUpdate({ kind, ...extra });

  // ---------- training ----------
  function beat() {
    const evt = S.model.tick(S.points);
    if (evt.kind === "nudge-k" || evt.kind === "check-k") {
      // a judged point with no single line to ghost (the multiclass perceptron)
      S.judged = { index: evt.index, nudged: evt.kind === "nudge-k" };
    } else if (evt.kind === "nudge" || evt.kind === "check") {
      S.judged = { index: evt.index, nudged: evt.kind === "nudge" };
      if (evt.kind === "nudge") {
        S.ghost = { w: [...evt.before.w], b: evt.before.b };
        const slow = S.model.speeds[S.speed] <= 10;
        if (slow && !reducedMotion()) {
          const from = S.anim ? currentLine() : S.ghost;
          S.anim = { from, to: { w: [...evt.after.w], b: evt.after.b }, t0: performance.now(), dur: Math.min(260, 700 / S.model.speeds[S.speed]) };
        } else S.anim = null;
      }
    }
    return evt;
  }
  function step() {
    pause();
    const evt = beat();
    emit("beat", { by: "step", evt });
    if (S.model.done(S.points)) emit("settled", { by: "step" });
  }
  function frame(t) {
    if (!S.playing) return;
    const dt = Math.min(0.1, (t - S.last) / 1000);
    S.last = t;
    S.owed += dt * S.model.speeds[S.speed];
    let n = Math.min(60, Math.floor(S.owed));
    S.owed -= Math.floor(S.owed);
    let evt = null, settled = false;
    while (n-- > 0) {
      evt = beat();
      if (S.model.done(S.points)) { settled = true; break; }
    }
    if (evt) emit("beat", { by: "play", evt });
    if (settled) { pause(); emit("settled", { by: "play" }); return; }
    if (S.anim) emit("frame");
    S.raf = requestAnimationFrame(frame);
  }
  function play() {
    if (S.playing || !S.points.length) return;
    if (S.model.done(S.points)) return; // nothing to learn: say so through the toy, not a spin
    S.playing = true;
    S.last = performance.now();
    S.owed = 1; // the first beat comes at once, so Play never feels dead
    S.raf = requestAnimationFrame(frame);
    syncBar();
    emit("play");
  }
  function pause() {
    if (!S.playing) return;
    S.playing = false;
    cancelAnimationFrame(S.raf);
    syncBar();
    emit("pause");
  }
  function syncBar() {
    if (bar.play) {
      bar.play.textContent = S.playing ? "Pause" : "Play";
      bar.play.setAttribute("aria-pressed", String(S.playing));
    }
    if (bar.speed) bar.speed.value = S.speed;
  }

  // ---------- the line that's drawn (the model's, or mid-flinch) ----------
  function currentLine() {
    const real = S.model.line ? S.model.line() : null;
    if (!real || !S.anim) return real;
    const u = Math.min(1, (performance.now() - S.anim.t0) / S.anim.dur);
    if (u >= 1 || !sameLine(real, S.anim.to)) { S.anim = null; return real; }
    const e = u * u * (3 - 2 * u);
    return lerpLine(S.anim.from, S.anim.to, e);
  }

  // ---------- drawing ----------
  function drawRegions(line) {
    L.regions.replaceChildren();
    if (S.model.wash === false) { canvas.hidden = true; return; }
    if (S.model.regions) {
      // exact polygons, one per kind's territory (a three-kind softmax, say)
      canvas.hidden = true;
      for (const r of S.model.regions()) {
        if (r.poly.length >= 3) el("polygon", { points: pts(r.poly), class: `wash c${r.c}` }, L.regions);
      }
      return;
    }
    if (line) {
      canvas.hidden = true;
      if (Math.abs(line.w[0]) < 1e-12 && Math.abs(line.w[1]) < 1e-12) {
        // no line at all: the mood alone decides, everywhere
        el("polygon", { points: pts([[0, 0], [1, 0], [1, 1], [0, 1]]), class: `wash c${line.b > 0 ? 1 : 0}` }, L.regions);
        return;
      }
      for (const side of [1, 0]) {
        const poly = halfPlane(line.w, line.b, side);
        if (poly.length >= 3) el("polygon", { points: pts(poly), class: `wash c${side}` }, L.regions);
      }
      return;
    }
    // a curved boundary: sample the model on a grid
    canvas.hidden = false;
    const n = canvas.width;
    const img = ctx.createImageData(n, n);
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = [(i + 0.5) / n, 1 - (j + 0.5) / n];
        const c = S.model.predict(x);
        const a = 0.14 + 0.2 * (S.model.sure ? S.model.sure(x) : 1);
        const k = (j * n + i) * 4;
        const rgb = WASH[c] || WASH[0];
        img.data[k] = rgb[0]; img.data[k + 1] = rgb[1]; img.data[k + 2] = rgb[2]; img.data[k + 3] = Math.round(a * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function drawBoundary(line) {
    L.boundary.replaceChildren();
    if (S.model.wash === false) return;
    if (S.model.edges) {
      for (const [a, b] of S.model.edges()) {
        const [[ax, ay], [bx, by]] = [a, b].map(toSvg);
        el("line", { x1: ax, y1: ay, x2: bx, y2: by, class: "edge" }, L.boundary);
      }
    } else if (line) {
      const seg = clip(line.w, line.b);
      if (seg) {
        const [[ax, ay], [bx, by]] = seg.map(toSvg);
        el("line", { x1: ax, y1: ay, x2: bx, y2: by, class: `edge${S.model.edgeClass ? " " + S.model.edgeClass : ""}` }, L.boundary);
      }
    } else if (S.model.score) {
      const n = 60;
      const field = [];
      for (let j = 0; j <= n; j++) {
        const row = [];
        for (let i = 0; i <= n; i++) row.push(S.model.score([i / n, j / n]));
        field.push(row);
      }
      const d = contour(field, n).map(([x0, y0, x1, y1]) => {
        const [a, b] = toSvg([x0, y0]), [c, e] = toSvg([x1, y1]);
        return `M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${e.toFixed(1)}`;
      }).join("");
      if (d) el("path", { d, class: "edge curve" }, L.boundary);
    }
    // the pin: a line with no bias must pass through the origin
    if (S.model.pinned) {
      const [ox, oy] = toSvg([0, 0]);
      const g = el("g", { class: "pin", transform: `translate(${ox} ${oy})` }, L.boundary);
      el("circle", { r: 8.5, class: "pin-head" }, g);
      el("circle", { r: 3, cx: -2.5, cy: -2.5, class: "pin-shine" }, g);
    }
  }

  // Overlay marks, all in data coordinates (an optional `cls` adds CSS classes):
  //   { kind: "line", w, b, label? }   a whole line across the map (default class "hint")
  //   { kind: "seg", a, b }            a segment from a to b
  //   { kind: "ring", at, r }          a circle outline, r in SVG units
  //   { kind: "dot", at, r }           a filled circle
  //   { kind: "poly", pts }            a closed outline
  //   { kind: "text", at, text }       a short label (a line's label can also sit at `labelAt`)
  //   { kind: "arrow", a, b }          a segment from a to b with a small head at b
  //   { kind: "path", segs }           many segments [[x0, y0, x1, y1], …] as one path (v0.3)
  function drawOverlays() {
    L.overlays.replaceChildren();
    if (!S.model.overlays) return;
    for (const o of S.model.overlays()) {
      const cls = (base) => (o.cls ? `${base} ${o.cls}` : base);
      if (o.kind === "seg") {
        const [[ax, ay], [bx, by]] = [o.a, o.b].map(toSvg);
        el("line", { x1: ax, y1: ay, x2: bx, y2: by, class: cls("ov-seg") }, L.overlays);
      } else if (o.kind === "ring" || o.kind === "dot") {
        const [x, y] = toSvg(o.at);
        el("circle", { cx: x, cy: y, r: o.r ?? 6, class: cls(o.kind === "ring" ? "ov-ring" : "ov-dot") }, L.overlays);
      } else if (o.kind === "poly") {
        if (o.pts.length >= 2) el("polygon", { points: pts(o.pts), class: cls("ov-poly") }, L.overlays);
      } else if (o.kind === "arrow") {
        const [[ax, ay], [bx, by]] = [o.a, o.b].map(toSvg);
        const len = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / len, uy = (by - ay) / len, h = 7;
        el("line", { x1: ax, y1: ay, x2: bx - ux * h * 0.6, y2: by - uy * h * 0.6, class: cls("ov-arrow") }, L.overlays);
        el("polygon", { points: `${bx},${by} ${bx - ux * h - uy * h * 0.6},${by - uy * h + ux * h * 0.6} ${bx - ux * h + uy * h * 0.6},${by - uy * h - ux * h * 0.6}`, class: cls("ov-arrow-head") }, L.overlays);
      } else if (o.kind === "path") {
        // one <path> for a whole curvy border, however many little pieces it's made of
        const d = o.segs.map(([x0, y0, x1, y1]) => {
          const [a, b] = toSvg([x0, y0]), [c, e] = toSvg([x1, y1]);
          return `M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${e.toFixed(1)}`;
        }).join("");
        if (d) el("path", { d, class: cls("ov-path") }, L.overlays);
      } else if (o.kind === "image") {
        // v0.3: a small picture centered on a spot (a landmark: the radiator, the window)
        const [x, y] = toSvg(o.at), sz = o.size ?? 40;
        el("image", { href: o.href, x: x - sz / 2, y: y - sz / 2, width: sz, height: sz, class: cls("ov-image") }, L.overlays);
      } else if (o.kind === "text") {
        const [x, y] = toSvg(o.at);
        const t = el("text", { x, y, class: cls("hint-label"), "text-anchor": "middle" }, L.overlays);
        t.textContent = o.text;
      } else if (o.kind === "line") {
        const seg = clip(o.w, o.b);
        if (!seg) continue;
        const [[ax, ay], [bx, by]] = seg.map(toSvg);
        el("line", { x1: ax, y1: ay, x2: bx, y2: by, class: cls("hint") }, L.overlays);
        if (o.label) {
          const [lx, ly] = o.labelAt ? toSvg(o.labelAt) : [bx + (ax - bx) * 0.08, by + (ay - by) * 0.08 - 5];
          const t = el("text", { x: lx, y: ly, class: cls("hint-label"), "text-anchor": "middle" }, L.overlays);
          t.textContent = o.label;
        }
      }
    }
  }

  // v0.3: handles, drawn above the points so they can always be grabbed
  function drawHandles() {
    if (!L.handles) return;
    L.handles.replaceChildren();
    if (!S.model.handles) return;
    S.model.handles().forEach((h, i) => {
      const [x, y] = toSvg(h.at);
      const g = el("g", { class: `handle${h.cls ? " " + h.cls : ""}${S.drag && S.drag.kind === "handle" && S.drag.index === i ? " held" : ""}`, "data-handle": i, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, L.handles);
      el("circle", { r: handleHit(), class: "handle-hit" }, g);
      el("circle", { r: 13, class: "handle-dot" }, g);
      if (h.label) { const t = el("text", { class: "handle-label", "text-anchor": "middle", y: 5 }, g); t.textContent = h.label; }
    });
  }
  // a finger-sized target: at least 24 screen pixels, however small the map is drawn
  function handleHit() {
    const m = svg.getScreenCTM && svg.getScreenCTM();
    const unitsPerPx = m && m.a ? 1 / m.a : 1;
    return Math.max(HIT, 24 * unitsPerPx);
  }
  function nearestHandle(s, within = handleHit()) {
    if (!S.model.handles || !S.model.moveHandle) return -1;
    let best = -1, bd = within;
    S.model.handles().forEach((h, i) => {
      const [x, y] = toSvg(h.at);
      const d = Math.hypot(x - s[0], y - s[1]);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }

  function drawGhost() {
    L.ghost.replaceChildren();
    const real = S.model.line ? S.model.line() : null;
    if (!S.ghost || !real || sameLine(S.ghost, real)) return;
    const seg = clip(S.ghost.w, S.ghost.b);
    if (!seg) return;
    const [[ax, ay], [bx, by]] = seg.map(toSvg);
    el("line", { x1: ax, y1: ay, x2: bx, y2: by, class: "ghost" }, L.ghost);
  }

  // where the knobs sit for a given line (when the learner isn't holding them)
  function knobsFor(line) {
    if (!line) return null;
    if (S.model.pinned) {
      // the direction along the line, turned into the map's quarter
      let ang = Math.atan2(line.w[0], -line.w[1]); // direction d with w = left normal of d
      const norm = (a) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      ang = norm(ang);
      if (ang > Math.PI) ang -= Math.PI; // the same line, pointing the other way
      const a = Math.min(Math.PI / 2, Math.max(0, ang > (3 * Math.PI) / 4 ? 0 : ang));
      return [[KNOB_R * Math.cos(a), KNOB_R * Math.sin(a)]];
    }
    const seg = clip(line.w, line.b);
    if (!seg) return null;
    const [a, c] = seg;
    return [[a[0] + (c[0] - a[0]) * 0.25, a[1] + (c[1] - a[1]) * 0.25], [a[0] + (c[0] - a[0]) * 0.75, a[1] + (c[1] - a[1]) * 0.75]];
  }

  function drawKnobs(line) {
    L.knobs.replaceChildren();
    const show = S.hand && S.model.setLine && line;
    if (bar.flip) bar.flip.hidden = !show;
    if (!show) { if (bar.recenter) bar.recenter.hidden = true; S.knobs = null; return; }
    if (!S.drag || S.drag.kind !== "knob") {
      // a knob stays where the learner dropped it, as long as the line still runs through it;
      // when training (or a flip of mood) moves the line, the knobs follow it
      const n = Math.hypot(line.w[0], line.w[1]) || 1;
      const onIt = (k) => Math.abs(line.w[0] * k[0] + line.w[1] * k[1] + line.b) / n < 1e-6;
      const keep = S.knobs && S.knobs.length === (S.model.pinned ? 1 : 2) && S.knobs.every(onIt);
      if (!keep) S.knobs = knobsFor(line);
    }
    if (bar.recenter) bar.recenter.hidden = Boolean(S.knobs);
    if (!S.knobs) return;
    if (S.model.pinned) {
      // the arc the knob rides
      const [sx, sy] = toSvg([0, 0]);
      const r = KNOB_R * BOX.size;
      el("path", { d: `M${sx + r} ${sy} A${r} ${r} 0 0 0 ${sx} ${sy - r}`, class: "arc" }, L.knobs);
    }
    S.knobs.forEach((k, i) => {
      const [x, y] = toSvg(k);
      const g = el("g", { class: "knob", "data-knob": i, transform: `translate(${x} ${y})` }, L.knobs);
      el("circle", { r: HIT, class: "knob-hit" }, g);
      el("circle", { r: 9, class: "knob-dot" }, g);
    });
  }

  function drawPoints() {
    L.points.replaceChildren();
    const plain = Boolean(S.model.unlabeled); // no kinds at all (the autoencoder's map)
    S.points.forEach((p, i) => {
      const [x, y] = toSvg(p.x);
      const wrong = S.showModel && !plain && (S.model.isWrong ? S.model.isWrong(p) : (S.model.predict(p.x) !== p.c || onLine(p)));
      const g = el("g", { class: `pt-g c${plain ? "n" : p.c}${wrong ? " wrong" : ""}${p.cls ? " " + p.cls : ""}`, "data-i": i, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, L.points);
      if (p.key) {
        // a named thing: its picture in a frame of its class's shape
        if (plain || p.c === 1) el("circle", { r: 21, class: "frame" }, g);
        else if (p.c === 2) el("polygon", { points: "0,-25 23,16 -23,16", class: "frame" }, g);
        else el("rect", { x: -20, y: -20, width: 40, height: 40, class: "frame" }, g);
        el("image", { href: `/art/thing-${p.key}.webp`, x: -16, y: p.c === 2 && !plain ? -12 : -16, width: 32, height: 32 }, g);
      } else if (plain) el("circle", { r: 8, class: "pt neu" }, g);
      else if (p.c === 1) el("circle", { r: 9, class: "pt pos" }, g);
      else if (p.c === 2) el("polygon", { points: "0,-11 10,7.5 -10,7.5", class: "pt k2" }, g);
      else el("rect", { x: -8, y: -8, width: 16, height: 16, class: "pt neg" }, g);
      if (wrong) el("circle", { r: p.key ? 27 : 15, class: "wrong-ring" }, g);
    });
  }
  // On the line counts as wrong (the perceptron's rule); predict() alone can't see that.
  function onLine(p) {
    const line = S.model.line ? S.model.line() : null;
    if (!line) return false;
    const s = Math.round((line.w[0] * p.x[0] + line.w[1] * p.x[1] + line.b) * 1e9) / 1e9;
    return s === 0;
  }

  function drawMarker() {
    L.marker.replaceChildren();
    if (!marker || !S.judged || S.judged.index >= S.points.length || S.model.focus < 0) return;
    const p = S.points[S.judged.index];
    const [x, y] = toSvg(p.x);
    el("circle", { cx: x, cy: y, r: p.key ? 30 : 17, class: `judge ${S.judged.nudged ? "was-wrong" : "was-right"}` }, L.marker);
    // Siggy peeks from above the point, kept inside the map
    const size = 46;
    const fx = Math.min(BOX.left + BOX.size - size, Math.max(BOX.left, x + 8));
    const fy = Math.max(BOX.top - 6, y - size - (p.key ? 22 : 12));
    el("image", { href: `/art/siggy-face-${S.judged.nudged ? "puzzled" : "happy"}.webp`, x: fx, y: fy, width: size, height: size, class: "siggy-marker" }, L.marker);
  }

  function drawCursor() {
    L.cursor.replaceChildren();
    if (S.probe && S.brush === "probe") {
      const [x, y] = toSvg(S.probe);
      el("circle", { cx: x, cy: y, r: 9, class: "probe" }, L.cursor);
      el("line", { x1: x - 16, x2: x - 5, y1: y, y2: y, class: "probe" }, L.cursor);
      el("line", { x1: x + 5, x2: x + 16, y1: y, y2: y, class: "probe" }, L.cursor);
      el("line", { x1: x, x2: x, y1: y - 16, y2: y - 5, class: "probe" }, L.cursor);
      el("line", { x1: x, x2: x, y1: y + 5, y2: y + 16, class: "probe" }, L.cursor);
    }
    if (!S.cursor || document.activeElement !== svg) return;
    if (S.khandle !== null && S.model.handles) {
      const h = S.model.handles()[S.khandle];
      if (h) { const [hx, hy] = toSvg(h.at); el("circle", { cx: hx, cy: hy, r: 19, class: "kcursor held" }, L.cursor); }
    }
    if (S.kgrab !== null && S.points[S.kgrab]) {
      const [gx, gy] = toSvg(S.points[S.kgrab].x);
      el("circle", { cx: gx, cy: gy, r: S.points[S.kgrab].key ? 30 : 17, class: "kcursor held" }, L.cursor);
    }
    const [x, y] = toSvg(S.cursor);
    el("circle", { cx: x, cy: y, r: 12, class: "kcursor" }, L.cursor);
    el("line", { x1: x - 18, x2: x + 18, y1: y, y2: y, class: "kcursor" }, L.cursor);
    el("line", { x1: x, x2: x, y1: y - 18, y2: y + 18, class: "kcursor" }, L.cursor);
  }

  function draw() {
    const line = currentLine();
    if (S.showModel) {
      drawRegions(line);
      drawOverlays();
      drawGhost();
      drawBoundary(line);
      drawKnobs(S.model.line ? S.model.line() : null);
    } else {
      for (const k of ["regions", "overlays", "ghost", "boundary", "knobs"]) L[k].replaceChildren();
      canvas.hidden = true;
      S.knobs = null;
    }
    drawPoints();
    drawHandles();
    drawMarker();
    drawCursor();
    // the screen-reader summary waits while training plays, so it doesn't chatter every beat
    if (summary && !S.playing) {
      if (S.model.unlabeled) {
        summary.textContent = `${S.points.length} points.${S.model.summary ? " " + S.model.summary(S.points) : ""}`;
      } else {
        const wrong = S.model.mistakes(S.points);
        // a model may word its own verdict (a three-kind model before any guess, say)
        const verdict = !S.showModel ? "" : S.model.summary ? ` ${S.model.summary(S.points)}` : wrong === 0 ? " Every point is on its own side." : ` ${wrong} on the wrong side.`;
        if (names.length > 2) {
          const counts = names.map((nm, k) => `${S.points.filter((p) => p.c === k).length} ${nm}`);
          summary.textContent = `${S.points.length} points: ${counts.join(", ")}.${verdict}`;
        } else {
          const n1 = S.points.filter((p) => p.c === 1).length;
          summary.textContent = `${S.points.length} points: ${n1} ${names[1]}, ${S.points.length - n1} ${names[0]}.${verdict}`;
        }
      }
    }
    // keep animating the flinch even while paused (a Step)
    if (S.anim && !S.playing) requestAnimationFrame(() => emit("frame"));
  }

  // ---------- pointer input ----------
  // the class a tap adds: "1" → 1, "2" → 2, anything else → 0 (as in v0.1)
  const brushClass = () => (S.brush === "1" ? 1 : S.brush === "2" ? 2 : 0);
  function svgPoint(e) {
    const m = svg.getScreenCTM();
    if (!m) return [0, 0];
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return [p.x, p.y];
  }
  function nearestPoint(s, within = HIT) {
    let best = -1, bd = within;
    S.points.forEach((p, i) => {
      const [x, y] = toSvg(p.x);
      const d = Math.hypot(x - s[0], y - s[1]) - (p.key ? 12 : 0);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function nearestKnob(s) {
    if (!S.knobs) return -1;
    let best = -1, bd = HIT + 4;
    S.knobs.forEach((k, i) => {
      const [x, y] = toSvg(k);
      const d = Math.hypot(x - s[0], y - s[1]);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function moveKnob(i, at) {
    const prev = S.model.line();
    const mag = Math.max(0.5, Math.hypot(prev.w[0], prev.w[1]));
    if (S.model.pinned) {
      const a = Math.min(Math.PI / 2, Math.max(0, Math.atan2(at[1], at[0])));
      const d = [Math.cos(a), Math.sin(a)];
      let w = [-d[1] * mag, d[0] * mag];
      if (w[0] * prev.w[0] + w[1] * prev.w[1] < 0) w = [-w[0], -w[1]]; // keep the sides where they were
      S.knobs = [[KNOB_R * d[0], KNOB_R * d[1]]];
      S.model.setLine({ w, b: 0 });
    } else {
      S.knobs[i] = clampPt(at);
      const [A, B] = S.knobs;
      const d = [B[0] - A[0], B[1] - A[1]];
      const len = Math.hypot(d[0], d[1]);
      if (len < 0.03) return; // two knobs on top of each other don't make a line
      const w = [(-d[1] / len) * mag, (d[0] / len) * mag];
      S.model.setLine({ w, b: -(w[0] * A[0] + w[1] * A[1]) });
    }
    S.anim = null; S.ghost = null;
  }

  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const s = svgPoint(e);
    const at = fromSvg(s);
    const k = S.hand && S.knobs ? nearestKnob(s) : -1;
    const hd = k < 0 ? nearestHandle(s) : -1;
    if (k >= 0) {
      S.drag = { kind: "knob", index: k, moved: false };
    } else if (hd >= 0) {
      // v0.3: a handle (a bump's center) is grabbed before any point under it
      S.drag = { kind: "handle", index: hd, moved: false };
      emit("handle", { index: hd, grab: true });
    } else if (S.brush === "probe") {
      // the probe reads the map: no point is added, and it works even when the map is locked
      if (at[0] < -0.03 || at[0] > 1.03 || at[1] < -0.03 || at[1] > 1.03) return;
      S.probe = clampPt(at);
      S.drag = { kind: "probe", moved: true };
      emit("probe", { at: S.probe });
    } else {
      if (!S.editable) return;
      const i = nearestPoint(s);
      if (i >= 0 && S.brush === "erase") {
        S.points.splice(i, 1);
        if (S.judged && S.judged.index >= S.points.length) S.judged = null;
        S.model.onPoints?.(S.points);
        emit("points", { change: "remove" });
        return;
      }
      if (i >= 0) { S.drag = { kind: "point", index: i, moved: false }; emit("grab", { index: i }); }
      else if (S.brush !== "erase" && at[0] >= -0.03 && at[0] <= 1.03 && at[1] >= -0.03 && at[1] <= 1.03) {
        S.points.push({ x: clampPt(at), c: brushClass(), mine: true });
        S.drag = { kind: "point", index: S.points.length - 1, moved: true };
        S.model.onPoints?.(S.points);
        emit("points", { change: "add" });
      } else return;
    }
    svg.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  });
  svg.addEventListener("pointermove", (e) => {
    if (!S.drag) return;
    const at = fromSvg(svgPoint(e));
    if (S.drag.kind === "probe") {
      S.probe = clampPt(at);
      emit("probe", { at: S.probe });
    } else if (S.drag.kind === "handle") {
      S.model.moveHandle(S.drag.index, clampPt(at));
      S.drag.moved = true;
      emit("handle", { index: S.drag.index });
    } else if (S.drag.kind === "point") {
      const p = S.points[S.drag.index];
      if (!p) return;
      p.x = clampPt(at);
      p.mine = true;
      S.drag.moved = true;
      S.model.onPoints?.(S.points);
      emit("points", { change: "move" });
    } else {
      moveKnob(S.drag.index, at);
      S.drag.moved = true;
      emit("line", { by: "hand" });
    }
  });
  const endDrag = (e) => {
    if (!S.drag) return;
    const d = S.drag;
    S.drag = null;
    svg.releasePointerCapture?.(e.pointerId);
    if (d.kind === "knob" && d.moved) emit("line", { by: "hand", done: true });
    else if (d.kind === "handle") emit("handle", { index: d.index, done: true, moved: d.moved });
    else if (d.kind === "probe") emit("probe", { at: S.probe, done: true });
    else emit("points", { change: "drop" });
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  // ---------- keyboard ----------
  svg.addEventListener("focus", () => { if (!S.cursor) S.cursor = [0.5, 0.5]; emit("frame"); });
  // put down whatever the keyboard is carrying (one finished drag, like a pointer's release)
  const keyDrop = () => {
    if (S.khandle !== null) {
      const i = S.khandle;
      S.khandle = null;
      emit("handle", { index: i, done: true, moved: true });
      return true;
    }
    if (S.kgrab === null) return false;
    S.kgrab = null;
    emit("points", { change: "drop" });
    return true;
  };
  svg.addEventListener("blur", () => { keyDrop(); emit("frame"); });
  svg.addEventListener("keydown", (e) => {
    const big = e.shiftKey ? 0.01 : 0.05;
    const c = S.cursor || [0.5, 0.5];
    const moves = { ArrowLeft: [-big, 0], ArrowRight: [big, 0], ArrowUp: [0, big], ArrowDown: [0, -big] };
    // the keyboard drag: G picks up the nearest point, arrows carry it, G / Enter / Escape put it down
    if (e.key === "g" || e.key === "G") {
      e.preventDefault();
      if (keyDrop()) return;
      // v0.3: a handle near the cursor is picked up before any point (handles move even when points are locked)
      const hi = nearestHandle(toSvg(c), HIT * 1.5);
      if (hi >= 0) {
        S.khandle = hi;
        S.cursor = [...S.model.handles()[hi].at];
        emit("handle", { index: hi, grab: true });
        emit("frame");
        return;
      }
      if (!S.editable) return;
      const i = nearestPoint(toSvg(c), HIT * 1.5);
      if (i < 0) return;
      S.kgrab = i;
      S.cursor = [...S.points[i].x];
      emit("grab", { index: i });
      emit("frame");
      return;
    }
    if ((S.kgrab !== null || S.khandle !== null) && (e.key === "Enter" || e.key === "Escape" || e.key === " ")) { e.preventDefault(); keyDrop(); return; }
    if (S.khandle !== null && moves[e.key] && S.model.moveHandle) {
      e.preventDefault();
      const h = S.model.handles()[S.khandle];
      const at = clampPt([h.at[0] + moves[e.key][0], h.at[1] + moves[e.key][1]]);
      S.model.moveHandle(S.khandle, at);
      S.cursor = [...at];
      emit("handle", { index: S.khandle });
      return;
    }
    if (S.kgrab !== null && moves[e.key] && S.points[S.kgrab]) {
      e.preventDefault();
      const p = S.points[S.kgrab];
      p.x = clampPt([p.x[0] + moves[e.key][0], p.x[1] + moves[e.key][1]]);
      p.mine = true;
      S.cursor = [...p.x];
      S.model.onPoints?.(S.points);
      emit("points", { change: "move" });
      return;
    }
    if (moves[e.key]) {
      S.cursor = clampPt([c[0] + moves[e.key][0], c[1] + moves[e.key][1]]);
      e.preventDefault(); emit("frame"); return;
    }
    const nearCursor = () => nearestPoint(toSvg(c), HIT * 1.5);
    if (S.brush === "probe" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault(); S.probe = clampPt(c); emit("probe", { at: S.probe, done: true }); return;
    }
    if (!S.editable && ["Enter", " ", "Delete", "Backspace"].includes(e.key)) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const i = nearCursor();
      if (S.brush === "erase") { if (i >= 0) { S.points.splice(i, 1); S.model.onPoints?.(S.points); emit("points", { change: "remove" }); } return; }
      S.points.push({ x: clampPt(c), c: brushClass(), mine: true });
      S.model.onPoints?.(S.points);
      emit("points", { change: "add" });
      return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      const i = nearCursor();
      if (i >= 0) { e.preventDefault(); S.points.splice(i, 1); S.model.onPoints?.(S.points); emit("points", { change: "remove" }); }
      return;
    }
    // the hand line from the keyboard: turn (, .) and slide (- =)
    if (S.hand && S.model.setLine && [",", ".", "-", "="].includes(e.key)) {
      e.preventDefault();
      const line = S.model.line();
      const turn = e.key === "," ? 0.035 : e.key === "." ? -0.035 : 0;
      const slide = e.key === "-" ? -0.02 : e.key === "=" ? 0.02 : 0;
      const [cx, cy] = S.model.pinned ? [0, 0] : [0.5, 0.5];
      const cs = Math.cos(turn), sn = Math.sin(turn);
      const w = [line.w[0] * cs - line.w[1] * sn, line.w[0] * sn + line.w[1] * cs];
      const mag = Math.hypot(w[0], w[1]) || 1;
      // keep the line through its pivot while turning, then slide along its normal
      const through = line.b + line.w[0] * cx + line.w[1] * cy; // its score at the pivot
      let b = through - w[0] * cx - w[1] * cy;
      if (!S.model.pinned) b += slide * mag;
      S.model.setLine({ w, b: S.model.pinned ? 0 : b });
      S.anim = null; S.ghost = null;
      emit("line", { by: "hand", done: true });
    }
  });

  // ---------- the training bar ----------
  bar.step?.addEventListener("click", step);
  bar.play?.addEventListener("click", () => (S.playing ? pause() : play()));
  bar.reset?.addEventListener("click", () => {
    pause();
    S.model.reset();
    S.anim = null; S.ghost = null; S.judged = null;
    emit("reset");
  });
  bar.speed?.addEventListener("change", () => { if (S.model.speeds[bar.speed.value]) { S.speed = bar.speed.value; emit("speed"); } });
  bar.flip?.addEventListener("click", () => {
    if (!S.model.setLine) return;
    const l = S.model.line();
    S.model.setLine({ w: [-l.w[0], -l.w[1]], b: -l.b });
    S.anim = null; S.ghost = null;
    emit("line", { by: "hand", done: true, flip: true });
  });
  bar.recenter?.addEventListener("click", () => {
    const l = S.model.line();
    const mag = Math.max(0.5, Math.hypot(l.w[0], l.w[1]));
    S.model.setLine(S.model.pinned ? { w: [mag * 0.7, -mag * 0.7], b: 0 } : { w: [mag, 0], b: -mag * 0.5 });
    emit("line", { by: "hand", done: true });
  });

  syncBar();
  return {
    get points() { return S.points; },
    setPoints(ps) {
      S.points = ps.map((p) => ({ ...p, x: [...p.x] }));
      S.judged = null; S.ghost = null; S.anim = null;
      S.model.onPoints?.(S.points);
    },
    get model() { return S.model; },
    setModel(m) { pause(); S.model = m; S.anim = null; S.ghost = null; S.judged = null; S.khandle = null; },
    get editable() { return S.editable; },
    set editable(v) { S.editable = Boolean(v); svg.classList.toggle("locked", !S.editable); },
    get showModel() { return S.showModel; },
    set showModel(v) { S.showModel = Boolean(v); },
    get hand() { return S.hand; },
    set hand(v) { S.hand = Boolean(v); },
    get brush() { return S.brush; },
    set brush(v) { S.brush = v; },
    get speed() { return S.speed; },
    set speed(v) { if (S.model.speeds[v]) { S.speed = v; syncBar(); } },
    get playing() { return S.playing; },
    // v0.5: mid-drag, the map is only passing through; a toy waits for the drop before it judges
    get dragging() { return Boolean(S.drag) || S.kgrab !== null || S.khandle !== null; },
    get judged() { return S.judged; },
    get probe() { return S.probe; },
    set probe(v) { S.probe = v ? clampPt(v) : null; },
    step, play, pause, draw,
    /** Forget the faint "before" line and Siggy's marker (after a preset, say). */
    clearMarks() { S.ghost = null; S.anim = null; S.judged = null; },
  };
}
