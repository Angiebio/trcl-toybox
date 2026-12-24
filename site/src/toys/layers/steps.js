// steps.js · the guided tour of Toy 1.7, "Layers of Whiskers", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` may hold a network preset (the
// fields of world.js's net()), a thing to put in the grass, and the helpers' bend. `show` reveals
// parts of the bench: "things" (the picker), "bend" (S or none), "collapse" (the one-neuron
// readout). The diagram, its editor and the tracker are always there.
// No preset solves the challenge, and the challenge step starts blank (tests/layers.test.js).
// Philosophical: Siggy has just been promoted from a neuron to a manager, and she's delighted and a
// bit worried about it. She finds out what her helpers are good for by watching them get one wrong.

import { SQUEAK_AND_SIZE, BLANK } from "./world.js";

export const SHOW_ALL = ["things", "bend", "collapse"];

export const STEPS = [
  {
    id: "helpers",
    title: "Two helpers",
    face: "amazed",
    say: "In Toy 1.1 I was one neuron, deciding alone. Now I have two helpers! They look at the clues first, and I only listen to them. Clues on the left, my helpers in the middle, me on the right. That middle column is called a hidden layer.",
    task: "Put something in the grass with the pictures under the diagram, and watch the clues flow forward, one layer at a time.",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, bend: "sigmoid", thing: "mouse" },
  },
  {
    id: "neuron",
    title: "A helper is a neuron too",
    face: "happy",
    say: "Each helper does exactly what I did in Toy 1.1: each clue times its pull, plus a mood, through the S. Helper A has a big pull on “squeak”, so it lights up for squeaky things. It's my squeak spotter.",
    task: "Tap helper A to read its sum. Then tap the line from “squeak” to helper A and drag its pull down to zero. What happens to A, and to me?",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "mouse" },
  },
  {
    id: "feature",
    title: "A clue made of clues",
    face: "blep",
    say: "Here's the trick of layers. Helper B adds up the clues its own way: it only cares how huge a thing is. Nobody measured “big” for me, but helper B's answer works like a brand-new clue. A helper's answer is a feature: something useful, built out of the clues.",
    task: "Put the dog in the grass, then the mouse. Which helper lights up for each?",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "dog" },
  },
  {
    id: "decide",
    title: "I decide from what they say",
    face: "happy",
    say: "My own pulls aren't on the clues any more. They're on my helpers. I like squeaky (a pull of +3) and I don't like big (−3). So I pounce on squeaky things that aren't big, and I never look at a clue myself.",
    task: "Tap my two lines and try other pulls. Can you make me pounce on big things instead? Then put my pulls back.",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "vacuum" },
  },
  {
    id: "miss",
    title: "My helpers missed something",
    face: "puzzled",
    say: "Uh-oh. The feather wand is one of my favorite toys, but it doesn't squeak. My squeak spotter stays dark, so I stay put. I can only be as good as what my helpers notice.",
    task: "Change helper A's pulls so it lights up for the feather as well as the mouse. Which clue do both toys have?",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "feather" },
  },
  {
    id: "straight",
    title: "Take away the bend",
    face: "amazed",
    say: "What if my helpers skipped the S, and passed on their totals as they are? Then something strange happens: the whole network turns into one plain neuron. The box below works out that neuron's pulls, and it gives the same answer as all three of us, every time.",
    task: "Switch the helpers' bend to “none” and compare my answer with the one-neuron answer. Try a few things. Then switch the S back on.",
    note: "Layers of straight lines fold into one straight line. The bend is what makes a layer worth having. Toy 1.8, The XOR Heartbreak, is a puzzle where that matters.",
    show: SHOW_ALL,
    set: { ...SQUEAK_AND_SIZE, bend: "none", thing: "mouse" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Here's a blank network: every pull and mood at zero. Make helper A a toy spotter that lights up for the mouse and the feather only, helper B a danger spotter for the vacuum and the dog, then set my pulls so I pounce on the toys and nothing else.",
    task: "Tap lines and circles to set them. The tracker under me ticks each part, and the table below checks every thing.",
    show: SHOW_ALL,
    set: { ...BLANK, bend: "sigmoid", thing: "mouse" },
  },
];
