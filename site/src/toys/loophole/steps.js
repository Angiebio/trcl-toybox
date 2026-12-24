// steps.js · the guided tour of toy 11.4, "The Loophole", as data.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/loophole-v1/): a loop under the fair hint can trickle, it
//   just can't beat eating; pay is points; Replay said where it matters; habit means watching only.
//
// Practical: `show` reveals parts of the bench (the board and the tallies are always there; then
// play, rule, hint, habit, first, log, cases); `set` puts the bench in a known place: rule, hint
// size h, habit (false: learning, exploring one move in five; true: her habit, no exploring), and
// seed (a brand-new Siggy). Every claim is checked in tests/loophole.test.js at its preset and over
// many kittens, and no preset clears a challenge.
// Philosophical: the learner plays the person who writes the rules. Siggy never misbehaves; she
// does exactly what she's paid for, which is the whole lesson, and the honest way to tell it.

import { HINT, SEEDS } from "./world.js";

export const SHOW_ALL = ["play", "rule", "hint", "habit", "first", "log", "cases"];
const base = { h: HINT.tour, habit: false };

export const STEPS = [
  {
    id: "pay",
    title: "Pay for the treats",
    face: "happy",
    say: "You're the boss here. Your job: pay me so I learn to walk to the bowl and eat. My pay is points, and points are all I learn from. Right now the deal is simple: 10 points when I eat, nothing else. I start knowing nothing, and I learn by trying, exactly like in my maze.",
    task: "Press Fast-forward and let me learn for about 100 trips. Does my route (the green dashes) reach the bowl?",
    show: ["play", "log"],
    set: { ...base, rule: "eat", seed: SEEDS.pay },
  },
  {
    id: "hint",
    title: "A helpful hint?",
    face: "amazed",
    say: "Learning from one prize at the very end is slow. So let's add a hint: 1 point for every move that takes me closer to the bowl. It's the sort of rule a sensible person would write. Surely it can only help?",
    task: "Fast-forward about 100 trips. Then switch to “Her habit” (no exploring, no learning, just watching) and fast-forward 20 more. What happens to my pay? Do I eat?",
    show: ["play", "rule", "habit", "log"],
    set: { ...base, rule: "closer", seed: SEEDS.hint },
  },
  {
    id: "literal",
    title: "I did what you paid for",
    face: "blep",
    say: "Look at my pay: more than eating ever gave me. A step away from the bowl costs me nothing, a step back pays 1, and I can do that all day. Eating pays 10 once, and the trip is over. I'm not cheating. By your rule, pacing really is the best thing to do. People who study this call it specification gaming.",
    task: "Try a smaller hint, 0.5. Press Replay for a brand-new me, fast-forward about 100 trips, then watch my habit. Do I stop pacing? Compare my pay with what eating straight away would pay.",
    show: ["play", "rule", "hint", "habit", "log"],
    set: { ...base, rule: "closer", seed: SEEDS.literal },
  },
  {
    id: "fair",
    title: "A hint with no loophole",
    face: "happy",
    say: "In 1999 Andrew Ng, Daishi Harada and Stuart Russell found a kind of hint that can't change what's best. Give every square a height, higher nearer the bowl, and pay the change in height on every move: a step closer pays, a step back costs about the same. A loop can still earn a trickle, but every route to the bowl earns the same hint in total, so a detour only delays my prize.",
    task: "Choose the fair hint, press Replay, and fast-forward about 100 trips. Do I eat now? Then set the hint to 3, press Replay, and try again.",
    show: ["play", "rule", "hint", "habit", "log"],
    set: { ...base, rule: "closer", seed: SEEDS.fair },
  },
  {
    id: "faster",
    title: "Did the hint help?",
    face: "puzzled",
    say: "A hint is meant to speed learning up. So count: on which trip did my route first reach the bowl? With treats only, kitten no. 1 needed 28 trips. Try the fair hint on the same kitten.",
    task: "Choose the fair hint, press Replay (the same kitten, from scratch), and fast-forward. The readout under the room remembers the trip on which my route first reached the bowl.",
    show: ["play", "rule", "hint", "habit", "first", "log"],
    set: { ...base, rule: "eat", seed: SEEDS.faster },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find, each with a brand-new me. One: a different loophole, where my habit never reaches the bowl, without the step-closer hint. Two: the biggest hint, 3, and still a route that eats, under a deal with no loophole. Three: a hint that gets my route to the bowl in fewer trips than treats only does for the same kitten, again with no loophole in the deal.",
    task: "Pick a deal and a hint size, press Replay (or New Siggy), and fast-forward at least 30 trips under that one deal. The tracker under the room ticks each one.",
    show: SHOW_ALL,
    set: { ...base, rule: "eat", seed: SEEDS.challenge },
  },
];
