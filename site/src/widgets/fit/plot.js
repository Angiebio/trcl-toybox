// widgets/fit/plot.js · the fit widget's picture: dots on graph paper, the curve through them, its
// misses, faint curves from other days, and the world's true rule when we choose to show it.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2 (Toys 6.2, 5.7): curves of kind "part" (one bump times its weight, thin, under everything)
//   and "kept" (green dashed: the curve an early stop kept), and `centers` (small marks on the floor
//   where bumps sit). All opt-in; Chapter 5's first toys draw as before.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: createFitPlot(root, opts) draws into the markup FitPlot.astro writes (an <svg
// class="fp__svg"> inside root). The SVG is redrawn at its real pixel size (a ResizeObserver sets
// the viewBox to match), so labels stay readable on a phone and a dot is a dot at any width.
//
//   const plot = createFitPlot(rootEl, {
//     x: [0, 24], y: [0, 10],                     // the window
//     xTicks: [{ v: 0, label: "midnight" }, ...], yTicks: [0, 5, 10],
//     editable: false, maxDots: 30,               // can the learner tap, drag and remove dots?
//     onEdit: (dots, { dragging }) => {},         // called with the new dots after any edit
//     describe: (dot) => "6:15 am, 7.2",          // a dot in words, for the live region
//   });
//   plot.set({
//     dots: [{ x, y, role }],   // role: "practice" (filled), "hidden" (hollow), "test" (hollow
//                               // square), "off" (faint, not in play); optional fold: 0–4 (a mark)
//     curves: [{ f, kind }],    // kind: "main" (orange), "ghost" (faint lilac), "truth" (green
//                               // dashed), "mean" (purple dashed), "part" (thin, one piece of a sum:
//                               // Toy 6.2's weighted bumps), "kept" (green dashed: Toy 5.7's kept
//                               // curve); f(x) → y. NaN breaks the line.
//     centers: [x, ...],        // small green marks on the floor (where Toy 6.2's bumps sit)
//     misses: "practice" | "hidden" | "all" | null,   // gray ticks from dots to the main curve
//     shade: [x0, x1] | null,   // a band to point at (a stretch of the day)
//   });
// Editing (when editable): tap empty paper to add a practice dot; drag a practice dot to move it;
// drag it off the paper to remove it. Keyboard, with the plot focused: ←/→ choose a dot, ↑/↓ move
// it (Shift for bigger steps), Shift+←/→ slide it sideways, Delete removes it, A adds one at noon.
//
// Philosophical: a curve is only as honest as the dots you can see it miss. The gray ticks are the
// misses made visible, and a curve that leaves the paper gets a mark saying so, instead of being
// quietly cut off at the edge.

const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
const MARKS = ["circle", "square", "triangle", "diamond", "cross"];
let uid = 0;

export function createFitPlot(root, opts = {}) {
  const svg = root.querySelector(".fp__svg");
  if (!svg) throw new Error("fit plot: the markup is missing .fp__svg");
  const o = { x: [0, 1], y: [0, 1], xTicks: [], yTicks: [], editable: false, maxDots: 40, onEdit: null, describe: null, ...opts };
  const id = `fp${++uid}`;
  const s = { dots: [], curves: [], misses: null, shade: null, centers: [], w: 0, h: 0, sel: -1, drag: null };
  const pad = { l: 30, r: 10, t: 10, b: 26 };

  // ---------- coordinates ----------
  const X = (x) => pad.l + ((x - o.x[0]) / (o.x[1] - o.x[0])) * (s.w - pad.l - pad.r);
  const Y = (y) => s.h - pad.b - ((y - o.y[0]) / (o.y[1] - o.y[0])) * (s.h - pad.t - pad.b);
  const toW = (px, py) => [
    o.x[0] + ((px - pad.l) / (s.w - pad.l - pad.r)) * (o.x[1] - o.x[0]),
    o.y[0] + ((s.h - pad.b - py) / (s.h - pad.t - pad.b)) * (o.y[1] - o.y[0]),
  ];
  const clampX = (x) => Math.max(o.x[0], Math.min(o.x[1], x));
  const clampY = (y) => Math.max(o.y[0], Math.min(o.y[1], y));

  // ---------- drawing ----------
  function curvePath(f) {
    // sample densely; split where the curve is undefined; keep the path near the paper so a wild
    // curve leaves the frame cleanly (the clip path cuts it at the edge)
    const n = Math.max(120, Math.round(s.w));
    const lo = o.y[0] - (o.y[1] - o.y[0]) * 2, hi = o.y[1] + (o.y[1] - o.y[0]) * 2;
    let d = "", pen = false;
    const exits = [];
    let prevIn = null, prevY = null;
    for (let k = 0; k <= n; k++) {
      const x = o.x[0] + (k / n) * (o.x[1] - o.x[0]);
      const y = f(x);
      if (!Number.isFinite(y)) { pen = false; prevIn = null; continue; }
      const inside = y >= o.y[0] && y <= o.y[1];
      // a crossing of the frame: leaving (judge by where it went) or coming back (where it was)
      if (prevIn !== null && inside !== prevIn) exits.push({ x, up: (inside ? prevY : y) > o.y[1] });
      prevIn = inside; prevY = y;
      const yy = Math.max(lo, Math.min(hi, y));
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)} ${Y(yy).toFixed(1)}`;
      pen = true;
    }
    return { d, exits };
  }

  function draw() {
    const w = svg.clientWidth || svg.getBoundingClientRect().width, h = svg.clientHeight || svg.getBoundingClientRect().height;
    if (!w || !h) return;
    s.w = w; s.h = h;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.replaceChildren();
    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: `${id}-clip` }, defs);
    el("rect", { x: pad.l, y: pad.t - 1, width: w - pad.l - pad.r, height: h - pad.t - pad.b + 2 }, clip);

    // axes and ticks
    const ax = el("g", { class: "fp-axes" }, svg);
    el("rect", { class: "fp-frame", x: pad.l, y: pad.t, width: w - pad.l - pad.r, height: h - pad.t - pad.b }, ax);
    for (const t of o.yTicks) {
      el("line", { class: "fp-gridline", x1: pad.l, x2: w - pad.r, y1: Y(t), y2: Y(t) }, ax);
      el("text", { x: pad.l - 5, y: Y(t) + 4, "text-anchor": "end" }, ax).textContent = String(t);
    }
    o.xTicks.forEach((t, i) => {
      el("line", { class: "fp-gridline", x1: X(t.v), x2: X(t.v), y1: pad.t, y2: h - pad.b }, ax);
      const anchor = i === 0 ? "start" : i === o.xTicks.length - 1 ? "end" : "middle";
      el("text", { x: X(t.v), y: h - pad.b + 15, "text-anchor": anchor }, ax).textContent = w < 380 && t.short ? t.short : t.label;
    });

    const body = el("g", { "clip-path": `url(#${id}-clip)` }, svg);
    if (s.shade) el("rect", { class: "fp-shade", x: X(s.shade[0]), y: pad.t, width: X(s.shade[1]) - X(s.shade[0]), height: h - pad.t - pad.b }, body);

    // curves: ghosts first, then the rule, the average, and the main curve on top
    const order = { part: -1, ghost: 0, truth: 1, mean: 2, kept: 2.5, main: 3 };
    const main = s.curves.find((c) => c.kind === "main");
    // misses: from each dot to the main curve
    if (main && s.misses) {
      const g = el("g", { class: "fp-misses" }, body);
      s.dots.forEach((dt) => {
        const want = s.misses === "all" ? dt.role !== "off" : dt.role === s.misses || (s.misses === "hidden" && dt.role === "test");
        if (!want) return;
        const yc = main.f(dt.x);
        if (!Number.isFinite(yc)) return;
        el("line", { class: dt.role === "practice" ? "" : "dash", x1: X(dt.x), x2: X(dt.x), y1: Y(dt.y), y2: Y(Math.max(o.y[0] - 5, Math.min(o.y[1] + 5, yc))) }, g);
      });
    }
    const offMarks = [];
    [...s.curves].sort((a, b) => order[a.kind] - order[b.kind]).forEach((c) => {
      const { d, exits } = curvePath(c.f);
      if (!d) return;
      el("path", { class: `fp-curve fp-curve--${c.kind}`, d }, body);
      if (c.kind === "main") offMarks.push(...exits);
    });

    // where the bumps sit: a small mark on the floor for each center
    if (s.centers.length) {
      const cg = el("g", { class: "fp-centers" }, svg);
      const fy = h - pad.b;
      for (const c of s.centers) {
        if (c < o.x[0] || c > o.x[1]) continue;
        const x = X(c);
        el("path", { d: `M${x - 4.5} ${fy}L${x} ${fy - 7}L${x + 4.5} ${fy}Z` }, cg);
      }
    }

    // dots
    const dg = el("g", { class: "fp-dots" }, svg);
    s.dots.forEach((dt, i) => {
      const cx = X(dt.x), cy = Y(dt.y);
      const cls = `fp-dot fp-dot--${dt.role}${i === s.sel ? " is-sel" : ""}${s.drag && s.drag.i === i && s.drag.out ? " is-leaving" : ""}`;
      const mark = dt.fold !== undefined ? MARKS[dt.fold % MARKS.length] : dt.role === "test" ? "square" : "circle";
      const r = dt.role === "off" ? 3.5 : 5.5;
      let shape;
      if (mark === "circle") shape = el("circle", { cx, cy, r });
      else if (mark === "square") shape = el("rect", { x: cx - r * 0.9, y: cy - r * 0.9, width: r * 1.8, height: r * 1.8 });
      else if (mark === "triangle") shape = el("path", { d: `M${cx} ${cy - r * 1.2}L${cx + r * 1.1} ${cy + r * 0.85}L${cx - r * 1.1} ${cy + r * 0.85}Z` });
      else if (mark === "diamond") shape = el("path", { d: `M${cx} ${cy - r * 1.25}L${cx + r * 1.15} ${cy}L${cx} ${cy + r * 1.25}L${cx - r * 1.15} ${cy}Z` });
      else shape = el("path", { d: `M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}`, class: "x" });
      shape.setAttribute("class", cls + (mark === "cross" ? " x" : ""));
      dg.append(shape);
      if (o.editable && dt.role === "practice") {
        // a finger-sized target over each dot you can drag
        el("circle", { class: "fp-hit", cx, cy, r: 16, "data-i": i }, dg);
      }
    });

    // where the main curve leaves the paper
    const om = el("g", { class: "fp-off" }, svg);
    for (const e of offMarks) {
      const x = X(e.x), top = e.up;
      const y = top ? pad.t + 1 : h - pad.b - 1;
      el("path", { d: top ? `M${x - 5} ${y + 8}L${x} ${y}L${x + 5} ${y + 8}Z` : `M${x - 5} ${y - 8}L${x} ${y}L${x + 5} ${y - 8}Z` }, om);
    }
  }

  // ---------- editing ----------
  const emit = (dragging = false) => o.onEdit?.(s.dots.map((d) => ({ ...d })), { dragging });
  const practiceIdx = () => s.dots.map((d, i) => (d.role === "practice" ? i : -1)).filter((i) => i >= 0);
  const say = (text) => { const live = root.querySelector(".fp__live"); if (live) live.textContent = text; };
  const where = (e) => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const outside = ([px, py]) => px < pad.l - 22 || px > s.w - pad.r + 22 || py < pad.t - 22 || py > s.h - pad.b + 22;

  if (o.editable) {
    let tap = null;
    svg.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const hit = e.target.closest?.(".fp-hit");
      if (hit) {
        const i = +hit.dataset.i;
        s.drag = { i, id: e.pointerId, out: false };
        s.sel = i;
        svg.setPointerCapture(e.pointerId);
        e.preventDefault();
        draw();
        return;
      }
      tap = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    svg.addEventListener("pointermove", (e) => {
      if (tap && e.pointerId === tap.id && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 10) tap = null;
      if (!s.drag || e.pointerId !== s.drag.id) return;
      const p = where(e);
      const out = outside(p);
      const [x, y] = toW(...p);
      s.drag.out = out;
      s.dots[s.drag.i] = { ...s.dots[s.drag.i], x: clampX(x), y: clampY(y) };
      draw();
      emit(true);
    });
    const end = (e) => {
      if (s.drag && e.pointerId === s.drag.id) {
        const { i, out } = s.drag;
        s.drag = null;
        if (out && e.type === "pointerup") {
          s.dots.splice(i, 1);
          s.sel = -1;
          say("Dot removed.");
        } else if (o.describe) say(`Dot moved: ${o.describe(s.dots[i])}.`);
        draw();
        emit(false);
        return;
      }
      if (tap && e.pointerId === tap.id && e.type === "pointerup") {
        tap = null;
        const p = where(e);
        if (outside(p) || p[0] < pad.l || p[0] > s.w - pad.r || p[1] < pad.t || p[1] > s.h - pad.b) return;
        if (practiceIdx().length >= o.maxDots) { say(`That's the most dots this toy holds (${o.maxDots}).`); return; }
        const [x, y] = toW(...p);
        s.dots.push({ x: +clampX(x).toFixed(2), y: +clampY(y).toFixed(2), role: "practice" });
        s.sel = s.dots.length - 1;
        if (o.describe) say(`Dot added: ${o.describe(s.dots[s.sel])}.`);
        draw();
        emit(false);
      }
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);

    root.addEventListener("keydown", (e) => {
      const ids = practiceIdx();
      const k = e.key;
      if (k === "a" || k === "A") {
        if (ids.length >= o.maxDots) return;
        s.dots.push({ x: (o.x[0] + o.x[1]) / 2, y: (o.y[0] + o.y[1]) / 2, role: "practice" });
        s.sel = s.dots.length - 1;
        e.preventDefault(); draw(); emit(false);
        if (o.describe) say(`Dot added: ${o.describe(s.dots[s.sel])}.`);
        return;
      }
      if (!ids.length) return;
      if (!ids.includes(s.sel)) s.sel = ids[0];
      const pos = ids.indexOf(s.sel);
      const big = e.shiftKey;
      const dt = s.dots[s.sel];
      if ((k === "ArrowLeft" || k === "ArrowRight") && !big) s.sel = ids[(pos + (k === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
      else if (k === "ArrowLeft" || k === "ArrowRight") s.dots[s.sel] = { ...dt, x: +clampX(dt.x + (k === "ArrowRight" ? 0.25 : -0.25)).toFixed(2) };
      else if (k === "ArrowUp" || k === "ArrowDown") s.dots[s.sel] = { ...dt, y: +clampY(dt.y + (k === "ArrowUp" ? 1 : -1) * (big ? 1 : 0.25)).toFixed(2) };
      else if (k === "Delete" || k === "Backspace") { s.dots.splice(s.sel, 1); s.sel = -1; e.preventDefault(); draw(); emit(false); say("Dot removed."); return; }
      else return;
      e.preventDefault();
      draw();
      if (k.startsWith("Arrow") && (big || k === "ArrowUp" || k === "ArrowDown")) emit(false);
      if (o.describe && s.sel >= 0) say(`${big || k === "ArrowUp" || k === "ArrowDown" ? "Dot moved" : "Chosen dot"}: ${o.describe(s.dots[s.sel])}.`);
    });
  }

  new ResizeObserver(() => draw()).observe(svg);

  return {
    /** Update any of dots, curves, misses, shade; then redraw. */
    set(next = {}) {
      if (next.dots) { s.dots = next.dots.map((d) => ({ ...d })); if (s.sel >= s.dots.length) s.sel = -1; }
      for (const k of ["curves", "misses", "shade", "centers"]) if (k in next) s[k] = k === "centers" ? next[k] || [] : next[k];
      draw();
    },
    get dots() { return s.dots.map((d) => ({ ...d })); },
    redraw: draw,
    toPx: (x, y) => [X(x), Y(y)],
  };
}
