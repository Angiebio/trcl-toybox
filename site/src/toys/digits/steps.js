// steps.js · the guided tour of Toy 1.9, "Draw a Digit", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`), which of those sits first, right under the card (`focus`: the step's new thing),
// and what to set on arrival (`set`):
//   clear: true        wipe the pad          example: [digit, n]   put a real stranger's digit on it
//   fit: true/false    size and center first? target: digit       pick the digit to aim for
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
    say: "Somebody trained a tiny network to read handwritten numbers, and I want to know what it actually sees. I can't hold a pencil with these paws, so you'll have to draw.",
    task: "Draw any digit, 0 to 9, big enough to fill the box. Then look beside the pad for what it reads.",
    show: [],
    set: { clear: true, fit: true },
  },
  {
    id: "eye",
    title: "It squints",
    face: "amazed",
    say: "Whoa. It doesn't look at your drawing, not really. It squints: it adds up the ink in each 4-by-4 block of squares (the darker lines on the pad) and gets 64 numbers, each from 0 to 16. Those 64 numbers are all it knows.",
    task: "Draw slowly and watch the 8-by-8 grid fill in. Could you still tell which digit it is from just those 64 squares?",
    focus: "eye",
    show: ["eye"],
    set: {},
  },
  {
    id: "shares",
    title: "Ten guesses at once",
    face: "blep",
    say: "It never gives just one answer. It gives every digit a share, and the ten shares always add up to 100%. The biggest share is its guess. Like my answer in Toy 1.1, a share is a score for how well your ink matches, not the chance it's right.",
    task: "Draw a 3. Then close up its left side with one stroke, turning it into an 8, and watch the shares trade places.",
    focus: "shares",
    show: ["eye", "shares"],
    set: { clear: true },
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
    say: "Before the reader learned a thing, every digit on the forms was stretched to the same size and centered. So I quietly do the same to your drawing before it looks. What happens if I don't?",
    task: "With “Size and center” off, draw a small 4 in one corner. What does it read? Then switch sizing back on.",
    focus: "fit",
    show: ["eye", "shares", "fit"],
    set: { clear: true, fit: false },
  },
  {
    id: "inside",
    title: "Inside the reader",
    face: "amazed",
    say: "Between the 64 squares and the ten shares sit 32 hidden neurons. Each is a neuron like me in Toy 1.1, but with 64 clues instead of three. Each little square shows what one looks for: orange where ink pulls it up, lilac where ink holds it back. They don't look like digits at all!",
    task: "Draw a 0, then a 1, and watch which neurons light up. One never lights up, whatever you draw. Can you find it?",
    note: "That quiet one went dark during training and can't come back. Toy 4.4, Dying ReLUs, is about exactly that.",
    focus: "inside",
    show: SHOW_ALL,
    set: { clear: true, fit: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Now the real goal: draw every digit, 0 to 9, so the reader reads it right. Pick a digit under the pad, draw it, and the tracker ticks it off. My guess? Most will be easy, and one or two will be stubborn.",
    task: "Pick a digit under the pad, draw it, then pick the next. Ten ticks wins.",
    focus: "shares",
    show: SHOW_ALL,
    set: { clear: true, fit: true, target: 0 },
  },
];
