// widgets/curves/plot.js · the curves widget: a function plotter you can put your finger on.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (batch 2: Toys 4.4 and 5.5): four optional layers, all off unless asked for, so Toys 1.4
//   and 1.6 draw exactly as before:
//     points    [{ x, y, kind, label }]  dots that sit anywhere (examples: practice, test, new)
//     crowd     [{ x, kind, label }]     dots riding the ACTIVE curve at x; each one is marked
//                                        is-flat, is-slope or is-corner from that curve's slope there
//                                        (sample.js classify), so "on the flat side" is computed
//     bands     [{ from, to, kind }]     shaded stretches of the x-axis (Toy 4.4's "wake zone")
//     draggable false                    a picture, not a slider: no marker, rail or keys; role img,
//                                        named by `name` (riders: "none" hides the dots on curves)
//   A dot past the top or bottom is drawn at the edge, hollow (sample.js pin), never clipped away.
//
// Practical: createCurves(svg, options) draws one or more labelled functions on an SVG, with a
// draggable input (drag anywhere on the plot along the x-axis, by finger, mouse or pen; or focus
// it and use the arrow keys, since it is an ARIA slider), the output dot, the tangent there, the
// flat spots of the active curve shaded, and small arrows where a curve leaves the plot.
//
//   const plot = createCurves(svgEl, {
//     x: { min: -6, max: 6, step: 0.05, ticks: [-6, -3, 0, 3, 6], label: "total z →" },
//     y: { min: -1.5, max: 2, ticks: [-1, 0, 1, 2], label: "answer" },
//     fns: [{ key: "sigmoid", label: "sigmoid", f, slope, breaks: [], tone: "purple",
//             labelAt: 4, labelDy: -8 }],
//     active: "sigmoid",          // the curve with the tangent and the flat shading
//     show: ["sigmoid"],          // curves drawn bold
//     faint: [],                  // curves drawn faintly behind, for comparison
//     riders: "active",           // dots at x on "active" only, or on every shown curve ("shown")
//     value: 0, showFlat: false, flatEps: 0.01, tangent: true,
//     name: "Siggy's total",      // the slider's accessible name
//     valueText: (x) => "...",    // what a screen reader hears
//     onInput: (x) => {},         // the learner moved it (not called for set())
//   });
//   plot.set({ value, active, show, faint, showFlat, fns });   // redraws
//   plot.readout(key?)  -> { x, y, slope, flat }               // slope is null at a jump or corner
//   plot.spots(key?)    -> [{ from, to, exact }]               // flat spots (sample.js)
//
// A slope function returns null where there is no single slope (a jump or a corner); the plot
// hides the tangent there and the toy says why. Colors come from CSS (styles/widgets/curves.css)
// through each curve's `tone` (purple, orange, green, lilac, gold) and `dash`.
//
// Philosophical: a curve on paper is a fact you look at; a curve you can drag along is a question
// you ask. The dot goes where the learner's finger goes, and the numbers beside it never round
// the truth into something tidier than it is.

import { classify, clean, flatSpots, isFlatSlope, pin, segments, snap } from "./sample.js";

const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
const fmt = (n, d) => (n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(d);
const decimals = (step) => Math.max(0, Math.min(4, Math.ceil(-Math.log10(step) - 1e-9)));

export function createCurves(svg, options) {
  if (!svg || svg.namespaceURI !== NS) throw new Error("curves: createCurves needs an <svg> element");
  const o = {
    width: 360, height: 250, pad: { l: 34, r: 12, t: 18, b: 52 },
    flatEps: 0.01, tangent: true, showFlat: false, riders: "active", faint: [],
    name: "input", valueText: null, onInput: null,
    points: [], crowd: [], bands: [], draggable: true,
    ...options,
  };
  const canDrag = o.draggable !== false;
  if (!Array.isArray(o.fns) || !o.fns.length) throw new Error("curves: no functions to plot");
  for (const k of ["min", "max", "step"]) if (typeof o.x?.[k] !== "number") throw new Error(`curves: x.${k} is required`);
  for (const k of ["min", "max"]) if (typeof o.y?.[k] !== "number") throw new Error(`curves: y.${k} is required`);

  const state = {
    value: snap(o.value ?? 0, o.x),
    active: o.active ?? o.fns[0].key,
    show: o.show ?? [o.active ?? o.fns[0].key],
    faint: o.faint, showFlat: o.showFlat, riders: o.riders, tangent: o.tangent, fns: o.fns,
    points: o.points, crowd: o.crowd, bands: o.bands,
  };
  const fn = (key) => {
    const f = state.fns.find((c) => c.key === key);
    if (!f) throw new Error(`curves: no function called "${key}"`);
    return f;
  };

  // ---------- geometry ----------
  const W = o.width, H = o.height, P = o.pad;
  const X0 = P.l, X1 = W - P.r, Y0 = P.t, Y1 = H - P.b;
  const kx = (X1 - X0) / (o.x.max - o.x.min), ky = (Y1 - Y0) / (o.y.max - o.y.min);
  const px = (x) => X0 + (x - o.x.min) * kx;
  const py = (y) => Y1 - (y - o.y.min) * ky;
  const span = o.y.max - o.y.min;
  // Keep path coordinates sane far off the chart; the clip path hides what's outside.
  const pyc = (y) => py(Math.max(o.y.min - span, Math.min(o.y.max + span, y)));
  const inY = (y) => y >= o.y.min - 1e-9 && y <= o.y.max + 1e-9;

  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("curves");
  const id = `cv${Math.random().toString(36).slice(2, 8)}`;
  const clipUrl = `url(#${id}-clip)`;
  el("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 }, el("clipPath", { id: `${id}-clip` }, el("defs", {}, svg)));

  // ---------- the paper: grid, axes, tick labels ----------
  const gAxes = el("g", { class: "curves__axes", "aria-hidden": "true" }, svg);
  for (const t of o.x.ticks || []) {
    el("line", { class: t === 0 ? "curves__zero" : "curves__grid", x1: px(t), x2: px(t), y1: Y0, y2: Y1 }, gAxes);
    // a still plot has no rail under it, so its tick labels sit right under the frame
    el("text", { class: "curves__tick", x: px(t), y: Y1 + (canDrag ? 34 : 14), "text-anchor": "middle" }, gAxes).textContent = fmt(t, Number.isInteger(t) ? 0 : 1);
  }
  for (const t of o.y.ticks || []) {
    el("line", { class: t === 0 ? "curves__zero" : "curves__grid", x1: X0, x2: X1, y1: py(t), y2: py(t) }, gAxes);
    el("text", { class: "curves__tick", x: X0 - 5, y: py(t) + 3.5, "text-anchor": "end" }, gAxes).textContent = fmt(t, Number.isInteger(t) ? 0 : 1);
  }
  el("rect", { class: "curves__frame", x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 }, gAxes);
  // The rail: the marker rides on its own track under the plot, so it never covers a tick label.
  const RAIL = Y1 + 15;
  if (canDrag) el("line", { class: "curves__rail", x1: X0, x2: X1, y1: RAIL, y2: RAIL }, gAxes);
  if (o.x.label) el("text", { class: "curves__axis-label", x: X1, y: H - 4, "text-anchor": "end" }, gAxes).textContent = o.x.label;
  // the y label sits above the frame's corner, where no curve can run into it
  if (o.y.label) el("text", { class: "curves__axis-label", x: X0, y: Y0 - 6 }, gAxes).textContent = o.y.label;

  // ---------- layers, back to front ----------
  const gBands = el("g", { class: "curves__bands", "clip-path": clipUrl, "aria-hidden": "true" }, svg);
  const gFlat = el("g", { class: "curves__flat", "clip-path": clipUrl, "aria-hidden": "true" }, svg);
  const gFaint = el("g", { class: "curves__faint", "clip-path": clipUrl, "aria-hidden": "true" }, svg);
  const gLines = el("g", { class: "curves__lines", "clip-path": clipUrl, "aria-hidden": "true" }, svg);
  const gMarks = el("g", { class: "curves__marks", "aria-hidden": "true" }, svg);
  const gPoints = el("g", { class: "curves__points", "aria-hidden": "true" }, svg);
  const guide = el("line", { class: "curves__guide", "aria-hidden": "true" }, svg);
  const tangent = el("line", { class: "curves__tangent", "aria-hidden": "true" }, svg);
  const gCrowd = el("g", { class: "curves__crowd", "aria-hidden": "true" }, svg);
  const gRiders = el("g", { class: "curves__riders", "aria-hidden": "true" }, svg);
  const gLabels = el("g", { class: "curves__labels", "aria-hidden": "true" }, svg);
  const thumb = el("g", { class: "curves__thumb", "aria-hidden": "true" }, svg);
  if (canDrag) {
    el("circle", { r: 9, cx: 0, cy: 0 }, thumb);
    el("path", { d: "M-3 -4 V4 M0 -4 V4 M3 -4 V4" }, thumb);
  } else { guide.style.display = "none"; }

  // Curves don't change while you drag, only the dot does, so their paths are worked out once.
  const cache = new Map();
  function pathOf(c) {
    if (!cache.has(c.key)) {
      const segs = segments(c.f, { min: o.x.min, max: o.x.max, n: 260, breaks: c.breaks || [] });
      cache.set(c.key, {
        d: segs.map((s) => s.map(([x, y], i) => `${i ? "L" : "M"}${px(x).toFixed(1)} ${pyc(y).toFixed(1)}`).join(" ")).join(" "),
        segs,
      });
    }
    return cache.get(c.key);
  }
  const toneClass = (c) => `tone-${c.tone || "purple"}${c.dash ? " is-dashed" : ""}`;

  function drawMarks(c) {
    // A jump: a filled dot where the function is at the break, an open dot where it isn't.
    for (const b of c.breaks || []) {
      if (b <= o.x.min || b >= o.x.max) continue;
      const at = c.f(b), left = c.f(b - 1e-9), right = c.f(b + 1e-9);
      for (const y of new Set([left, right])) if (y !== at && inY(y)) el("circle", { class: `curves__open ${toneClass(c)}`, cx: px(b), cy: py(y), r: 3.6 }, gMarks);
      if (inY(at)) el("circle", { class: `curves__shut ${toneClass(c)}`, cx: px(b), cy: py(at), r: 3.6 }, gMarks);
    }
    // Leaving the chart: a small arrow where the curve crosses the top or bottom edge.
    for (const seg of pathOf(c).segs) {
      for (let i = 1; i < seg.length; i++) {
        const [xa, ya] = seg[i - 1], [xb, yb] = seg[i];
        for (const [edge, up] of [[o.y.max, true], [o.y.min, false]]) {
          const crosses = up ? ya <= edge && yb > edge : ya >= edge && yb < edge;
          if (!crosses) continue;
          const xe = xa + ((edge - ya) / (yb - ya)) * (xb - xa);
          const X = px(xe), Y = py(edge);
          el("path", { class: `curves__exit ${toneClass(c)}`, d: up ? `M${X - 5} ${Y + 6} L${X} ${Y} L${X + 5} ${Y + 6}` : `M${X - 5} ${Y - 6} L${X} ${Y} L${X + 5} ${Y - 6}` }, gMarks);
        }
      }
    }
  }

  function draw() {
    const x = state.value;
    const act = fn(state.active);
    svg.setAttribute("data-riders", state.riders); // one dot is "where she is now" (orange); several wear their curves' colors

    // bands: stretches of the x-axis the toy wants noticed (clipped to the plot)
    gBands.replaceChildren();
    for (const b of state.bands) {
      const a = Math.max(o.x.min, Math.min(b.from, b.to)), z = Math.min(o.x.max, Math.max(b.from, b.to));
      if (z <= a) continue;
      el("rect", { class: `curves__band is-${b.kind || "plain"}`, x: px(a), y: Y0, width: px(z) - px(a), height: Y1 - Y0 }, gBands);
    }

    gFlat.replaceChildren();
    if (state.showFlat) {
      for (const r of flatSpots(act.slope, { ...o.x, eps: o.flatEps })) {
        el("rect", { class: r.exact ? "is-exact" : "", x: px(r.from), y: Y0, width: Math.max(0, px(r.to) - px(r.from)), height: Y1 - Y0 }, gFlat);
      }
    }
    gFaint.replaceChildren();
    for (const key of state.faint) {
      if (state.show.includes(key)) continue;
      el("path", { class: "curves__line is-faint", d: pathOf(fn(key)).d }, gFaint);
    }
    gLines.replaceChildren();
    gMarks.replaceChildren();
    gLabels.replaceChildren();
    for (const key of state.show) {
      const c = fn(key);
      el("path", { class: `curves__line ${toneClass(c)}${key === state.active ? " is-active" : ""}`, d: pathOf(c).d, "data-key": key }, gLines);
      drawMarks(c);
      if (c.labelAt !== undefined) {
        const lx = Math.min(o.x.max, Math.max(o.x.min, c.labelAt));
        const ly = Math.min(Y1 - 4, Math.max(Y0 + 10, py(c.f(lx)) + (c.labelDy ?? -8)));
        el("text", { class: `curves__label ${toneClass(c)}`, x: px(lx), y: ly, "text-anchor": c.labelAnchor || "middle" }, gLabels).textContent = c.label;
      }
    }

    // points: examples that sit anywhere on the paper (a dot past an edge waits at the edge, hollow)
    gPoints.replaceChildren();
    for (const p of state.points) {
      if (p.x < o.x.min || p.x > o.x.max) continue;
      const q = pin(p.y, o.y.min, o.y.max);
      el("circle", { class: `curves__pt is-${p.kind || "plain"}${q.off ? " is-off" : ""}`, cx: px(p.x), cy: py(q.v), r: p.r || 5, "data-label": p.label || "" }, gPoints);
    }
    // the crowd: dots riding the active curve, each marked by the slope where it sits
    gCrowd.replaceChildren();
    for (const p of state.crowd) {
      const qx = pin(p.x, o.x.min, o.x.max), qy = pin(act.f(qx.v), o.y.min, o.y.max);
      const spot = classify(act.slope, qx.v, o.flatEps);
      el("circle", {
        class: `curves__crowd-dot is-${spot.kind} is-${p.kind || "plain"}${qx.off || qy.off ? " is-off" : ""}`,
        cx: px(qx.v), cy: py(qy.v), r: p.r || 6, "data-label": p.label || "",
      }, gCrowd);
    }

    // the dot(s): where the input meets each curve
    gRiders.replaceChildren();
    const riders = state.riders === "none" ? [] : state.riders === "shown" ? state.show : [state.active];
    for (const key of riders) {
      const c = fn(key), y = c.f(x);
      const off = !inY(y);
      el("circle", {
        class: `curves__dot ${toneClass(c)}${key === state.active ? " is-active" : ""}${off ? " is-off" : ""}`,
        cx: px(x), cy: py(Math.max(o.y.min, Math.min(o.y.max, y))), r: key === state.active ? 6.5 : 5, "data-key": key,
      }, gRiders);
    }

    // the tangent on the active curve: the slope, drawn
    const y = act.f(x), m = act.slope(x);
    const showT = state.tangent && riders.length > 0 && m !== null && inY(y);
    tangent.style.display = showT ? "" : "none";
    if (showT) {
      const dx = kx, dy = -m * ky, len = Math.hypot(dx, dy), L = 44;
      const ux = (dx / len) * L, uy = (dy / len) * L;
      tangent.setAttribute("x1", px(x) - ux); tangent.setAttribute("y1", py(y) - uy);
      tangent.setAttribute("x2", px(x) + ux); tangent.setAttribute("y2", py(y) + uy);
    }
    if (!canDrag) return; // a picture: no marker, no rail, nothing for a screen reader to slide
    const top = riders.length ? Math.min(...riders.map((k) => py(Math.max(o.y.min, Math.min(o.y.max, fn(k).f(x)))))) : Y1;
    guide.setAttribute("x1", px(x)); guide.setAttribute("x2", px(x));
    guide.setAttribute("y1", RAIL); guide.setAttribute("y2", top);
    thumb.setAttribute("transform", `translate(${px(x).toFixed(1)} ${RAIL})`);

    svg.setAttribute("aria-valuenow", String(x));
    svg.setAttribute("aria-valuetext", o.valueText ? o.valueText(x) : fmt(x, decimals(o.x.step)));
  }

  // A picture, not a slider: named for screen readers, no keys, no pointer handling.
  if (!canDrag) {
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", o.name);
    svg.classList.add("is-still");
    draw();
    return api();
  }

  // ---------- input: finger, mouse, pen, keys ----------
  svg.setAttribute("tabindex", "0");
  svg.setAttribute("role", "slider");
  svg.setAttribute("aria-label", o.name);
  svg.setAttribute("aria-valuemin", String(o.x.min));
  svg.setAttribute("aria-valuemax", String(o.x.max));
  svg.setAttribute("aria-orientation", "horizontal");
  // pan-y: a vertical swipe still scrolls the page; a sideways drag moves the dot.
  svg.style.touchAction = "pan-y";

  const toX = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    const X = ctm ? pt.matrixTransform(ctm.inverse()).x : X0;
    return snap(o.x.min + (X - X0) / kx, o.x);
  };
  function move(x) {
    if (x === state.value) return;
    state.value = x;
    draw();
    if (o.onInput) o.onInput(x);
  }
  // A touch might be the start of a scroll, so a finger only moves the dot once it slides sideways
  // or lifts without moving (a tap). A mouse or pen moves it straight away.
  let drag = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, live: e.pointerType !== "touch" };
    try { svg.setPointerCapture(e.pointerId); } catch { /* capture is a nicety; dragging still works inside the plot */ }
    if (drag.live) { svg.focus({ preventScroll: true }); move(toX(e)); e.preventDefault(); }
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.live && Math.abs(e.clientX - drag.x0) > 4 && Math.abs(e.clientX - drag.x0) > Math.abs(e.clientY - drag.y0)) drag.live = true;
    if (drag.live) move(toX(e));
  });
  svg.addEventListener("pointerup", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.live && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 8) move(toX(e)); // a tap
    drag = null;
  });
  svg.addEventListener("pointercancel", () => { drag = null; }); // the page took it for a scroll
  svg.addEventListener("keydown", (e) => {
    const s = o.x.step;
    const to = {
      ArrowRight: state.value + s, ArrowUp: state.value + s, ArrowLeft: state.value - s, ArrowDown: state.value - s,
      PageUp: state.value + 10 * s, PageDown: state.value - 10 * s, Home: o.x.min, End: o.x.max,
    }[e.key];
    if (to === undefined) return;
    // stopPropagation: in instructor view the arrow keys also step the tour (lib/tour.js); here
    // they belong to the slider that has focus.
    e.preventDefault(); e.stopPropagation();
    move(snap(to, o.x));
  });

  draw();
  return api();

  function api() {
    return {
      get value() { return state.value; },
      get active() { return state.active; },
      set(patch) {
        if (patch.fns) { state.fns = patch.fns; cache.clear(); }
        for (const k of ["active", "show", "faint", "showFlat", "riders", "tangent", "points", "crowd", "bands"]) if (k in patch) state[k] = patch[k];
        if ("value" in patch) state.value = snap(patch.value, o.x);
        if ("name" in patch) svg.setAttribute("aria-label", patch.name);
        draw();
      },
      readout(key = state.active) {
        const c = fn(key), x = state.value, m = c.slope ? c.slope(x) : null;
        return { x, y: clean(c.f(x)), slope: m === null ? null : clean(m), flat: isFlatSlope(m, o.flatEps) };
      },
      spots(key = state.active) { return flatSpots(fn(key).slope, { ...o.x, eps: o.flatEps }); },
      // v0.2: where each crowd dot sits on the active curve (the same verdicts the drawing uses)
      crowdSpots() { const a = fn(state.active); return state.crowd.map((p) => ({ ...p, ...classify(a.slope, p.x, o.flatEps) })); },
    };
  }
}
