// lettertape.js · the tape widget's letter strip: a text laid out left to right, one column per symbol, with a
// language model's memory and its guesses under each one.
// v0.2 · 24DEC2026 · Flame Johnson (batch 4; Toy 8.2). A new file beside tape.js, which stays as it was: this strip
// reuses tape.css's frame (.tp, .tp-strip, .tp-labels, .tp-scroll, .tp-svg) and adds its own marks (lettertape.css).
//   v0.2 (GPT's and Gemini's reviews): the learner's guess sits in its own row under the model's, in the same column
//   (both bet on the next column's letter), instead of underlining the letter they guessed; shares above 0.99 print
//   ">0.99"; the guess row's second line can name a temperature (guessSym).
//
// Practical: createLetterTape(host, opts) fills `host` with a fixed column of row names and a scrolling SVG with one
// column per symbol. Column 0 is the start, before any letter: a blank memory, and the model's first guess.
//   opts   onPick(i)   a column was tapped (pointer only; the toy gives a slider or buttons for the same thing)
//          narrowAt    below this host width (px) the strip draws its compact shape (default 560)
//          label       the scroller's accessible name
//   draw(state):
//     cols      [{ glyph, hidden? }]  what was read, one per column (column 0's glyph is the start mark); a
//               hidden column draws "?" (the letter the learner is about to guess)
//     memory    [[numbers]]  the memory after each column, each number from -1 to 1, drawn as a little grid of
//               cells: warm for above zero, cool for below, paler near zero. One arrow carries it to the next column.
//     guess     [{ glyph, share, mark, hidden?, you? }]  each column's favorite for the NEXT symbol and its share; mark
//               "right" or "wrong" once the next symbol is known, null before; hidden draws "?" (not yet revealed);
//               you: { glyph, mark }, the learner's own bet on that same next symbol, drawn in a row of its own below
//     guessSym  the guess row's second line (default "for the next"), e.g. "at temp 0.5" when the shares are reshaped
//     surprise  [bits or null] (optional row) how surprised it was by the symbol that came next, in bits
//     picked    a column to mark, or null;  follow  a column to scroll into view, or null
//     aria      the drawing's text equivalent (the toy writes it from the same numbers)
//
// Philosophical: the textbook's language-model figure stacks each input over the hidden state over the guess for the
// next word. We keep that order, so a column reads as a sentence: "after reading this, remembering that, it bet on
// this". The memory is drawn as a texture, not a list of numbers, because no single number in it means anything on
// its own. What means something is that the texture changes with every letter, and carries on.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
};
const txt = (parent, x, y, s, attrs = {}) => { const t = el("text", { x, y, ...attrs }, parent); t.textContent = s; return t; };
const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A share as the strip prints it: two decimals, cut (not rounded); above 0.99 it reads ">0.99", so 0.996 never
 *  passes for 0.99 or 1.00. */
export function shareNum(p) {
  if (!Number.isFinite(p)) return "?";
  if (p > 0.99) return ">0.99";
  return (Math.floor(p * 100 + 1e-9) / 100).toFixed(2);
}
/** A share in a bar chart: three decimals, cut; above 0.999 it reads ">0.999" (a softmax share is never 1, even when a
 *  cold temperature rounds it to 1 in the computer), and a sliver under a thousandth reads "<0.001", never 0. */
export const barNum = (p) => (!Number.isFinite(p) ? "?" : p > 0.999 ? ">0.999" : p >= 0.001 ? (Math.floor(p * 1000 + 1e-9) / 1000).toFixed(3) : "<0.001");
/** Bits as the strip prints them: two decimals under 1 bit, one decimal from 1 bit up, and "<0.01" for a surprise so
 *  small it would print as 0 (it never is: a share is never 1). */
export const bitsNum = (b) => (!Number.isFinite(b) ? "?" : b < 0.01 ? "<0.01" : b < 1 ? b.toFixed(2) : b.toFixed(1));

const SHAPES = {
  wide: { col: 40, most: 66, pad: 8, labels: 86, read: 40, gap: 14, guess: 38, you: 30, surprise: 54, font: 11, glyph: 20, gglyph: 15 },
  narrow: { col: 34, most: 46, pad: 6, labels: 64, read: 34, gap: 11, guess: 34, you: 28, surprise: 42, font: 9.5, glyph: 17, gglyph: 13 },
};

export function createLetterTape(host, opts = {}) {
  const { onPick = () => {}, narrowAt = 560, label = "The tape" } = opts;
  host.classList.add("tp", "nl-tape");
  host.replaceChildren();
  const strip = document.createElement("div");
  strip.className = "tp-strip";
  const labels = el("svg", { class: "tp-labels", "aria-hidden": "true" });
  const scroller = document.createElement("div");
  scroller.className = "tp-scroll";
  scroller.tabIndex = 0;
  scroller.setAttribute("role", "region");
  scroller.setAttribute("aria-label", `${label} (scrolls sideways)`);
  const svg = el("svg", { class: "tp-svg", role: "img" });
  scroller.append(svg);
  strip.append(labels, scroller);
  host.append(strip);

  let S = SHAPES.wide, shape = "wide", last = null, lastAvail = 0;
  const head = `nl-head-${Math.random().toString(36).slice(2, 8)}`;

  function draw(state) {
    last = state;
    const { cols = [], memory = [], guess = [], surprise = null, picked = null, follow = null, aria = "", guessSym = null } = state;
    const yourRow = guess.some((q) => q && q.you);
    const n = cols.length;
    const avail = scroller.clientWidth || 0;
    lastAvail = avail;
    const col = Math.max(S.col, Math.min(S.most, Math.floor((avail - S.pad - 8) / Math.max(1, n))));
    const xOf = (i) => S.pad + (i + 0.5) * col;
    // the memory grid: as square as it can be, its cells as big as the column allows
    const units = memory[0]?.length || 0;
    const gc = Math.max(1, Math.ceil(Math.sqrt(units))), gr = Math.max(1, Math.ceil(units / gc));
    const cell = Math.max(3, Math.floor((col - 10) / gc));
    const gw = gc * cell, gh = gr * cell;
    // rows top to bottom: what was read, the memory, the guess for the next symbol, (surprise)
    const yRead = 4, yMem = yRead + S.read + S.gap, yGuess = yMem + gh + S.gap;
    const yYou = yGuess + S.guess + 10; // room for the share under its box, and the marks on yours
    const ySur = (yourRow ? yYou + S.you : yGuess + S.guess) + 6;
    const H = (surprise ? ySur + S.surprise : yourRow ? yYou + S.you : yGuess + S.guess) + 4;
    const W = S.pad + n * col + 8;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.setAttribute("aria-label", aria);
    svg.dataset.shape = shape;
    svg.replaceChildren();
    const mk = el("marker", { id: head, viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5, markerHeight: 5, orient: "auto" }, el("defs", {}, svg));
    el("path", { d: "M0 0 L8 4 L0 8 z", class: "tp-head" }, mk);
    labels.setAttribute("viewBox", `0 0 ${S.labels} ${H}`);
    labels.setAttribute("width", S.labels);
    labels.setAttribute("height", H);
    labels.replaceChildren();
    const name = (y, a, b) => {
      txt(labels, S.labels - 6, y, a, { "text-anchor": "end", class: "tp-name" });
      if (b) txt(labels, S.labels - 6, y + 12, b, { "text-anchor": "end", class: "tp-sym" });
    };
    const narrow = shape === "narrow";
    name(yRead + S.read / 2 + 2, "read", "in order");
    name(yMem + gh / 2 - 2, "memory", narrow ? `${units} nums` : `${units} numbers`);
    name(yGuess + S.guess / 2 - 2, yourRow ? "its guess" : "guess", guessSym || (narrow ? "what next" : "for the next"));
    if (yourRow) name(yYou + S.you / 2 - 1, narrow ? "you" : "your guess", narrow ? "" : "same letter");
    if (surprise) name(ySur + S.surprise / 2 - 2, "surprise", "in bits");

    if (picked !== null && picked >= 0 && picked < n) {
      el("rect", { x: xOf(picked) - col / 2 + 1.5, y: 1, width: col - 3, height: H - 2, class: "tp-col", rx: 4 }, svg);
    }
    const body = el("g", {}, svg);
    // memory cells go into a dozen paths (two signs x six shades), not one rect each: a story is 300+ columns of
    // 64 cells, and twenty thousand little elements would make a phone stutter
    const buckets = {};
    const cellAt = (x, y, v) => {
      const a = Math.min(1, Math.abs(v));
      if (a < 0.04) return;
      const key = `${v > 0 ? "pos" : "neg"}${Math.min(5, Math.floor(a * 6))}`;
      buckets[key] = (buckets[key] || "") + `M${x} ${y}h${cell}v${cell}h${-cell}z`;
    };
    for (let i = 0; i < n; i++) {
      const x = xOf(i), c = cols[i];
      const g = el("g", { class: `nl-colg${i === 0 ? " nl-start" : ""}` }, body);
      // what was read
      if (i > 0) txt(g, x, yRead + 9, String(i), { "text-anchor": "middle", class: "tp-step", "font-size": S.font - 1.5 });
      txt(g, x, yRead + S.read - 6, c.hidden ? "?" : c.glyph,
        { "text-anchor": "middle", class: c.hidden ? "nl-glyph q" : i === 0 ? "nl-glyph start" : "nl-glyph", "font-size": i === 0 ? S.font : S.glyph });
      // the memory, as a grid of cells
      const m = memory[i];
      if (m && !c.hidden) {
        const gx = x - gw / 2;
        el("rect", { x: gx - 1, y: yMem - 1, width: gw + 2, height: gh + 2, class: "nl-grid" }, g);
        m.forEach((v, k) => cellAt(gx + (k % gc) * cell, yMem + Math.floor(k / gc) * cell, v));
        if (i < n - 1 && !cols[i + 1].hidden) {
          el("line", { x1: x + gw / 2 + 1.5, x2: xOf(i + 1) - gw / 2 - 2, y1: yMem + gh / 2, y2: yMem + gh / 2, class: "tp-arrow nl-carry", "marker-end": `url(#${head})` }, g);
        }
        // reading a letter changes the memory: a short arrow down from each letter into its grid
        if (i > 0) el("line", { x1: x, x2: x, y1: yRead + S.read - 2, y2: yMem - 3, class: "tp-arrow", "marker-end": `url(#${head})` }, g);
      }
      // its favorite for the next symbol
      const q = guess[i];
      if (q && !c.hidden) {
        const bw = Math.min(col - 6, 30), bh = S.gglyph + 7, by = yGuess + 2;
        el("rect", { x: x - bw / 2, y: by, width: bw, height: bh, rx: 3, class: `nl-gbox${q.hidden ? " hid" : ""}${q.mark ? " " + q.mark : ""}` }, g);
        txt(g, x, by + bh - 6, q.hidden ? "?" : q.glyph, { "text-anchor": "middle", class: "nl-gglyph", "font-size": S.gglyph });
        if (!q.hidden) txt(g, x, by + bh + 11, shareNum(q.share), { "text-anchor": "middle", class: "tp-val small", "font-size": S.font - 0.5 });
        if (q.mark) txt(g, x + bw / 2 - 1, by + 1, q.mark === "right" ? "\u2713" : "\u2717", { "text-anchor": "middle", class: `nl-mark ${q.mark}`, "font-size": S.font + 1 });
        // the learner's own bet on the same next letter, right under the model's
        if (q.you) {
          const yh = S.you - 8, yy = yYou + 2;
          el("rect", { x: x - bw / 2, y: yy, width: bw, height: yh, rx: 3, class: `nl-ybox ${q.you.mark || ""}` }, g);
          txt(g, x, yy + yh - 5, q.you.glyph, { "text-anchor": "middle", class: "nl-yglyph", "font-size": S.gglyph - 1 });
          if (q.you.mark) txt(g, x + bw / 2 - 1, yy + 1, q.you.mark === "right" ? "\u2713" : "\u2717", { "text-anchor": "middle", class: `nl-mark ${q.you.mark}`, "font-size": S.font + 1 });
        }
      }
      // how surprised it was by what came next
      if (surprise && surprise[i] !== null && surprise[i] !== undefined && !c.hidden) {
        const b = surprise[i], top = ySur, h = S.surprise - 14, len = Math.min(1, b / 8) * h, bw = Math.min(18, col * 0.42);
        el("line", { x1: x - col / 2 + 2, x2: x + col / 2 - 2, y1: top + h, y2: top + h, class: "tp-grid" }, g);
        if (len > 0.3) el("rect", { x: x - bw / 2, y: top + h - len, width: bw, height: len, class: "nl-sur" }, g);
        if (b > 8) txt(g, x, top + 7, "\u25b2", { "text-anchor": "middle", class: "tp-over", "font-size": 8 });
        txt(g, x, top + h + 12, bitsNum(b), { "text-anchor": "middle", class: "tp-val small", "font-size": S.font - 1 });
      }
    }
    for (const [key, d] of Object.entries(buckets)) {
      const shade = Number(key.slice(3));
      el("path", { d, class: `nl-cell ${key.slice(0, 3)}`, "fill-opacity": (0.2 + 0.16 * shade).toFixed(2) }, body);
    }
    for (let i = 0; i < n; i++) {
      const hit = el("rect", { x: xOf(i) - col / 2, y: 0, width: col, height: H, class: "tp-hit" }, svg);
      hit.addEventListener("click", () => onPick(i));
    }
    if (follow !== null && follow >= 0 && follow < n) {
      const x = xOf(follow), view = scroller.clientWidth;
      if (x + col > scroller.scrollLeft + view || x - col < scroller.scrollLeft) {
        scroller.scrollTo({ left: Math.max(0, x - view + col * 1.5), behavior: reducedMotion() ? "auto" : "smooth" });
      }
    }
  }

  const want = () => ((host.clientWidth || 1e9) < narrowAt ? "narrow" : "wide");
  const setShape = (s) => { shape = s; S = SHAPES[s]; };
  setShape(want());
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(() => {
      const s = want();
      if (s === shape && Math.abs((scroller.clientWidth || 0) - lastAvail) < 8) return;
      setShape(s);
      if (last) draw({ ...last, follow: null });
    }).observe(host);
  }
  return {
    draw,
    get shape() { return shape; },
    /** Scroll the strip so a column is in view. */
    show(i) { if (last) draw({ ...last, follow: i }); },
  };
}
