// steps.js · the guided tour of Toy 3.4, "Recommend Me a Toy", as data.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// which part sits first under the card (`focus`), and what to set on arrival (`set`):
//   seed: n          the start number (the random starting tastes and the order of the nudges)
//   trained: bool    start untrained (false) or trained for the usual 300 rounds (true)
//   keep: true       leave the learner's model, rounds and Nova's ratings as they are
// Every other step clears Nova's ratings, closes the envelope, puts the turn dial at 0° and the
// rounds at 300. Presets never tick the challenge: "beat" needs an envelope the learner opened on a
// model they trained, "turned" needs the learner's own turn, "warmed" needs ratings the learner gave
// Nova (tests/recommend.test.js walks every step). Numbers Siggy says are checked by the tests.
//
// Philosophical: Siggy is one of the six cats in the grid, so she's guessing about herself and her
// friends. She is pleased when the guesses work and properly unsettled when she learns the numbers
// describing her taste could be turned any way at all.

export const SHOW_ALL = ["read", "tastes", "curve", "envelope", "turn", "nova", "rounds"];

export const STEPS = [
  {
    id: "grid",
    title: "Six cats, six toys",
    face: "amazed",
    say: "My friends and I rated six toys, from 1 paw (meh) to 5 paws (MINE). Some squares are blank: toys a cat never tried, plus one rating per cat I sealed in an envelope for later. Nova is new and hasn't rated anything. Can the ratings we have fill in the blanks?",
    task: "Press Train and watch guesses appear in the blank squares (in lighter italics, so you can tell them from real ratings).",
    show: [],
    set: { seed: 1, trained: false },
  },
  {
    id: "dot",
    title: "Two hidden numbers each",
    face: "blep",
    say: "Here's how it guesses. Every cat gets two hidden numbers, her tastes, and every toy gets two numbers too. To guess a rating, multiply the first numbers together, multiply the second numbers together, and add: that's called a dot product. Nobody chose these numbers. Training found them, so that the ratings we have come out about right.",
    task: "Tap any square in the grid to see its sum. Try Mochi's box, then Luna's laser.",
    focus: "read",
    show: ["read", "tastes"],
    set: { seed: 1, trained: true },
  },
  {
    id: "nudge",
    title: "Learning by nudges",
    face: "happy",
    say: "Training is one rating at a time. I take a real rating, compare it with the current guess, and nudge that cat's two numbers and that toy's two numbers so the guess moves toward the real rating. A round is every real rating once, in a shuffled order. The blanks and the envelope are never used.",
    task: "Press Step to watch one nudge: the line under the grid says the guess before and after. Then press Train and watch the practice miss (Fig. 3) fall.",
    focus: "curve",
    show: ["read", "tastes", "curve"],
    set: { seed: 1, trained: false },
  },
  {
    id: "envelope",
    title: "The sealed envelope",
    face: "puzzled",
    say: "Getting the ratings we trained on right is the easy part. The real test is ratings the training never saw. That's why I sealed six away, one per cat. To beat, there's a simple yardstick: guess each toy's average rating. It misses the sealed ratings by 1.20 paws, typically.",
    task: "Press Train, then Open the envelope. Do the guesses beat the yardstick?",
    focus: "envelope",
    show: ["read", "tastes", "curve", "envelope"],
    set: { seed: 1, trained: false },
  },
  {
    id: "turn",
    title: "What do the numbers mean?",
    face: "puzzled",
    say: "Look at the tastes map: my laser-loving friends sit on one side, the box lovers on another. So is my first number \"how much I love chasing\"? Turn the whole map. Every cat and every toy turns together, the numbers all change, and not one guess changes, because turning both arrows together never changes their dot product. The numbers have no fixed meaning. People can name a direction after looking; the toy never does.",
    task: "Drag Turn the tastes. Watch my two numbers change, and the biggest change in any guess.",
    focus: "turn",
    show: ["read", "tastes", "turn"],
    set: { seed: 1, trained: true },
  },
  {
    id: "nova",
    title: "A new kitten",
    face: "puzzled",
    say: "Nova hasn't rated anything, so no nudge ever touches her numbers. Her guesses come from her random start and nothing else. Over 200 different starts they ran anywhere from below 0 paws to about 3, and they say nothing about her. This is the cold start problem: a recommender like this one knows nothing about a newcomer until they rate something.",
    task: "Give Nova a rating or two with the menus in her row (you decide what kind of kitten she is), then press Train again. Do her other guesses start to make sense?",
    focus: "nova",
    show: ["read", "tastes", "nova", "envelope"],
    set: { seed: 1, trained: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find. Beat the yardstick: train a model yourself, open the envelope, and miss the sealed ratings by less than the toy averages do. Turn the tastes at least 90 degrees on a trained model and see that every guess stays the same. And warm up Nova: give her at least two ratings, train, and find a toy she hasn't rated with a guess of 4 paws or more.",
    task: "The tracker under the grid ticks each one. Fewer rounds of practice make the first one harder.",
    focus: "nova",
    show: SHOW_ALL,
    set: { keep: true },
  },
];
