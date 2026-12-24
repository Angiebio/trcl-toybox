// steps.js · the guided tour of Toy 12.5, "Forger and Detective", as data.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder)
//   v0.2 (GPT's review): the forger gets the score's slope, not just the score, and moves its fakes
//   together; the judge checks variety, not the whole shape.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// train, settings, run, batch) and what to set on arrival (`set`: fresh starts the page's run, run
// no. 27 at the page's settings, from round 0; train: n trains it silently to round n first). A step
// with no `set` keeps going from where the last one left off. Every preset uses the page's
// settings, which don't earn a field note, and notes count only for runs and settings the learner
// chose (tests/gan.test.js). toy.js adds the live numbers to the card (card()).
//
// Philosophical: Siggy expects her forger to get better and better. What she finds is a forger
// that gets very good at one kind of nap, then runs from it, then runs back. She's a scientist, so
// she counts.

import { DIARY_SIZE, BATCH, ODDS_NEED, ROUNDS, PAGE_RUN } from "./world.js";

export const SHOW_ALL = ["train", "settings", "run", "batch"];
const n0 = (n) => n.toLocaleString("en-US");

export const STEPS = [
  {
    id: "naps",
    title: "Two kinds of nap",
    face: "happy",
    say: `This is my nap diary: ${DIARY_SIZE} naps, made up for this toy. They come in two kinds, so the purple bars make two humps: catnaps around 20 minutes and long naps around 80. My forger is a tiny network that turns random numbers into fake nap lengths (orange). My detective is another tiny network that scores any nap length from 0 (fake) to 1 (real): the green line.`,
    task: "Press Play and watch the orange fakes.",
    note: "Each arrow under the paper carries one random number up to the fake nap it becomes: random numbers in are how one network can make many different naps. Right now they all land between the two humps, where no real nap is.",
    show: ["train"],
    set: { fresh: true },
  },
  {
    id: "blind",
    title: "The forger never sees a nap",
    face: "puzzled",
    say: "Here's the strange part. My forger never looks at the diary; only the detective does. What the forger gets is the slope of the detective's green line at each of its fakes: would this fake score higher a little longer, or a little shorter? It nudges its own numbers so its fakes, taken together, slide uphill. And each round the detective goes first, learning to score real naps high and fakes low, so the green line keeps changing under them.",
    task: "Press +10 rounds a few times. Which way do the fakes slide?",
    note: "A round is one step for the detective (16 real naps and 16 fakes), then one step for the forger (16 new fakes). The forger's fakes all share its numbers, so one nudge moves them all; a few can even end up scoring worse.",
    show: ["train"],
    set: { fresh: true },
  },
  {
    id: "collapse",
    title: "Only long naps",
    face: "amazed",
    say: "Round 300, and every one of my fakes is a long nap. Not a single catnap. That's called mode collapse: the forger found one kind of nap the detective believed, and piled all its fakes there. And look at the green line: my detective has noticed. It now scores a catnap higher than a long nap, because any long nap might be one of my fakes.",
    task: "Find the green line over the catnap zone. Why don't the fakes go there?",
    note: "The forger only feels the slope of the green line right under its fakes, and out at the long naps the line is nearly flat. The pull toward the catnaps is there, but gentle.",
    show: ["train"],
    set: { train: 300 },
  },
  {
    id: "hop",
    title: "Round and round",
    face: "puzzled",
    say: "What if I keep going? The detective keeps its score low on long naps and slowly raises it in the gap between the humps, until suddenly the whole crowd of fakes slides across to the catnaps. Then the detective catches up there. Does it ever settle?",
    task: `Press Play and watch to round ${n0(ROUNDS)}. Count the hops in the strip under Fig. 2.`,
    note: "Training that goes round and round instead of settling down is called non-convergence. Ian Goodfellow, who led the 2014 paper that introduced GANs, wrote that in practice they \u201coften seem to oscillate\u201d.",
    show: ["train"],
  },
  {
    id: "twenty",
    title: "Twenty forgers",
    face: "happy",
    say: `Run no. ${PAGE_RUN} is one story. Every run starts from its own random numbers, so every forger has its own luck. Let's train ${BATCH} of them with these same settings, runs 1 to ${BATCH}, each for ${n0(ROUNDS)} rounds.`,
    task: `Press Train ${BATCH} forgers. How many cover both humps?`,
    note: "The judge's rule: a hump counts as covered when at least a fifth of the forger's fakes land in its zone (the shaded bands). Of my real naps, about 48% are in each. It checks for some of each kind, not that the fakes match my diary's whole shape.",
    show: ["train", "run", "batch"],
    set: { fresh: true },
  },
  {
    id: "odds",
    title: "Change the odds",
    face: "happy",
    say: "The 2014 paper warned that the forger \u201cmust not be trained too much without updating\u201d the detective. So what if my detective learned faster, or took more turns each round? Or my forger learned slower?",
    task: `Change one setting, then train ${BATCH} forgers again. Did the count go up or down?`,
    note: "A learning rate is how strongly each step follows the slope (Toy 2.3). Changing a setting starts the run on the bench over.",
    show: SHOW_ALL,
    set: { fresh: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Three field notes: catch a forger hopping, train one that covers both humps, and find settings where at least ${ODDS_NEED} of ${BATCH} forgers do.`,
    task: "Use the controls yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { fresh: true },
  },
];
