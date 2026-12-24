// world.js · Toy 12.1's world: one sentence with three endings, and the word "it" deciding where to look.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
//
// Practical: every word has a key (two numbers: what it offers anyone looking) and a value (two
// numbers: what it hands over). We made them by hand, on a 0.1 grid so every hand calculation on
// the page comes out exact to two decimals. "it" is the looking word; its query is the one thing
// the learner moves (also on a 0.1 grid, from −3 to 3 each way). Each ending keeps its own query, so
// switching sentences doesn't lose your aim.
//
// The challenge has three targets, judged on the shares as the page prints them (two decimals,
// largest-remainder rounded so they add up to 1.00): "squeaked" wants "it" to give the mouse 0.70
// or more; "hungry" wants Siggy at 0.70 or more; "fast" is honestly ambiguous, so it wants the two
// split, each between 0.40 and 0.50. The starting query (short, pointing nowhere useful) meets none.
//
// Philosophical: in a real network nobody hand-sets a key or a query; they're computed from the
// words and learned (Toy 12.2). Setting one by hand is how you find out what it has to do.

import { attend } from "../../widgets/attention/attention.js";
import { roundShares } from "../../widgets/bars/display.js";

export const WORDS = {
  Siggy: { key: [-1.0, 1.7], value: [-1.4, 1.2] },
  chased: { key: [-1.5, -0.8], value: [-1.2, -1.2] },
  the: { key: [0.3, -0.4], value: [0.2, -0.3] },
  mouse: { key: [1.0, 1.7], value: [1.4, 1.2] },
  because: { key: [0.0, -1.2], value: [0.6, -1.4] },
  it: { key: [1.2, -0.6], value: [0.0, 0.1] },
  squeaked: { key: [1.8, -0.2], value: [1.6, -0.6] },
  was: { key: [-0.4, -0.6], value: [-0.3, -0.7] },
  hungry: { key: [-1.6, -0.4], value: [-1.6, -0.5] },
  fast: { key: [1.4, 0.4], value: [1.1, -0.1] },
};
const BASE = ["Siggy", "chased", "the", "mouse", "because", "it"];
export const ENDINGS = [
  { key: "squeaked", words: [...BASE, "squeaked"], who: "the mouse" },
  { key: "hungry", words: [...BASE, "was", "hungry"], who: "Siggy" },
  { key: "fast", words: [...BASE, "was", "fast"], who: "either" },
];
export const LOOKER = BASE.indexOf("it");
export const SIGGY = BASE.indexOf("Siggy");
export const MOUSE = BASE.indexOf("mouse");
export const RANGE = { min: -3, max: 3, step: 0.1 };
export const START_QUERY = [0.5, -0.5];
export const VALUE_RANGE = 2;

/** "it" looking, in one ending, with a query. */
export function look(endingKey, query) {
  const e = ENDINGS.find((x) => x.key === endingKey);
  if (!e) throw new Error(`world.js: no ending "${endingKey}"`);
  const keys = e.words.map((w) => WORDS[w].key), values = e.words.map((w) => WORDS[w].value);
  return { words: e.words, keys, values, ...attend(query, keys, values) };
}
/** Shares as the page prints them: two decimals, adding up to exactly 1.00. */
export const shown = (shares) => roundShares(shares, 2);

export const TARGETS = [
  { key: "squeaked", name: "Squeaked", short: "mouse \u2265 0.70", want: "in \u201c\u2026because it squeaked\u201d, \u201cit\u201d gives the mouse 0.70 or more",
    test: (p) => p[MOUSE] >= 0.7 },
  { key: "hungry", name: "Hungry", short: "Siggy \u2265 0.70", want: "in \u201c\u2026because it was hungry\u201d, \u201cit\u201d gives Siggy 0.70 or more",
    test: (p) => p[SIGGY] >= 0.7 },
  { key: "fast", name: "Fast", short: "split, 0.40\u20130.50 each", want: "in \u201c\u2026because it was fast\u201d, \u201cit\u201d splits its attention: Siggy and the mouse each get 0.40 to 0.50",
    test: (p) => p[SIGGY] >= 0.4 && p[SIGGY] <= 0.5 && p[MOUSE] >= 0.4 && p[MOUSE] <= 0.5 },
];

/** Is this ending's target met with this query? (judged on the printed shares) */
export function hits(endingKey, query) {
  const t = TARGETS.find((x) => x.key === endingKey);
  return t.test(shown(look(endingKey, query).shares));
}
