// steps.js · the guided tour of Toy 12.4, "Fool the Reader", as data.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`)
// and what to set on arrival (`set`: ex (a digit's key, see world.js), view ("yours" for the
// learner's squares or "push" for the gradient's), eps (the push, in levels), diff (show the
// change)). Arriving at a step always puts the digit back as its writer left it, so no preset
// ever changes a square: "Your turn" can only be earned by the learner's own taps (tested).
// Every number Siggy says is checked against search.js and fool.js by tests/adversarial.test.js.
//
// Philosophical: Siggy already trusts this reader; she met it in Toy 1.9. She's half delighted
// and half worried to find it can be fooled, and she gets more careful about what "fooled" means
// as she goes.

export const SHOW_ALL = ["pick", "tools", "push", "record", "diff"];

export const STEPS = [
  {
    id: "meet",
    title: "An old friend",
    face: "happy",
    say: "Remember the digit reader from Toy 1.9? It reads a digit as 64 squares of ink, each from 0 to 16. This 5 was written by a stranger it never trained on, and its share for 5 is over 99%. Today I'm going to try to fool it, and I'll change as few squares as I can.",
    task: "Tap a few squares and watch the ten bars. A tap cycles a square through full ink, blank paper and the writer's own shade (a square that was already full or blank has just two).",
    show: ["tools"],
    set: { ex: "d5a", view: "yours", eps: 0, diff: false },
  },
  {
    id: "one",
    title: "Just one square",
    face: "puzzled",
    say: "Most single squares barely move it. This 1 has 44 squares that can change only one way (they're already full or blank) and 20 that can change two ways: 84 single-square changes. Exactly one of them makes the reader say 3. One square! It's somewhere the ink matters.",
    task: "Hunt for that one square. Look at where the ink is thickest, and remember a square can go blank as well as full.",
    show: ["tools", "pick"],
    set: { ex: "d1b", view: "yours", eps: 0, diff: false },
  },
  {
    id: "sure",
    title: "Sure, and wrong",
    face: "amazed",
    say: "Watch this 9. One square changed the right way, and the reader says 5, with a share of 96%. Sure, and wrong. A share is a score, not a promise: it says how the reader's sums came out, not how often it's right.",
    task: "Find the square that makes this 9 read as a sure 5. Then look hard: did you fool the reader, or did you draw a 5?",
    show: ["tools", "pick"],
    set: { ex: "d9b", view: "yours", eps: 0, diff: false },
  },
  {
    id: "record",
    title: "Some digits hold out",
    face: "puzzled",
    say: "This 0 is stubborn. No single square fools it, and no pair does either: I tried every one, all 4,817 ways. It takes 3 squares. To make it sure of a wrong answer takes 4, and I checked all 153,649 smaller tries first.",
    task: "Press \u201cShow me the fewest\u201d to see one 3-square way. Does it still look like a 0 to you?",
    show: ["tools", "pick", "record"],
    set: { ex: "d0a", view: "yours", eps: 0, diff: false },
  },
  {
    id: "push",
    title: "The gradient's shortcut",
    face: "amazed",
    say: "Now a faster way, with a different rule. Instead of a few squares changed a lot, change every square a little: ask the network which way each square should move to make it more wrong (its gradient, the blame from Toy 2.2), and push every square that way by the same small amount. One calculation, no hunting.",
    task: "Slide the push from 1 to 8 levels on this 5. At what push does the reader flip? How many squares changed?",
    note: "This is the fast gradient sign method, from Ian Goodfellow, Jonathon Shlens and Christian Szegedy in 2015.",
    show: ["pick", "push"],
    set: { ex: "d5a", view: "push", eps: 1, diff: false },
  },
  {
    id: "see",
    title: "Could you see it?",
    face: "puzzled",
    say: "On photos, attacks like this can be invisible: a photo has around 150,000 numbers, and a nudge of one shade on each adds up to a big push on the answer. My digits have only 64 squares, so there's less room to hide, and the changes here are easy to see. What carries over is the rest: the reader can be sure and wrong, and the gradient points to where it's most sensitive.",
    task: "Switch on \u201cShow the change\u201d. Compare the push's many small changes with a few of your own big ones.",
    show: ["pick", "tools", "push", "diff"],
    set: { ex: "d5a", view: "push", eps: 3, diff: true },
  },
  {
    id: "turn",
    title: "Your turn",
    face: "happy",
    say: "Your turn. Fool the reader on any digit. Make it sure of a wrong answer. Then pick a digit that needs 2 or more squares and match its record, with no peeking at \u201cShow me the fewest\u201d.",
    task: "Pick any digit and tap. The tracker under the digit ticks each one you finish.",
    show: SHOW_ALL,
    set: { ex: "d2b", view: "yours", eps: 0, diff: false },
  },
];
