// widgets/pixels/pad.js · a grid you can draw on with a finger, a mouse, a pen or the keyboard.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2, conv builder: pad.box(b, style) can be any colour, solid
//   or dashed, for a filter's window; opts.cursor sets the keyboard cursor's reach for a thin pen.
//   Called as in v0.1, it draws exactly as before.)
//
// Practical:
//   const pad = createPad(canvas, { cols: 32, rows: 32, pen, eraser, major: 4, onInput });
//   pad.grid          the ink, a grid.js grid (0..1 per cell), always up to date
//   pad.strokes       every stroke since the last clear or load: { erase, pts: [[x, y], ...] }
//   pad.base          the picture loaded underneath the strokes (pad.load), or null
//   pad.mode          "pen" or "eraser"
//   pad.clear() · pad.undo() · pad.load(grid) · pad.drawStrokes(strokes) · pad.box(b | null, style)
//   style       { color, dash, width } for the box (default: the green dashed annotation)
//   opts.cursor how many cells the keyboard cursor reaches from its centre (default: the pen's radius, rounded)
//   pad.major         heavier grid lines every n cells (0 for none)
//   onInput({ type })  "start", "move" (at most once a frame), "end", "clear", "undo", "load", "draw"
// Pointer events cover fingers, mice and pens alike; the canvas needs `touch-action: none` (in
// pixels.css) so drawing doesn't scroll the page on a phone. The keyboard path: Tab to the pad,
// arrow keys move a cursor square (Shift moves four), Space or Enter puts the pen down or lifts
// it, Escape lifts it. Give the canvas an accessible name and point aria-describedby at those
// instructions on the page.
// The pad draws heavier lines every `major` cells (pad.major = n changes it, 0 hides them); Toy
// 1.9 shows the 4 × 4 blocks only when those are the blocks the reader really counts.
//
// Philosophical: drawing is the most human input a toy can ask for, so the pad tries hard to
// stay out of the way: no lag, no gaps in a quick stroke, an undo, and a way in for someone who
// can't use a pointer at all.

import { createGrid, clearGrid, cloneGrid, copyInto, stroke, dab } from "./grid.js";
import { render } from "./strokes.js";

const INK = "74,8,115";
const PAPER = "#fffdf8";

export function createPad(canvas, {
  cols = 32, rows = 32, pen = { radius: 2.5, soft: 1 }, eraser = { radius: 3, soft: 1 }, major = 0,
  onInput = () => {}, cursor: cursorReach = Math.round(pen.radius),
} = {}) {
  if (!(canvas instanceof HTMLCanvasElement)) throw new Error("pad.js: createPad needs a <canvas>");
  const grid = createGrid(cols, rows);
  const strokes = [];
  let base = null, mode = "pen", active = null, inkBox = null, boxStyle = null, majorEvery = major;
  const cursor = { c: Math.floor(cols / 2), r: Math.floor(rows / 2), down: false, shown: false };
  if (!canvas.hasAttribute("tabindex")) canvas.tabIndex = 0;

  // ---------- drawing on the grid ----------
  const brush = () => (mode === "eraser" ? { ...eraser, erase: true } : pen);
  function rebuild() {
    if (base) copyInto(grid, base); else clearGrid(grid);
    render(strokes, grid, { pen, eraser });
  }
  function begin(pt) {
    const s = { erase: mode === "eraser", pts: [pt] };
    strokes.push(s);
    dab(grid, pt[0], pt[1], brush());
    onInput({ type: "start" });
    return s;
  }
  function extend(s, pt) {
    const last = s.pts[s.pts.length - 1];
    if (Math.hypot(pt[0] - last[0], pt[1] - last[1]) < 0.12) return false;
    stroke(grid, last[0], last[1], pt[0], pt[1], brush());
    s.pts.push(pt);
    return true;
  }

  // ---------- painting the canvas (batched to one paint per frame) ----------
  let queued = false, moved = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      paint();
      if (moved) { moved = false; onInput({ type: "move" }); }
    });
  }
  function paint() {
    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(1, Math.round(canvas.clientWidth * dpr)), H = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    const ctx = canvas.getContext("2d");
    const X = (c) => Math.round((c * W) / cols), Y = (r) => Math.round((r * H) / rows);
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, W, H);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = grid.v[r * cols + c];
        if (v < 0.01) continue;
        ctx.fillStyle = `rgba(${INK},${v})`;
        ctx.fillRect(X(c), Y(r), X(c + 1) - X(c), Y(r + 1) - Y(r));
      }
    }
    ctx.lineWidth = Math.max(1, Math.round(dpr));
    for (let i = 1; i < Math.max(cols, rows); i++) {
      const strong = majorEvery && i % majorEvery === 0;
      ctx.strokeStyle = strong ? "rgba(74,8,115,0.30)" : "rgba(155,125,173,0.16)";
      if (i < cols) { ctx.beginPath(); ctx.moveTo(X(i) + 0.5, 0); ctx.lineTo(X(i) + 0.5, H); ctx.stroke(); }
      if (i < rows) { ctx.beginPath(); ctx.moveTo(0, Y(i) + 0.5); ctx.lineTo(W, Y(i) + 0.5); ctx.stroke(); }
    }
    if (inkBox) {
      // the box the sizing step will stretch, drawn as a dashed green annotation
      ctx.save();
      const st = boxStyle || {};
      const w = (st.width || 2) * dpr;
      ctx.strokeStyle = st.color || "#47993a";
      ctx.lineWidth = w;
      const dash = st.dash === undefined ? [6, 4] : st.dash;
      if (dash) ctx.setLineDash(dash.map((d) => d * dpr));
      ctx.strokeRect(X(inkBox.c0) + w / 2, Y(inkBox.r0) + w / 2, X(inkBox.c1 + 1) - X(inkBox.c0) - w, Y(inkBox.r1 + 1) - Y(inkBox.r0) - w);
      ctx.restore();
    }
    if (cursor.shown) {
      ctx.save();
      ctx.strokeStyle = cursor.down ? "#cf690f" : "#4a0873";
      ctx.lineWidth = 2 * dpr;
      const r0 = cursorReach;
      ctx.strokeRect(X(cursor.c - r0) + dpr, Y(cursor.r - r0) + dpr, X(cursor.c + r0 + 1) - X(cursor.c - r0) - 2 * dpr, Y(cursor.r + r0 + 1) - Y(cursor.r - r0) - 2 * dpr);
      ctx.restore();
    }
  }

  // ---------- pointer: finger, mouse, pen ----------
  function toCell(e) {
    const rect = canvas.getBoundingClientRect();
    return [((e.clientX - rect.left) / rect.width) * cols, ((e.clientY - rect.top) / rect.height) * rows];
  }
  function down(e) {
    if (active || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* capture is a nicety: drawing still works without it */ }
    active = { id: e.pointerId, s: begin(toCell(e)) };
    schedule();
  }
  function move(e) {
    if (!active || e.pointerId !== active.id) return;
    e.preventDefault();
    const evs = typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : [];
    for (const ev of evs.length ? evs : [e]) if (extend(active.s, toCell(ev))) moved = true;
    schedule();
  }
  function up(e) {
    if (!active || e.pointerId !== active.id) return;
    active = null;
    schedule();
    onInput({ type: "end" });
  }

  // ---------- keyboard: a cursor square and a pen you put down and lift ----------
  let kStroke = null;
  const centre = () => [cursor.c + 0.5, cursor.r + 0.5];
  function lift() {
    if (!cursor.down) return;
    cursor.down = false;
    kStroke = null;
    schedule();
    onInput({ type: "end" });
  }
  function key(e) {
    cursor.shown = true;
    const step = e.shiftKey ? 4 : 1;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dc, dr] = moves[e.key];
      cursor.c = Math.max(0, Math.min(cols - 1, cursor.c + dc));
      cursor.r = Math.max(0, Math.min(rows - 1, cursor.r + dr));
      if (cursor.down && kStroke && extend(kStroke, centre())) moved = true;
      schedule();
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (cursor.down) lift();
      else { cursor.down = true; kStroke = begin(centre()); schedule(); }
    } else if (e.key === "Escape") {
      lift();
    }
  }

  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => schedule()) : null;
  ro?.observe(canvas);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("keydown", key);
  canvas.addEventListener("focus", () => { cursor.shown = canvas.matches(":focus-visible"); schedule(); });
  canvas.addEventListener("blur", () => { lift(); cursor.shown = false; schedule(); });
  schedule();

  return {
    grid,
    strokes,
    get base() { return base; },
    get mode() { return mode; },
    set mode(m) {
      if (m !== "pen" && m !== "eraser") throw new Error(`pad.js: no mode called "${m}"`);
      mode = m;
    },
    get drawing() { return Boolean(active || cursor.down); },
    get major() { return majorEvery; },
    set major(n) { if (n !== majorEvery) { majorEvery = n; schedule(); } },
    clear() { strokes.length = 0; base = null; lift(); rebuild(); schedule(); onInput({ type: "clear" }); },
    undo() {
      if (!strokes.length) return false;
      strokes.pop(); rebuild(); schedule(); onInput({ type: "undo" });
      return true;
    },
    /** Put a picture on the pad (a grid the same size), under any strokes that follow. */
    load(img) {
      if (img.cols !== cols || img.rows !== rows) throw new Error(`pad.js: a ${img.cols} × ${img.rows} picture won't fit a ${cols} × ${rows} pad`);
      strokes.length = 0; base = cloneGrid(img); lift(); rebuild(); schedule(); onInput({ type: "load" });
    },
    /** Add whole strokes at once (a demo, a test, a replay), as if drawn. */
    drawStrokes(list) {
      for (const s of list) strokes.push({ erase: Boolean(s.erase), pts: s.pts.map(([x, y]) => [x, y]) });
      rebuild(); schedule(); onInput({ type: "draw" });
    },
    /** Outline a box of cells ({ c0, r0, c1, r1 }) on the pad, or null for none; style as above. */
    box(b, style = null) { inkBox = b; boxStyle = style; schedule(); },
    paint,
    destroy() {
      ro?.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("keydown", key);
    },
  };
}
