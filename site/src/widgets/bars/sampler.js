// sampler.js: picking the next word from a list of scores, the
// code behind "Next Word, Please". No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a nucleus of p = 1 keeps every word, as it should: GPT's
// and Gemini's reviews caught a rounding guard that cut slivers.)

import { softmax } from "./softmax.js";
export { softmax };

// 1. Temperature: divide every score by it, then share out with
// softmax (Toy 1.5). Cold sharpens the shares; hot evens them.
export const shares = (scores, temperature) =>
  softmax(scores, temperature);

// 2. A cut (optional): drop the unlikely words, then share out
// again among the ones left, so they still add up to 1.
//   top-k:   keep the k words with the biggest shares
//   nucleus: keep the fewest top words whose shares add up to
//            at least p (top-p, Holtzman and colleagues, 2020)
export function cut(sh, { k = null, p = null } = {}) {
  const order = sh.map((_, i) => i).sort((a, b) => sh[b] - sh[a] || a - b);
  let keep = order.length;
  if (k !== null) keep = Math.min(keep, Math.max(1, k));
  if (p !== null && p < 1) { // p = 1 keeps every word
    let sum = 0, n = 0;
    while (n < order.length && sum < p - 1e-12) sum += sh[order[n++]];
    keep = Math.min(keep, Math.max(1, n));
  }
  const kept = new Set(order.slice(0, keep));
  const total = order.slice(0, keep).reduce((s, i) => s + sh[i], 0);
  return sh.map((v, i) => (kept.has(i) ? v / total : 0));
}

// 3a. Greedy: always the biggest share (the first one, if tied).
export const greedy = (sh) => sh.indexOf(Math.max(...sh));

// 3b. Sampling: roll a number u between 0 and 1, lay the shares
// end to end along a ruler from 0 to 1, and pick the word whose
// stretch of the ruler u lands in. A word with a share of 0.3
// owns 0.3 of the ruler, so it's picked 3 times in 10, on
// average. (A cut word owns none of it.)
export function draw(sh, u) {
  let edge = 0;
  for (let i = 0; i < sh.length; i++) {
    edge += sh[i];
    if (u < edge && sh[i] > 0) return i;
  }
  // u landed past the last edge by a rounding hair: the last
  // word that owns any of the ruler gets it
  for (let i = sh.length - 1; i >= 0; i--) if (sh[i] > 0) return i;
  throw new Error("No word owns any of the ruler");
}

// One pick: the shares it used, and the word it chose.
export function pick(scores, { by, temperature, k, p }, u) {
  const sh = cut(shares(scores, temperature), { k, p });
  return { shares: sh, index: by === "top" ? greedy(sh) : draw(sh, u) };
}
