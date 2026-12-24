// steps.js · the guided tour of Toy 1.3, "Why Bias?", as data.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder)
//   v0.2 (outside reviews): the room's rule matches its data ("more than halfway", not "anything
//   that wiggles": every not-toy wiggles a little); the score, the pulls and the washes are
//   explained on this page, not borrowed from Toy 1.2; training is described honestly (on this
//   room it never settles, and a nudge that fixes one thing can upset another); the knob sweeps
//   an arc, with Flip sides for the other way round; the last step gives a way in (directions).
//
// Practical: `set` can put the starting points back (points: "start"), put her starting line back
// (line: "start") and switch her mood off (bias: false). No step switches the mood ON: freeing the
// line is the learner's job, and tests/bias.test.js checks no preset solves the challenge. The map
// is locked (no adding or moving points) until a step shows "points".
// Philosophical: Siggy finds the limit with her own paws first (the knob won't do it), then
// finds out why (zero times anything is zero), then finds the fix. Discovery before vocabulary.

export const SHOW_ALL = ["points", "line", "hand", "numbers", "train", "bias"];

export const STEPS = [
  {
    id: "room",
    title: "A new room, a new rule",
    face: "amazed",
    say: "Welcome to the playroom. The rule in here: toys wiggle more than halfway up the wiggle scale, and everything else wiggles less. Size doesn't matter. So the toys sit on the right of the map and the not-toys on the left.",
    task: "Find the mouse and the sock. Where would you draw a line to split the room?",
    show: [],
    set: { points: "start", line: "start", bias: false },
  },
  {
    id: "pinned",
    title: "Stuck at the corner",
    face: "puzzled",
    say: "I judge each thing by a score: pull of wiggle × its wiggle, plus pull of size × its size. Above zero I say “toy” (the orange wash); below zero, “not a toy” (the lilac wash). My line is where the score is exactly zero. And my line has a pin through it at the bottom-left corner, where wiggle and size are both zero. It can turn around the pin. It can't let go.",
    task: "Drag the round knob along its arc to turn my line (Flip sides swaps which side means “toy”). How few mistakes can you get?",
    show: ["line", "hand"],
    set: { line: "start", bias: false },
  },
  {
    id: "why",
    title: "Why the pin?",
    face: "happy",
    say: "The pin is what happens when I have no mood, no starting lean added to every score. At the corner, wiggle and size are both zero, and zero times any pull is zero. So my score there is always zero, and my line, where the score is zero, always runs through the corner.",
    task: "Sweep the knob across its arc, and try Flip sides: the line turns and flips, but it never leaves the pin. Check my mood in the numbers: stuck at 0.",
    show: ["line", "hand", "numbers"],
  },
  {
    id: "train",
    title: "Can learning save me?",
    face: "puzzled",
    say: "Maybe my learning rule from Toy 1.2 can find a better turn than you can. Each time I get a thing wrong, it nudges my two pulls so that thing's score moves toward the right side. My mood stays stuck at zero.",
    task: "Press Play and watch for a while. Does the line ever settle? (Pause if you catch it at 3 mistakes.)",
    note: "It can't settle: no line through the corner gets every thing right in this room (the toy checks them all), so every round has a mistake to flinch at, and fixing one thing can upset another.",
    show: ["line", "hand", "numbers", "train"],
    set: { line: "start", bias: false },
  },
  {
    id: "unpin",
    title: "Set the line free",
    face: "amazed",
    say: "Now give me back my mood: one number I add to every score, the same for every thing. At the corner my score becomes the mood instead of zero, so the line can slide as well as turn. In the textbooks the mood is called the bias.",
    task: "Switch my mood on. Then drag the two knobs, or press Play, until every thing is on its own side.",
    show: ["line", "hand", "numbers", "train", "bias"],
    set: { line: "start", bias: false },
  },
  {
    id: "harmless",
    title: "When the pin doesn't hurt",
    face: "blep",
    say: "So is the pin always bad? Only when the split doesn't run through the corner. A pinned line sorts things by their direction from the corner, like a clock hand. If the toys all lie in one wedge of directions and the not-toys in another, I don't need a mood at all.",
    task: "With my mood off, drag things (or erase some) so the toys sit below an imaginary diagonal from the corner and the not-toys above it. Then turn the knob or press Play.",
    show: SHOW_ALL,
    set: { points: "start", line: "start", bias: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things, and the tracker under my map ticks each one. Get my stuck line to its very best. Set it free and get every thing right. Then build a room where a stuck line does fine.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", line: "start", bias: false },
  },
];
