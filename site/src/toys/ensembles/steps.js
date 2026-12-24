// steps.js · the guided tour of Toy 5.6, "Ask the Whole Litter", as data.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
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
    say: "My kitten learned which things are toys from forty of my notes: toys are the just-right things in the middle of the map. But some of my notes are wrong, about one in eight, because things fool me sometimes. My kitten is a little network, and it bent its border to fit almost every note, wrong ones included. Look for little islands.",
    task: "Tick \u201cShow new things\u201d: two hundred things my kitten has never seen. A ring means it gets that one wrong.",
    show: ["fresh"],
    set: { ...BASE, view: "lone" },
  },
  {
    id: "handful",
    title: "A handful each",
    face: "amazed",
    say: "Now a whole litter, and each kitten gets its own handful of my notes. To make a handful, draw a note at random forty times, putting it back each time. So some notes come up twice or more, and some don't come up at all: about 37 in every 100 get left out. That's called a bootstrap sample.",
    task: "Press \u201cNext kitten's handful\u201d a few times. Faded notes were left out; \u201c\u00d72\u201d means drawn twice. Does every kitten get the same handful?",
    show: ["fresh", "handful"],
    set: { ...BASE, view: "lone", handful: 0 },
  },
  {
    id: "ask",
    title: "Ask the litter",
    face: "happy",
    say: "Each kitten learns from its own handful, so each draws its own wobbly border, wrong in its own places. Then they vote: a thing is a toy if most of the litter says so. Where the kittens agree, the map's color is deep; where they're split, it's pale. This is bagging, short for bootstrap aggregating.",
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
    say: "Now a litter of kittens who can only draw straight lines. No line can go round the just-right middle, so every one of them gets nearly half of the new things wrong: barely better than a coin flip. A vote of near-coin-flips doesn't reliably help. Over sixty worlds, the straight litter won some and lost some, and on average it gained nothing. A litter calms wobbly guesses; it can't fix a blind spot every kitten shares.",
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
