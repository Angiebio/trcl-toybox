// steps.js · the guided tour of Toy 1.3, "Why Bias?", as data.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: `set` can put the starting points back (points: "start"), put her starting line back
// (line: "start") and switch her mood off (bias: false). No step switches the mood ON: pulling the
// pin is the learner's job, and tests/bias.test.js checks no preset solves the challenge.
// Philosophical: Siggy finds the limit with her own paws first (the knob won't do it), then
// finds out why (zero times anything is zero), then finds the fix. Discovery before vocabulary.

export const SHOW_ALL = ["points", "line", "hand", "numbers", "train", "bias"];

export const STEPS = [
  {
    id: "room",
    title: "A new room, a new rule",
    face: "amazed",
    say: "Welcome to the playroom. The rule in here is simple: anything that wiggles is a toy, big or small. So the toys sit on the right of the map and the still things on the left.",
    task: "Find the mouse and the sock. Where would you draw a line to split the room?",
    show: ["points"],
    set: { points: "start", line: "start", bias: false },
  },
  {
    id: "pinned",
    title: "Pinned to the corner",
    face: "puzzled",
    say: "Here's my line. But it has a pin stuck through it, right at the zero-zero corner: zero wiggle, zero size. It can turn around the pin. It can't let go of it.",
    task: "Drag the round knob to turn my line. How few mistakes can you get it down to?",
    show: ["points", "line", "hand"],
    set: { line: "start", bias: false },
  },
  {
    id: "why",
    title: "Why the pin?",
    face: "happy",
    say: "The pin is what happens when I have no mood. My score is pull × wiggle plus pull × size. At the corner, wiggle and size are both zero, and zero times any pull is zero. So my score there is always zero, and my line, where the score is zero, always runs through the corner.",
    task: "Turn the knob all the way round and watch: the line never leaves the pin. Check my mood in the numbers: stuck at 0.",
    show: ["points", "line", "hand", "numbers"],
  },
  {
    id: "train",
    title: "Can learning save me?",
    face: "puzzled",
    say: "Maybe my learning rule from Toy 1.2 can find a better turn than you can. It nudges my two pulls whenever I'm wrong. My mood stays stuck at zero.",
    task: "Press Play and watch for a while. Does the line ever settle?",
    note: "It can't settle: no pinned line gets every point right here, so every round has a mistake to flinch at.",
    show: ["points", "line", "hand", "numbers", "train"],
    set: { line: "start", bias: false },
  },
  {
    id: "unpin",
    title: "Pull the pin",
    face: "amazed",
    say: "Now give me back my mood: one number I add to every score, the same for every thing. At the corner my score becomes the mood instead of zero, so the line can slide away from the pin. In the textbooks the mood is the bias.",
    task: "Switch my mood on. Then drag the two knobs, or press Play, until every point is on its own side.",
    show: SHOW_ALL,
    set: { line: "start", bias: false },
  },
  {
    id: "harmless",
    title: "When the pin doesn't hurt",
    face: "blep",
    say: "So is the pin always bad? Only when the split doesn't run through the corner. If the toys and the not-toys could be split by a line through the corner, I wouldn't need a mood at all.",
    task: "With my mood off, drag the points (or erase some) until a pinned line can get every one right. Then turn the knob or press Play.",
    show: SHOW_ALL,
    set: { points: "start", line: "start", bias: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things, and the tracker under my map ticks each one. Get my pinned line to its very best. Pull the pin and get everything right. Then make a room where the pin doesn't matter.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", line: "start", bias: false },
  },
];
