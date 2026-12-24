// steps.js · the guided tour of Toy 5.6, "Ask the Whole Litter", as data.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/ensembles-v1/): the wrong notes as a chance per note
//   (two in the tour's world), and both kittens learn them; a handful in forty-note terms; the
//   straight-kitten step's real reason (shared mistakes, against an always-"not a toy" yardstick).
// v0.1: first build.
//
// Practical: step 1's ask is the goal's first move (tick "Show new things"). `show` reveals parts of
// the bench a few at a time (fresh, handful, ask, size, worlds, kind, view, probe, truth); `set`
// puts the world, the kittens and the view back to a known place. The many-worlds numbers Siggy
// quotes come from runs.json (tests/ensembles.test.js re-runs worlds and checks them); a single
// world is bumpy, so per-world claims are made live, from that world's own numbers. No preset
// solves a challenge item: they need the probe or a new world, by the learner, in the challenge
// step or free play.
// Philosophical: Siggy doesn't promise the litter always wins. She finds out, world by world, and
// says what she finds, including the worlds where it loses.

export const SHOW_ALL = ["fresh", "handful", "ask", "size", "worlds", "kind", "view", "probe", "truth"];
import { TOUR_WORLD } from "./world.js";
const BASE = { world: TOUR_WORLD, kind: "bendy", size: 25, fresh: false, handful: -1, members: true, lone: true, truth: false };

export const STEPS = [
  {
    id: "lone",
    title: "One kitten, forty notes",
    face: "happy",
    say: "My kitten learned which things are toys from forty of my notes: toys are the just-right things in the middle of the map. But things fool me sometimes, so each note had about a one-in-eight chance of being labeled wrong (in this world, two are). My kitten is a little network, and it bent its border to fit almost every note, wrong ones included. Look for little islands.",
    task: "Tick \u201cShow new things\u201d: two hundred things my kitten has never seen. A ring means it gets that one wrong.",
    show: ["fresh"],
    set: { ...BASE, view: "lone" },
  },
  {
    id: "handful",
    title: "A handful each",
    face: "amazed",
    say: "Now a whole litter, and each kitten gets its own handful of my notes. To make a handful, draw a note at random forty times, putting it back each time. Usually about 25 different notes come up, some of them twice or more, and about 15 never do. That's called a bootstrap sample.",
    task: "Press \u201cNext kitten's handful\u201d a few times. Faded notes were left out; \u201c\u00d72\u201d means drawn twice. Does every kitten get the same handful?",
    show: ["fresh", "handful"],
    set: { ...BASE, view: "lone", handful: 0 },
  },
  {
    id: "ask",
    title: "Ask the litter",
    face: "happy",
    say: "Each kitten learns from its own handful, starting from its own random weights, so each draws its own wobbly border, wrong in its own places. Then they vote: a thing is a toy if most of the litter says so. Where the kittens agree, the map's color is deep; where they're split, it's pale. This is bagging, short for bootstrap aggregating.",
    task: "Press \u201cAsk the litter\u201d and watch twenty-five borders pile up. Then compare: who gets fewer new things wrong, my lone kitten or the litter?",
    show: ["fresh", "ask"],
    set: { ...BASE, view: "litter", fresh: true },
  },
  {
    id: "size",
    title: "How big a litter?",
    face: "puzzled",
    say: "A litter of one usually does worse than my lone kitten: it only saw about two-thirds of my notes. As the litter grows, the vote steadies. Over sixty worlds, the gains were big at first and small after about nine kittens. One world on its own can be bumpy, though.",
    task: "Slide the litter size from 1 up to 25 and watch the mistakes on new things.",
    show: ["fresh", "ask", "size"],
    set: { ...BASE, view: "litter", fresh: true, trained: true },
  },
  {
    id: "worlds",
    title: "Not every world",
    face: "amazed",
    say: "One world proves nothing. Each new world has new notes, wrong ones in new places, and new things to test on. I tried sixty worlds: the litter of twenty-five made fewer mistakes on new things in most of them, but not all.",
    task: "Press \u201cNew world\u201d a few times. Does the litter win every time?",
    show: ["fresh", "ask", "size", "worlds"],
    set: { ...BASE, view: "litter", fresh: true, trained: true },
  },
  {
    id: "kind",
    title: "Straight-line kittens",
    face: "puzzled",
    say: "Now a litter of kittens who can only draw straight lines. One line can't go round the just-right middle, so every one of them gets a lot wrong, often more than a kitten that just said \u201cnot a toy\u201d every time. Their lines swing about from handful to handful, but they all miss the round middle in much the same places, so the vote mostly repeats their mistakes. Over sixty worlds the straight litter won some and lost some, and gained nothing on average. A litter calms wobbly guesses; it can't fix a blind spot every kitten shares.",
    task: "Switch to \u201cStraight-line kittens\u201d and look at the mistakes. Then switch back.",
    show: ["fresh", "ask", "size", "worlds", "kind"],
    set: { ...BASE, view: "litter", fresh: true, trained: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things for you, and from here on they count, with my bendy litter of twenty-five. Find a spot where the litter is split as evenly as it can be. Find a new thing my lone kitten gets wrong and the litter gets right. And find a world where the litter loses.",
    task: "Tap the map to ask the litter about any spot. The tracker under the map counts what you've found.",
    show: SHOW_ALL,
    set: { ...BASE, view: "litter", fresh: true, trained: true },
  },
];
