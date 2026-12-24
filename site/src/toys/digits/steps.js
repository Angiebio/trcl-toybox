// steps.js · the guided tour of Toy 1.9, "Draw a Digit", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews, reviews/digits-v1/): the first move is the goal's first step (draw a 0
//   and earn a tick), not "draw anything"; the squint says what really gets counted (a tidied
//   copy, then its 4-by-4 blocks); shares are a guess in the form of chances, to be checked, not
//   trusted; the quiet neuron's story claims only what the finished weights show.
// v0.1: first tour.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`), which of those sits first, right under the card (`focus`: the step's new thing),
// and what to set on arrival (`set`):
//   clear: true        wipe the pad          example: [digit, n]   put a real stranger's digit on it
//   fit: true/false    size and center first? target: digit | "next"  the digit to aim for
// Presets never tick the challenge: a tick needs the learner's own drawing (world.js), and
// tests/digits.test.js walks every step to prove it.
// Philosophical: Siggy can't hold a pencil, so the learner draws and she wonders out loud. She's
// curious about what the reader "sees", and a little put out to find it squints.

export const SHOW_ALL = ["eye", "shares", "strangers", "fit", "inside"];

export const STEPS = [
  {
    id: "draw",
    title: "A reader for numbers",
    face: "amazed",
    say: "Somebody trained a tiny network to read handwritten numbers, and I want to know what it actually sees. The goal is all ten digits, 0 to 9. I can't hold a pencil with these paws, so you draw, and we'll start with 0.",
    task: "Draw a big 0 that fills the box, then lift your finger. If the reader reads a 0, the 0 under the pad gets a tick. To try a different digit, tap it under the pad first.",
    show: [],
    set: { clear: true, fit: true, target: 0 },
  },
  {
    id: "eye",
    title: "It squints",
    face: "amazed",
    say: "Whoa. It doesn't look at your drawing, not really. First it tidies a copy: whatever is inside the dashed green box gets stretched to one size and centered, like the paper forms it learned from. Then it squints, adding up the ink in each 4-by-4 block of that copy: 64 numbers, each from 0 to 16. Those are all it knows.",
    task: "Draw slowly and watch the tidied copy and its 64 squares fill in. Could you still tell which digit it is from just those squares?",
    focus: "eye",
    show: ["eye"],
    set: {},
  },
  {
    id: "shares",
    title: "Ten guesses at once",
    face: "blep",
    say: "It never gives just one answer. It splits 100% among the ten digits, and the biggest share is its guess. Shares look like chances, but whether they deserve that trust has to be tested, and the 100% must land somewhere, even if you draw a cat. Like my answer in Toy 1.1: a score, not a promise.",
    task: "Draw a 3. Then close up its left side with one stroke, turning it into an 8, and watch the shares trade places.",
    focus: "shares",
    show: ["eye", "shares"],
    set: { clear: true, target: 3 },
  },
  {
    id: "strangers",
    title: "Other people's handwriting",
    face: "happy",
    say: "The reader learned from digits written by 30 people. The ones on these buttons come from people it never saw, and it reads about 97 of every 100 of theirs right. Your handwriting is new to it too. Will it do as well with yours?",
    task: "Tap a few example digits. Then try “one it gets wrong”: would you have read it right?",
    focus: "strangers",
    show: ["eye", "shares", "strangers"],
    set: { example: [7, 0] },
  },
  {
    id: "size",
    title: "Size matters (to it)",
    face: "puzzled",
    say: "Every digit on the forms was stretched to the same size and centered before the reader learned from it, so I quietly do the same to yours. Now I've switched that off: the reader counts the pad's own 4-by-4 blocks, the darker lines that just appeared. What happens to a small digit?",
    task: "Draw a small 4 in one corner. What does it read? Then switch “Size and center” back on, without redrawing, and watch the 64 squares change.",
    focus: "fit",
    show: ["eye", "shares", "fit"],
    set: { clear: true, fit: false, target: 4 },
  },
  {
    id: "inside",
    title: "Inside the reader",
    face: "amazed",
    say: "Between the 64 squares and the ten shares sit 32 hidden neurons: little decision-makers like me in Toy 1.1, with 64 clues instead of three. Each tile shows one neuron's pulls, orange where ink pushes it up and lilac where ink holds it back. A tile glows when its total is above zero. Then every digit weighs up all 32 to get its score.",
    task: "Draw a 0, then a 1, and watch which tiles glow. One tile is blank and never glows, whatever you draw. Why might that be?",
    note: "That neuron's total is below zero for every possible drawing, so it always answers 0. Neurons like it can get stuck in training: once a total is below zero for every example, the examples stop telling it how to change. Toy 4.4, Dying ReLUs, is about that.",
    focus: "inside",
    show: SHOW_ALL,
    set: { clear: true, fit: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Now the whole goal: every digit, 0 to 9, read right. The tracker under the pad shows which ones you've got. My guess? Most will be easy, and one or two will be stubborn.",
    task: "Draw the digit that's picked under the pad. After a tick, press “Next digit”, or tap any digit to choose it.",
    focus: "shares",
    show: SHOW_ALL,
    set: { clear: true, fit: true, target: "next" },
  },
];
