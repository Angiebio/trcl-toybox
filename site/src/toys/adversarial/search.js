// search.js · Toy 12.4's exhaustive count: the fewest squares that fool the reader, found by trying
// every way there is, not guessed.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
//
// Practical: a "move" is one square set to full ink (16) or to blank paper (0), the two things a
// learner's tap can do (fool.js tap()). fewest(counts, digit, { most }) tries every set of 1
// move, then every set of 2 (on different squares), and so on up to `most`, and stops at the
// first size where some set fools the reader (`wrong`) and the first where some set makes it sure
// of a wrong answer (`sure`, a wrong top share of at least SURE). For each it reports the size,
// how many sets of that size work, one of them, and how many sets of every smaller size were
// tried (all of them, every one failing): that is the proof that nothing smaller works.
// `closest` says how near the failures came (the smallest winning margin of a right reading, the
// largest share of a wrong one short of SURE), so tests can check no verdict hangs on rounding.
// It's fast because the first layer is a weighted sum: changing a square adds its column of
// pulls to the 32 hidden totals, so each try is 32 additions and the 32-to-10 layer, not a whole
// reading. The answers match read() exactly up to rounding in the last few digits; tests check
// every reported set with read() itself, and the page uses a margin around the lines.
//
// Philosophical: "the fewest" is a strong word. It's only honest when someone has looked at
// every smaller possibility and found nothing, so this file looks at all of them.

import weights from "../digits/reader-weights.json";
import { SURE } from "./fool.js";

const [HID, OUT] = weights.layers;
const NH = HID.W.length, NO = OUT.W.length;

/** Every move for this digit: [square, new value], for each value it isn't already. */
export function moves(counts) {
  const m = [];
  counts.forEach((c, s) => { for (const v of [16, 0]) if (v !== c) m.push([s, v]); });
  return m;
}

/** n choose k, for the "tried" counts. */
export const choose = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return Math.round(r); };

export function fewest(counts, digit, { most = 4 } = {}) {
  if (counts.length !== 64) throw new Error("search.js: a digit is 64 counts");
  const ms = moves(counts);
  // the hidden totals as written, and what each move adds to them
  const base = HID.W.map((w, j) => w.reduce((s, wi, i) => s + wi * (counts[i] / 16), HID.b[j]));
  const add = ms.map(([s, v]) => HID.W.map((w) => (w[s] * (v - counts[s])) / 16));
  const sq = ms.map(([s]) => s);
  const h = new Float64Array(NH), sc = new Float64Array(NO);

  // judge one set of hidden totals: 0 = still right, 1 = wrong, 2 = sure and wrong
  function judge(tot) {
    for (let j = 0; j < NH; j++) h[j] = tot[j] > 0 ? tot[j] : 0;
    let best = 0, bk = 0;
    for (let k = 0; k < NO; k++) {
      let s = OUT.b[k];
      const w = OUT.W[k];
      for (let j = 0; j < NH; j++) s += w[j] * h[j];
      sc[k] = s;
      if (k === 0 || s > best) { best = s; bk = k; }
    }
    if (bk === digit) {
      // still right: by how much? (the written digit's score minus the best other one)
      let other = -Infinity;
      for (let k = 0; k < NO; k++) if (k !== digit && sc[k] > other) other = sc[k];
      return [0, bk, 0, best - other];
    }
    let z = 0;
    for (let k = 0; k < NO; k++) z += Math.exp(sc[k] - best);
    const top = 1 / z;
    return [top >= SURE ? 2 : 1, bk, top, 0];
  }

  const out = { wrong: null, sure: null, tried: {}, closest: {}, moves: ms.length };
  const sums = [Float64Array.from(base)];
  for (let d = 1; d <= most; d++) sums.push(new Float64Array(NH));
  for (let size = 1; size <= most && !(out.wrong && out.sure); size++) {
    let tried = 0, nWrong = 0, nSure = 0, exWrong = null, exSure = null, margin = Infinity, nearSure = 0;
    const pick = [];
    // depth-first over sets of `size` moves on different squares, in order
    const walk = (from, depth) => {
      for (let i = from; i < ms.length; i++) {
        if (pick.some((p) => sq[p] === sq[i])) continue;
        const prev = sums[depth], next = sums[depth + 1], a = add[i];
        for (let j = 0; j < NH; j++) next[j] = prev[j] + a[j];
        pick.push(i);
        if (depth + 1 === size) {
          tried++;
          const [v, guess, top, m] = judge(next);
          if (v === 0 && m < margin) margin = m; // the closest a right reading came to flipping
          if (v === 1 && top > nearSure) nearSure = top; // the surest a wrong reading got, short of the line
          if (v >= 1) { nWrong++; if (!exWrong) exWrong = { set: pick.map((p) => ms[p]), guess, top }; }
          if (v === 2) { nSure++; if (!exSure) exSure = { set: pick.map((p) => ms[p]), guess, top }; }
        } else walk(i + 1, depth + 1);
        pick.pop();
      }
    };
    walk(0, 0);
    out.tried[size] = tried;
    out.closest[size] = { margin, nearSure };
    if (!out.wrong && nWrong) out.wrong = { size, ways: nWrong, of: tried, example: exWrong };
    if (!out.sure && nSure) out.sure = { size, ways: nSure, of: tried, example: exSure };
  }
  return out;
}

/** How many sets were tried below a size, every one of them failing (the proof's size). */
export const triedBelow = (result, size) =>
  Object.entries(result.tried).filter(([k]) => Number(k) < size).reduce((s, [, n]) => s + n, 0);
