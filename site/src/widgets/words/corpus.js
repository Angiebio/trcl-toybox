// widgets/words/corpus.js · lines of text in, numbered words and (word, neighbour) pairs out.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: makeCorpus(lines, { little, window, vocab }) splits each line into words (sgns.js
// words(), leaving out the little ones), numbers them, counts them and lists every pair within
// `window` places. Pass `vocab` (a list of words) to keep the same numbers when lines change: a
// word that a learner adds later keeps its slot, and a word with no lines left keeps its slot with
// a count of 0 (so it's never drawn as a random word and nothing moves it).
//
//   const c = makeCorpus(["I ate the tuna", ...], { little: new Set(["i", "the"]), window: 2,
//                                                   vocab: ["tuna", ..., "blorp"] });
//   c.vocab, c.index (Map word -> number), c.lines (arrays of word numbers), c.counts, c.pairs
//
// Philosophical: a corpus is only a list of who stood next to whom. Everything the map will ever
// "know" is in c.pairs; reading them is reading the whole of the model's world.

import { words, pairs } from "./sgns.js";

export function makeCorpus(lines, { little, window, vocab = [] }) {
  if (!(little instanceof Set)) throw new Error("words: makeCorpus needs `little`, a Set of words to leave out");
  if (!Number.isInteger(window) || window < 1) throw new Error("words: window must be a whole number, 1 or more");
  const list = [...vocab];
  const index = new Map(list.map((w, i) => [w, i]));
  const split = lines.map((line) => words(line, little));
  for (const ws of split) for (const w of ws) if (!index.has(w)) { index.set(w, list.length); list.push(w); }
  const numbered = split.map((ws) => ws.map((w) => index.get(w)));
  const counts = list.map(() => 0);
  for (const ws of numbered) for (const i of ws) counts[i]++;
  return { vocab: list, index, lines: numbered, counts, pairs: pairs(numbered, window) };
}

/** Each word's neighbours in the corpus (word number -> Map of neighbour number -> how often). */
export function company(corpus) {
  const out = corpus.vocab.map(() => new Map());
  for (const [w, c] of corpus.pairs) out[w].set(c, (out[w].get(c) || 0) + 1);
  return out;
}
