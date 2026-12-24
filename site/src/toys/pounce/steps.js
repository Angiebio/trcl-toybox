// steps.js · the guided tour of toy one, as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2: the goal comes first (Angie: "took me a second to understand the goal"; both naive
//   readers asked for the mission up top); "trust" became "pull", because a negative weight is
//   evidence against pouncing, not distrust; the sigmoid gives a score, not certainty; mood is
//   one constant starting score; no tour preset solves the challenge for you (GPT's review).
// v0.1: from Angie's brief and Ying's glow table.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`), and what to set when you arrive (`set`). The page and the instructor view both read
// this, so a new toy is mostly a new steps file.
// Philosophical: Siggy learns alongside the reader, so she never lectures. She notices, guesses,
// and gets surprised, and the learner is the one who moves the sliders and finds out.

export const SHOW_ALL = ["clues", "pull", "sum", "mood", "decide", "curve"];

export const STEPS = [
  {
    id: "clues",
    title: "Something's in the grass",
    face: "amazed",
    say: "Here's my goal: pounce on toys, and leave everything else alone. But something just moved in the grass and I can't see it. All I have are clues: does it wiggle, does it squeak, is it huge?",
    task: "Drag a clue. For now, each row of my whiskers lights up with one clue, brighter when that clue is strong.",
    show: ["clues"],
    set: { clues: [0.8, 0.9, 0.05], pull: [1, 1, 1], mood: 0, activation: "sigmoid" },
  },
  {
    id: "pull",
    title: "How hard does each clue pull?",
    face: "happy",
    say: "Wiggling pulls me toward pouncing, a lot. Squeaking, a bit. But huge? A huge thing is not a snack. A huge thing is the vacuum. So “huge” should pull me the other way: a negative pull.",
    task: "Slide the pull for “It's huge” from +1 down through zero to −2. Its row of whiskers now shows what that clue adds, the clue times its pull: watch it go dark at zero, then lilac, holding me back.",
    show: ["clues", "pull"],
    set: { clues: [0.8, 0.9, 0.8], pull: [2, 1, 1] },
  },
  {
    id: "sum",
    title: "Add it all up",
    face: "happy",
    say: "Now I add up what every clue gives me. That one number, my total, is everything I know right now. My chest flame shows it: orange when the total leans toward pouncing, lilac when it leans away.",
    task: "Watch the sum change as you move things. Can you make the total drop below zero?",
    show: ["clues", "pull", "sum"],
    set: { pull: [2, 1, -2] },
  },
  {
    id: "mood",
    title: "My mood",
    face: "blep",
    say: "Before any clues arrive, I already lean one way or the other. That's my mood: one starting score I add to every single thing in the grass, the same amount each time. Change it once and every total moves together. In the textbooks it's called the bias.",
    task: "Set all three clues to zero. What's left in the total? Just my mood. Then slide it from sleepy to zoomies and watch the glow around me.",
    show: ["clues", "pull", "sum", "mood"],
    set: { mood: 0 },
  },
  {
    id: "step",
    title: "Pounce or not?",
    face: "happy",
    say: "Time to decide. If my total is above zero, I pounce. If it isn't, I stay put. All or nothing, like a light switch. The first artificial neurons, drawn on paper in 1943, were all-or-nothing too.",
    task: "Find the spot where one tiny nudge flips me from “stay” to “POUNCE”. Watch my tail and my toe beans.",
    show: ["clues", "pull", "sum", "mood", "decide", "curve"],
    set: { activation: "step" },
  },
  {
    id: "sigmoid",
    title: "Make it smooth",
    face: "blep",
    say: "All or nothing is jumpy. What if my answer could be in between? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Above 0.5, I pounce. Look at my tail: that's why I'm Siggy, short for sigmoid, which means shaped like the Greek letter sigma, an S.",
    task: "Move a clue slowly and watch my tail light up along its S. My toe beans show the answer. It's a score of how strongly the clues add up, not a promise I'm right.",
    note: "Why bother, if I still pounce above zero? Because soon a computer will tune my pulls for me, a tiny nudge at a time, and it can only tell which way to nudge if a small nudge makes a small change. A cliff gives it nothing to feel; an S does.",
    show: SHOW_ALL,
    set: { activation: "sigmoid" },
  },
  {
    id: "saturate",
    title: "Too far to care",
    face: "amazed",
    say: "Here's something strange. The slope is how much my answer changes when you nudge my total. Near zero it's steep: moving my total from 0 to 1 lifts my answer by 0.23. Out at 4 to 5, the same nudge lifts it by only 0.01. My tail is already full. Out on either flat end of the S, big changes hardly matter.",
    task: "Turn “It wiggles” all the way up, then give it even more pull, and watch the slope shrink toward zero. Then try the other end: push the total below −4.",
    note: "Deep inside big networks, flat spots like this can make learning crawl. That's where Toy 4.2, The Fading Signal, begins.",
    show: SHOW_ALL,
    set: { clues: [0.8, 0.9, 0.05], pull: [3, 1, -4], mood: 1, activation: "sigmoid" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Now you know all my knobs. Set my pulls and my mood so I pounce on the mouse and the feather, and leave the vacuum, the sock and the dog alone. The tracker under me ticks each one I'd get right.",
    task: "Use the pull and mood sliders. Stuck? Tap any thing in the tracker under me: it goes in the grass, and you'll see its total and what I'd do.",
    show: SHOW_ALL,
    set: { pull: [1, 1, 1], mood: 0, activation: "sigmoid" },
  },
];
