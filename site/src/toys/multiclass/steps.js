// steps.js · the guided tour of Toy 3.2, "More Than Two Kinds", as data.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.3 (Gemini's review): a border is a straight piece that stops where a third kind takes the
//   lead; a share is "an estimate, not a promise" (a score is the raw number here); the hidden thing
//   can't be reached by an island OR a bay (no holes AND no dents); step 6 says "Add chase" is
//   already on; step 7 says it put the starting points back (its preset always did).
//   v0.2 (GPT's review): borders are ties for the lead; the limit is straight-line scores, not
//   "one score per kind"; a step combines every thing's ask, so one thing can lose ground; the
//   shapes are the answers she was told; "no island" means something stays wrong; the perceptron
//   shows raw scores; the near-tie has a ceiling.
//
// Practical: `set` can put the twelve starting points back (points: "start"), pick the brain
// ("softmax" or "perceptron") and start it fresh from all zeros (fresh: true), pick what a tap on
// the map does (brush: "probe" reads the map, "1" adds a chase toy), and switch the rubber bands
// on (bands). Presets never train: every tick needs the learner's own Step or Play
// (tests/multiclass.test.js checks). Steps 4 and 5 keep whatever the learner trained in step 3.
// Philosophical: Siggy already knows how to say yes or no. The surprise here is how little has
// to change to say "which one": keep a score for each, and let the biggest win.

export const SHOW_ALL = ["line", "train", "brain", "numbers", "probe", "shares", "points", "bands"];

export const STEPS = [
  {
    id: "map",
    title: "Three kinds of things",
    face: "amazed",
    say: "Not everything is a toy or not a toy. Some things I chase, some I nap on, and some I run away from. Across: how much a thing moves. Up: how loud it is. Orange circles I chase, purple squares I nap on, green triangles I run away from. Those shapes are the answers I was told; to guess, I only get the two numbers.",
    task: "Find the laser pointer and the robot vacuum. They both move a lot, so why don't I treat them the same?",
    show: [],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "scores",
    title: "One score per kind",
    face: "happy",
    say: "One line can only say yes or no. For three kinds I keep three scores, one per kind, each with its own pulls (weights) and its own mood (bias, a starting lean), and whichever score is biggest wins. Softmax turns the three scores into shares that add up to 100%, like in Toy 1.5. Right now all my numbers are zero, so it's a three-way tie everywhere.",
    task: "Tap anywhere on the map to read my shares there. Is there any spot that isn't a third each?",
    show: ["probe", "shares", "numbers"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "train",
    title: "Learning three ways at once",
    face: "amazed",
    say: "Each step, every thing asks for more share for its own kind and less for the kinds that wrongly claimed it, and I combine all those asks into one nudge to my numbers. One thing can lose a little ground while the group gains. Press Play and watch the map split into three territories, one per kind.",
    task: "Press Play. How many steps until every thing sits in its own kind's territory? Does Play stop there?",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "borders",
    title: "Borders are ties",
    face: "happy",
    say: "Each purple border is where two kinds tie for the lead: one kind wins on one side, the other on the other. Every score is a straight-line score, so every border is straight, and it stops where a third kind takes the lead. On these points the three borders meet at one spot.",
    task: "Drag the probe slowly across a border. Watch two shares trade places.",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { brush: "probe" },
  },
  {
    id: "shares",
    title: "Sure isn't the same as right",
    face: "puzzled",
    say: "Deep inside a territory my share for that kind gets close to 100%. That's an estimate, not a promise: it says how far that kind's score beats the others there, not how often I'd be right about a new thing in that spot. And where the three borders meet, all three scores tie: a third each.",
    task: "Find a near-tie: a spot where every kind gets between a quarter and 40%.",
    note: "Whether a share of 90% comes true 90% of the time is called calibration. It has to be checked on new things.",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { brush: "probe" },
  },
  {
    id: "island",
    title: "One piece each",
    face: "puzzled",
    say: "Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap the things I was told about, wherever my guesses land. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own, and the chase territory can't reach in with a bay either. Something has to stay wrong.",
    task: "“Add chase” is already on: tap inside the nap things' rubber band, then press Play. What do I give up?",
    show: ["line", "train", "numbers", "points", "bands", "probe", "shares"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "1", bands: true },
  },
  {
    id: "perceptron",
    title: "Another teacher",
    face: "happy",
    say: "The multiclass perceptron keeps one straight-line score per kind too. When it's wrong about a thing, it raises the right kind's score and lowers the kind that wrongly won, and it stops as soon as every answer is right, if that's possible. Its borders are straight as well, and its probe shows raw scores without turning them into percentages.",
    task: "I've put the starting points back. Press Play. Do its territories end up where softmax's did?",
    show: ["line", "train", "brain", "numbers", "probe", "shares"],
    set: { points: "start", brain: "perceptron", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one. Train softmax until it sorts all three kinds. Find a near three-way tie. Then hide a thing inside another kind's rubber band and see what I give up.",
    task: "The details are just below, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
];
