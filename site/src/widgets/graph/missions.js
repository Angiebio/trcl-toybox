// missions.js · the graph toys' mission line (Toys 2.1 blame, 2.5 gradcheck, 4.2 fading, 4.5 skip): after
// every change, one sentence that says which mission just landed, or what the next one still needs.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: missionLine() builds the sentence from what the toy already computes (its MISSIONS, the
// set it has ticked, meets() for right now, and whether the setting is the learner's own). The toy
// supplies two small functions: `why(m)`, the first condition of mission m that isn't met yet, in
// words with today's numbers ("the pull's blame is +0.120; it needs to be below 0"), and `fits(m)`,
// whether m is the mission the player is plausibly working on (the right relay, the right bend).
// The toy writes the sentence into #challenge-status (the live region in "Try this") and, through
// showLine(), into a visible line under the tracker: graph toys have no pinned .stage-col for
// lib/tour.js's stage line, so this is theirs, in the same look (.stage-say).
//
// Philosophical: a small green tick in a row of grey circles is a record, not an answer. A player who
// moved a slider is asking "was that it?", and the honest reply names the mission and the number.

/**
 * The sentence for the mission line, or null once every mission is done (the toy says its own win).
 * fresh: the key of the mission ticked most recently (it's praised while it's still met right now).
 */
export function missionLine({ missions, done, now, touched, fresh = null, why, fits = () => true }) {
  const left = missions.filter((m) => !done.has(m.key));
  if (!left.length) return null;
  const n = done.size, of = missions.length;
  const title = (m) => `\u201c${m.title}\u201d`;
  const f = fresh && done.has(fresh) && now[fresh] ? missions.find((m) => m.key === fresh) : null;
  if (f) return `\u2713 ${f.title}! ${n} of ${of} missions done. Next: ${title(left[0])}.`;
  const freebie = left.find((m) => now[m.key]);
  if (freebie && !touched) return `That meets ${title(freebie)}, but it's the tour's own setting: change something to make it yours.`;
  const focus = left.find(fits) || left[0];
  return touched
    ? `Not yet for ${title(focus)}: ${why(focus)}. ${n} of ${of} done.`
    : `Next, ${title(focus)}: ${why(focus)}. ${n} of ${of} done.`;
}

/** Fill the visible line under the tracker. It's aria-hidden in the markup: #challenge-status already
 *  speaks for itself (aria-live), and saying it twice is noise. */
export function showLine(el, text, visible = true) {
  const t = el.querySelector(".stage-say__t");
  if (t.textContent !== (text || "")) t.textContent = text || "";
  el.hidden = !visible || !text;
}

/** A blame or slope in words that never rounds a tiny number to a false zero. */
export function exactWords(v, fmtSigned) {
  if (v === 0) return "exactly 0";
  if (Math.abs(v) < 0.0005) return v > 0 ? "just over 0" : "just under 0";
  return fmtSigned(v);
}
