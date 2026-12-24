// ouch.js: ways to say how wrong Siggy was.
// This is the real code the toy runs, shown as it is. No libraries.

// Her guess is a lean: above 0 leans "toy", below 0 leans "not a
// toy", and the further from 0, the more strongly she leans.
// The truth is +1 for a toy and -1 for anything else.

// How right she was: her lean times the truth. Positive means she
// leaned the right way; the bigger, the more sure and right.
export const howRight = (lean, truth) => lean * truth;

// The sigmoid from Toy 1.1. shareFor(lean) is her chance of "toy";
// shareFor(howRight) is the chance she gave to what really appeared.
export const shareFor = (m) => 1 / (1 + Math.exp(-m));

// Each loss turns "how right" (m) into an ouch.
export const losses = {
  // the truth minus her lean, squared (always the same as this)
  squared: (m) => (1 - m) ** 2,
  // zero once she's right by at least 1, then stops caring
  hinge: (m) => Math.max(0, 1 - m),
  // log loss: minus the log of the chance she gave the truth
  log: (m) => Math.log(1 + Math.exp(-m)),
  // squared again, but on the chance she gave the truth (0 to 1)
  share: (m) => (1 - shareFor(m)) ** 2,
};

// The slope of each ouch as "how right" changes: how steeply the
// ouch tilts. Learning heads downhill, against the slope.
// null means a sharp corner (hinge at m = 1).
export const slopes = {
  squared: (m) => -2 * (1 - m),
  hinge: (m) => (m === 1 ? null : m < 1 ? -1 : 0),
  log: (m) => -1 / (1 + Math.exp(m)),
  share: (m) => -2 * shareFor(m) * (1 - shareFor(m)) ** 2,
};

// On the graph, across is her lean, not "how right". Since how
// right = lean x truth, the slope on her lean is the truth times
// the slope above (for the dog, every slope flips its sign).
export function slopeOnLean(key, lean, truth) {
  const m = slopes[key](howRight(lean, truth));
  return m === null ? null : truth * m;
}
