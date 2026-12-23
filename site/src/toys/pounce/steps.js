// steps.js · the guided tour of toy one, as data.
// v0.1 · 23DEC2026 · Flame Johnson, from Angie's brief and Ying's glow table
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`), and what to set when you arrive (`set`). The page and the instructor view both read
// this, so a new toy is mostly a new steps file.
// Philosophical: Siggy learns alongside the reader, so she never lectures. She notices, guesses,
// and gets surprised, and the learner is the one who moves the sliders and finds out.

export const SHOW_ALL = ["clues", "trust", "sum", "mood", "decide", "curve"];

export const STEPS = [
  {
    id: "clues",
    title: "Something's in the grass",
    face: "amazed",
    say: "Something just moved in the grass. Should I pounce? I can't see what it is. All I have are clues: does it wiggle, does it squeak, is it huge?",
    task: "Drag a clue. Each row of my whiskers lights up for one clue, brighter when that clue is strong.",
    show: ["clues"],
    set: { clues: [0.8, 0.9, 0.05], trust: [1, 1, 1], mood: 0, activation: "sigmoid" },
  },
  {
    id: "trust",
    title: "How much do I trust each clue?",
    face: "happy",
    say: "Wiggling is very exciting. Squeaking is fun. But huge? A huge thing is not a snack. A huge thing is the vacuum. So I trust each clue a different amount, and I trust “huge” backwards.",
    task: "Slide the trust for “It's huge” below zero. That row of whiskers turns lilac: now that clue pulls me away from pouncing.",
    show: ["clues", "trust"],
    set: { trust: [2, 1, 1] },
  },
  {
    id: "sum",
    title: "Add it all up",
    face: "happy",
    say: "Now I multiply each clue by how much I trust it, and add everything up. That one number is everything I know right now. My chest flame shows it: orange when the total leans yes, lilac when it leans no.",
    task: "Watch the sum change as you move things. Can you make the total drop below zero?",
    show: ["clues", "trust", "sum"],
    set: { trust: [2, 1, -4] },
  },
  {
    id: "mood",
    title: "My mood",
    face: "blep",
    say: "Some days I'm sleepy. Some days I have the zoomies. My mood is a number I add no matter what the clues say. In the textbooks it's called the bias.",
    task: "Slide my mood from sleepy to zoomies and watch the glow around me. Same clues, different kitten.",
    show: ["clues", "trust", "sum", "mood"],
    set: { mood: 0 },
  },
  {
    id: "step",
    title: "Pounce or not?",
    face: "happy",
    say: "Time to decide. If my total is above zero, I pounce. If it isn't, I stay put. All or nothing, like a light switch. The first artificial neurons, drawn on paper in 1943, were all-or-nothing too.",
    task: "Find the spot where one tiny nudge flips me from “stay” to “POUNCE”. Watch my tail and my toe beans.",
    show: ["clues", "trust", "sum", "mood", "decide", "curve"],
    set: { activation: "step" },
  },
  {
    id: "sigmoid",
    title: "Make it smooth",
    face: "blep",
    say: "All or nothing is a bit jumpy. What if I could be a little bit sure? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Look at my tail. That's where my name comes from.",
    task: "Move a clue slowly and watch my tail light up along its S. My toe beans show the answer.",
    show: SHOW_ALL,
    set: { activation: "sigmoid" },
  },
  {
    id: "saturate",
    title: "Too sure to care",
    face: "amazed",
    say: "Here's something strange. Turn “It wiggles” all the way up, then trust it even more. My tail is already full, and the answer barely moves. Out on the flat end of the S, big changes hardly matter.",
    task: "Push the total past 4 and watch the slope shrink toward zero.",
    note: "That flat end matters later: a neuron that's too sure learns very slowly. It's where Toy 8, The Fading Signal, begins.",
    show: SHOW_ALL,
    set: { clues: [0.8, 0.9, 0.05], trust: [3, 1, -4], mood: 1, activation: "sigmoid" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Five things might be in the grass. Help me set my trust and my mood so I pounce on the mouse and the feather, and leave the vacuum, the sock and the dog alone.",
    task: "Open the challenge below. Each thing gets a tick when I'd do the right thing.",
    show: SHOW_ALL,
    set: { trust: [1, 1, 1], mood: 0, activation: "sigmoid" },
  },
];
