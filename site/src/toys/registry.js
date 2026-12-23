// registry.js · every toy in the series, built or planned.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: the home page reads this list. A toy goes live when its `status` is "live" and its
// page exists at /<slug>/. Seasons follow PLAN.md and Aggarwal's chapters.
// Philosophical: a table of contents written before the book. Planned toys are listed honestly
// as planned, so learners can see where the series is going and come back.

export const SEASONS = [
  { n: 1, title: "One neuron", book: "Aggarwal, ch. 1" },
  { n: 2, title: "How networks learn", book: "Aggarwal, ch. 2–3" },
  { n: 3, title: "When learning goes wrong", book: "Aggarwal, ch. 3–4" },
];

export const TOYS = [
  { n: 1, season: 1, slug: "pounce", status: "live", title: "To Pounce or Not to Pounce",
    blurb: "Teach Siggy when to pounce: set how hard each clue pulls her, watch her whiskers, tail and toe beans light up, and meet the sigmoid.",
    minutes: 10 },
  { n: 2, season: 1, slug: "perceptron", status: "planned", title: "Siggy's Perceptron",
    blurb: "Drop red and blue dots and watch a line learn, one mistake at a time." },
  { n: 3, season: 1, slug: "xor", status: "planned", title: "The XOR Heartbreak",
    blurb: "The puzzle one straight line can't solve, and why a second layer can." },
  { n: 4, season: 1, slug: "softmax", status: "planned", title: "Softmax & Loss Lab",
    blurb: "Turn scores into chances, and see how a model is told how wrong it was." },
  { n: 5, season: 2, slug: "blame", status: "planned", title: "Pass the Blame",
    blurb: "Backpropagation as a relay: who gets how much of the blame for a mistake?" },
  { n: 6, season: 2, slug: "hill", status: "planned", title: "The Loss Hill",
    blurb: "Gradient descent: walk downhill in the fog, one careful step at a time." },
  { n: 7, season: 3, slug: "optimizers", status: "planned", title: "The Optimizer Race",
    blurb: "Four ways down the same hill, racing side by side." },
  { n: 8, season: 3, slug: "fading", status: "planned", title: "The Fading Signal",
    blurb: "Why deep networks once stopped learning, and the fixes that saved them." },
  { n: 9, season: 3, slug: "too-good", status: "planned", title: "Too Good to Be True",
    blurb: "Overfitting: the model that memorized the answers and failed the test." },
];
