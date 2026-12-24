// view.js · the net widget's drawing: a small layered network as an SVG you can tap.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (batch 2: Toys 2.7 and 5.5): `hideValues` (layers whose circles stay unnumbered, for a crowded
//   column like Toy 5.5's eight helpers; screen readers still hear every value); a switched-off neuron
//   says so to screen readers, and draws no number, only its dashed rim and sand fill; lines and
//   neurons that aren't buttons are labelled images (role img), so their labels are allowed.
//
// Practical: createNet(svg, opts) draws nodes in columns and the edges between them, then
// draw(state) paints numbers onto them. It knows nothing about any one toy:
//   opts   sizes [3, 2, 1]; names (per layer, per node); w, h, pad, r (the wide shape's viewBox);
//          narrow (the same, for phones; used below narrowAt px of width); face (an image href
//          for the output node, Siggy); valueDigits, weightDigits; showMood (each neuron's mood
//          printed under it); blameLabel (the word before a neuron's blame); weightT, gradT (where along a
//          line its labels sit, per layer or one for all); gradOffset (blame tags beside their
//          line instead of on it, per layer); gradBelow (blame tag right under the pull tag, one
//          two-line label near the line's start); tagOffset (labels lifted above their lines, per
//          layer, for lines that converge); all of those can differ in the narrow shape;
//          pickable(pick) and onPick(pick, how) for taps and keys.
//   state  { layers, run, back, stage, picked, off, show }
//          layers  [{ pull, mood, bend }]  (forward.js's shape)
//          run     forward(layers, x)       (values on nodes)
//          back    backward(layers, x, y)   (blame on nodes and edges; optional)
//          stage   how far the blame has walked back: 0 none; 1 the output's total; 2 the
//                  last layer's pulls; 3 the layer before's totals; 4 its pulls; and so on
//          picked  { kind: "edge", l, j, i } | { kind: "node", l, j } | null
//          off     Set of "l:j" node keys drawn switched off (for a dropout toy)
//          show    { weights: true, grads: true } which edge labels to print
//   pulse()  lights the forward pass layer by layer (instant under reduced motion)
//   sweep(n) walks the blame back to stage n, one stage at a time (instant under reduced motion)
//   createEditor(el) is a one-slider panel for whatever was picked (a pull, a mood, a clue).
// Colours follow Toy 1.1: orange edges pull toward lighting up, lilac edges hold back, and
// thickness is how hard. Blame is green and dashed, like Toy 1.1's slope line, because blame
// IS a slope: how far the ouch moves per nudge.
//
// Philosophical: a network diagram is usually a picture of a network. This one is the network:
// every line is a number you can grab, and every glow is a number on screen beside it. If a
// learner can't trust what lights up, nothing else on the page matters.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
export const fmt = (v, d = 2) => (v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(d);
export const fmtSigned = (v, d = 3) => (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(d);
// An S's answer never reaches 0 or 1, so it's never printed as if it had: 0.9999 shows as ">0.99".
export function fmtScore(a, d = 2) {
  const t = 10 ** -d;
  if (a < 1 && a >= 1 - t / 2) return `>${(1 - t).toFixed(d)}`;
  if (a > 0 && a < t / 2) return `<${t.toFixed(d)}`;
  return fmt(a, d);
}
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const key = (p) => (p ? (p.kind === "edge" ? `e${p.l}:${p.j}:${p.i}` : `n${p.l}:${p.j}`) : "");

export function createNet(svg, opts) {
  const {
    sizes, names = [], face = null, valueDigits = 2, weightDigits = 1,
    showMood = false, blameLabel = "blame", hideValues = [],
    pickable = () => true, onPick = () => {},
    narrow = null, narrowAt = 480,
  } = opts;
  if (!Array.isArray(sizes) || sizes.length < 2) throw new Error("net view: sizes needs at least two layers");
  const L = sizes.length - 1;
  svg.classList.add("net");
  // Two shapes of the same drawing: the wide one, and (if given) a narrow one for phones, with
  // the clue names above their circles instead of beside them, so the text stays big enough to
  // read on a 360-px screen. The widget picks by its own container's width.
  const WIDE = { w: 440, h: 300, r: 25, rOut: 31, pad: { l: 96, r: 44, t: 46, b: 30 }, maxGap: 96, weightT: 0.3, gradT: 0.7, gradOffset: 0, gradBelow: false, tagOffset: 0, inputNames: "left" };
  const shapes = { wide: { ...WIDE, ...opts }, narrow: narrow ? { ...WIDE, ...opts, inputNames: "above", ...narrow } : null };
  let shapeName = null, G = null, edges = [], nodes = [], pos = [];

  function build(name) {
    shapeName = name;
    G = shapes[name];
    const { w, h, r, rOut, pad, maxGap, weightT, gradT, gradOffset, gradBelow, tagOffset } = G;
    const per = (v, l) => (Array.isArray(v) ? v[l] : v); // a label setting for all layers, or one per layer
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.dataset.shape = name;
    svg.replaceChildren();

    // ---------- geometry: columns of nodes, centred in the frame ----------
    const colX = sizes.map((_, l) => pad.l + (l * (w - pad.l - pad.r)) / L);
    pos = sizes.map((n, l) => {
      const room = h - pad.t - pad.b;
      const gap = n > 1 ? Math.min(maxGap, room / (n - 1)) : 0;
      const top = pad.t + (room - gap * (n - 1)) / 2;
      return Array.from({ length: n }, (_, j) => [colX[l], top + j * gap]);
    });
    const rad = (l) => (l === L && face ? rOut : r);

    // ---------- defs: the halo's blur, the face's round clip ----------
    const defs = el("defs", {}, svg);
    const uid = `net${Math.random().toString(36).slice(2, 7)}`;
    const blur = el("filter", { id: `${uid}-glow`, x: "-60%", y: "-60%", width: "220%", height: "220%" }, defs);
    el("feGaussianBlur", { stdDeviation: "5" }, blur);
    if (face) {
      const cp = el("clipPath", { id: `${uid}-face` }, defs);
      pos[L].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: rOut - 3 }, cp));
    }

    // ---------- edges (wires below, then every label and knob above every wire) ----------
    const gEdges = el("g", { class: "net-edges" }, svg);
    const gLabels = el("g", { class: "net-labels" }, svg);
    edges = [];
    for (let l = 0; l < L; l++) {
      for (let j = 0; j < sizes[l + 1]; j++) {
        for (let i = 0; i < sizes[l]; i++) {
          const [x1, y1] = pos[l][i], [x2, y2] = pos[l + 1][j];
          const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
          const a = [x1 + ux * rad(l), y1 + uy * rad(l)], b = [x2 - ux * rad(l + 1), y2 - uy * rad(l + 1)];
          const pick = { kind: "edge", l, j, i };
          const g = el("g", { class: "edge", "data-key": key(pick) }, gEdges);
          const line = (cls) => el("line", { class: cls, x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, g);
          const wire = line("wire"), flow = line("flow"), grad = line("grad"), hit = line("hit");
          const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          // Lines cross in the middle, so a tap there is ambiguous. Each line also gets a knob
          // where its pull is written (near its start, where lines are still apart).
          const lg = el("g", { class: "edge-label", "data-knob": key(pick) }, gLabels);
          const tW = per(weightT, l);
          const [lx0, ly0] = at(tW);
          // Lines that meet at one neuron can have their labels set beside them (tagOffset), always
          // on the upper side of the line: for the top line that's open paper, for the lower one
          // it's the gap between the lines, and the space under the neuron stays free for its own
          // words. The knob stays on the line; its tap target follows the label.
          let kx = lx0, ky = ly0;
          const tOff = per(tagOffset, l);
          if (tOff) {
            const [nx, ny] = ux >= 0 ? [uy, -ux] : [-uy, ux]; // the normal that points up the page
            kx = lx0 + nx * tOff; ky = ly0 + ny * tOff;
          }
          const knob = el("circle", { class: "knob", cx: lx0, cy: ly0, r: 5.5 }, lg);
          const tag = (cls, t) => {
            const [tx, ty] = t === tW ? [kx, ky] : at(t);
            const tg = el("g", { class: `tag ${cls}`, transform: `translate(${tx.toFixed(1)} ${ty.toFixed(1)})` }, lg);
            return { g: tg, rect: el("rect", { y: -9, height: 18, rx: 3 }, tg), text: el("text", { y: 4.5, "text-anchor": "middle" }, tg) };
          };
          const wTag = tag("wtag", tW);
          const gTag = tag("gtag", per(gradT, l));
          // Short lines that meet at one neuron can't hold a pull and a blame end to end, so the
          // blame can sit beside its line, on the side away from the other line (gradOffset, per
          // layer, in viewBox units). Lines that cross are better left alone: near their ends
          // they're far apart already.
          const off = per(gradOffset, l);
          if (gradBelow) {
            // one two-line tag near the line's start: its pull on top, its blame just under it
            gTag.g.setAttribute("transform", `translate(${kx.toFixed(1)} ${(ky + 18).toFixed(1)})`);
          } else if (off && sizes[l] > 1) {
            const k = i === 0 ? 1 : 0, [ox, oy] = pos[l][k];
            const cross = (x2 - x1) * (oy - y1) - (y2 - y1) * (ox - x1);
            const nx = -uy, ny = ux, sgn = cross > 0 ? -1 : 1, gradOffset = off;
            const [gx, gy] = at(per(gradT, l));
            gTag.g.setAttribute("transform", `translate(${(gx + sgn * nx * gradOffset).toFixed(1)} ${(gy + sgn * ny * gradOffset).toFixed(1)})`);
          }
          const knobHit = el("circle", { class: "knob-hit", cx: kx, cy: ky, r: 16, "aria-hidden": "true" }, lg);
          const e = { pick, g, lg, wire, flow, grad, hit, knob, wTag, gTag };
          if (pickable(pick)) {
            wireUp(g, pick);
            knobHit.addEventListener("click", () => onPick(pick, "pointer"));
          } else {
            // not a button, but still labelled: an image role makes its label allowed (axe: aria-prohibited-attr)
            g.classList.add("fixed"); lg.classList.add("fixed"); g.setAttribute("role", "img");
          }
          edges.push(e);
        }
      }
    }

    // ---------- nodes ----------
    const gNodes = el("g", { class: "net-nodes" }, svg);
    nodes = pos.map((col, l) => col.map(([x, y], j) => {
      const pick = { kind: "node", l, j };
      const kind = l === 0 ? "input" : l === L ? "output" : "hidden";
      const g = el("g", { class: `node ${kind}`, "data-key": key(pick) }, gNodes);
      const R = rad(l);
      const halo = el("circle", { class: "halo", cx: x, cy: y, r: R + 8, filter: `url(#${uid}-glow)` }, g);
      const body = el("circle", { class: "body", cx: x, cy: y, r: R }, g);
      let img = null;
      if (kind === "output" && face) {
        img = el("image", { href: face, x: x - R, y: y - R, width: 2 * R, height: 2 * R, "clip-path": `url(#${uid}-face)`, preserveAspectRatio: "xMidYMid slice" }, g);
      }
      el("circle", { class: "rim", cx: x, cy: y, r: R }, g);
      // the value: inside the node, or under Siggy's face
      const val = kind === "output" && face
        ? el("text", { class: "val beside", x, y: y + R + 17, "text-anchor": "middle" }, g)
        : el("text", { class: "val", x, y: y + 5, "text-anchor": "middle" }, g);
      const nm = (names[l] || [])[j] ?? "";
      // Clue names sit left of their circles on wide screens. On phones they go above, except the
      // bottom clue's, which goes below: above it is where the lines out of it start crossing.
      const below = kind === "input" && G.inputNames !== "left" && col.length > 1 && j === col.length - 1;
      const name = kind === "input" && G.inputNames === "left"
        ? el("text", { class: "name", x: x - R - 9, y: y + 5, "text-anchor": "end" }, g)
        : below
          ? el("text", { class: "name", x, y: y + R + 17, "text-anchor": "middle" }, g)
          : el("text", { class: "name", x, y: y - R - (kind === "output" && face ? 9 : 8), "text-anchor": "middle" }, g);
      name.textContent = nm;
      // under a neuron: its mood (if shown), then its blame. Under Siggy's face her answer comes first.
      const under = kind === "output" && face ? y + R + 17 : y + R;
      const moodT = showMood && kind !== "input" ? el("text", { class: "mood", x, y: under + 16, "text-anchor": "middle" }, g) : null;
      const blame = el("text", { class: "blame", x, y: under + (moodT ? 32 : 16) + (kind === "output" && face && !moodT ? 1 : 0), "text-anchor": "middle" }, g);
      const n = { pick, g, halo, body, img, val, name, moodT, blame, kind, nm };
      if (pickable(pick)) wireUp(g, pick);
      else { g.classList.add("fixed"); g.setAttribute("role", "img"); }
      return n;
    }));
  }

  // Pick the shape by the drawing's own width, now and whenever it changes (a phone turned
  // sideways, a window resized). A rebuild keeps everything the learner set: it's only paint.
  const want = () => (shapes.narrow && (svg.parentElement?.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  build(want());
  if (shapes.narrow && typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s !== shapeName) {
        const keep = document.activeElement?.closest?.("[data-key]")?.dataset.key;
        build(s);
        if (last) draw(last);
        if (keep) svg.querySelector(`[data-key="${keep}"]`)?.focus();
      }
    }).observe(svg.parentElement);
  }

  // taps and keys: Enter or Space picks, the same as a tap
  function wireUp(g, pick) {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.addEventListener("click", () => onPick(pick, "pointer"));
    g.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); onPick(pick, "key"); }
    });
  }

  // ---------- painting ----------
  let last = null;
  let lit = Infinity; // layers at or below this index show their values (the forward pulse)
  let shownStage = null; // the backward sweep's current stage (null: follow state.stage)
  const timers = [];
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };

  function draw(state) {
    last = state;
    const { layers, run, back = null, picked = null, off = new Set(), show = {} } = state;
    const stage = shownStage ?? state.stage ?? 0;
    const showW = show.weights !== false, showG = show.grads !== false;
    const ans = run.answers;
    // blame stages, counted from the end: layer l's totals at 2(L-1-l)+1, its pulls one later
    const zShown = (l) => back && stage >= 2 * (L - 1 - l) + 1;
    const gShown = (l) => back && stage >= 2 * (L - 1 - l) + 2;
    let gMax = 1e-9;
    if (back) edges.forEach(({ pick: { l, j, i } }) => { if (gShown(l)) gMax = Math.max(gMax, Math.abs(back.blamePull[l][j][i])); });

    edges.forEach((e) => {
      const { l, j, i } = e.pick;
      const wv = layers[l].pull[j][i];
      const isOff = off.has(`${l}:${i}`) || off.has(`${l + 1}:${j}`);
      const isPicked = key(picked) === key(e.pick);
      // what this line adds right now (input × pull): the forward pass's dashes take its colour,
      // because a lilac line carrying a negative number adds, it doesn't hold back
      const adds = ans[l][i] * wv;
      e.g.classList.toggle("adds-neg", adds < 0);
      e.g.classList.toggle("adds-none", adds === 0);
      for (const g of [e.g, e.lg]) {
        g.classList.toggle("pos", wv > 0);
        g.classList.toggle("neg", wv < 0);
        g.classList.toggle("zero", wv === 0);
        g.classList.toggle("off", isOff);
        g.classList.toggle("dim", l >= lit);
        g.classList.toggle("picked", isPicked);
      }
      e.lg.classList.toggle("labelled", showW && (wv !== 0 || isPicked));
      e.wire.style.strokeWidth = (1.6 + (Math.min(Math.abs(wv), 6) / 6) * 7.4).toFixed(2);
      // a zero pull is already said by its dashed hairline; its label only shows when tapped
      setTag(e.wTag, showW && (wv !== 0 || isPicked) ? fmt(wv, weightDigits) : "");
      const gv = back && gShown(l) ? back.blamePull[l][j][i] : null;
      e.g.classList.toggle("has-grad", gv !== null && showG);
      e.grad.style.strokeWidth = gv === null ? "0" : (1.4 + (Math.abs(gv) / gMax) * 5).toFixed(2);
      setTag(e.gTag, gv !== null && showG ? fmtSigned(gv) : "");
      e.g.setAttribute("aria-label", `pull from ${nodes[l][i].nm || `input ${i + 1}`} to ${nodes[l + 1][j].nm || `neuron ${j + 1}`}: ${fmt(wv, weightDigits)}` +
        (gv !== null ? `, blame ${fmtSigned(gv)}` : ""));
    });

    nodes.forEach((col, l) => col.forEach((n, j) => {
      const a = ans[l][j];
      const dim = l > lit;
      const isOff = off.has(`${l}:${j}`);
      const z = l > 0 ? run.totals[l - 1][j] : null;
      n.g.classList.toggle("dim", dim);
      n.g.classList.toggle("off", isOff);
      n.g.classList.toggle("on", l > 0 && z > 0 && !dim && !isOff);
      n.g.classList.toggle("neg", a < 0);
      n.g.classList.toggle("picked", key(picked) === key(n.pick));
      // the glow: how strongly this neuron (or clue) is speaking, 0 to 1
      const k = isOff || dim ? 0 : Math.max(0, Math.min(1, Math.abs(a)));
      n.halo.style.opacity = (k * (n.kind === "input" ? 0.4 : 0.85)).toFixed(3);
      n.body.style.setProperty("--k", k.toFixed(3));
      const bent = l > 0 && layers[l - 1].bend === "sigmoid";
      const quiet = hideValues.includes(l);
      n.val.textContent = quiet ? "" : dim ? (n.kind === "output" && face ? "" : "\u00b7") : isOff ? "off" : bent ? fmtScore(a, valueDigits) : fmt(a, valueDigits);
      if (n.moodT) n.moodT.textContent = dim ? "" : `mood ${fmt(layers[l - 1].mood[j], weightDigits)}`;
      const zb = back && l > 0 && zShown(l - 1) ? back.blameTotal[l - 1][j] : null;
      n.blame.textContent = zb === null || dim ? "" : `${blameLabel} ${fmtSigned(zb)}`;
      const what = l === 0 ? "clue" : l === L ? "answer" : "answer";
      n.g.setAttribute("aria-label", `${n.nm || (l === 0 ? `input ${j + 1}` : `neuron ${j + 1}`)}: ${isOff ? "switched off" : `${what} ${dim ? "not yet worked out" : fmt(a, valueDigits)}`}` +
        (l > 0 ? `, mood ${fmt(layers[l - 1].mood[j], 1)}` : "") + (zb !== null ? `, blame at its total ${fmtSigned(zb)}` : ""));
    }));
  }
  function setTag(t, text) {
    t.text.textContent = text;
    t.g.style.display = text ? "" : "none";
    if (!text) return;
    const wdt = 7.4 * text.length + 8;
    t.rect.setAttribute("x", (-wdt / 2).toFixed(1));
    t.rect.setAttribute("width", wdt.toFixed(1));
  }

  // Light the forward pass one layer at a time: clues, then helpers, then the answer.
  function pulse(done) {
    clearTimers();
    shownStage = null; // a forward pulse replaces any half-finished backward sweep
    if (!last) return;
    if (reduced()) { lit = Infinity; draw(last); done?.(); return; }
    lit = 0; draw(last);
    for (let l = 0; l < L; l++) {
      timers.push(setTimeout(() => {
        edges.forEach((e) => { if (e.pick.l === l) e.g.classList.add("flowing"); });
      }, l * 520 + 40));
      timers.push(setTimeout(() => {
        edges.forEach((e) => { if (e.pick.l === l) e.g.classList.remove("flowing"); });
        lit = l + 1 >= L ? Infinity : l + 1;
        draw(last);
        if (l === L - 1) done?.();
      }, (l + 1) * 520));
    }
  }
  // Walk the blame backward to stage n, one stage at a time.
  function sweep(n, done) {
    clearTimers();
    // a sweep replaces any half-finished forward pulse: everything forward is lit
    lit = Infinity;
    edges.forEach((e) => e.g.classList.remove("flowing"));
    if (!last) return;
    if (reduced()) { shownStage = null; draw(last); done?.(); return; }
    for (let s = 0; s <= n; s++) {
      timers.push(setTimeout(() => {
        shownStage = s === n ? null : s;
        draw(last);
        if (s === n) done?.();
      }, s * 380));
    }
  }
  // Stop any animation and show everything as it is now.
  function settle() { clearTimers(); lit = Infinity; shownStage = null; edges.forEach((e) => e.g.classList.remove("flowing")); if (last) draw(last); }

  return { draw, pulse, sweep, settle, get nodes() { return nodes; }, get edges() { return edges; }, get pos() { return pos; }, get shape() { return shapeName; }, get lit() { return lit; } };
}

// A one-slider panel for whatever the learner picked. The toy decides what a pick means
// (a pull, a mood, a clue) and passes the slider's range and what to do with a new value.
export function createEditor(root) {
  root.classList.add("net-editor");
  root.innerHTML = `<p class="net-editor__what"></p>
    <div class="row"><label></label><input type="range" /><output></output></div>
    <p class="net-editor__hint"></p>`;
  const what = root.querySelector(".net-editor__what"), hint = root.querySelector(".net-editor__hint");
  const label = root.querySelector("label"), input = root.querySelector("input"), out = root.querySelector("output");
  const id = `ed${Math.random().toString(36).slice(2, 7)}`;
  input.id = id; label.htmlFor = id; out.htmlFor = id;
  let cur = null;
  input.addEventListener("input", () => { if (cur) { cur.onInput(+input.value); out.textContent = cur.fmt(+input.value); } });
  return {
    open(spec, { focus = false } = {}) {
      cur = { fmt: (v) => fmt(v, 1), ...spec };
      what.innerHTML = spec.what || "";
      hint.innerHTML = spec.hint || "";
      label.textContent = spec.label;
      Object.assign(input, { min: spec.min, max: spec.max, step: spec.step });
      input.value = spec.value;
      out.textContent = cur.fmt(spec.value);
      root.hidden = false;
      root.dataset.kind = spec.kind || "";
      if (focus) input.focus();
    },
    // keep the slider in step when something else changed the number (a preset, a step)
    sync(value) { if (cur) { input.value = value; out.textContent = cur.fmt(value); } },
    close() { cur = null; root.hidden = true; },
    get open_() { return Boolean(cur); },
    input,
  };
}
