// say.js · plain words for the landscape toys' challenge lines (downhill, minibatch, scaling, cliffs,
// optimizers, newton): lists said the way people say them, field-note news, and which way to turn a
// knob toward settings that are known to work.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: pure functions, no DOM. Each toy builds its own sentence for #challenge-status (the line
// lib/tour.js mirrors into the pinned stage) from these pieces and its own numbers.
//
// Philosophical: a 14-year-old played Toy 1.1 and couldn't tell when she'd won. The walk itself was
// never the problem; the page said "On her cushion!" and left her to work out whether that was the
// challenge. These helpers exist so every walk ends with a sentence that answers the question she
// was actually asking: did that count, and if not, which way do I go?

/** "a", "a and b", "a, b and c". */
export const andList = (xs) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** "✓ New field note: Zigzag." for the notes first earned on this walk (keys, in NOTES order), or "". */
export function newsWords(keys, notes, noun = "field note") {
  const names = notes.filter((n) => keys.includes(n.key)).map((n) => n.name);
  return names.length ? `\u2713 New ${noun}${names.length > 1 ? "s" : ""}: ${andList(names)}.` : "";
}

/** "Still to find: Tiny steps and Zigzag." for the notes not earned yet, or "" when every one is. */
export function stillWords(notes, have, verb = "find") {
  const left = notes.filter((n) => !have[n.key]).map((n) => n.name);
  return left.length ? `Still to ${verb}: ${andList(left)}.` : "";
}

/** Which way a slider value has to move to reach values known to work (`working`, from the toy's own
 *  search of every setting): "bigger", "smaller", or null when it's already inside or nothing works. */
export function toward(value, working) {
  if (!working.length) return null;
  if (value < Math.min(...working)) return "bigger";
  if (value > Math.max(...working)) return "smaller";
  return null;
}

/** Join sentence pieces with single spaces, skipping empty ones. */
export const say = (...parts) => parts.filter(Boolean).join(" ");
