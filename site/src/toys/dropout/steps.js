// steps.js · the guided tour of Toy 5.5, "Practice with Missing Whiskers", as data.
// v0.1 · 23DEC2026 · Flame Johnson (facts: research/toy-2.7-4.4-5.5-facts.md D1–D8)
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds { seed, keep, world,
// trained } (trained: practice both networks before the learner arrives). `show` reveals bench
// parts: "drop" (the dropout network's curve and row), "keep" (the slider), "whiskers" (the
// diagram, tap to switch one off), "crowd" (the 256-team average and single teams), "world"
// (8 or 24 practice slides), "scaling" (where the 1/keep goes). Every number Siggy quotes comes
// from stats.json, which tests/dropout.test.js recomputes from the code the page shows.
// Philosophical: the tour lets Siggy be fooled by her own practice score first. The lesson lands
// when the learner sees the memorizer's whiskers propping each other up, and one tap knocks it over.

import { TOUR_SEED, CHALLENGE_SEED, KEEP } from "./world.js";
import STATS from "./stats.json";

const few = STATS.worlds.few, many = STATS.worlds.many;
const tour = few.rows[TOUR_SEED - 1], tourMany = many.rows[TOUR_SEED - 1];
const f4 = (v) => (v < 0.00005 ? "under 0.0001" : v.toFixed(4));
const f3 = (v) => v.toFixed(3);

// The numbers the tour quotes. tests/dropout.test.js checks each against a fresh run.
export const SAID = {
  p0: f4(tour.plain.practice), t0: f4(tour.plain.test), p8: f4(tour.keep[0.8].practice), t8: f4(tour.keep[0.8].test),
  t5: f4(tour.keep[0.5].test), m0: f4(tourMany.plain.test), m8: f4(tourMany.keep[0.8].test),
  helped8: few.keep[0.8].helped, helped65: few.keep[0.65].helped, helped5: few.keep[0.5].helped,
  many8: many.keep[0.8].helped, many65: many.keep[0.65].helped, many5: many.keep[0.5].helped,
  worstPlain: f3(few.worst.plain), worstDrop: f3(few.worst.dropout), sturdier: few.worst.sturdier,
  cancelPlain: few.cancel.plain.toFixed(1), cancelDrop: few.cancel.dropout.toFixed(1), seeds: STATS.seeds,
  rounds: STATS.rounds.toLocaleString("en-US"),
};
// The tour's story has to be true of the tour's own run.
if (!(tour.plain.practice < tour.keep[0.8].practice && tour.keep[0.8].test < tour.plain.test && tour.keep[0.5].test > tour.plain.test && tourMany.keep[0.8].test > tourMany.plain.test)) {
  throw new Error("WIRING FAILURE: the tour's run no longer does what the tour says it does");
}

export const SHOW_ALL = ["drop", "keep", "whiskers", "crowd", "world", "scaling"];

export const STEPS = [
  {
    id: "memorize",
    title: "Practice makes a memorizer",
    face: "puzzled",
    say: "I'm learning how far the toy mouse slides when I bat it, softer or harder. We made up the slides, and the rug is bumpy, so each one lands a little long or short. My eight whiskers (my helpers) learn from eight practice slides: the purple dots. The hollow dots are forty new slides I'll never practice on.",
    task: "Press Practice. Then compare my ouch on the practice slides with my ouch on the new ones.",
    show: [],
    set: { seed: TOUR_SEED, keep: 1, world: "few", trained: false },
  },
  {
    id: "memorized",
    title: "Too good to be true",
    face: "amazed",
    say: `My practice ouch is ${SAID.p0}: I hit nearly every practice slide, bumps and all. On the new slides it's ${SAID.t0}. I learned the rug's bumps, not how the mouse slides. That's called overfitting.`,
    task: "Drag along the graph. Where does my guess bend just to catch one practice dot?",
    show: [],
    set: { seed: TOUR_SEED, keep: 1, world: "few", trained: true },
  },
  {
    id: "dropout",
    title: "Practice with missing whiskers",
    face: "happy",
    say: `Now a trick. On every practice slide, each whisker sits out at random: it stays in with a chance of ${KEEP.start} (the keep probability) and is switched off otherwise. The whiskers still in send 1 ÷ ${KEEP.start} = 1.25 times as much, so my total comes out the same on average. Every slide, a different team of whiskers. That's dropout.`,
    task: "Press Practice and watch my whiskers flicker in and out. Then compare my two guesses: without dropout (purple, dashed) and with it (orange).",
    show: ["drop", "keep", "whiskers"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: false },
  },
  {
    id: "compare",
    title: "Worse at practice, better at the test",
    face: "blep",
    say: `With dropout my practice ouch went up, from ${SAID.p0} to ${SAID.p8}: I can't memorize every bump when any whisker might be missing. But my ouch on the new slides went down, from ${SAID.t0} to ${SAID.t8}.`,
    task: "Look at the two rows under the graph. Which number should I care about?",
    note: `One run can be lucky, so we ran ${SAID.seeds}, each with its own practice slides and its own start. Dropout (keep ${KEEP.start}) did better on the new slides in ${SAID.helped8} of them.`,
    show: ["drop", "keep", "whiskers"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "fragile",
    title: "Tape one whisker back",
    face: "amazed",
    say: "Here's what happened inside. Without dropout, my whiskers leaned on each other: some push my guess way up, others pull it way down, and the bumps come from them cancelling just so. Switch one off and the balance breaks. With dropout, no whisker could count on the others being there, so none of them did that.",
    task: "Tap a whisker on the diagram to switch it off in both of my networks. Which guess falls apart? Try a few, one at a time.",
    note: `Across ${SAID.seeds} runs, switching off the worst whisker raised the new-slide ouch by ${SAID.worstPlain} on average without dropout, and by ${SAID.worstDrop} with it. And without dropout, my whiskers' sends were about ${SAID.cancelPlain} times bigger than what they added up to; with it, about ${SAID.cancelDrop} times.`,
    show: ["drop", "keep", "whiskers"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "crowd",
    title: "256 teams in one",
    face: "blep",
    say: "With eight whiskers there are 256 possible teams, and every practice slide trained one of them, all sharing the same pulls. When I use every whisker with no extra scaling, that's the same as averaging all 256 teams, each weighted by how likely it was. Here it's exact, because my guess is a plain sum of what my whiskers send. Without the 1.25, the teams' average would give my whiskers only 0.8 of their proper share.",
    task: "Press “Show the 256-team average”. Does it land on my dropout guess? Then show a few single teams.",
    note: "In deeper networks, or with an S on the final answer, the full network is only an approximation to that average. It works well in practice, but there's no proof it's close in general.",
    show: ["drop", "keep", "whiskers", "crowd"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "notalways",
    title: "Not always",
    face: "puzzled",
    say: `Does dropout always help? No. Drop too much and I can't even learn the real pattern: at keep 0.5 my new-slide ouch here is ${SAID.t5}, worse than without dropout. And with more practice slides there's less to memorize, so less for dropout to fix: with 24 slides, it's ${SAID.m8} with dropout against ${SAID.m0} without.`,
    task: "Try keep 0.5 and press Practice. Then switch to 24 practice slides and compare again.",
    note: `Over ${SAID.seeds} runs with 8 slides, dropout helped in ${SAID.helped8} at keep 0.8, ${SAID.helped65} at 0.65 and ${SAID.helped5} at 0.5. With 24 slides: ${SAID.many8}, ${SAID.many65} and ${SAID.many5}.`,
    show: ["drop", "keep", "whiskers", "crowd", "world"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "New practice slides and a new start. Find three things: a keep probability where dropout beats no dropout on the new slides; one where it does worse; and the one whisker whose loss hurts my no-dropout guess the most.",
    task: "Set the keep, press Practice, and compare the new-slide ouches. For the third, switch whiskers off one at a time.",
    show: SHOW_ALL,
    set: { seed: CHALLENGE_SEED, keep: 1, world: "few", trained: false },
  },
];
