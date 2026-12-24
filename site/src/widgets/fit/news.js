// widgets/fit/news.js · the field notes, said in words: a plain answer after every attempt.
// v0.1 · 24DEC2026 · Flame Johnson (verdict fixer vC)
//
// Practical: the fit toys (5.1, 5.2, 5.4, 5.7, 6.2) tick four field notes under the paper. On a
// phone that was an 11px chip and nothing more, so a move that earned nothing got no words at all,
// and a move that earned something got a tiny tick. Each toy now writes one sentence into
// #challenge-status after every render (tour.js mirrors it into the pinned stage's "Your turn"
// line, and the win banner quotes it):
//   solved       the toy's own win line
//   just earned  "✓ Too stiff! 1 of 4 notes. Next: <how to find the next one>."
//   not counted  "<why the tour's setting doesn't count, and what to do> 0 of 4 notes."
//   in progress  "<what's happening, e.g. Training…> 1 of 4 notes."
//   not yet      "Not yet: <what's wrong with this attempt, by name>. 1 of 4 notes."
// The toy supplies every phrase, from numbers it has just computed; this file only puts them in
// order, and remembers which notes the last move earned so the ✓ stays up until the learner moves
// again (a second render of the same setting mustn't flip "✓ Too stiff!" into "Not yet").
//
// Philosophical: a tick is a record; a sentence is an answer. Angie's 14-year-old (24 Dec 2026):
// "I can't tell when I've won." The toy always knew. Now it says so, and says what's missing.

/** "a", "a and b", "a, b and c". */
export const andList = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/**
 * Memory for what the learner's last move earned. `sig` is anything that changes when the learner
 * moves (a counter of their moves is simplest); the ✓ lasts exactly as long as `sig` stays put.
 */
export function createNews() {
  let keys = [], at = null;
  return {
    /** The move at `sig` just earned these notes (an empty list changes nothing). */
    earned(fresh, sig) { if (fresh.length) { keys = [...fresh]; at = sig; } },
    /** The notes earned at this very setting; none once the learner has moved on. */
    fresh(sig) { if (sig !== at) { keys = []; at = null; } return keys; },
  };
}

/**
 * The sentence for #challenge-status. NOTES: [{ key, name }]; notes: { key: true|false } so far;
 * fresh: keys the move on the bench just earned; counts: false while the bench holds the tour's own
 * setting (then `why` says so). `now` is a neutral sentence for a move still under way; `miss` (no
 * full stop) says what's wrong with a finished attempt; `next` (no full stop) how to find the next
 * note. `unit` names what's counted ("notes", "cases", ...).
 */
export function noteNews({ NOTES, notes, fresh = [], counts = true, why = "", now = "", miss = "", next = "", win, unit = "notes" }) {
  if (!Array.isArray(NOTES) || !NOTES.length) throw new Error("fit/news.js: noteNews needs the toy's NOTES");
  if (!win) throw new Error("fit/news.js: noteNews needs the toy's win line");
  const m = NOTES.length, got = NOTES.filter((n) => notes[n.key]).length;
  if (got === m) return win;
  const tally = `${got} of ${m} ${unit}.`;
  const named = NOTES.filter((n) => fresh.includes(n.key)).map((n) => n.name);
  if (named.length) return `\u2713 ${andList(named)}! ${tally}${next ? ` Next: ${next}.` : ""}`;
  if (!counts) return `${why} ${tally}`;
  if (now) return `${now} ${tally}`;
  return `Not yet: ${miss || "no new note here"}. ${tally}`;
}
