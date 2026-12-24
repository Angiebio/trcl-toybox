// widgets/judge/tables.js · fills the judge widget's two tables: the confusion matrix (four boxes,
// in whole cats, with totals) and the measures (each a count out of a count, then a percent).
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the markup comes from Matrix.astro and Measures.astro (same folder), so the page
// reads well before scripts run; these functions only write numbers into it.
//   fillMatrix(tableEl, box)      box from judge.js confusion()
//   fillMeasures(listEl, m)       m from judge.js measures()
// Markup contract: [data-cell="caught|falseAlarm|missed|cleared"] [data-n], and
// [data-total="flagged|clear|sick|healthy|all"], and optional [data-margin="<measure>"] b;
// [data-measure="<name>"] [data-frac] [data-pct].
// Philosophical: the matrix is the dots added up, and every measure is two of its numbers, one
// over the other. Nothing on these tables is computed any other way, so nothing can disagree.

import { count, pct } from "./display.js";
import { measures } from "./judge.js";

const need = (root, sel) => {
  const e = root.querySelector(sel);
  if (!e) throw new Error(`tables: the markup is missing ${sel}`);
  return e;
};

export function fillMatrix(table, box) {
  for (const k of ["caught", "falseAlarm", "missed", "cleared"]) need(table, `[data-cell="${k}"] [data-n]`).textContent = count(box[k]);
  const t = {
    flagged: box.caught + box.falseAlarm, clear: box.missed + box.cleared,
    sick: box.caught + box.missed, healthy: box.falseAlarm + box.cleared,
  };
  t.all = t.sick + t.healthy;
  for (const [k, v] of Object.entries(t)) need(table, `[data-total="${k}"]`).textContent = count(v);
  // the margins (shown on phones): each measure beside the row or under the column it shares out
  const m = measures(box);
  table.querySelectorAll("[data-margin]").forEach((c) => {
    const { n, d } = m[c.dataset.margin];
    c.querySelector("b").textContent = pct(n, d);
  });
  table.setAttribute("aria-label", `Out of ${count(t.all)} cats: ${count(box.caught)} caught, ${count(box.falseAlarm)} false alarms, ${count(box.missed)} missed, ${count(box.cleared)} cleared.`);
}

export function fillMeasures(list, m) {
  for (const [k, { n, d }] of Object.entries(m)) {
    const row = list.querySelector(`[data-measure="${k}"]`);
    if (!row) continue; // a page may show only some measures
    need(row, "[data-frac]").textContent = d ? `${count(n)} of ${count(d)}` : "no cats to count";
    need(row, "[data-pct]").textContent = pct(n, d);
  }
}
