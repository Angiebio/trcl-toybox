// steps.js · the guided tour of Toy 3.2, "More Than Two Kinds", as data.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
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
    say: "Not everything is a toy or not a toy. Some things I chase, some I nap on, and some I run away from. Across: how much a thing moves. Up: how loud it is. Orange circles I chase, purple squares I nap on, green triangles I run away from.",
    task: "Find the laser pointer and the robot vacuum. They both move a lot, so why don't I treat them the same?",
    show: [],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "scores",
    title: "One score per kind",
    face: "happy",
    say: "One line can only say yes or no. For three kinds I keep three scores, one per kind, each with its own pulls and its own mood, and whichever score is biggest wins. Softmax turns the three scores into shares that add up to 100%, like in Toy 1.5. Right now all my numbers are zero, so it's a three-way tie everywhere.",
    task: "Tap anywhere on the map to read my shares there. Is there any spot that isn't a third each?",
    show: ["probe", "shares", "numbers"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "train",
    title: "Learning three ways at once",
    face: "amazed",
    say: "Each step, every thing raises its own kind's score a little and lowers the other kinds' scores, each by as much share as that kind wrongly claimed. Press Play and watch the map split into three territories, one per kind.",
    task: "Press Play. How many steps until every thing sits in its own kind's territory?",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "borders",
    title: "Borders are ties",
    face: "happy",
    say: "Each purple border is where two of my scores are exactly equal: one kind wins on one side, the other kind on the other. Every score is a straight-line score, so every border is a straight line, and the three of them meet at one spot.",
    task: "Drag the probe slowly across a border. Watch two shares trade places.",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { brush: "probe" },
  },
  {
    id: "shares",
    title: "Sure isn't the same as right",
    face: "puzzled",
    say: "Deep inside a territory my share for that kind gets close to 100%. That's a score, not a promise: it says how far that kind's score beats the others there, not how often I'd be right about a new thing in that spot. And where the three borders meet, all three scores tie: a third each.",
    task: "Find a spot where every kind gets at least a quarter.",
    note: "Whether a share of 90% comes true 90% of the time is called calibration. It has to be checked on new things.",
    show: ["line", "train", "numbers", "probe", "shares"],
    set: { brush: "probe" },
  },
  {
    id: "island",
    title: "One piece each",
    face: "puzzled",
    say: "Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap each kind's things. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own.",
    task: "With “Add chase” on, tap inside the nap things' rubber band, then press Play. Does the new toy ever get its own island?",
    show: ["line", "train", "numbers", "points", "bands", "probe", "shares"],
    set: { points: "start", brain: "softmax", fresh: true, brush: "1", bands: true },
  },
  {
    id: "perceptron",
    title: "Another teacher",
    face: "happy",
    say: "The multiclass perceptron keeps one score per kind too. When it's wrong about a thing, it raises the right kind's score and lowers the kind that wrongly won, and it stops at the first sort with no mistakes. Its borders are straight lines as well, but it only says which kind wins, not by how much.",
    task: "Press Play. Do its territories end up where softmax's did?",
    show: ["line", "train", "brain", "numbers", "probe", "shares"],
    set: { points: "start", brain: "perceptron", fresh: true, brush: "probe", bands: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one. Train softmax until it sorts all three kinds. Find the three-way tie. Then hide a toy where no territory can reach it.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", brain: "softmax", fresh: true, brush: "probe", bands: false },
  },
];
