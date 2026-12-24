// steps.js · the guided tour of Toy 3.3, "Squeeze and Rebuild", as data.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (GPT's review): a guess before any reveal; the line comes from how the rebuilder works,
//   not from the squeeze alone; each thing is its own answer; "settled" isn't proof; the biggest
//   miss is a first candidate, not a verdict; masking and swamping told apart.
//
// Practical: `set` can put the twelve starting points back (points: "start"), start the squeezer
// from its first guess (fresh: true), pick what a tap does (brush: "probe" reads a thing, "1" adds
// one), and show Pearson's line (pca). Steps 4 and 5 keep whatever the learner trained in step 3;
// step 6 keeps the trained squeezer and puts the points back. No preset trains, so every tick is
// the learner's (tests/autoencoder.test.js checks).
// Philosophical: Siggy tries to say two things with one word and finds out which things won't fit
// in it. The ones that won't fit are the interesting ones, until enough of them gang up.

export const SHOW_ALL = ["line", "train", "numbers", "squeeze", "probe", "points", "pca", "odd"];

export const STEPS = [
  {
    id: "map",
    title: "Two numbers each",
    face: "amazed",
    say: "Every thing on this map has two numbers. Across: how big it is. Up: how heavy it is. Both run from 0 to 1. Mostly, bigger things weigh more, so the things line up from the corner. That makes me wonder: could I get by with just one number for each thing?",
    task: "Make a guess and keep it: which thing will one number rebuild worst, once I've learned?",
    show: [],
    set: { points: "start", fresh: true, brush: "probe", pca: false },
  },
  {
    id: "squeeze",
    title: "Squeeze, then rebuild",
    face: "happy",
    say: "My squeezer turns a thing's two numbers into one number. My rebuilder starts at one spot and moves in one fixed direction; the one number says how far. That's why every rebuild lands on one line, the purple one. Nobody labels these things: each thing's own two numbers are the answer I check its rebuild against. The orange gaps show how far each rebuild missed. My first try keeps the size and guesses a middling weight.",
    task: "Tap a thing to read it: its one number, its rebuild, its miss. Which things does my first try rebuild worst?",
    show: ["line", "squeeze", "probe", "numbers"],
    set: { points: "start", fresh: true, brush: "probe", pca: false },
  },
  {
    id: "train",
    title: "Learning to squeeze",
    face: "amazed",
    say: "Each step nudges both halves at once, the squeezer and the rebuilder, aiming to shrink the average squared miss. Nobody tells me which line to use. When my misses stop shrinking, I say I've settled. Press Play and watch the line turn.",
    task: "Press Play. Where does my line end up?",
    show: ["line", "train", "squeeze", "probe", "numbers"],
    set: { points: "start", fresh: true, brush: "probe", pca: false },
  },
  {
    id: "pearson",
    title: "Pearson's line",
    face: "blep",
    say: "In 1901 the statistician Karl Pearson asked for the line that comes closest to a cloud of points, measuring each gap straight across, at right angles to the line. It's the first line of what's now called principal component analysis, PCA. Nobody told my squeezer about it.",
    task: "Switch on Pearson's line (green, dashed). How far apart are the two lines? The angle is under “My squeeze”.",
    show: ["line", "train", "squeeze", "probe", "numbers", "pca"],
    set: { brush: "probe", pca: true },
  },
  {
    id: "odd",
    title: "The odd one out",
    face: "happy",
    say: "Here's what a squeeze is good for. Things that fit the pattern rebuild well; things that don't, don't. Once I've settled, the thing I rebuild worst is my first candidate for odd. The ring marks it. (Every bunch of things has a biggest miss, so it's a place to start looking, not a verdict.)",
    task: "Who wears the ring now? Was your guess from step 1 right? Tap the ringed thing and the next worst to compare their gaps.",
    show: ["line", "train", "squeeze", "probe", "numbers", "pca", "odd"],
    set: { brush: "probe" },
  },
  {
    id: "masking",
    title: "A crowd can hide",
    face: "puzzled",
    say: "A catch. Squared misses let far things pull hard. Here one odd thing only tilts my line a little. But a crowd of odd things off on the other diagonal can swing my line right over to them. Then they rebuild nicely and hide their oddness (statisticians call that masking), and ordinary things start to look odd instead (swamping).",
    task: "With “Add a thing” on, add odd things near the top-left and bottom-right corners, then press Play. How many does it take to swing my line over? Watch the “turn” reading.",
    show: SHOW_ALL,
    set: { points: "start", brush: "1", pca: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one. Train me until I settle on Pearson's line. Make a new odd one of your own. Then swing my line with a crowd.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", fresh: true, brush: "probe", pca: false },
  },
];
