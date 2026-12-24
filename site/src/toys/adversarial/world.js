// world.js · Toy 12.4's little world: twenty strangers' digits, the record for each, the push, the
// challenge.
// v0.1 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//
// Practical: the digits are Toy 1.9's twenty examples, two of each, real handwriting from the 13
// writers its reader never trained on (UCI optdigits' test set), as the 64 counts the reader sees.
// The reader is Toy 1.9's too, unchanged. Everything the page states about a digit comes from
// fool.js (verdict, tap, push) and search.js (fewest), and is checked by tests/adversarial.test.js.
//
//   EXAMPLES                 [{ key, i, digit, counts, rows }]: key "d5a" is the first 5, and so on
//   edited(state)            how many squares differ from the writer's
//   firstFool(counts, digit) the smallest push (in levels, 1 to MAX_EPS) that fools the reader
//   CHALLENGE, judgeChallenge(progress, ex, counts, record, assisted)
//
// Philosophical: the reader in this toy is one learners already trust, from Toy 1.9, where it read
// strangers' digits right 96.8% of the time. Fooling a stranger to you proves little; fooling a
// friend you've watched succeed is the lesson.

import data from "../digits/examples.json";
import { push, verdict } from "./fool.js";

export const MAX_EPS = 8;
export const GOODFELLOW_EPS = 4; // their MNIST ε of .25 of the ink range is 4 of our 16 levels

export const EXAMPLES = data.examples.map((e) => {
  const n = data.examples.filter((f) => f.digit === e.digit).indexOf(e);
  return { key: `d${e.digit}${"ab"[n]}`, i: e.i, digit: e.digit, counts: e.counts, rows: e.rows };
});
export const byKey = (key) => {
  const ex = EXAMPLES.find((e) => e.key === key);
  if (!ex) throw new Error(`world.js: no example called ${key}`);
  return ex;
};

/** How many squares of `counts` differ from the writer's. */
export const edited = (counts, original) => counts.reduce((n, c, i) => n + (c !== original[i] ? 1 : 0), 0);

/** The smallest push, in levels, that makes the reader read something else (null if none up to MAX_EPS). */
export function firstFool(counts, digit) {
  for (let eps = 1; eps <= MAX_EPS; eps++) if (verdict(push(counts, digit, eps), digit).fooled) return eps;
  return null;
}

// ---------- "Your turn" ----------
export const CHALLENGE = [
  { key: "fool", text: "Fool the reader: make it read a digit as a different one" },
  { key: "sure", text: "Make it sure of a wrong answer (a share of 90% or more)" },
  { key: "record", text: "Match the record on a digit that needs 2 or more squares" },
];
export const newProgress = () => ({ fool: false, sure: false, record: false });

/**
 * After the learner's own tap: tick whatever the bench now earns. `record` is the example's
 * search.js result; `assisted` is true after "Show me the fewest", until the learner starts over,
 * so a shown answer never earns a tick.
 */
export function judgeChallenge(progress, ex, counts, record, assisted) {
  if (assisted) return [];
  const v = verdict(counts, ex.digit);
  const n = edited(counts, ex.counts);
  const fresh = [];
  if (v.fooled && !progress.fool) { progress.fool = true; fresh.push("fool"); }
  if (v.sure && !progress.sure) { progress.sure = true; fresh.push("sure"); }
  if (v.fooled && record.wrong.size >= 2 && n === record.wrong.size && !progress.record) { progress.record = true; fresh.push("record"); }
  return fresh;
}
