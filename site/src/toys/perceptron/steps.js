// steps.js · the guided tour of Toy 1.2, "Siggy's Perceptron", as data.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews, GPT and Gemini): step 1 no longer asks for a new point (one stray toy
//   could make the tour unfinishable); the steps that need the original points put them back, and
//   the map is locked until "points" is on the bench; the score is explained before the learning;
//   a nudge is described as what it is (that thing's score moves toward right, nothing more); the
//   squeeze is about the street between the groups, which is what the theorem talks about.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// and what to set on arrival (`set`): `points: "start"` puts the starting points back, `line:
// "start"` puts her first guess back. No step sets points that no line can split, and none hands
// over a trained line: the challenge is the learner's (tests/perceptron.test.js checks both).
// Philosophical: Siggy is a scientist meeting her own rule for the first time. She predicts, she's
// wrong, she flinches, and she's a little amazed that flinching is enough.

export const SHOW_ALL = ["points", "line", "numbers", "train", "rule", "settle"];

export const STEPS = [
  {
    id: "map",
    title: "A map of everything",
    face: "amazed",
    say: "I put every thing I've met on one map. Across: how much it wiggles, from 0 (still) to 1 (very wiggly). Up: how big it is, from 0 (tiny) to 1 (huge). Orange circles are toys, purple squares are not.",
    task: "Find the tiny mouse, bottom right, and the huge dog at the top. Which one wiggles more? (You'll get to add things of your own soon.)",
    show: [],
    set: { points: "start", line: "start" },
  },
  {
    id: "line",
    title: "My guess is a line",
    face: "happy",
    say: "To judge a thing I work out a score: pull of wiggle × its wiggle, plus pull of size × its size, plus my mood, a starting lean I add to every score. Above zero, I say “toy”: that's the orange wash. Below zero, “not a toy”: the lilac wash. My line is where the score is exactly zero. My first pulls say big things are toys. That's backwards.",
    task: "Count the dashed rings: each is a thing my line gets wrong. (My score is a lean, not a chance of being right.)",
    show: ["line", "numbers"],
    set: { points: "start", line: "start" },
  },
  {
    id: "rule",
    title: "One mistake at a time",
    face: "blep",
    say: "Frank Rosenblatt gave machines a rule for learning in the late 1950s. Check one thing. Got it right? Change nothing. Got it wrong? Nudge my numbers so that thing's score moves toward the right side. One nudge might not get it there, and other things can change sides too.",
    task: "Press Step a few times. Watch my face hop from thing to thing, and watch the line flinch whenever I'm wrong.",
    show: ["line", "numbers", "train", "rule"],
    set: { points: "start", line: "start" },
  },
  {
    id: "nudge",
    title: "What a nudge does",
    face: "happy",
    say: "When I get a toy wrong, I add half its wiggle and half its size to my pulls, and 0.5 to my mood: its score goes up. A wrong not-toy, I take them away: its score goes down. That “half” is my nudge size.",
    task: "Keep pressing Step until a mistake happens. Check which numbers changed, and by how much.",
    show: ["line", "numbers", "train", "rule"],
  },
  {
    id: "run",
    title: "Let it run",
    face: "amazed",
    say: "Now let me go round and round the things, checking each in turn, until one whole round goes by with no mistakes at all. Then I stop flinching. I've settled. Around 1962, a mathematician named Albert Novikoff wrote a short proof that this always happens, as long as some straight line that works exists.",
    task: "Press Play. How many nudges did it take me to settle?",
    show: ["line", "numbers", "train", "rule"],
    set: { points: "start", line: "start" },
  },
  {
    id: "squeeze",
    title: "A tight squeeze",
    face: "puzzled",
    say: "Novikoff's promise has a catch. Picture the widest empty street a line could run down between the toys and the not-toys. The narrower that street, the more mistakes I might need before I settle. “Might”: my real count also depends on where I start and the order I check things in.",
    task: "Add a toy near the purple squares to narrow the street, without crossing them. Under the map you'll see the street's width and the nudges I'd need. Then press Reset and Play.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
  {
    id: "break",
    title: "The toy that breaks me",
    face: "puzzled",
    say: "What if a toy turns up right in the middle of the not-toys? No straight line could put it on the orange side without dragging purple squares along. And my rule never gives up: every round, something's wrong, so I flinch, and flinch, and flinch.",
    task: "Add a toy among the purple squares. The page will tell you when no straight line can split them. Then press Play. Does the line ever settle?",
    note: "If a line can split the points, the rule is guaranteed to settle. If none can, it's guaranteed never to.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one off. Train me until I settle. Squeeze the street to half its width and train me again. Then break me for real.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
];
