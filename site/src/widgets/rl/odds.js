// widgets/rl/odds.js · draws Siggy's odds under the treat jars (Odds.astro's live parts), for toys
// where she keeps a policy (odds of picking each jar) instead of a guess per jar.
// v0.2 · 24DEC2026 · Flame Johnson (policy builder)
//   v0.2 (reviews/policy-v1/): a jar's real chance prints as "treats 75%" ("really" suggested the bar was
//   an estimate of it); ">99%" as well as "<1%"; only the newest dip's pop stays up.
//
// Practical: const view = createOdds(root, { names });
//   view.draw({ p, lean, was, rates, lids, last, line })
//     p      her odds now (they add up to 1); bar heights are exact, the printed percents rounded
//     lean   how much she leans toward each jar (printed small and signed)
//     was    her odds before the last dip, or null: a dotted mark shows where each bar was, and the
//            number beside the percent says how far it moved, in percentage points
//     rates  the jars' real chances, printed only when lids is true and never drawn on the bars: a
//            bar is her odds of PICKING a jar, not a guess of its chance, and the two must not mix
//     last   { j, treat, n } the dip just made (n counts dips, so the same jar twice still pops)
//     line   the habit line (0.9): a dashed mark on every bar; a jar at or past it is marked
// percents(p, line) prints whole percents that add up to exactly 100 (largest remainder), never
// shows a jar at or past the habit line unless it has really reached it; pctText prints "<1%" and
// ">99%" rather than "0%" and "100%", because softmax odds never reach either end.
// With prefers-reduced-motion the bars jump instead of gliding and the jar doesn't wiggle.
//
// Philosophical: in Toy 11.1 the bar under a jar was what Siggy believed about the jar. Here it is
// what she will do. Same jars, same purple pencil, a different kind of mind.

import { calm } from "./clock.js";

/** Whole percents that add to 100, guarded at the habit line (see the header). */
export function percents(p, line = 0.9) {
  const raw = p.map((v) => v * 100);
  const out = raw.map((v) => Math.floor(v));
  let left = 100 - out.reduce((a, b) => a + b, 0);
  const order = raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < order.length && left > 0; k++, left--) out[order[k][1]] += 1;
  const L = Math.round(line * 100);
  for (let i = 0; i < p.length; i++) {
    if (p[i] < line && out[i] >= L) {
      // just under the line, rounded up onto it: print one less and hand the point to the jar
      // that is most under-printed, so the total stays 100 and nobody crosses a line falsely
      out[i] = L - 1;
      let k = -1;
      for (let j = 0; j < p.length; j++) if (j !== i && (k < 0 || raw[j] - out[j] > raw[k] - out[k])) k = j;
      out[k] += 1;
    }
  }
  return out;
}
// softmax odds are never exactly 0 or 1, so the ends print as "<1%" and ">99%", never "0%" or "100%"
export const pctText = (v, exact) => (v === 0 && exact > 0 ? "<1%" : v === 100 && exact < 1 ? ">99%" : `${v}%`);

/** A signed number with a true minus sign: +1.20, −0.40, 0.00. */
export function signed(v, d = 2) {
  const s = Math.abs(v).toFixed(d);
  if (Number(s) === 0) return v === 0 ? (0).toFixed(d) : `${v < 0 ? "\u2212" : "+"}<${(10 ** -d).toFixed(d)}`;
  return `${v < 0 ? "\u2212" : "+"}${s}`;
}

/** How far a jar's odds moved, in percentage points: "▲4.3", "▼0.2", "<0.1" kept honest. */
export function moved(now, before) {
  if (before == null) return { text: "", said: "" };
  const d = (now - before) * 100;
  if (d === 0) return { text: "", said: "no change" };
  const size = Math.abs(d) < 0.1 ? "<0.1" : Math.abs(d).toFixed(1);
  return { text: `${d > 0 ? "\u25B2" : "\u25BC"}${size}`, said: `${d > 0 ? "up" : "down"} ${size} points` };
}

export function createOdds(root, { names }) {
  if (!root) throw new Error("odds.js: no jars on the page");
  const cols = [...root.querySelectorAll("[data-jar]")];
  if (cols.length !== names.length) throw new Error("odds.js: one name per jar, please");
  const part = (c, sel) => {
    const e = c.querySelector(sel);
    if (!e) throw new Error(`odds.js: a jar is missing ${sel}`);
    return e;
  };
  const J = cols.map((c) => ({
    col: c, fill: part(c, "[data-fill]"), was: part(c, "[data-was]"), odds: part(c, "[data-odds]"),
    move: part(c, "[data-move]"), lean: part(c, "[data-lean]"), tru: part(c, "[data-true]"), pop: part(c, "[data-pop]"),
  }));
  let lastN = -1;

  function draw({ p, lean, was = null, rates, lids = false, last = null, line = 0.9 }) {
    const shown = percents(p, line);
    J.forEach((x, j) => {
      x.fill.style.height = `${(p[j] * 100).toFixed(2)}%`;
      x.was.hidden = was == null;
      if (was) x.was.style.bottom = `${(was[j] * 100).toFixed(2)}%`;
      x.odds.textContent = pctText(shown[j], p[j]);
      const m = moved(p[j], was ? was[j] : null);
      x.move.textContent = m.text;
      x.move.dataset.dir = m.text.startsWith("\u25B2") ? "up" : m.text ? "down" : "";
      x.lean.textContent = `lean ${signed(lean[j])}`;
      x.tru.hidden = !lids;
      x.tru.textContent = `treats ${Math.round(rates[j] * 100)}%`;
      const habit = p[j] >= line;
      x.col.classList.toggle("is-habit", habit);
      x.col.dataset.last = String(Boolean(last && last.j === j));
      x.col.setAttribute("aria-label", `${names[j]}: odds ${pctText(shown[j], p[j])}${m.said ? `, ${m.said}` : ""}, leaning ${signed(lean[j])}${habit ? ", a habit" : ""}${lids ? `, a ${Math.round(rates[j] * 100)}% chance of a treat` : ""}`);
    });
    if (last && last.n !== lastN) {
      lastN = last.n;
      // only the newest dip's pop stays up (with reduced motion pops don't fade, so clear the rest)
      J.forEach((y, k) => { if (k !== last.j) { y.pop.classList.remove("is-on"); y.pop.textContent = ""; } });
      const x = J[last.j];
      x.pop.textContent = "";
      x.pop.dataset.treat = String(Boolean(last.treat));
      if (last.treat) {
        const img = document.createElement("img");
        img.src = "/art/thing-treat.webp"; img.width = 240; img.height = 240; img.alt = "";
        x.pop.append(img);
      } else x.pop.textContent = "empty";
      x.pop.classList.remove("is-on");
      if (!calm()) void x.pop.offsetWidth; // restart the little bounce
      x.pop.classList.add("is-on");
      J.forEach((y) => y.col.classList.toggle("is-calm", calm()));
    }
    if (!last) { lastN = -1; J.forEach((x) => { x.pop.classList.remove("is-on"); x.pop.textContent = ""; }); }
  }
  return { draw };
}
