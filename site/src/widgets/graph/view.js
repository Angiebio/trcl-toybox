// view.js · the graph widget's drawing: a calculation as a relay of tiny steps, as an SVG.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (batch 2): a step missing from the blame map shows no number (Toy 2.5's homework covers four steps).
//   Its siblings: ladder.js (a deep stack's signal, Toys 4.2 and 4.5) and errchart.js (Toy 2.5's valley).
//
// Practical: createGraph(svg, opts) draws one graph from graph.js; draw(state) paints numbers.
//   opts   graph    graph.js steps, in order
//          look     { [id]: { name, note, at: [col, row], side, atN, sideN } } how each step is
//                   drawn: its friendly name, a small formula, where it sits on a grid, and which
//                   side its words go ("up", "down", "left", "right"). atN/sideN are for phones.
//          wide     { w, h, col, row, x0, y0, r } the grid in viewBox units (narrow: the same, for
//                   phones; the widget switches by its own width, at narrowAt)
//          end      the step whose blame starts at 1 (the ouch)
//          blameFmt   how to print it (default fmtSigned, 3 decimals; Toy 2.5 prints 4 significant digits)
//          localFmt   how to print an arrow's slope (default 2 decimals; Toy 4.5 matches its 4-figure road lines)
//          blameWord  what to call it on screen ("blame" for an ouch; a graph that ends somewhere
//                   else, like Toy 2.1's urge, can say "slope")
//          onPick(id, how)  a step was tapped or chosen with Enter/Space
//   state  { run, blame, show: { blame, local }, picked, moved, path }
//          run      graph.js run()        values on every step, local slopes on every edge
//          blame    graph.js blame()      blame on every step (shown when show.blame)
//          moved    feel().moved          how far each step moved after a nudge (orange tags)
//          path     [ids] or [[ids], ...]  roads to light up (the relay line under the graph)
//   sweep()  reveals the blame step by step from the end backward (instant under reduced motion)
// Later toys reuse it: 2.5 gradient checking (feel vs blame), 4.2 the fading signal (a long chain
// of S-bends), 4.5 skip connections (two roads, one of them a shortcut).
//
// Philosophical: the chain rule is usually a line of symbols. Here it's a relay you can watch: a
// nudge runs forward through the steps that come after it, and blame runs back the same way,
// each runner multiplying by the one thing it knows, its own slope.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
export const fmt = (v, d = 2) => (Object.is(v, -0) ? 0 : v) < 0 ? "\u2212" + Math.abs(v).toFixed(d) : Math.abs(v).toFixed(d);
// Signed, and never a fake zero: a tiny blame like 0.000091 keeps enough digits to show it isn't 0,
// so "exactly zero" on screen only ever means exactly zero.
export const fmtSigned = (v, d = 3) => {
  if (v === 0) return (0).toFixed(d);
  const a = Math.abs(v);
  const dd = a < 0.5 * 10 ** -d ? Math.min(10, Math.ceil(-Math.log10(a)) + 1) : d;
  return (v > 0 ? "+" : "\u2212") + a.toFixed(dd);
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function createGraph(svg, opts) {
  const { graph, look = {}, end, onPick = () => {}, narrowAt = 520, blameWord = "blame", blameFmt = fmtSigned, localFmt = null } = opts;
  const WIDE = { w: 560, h: 280, col: 112, row: 120, x0: 52, y0: 92, r: 24, lh: 16 };
  const shapes = { wide: { ...WIDE, ...opts.wide }, narrow: opts.narrow ? { ...WIDE, ...opts.narrow } : null };
  svg.classList.add("gr");
  const ids = graph.map((n) => n.id);
  let shapeName = null, S = null, nodes = {}, edges = [], last = null, revealed = null;
  const timers = [];
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };

  function build(name) {
    shapeName = name;
    S = shapes[name];
    const narrow = name === "narrow";
    svg.setAttribute("viewBox", `0 0 ${S.w} ${S.h}`);
    svg.dataset.shape = name;
    svg.replaceChildren();
    const uid = `gr${Math.random().toString(36).slice(2, 7)}`;
    const defs = el("defs", {}, svg);
    const arrow = el("marker", { id: `${uid}-arr`, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0 0 L10 5 L0 10 z", class: "arrowhead" }, arrow);

    const P = {};
    for (const n of graph) {
      const lk = look[n.id] || {};
      const [c, rr] = (narrow && lk.atN) || lk.at || [0, 0];
      P[n.id] = { x: S.x0 + c * S.col, y: S.y0 + rr * S.row, side: (narrow && lk.sideN) || lk.side || "up" };
    }

    // edges first, so the steps sit on top of them
    const gE = el("g", { class: "gr-edges" }, svg);
    const gL = el("g", { class: "gr-locals" }, svg);
    edges = [];
    for (const n of graph) {
      if (n.op === "input") continue;
      n.args.forEach((a, k) => {
        const p = P[a], q = P[n.id];
        const twin = n.args.indexOf(a) !== k || n.args.lastIndexOf(a) !== k; // x·x: the same value twice
        const bend = twin ? (n.args.indexOf(a) === k ? -22 : 22) : 0;
        const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        const cx = (p.x + q.x) / 2 + nx * bend, cy = (p.y + q.y) / 2 + ny * bend;
        // trim both ends to the circles' edges, along the curve's end directions
        const trim = (fx, fy, tx, ty, by) => { const l = Math.hypot(tx - fx, ty - fy) || 1; return [fx + ((tx - fx) / l) * by, fy + ((ty - fy) / l) * by]; };
        const [ax, ay] = trim(p.x, p.y, cx, cy, S.r + 2), [bx, by] = trim(q.x, q.y, cx, cy, S.r + 6);
        const g = el("g", { class: "gr-edge", "data-from": a, "data-to": n.id }, gE);
        const d = `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
        el("path", { class: "wire", d, "marker-end": `url(#${uid}-arr)` }, g);
        const lx = 0.25 * ax + 0.5 * cx + 0.25 * bx, ly = 0.25 * ay + 0.5 * cy + 0.25 * by; // the curve's midpoint
        const tg = el("g", { class: "gr-local", transform: `translate(${lx.toFixed(1)} ${ly.toFixed(1)})` }, gL);
        const rect = el("rect", { y: -9.5, height: 19, rx: 3 }, tg);
        const text = el("text", { y: 4.5, "text-anchor": "middle" }, tg);
        edges.push({ from: a, to: n.id, k, g, tg, rect, text });
      });
    }

    const gN = el("g", { class: "gr-nodes" }, svg);
    nodes = {};
    for (const n of graph) {
      const { x, y, side } = P[n.id];
      const lk = look[n.id] || {};
      const g = el("g", { class: `gr-node ${n.op === "input" ? "input" : "op"}${n.id === end ? " end" : ""}`, "data-id": n.id, tabindex: "0", role: "button" }, gN);
      el("circle", { class: "body", cx: x, cy: y, r: S.r }, g);
      el("circle", { class: "ring", cx: x, cy: y, r: S.r + 5 }, g);
      const val = el("text", { class: "val", x, y: y + 5, "text-anchor": "middle" }, g);
      // the words: name, small formula, blame, as a block on one side of the circle
      const lines = [lk.name || n.id, lk.note || "", ""];
      const { lh } = S;
      let tx = x, anchor = "middle", ys;
      if (side === "up") ys = [y - S.r - 8 - 2 * lh, y - S.r - 8 - lh, y - S.r - 8];
      else if (side === "down") ys = [y + S.r + 16, y + S.r + 16 + lh, y + S.r + 16 + 2 * lh];
      else {
        tx = side === "right" ? x + S.r + 9 : x - S.r - 9;
        anchor = side === "right" ? "start" : "end";
        ys = [y - lh + 5, y + 5, y + lh + 5];
      }
      const [name, note, blame] = ["name", "note", "blame"].map((cls, i) => {
        const t = el("text", { class: cls, x: tx, y: ys[i], "text-anchor": anchor }, g);
        t.textContent = lines[i];
        return t;
      });
      // A nudge's ripple: a pill on the side of the circle away from its words (below when the
      // words are above); on phones, where words sit beside the circles, a fourth line of them.
      const asLine = narrow && (side === "left" || side === "right");
      const tag = asLine
        ? el("g", { class: "moved as-line" }, g)
        : el("g", { class: "moved", transform: `translate(${x} ${side === "down" ? y - S.r - 13 : y + S.r + 13})` }, g);
      const tagRect = el("rect", { y: -10, height: 20, rx: 10 }, tag);
      const tagText = asLine
        ? el("text", { x: tx, y: ys[2] + lh, "text-anchor": anchor }, tag)
        : el("text", { y: 4.5, "text-anchor": "middle" }, tag);
      if (asLine) tagRect.style.display = "none";
      g.addEventListener("click", () => onPick(n.id, "pointer"));
      g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); onPick(n.id, "key"); } });
      // on phones the ripple line takes the blame line's place while there's no blame to show
      const lineYs = asLine ? [ys[2], ys[2] + lh] : null;
      nodes[n.id] = { g, val, name, note, blame, tag, tagRect, tagText, lk, lineYs };
    }
  }

  function draw(state) {
    last = state;
    const { run, blame = null, show = {}, picked = null, moved = null, path = null } = state;
    // one road ([ids]) or several ([[ids], [ids]]): light every step and arrow on any of them
    const paths = !path ? [] : Array.isArray(path[0]) ? path : [path];
    const onPath = new Set(paths.flat());
    const onEdge = (a, b) => paths.some((p) => p.some((id, i) => id === a && p[i + 1] === b));
    for (const n of graph) {
      const N = nodes[n.id];
      const v = run.value[n.id];
      N.val.textContent = fmt(v, Math.abs(v) >= 10 ? 1 : 2);
      // a step with no number in the map shows none (Toy 2.5: Siggy did homework on four steps, not all)
      const showB = show.blame && blame && blame[n.id] != null && (!revealed || revealed.has(n.id));
      N.blame.textContent = showB ? `${blameWord} ${blameFmt(blame[n.id])}` : "";
      N.g.classList.toggle("picked", picked === n.id);
      N.g.classList.toggle("on-path", onPath.has(n.id));
      const dv = moved ? moved[n.id] : 0;
      const felt = moved && Math.abs(dv) > 1e-12;
      N.g.classList.toggle("felt", Boolean(felt));
      N.tag.style.display = felt ? "" : "none";
      if (felt) {
        const t0 = fmtSigned(dv, Math.abs(dv) < 0.001 ? 5 : Math.abs(dv) < 0.01 ? 4 : 3);
        const t = N.tag.classList.contains("as-line") ? `moved ${t0}` : t0;
        N.tagText.textContent = t;
        if (N.lineYs) N.tagText.setAttribute("y", showB ? N.lineYs[1] : N.lineYs[0]);
        const w = 7 * t.length + 12;
        N.tagRect.setAttribute("x", (-w / 2).toFixed(1));
        N.tagRect.setAttribute("width", w.toFixed(1));
      }
      N.g.setAttribute("aria-label", `${N.lk.name || n.id}${N.lk.note ? ` (${N.lk.note})` : ""}: ${fmt(v, 3)}` +
        (showB ? `, ${blameWord} ${blameFmt(blame[n.id])}` : "") + (felt ? `, moved ${fmtSigned(dv, 5)}` : ""));
    }
    for (const e of edges) {
      const lv = run.local[e.to][e.k];
      const shown = show.local && (!revealed || revealed.has(e.to));
      e.tg.style.display = shown ? "" : "none";
      e.g.classList.toggle("on-path", onEdge(e.from, e.to));
      if (shown) {
        const t = `\u00d7${localFmt ? localFmt(lv) : fmt(lv, Math.abs(lv) >= 10 ? 1 : 2)}`;
        e.text.textContent = t;
        const w = 7.2 * t.length + 10;
        e.rect.setAttribute("x", (-w / 2).toFixed(1));
        e.rect.setAttribute("width", w.toFixed(1));
      }
    }
  }

  // Reveal the blame from the end backward, one step at a time, the order backprop works in.
  function sweep(done) {
    clearTimers();
    if (reduced() || !last) { revealed = null; if (last) draw(last); done?.(); return; }
    const order = [...ids].reverse(); // the graph is in order, so reversed is the way blame flows
    revealed = new Set();
    draw(last);
    order.forEach((id, i) => {
      timers.push(setTimeout(() => {
        revealed.add(id);
        if (i === order.length - 1) revealed = null;
        draw(last);
        if (i === order.length - 1) done?.();
      }, 120 + i * 300));
    });
  }
  function settle() { clearTimers(); revealed = null; if (last) draw(last); }

  const want = () => (shapes.narrow && (svg.parentElement?.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  build(want());
  if (shapes.narrow && typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s === shapeName) return;
      const keep = document.activeElement?.closest?.("[data-id]")?.dataset.id;
      build(s);
      if (last) draw(last);
      if (keep) svg.querySelector(`[data-id="${keep}"]`)?.focus();
    }).observe(svg.parentElement);
  }
  return { draw, sweep, settle, get shape() { return shapeName; } };
}
