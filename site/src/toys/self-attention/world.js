// world.js · Toy 12.2's world: one sentence both ways round, two heads, and the √d lesson's random arrows.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: weakest(), the one row a near-miss head falls short on, for the verdict)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
//
// Practical: the sentence is "Siggy chased the mouse", and flipped, "the mouse chased Siggy": the
// same four words, so without places self-attention can't tell them apart (each word's row is the
// same, only reordered; tests/self-attention.test.js checks). Meanings are two hand-made numbers per
// word on a 0.1 grid. Each head has three dials (heads.js). Jobs are judged on both sentences at
// once and on the shares as printed (two decimals, largest-remainder rounded).
//
// The √d lesson draws one query and six keys of d random numbers each (mean 0, spread 1, the
// assumption in Vaswani et al.'s footnote), from a seeded generator so "draw no. 3" is the same draw
// for everyone.
//
// Philosophical: the challenge asks for something a head without places provably can't do (in the
// flipped sentence, "chased" would have to look back at "mouse" and at "Siggy" with the same row),
// so the first job is also a small proof that word order needs to be put in by hand.

import { heads } from "./heads.js";
import { roundShares } from "../../widgets/bars/display.js";
import { seeded, gauss } from "../../widgets/fit/rng.js";
import { softmax } from "../../widgets/bars/softmax.js";
import { dot } from "../../widgets/attention/attention.js";

export const MEANING = {
  Siggy: [1.0, 0.4],
  mouse: [0.8, 0.7],
  chased: [-0.6, 0.8],
  the: [0.1, -1.0],
};
export const SENTENCES = [
  { key: "a", words: ["Siggy", "chased", "the", "mouse"] },
  { key: "b", words: ["the", "mouse", "chased", "Siggy"] },
];
export const meaningsOf = (key) => SENTENCES.find((s) => s.key === key).words.map((w) => MEANING[w]);

export const DIALS = {
  meaning: { min: -2, max: 2, step: 0.5 },
  place: { min: 0, max: 6, step: 0.5 },
  turn: { min: -2, max: 2, step: 1 },
};
export const TURN_WORDS = { "-2": "two words back", "-1": "one word back", 0: "its own place", 1: "one word ahead", 2: "two words ahead" };
export const START_DIALS = { meaning: 1, place: 0, turn: 0 };

/** Every head's rows in one sentence. */
export function run(sentenceKey, { dials, places, scaled }) {
  return heads(meaningsOf(sentenceKey), { dials, places, scaled });
}
export const shown = (shares) => roundShares(shares, 2);

/** Does this head look one word back (dir −1) or ahead (+1), at 0.50 or more, in both sentences? */
export function doesJob(dial, dir, { places, scaled }) {
  return SENTENCES.every((s) => {
    const rows = run(s.key, { dials: [dial], places, scaled }).heads[0].rows;
    return rows.every((r, t) => {
      const u = t + dir;
      if (u < 0 || u >= rows.length) return true; // the first word has no word before it
      return shown(r.shares)[u] >= 0.5;
    });
  });
}

/** The row that keeps a head from a job: the smallest printed share any word gives the word one
 *  place back (dir −1) or ahead (+1), across both sentences, and where it is. A job needs it ≥ 0.50. */
export function weakest(dial, dir, { places, scaled }) {
  let w = null;
  for (const s of SENTENCES) {
    const rows = run(s.key, { dials: [dial], places, scaled }).heads[0].rows;
    rows.forEach((r, t) => {
      const u = t + dir;
      if (u < 0 || u >= rows.length) return;
      const share = shown(r.shares)[u];
      if (!w || share < w.share) w = { share, sentence: s.key, from: s.words[t], to: s.words[u] };
    });
  }
  return w;
}

export const JOBS = [
  { key: "back", name: "Look back", short: "one word back", want: "one head makes every word give 0.50 or more to the word just before it, in both sentences" },
  { key: "ahead", name: "Look ahead", short: "one word ahead", want: "one head makes every word give 0.50 or more to the word just after it, in both sentences" },
  { key: "both", name: "Both at once", short: "two heads, two jobs", want: "one head looks back while the other looks ahead, at the same time" },
];

/** Which jobs the heads do right now. */
export function jobsNow({ dials, places, scaled }) {
  const o = { places, scaled };
  const back = dials.map((d) => doesJob(d, -1, o)), ahead = dials.map((d) => doesJob(d, 1, o));
  const out = [];
  if (back.some(Boolean)) out.push("back");
  if (ahead.some(Boolean)) out.push("ahead");
  if (dials.length > 1 && ((back[0] && ahead[1]) || (ahead[0] && back[1]))) out.push("both");
  return out;
}

// ---------- the √d lesson ----------
export const DIMS = [2, 8, 32, 128, 512];
// The box opens on draw no. 26: a typical draw at d = 512, the length the √d step asks about (its
// score size is 24.7 against √512 ≈ 22.6). Draw 1 happens to be unusual (37.5), and a first look
// shouldn't contradict the footnote by luck; "New random draw" shows the spread, and the page quotes
// medians over 200 draws.
export const START_DRAW = 26;
export const KEYS = 6;
/** One query and six keys of d bell-curve numbers each, from draw number `n`. */
export function draw(d, n) {
  const rand = seeded(1000 * n + d);
  const vec = () => Array.from({ length: d }, () => gauss(rand));
  return { q: vec(), keys: Array.from({ length: KEYS }, vec) };
}
/** Scores, shares and how sensitive the top share is, with or without dividing by √d. */
export function spread(d, n, scaled) {
  const { q, keys } = draw(d, n);
  const raw = keys.map((k) => dot(q, k));
  const scores = scaled ? raw.map((s) => s / Math.sqrt(d)) : raw;
  const shares = softmax(scores);
  const top = shares.indexOf(Math.max(...shares));
  const rms = Math.sqrt(scores.reduce((a, s) => a + s * s, 0) / scores.length);
  // How much the top share moves for a tiny nudge to its own score: p(1 − p).
  return { scores, shares, top, rms, slope: shares[top] * (1 - shares[top]) };
}
