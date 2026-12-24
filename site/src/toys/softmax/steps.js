// steps.js · the guided tour of toy 1.5, "Sharing Out the Certainty", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: `show` reveals parts of the bench (scores, shares, shift, temp, moods); `set` puts the
// scores and temperature back to a known place. Every preset leaves all four moods unfound
// (tests/softmax.test.js checks), and finds only count for the learner's own moves anyway.
// Philosophical: the copy is careful about one word. Shares add up to 1, so they look like
// chances; Toy 1.1 said the same of the sigmoid. Siggy learns to say "share" and mean it.

export const SHOW_ALL = ["scores", "shares", "shift", "temp", "moods"];

export const STEPS = [
  {
    id: "scores",
    title: "Four toys, one kitten",
    face: "amazed",
    say: "Mouse, feather, laser dot, yarn: I want to chase them all! How much each one excites me is its score. A score can be any number, even below zero, and the biggest score is my favorite.",
    task: "Drag a score bar. Can you make the yarn my favorite?",
    show: ["scores"],
    set: { reset: true },
  },
  {
    id: "shares",
    title: "Sharing out",
    face: "happy",
    say: "But I only have one kitten's worth of attention, so it gets shared out. Softmax turns my scores into shares: every toy gets some, a bigger score gets a bigger share, and the shares always add up to exactly 1.",
    task: "Raise the yarn's score and watch every other toy's share shrink to make room.",
    show: ["scores", "shares"],
    set: { reset: true },
  },
  {
    id: "gaps",
    title: "Only the gaps matter",
    face: "puzzled",
    say: "Here's something odd. Add the same amount to every score and my shares don't change at all. Softmax only cares how far apart the scores are, not how big they are.",
    task: "Press \u201c+1 to every score\u201d a few times, then \u201c\u22121\u201d. Do any shares move?",
    show: ["scores", "shares", "shift"],
    set: { reset: true },
  },
  {
    id: "temp",
    title: "Hot and cold",
    face: "blep",
    say: "Softmax can take a temperature: it divides every score by it before sharing. Turn it down and I get decisive, my favorite takes nearly everything. Turn it up and I dither, every toy gets a fairer share. The word comes from physics, where the same formula says how likely a system is to be in each of its states, and heat spreads the chances out.",
    task: "Slide the temperature down to 0.3, then up to 4. Does my favorite ever change?",
    show: ["scores", "shares", "shift", "temp"],
    set: { reset: true },
  },
  {
    id: "chances",
    title: "Are these chances?",
    face: "puzzled",
    say: "Shares add up to 1, so people often read them as chances: \u201ca 64% chance she chases the laser.\u201d They only mean that if a model was trained and checked to make them so. Here's why I'm wary: doubling every score keeps my favorite and my order the same, but my favorite's share jumps.",
    task: "Halve the temperature, from 1.0 to 0.5. That does exactly what doubling every score would.",
    show: ["scores", "shares", "shift", "temp"],
    set: { reset: true },
  },
  {
    id: "moods",
    title: "Your turn: four moods",
    face: "happy",
    say: "Now make me feel four ways. Decisive: one toy gets 0.90 or more. Dithery: no toy gets more than 0.30. Feather fan: the feather is my one favorite, with 0.70 or more. Torn: two toys tie for favorite, with between 0.45 and 0.55 each.",
    task: "Use the scores, the temperature and the +1 and \u22121 buttons. The tracker under me ticks each mood you find.",
    show: SHOW_ALL,
    set: { reset: true },
  },
];
