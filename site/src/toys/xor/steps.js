// steps.js · the guided tour of Toy 1.8, "The XOR Heartbreak", as data.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews, GPT and Gemini): it takes two helpers AND a bend, not "the bend instead
//   of more neurons" (one bent helper is still one straight cut); the green lines are where each
//   helper's answer crosses zero, not borders, and the purple ink is the only border; her score
//   (0 to 1, "fun" above 0.5) is defined; what the S does is said plainly (it levels off); 12
//   things, three per corner, said up front; the perceptron is defined here, not borrowed.
//
// Practical: `set` can put the starting points back (points: "start"), choose Siggy's brain (mode:
// "line" one straight line, "bend" a hidden layer with tanh, "flat" a hidden layer with no bend),
// and start that brain fresh (fresh: true; the network starts from seed 7). Presets never train
// anything, so every challenge tick needs the learner's own Step or Play (tests/xor.test.js).
// Philosophical: the order is the argument. One line fails. Two helpers with a bend succeed. Two
// helpers without the bend fail exactly like one line. It takes both.

export const SHOW_ALL = ["points", "line", "hand", "train", "mode", "numbers", "hidden"];

export const STEPS = [
  {
    id: "fun",
    title: "Just enough is fun",
    face: "amazed",
    say: "Here's how I judge a toy. One trick at a time is fun: the feather wiggles but stays quiet, the paper bag sits still but crinkles. A sock does nothing: boring. The robot vacuum wiggles AND roars: far too much. Each corner of my map has three things like that, twelve in all.",
    task: "Find the four pictured things. Which two corners are fun?",
    show: [],
    set: { points: "start", mode: "line", fresh: true },
  },
  {
    id: "line",
    title: "One line, best try",
    face: "puzzled",
    say: "Can one straight line put both fun corners on one side and both boring-or-scary corners on the other? My line is one neuron, a perceptron: a score from two pulls and a mood, “fun” on the orange side of the line, “not fun” on the lilac side. Toy 1.2 is all about it.",
    task: "Drag the two round knobs (Flip sides helps). How many of the 12 can you get right?",
    show: ["line", "hand", "numbers"],
    set: { points: "start", mode: "line", fresh: true },
  },
  {
    id: "heartbreak",
    title: "Heartbreak",
    face: "puzzled",
    say: "The best any line can do here is 9 of 12: one corner always lands on the wrong side. It's not my drawing. The fun corners sit on one diagonal and the others on the other diagonal, and no straight line can cut one diagonal away from the other.",
    task: "Press Play and let my learning rule try. Does it ever settle?",
    note: "This puzzle is called XOR, “exclusive or”: fun when exactly one trick is on.",
    show: ["line", "hand", "train", "numbers"],
    set: { points: "start", mode: "line", fresh: true },
  },
  {
    id: "bend",
    title: "Helpers with a bend",
    face: "amazed",
    say: "What if I had helpers? A hidden layer: two small neurons. Each scores a thing like a straight line, with its own pulls and bias, then squashes the total through an S, like my tail, so its answer levels off between −1 and 1. I weigh their two answers into my score, from 0 to 1. Above 0.5, I say fun.",
    task: "Press Play. Each dashed green line shows where one helper's answer crosses zero. Watch them move, and watch my purple border start to curve.",
    note: "The paler the wash, the closer my score is to 0.5. A confident score can still be wrong.",
    show: ["line", "train", "mode", "numbers"],
    set: { points: "start", mode: "bend", fresh: true },
  },
  {
    id: "teamwork",
    title: "Two fences, one border",
    face: "happy",
    say: "From this start, one helper's green line ends up across the sock's corner and the other's across the vacuum's. Their leveled-off answers add up to a fun stripe between them, but the green lines aren't my border: the purple ink is, the exact place my score crosses 0.5. Neither helper could do it alone.",
    task: "Press Reset, then Step slowly and watch the green lines find their places. Then try New start: a different beginning can find a different answer, or take far longer.",
    show: SHOW_ALL,
  },
  {
    id: "flat",
    title: "Take the bend out",
    face: "puzzled",
    say: "Now the big question. Was it having helpers, or the bend? Keep both helpers, but take away their S, so each one hands on its straight-line total as it is.",
    task: "Press Play and watch for a while. Does my border ever curve?",
    note: "Adding straight-line totals together gives another straight-line total, so without a bend two helpers are one line in disguise. It takes helpers AND a bend.",
    show: SHOW_ALL,
    set: { mode: "flat", fresh: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things, and the tracker under my map ticks each one. Get one line to its best. Solve the puzzle with helpers that bend. Then take the bend out, train, and watch the border stay straight.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", mode: "line", fresh: true },
  },
];
