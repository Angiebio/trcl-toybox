// steps.js · the guided tour of Toy 1.8, "The XOR Heartbreak", as data.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: `set` can put the starting points back (points: "start"), choose Siggy's brain (mode:
// "line" one straight line, "bend" a hidden layer with tanh, "flat" a hidden layer with no bend),
// and start that brain fresh (fresh: true; the network starts from seed 7). Presets never train
// anything, so every challenge tick needs the learner's own Step or Play (tests/xor.test.js).
// Philosophical: the order is the argument. One line fails. Two helpers with a bend succeed. Two
// helpers without the bend fail exactly like one line. So it was never the helpers: it was the bend.

export const SHOW_ALL = ["points", "line", "hand", "train", "mode", "numbers", "hidden"];

export const STEPS = [
  {
    id: "fun",
    title: "Just enough is fun",
    face: "amazed",
    say: "Here's how I judge a toy. One trick at a time is fun: the feather wiggles but stays quiet, the paper bag sits still but crinkles. A sock does nothing: boring. The robot vacuum wiggles AND roars: far too much.",
    task: "Find the four things on the map. Which two corners are fun?",
    show: ["points"],
    set: { points: "start", mode: "line", fresh: true },
  },
  {
    id: "line",
    title: "One line, best try",
    face: "puzzled",
    say: "Can one straight line put both fun corners on one side and both boring-or-scary corners on the other? My line is a perceptron, like Toy 1.2's.",
    task: "Drag the two round knobs (Flip sides helps). How many of the 12 can you get right?",
    show: ["points", "line", "hand", "numbers"],
    set: { mode: "line", fresh: true },
  },
  {
    id: "heartbreak",
    title: "Heartbreak",
    face: "puzzled",
    say: "The best any line can do here is 9 of 12: one corner always lands on the wrong side. It's not my drawing. The fun corners sit on one diagonal and the others on the other diagonal, and no straight line can cut one diagonal away from the other.",
    task: "Press Play and let my learning rule try. Does it ever settle?",
    note: "This puzzle is called XOR, “exclusive or”: fun when exactly one trick is on.",
    show: ["points", "line", "hand", "train", "numbers"],
    set: { mode: "line", fresh: true },
  },
  {
    id: "bend",
    title: "Helpers with a bend",
    face: "amazed",
    say: "What if I had helpers? A hidden layer: two small neurons that each draw their own line (the dashed green ones), and one more neuron that weighs their answers. Each helper bends its answer through an S, like my tail. In the textbooks that S is tanh.",
    task: "Press Play. Watch the green lines move and my border start to curve.",
    show: ["points", "line", "train", "mode", "numbers"],
    set: { mode: "bend", fresh: true },
  },
  {
    id: "teamwork",
    title: "Two fences",
    face: "happy",
    say: "From this start, one green line ends up fencing off the sock's corner and the other fences off the vacuum's. I say “fun” only in the stripe between the two fences. Neither helper could do it alone; together, with the bend, they can.",
    task: "Press Reset, then Step slowly and watch the fences find their places. Then try New start: a different beginning can find a different answer, or sometimes get stuck.",
    show: SHOW_ALL,
  },
  {
    id: "flat",
    title: "Take the bend out",
    face: "puzzled",
    say: "Now the big question. Was it the helpers, or the bend? Keep both helpers, but take away their S, so each passes its total straight through.",
    task: "Press Play and watch for a while. Does my border ever curve?",
    note: "Adding straight-line scores together gives another straight-line score. Without a bend, two helpers are just one line in disguise.",
    show: SHOW_ALL,
    set: { mode: "flat", fresh: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things, and the tracker under my map ticks each one. Get one line to its best. Solve the puzzle with a bend. Then take the bend out, train, and watch it stay straight.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", mode: "line", fresh: true },
  },
];
