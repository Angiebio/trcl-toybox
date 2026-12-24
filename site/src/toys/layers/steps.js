// steps.js · the guided tour of Toy 1.7, "Layers of Whiskers", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews, reviews/layers-v1/): what the numbers mean comes first (a score from 0
//   to 1, lit above 0.50); the S is defined where it first appears; helpers are graded scores, not
//   switches; helper B "turns a clue into a warning" instead of claiming nobody measured size; the
//   feature built from several clues is step 5's job; step 6 shows a negative score times a
//   negative pull adding to Siggy's total; the challenge says moods are needed.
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
    say: "In Toy 1.1 I was one neuron, deciding alone. Now I have two helpers. They read the clues first, and I only listen to them: clues on the left, helpers in the middle, me on the right. Each circle's number is a score from 0 to 1, and it lights up when the score is above 0.50. The middle column is called a hidden layer, because nobody tells it what to say.",
    task: "Tap a picture under the diagram to put that thing in the grass, and watch the clues flow forward, one layer at a time.",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, bend: "sigmoid", thing: "mouse" },
  },
  {
    id: "neuron",
    title: "A helper is a neuron too",
    face: "happy",
    say: "Each helper adds up its clues the way I did in Toy 1.1. Helper A starts from its mood, −2 (a head start, here a sleepy one). The mouse's squeak adds 0.90 × 4 = 3.60, for a total of 1.60. Then the S, a curve that squeezes any total into a score between 0 and 1, turns 1.60 into 0.83. That's above 0.50, so A lights up. It's my squeak spotter.",
    task: "Tap helper A to see its sum written out. Then tap the knob on the line from “squeak” to A and drag that pull down to zero. What happens to A, and to me?",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "mouse" },
  },
  {
    id: "feature",
    title: "Turning a clue into a warning",
    face: "blep",
    say: "Helper B watches one clue, how huge a thing is, and turns it into a warning: its score is high for huge things and low for small ones. To me, a helper's score works like a new clue. That's called a feature. Helper B's is a simple one. In step 5 you'll build one that mixes several clues.",
    task: "Put the dog in the grass, then the mouse. Which helper lights up for each?",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "dog" },
  },
  {
    id: "decide",
    title: "I listen to how strongly they answer",
    face: "happy",
    say: "My own pulls aren't on the clues any more. They're on my helpers. My pull of +3 on helper A pushes me toward pouncing, −3 on helper B holds me back, and my mood of −1 holds me back a little too. I listen to how strongly each helper answers, not just whether it's lit: even a dark helper's small score still counts.",
    task: "Tap the knobs on my two lines and try other pulls. Can you make me pounce on big things instead? Then put my pulls back.",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "vacuum" },
  },
  {
    id: "miss",
    title: "My helpers missed something",
    face: "puzzled",
    say: "Uh-oh. The feather wand is one of my favorite toys, but it doesn't squeak. My squeak spotter barely answers (0.12), so I stay put. I can only be as good as what my helpers notice.",
    task: "Change helper A's pulls so it lights up for the feather as well as the mouse, and for nothing else. What do both toys have that the others don't? A helper that mixes several clues like that is a real feature.",
    show: ["things"],
    set: { ...SQUEAK_AND_SIZE, thing: "feather" },
  },
  {
    id: "straight",
    title: "Take away the S",
    face: "amazed",
    say: "What if my helpers skipped the S and passed on their totals as they are? Then a helper can send me a negative number, and a negative number along a lilac line adds to my total instead of holding me back. Stranger still, the two layers now do nothing one plain neuron couldn't. The box below works out that neuron, and its total matches mine, whatever's in the grass.",
    task: "Switch the helpers' bend to “none”. Compare my total with the one-neuron total in the box, for a few things. Then switch the S back on.",
    note: "Without the S, stacking helpers adds nothing one neuron couldn't do. The S is what makes a layer worth having. Toy 1.8, The XOR Heartbreak, is a puzzle where that matters.",
    show: SHOW_ALL,
    set: { ...SQUEAK_AND_SIZE, bend: "none", thing: "mouse" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Here's a blank network. Every pull and mood is zero, so every helper scores 0.50 for everything: right on the fence. Make helper A light up for the mouse and the feather only, helper B for the vacuum and the dog only, then set my pulls so I pounce on the toys and nothing else.",
    task: "Tap a knob to set a pull, or a circle to set its mood. Build the helpers first; their moods keep weak clues dark. The tracker under me ticks each part.",
    show: SHOW_ALL,
    set: { ...BLANK, bend: "sigmoid", thing: "mouse" },
  },
];
