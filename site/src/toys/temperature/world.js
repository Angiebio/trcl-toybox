// world.js · Toy 12.3's little world: Siggy's word table, a made-up "language model" eleven words wide.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/temperature-v1/): the stopping rule said plainly (Siggy
//   starts, then up to MAX_WORDS more words); the moon's seed found for the page.
// v0.1: first build.
//
// Practical: every sentence starts "Siggy". At each step the table gives a score to every word in
// the vocabulary, looking only at the last word (a real model reads everything written so far, with
// billions of numbers instead of this table, and picks pieces of words called tokens). sampler.js
// turns the scores into shares and picks. "Siggy" starts every sentence; she adds up to MAX_WORDS
// more words, and only a full stop counts as finishing.
// The dice are seeded: the k-th pick of a sentence uses the k-th roll of seeded(seed), so the same
// seed and the same settings always write the same sentence (the toy's "replay").
// A "long shot" is a word whose share at temperature 1, before any cut, is under LONG_SHOT: the
// unlikely tail that Holtzman and colleagues blame for sampled text going strange.
// The table is tuned so that always-the-top falls into a loop (chased the yarn and chased the yarn
// and…), and every claim about it is checked in tests/temperature.test.js.
// Philosophical: plainly a toy, and proud of it. Eleven words are enough to meet every decision a
// real model's sampler makes, and few enough to see all of them at once.

import { softmax, pick } from "../../widgets/bars/sampler.js";
import { seeded } from "../../widgets/plane/mlp.js";

export const FIRST = "Siggy";
export const WORDS = [
  { key: "chased", label: "chased" },
  { key: "napped", label: "napped" },
  { key: "the", label: "the" },
  { key: "yarn", label: "yarn" },
  { key: "mouse", label: "mouse" },
  { key: "box", label: "box" },
  { key: "in", label: "in" },
  { key: "and", label: "and" },
  { key: "end", label: ". (end)", text: "." },
  { key: "moon", label: "moon" },
  { key: "spoon", label: "spoon" },
];
export const END = WORDS.findIndex((w) => w.key === "end");
const lows = (v) => Object.fromEntries(WORDS.map((w) => [w.key, v]));

// The table: after each word (or at the start, after "Siggy"), a score for every word. Unlisted
// words get the row's floor. Made up, for a kitten, by hand.
const ROWS = {
  [FIRST]: { ...lows(-2.5), chased: 3, napped: 2.5, in: -1, moon: -3, spoon: -3.5 },
  chased: { ...lows(-2), the: 3, yarn: 0, mouse: 0, box: -1, in: -1, end: -0.5, moon: -2.5, spoon: -3 },
  napped: { ...lows(-2.5), in: 2.5, end: 2, and: 1, the: -1 },
  the: { ...lows(-2.5), yarn: 2.6, mouse: 2.2, box: 1.9, moon: -0.5, spoon: -1 },
  yarn: { ...lows(-3), and: 2.2, end: 1.8, in: 0.5, chased: -1, napped: -1.5, the: -2 },
  mouse: { ...lows(-3), end: 2.3, and: 2, in: 0, chased: -1 },
  box: { ...lows(-3), end: 2.1, and: 1.4, in: 1, napped: -1 },
  in: { ...lows(-2.5), the: 3, box: -0.5, yarn: -1, mouse: -1 },
  and: { ...lows(-2.5), chased: 2.4, napped: 2.1, the: 0, end: -1 },
  moon: { ...lows(-3), end: 1.5, and: 1.2, in: 0 },
  spoon: { ...lows(-3), end: 1.5, and: 1.2, in: 0 },
};
/** The scores for every word, after `last` (a word's key, or FIRST at the start). */
export const scoresAfter = (last) => {
  const row = ROWS[last];
  if (!row) throw new Error(`world.js: no row in the table after "${last}"`);
  return WORDS.map((w) => row[w.key]);
};
export const CONTEXTS = Object.keys(ROWS);

export const MAX_WORDS = 12;
export const LONG_SHOT = 0.05;
/** Is word i a long shot after `last`? (Its share at temperature 1, before any cut.) */
export const longShot = (last, i) => softmax(scoresAfter(last), 1)[i] < LONG_SHOT;

/** Temperature stops (Toy 1.5's, so the two toys' dials feel the same). */
export const TEMPS = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5];
export const RANGES = { k: { min: 1, max: 6, step: 1 }, p: { min: 0.5, max: 1, step: 0.05 } };
/** Settings as a learner sets them: by "top" or "dice", a temperature, and a cut ("none", "k", "p"). */
export const SETTINGS0 = { by: "dice", temperature: 1, cut: "none", k: 3, p: 0.9 };
const cutOf = (s) => ({ k: s.cut === "k" ? s.k : null, p: s.cut === "p" ? s.p : null });

/** The pick after `last`, with roll u. */
export const pickAfter = (last, s, u) => pick(scoresAfter(last), { by: s.by, temperature: s.temperature, ...cutOf(s) }, u);

/** A whole sentence from a seed: the words (keys), each pick's roll and shares, and why it stopped. */
export function writeSentence(seed, s, max = MAX_WORDS) {
  const rnd = seeded(seed);
  const picks = [];
  let last = FIRST;
  while (picks.length < max) {
    const u = rnd();
    const r = pickAfter(last, s, u);
    picks.push({ after: last, u, index: r.index, shares: r.shares, long: longShot(last, r.index), by: s.by, temperature: s.temperature });
    last = WORDS[r.index].key;
    if (r.index === END) break;
  }
  return { picks, finished: picks.at(-1)?.index === END, longShots: picks.filter((q) => q.long).length };
}

/** A sentence's words, ready to print: "Siggy chased the yarn." */
export function sentenceText(picks) {
  let out = FIRST;
  for (const q of picks) out += q.index === END ? "." : " " + WORDS[q.index].label;
  return out;
}
/** The first dice seed (from 1) that writes this sentence at these settings, or 0 within `upto` seeds. */
export function seedFor(text, s = SETTINGS0, upto = 3000) {
  for (let seed = 1; seed <= upto; seed++) if (sentenceText(writeSentence(seed, s).picks) === text) return seed;
  return 0;
}
/** The sentence always-the-top writes (the same every time). */
export const greedySentence = () => writeSentence(1, { ...SETTINGS0, by: "top" });

/**
 * Does a sentence repeat itself? True when some run of `n` words comes round again (always-the-top's
 * loop: "chased the yarn and" twice).
 */
export function repeats(picks, n = 3) {
  const w = picks.map((q) => q.index).join(",").split(",");
  const seen = new Set();
  for (let i = 0; i + n <= w.length; i++) {
    const key = w.slice(i, i + n).join(" ");
    if (seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}

// ---------- the challenge's three sentences (the bench, the page's rates and the tests all use these) ----------
/** "Hot" means a temperature of at least this; a tidy sentence is at least TIDY_WORDS words, counting "Siggy". */
export const HOT = 2.5, TIDY_WORDS = 4;
export const finished = (picks) => picks.at(-1)?.index === END;
export const wordCount = (picks) => 1 + picks.filter((q) => q.index !== END).length;
export const longCount = (picks) => picks.filter((q) => q.long).length;
/** Which of the three a sentence is: fresh (sensible, and not always-the-top's), runaway, hot but tidy. */
export function judge(picks, greedyText = sentenceText(greedySentence().picks)) {
  const done = finished(picks), clean = longCount(picks) === 0;
  return {
    fresh: done && clean && sentenceText(picks) !== greedyText,
    runaway: longCount(picks) >= 2,
    tidy: done && clean && wordCount(picks) >= TIDY_WORDS && picks.every((q) => q.temperature >= HOT),
  };
}
/** How often, over `n` dice seeds, sentences come out runaway or tidy at some settings (the page quotes these). */
export function rateOf(s, n = 1000) {
  let wild = 0, tidy = 0;
  const g = sentenceText(greedySentence().picks);
  for (let seed = 1; seed <= n; seed++) {
    const j = judge(writeSentence(seed, s).picks, g);
    if (j.runaway) wild++;
    if (j.tidy) tidy++;
  }
  return { wild: wild / n, tidy: tidy / n, n };
}
/** The rates the page states: warm (T = 1, nothing cut), hot with nothing cut, hot keeping the top 2. */
export const rates = () => ({
  warm1: rateOf({ ...SETTINGS0, temperature: 1 }),
  hotNone: rateOf({ ...SETTINGS0, temperature: HOT }),
  hotK2: rateOf({ ...SETTINGS0, temperature: HOT, cut: "k", k: 2 }),
});
