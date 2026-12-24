// steps.js · the guided tour of Toy 5.5, "Practice with Missing Whiskers", as data.
// v0.3 · 24DEC2026 · Flame Johnson (facts: research/toy-2.7-4.4-5.5-facts.md D1–D8)
//   v0.3 (reviews/dropout-gemini/): step 1 gives each whisker its own S-curve and says what the mood
//   is; step 2 turns the ouch into a typical miss (the ouch squares misses, so it looks small);
//   "Tape one whisker back" became "Switch one whisker off"; step 6 says the teams practiced with the
//   1.25 boost before it says the average matches, and counts the turns (64,000, not eight); the
//   cancelling is worded as the pushes' sizes against their total; the challenge says to put each
//   whisker back before the next.
//   v0.2 (reviews/dropout-v1/, GPT): the whiskers' job and the ouch explained first; fresh draws, not
//   "a different team" every slide; some whiskers matter hugely and some barely; one change at a time
//   in step 7, each result labeled with its keep; picking the keep on the new slides makes them
//   check slides; the averaging scoped to "nothing bends after the dropped layer".
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds { seed, keep, world,
// trained } (trained: practice both networks before the learner arrives). `show` reveals bench
// parts: "drop" (the dropout network's curve and row), "keep" (the slider), "whiskers" (the
// diagram, tap to switch one off), "crowd" (the 256-team average and single teams), "world"
// (8 or 24 practice slides), "scaling" (where the 1/keep goes). Every number Siggy quotes comes
// from stats.json, which tests/dropout.test.js recomputes from the code the page shows.
// Philosophical: the tour lets Siggy be fooled by her own practice score first. The lesson lands
// when the learner sees the memorizer's whiskers propping each other up, and one tap knocks it over.

import { TOUR_SEED, CHALLENGE_SEED, KEEP, ROUNDS, WORLDS } from "./world.js";
import STATS from "./stats.json";

const few = STATS.worlds.few, many = STATS.worlds.many;
const tour = few.rows[TOUR_SEED - 1], tourMany = many.rows[TOUR_SEED - 1];
const f4 = (v) => (v < 0.00005 ? "under 0.0001" : v.toFixed(4));
const f3 = (v) => v.toFixed(3);
// A typical miss, in the rug's own units: the ouch is half the average squared miss, so the
// root-mean-square miss is √(2 × ouch). An ouch of 0.02 is a typical miss of 0.2, not "2% off".
export const typicalMiss = (ouchValue) => Math.sqrt(2 * ouchValue);

// The numbers the tour quotes. tests/dropout.test.js checks each against a fresh run.
export const SAID = {
  p0: f4(tour.plain.practice), t0: f4(tour.plain.test), p8: f4(tour.keep[0.8].practice), t8: f4(tour.keep[0.8].test),
  t5: f4(tour.keep[0.5].test), m0: f4(tourMany.plain.test), m8: f4(tourMany.keep[0.8].test),
  helped8: few.keep[0.8].helped, helped65: few.keep[0.65].helped, helped5: few.keep[0.5].helped,
  many8: many.keep[0.8].helped, many65: many.keep[0.65].helped, many5: many.keep[0.5].helped,
  worstPlain: f3(few.worst.plain), worstDrop: f3(few.worst.dropout), sturdier: few.worst.sturdier,
  cancelPlain: few.cancel.plain.toFixed(1), cancelDrop: few.cancel.dropout.toFixed(1), seeds: STATS.seeds,
  rounds: STATS.rounds.toLocaleString("en-US"),
  miss0: typicalMiss(tour.plain.test).toFixed(2), turns: (ROUNDS * WORLDS.few).toLocaleString("en-US"),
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
    say: "I bat a toy mouse across the rug and guess where it stops, measured from a chalk mark (below 0: it stopped short). We made up the slides, and the rug is bumpy. Each of my eight whiskers (helpers) reads how hard I batted, bends it through its own S-curve, and makes a signal; a pull says how much that signal adds to my guess or takes away; I add them up, plus my mood (a learned starting number). They learn from eight practice slides (purple dots). The hollow dots are forty new slides I never practice on.",
    task: "Press Practice. Then compare my ouch on the practice slides with my ouch on the new ones. The ouch measures how far off my guesses are: smaller is better, and 0 would mean every guess exact.",
    show: [],
    set: { seed: TOUR_SEED, keep: 1, world: "few", trained: false },
  },
  {
    id: "memorized",
    title: "Too good to be true",
    face: "amazed",
    say: `My practice ouch is ${SAID.p0}: I hit nearly every practice slide, bumps and all. On the new slides it's ${SAID.t0}, a typical miss of about ${SAID.miss0} on the rug (the ouch squares each miss, so it looks small). I learned the rug's bumps, not how the mouse slides. That's called overfitting.`,
    task: "Drag along the graph. Where does my guess bend just to catch one practice dot?",
    show: [],
    set: { seed: TOUR_SEED, keep: 1, world: "few", trained: true },
  },
  {
    id: "dropout",
    title: "Practice with missing whiskers",
    face: "happy",
    say: `Now a trick. Every time I practice a slide, each whisker gets a fresh chance to join in: it stays with a chance of ${KEEP.start} (the keep probability) and sits out otherwise. Sometimes the same team turns up again; sometimes all eight join. The whiskers in send 1 ÷ ${KEEP.start} = 1.25 times as much, so for any one bat my total comes out the same on average. That's dropout. After practice, both networks are scored with every whisker in.`,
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
    title: "Switch one whisker off",
    face: "amazed",
    say: "Here's what happened inside. Without dropout, some of my whiskers push my guess way up and others pull it way down, and the bumps come from them nearly cancelling. Switch off one of the big pushers and the balance breaks. Others hardly matter. With dropout, any push might lose its partner on any slide, so big cancelling pushes were risky, and they stayed small.",
    task: "Tap a whisker on the diagram to switch it off in both networks, then tap it again to put it back before trying the next. Which removals hurt, and which barely matter?",
    note: `Across ${SAID.seeds} runs, switching off the worst whisker raised the new-slide ouch by ${SAID.worstPlain} on average without dropout, and by ${SAID.worstDrop} with it. And without dropout, my eight whiskers' pushes, sized up without their signs, came to about ${SAID.cancelPlain} times their actual total (big pushes cancelling); with it, about ${SAID.cancelDrop} times.`,
    show: ["drop", "keep", "whiskers"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "crowd",
    title: "256 teams in one",
    face: "blep",
    say: `With eight whiskers there are 256 possible teams. Each time I practiced a slide, one of them took that turn (${SAID.turns} turns in all), all sharing the same pulls, and the whiskers in it sent 1.25 times as much. So averaging all 256 teams, each weighted by how likely it was, comes out the same as using every whisker once with no extra scaling. Here that's exact, because my guess is a plain sum of what my whiskers send and nothing bends after them. Without the 1.25, the teams' average would give my whiskers only 0.8 of their share.`,
    task: "Press “Show the 256-team average”. Does it land on my dropout guess? Then show a few single teams.",
    note: "When something bends after the dropped whiskers (another layer of S-curves, or an S on the final answer), the full network is only an approximation to that average. It works well in practice, but there's no general proof it's close.",
    show: ["drop", "keep", "whiskers", "crowd"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "notalways",
    title: "Not always",
    face: "puzzled",
    say: `Does dropout always help? No. Drop too much and I can't learn the real pattern well: with my eight slides, keep 0.5 gives a new-slide ouch of ${SAID.t5}, worse than ${SAID.t0} without dropout. And with more practice slides the real pattern is easier to spot, so there's less for dropout to fix: with 24 slides, keep 0.8 gives ${SAID.m8} against ${SAID.m0} without.`,
    task: "One change at a time: with 8 slides, try keep 0.5 and press Practice. Then set keep back to 0.8, switch to 24 slides, and practice again.",
    note: `Over ${SAID.seeds} runs with 8 slides, dropout helped in ${SAID.helped8} at keep 0.8, ${SAID.helped65} at 0.65 and ${SAID.helped5} at 0.5. With 24 slides: ${SAID.many8}, ${SAID.many65} and ${SAID.many5}.`,
    show: ["drop", "keep", "whiskers", "crowd", "world"],
    set: { seed: TOUR_SEED, keep: KEEP.start, world: "few", trained: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "New practice slides and a new start. Find three things: a keep probability where dropout beats no dropout on the new slides; one where it does worse; and the one whisker whose loss hurts my no-dropout guess the most. (Picking a keep by looking at the new slides turns them into check slides: a fair final score would need fresh slides nobody looked at.)",
    task: "Set the keep, press Practice, and compare the new-slide ouches. For the third, switch whiskers off one at a time, tapping each again to put it back before the next; the note under the whiskers keeps a list.",
    show: SHOW_ALL,
    set: { seed: CHALLENGE_SEED, keep: 1, world: "few", trained: false },
  },
];
