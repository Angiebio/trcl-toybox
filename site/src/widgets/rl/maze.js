// widgets/rl/maze.js · draws a maze and what Siggy believes about it: every square split into four
// triangles (one per move, coloured by how good that move looks), an arrow for her favorite move,
// the route she'd take now, and where she's been this trip.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: unreachable squares hatched; arrowheads)
//
// Practical: const maze = createMaze(svg, world, { icons });
//   maze.draw({ Q, at, trail, route, show, scale })
//     Q       grid.js's table (Q[s * 4 + a]); null draws an empty board
//     at      Siggy's square; trail: the squares of this trip so far
//     route   trips.js route() result, or null; drawn as a green dashed line
//     show    { q: triangles, arrows, route } (each defaults to true)
//     scale   the value that paints a triangle fully (the biggest treat, 10)
// `out` (an option to createMaze) is a set of floor squares she can never reach (cut off behind an
// ending); they're hatched and get no triangles, so nobody waits for them to light up.
// The board's skeleton (squares, walls, things) is drawn once; only the live layers repaint, so
// fast-forwarding thousands of moves a second stays smooth. Triangles: warm for a move she
// expects treats from, cool for one she expects the vacuum from, none for "no idea yet". An arrow
// appears only where one move looks strictly best, so a square with ties says "undecided" honestly.
//
// Philosophical: the board is the world; the colours are her mind. Q-values are guesses, not
// facts about the maze, so they're drawn like pencil shading over the ink of the walls.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (parent) parent.append(e);
  return e;
};
export const CELL = 60;
const WARM = [245, 132, 31], COOL = [155, 125, 173];
const TIP = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up, right, down, left

export function createMaze(svg, world, { icons = {}, labels = {}, out = new Set() } = {}) {
  if (!svg || svg.namespaceURI !== NS) throw new Error("maze.js: createMaze needs an <svg>");
  const { w, h, cells } = world;
  svg.setAttribute("viewBox", `0 0 ${w * CELL} ${h * CELL}`);
  svg.replaceChildren();
  const xy = (s) => [(s % w) * CELL, Math.floor(s / w) * CELL];
  const mid = (s) => { const [x, y] = xy(s); return [x + CELL / 2, y + CELL / 2]; };

  // ---------- the skeleton, drawn once ----------
  const defs = el("defs", {}, svg);
  const hatch = el("pattern", { id: "rl-hatch", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)", class: "rl-mz-hatch" }, defs);
  el("rect", { width: 10, height: 10, fill: "#fff" }, hatch);
  el("line", { x1: 0, y1: 0, x2: 0, y2: 10 }, hatch);
  const base = el("g", { class: "rl-mz-base" }, svg);
  cells.forEach((c, s) => {
    const [x, y] = xy(s);
    el("rect", { x, y, width: CELL, height: CELL, class: c === "#" ? "rl-mz-wall" : out.has(s) ? "rl-mz-out" : "rl-mz-floor", ...(out.has(s) && c !== "#" ? { fill: "url(#rl-hatch)" } : {}) }, base);
  });
  const qLayer = el("g", { class: "rl-mz-q" }, svg);
  const tris = cells.map((c, s) => {
    if ((c !== "." && c !== "S") || out.has(s)) return null;
    const [x, y] = xy(s), [cx, cy] = mid(s);
    const corners = [[x, y], [x + CELL, y], [x + CELL, y + CELL], [x, y + CELL]];
    // triangle a joins the centre to the edge in direction a
    return [0, 1, 2, 3].map((a) => {
      const p = corners[a], q = corners[(a + 1) % 4];
      return el("polygon", { points: `${cx},${cy} ${p[0]},${p[1]} ${q[0]},${q[1]}`, class: "rl-mz-tri" }, qLayer);
    });
  });
  const grid = el("g", { class: "rl-mz-grid" }, svg);
  for (let i = 0; i <= w; i++) el("line", { x1: i * CELL, x2: i * CELL, y1: 0, y2: h * CELL }, grid);
  for (let j = 0; j <= h; j++) el("line", { y1: j * CELL, y2: j * CELL, x1: 0, x2: w * CELL }, grid);
  const things = el("g", { class: "rl-mz-things" }, svg);
  cells.forEach((c, s) => {
    const [x, y] = xy(s);
    if (icons[c]) el("image", { href: icons[c], x: x + 6, y: y + 6, width: CELL - 12, height: CELL - 12 }, things);
    if (labels[c]) el("text", { x: x + CELL - 4, y: y + CELL - 4, "text-anchor": "end", class: "rl-mz-pay" }, things).textContent = labels[c];
  });
  const arrows = el("g", { class: "rl-mz-arrows" }, svg);
  const routeLine = el("polyline", { class: "rl-mz-route", points: "" }, svg);
  const trailLine = el("polyline", { class: "rl-mz-trail", points: "" }, svg);
  const siggy = el("image", { href: icons.siggy || "", width: CELL - 10, height: CELL - 10, class: "rl-mz-siggy" }, svg);

  const tint = (v, scale) => {
    if (Math.abs(v) < 1e-6) return "transparent";
    const k = Math.min(1, Math.abs(v) / scale);
    const [r, g, b] = v > 0 ? WARM : COOL;
    return `rgba(${r},${g},${b},${(0.12 + 0.78 * k).toFixed(3)})`;
  };

  function draw({ Q = null, at = world.start, trail = [], route = null, show = {}, scale = 10 }) {
    const sh = { q: true, arrows: true, route: true, ...show };
    arrows.replaceChildren();
    tris.forEach((tri, s) => {
      if (!tri) return;
      const v = [0, 1, 2, 3].map((a) => (Q ? Q[s * 4 + a] : 0));
      tri.forEach((p, a) => p.setAttribute("fill", sh.q ? tint(v[a], scale) : "transparent"));
      if (!sh.arrows || !Q) return;
      const top = Math.max(...v);
      const bests = [0, 1, 2, 3].filter((a) => v[a] >= top - 1e-9);
      if (bests.length !== 1) return;
      // a shaft and a chevron head, so up and down (left and right) never look alike
      const a = bests[0], [cx, cy] = mid(s), L = CELL * 0.3, H = CELL * 0.13;
      const [dx, dy] = TIP[a], tx = cx + dx * L, ty = cy + dy * L;
      const d = `M${cx - dx * L * 0.6} ${cy - dy * L * 0.6} L${tx} ${ty} M${tx - dx * H - dy * H} ${ty - dy * H + dx * H} L${tx} ${ty} L${tx - dx * H + dy * H} ${ty - dy * H - dx * H}`;
      el("path", { d, class: `rl-mz-arrow${top < 0 ? " is-bad" : ""}` }, arrows);
    });
    const pts = (path) => path.map((s) => mid(s).map((v) => v.toFixed(1)).join(",")).join(" ");
    routeLine.setAttribute("points", sh.route && route ? pts(route.path) : "");
    routeLine.classList.toggle("is-loop", Boolean(route && route.end === "loop"));
    trailLine.setAttribute("points", trail.length > 1 ? pts(trail) : "");
    const [x, y] = xy(at);
    siggy.setAttribute("x", String(x + 5));
    siggy.setAttribute("y", String(y + 5));
  }
  return { draw, mid };
}
