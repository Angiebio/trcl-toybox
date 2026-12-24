// widgets/matrix/grid.js · the matrix widget's ratings grid: rows rate columns, some squares known,
// some guessed, some sealed, one row editable.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: createRatingsGrid(root, { rows, cols, max, onPick, onRate, caption }) builds a real
// <table> once (row headers, column headers) and redraws it with draw({ cells, picked }), where
// cells[r][c] = { kind, value, guess, open } and kind is one of:
//   "known"      a real rating the model trains on: the number, bold
//   "sealed"     a real rating hidden in the envelope: "?" (plus the guess, if any) until open,
//                then the real number beside the guess
//   "never"      nobody's rating: only the guess, light and italic
//   "edit"       a square the learner may rate (a <select>: none, 1..max), with the guess beside
// Every square's meaning is in its text, never only its shade; the shade (purple, darker = higher)
// follows the number shown. Tap a square (or focus the table and use the arrow keys) to pick it:
// onPick(r, c). Choosing in a select calls onRate(r, c, value or 0).
// fmtGuess(x) prints a guess to one decimal, with a true minus sign, and never rounds a guess up
// onto a whole number it hasn't reached (3.96 prints as "3.96", not "4.0").
//
// Philosophical: a recommender lives in the blanks. The grid keeps three kinds of blank apart,
// because they are three different kinds of not knowing: sealed (we know, it doesn't), never
// tried (nobody knows) and brand new (it can't even guess).

function h(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "text") e.textContent = v;
    else if (v !== false && v !== null && v !== undefined) e.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of kids) e.append(c);
  return e;
}

/** A guess to one decimal, never shown as reaching a whole number of paws it hasn't reached. */
export function fmtGuess(x) {
  if (!Number.isFinite(x)) return "";
  const a = Math.abs(x);
  let t = a.toFixed(1);
  // 3.96 would print as "4.0" and pass for a 4-paw guess (the challenge's line): when rounding
  // would carry a guess up to the next whole number, cut it to two decimals instead ("3.96")
  if (Math.floor(Number(t)) !== Math.floor(a)) t = (Math.floor(a * 100) / 100).toFixed(2);
  return (x < 0 && Number(t) !== 0 ? "\u2212" : "") + t;
}
/** 0..1 shade for a number on a 1..max scale (clamped). */
export const shadeOf = (x, max = 5) => (Number.isFinite(x) ? Math.max(0, Math.min(1, (x - 1) / (max - 1))) : 0);

export function createRatingsGrid(root, { rows, cols, max = 5, onPick, onRate, caption = "Ratings" } = {}) {
  if (!root) throw new Error("matrix: createRatingsGrid needs a root element");
  if (!Array.isArray(rows) || !Array.isArray(cols)) throw new Error("matrix: createRatingsGrid needs rows and cols");
  root.classList.add("mx-grid");
  const table = h("table", { class: "mx-t", tabindex: onPick ? "0" : null });
  table.append(h("caption", { class: "sr", text: caption }));
  const head = h("tr", {}, [h("td", { class: "mx-corner", "aria-hidden": "true" })]);
  cols.forEach((c) => head.append(h("th", { scope: "col", text: c })));
  table.append(h("thead", {}, [head]));
  const body = h("tbody");
  const cells = rows.map((r, ri) => {
    const tr = h("tr", { "data-row": ri }, [h("th", { scope: "row", text: r })]);
    const row = cols.map((c, ci) => {
      const td = h("td", { "data-r": ri, "data-c": ci });
      tr.append(td);
      return { td, key: "" };
    });
    body.append(tr);
    return row;
  });
  table.append(body);
  root.replaceChildren(table);

  let picked = [0, 0];
  if (onPick) {
    table.addEventListener("click", (e) => {
      if (e.target.closest?.("select")) return;
      const td = e.target.closest?.("td[data-r]");
      if (td) onPick(Number(td.dataset.r), Number(td.dataset.c));
    });
    table.addEventListener("keydown", (e) => {
      if (e.target.closest?.("select")) return;
      const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      if (!d) return;
      e.preventDefault();
      const r = picked[0] + d[0], c = picked[1] + d[1];
      if (r < 0 || r >= rows.length || c < 0 || c >= cols.length) return;
      onPick(r, c);
    });
  }
  root.addEventListener("change", (e) => {
    const sel = e.target.closest?.("select[data-r]");
    if (sel && onRate) onRate(Number(sel.dataset.r), Number(sel.dataset.c), Number(sel.value));
  });

  function fill(cell, x, r, c) {
    const g = x.guess, has = Number.isFinite(g);
    const td = cell.td;
    td.dataset.kind = x.kind;
    td.dataset.open = String(!!x.open);
    if (x.kind === "known") {
      td.replaceChildren(h("b", { class: "mx-v", text: String(x.value) }));
      td.style.setProperty("--s", shadeOf(x.value, max).toFixed(3));
    } else if (x.kind === "sealed") {
      const kids = x.open
        ? [h("b", { class: "mx-v", text: String(x.value) }), h("span", { class: "mx-g" }, has ? [h("span", { class: "mx-word", text: "guess " }), fmtGuess(g)] : [])]
        : [h("span", { class: "mx-seal", text: "?" }), h("span", { class: "mx-g", text: has ? fmtGuess(g) : "" })];
      kids.push(h("span", { class: "sr", text: x.open ? " (opened from the envelope)" : " sealed in the envelope" }));
      td.replaceChildren(...kids);
      td.style.setProperty("--s", shadeOf(x.open ? x.value : g, max).toFixed(3));
    } else if (x.kind === "edit") {
      const sel = h("select", { "data-r": r, "data-c": c, "aria-label": `${rows[r]}'s rating for ${cols[c]}` });
      sel.append(h("option", { value: "0", text: "\u2013" }));
      for (let v = 1; v <= max; v++) sel.append(h("option", { value: String(v), text: String(v) }));
      sel.value = String(x.value || 0);
      const kids = [sel];
      if (!x.value && has) kids.push(h("span", { class: "mx-g", text: fmtGuess(g) }));
      td.replaceChildren(...kids);
      td.style.setProperty("--s", shadeOf(x.value || g, max).toFixed(3));
    } else {
      td.replaceChildren(h("span", { class: "mx-g", text: has ? fmtGuess(g) : "\u00b7" }),
        h("span", { class: "sr", text: has ? " (a guess; never tried)" : " never tried" }));
      td.style.setProperty("--s", shadeOf(g, max).toFixed(3));
    }
    td.dataset.dark = String(Number(td.style.getPropertyValue("--s")) >= 0.6);
  }

  function draw({ cells: data, picked: p = null }) {
    if (p) picked = p;
    data.forEach((row, r) => row.forEach((x, c) => {
      const cell = cells[r][c];
      // rebuild a square only when what it shows has changed (keeps a select's focus while training)
      const key = `${x.kind}|${x.value}|${x.open}|${Number.isFinite(x.guess) ? fmtGuess(x.guess) : ""}`;
      if (key !== cell.key) { cell.key = key; fill(cell, x, r, c); }
      cell.td.dataset.picked = String(!!p && p[0] === r && p[1] === c);
    }));
  }
  return { draw, table };
}
