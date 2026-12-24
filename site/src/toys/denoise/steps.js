// steps.js · the guided tour of Toy 5.8, "Clean Up the Picture", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (GPT's and Gemini's reviews, reviews/denoise-v1/): the cleaner draws and a separate reader
//   guesses; it never saw labels; it redraws with its links, it doesn't look digits up; glows are
//   graded; the tied links are a choice, not an undoing; challenge 2 is "tip it into another digit".
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// which sits first under the card (`focus`), and what to set on arrival (`set`):
//   example: [digit, n]   put a stranger's real digit on the pad (n: 0 or 1)
//   blank: true           an empty pad      plain: true|false   which cleaner cleans
// Presets never tick the challenge: a tick needs a picture the learner changed themselves
// (world.js), and tests/denoise.test.js walks every step to prove it.
// Philosophical: Siggy is a fussy little lab tidier here, delighted when the cleaner rescues a
// digit and a bit scandalised to find it will "tidy" a heart into a 4.

export const SHOW_ALL = ["strangers", "inside", "diff", "plain", "near"];

export const STEPS = [
  {
    id: "smudge",
    title: "Spoil a digit",
    face: "amazed",
    say: "This 3 was written by someone the cleaner never met. The cleaner is a small network that learned what clean handwriting looks like by fixing thousands of smudged digits; nobody ever told it which digit was which. It only draws. Under the pictures, a second network, the digit reader from Toy 1.9, guesses which digit each one is. It can be wrong, so look for yourself too.",
    task: "Press Specks once. Can you still see a 3 on the left? Now look at the right, and compare the reader's two guesses.",
    show: [],
    set: { example: [3, 0], plain: false },
  },
  {
    id: "lessons",
    title: "How it learned",
    face: "happy",
    say: "Its lessons were 3,823 digits written by 30 people. Every round, each one was smudged afresh, with specks, rubbed-out strokes or stray pen strokes, and the cleaner was asked for the clean digit back. The digits on these buttons come from 13 other people it never saw.",
    task: "Try a few strangers' digits from the buttons and smudge each one. Does the reader read the cleaned one right more often than the smudged one?",
    focus: "strangers",
    show: ["strangers"],
    set: {},
  },
  {
    id: "inside",
    title: "Squeeze, then rebuild",
    face: "blep",
    say: "Inside, 256 squares are squeezed into 64 hidden units, and then the picture is rebuilt from those 64. To save numbers, this cleaner reuses the same grid of links for the rebuilding, read the other way; that's a shortcut, not an undoing. Like the autoencoder in Toy 3.3, except this one was never asked to copy. It was asked to fix.",
    task: "Smudge the digit and watch the tiles. Each shows one unit's links, which stay put; your picture changes how strongly the unit responds. A glow means its response is above zero, and the stronger it is, the more that unit's pattern, ink-adding and ink-blocking alike, shapes the rebuilt picture.",
    focus: "inside",
    show: ["strangers", "inside"],
    set: {},
  },
  {
    id: "redraw",
    title: "It redraws, it doesn't restore",
    face: "puzzled",
    say: "Here's something sneaky. The cleaner doesn't know what your digit looked like before you smudged it. It draws its best guess of a tidy digit. Even an unsmudged digit gets redrawn: on the strangers' digits, it changed about 12 squares of each, on average. Sometimes that's more readable than the original, sometimes not.",
    task: "Press Original to take your smudges off, and look at the difference map: orange where the cleaner added ink, lilac where it took ink away.",
    focus: "diff",
    show: ["strangers", "inside", "diff"],
    set: { example: [7, 0] },
  },
  {
    id: "plain",
    title: "What if it had never seen a smudge?",
    face: "amazed",
    say: "Here's a twin: the same network, the same digits, but trained to copy clean digits and never shown a smudge. Switch to it. Does practice at copying teach it to clean?",
    task: "Smudge the digit, then switch between the two. Which marks survive each one?",
    focus: "plain",
    show: ["strangers", "diff", "plain"],
    set: { example: [5, 0], plain: false },
  },
  {
    id: "doodle",
    title: "Something that isn't a digit",
    face: "puzzled",
    say: "Digits are all it ever learned to draw. So what happens to a heart, or a little house? It has no way to say “that's not a digit”. It stores no digits to look up, only links, and it redraws whatever you give it. See if a heart comes out looking digit-like. (Even the empty pad gets a faint picture: its biases draw something with no ink at all.)",
    task: "Draw a heart, a face or a house on the empty pad. Below, as an outside ruler, we measure how far your drawing and the cleaned one each are from the closest of 1,000 real digits it learned from.",
    focus: "near",
    show: ["strangers", "diff", "near"],
    set: { blank: true, plain: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find. Rescue a digit: smudge it until the reader gets it wrong, and the cleaned one right. Tip it into another digit: smudge one so the reader reads the cleaned picture as a different digit than the stranger wrote. And make a doodle more digit-like, by our ruler: draw something on an empty pad whose cleaned picture is at least 10 squares closer to a real digit.",
    task: "The tracker under the pictures ticks each one. Stuck? Rub out the bottom stroke of this 2 with the eraser. Or press the 5 button and draw a line down the right side of that 5.",
    focus: "strangers",
    show: SHOW_ALL,
    set: { example: [2, 0], plain: false },
  },
];
