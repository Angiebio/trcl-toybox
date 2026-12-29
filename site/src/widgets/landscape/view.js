// widgets/landscape/view.js · the map: a hill drawn as a contour map in the lab notebook, with fog,
// trails, arrows, a paw print where the walk began, and Siggy's face walking downhill.
// v0.3 · 29DEC2026 · Flame Johnson (polish)
//   v0.3: `lineUp`, opt-in. Tokens that haven't moved yet wait on a little grid beside the paw print (and
//   beside a face still standing on it) instead of stacking on top of it. Toys 4.6 and 4.7 each did this
//   in their own code; now the map does it once, the same way for both. Display only.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (Toys 4.3, 4.6, 4.7): a cushion ring on hills that aren't bowls (traced, and tinted per
//   pixel); racers drawn as lettered tokens (`token`, `color`, `dash`), so six can share one map;
//   dashed circles (`circles`: the leash's reach); a tinted region (`tint`: where Newton's curve
//   is a dome). Every old option draws exactly as before.
// v0.1: first map.
//
// Practical: createLandscape(root, opts) draws into the markup Landscape.astro writes:
//   .ls__plot (square), canvas.ls__heat (bands + contours, redrawn only when the hill or size
//   changes), canvas.ls__ink (fog, cushion ring, trails, arrows; redrawn every step), .ls__paw,
//   and one img.ls__walker per walker (made on demand, so the optimizer race can bring six).
//   map.set({ surface, ring, walkers, ghost, arrows, fog, start }) updates any of those and redraws.
//   walkers: [{ path, face, status, color }] or [{ path, token: "GD", color, dash, status }]
//   ghost: an older path, drawn faint  arrows: [{ from, vec, color, dashed }] in weight units
//   circles: [{ at, r, color }] (r in weight units)  tint: { test(w) -> bool, rgba: [r, g, b, a] }.
//   opts.lineUp: tokens still on the start (a one-point path there) line up beside it; see startingGrid().
//   An optional img.ls__goal sits at the hill's bottom (Siggy's
//   cushion), or at surface.goal for hills that aren't bowls. Tapping the map (a finger tap or a click, not a scroll)
//   calls opts.onPick(w); arrow keys on the focused map call opts.onPick with a nudged start.
//
// Philosophical: the fog is the lesson. Gradient descent never sees the hill; it feels the ground
// under its paws and steps. So the map starts hidden and clears only where Siggy has been, and a
// learner who lifts the fog is seeing what she never could. Everything drawn is computed from the
// surface: a contour here is a real level of the ouch, never a decoration.

import { ellipse, levels as levelsOf, sample, marchingSquares } from "./surface.js";

const LILAC = [155, 125, 173];
const INK = "rgba(74, 8, 115, ";
const ORANGE = "#cf690f";
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const need = (root, sel) => {
  const el = root.querySelector(sel);
  if (!el) throw new Error(`landscape: the map is missing ${sel}`);
  return el;
};

export function createLandscape(root, opts = {}) {
  const plot = need(root, ".ls__plot");
  const heat = need(root, ".ls__heat");
  const ink = need(root, ".ls__ink");
  const paw = need(root, ".ls__paw");
  const goal = root.querySelector(".ls__goal"); // optional: a picture at the bottom of the hill (her cushion)
  const fogCanvas = document.createElement("canvas");
  const s = {
    surface: opts.surface, ring: opts.ring ?? null, gap: opts.gap ?? null,
    walkers: [], ghost: null, arrows: [], fog: Boolean(opts.fog), start: opts.start ?? null,
    circles: [], tint: opts.tint ?? null, lineUp: Boolean(opts.lineUp),
    size: 0, dpr: 1, fogFor: null, fogCount: 0, ringSegs: [],
  };
  const faces = []; // img.ls__walker pool
  const tokens = []; // span.ls__token pool (racers with a letter instead of a face)

  // ---------- coordinates ----------
  const win = () => s.surface.window;
  const toPx = ([x, y]) => {
    const { x: [x0, x1], y: [y0, y1] } = win();
    return [((x - x0) / (x1 - x0)) * s.size, (1 - (y - y0) / (y1 - y0)) * s.size];
  };
  const toW = ([px, py]) => {
    const { x: [x0, x1], y: [y0, y1] } = win();
    return [x0 + (px / s.size) * (x1 - x0), y0 + (1 - py / s.size) * (y1 - y0)];
  };

  // ---------- the hill: bands and contour lines ----------
  function drawHeat() {
    const ctx = heat.getContext("2d");
    const N = Math.round(s.size * s.dpr);
    const img = ctx.createImageData(N, N);
    const surf = s.surface;
    const floor = surf.floor ?? 0, gap = s.gap ?? 1;
    // For a bowl, the ouch at a point is floor + ½ΔᵀHΔ exactly: cheap enough for every pixel.
    const H = surf.quadratic ? surf.hess : null, [bx, by] = surf.best ?? [0, 0];
    const { x: [x0, x1], y: [y0, y1] } = win();
    const K = 13;
    // a hill that isn't a bowl has no ellipse for its cushion, so the cushion is tinted pixel by pixel
    const ringTint = s.ring !== null && !surf.quadratic ? s.ring : null;
    const tint = s.tint;
    for (let j = 0; j < N; j++) {
      const wy = y1 - ((j + 0.5) / N) * (y1 - y0);
      for (let i = 0; i < N; i++) {
        const wx = x0 + ((i + 0.5) / N) * (x1 - x0);
        let L;
        if (H) { const dx = wx - bx, dy = wy - by; L = floor + 0.5 * (H[0][0] * dx * dx + 2 * H[0][1] * dx * dy + H[1][1] * dy * dy); }
        else L = surf.loss([wx, wy]);
        // band k: which doubling of the gap above the floor this point sits in (a hypsometric tint)
        const k = Math.max(0, Math.min(K, Math.floor(Math.log2(Math.max(1e-9, (L - floor) / gap))) + 1));
        // a lilac wash, deeper with height; it's see-through, so the graph paper shows on low ground
        const o = (j * N + i) * 4;
        img.data[o] = LILAC[0]; img.data[o + 1] = LILAC[1]; img.data[o + 2] = LILAC[2];
        img.data[o + 3] = Math.round((0.04 + (k / K) * 0.5) * 255);
        if (tint && tint.test([wx, wy])) mix(img.data, o, tint.rgba);
        if (ringTint !== null && L <= ringTint) mix(img.data, o, [245, 132, 31, 0.28]);
      }
    }
    ctx.putImageData(img, 0, 0);
    // contour lines, in purple ink
    ctx.save();
    ctx.scale(s.dpr, s.dpr);
    const lv = levelsOf(floor, gap, K);
    const grid = surf.quadratic ? null : sample(surf, 160); // fine enough that a cliff's crowded lines stay smooth
    s.ringSegs = ringTint !== null ? marchingSquares(grid, ringTint) : [];
    lv.forEach((level, k) => {
      ctx.strokeStyle = INK + (k % 2 ? "0.32)" : "0.55)"); // dark enough for a projector and tired eyes
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (surf.quadratic) ellipse(surf, level, 180).forEach((w, n) => { const [px, py] = toPx(w); n ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
      else for (const [a, b] of marchingSquares(grid, level)) { const p = toPx(a), q = toPx(b); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
      ctx.stroke();
    });
    ctx.restore();
  }

  // ---------- the fog: a cream wash, cleared where she has walked ----------
  // blend a color [r, g, b, a] over one pixel of the band wash
  function mix(d, o, [r, g, b, a]) {
    const a0 = d[o + 3] / 255, out = a + a0 * (1 - a);
    d[o] = Math.round((r * a + d[o] * a0 * (1 - a)) / out);
    d[o + 1] = Math.round((g * a + d[o + 1] * a0 * (1 - a)) / out);
    d[o + 2] = Math.round((b * a + d[o + 2] * a0 * (1 - a)) / out);
    d[o + 3] = Math.round(out * 255);
  }

  const fogR = () => Math.max(22, s.size * 0.085);
  function clearFogAt(ctx, w) {
    const [px, py] = toPx(w), r = fogR() * s.dpr;
    const g = ctx.createRadialGradient(px * s.dpr, py * s.dpr, r * 0.25, px * s.dpr, py * s.dpr, r);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(px * s.dpr, py * s.dpr, r, 0, Math.PI * 2); ctx.fill();
  }
  function updateFog() {
    const ctx = fogCanvas.getContext("2d");
    const path = s.walkers[0]?.path ?? (s.start ? [s.start] : []);
    // a new walk (or a new hill) starts a fresh fog; a longer walk only clears its new strides
    if (s.fogFor !== path[0] || s.fogCount > path.length) {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, fogCanvas.width, fogCanvas.height);
      // thin enough that the hill shows faintly (a naive reader saw "a flat-looking white square")
      ctx.fillStyle = "rgba(250, 250, 245, 0.8)";
      ctx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);
      s.fogFor = path[0]; s.fogCount = 0;
    }
    ctx.globalCompositeOperation = "destination-out";
    for (let k = s.fogCount; k < path.length; k++) clearFogAt(ctx, path[k]);
    s.fogCount = path.length;
  }

  // ---------- ink: everything that changes as she walks ----------
  function trail(ctx, path, { color, ghost, dash }) {
    if (!path || path.length < 2) return;
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color;
    ctx.lineWidth = ghost ? 1.5 : 2.2; ctx.lineJoin = "round";
    if (ghost) ctx.setLineDash([5, 4]);
    else if (dash) ctx.setLineDash(dash); // racers' trails differ by dash as well as color
    ctx.beginPath();
    path.forEach((w, k) => { const [px, py] = toPx(w); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.stroke();
    if (!ghost) for (const w of path.slice(1)) { const [px, py] = toPx(w); ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // the leash's reach: every point the next step could possibly land on lies inside this circle
  function circle(ctx, { at, r, color }) {
    const [cx, cy] = toPx(at);
    const { x: [x0, x1] } = win(), rp = (r / (x1 - x0)) * s.size;
    if (!(rp > 1) || !Number.isFinite(rp)) return;
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 1.8; ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, rp, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  function arrow(ctx, { from, vec, color, dashed }) {
    const [ax, ay] = toPx(from), [bx, by] = toPx([from[0] + vec[0], from[1] + vec[1]]);
    const len = Math.hypot(bx - ax, by - ay);
    if (len < 2) return;
    const ux = (bx - ax) / len, uy = (by - ay) / len, h = Math.min(10, len * 0.45);
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4;
    if (dashed) ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx - ux * h * 0.6, by - uy * h * 0.6); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(bx, by);
    ctx.lineTo(bx - ux * h - uy * h * 0.55, by - uy * h + ux * h * 0.55);
    ctx.lineTo(bx - ux * h + uy * h * 0.55, by - uy * h - ux * h * 0.55);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function drawInk() {
    const ctx = ink.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ink.width, ink.height);
    if (s.fog) { updateFog(); ctx.drawImage(fogCanvas, 0, 0); }
    ctx.scale(s.dpr, s.dpr);
    // her cushion: the ring of lines good enough to nap on, visible even in fog (we can see it from
    // up here; she can't)
    if (s.ring !== null && s.surface.quadratic) {
      const pts = ellipse(s.surface, s.ring, 200).map(toPx);
      ctx.save();
      ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
      ctx.fillStyle = "rgba(245, 132, 31, 0.16)"; ctx.fill();
      ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.stroke();
      ctx.restore();
    }
    if (s.ringSegs.length) {
      ctx.save();
      // solid: a traced ring is hundreds of tiny segments, and a dash pattern restarts on each one
      ctx.strokeStyle = ORANGE; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (const [a, b] of s.ringSegs) { const p = toPx(a), q = toPx(b); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
      ctx.stroke();
      ctx.restore();
    }
    if (s.ghost) trail(ctx, s.ghost, { color: "rgba(155, 125, 173, 0.9)", ghost: true });
    s.walkers.forEach((wk) => trail(ctx, wk.path, { color: wk.color || INK + "0.85)", dash: wk.dash }));
    s.circles.forEach((c) => circle(ctx, c));
    s.arrows.forEach((a) => arrow(ctx, a));
  }

  // ---------- the paw print and the walkers (HTML, so they can move smoothly) ----------
  function place(el, w, { instant = false } = {}) {
    const [px, py] = toPx(w);
    const half = el.offsetWidth / 2;
    const cx = Math.max(0, Math.min(s.size, px)), cy = Math.max(0, Math.min(s.size, py)); // pin to the edge when off the map
    el.classList.toggle("is-instant", instant || reducedMotion());
    el.style.transform = `translate(${(cx - half).toFixed(1)}px, ${(cy - half).toFixed(1)}px)`;
  }
  // Tokens waiting at the start, laid out beside it rather than stacked on it (opts.lineUp). Stacked, only the top
  // token showed and it hid the paw print (Toy 4.6's six racers), or it sat on Siggy's face (Toy 4.7's GD).
  // The grid starts just clear of what's already on the start: the paw print, and a face still standing there.
  // Of sixteen ways to lay it out (off a corner of the start, or beside it; three by two or two by three), it
  // takes one that stays on the map and keeps farthest from the goal (on a phone's small map a grid can reach
  // it). Display only: every walk still starts on the start, its trail is drawn from there, and the first step
  // moves each token to its real first stride. Returns spots in weight units, one per waiting token.
  // Philosophical: runners line up on a grid behind the start line, not on top of each other.
  function startingGrid(n, faceWidths) {
    const [px, py] = toPx(s.start);
    const at = s.surface.goal ?? s.surface.best ?? [0, 0], [gx, gy] = toPx(at);
    const hold = Math.max((paw.offsetWidth || 24) / 2, ...faceWidths.map((w) => w / 2 + 2));
    const tok = tokens[0]?.offsetWidth || 28, half = tok / 2;
    // a token is 28 px; on a phone's small map the grid packs a little tighter (they may just touch)
    const cell = Math.min(tok + 2, s.size / 8), first = hold + half, edge = half;
    const along = (side, i, count) => (side ? side * (first + cell * i) : (i - (count - 1) / 2) * cell);
    let best = null;
    for (const cols of [Math.min(n, 3), Math.ceil(n / 3)]) {
      const rows = Math.ceil(n / cols);
      for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const spots = Array.from({ length: n }, (_, k) => [px + along(sx, k % cols, cols), py + along(sy, Math.floor(k / cols), rows)]);
        const inside = spots.every(([cx, cy]) => cx >= edge && cx <= s.size - edge && cy >= edge && cy <= s.size - edge);
        const clear = Math.min(...spots.map(([cx, cy]) => Math.hypot(cx - gx, cy - gy)));
        const score = (inside ? 1e6 : 0) + clear;
        if (!best || score > best.score) best = { score, spots };
      }
    }
    return best.spots.map(toW);
  }

  function drawMarkers({ instant = false } = {}) {
    paw.hidden = !s.start;
    if (s.start) place(paw, s.start, { instant: true });
    if (goal) {
      const at = s.surface.goal ?? s.surface.best; // a bowl knows its bottom; other hills can say where the goal is
      goal.hidden = !at;
      if (at) place(goal, at, { instant: true });
    }
    const withFace = s.walkers.filter((wk) => !wk.token), withToken = s.walkers.filter((wk) => wk.token);
    while (faces.length < withFace.length) {
      const img = document.createElement("img");
      img.className = "ls__walker"; img.alt = ""; img.setAttribute("aria-hidden", "true");
      img.width = 120; img.height = 120;
      plot.append(img); faces.push(img);
    }
    faces.forEach((img, k) => {
      const wk = withFace[k];
      img.hidden = !wk;
      if (!wk) return;
      const src = wk.face || "/art/siggy-face-happy.webp";
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      img.classList.toggle("is-off", wk.status === "flew");
      place(img, wk.path[wk.path.length - 1], { instant });
    });
    while (tokens.length < withToken.length) {
      const el = document.createElement("span");
      el.className = "ls__token"; el.setAttribute("aria-hidden", "true");
      plot.append(el); tokens.push(el);
    }
    // which tokens are still waiting on the start, and where they wait (only with opts.lineUp)
    const [sx, sy] = s.start ? toPx(s.start) : [NaN, NaN];
    const atStart = (w) => { const [x, y] = toPx(w); return Math.hypot(x - sx, y - sy) < 1; };
    const waitIdx = s.lineUp && s.start && s.size ? withToken.map((wk, k) => (wk.path.length === 1 && atStart(wk.path[0]) ? k : -1)).filter((k) => k >= 0) : [];
    // a face still standing on the start (Toy 4.7's Siggy before a walk) pushes the grid out past her
    const faceWidths = withFace.map((wk, k) => (atStart(wk.path[wk.path.length - 1]) ? faces[k].offsetWidth : 0)).filter(Boolean);
    const spots = waitIdx.length ? startingGrid(waitIdx.length, faceWidths) : [];
    const waitAt = new Map(waitIdx.map((k, j) => [k, spots[j]]));
    tokens.forEach((el, k) => {
      const wk = withToken[k];
      el.hidden = !wk;
      if (!wk) return;
      if (el.textContent !== wk.token) el.textContent = wk.token;
      el.style.setProperty("--tok", wk.color || "#4a0873");
      el.classList.toggle("is-off", wk.status === "flew");
      el.classList.toggle("is-home", wk.status === "home");
      place(el, waitAt.get(k) ?? wk.path[wk.path.length - 1], { instant });
    });
  }

  // ---------- size ----------
  function resize() {
    const size = plot.clientWidth;
    if (!size) return false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (size === s.size && dpr === s.dpr) return false;
    s.size = size; s.dpr = dpr;
    for (const c of [heat, ink, fogCanvas]) { c.width = Math.round(size * dpr); c.height = Math.round(size * dpr); }
    s.fogFor = null;
    return true;
  }
  // axis words and end values follow the hill (Toy 2.6 swaps between four)
  const fmt = (n) => (n < 0 ? "\u2212" : "") + Math.abs(n);
  function labels() {
    const { labels: lb, window: { x, y } } = s.surface;
    const set = (sel, text) => { const e = root.querySelector(sel); if (e) e.textContent = text; };
    if (lb) { set("[data-ls-x]", lb.x); set("[data-ls-y]", lb.y); }
    set('[data-ls-tick="x0"]', fmt(x[0])); set('[data-ls-tick="x1"]', fmt(x[1]));
    set('[data-ls-tick="y0"]', fmt(y[0])); set('[data-ls-tick="y1"]', fmt(y[1]));
  }
  function redraw({ instant = false, hill = false } = {}) {
    if (!s.surface) return;
    if (hill) labels();
    const resized = resize();
    if (!s.size) return;
    if (resized || hill) drawHeat();
    drawInk();
    drawMarkers({ instant: instant || resized });
  }
  new ResizeObserver(() => redraw({ instant: true })).observe(plot);

  // ---------- input: a tap (finger or mouse) picks a start; a scroll doesn't ----------
  let down = null;
  plot.addEventListener("pointerdown", (e) => { if (e.button === 0) down = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
  plot.addEventListener("pointermove", (e) => { if (down && e.pointerId === down.id && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) down = null; });
  plot.addEventListener("pointercancel", () => { down = null; });
  plot.addEventListener("pointerup", (e) => {
    if (!down || e.pointerId !== down.id) return;
    down = null;
    const r = plot.getBoundingClientRect();
    opts.onPick?.(toW([e.clientX - r.left, e.clientY - r.top]));
  });
  root.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!k || !s.start) return;
    e.preventDefault();
    const { x: [x0, x1], y: [y0, y1] } = win(), f = e.shiftKey ? 0.1 : 0.025;
    const w = [Math.max(x0, Math.min(x1, s.start[0] + k[0] * f * (x1 - x0))), Math.max(y0, Math.min(y1, s.start[1] + k[1] * f * (y1 - y0)))];
    opts.onPick?.(w, { key: true });
  });

  return {
    toPx, toW,
    get size() { return s.size; },
    /** Update any of: surface, ring, gap, walkers, ghost, arrows, fog, start, circles, tint. Then redraw. */
    set(next = {}, { instant = false } = {}) {
      const surf = next.surface ?? s.surface;
      const hill = ("surface" in next && next.surface !== s.surface) || ("gap" in next && next.gap !== s.gap)
        || ("tint" in next && next.tint !== s.tint)
        || ("ring" in next && next.ring !== s.ring && surf && !surf.quadratic); // a traced ring is part of the hill's picture
      Object.assign(s, next);
      if (hill) s.fogFor = null;
      redraw({ instant: instant || hill, hill });
    },
    redraw,
  };
}
