// steps.js · the guided tour of Toy 4.8, "Keep It Steady", as data.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/batchnorm-v1/): the S-curve is Siggy's own, with batch
//   norm just before it, as in the paper; "different answers" are counted to two decimals and said
//   so, and why a flat end matters (almost no slope, almost no learning signal); the training button
//   is said to imitate one kind of change; steadying on and off compared on the same totals; her
//   dials undo one batch, not every batch, and beta takes over her bias; in use means saved
//   statistics, whatever the number of things, and "its own numbers" is a what-if.
// v0.1: first build.
//
// Practical: step 1's ask is the goal's first move (press "The layers before her learn"). `show`
// reveals parts of the bench a few at a time (totals, drift, steady, batch, dials, use, stats);
// `set` puts the world back to a known place. Every preset starts from the first batch at the start
// of training, steadying off, stretch 1 and shift 0, and no preset solves a challenge item
// (tests/batchnorm.test.js checks; credit counts only in the challenge step and free play anyway).
// Philosophical: Siggy is the neuron here, standing on ground that keeps moving. She doesn't explain
// batch norm; she needs it, tries it, and is surprised by what it can and can't do.

export const SHOW_ALL = ["totals", "drift", "steady", "batch", "dials", "use", "stats"];
const FRESH = { reset: true };

export const STEPS = [
  {
    id: "drift",
    title: "The ground moves",
    face: "puzzled",
    say: "I'm a neuron in the middle of a network. A batch of six things comes through, six examples, and the layers before me hand me a total for each one: how strongly it shows the one clue I watch for. I read each total through my S-curve. In its steep middle, different totals give clearly different answers. But the layers before me are learning too, and every time they change, my totals shift and stretch. I didn't do anything!",
    task: "Press \u201cThe layers before her learn\u201d a few times and watch my S. How many different answers do I give my six things?",
    note: "Out on a flat end of my S, different totals give answers that differ only in the third decimal place or beyond, and the S is so flat there that a nudge to my total hardly changes my answer, so learning gets almost no signal (Toy 4.2, The Fading Signal).",
    show: ["totals", "drift"],
    set: FRESH,
  },
  {
    id: "steady",
    title: "Keep it steady",
    face: "amazed",
    say: "Here's the trick, batch normalization. Before my totals go into my S, take away the batch's average, then divide by its spread. Now whatever the layers before me do to all six at once, my steadied totals have an average of 0 and a spread of 1 (to two decimals).",
    task: "Tick \u201cKeep it steady\u201d and untick it: same totals, what changes on my S? Then tick it and press \u201cThe layers before her learn\u201d again.",
    note: "Our button imitates one kind of change: it shifts and stretches all six totals together, plus a small reshuffle. Batch norm cancels the shift and the stretch, and lets the reshuffle through. Real training can move each total its own way. And why steadying helps a network learn is still argued about: more in the science below.",
    show: ["totals", "drift", "steady", "stats"],
    set: FRESH,
  },
  {
    id: "together",
    title: "Batch-mates",
    face: "puzzled",
    say: "Something odd: my steadied total for one thing depends on the other five. They share an average and a spread, so if one thing's total moves, all six steadied totals move. And the same thing in a different batch can get a different steadied total.",
    task: "Drag one total and watch all six steadied totals. Then press \u201cNew batch\u201d: if a thing stays in, does its steadied total stay the same?",
    show: ["totals", "drift", "steady", "batch", "stats"],
    set: { reset: true, steady: true },
  },
  {
    id: "dials",
    title: "My own stretch and shift",
    face: "blep",
    say: "An average of 0 and a spread of 1 isn't always what's best for me. So I get two dials of my own: a stretch (gamma, \u03b3) and a shift (beta, \u03b2). After steadying, I multiply by the stretch and add the shift. In a real network, training tunes these two like a weight and a bias; my shift even takes over my old bias's job. Here, you turn them.",
    task: "Set the stretch to 2 and the shift to 1. What are the spread and the average of my steadied totals now?",
    show: ["totals", "drift", "steady", "batch", "dials", "stats"],
    set: { reset: true, steady: true },
  },
  {
    id: "use",
    title: "In use",
    face: "amazed",
    say: "Training's over and the network is in use. Now one thing's answer shouldn't depend on whatever else happens to arrive with it, whether it comes alone or with a hundred others. So a network in use steadies with averages it saved during training. All through training I kept running averages of every batch's average and spread. What if, instead, this bumblebee brought its own? On its own it's its own average, with no spread: take the average away and nothing's left.",
    task: "Switch to \u201cIn use\u201d and drag the bumblebee's total with \u201cits own numbers\u201d. Does my answer move? Then try \u201cthe running averages\u201d.",
    show: ["totals", "drift", "steady", "batch", "dials", "use", "stats"],
    set: { reset: true, steady: true, trained: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things for you, and from here on they count. Keep my six answers clearly different through three training moves in a row. Undo my steadying for this batch with my own dials, so every steadied total matches my total. And, after some training, make a newcomer's own total matter once the network is in use.",
    task: "The tracker under my S counts what you've done. Every control is on the bench now.",
    show: SHOW_ALL,
    set: FRESH,
  },
];
