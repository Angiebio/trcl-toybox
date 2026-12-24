// widgets/graphnet/view.js · the friendship map: members as shapes, friendships as lines, a number
// inside each member, and whatever the toy wants marked around it.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Practical: createGraphView(root, options) builds an SVG once (members never move; the layout is
// hand-placed or precomputed in the toy's world.js and tested for collisions) and redraws on
// draw(state):
//   options: { nodes: [{ name, x, y, label?: "below"|"above"|"left"|"right"|"none" }],
//              size: [w, h], shape: "cat"|"dot", r, hit, numPill, ariaLabel, onPick(i), describe(i, state) }
//   state:   { edges: [[a, b]], text: [], level: [0..1] (a fill rising from the bottom),
//              tint: [{ side: "a"|"b", strength: 0..1 } | null] (a signed fill), ring: [bool],
//              badge: [string|null] (a small tag at the top right), cls: [string], picked,
//              selected, dashed: [bool] (a dashed outline), edgeCls: { "a-b": "cls" } }
//   pulse(messages)  little dots run along friendships ([[from, to], ...]); skipped when the
//                    reader asks for reduced motion, and never the only sign that anything moved.
// Members are focusable buttons with a roving tab stop: Tab reaches the map once, the arrow keys
// move to the nearest member in that direction, Enter or Space picks. Each member's spoken label
// comes from options.describe(i, state), so a screen reader hears the number, not just a shape.
//
// Philosophical: a graph drawing is a promise that nothing is hidden behind anything else. Every
// member keeps a finger-sized target, every name keeps its own patch of paper, and the toy's
// tests hold the layout to that.

const NS = "http://www.w3.org/2000/svg";
let uid = 0;
function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
}
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A cat's head of radius r centered on (0, 0): a circle with two ears, as one outline. */
export function catHead(r) {
  const P = (deg) => { const a = (deg * Math.PI) / 180; return [r * Math.cos(a), r * Math.sin(a)]; };
  const [ax, ay] = P(-20), [bx, by] = P(-160), [cx, cy] = P(-110), [dx, dy] = P(-70);
  const tip = 1.36 * r, side = 0.8 * r;
  return `M${f1(ax)} ${f1(ay)}A${r} ${r} 0 1 1 ${f1(bx)} ${f1(by)}L${f1(-side)} ${f1(-tip)}L${f1(cx)} ${f1(cy)}`
    + `A${r} ${r} 0 0 1 ${f1(dx)} ${f1(dy)}L${f1(side)} ${f1(-tip)}Z`;
}
/** How far a shape reaches above its center (a cat's ears stick up). */
export const topOf = (shape, r) => (shape === "cat" ? 1.36 * r : r);

/** Where a member's name sits, as the text's anchor point and its box (for collision tests). */
export function labelBox(node, { r, shape, charW = 7.1, lineH = 13 }) {
  const w = node.name.length * charW + 4, side = node.label || "below";
  if (side === "none") return null;
  if (side === "above") { const y = node.y - topOf(shape, r) - 4; return { x: node.x - w / 2, y: y - lineH, w, h: lineH, tx: node.x, ty: y - 3, anchor: "middle" }; }
  if (side === "left") return { x: node.x - r - 4 - w, y: node.y - lineH / 2, w, h: lineH, tx: node.x - r - 5, ty: node.y + 4.5, anchor: "end" };
  if (side === "right") return { x: node.x + r + 4, y: node.y - lineH / 2, w, h: lineH, tx: node.x + r + 5, ty: node.y + 4.5, anchor: "start" };
  return { x: node.x - w / 2, y: node.y + r + 2, w, h: lineH, tx: node.x, ty: node.y + r + 12.5, anchor: "middle" };
}

export function createGraphView(root, options) {
  if (!root) throw new Error("graphnet: createGraphView needs a root element");
  const o = { shape: "cat", r: 17, hit: 25, numPill: true, ariaLabel: "A friendship map", describe: (i) => options.nodes[i].name, ...options };
  if (!Array.isArray(o.nodes) || !o.size) throw new Error("graphnet: createGraphView needs nodes and size");
  const [W, H] = o.size, id = `gn${++uid}`;
  root.classList.add("gn");
  root.replaceChildren();
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "gn__svg", role: "group", "aria-label": o.ariaLabel }, root);
  const defs = el("defs", {}, svg);
  const clip = el("clipPath", { id: `${id}-clip`, clipPathUnits: "userSpaceOnUse" }, defs);
  const outline = o.shape === "cat" ? catHead(o.r) : null;
  if (outline) el("path", { d: outline }, clip); else el("circle", { r: o.r }, clip);
  const gEdges = el("g", { class: "gn__edges", "aria-hidden": "true" }, svg);
  const gPulse = el("g", { class: "gn__pulse", "aria-hidden": "true" }, svg);
  const gNodes = el("g", { class: "gn__nodes" }, svg);
  const gLabels = el("g", { class: "gn__labels", "aria-hidden": "true" }, svg);
  const top = topOf(o.shape, o.r), span = top + o.r;

  // members: built once, updated on every draw
  const parts = o.nodes.map((n, i) => {
    const g = el("g", { class: "gn-node", transform: `translate(${f1(n.x)} ${f1(n.y)})`, role: "button", tabindex: i === 0 ? 0 : -1, "data-node": i }, gNodes);
    el("circle", { r: o.hit, class: "gn-hit" }, g);
    // the ring sits a little high on a cat, so it goes round the ears rather than through them
    el("circle", { r: o.shape === "cat" ? top + 3 : o.r + 6, cy: o.shape === "cat" ? -3 : 0, class: "gn-ring" }, g);
    el("circle", { r: o.r + 10, class: "gn-focus" }, g);
    const bg = outline ? el("path", { d: outline, class: "gn-bg" }, g) : el("circle", { r: o.r, class: "gn-bg" }, g);
    const level = el("rect", { x: -o.r - 2, width: 2 * o.r + 4, y: o.r, height: 0, class: "gn-level", "clip-path": `url(#${id}-clip)` }, g);
    const tint = el("circle", { r: o.r, class: "gn-tint", "clip-path": `url(#${id}-clip)` }, g);
    const line = outline ? el("path", { d: outline, class: "gn-line" }, g) : el("circle", { r: o.r, class: "gn-line" }, g);
    // a small white slip behind the number, so it reads over any fill (a halo smeared at the fill's edge)
    const pill = o.numPill ? el("rect", { class: "gn-numbg", rx: 2.5, y: -5.5, height: 13, x: 0, width: 0 }, g) : null;
    const text = el("text", { y: o.shape === "cat" ? 4.5 : 4, class: `gn-num${o.numPill ? " on-pill" : ""}`, "text-anchor": "middle" }, g);
    // the tag sits just off the right ear (on a cat) or the top right (on a dot), clear of the number
    const badgeG = el("g", { class: "gn-badge", transform: o.shape === "cat" ? `translate(${f1(o.r + 4)} ${f1(-o.r + 1)})` : `translate(${f1(o.r * 0.8)} ${f1(-o.r * 0.8)})` }, g);
    el("circle", { r: 8.5 }, badgeG);
    const badge = el("text", { y: 3.8, "text-anchor": "middle" }, badgeG);
    const lb = labelBox(n, o);
    const name = lb ? el("text", { x: f1(lb.tx), y: f1(lb.ty), "text-anchor": lb.anchor, class: "gn-name" }, gLabels) : null;
    if (name) name.textContent = n.name;
    return { g, bg, level, tint, line, pill, text, badgeG, badge, name };
  });

  // picking, by pointer or keyboard
  let focusIdx = 0, last = null;
  const setFocusable = (i) => { parts.forEach((p, k) => p.g.setAttribute("tabindex", k === i ? "0" : "-1")); focusIdx = i; };
  svg.addEventListener("click", (e) => {
    const g = e.target.closest?.("[data-node]");
    if (!g) return;
    const i = Number(g.dataset.node);
    setFocusable(i);
    o.onPick?.(i);
  });
  svg.addEventListener("keydown", (e) => {
    const g = e.target.closest?.("[data-node]");
    if (!g) return;
    const i = Number(g.dataset.node);
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); o.onPick?.(i); return; }
    const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (e.key === "Home" || e.key === "End") { e.preventDefault(); const j = e.key === "Home" ? 0 : o.nodes.length - 1; setFocusable(j); parts[j].g.focus(); return; }
    if (!dir) return;
    e.preventDefault();
    const j = nearestInDirection(o.nodes, i, dir);
    if (j >= 0) { setFocusable(j); parts[j].g.focus(); }
  });

  function draw(state) {
    last = state;
    const { edges = [], text = [], level = null, tint = null, ring = [], badge = [], cls = [], picked = -1, selected = -1, dashed = [], edgeCls = {} } = state;
    gEdges.replaceChildren();
    for (const [a, b] of edges) {
      const A = o.nodes[a], B = o.nodes[b], k = a < b ? `${a}-${b}` : `${b}-${a}`;
      el("line", { x1: f1(A.x), y1: f1(A.y), x2: f1(B.x), y2: f1(B.y), class: `gn-edge ${edgeCls[k] || ""}`.trim(), "data-edge": k }, gEdges);
    }
    parts.forEach((p, i) => {
      p.g.setAttribute("class", ["gn-node", cls[i], i === picked ? "is-picked" : "", i === selected ? "is-selected" : "", ring[i] ? "is-ringed" : "", dashed[i] ? "is-dashed" : ""].filter(Boolean).join(" "));
      p.g.setAttribute("aria-pressed", String(i === picked));
      p.g.setAttribute("aria-label", o.describe(i, state));
      const lv = level ? Math.max(0, Math.min(1, level[i] ?? 0)) : 0;
      p.level.setAttribute("y", f1(o.r - lv * span));
      p.level.setAttribute("height", f1(lv * span + 2));
      const t = tint ? tint[i] : null;
      p.tint.setAttribute("class", `gn-tint${t ? ` side-${t.side}` : ""}`);
      p.tint.style.opacity = t ? String(Math.max(0, Math.min(1, t.strength))) : "0";
      p.text.textContent = text[i] ?? "";
      if (p.pill) {
        const w = (text[i] ?? "").length * 6.3 + 5;
        p.pill.setAttribute("x", f1(-w / 2));
        p.pill.setAttribute("width", f1(text[i] ? w : 0));
      }
      const b = badge[i];
      p.badgeG.style.display = b == null || b === "" ? "none" : "";
      p.badge.textContent = b ?? "";
      if (p.name) p.name.setAttribute("class", `gn-name${i === picked ? " is-picked" : ""}`);
    });
    // the map's one tab stop follows the picked member, unless the reader is moving around it now
    if (picked >= 0 && !svg.contains(document.activeElement)) setFocusable(picked);
  }

  /** Little dots run from each sender to each receiver: decoration for a round already counted. */
  function pulse(messages, ms = 520) {
    gPulse.replaceChildren();
    if (reducedMotion() || !messages.length) return;
    for (const [from, to] of messages) {
      const A = o.nodes[from], B = o.nodes[to];
      const dot = el("circle", { r: 3.6, class: "gn-msg" }, gPulse);
      if (typeof dot.animate !== "function") { dot.remove(); continue; }
      const run = dot.animate([{ transform: `translate(${A.x}px, ${A.y}px)`, opacity: 0.95 }, { transform: `translate(${B.x}px, ${B.y}px)`, opacity: 0.35 }], { duration: ms, easing: "ease-in-out" });
      run.onfinish = () => dot.remove();
    }
  }

  return { draw, pulse, redraw() { if (last) draw(last); }, focus(i) { setFocusable(i); parts[i].g.focus(); }, get size() { return [W, H]; } };
}

/** The member nearest to i in a direction (within 60 degrees of it), or -1. */
export function nearestInDirection(nodes, i, [dx, dy]) {
  let best = -1, score = Infinity;
  nodes.forEach((n, j) => {
    if (j === i) return;
    const vx = n.x - nodes[i].x, vy = n.y - nodes[i].y, d = Math.hypot(vx, vy);
    const along = (vx * dx + vy * dy) / d;              // cosine of the angle off the arrow
    if (along < 0.5) return;                            // more than 60 degrees off: not that way
    const s = d * (2 - along);                           // near and straight ahead wins
    if (s < score) { score = s; best = j; }
  });
  return best;
}
