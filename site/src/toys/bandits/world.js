// world.js · toy 11.1, "Which Treat Jar?": four treat jars, their hidden chances, and the kittens.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: everything the bench, the page, the guide and the tests share. RATES are the jars'
// hidden chances of giving a treat (the learner can lift the lids to see them). Kittens are
// seeds: "kitten no. 53" is the same run of luck for everyone. STORY is the kitten whose greedy
// run gets stuck (tests/bandits.test.js checks it still does); CHALLENGE_KITTEN is one whose
// greedy run does NOT get stuck, so the challenge's "catch greedy stuck" needs the learner to go
// looking. GOALS are the challenge's lines for the two summers, and the page computes, at build
// time, which curiosity settings clear them.
//
// Philosophical: the jars look exactly alike on purpose. The only way to learn which one is best
// is the way Siggy learns it: by dipping in, and counting.

export const JARS = [
  { key: "fish", name: "the fish jar", short: "Fish", color: "#cf690f" },
  { key: "star", name: "the star jar", short: "Star", color: "#a87a08" },
  { key: "moon", name: "the moon jar", short: "Moon", color: "#4a0873" },
  { key: "heart", name: "the heart jar", short: "Heart", color: "#357526" },
];
export const RATES = [0.5, 0.3, 0.75, 0.6];
export const BEST = RATES.indexOf(Math.max(...RATES));

export const KITTENS = 200;             // how many kittens a "many kittens" run averages over
export const SUMMERS = { short: 1000, long: 10000 };
export const GOALS = { short: 40, long: 135 }; // challenge: fewer missed treats than this, on average
export const EPS = { min: 0, max: 0.3, step: 0.01, tour: 0.25 };
export const STORY = 53;                // greedy gets stuck on the heart jar
export const CHALLENGE_KITTEN = 1;      // greedy finds the moon jar: go and find one that doesn't
export const SHORT_RUN = 100;           // a single kitten's run: 100 tries

export const RULES = [
  { key: "you", label: "You pick" },
  { key: "greedy", label: "Greedy" },
  { key: "epsilon", label: "Curious (ε)" },
  { key: "ucb", label: "Benefit of the doubt" },
];
export const ruleName = (k) => ({ you: "you", greedy: "greedy", epsilon: "curious", ucb: "benefit of the doubt (UCB1)" })[k];

/** Her favorite jar: the one she has tried most (ties to the first). */
export const favorite = (b) => b.tries.indexOf(Math.max(...b.tries));
