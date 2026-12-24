// steps.js · the guided tour of toy 11.3, "Learn the Habit", as data.
// v0.2 · 24DEC2026 · Flame Johnson (policy builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/policy-v1/): dip 1 only sets her usual and a tie moves
//   nothing; leanings named in step 2; unpicked bars usually, not always, move the other way; "in these
//   200 runs" for UCB1; staying wrong for hundreds of dips, not forever; where Run 200 kittens is.
//
// Practical: `show` reveals parts of the bench (the jars, the play bar and the tallies are always
// there; then lids, compare, nudge, kittens, cases); `set` puts the bench in a known place:
//   step     the nudge size (one of world.js's STOPS)
//   compare  true: she compares each dip's pay with her usual; false: with 0
//   bonus    true: every dip pays 4 extra points just for dipping
//   seed     which kitten (her luck); keep: true carries on with the kitten already on the bench
//   lids     show the jars' real chances (and missed treats, and the exact next nudge)
// Every number a step's words promise is checked in tests/policy.test.js against its preset (kitten
// no. 9's moon habit at dip 39, her heart habit at dip 34 against 0, the fish jar at 89% after one
// dip with the 4 points; kitten no. 53's heart habit at dip 6), and no preset clears a challenge.
// The words carry no litter numbers: those are worked out by the page at build time and arrive in
// the card's notes, so nothing here can drift from what the code does.
// Philosophical: Siggy doesn't explain policy gradients; she becomes one. She rolls her odds, gets
// surprised, leans a little, and the learner watches a habit grow out of nothing but surprises.

import { BIG_KITTEN, CHALLENGE_KITTEN, GOALS, KITTENS, STORY, TOUR } from "./world.js";

export const SHOW_ALL = ["lids", "compare", "nudge", "kittens", "cases"];
const n = (v) => v.toLocaleString("en-US");
const two = (v) => v.toFixed(2);

export const STEPS = [
  {
    id: "odds",
    title: "Odds, not guesses",
    face: "amazed",
    say: "The same four jars as Toy 11.1, with the same luck. But this time I don't keep a guess for each jar. I keep odds: how likely I am to pick each one. They start at 25% each, so my first dips are a roll of the dice. After each dip I compare its pay with my usual. Better? I nudge that jar's odds up. Worse? Down. The same? No change. My very first dip only sets my usual.",
    task: "Press Step ten times, slowly. After each dip, read the line beside my face: which jar's odds went up or down, and what happened to the other three?",
    show: [],
    set: { step: TOUR.step, compare: true, bonus: false, seed: STORY, lids: false },
  },
  {
    id: "usual",
    title: "Better than usual?",
    face: "puzzled",
    say: "Under each bar is my lean toward that jar, and my odds are shared out from the four leans. A treat pays 1 point, an empty dip 0, and my usual is my average pay so far. The surprise is pay minus usual: a treat when my usual is 0.6 is +0.4, an empty dip −0.6. The surprise moves my lean toward that jar, and my leans toward the others the opposite way. Then the odds are shared out again, so the other bars usually, though not always, move the other way. When one jar's odds reach 90%, I'll call it a habit.",
    task: "Press Play or Fast-forward and watch the bars. Which jar do I form a habit for, and by which dip? Then lift the lids.",
    show: ["lids"],
    set: { step: TOUR.step, compare: true, bonus: false, keep: true, lids: false },
  },
  {
    id: "zero",
    title: "Without my usual",
    face: "blep",
    say: "What if I don't compare with my usual, and measure every dip against 0 instead? Then every treat is good news, even a treat from the star jar, and an empty dip teaches me nothing at all. Now add 4 points just for dipping. Every dip is good news, so whatever I just did, I do more of.",
    task: "Press Play: where do my odds go this time? Then tick “4 points just for dipping” and press Replay. Last, tick “Compare with my usual” again, keep the 4 points, and Replay once more.",
    show: ["lids", "compare"],
    set: { step: TOUR.step, compare: false, bonus: false, seed: STORY, lids: false },
  },
  {
    id: "litter",
    title: "Same direction, less noise",
    face: "puzzled",
    say: `One kitten is luck, so here are ${n(KITTENS)} kittens with 1,000 dips each. Comparing with my usual doesn't change which way a nudge points on average: it takes the same amount off every surprise, and over all the ways a dip can turn out, that evens out. What it changes is the noise, how wildly a single nudge can swing.`,
    task: `Press “Run ${n(KITTENS)} kittens”, under the controls. Then untick “Compare with my usual” and run them again. Which row has more kittens with a habit for a worse jar? Read the nudge check under the table.`,
    note: "With the lids lifted, the line under the jars works out what my next nudge would be on average, over every way the next dip could go, both ways. The two averages match to every digit.",
    show: ["lids", "compare", "kittens"],
    set: { step: TOUR.step, compare: true, bonus: false, seed: STORY, lids: true },
  },
  {
    id: "big",
    title: "Too big a nudge",
    face: "amazed",
    say: `Big nudges learn fast. Too fast: one lucky treat early on and that jar's odds shoot up, and I try the others so rarely that I can stay wrong for hundreds of dips. Here's kitten no. ${BIG_KITTEN} again, the one greedy Siggy got stuck with in Toy 11.1, with my nudge size turned up to ${TOUR.big}.`,
    task: `Press Play. Then press “Run ${n(KITTENS)} kittens” at this nudge size. How many end with a habit for a worse jar, and how early do habits form?`,
    show: ["lids", "compare", "nudge", "kittens"],
    set: { step: TOUR.big, compare: true, bonus: false, seed: BIG_KITTEN, lids: false },
  },
  {
    id: "versus",
    title: "Odds or guesses?",
    face: "happy",
    say: `So which works better here, keeping odds or keeping guesses like Toy 11.1? Same ${n(KITTENS)} kittens, same jars, same luck, 1,000 dips each. Keeping odds has a price, too: a few of my kittens lock onto a worse jar, while in these 200 runs every benefit-of-the-doubt kitten ended favoring the moon jar; and over a short summer of just 100 dips, the greedy rule does better than I do.`,
    task: `Press “Run ${n(KITTENS)} kittens” at ${two(TOUR.step)}, then compare my missed treats with Toy 11.1's line under the table.`,
    show: ["lids", "compare", "nudge", "kittens"],
    set: { step: TOUR.step, compare: true, bonus: false, seed: STORY, lids: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Three things to find. One: a kitten who forms a habit for a worse jar while comparing with her usual. Two: a nudge size where at least ${GOALS.good} of the ${n(KITTENS)} kittens end with a habit for the moon jar. Three: a nudge size where the ${n(KITTENS)} kittens miss fewer treats on average than my ${two(TOUR.step)} did.`,
    task: `For the first, try Next kitten, or a bigger nudge. For the others, move the nudge size and press Run ${n(KITTENS)} kittens. The tracker under the jars ticks each one.`,
    show: SHOW_ALL,
    set: { step: TOUR.step, compare: true, bonus: false, seed: CHALLENGE_KITTEN, lids: false },
  },
];
