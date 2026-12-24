// ouch.js: ways to say how wrong Siggy was.
// This is the real code the toy runs, shown as it is. No libraries.

// Her guess is a lean: above 0 leans "toy", below 0 leans "not a
// toy", and the bigger the number, the surer she is.
// The truth is +1 for a toy and -1 for anything else.

// How right she was: her lean times the truth. Positive means she
// leaned the right way; the bigger, the more sure and right.
export const howRight = (lean, truth) => lean * truth;

// Her share for the truth, from the sigmoid in Toy 1.1.
export const shareFor = (m) => 1 / (1 + Math.exp(-m));

// Each loss turns "how right" (m) into an ouch.
export const losses = {
  // the truth minus her lean, squared (always the same as this)
  squared: (m) => (1 - m) ** 2,
  // zero once she's right by at least 1, then stops caring
  hinge: (m) => Math.max(0, 1 - m),
  // log loss: minus the log of her share for the truth
  log: (m) => Math.log(1 + Math.exp(-m)),
  // squared again, but on her share for the truth (0 to 1)
  share: (m) => (1 - shareFor(m)) ** 2,
};

// The slope of each ouch: which way, and how hard, learning
// would push her. null means a sharp corner (hinge at m = 1).
export const slopes = {
  squared: (m) => -2 * (1 - m),
  hinge: (m) => (m === 1 ? null : m < 1 ? -1 : 0),
  log: (m) => -1 / (1 + Math.exp(m)),
  share: (m) => -2 * shareFor(m) * (1 - shareFor(m)) ** 2,
};
