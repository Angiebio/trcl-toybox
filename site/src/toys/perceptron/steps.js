// steps.js · the guided tour of Toy 1.2, "Siggy's Perceptron", as data.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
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
    say: "I put every thing I've met on one map. Across: how much it wiggles. Up: how big it is. Orange circles are toys, purple squares are not. The mouse is wiggly and tiny, way down in the corner. The dog is huge.",
    task: "Find the mouse and the big dog. Then tap an empty spot to add a toy of your own.",
    show: ["points"],
    set: { points: "start", line: "start" },
  },
  {
    id: "line",
    title: "My guess is a line",
    face: "happy",
    say: "To sort a new thing, I draw one straight line. Everything on the orange side I call a toy; the lilac side, not a toy. My first line says big things are toys. That's exactly backwards, so the dashed rings are everywhere: each one is a mistake.",
    task: "Count the dashed rings. How many things does my line get wrong?",
    show: ["points", "line", "numbers"],
    set: { line: "start" },
  },
  {
    id: "rule",
    title: "One mistake at a time",
    face: "blep",
    say: "Frank Rosenblatt gave machines a rule for learning in the late 1950s. Check one thing. Got it right? Change nothing. Got it wrong? Nudge the line toward getting it right. That's the whole rule.",
    task: "Press Step a few times. Watch my face hop from point to point, and watch the line flinch whenever I'm wrong.",
    show: ["points", "line", "numbers", "train", "rule"],
    set: { line: "start" },
  },
  {
    id: "nudge",
    title: "What a nudge does",
    face: "happy",
    say: "My line is made of three numbers: how hard wiggling pulls me toward “toy”, how hard size does, and my mood. When I get a toy wrong, I add half of its wiggle and half of its size to my pulls, and half a point to my mood. A wrong not-toy, I take them away. That “half” is my nudge size.",
    task: "Keep pressing Step until a mistake happens. Check which numbers changed, and by how much.",
    show: ["points", "line", "numbers", "train", "rule"],
  },
  {
    id: "run",
    title: "Let it run",
    face: "amazed",
    say: "Now let me go round and round the points, checking each in turn, until one whole round goes by with no mistakes at all. Then I stop flinching. I've settled. Around 1962, a mathematician named Albert Novikoff wrote a short proof that this always happens, as long as some line that works exists.",
    task: "Press Play. How many nudges did it take me to settle?",
    show: ["points", "line", "numbers", "train", "rule"],
    set: { line: "start" },
  },
  {
    id: "squeeze",
    title: "A tight squeeze",
    face: "puzzled",
    say: "The proof has a catch. The most mistakes I could need depends on the gap between the toys and the not-toys: the narrower the gap, the bigger that limit. The real count jumps around, because it also depends on where I start and the order I check things in.",
    task: "Add a toy near the purple squares, then drag it around slowly without crossing them. Watch the number under my pulls: the nudges I'd need to settle from my first guess. Hunt for a spot where it shoots up.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
  {
    id: "break",
    title: "The toy that breaks me",
    face: "puzzled",
    say: "What if a toy turns up right in the middle of the not-toys? No straight line could put it on the orange side without dragging purple squares along. And my rule never gives up: every round, something's wrong, so I flinch, and flinch, and flinch.",
    task: "Add a toy among the purple squares, then press Play. Does the line ever settle?",
    note: "If a line can split the points, the rule is guaranteed to settle. If none can, it's guaranteed never to.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one off. Train me until I settle. Squeeze the gap until I need twice as many nudges. Then break me for real.",
    task: "The full list is just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", line: "start" },
  },
];
