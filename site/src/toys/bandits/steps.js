// steps.js · the guided tour of toy 11.1, "Which Treat Jar?", as data.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/bandits-v1/): all three rules on one kitten before the
//   200 kittens; missed treats are expected, not counted; UCB1's bonus grows for jars left alone;
//   "on average" for stretches; a random check picks from all four jars.
//
// Practical: `show` reveals parts of the bench (jars and the tallies are always there; then
// lids, rule, eps, play, kittens, cases); `set` puts the bench in a known place on arrival:
//   rule     who chooses: "you", "greedy", "epsilon" (curious) or "ucb" (benefit of the doubt)
//   seed     which kitten (her luck); a new seed starts a fresh run
//   keep     true: keep the dips the learner already made (step 2 looks at step 1's dips)
//   eps      the curiosity dial; lids: show the true chances; summer: "short" or "long"
// Every number a step states is checked in tests/bandits.test.js against its preset, and no
// preset clears a challenge.
// Philosophical: Siggy doesn't explain the explore-or-exploit puzzle; she lives it. She gets
// stuck, gets curious, gets clever, and the learner watches her luck turn into a pattern.

import { CHALLENGE_KITTEN, EPS, GOALS, KITTENS, STORY, SUMMERS } from "./world.js";

export const SHOW_ALL = ["lids", "rule", "eps", "play", "kittens", "cases"];
const n = (v) => v.toLocaleString("en-US");

export const STEPS = [
  {
    id: "taste",
    title: "Four jars, one kitten",
    face: "amazed",
    say: "Four treat jars, the same but for their labels. When I dip a paw in, sometimes it comes out with a treat and sometimes empty, and some jars are kinder than others. I can only find out which by dipping. The bar under each jar is my guess so far: the share of my dips into it that gave a treat.",
    task: "Tap the jars to give me 20 dips, spread out however you like. Which jar do you think is best?",
    show: [],
    set: { rule: "you", seed: 7, eps: EPS.tour, lids: false, summer: "short" },
  },
  {
    id: "lids",
    title: "Lift the lids",
    face: "puzzled",
    say: "Every jar has a hidden chance of giving a treat. Lift the lids and a green line shows each jar's real chance beside my guess. After only a few dips a guess can be way off: two empty dips in a row can make a good jar look hopeless.",
    task: "Tick “Lift the lids”. How close were my guesses? Which jar did you dip into least?",
    show: ["lids"],
    set: { rule: "you", keep: true, eps: EPS.tour, lids: false, summer: "short" },
  },
  {
    id: "greedy",
    title: "Greedy Siggy",
    face: "happy",
    say: "New plan. I'll taste each jar once, then always go back to whichever jar has done best so far. No dips wasted on jars that look worse. That's called being greedy, and it sounds sensible, doesn't it?",
    task: "Press Play and watch where my 100 dips go. When I'm done, lift the lids.",
    show: ["lids", "play"],
    set: { rule: "greedy", seed: STORY, eps: EPS.tour, lids: false, summer: "short" },
  },
  {
    id: "curious",
    title: "A little curiosity",
    face: "blep",
    say: "Same kitten, same jars, same luck. One change: a quarter of the time, I'll dip into a jar picked at random from all four (sometimes that's the one I'd have picked anyway), just to check. Exploring costs me a few treats now. Does it pay?",
    task: "Press Play. Where do my dips go this time? Then move the curiosity dial and press Replay to run the same kitten again.",
    show: ["lids", "rule", "eps", "play"],
    set: { rule: "epsilon", seed: STORY, eps: EPS.tour, lids: false, summer: "short" },
  },
  {
    id: "doubt",
    title: "The benefit of the doubt",
    face: "happy",
    say: "A cleverer idea. A jar I've hardly tried might be better than it looks, so I give each jar a bonus and pick the highest score, my guess plus the bonus. Dipping into a jar shrinks its bonus; leaving a jar alone lets its bonus creep up, so sooner or later I check it again. The score is for choosing, not a chance, so it can go past 100%. Peter Auer, Nicolò Cesa-Bianchi and Paul Fischer published this rule in 2002 and called it UCB1.",
    task: "Press Step a few times and watch the scores under the jars: the jar I just dipped into drops, and the others creep up.",
    show: ["lids", "rule", "eps", "play"],
    set: { rule: "ucb", seed: STORY, eps: EPS.tour, lids: false, summer: "short" },
  },
  {
    id: "kittens",
    title: `${n(KITTENS)} kittens`,
    face: "puzzled",
    say: `One kitten is luck. So here are ${n(KITTENS)} kittens, each with ${n(SUMMERS.short)} dips at the same four jars, for each of my three rules. The chart counts missed treats: the treats a kitten can expect to have lost by not always using the best jar. Each dip into a worse jar adds the gap between the two jars' chances, whether or not that dip happened to give a treat: the heart jar instead of the moon jar adds 0.15 of a treat.`,
    task: `Press “Run ${n(KITTENS)} kittens”. Whose missed treats pile up fastest? How many greedy kittens ended up favoring a worse jar?`,
    show: ["lids", "rule", "eps", "play", "kittens"],
    set: { rule: "epsilon", seed: STORY, eps: EPS.tour, lids: true, summer: "short" },
  },
  {
    id: "summer",
    title: "The long summer",
    face: "amazed",
    say: `Now ${n(SUMMERS.long)} dips each. Curious, I keep making random checks at the same rate forever, so on average every stretch of dips costs me about the same: I keep checking jars I already know are worse. The benefit of the doubt checks less and less as it grows sure, so on average its later stretches cost fewer missed treats, though any one stretch can still go badly.`,
    task: `Choose ${n(SUMMERS.long)} dips and run ${n(KITTENS)} kittens. In the table, compare what the last 1,000 dips cost each rule.`,
    note: "A well-tuned curiosity dial can still miss fewer treats over a whole summer (that's your challenge). But to tune it you'd need to know how long the summer is and how different the jars are. UCB1 has no dial.",
    show: ["lids", "rule", "eps", "play", "kittens"],
    set: { rule: "ucb", seed: STORY, eps: EPS.tour, lids: true, summer: "long" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Three things to find. One: a kitten whose greedy run gets stuck, with a worse jar as her favorite (the jar she dipped into most) after 100 dips. Two: a curiosity setting that misses fewer than ${GOALS.short} treats on average over a short summer of ${n(SUMMERS.short)} dips. Three: one that misses fewer than ${GOALS.long} over a long summer of ${n(SUMMERS.long)}.`,
    task: "For the first, use Greedy and Next kitten. For the others, choose Curious, move the dial, pick the summer and press Run 200 kittens. The tracker under the jars ticks each one.",
    show: SHOW_ALL,
    set: { rule: "greedy", seed: CHALLENGE_KITTEN, eps: EPS.tour, lids: false, summer: "short" },
  },
];
