// world.js · Toy 3.5's world: Siggy's diary, the words in it, a made-up word and three jobs for it.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
//
// Practical: the diary is thirty short lines we wrote (no borrowed text). They're in the first
// person, so "I" is in every line; "I", "the", "a", "and", "in", "on" and "up" are left out as
// little words that keep company with everything (real word2vec thins out very common words for a
// similar reason: Mikolov et al. 2013b, fact W5). What's left is 21 words in three kinds of line:
// meals, play and naps. The groups (and their colours and shapes) are ours, for the picture; the
// model is never told them. The made-up word "blorp" has no lines until the learner writes some.
//
// The challenge's three jobs ask for blorp's three nearest neighbours (by cosine) to all be from
// one group, and for blorp to have at least one line of that kind: the company you gave it, and
// the place it landed, have to agree. Blorp starts at the very middle, with no direction, so
// nothing counts until training has moved it.
//
// Philosophical: we wrote the diary so that three kinds of company exist, and then never tell the
// model what they are. If the map finds them anyway, it found them in who stood next to whom.

import { createSession } from "../../widgets/words/session.js";
import { nearest } from "../../widgets/words/sgns.js";

export const LITTLE = new Set(["i", "the", "a", "and", "in", "on", "up"]);

export const DIARY = [
  "I ate the tuna", "I ate the salmon", "I ate the chicken",
  "I licked the tuna", "I licked the cream", "I licked the salmon",
  "I sniffed the chicken", "I sniffed the cream",
  "I ate the tuna and the cream", "I licked the chicken and the salmon",
  "I chased the mouse", "I chased the feather", "I chased the yarn",
  "I batted the ball", "I batted the mouse", "I batted the yarn",
  "I pounced on the feather", "I pounced on the ball",
  "I chased the ball and the feather", "I batted the mouse and the yarn",
  "I napped in the box", "I napped on the sofa", "I napped in the basket",
  "I slept on the sofa", "I slept in the sunbeam", "I slept in the box",
  "I curled up in the basket", "I curled up in the sunbeam",
  "I napped in the box and the basket", "I slept on the sofa and in the sunbeam",
];

export const GROUPS = {
  meal: { label: "meals", shape: "circle", words: ["tuna", "salmon", "chicken", "cream", "ate", "licked", "sniffed"] },
  play: { label: "play", shape: "square", words: ["mouse", "feather", "yarn", "ball", "chased", "batted", "pounced"] },
  nap: { label: "naps", shape: "triangle", words: ["box", "sofa", "basket", "sunbeam", "napped", "slept", "curled"] },
  new: { label: "the new word", shape: "diamond", words: ["blorp"] },
};
export const KINDS = ["meal", "play", "nap"];
export const NEW_WORD = "blorp";
export const VOCAB = [...GROUPS.meal.words, ...GROUPS.play.words, ...GROUPS.nap.words, NEW_WORD];
export const BLORP = VOCAB.indexOf(NEW_WORD);
export const DIARY_WORDS = VOCAB.length - 1; // the 21 words the diary uses
export const groupOfWord = (w) => KINDS.find((k) => GROUPS[k].words.includes(w)) || (w === NEW_WORD ? "new" : null);
export const groupOf = (i) => groupOfWord(VOCAB[i]);

// How the map trains (and why): two places counts as near; five random words per real pair (the
// 2013 paper found 5 to 20 useful for small datasets); a fixed step of 0.05; random starts within
// 2 of the middle. Seed 1 is the toy's first random start.
export const SETTINGS = { window: 2, k: 5, rate: 0.05, spread: 2, seed: 1 };
export const RADIUS = 4.5; // the map's first view, in arrow units from the middle

// Lines a learner can give blorp: one verb from each kind of line.
export const BLORP_LINES = [
  { key: "ate", text: "I ate the blorp", kind: "meal" },
  { key: "licked", text: "I licked the blorp", kind: "meal" },
  { key: "sniffed", text: "I sniffed the blorp", kind: "meal" },
  { key: "chased", text: "I chased the blorp", kind: "play" },
  { key: "batted", text: "I batted the blorp", kind: "play" },
  { key: "pounced", text: "I pounced on the blorp", kind: "play" },
  { key: "napped", text: "I napped in the blorp", kind: "nap" },
  { key: "slept", text: "I slept on the blorp", kind: "nap" },
  { key: "curled", text: "I curled up in the blorp", kind: "nap" },
];
export const MAX_BLORP_LINES = 6;

export const JOBS = [
  { key: "meal", name: "Among the meals", want: "blorp's three nearest neighbours are all meal words, and it has a meal line" },
  { key: "play", name: "Among the play words", want: "blorp's three nearest neighbours are all play words, and it has a play line" },
  { key: "nap", name: "Among the naps", want: "blorp's three nearest neighbours are all nap words, and it has a nap line" },
];

export function newSession(seed = SETTINGS.seed, extra = []) {
  return createSession({ lines: [...DIARY, ...extra], little: LITTLE, vocab: VOCAB, atMiddle: [NEW_WORD], ...SETTINGS, seed, trail: 60 });
}

/** Blorp's three nearest diary words, by cosine (empty while it still sits at the middle). */
export const blorpNear = (m) => nearest(m, BLORP, 3, (i) => i >= DIARY_WORDS);

/** Which jobs blorp does right now, given its lines (keys of BLORP_LINES). */
export function jobsNow(m, lineKeys) {
  const near = blorpNear(m);
  if (near.length < 3) return [];
  const kinds = new Set(lineKeys.map((k) => BLORP_LINES.find((l) => l.key === k)?.kind));
  return KINDS.filter((g) => kinds.has(g) && near.every((n) => groupOf(n.i) === g));
}

/** How many diary words have a nearest neighbour (by cosine) from their own group. */
export function sameGroupCount(m) {
  let n = 0;
  for (let i = 0; i < DIARY_WORDS; i++) {
    const nn = nearest(m, i, 1, (j) => j >= DIARY_WORDS)[0];
    if (nn && groupOf(nn.i) === groupOf(i)) n++;
  }
  return n;
}
