// steps.js · the guided tour of Toy 9.4, "Same Cat, New Angle", as data.
// v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// "yours" for the second grid in the stage; "recipe", "lesson", "digits", "closer" in the panel),
// which sits first (`focus`), and what to set on arrival (`set`):
//   recipe: [...]    the changes allowed (only steps 1 and 2 set one: none at all)
//   run: n           which run (steps 1 and 2: run 1, the run the numbers below describe)
//   digit: d         the lesson strip's digit
//   cell: [dx, dy]   the grid square shown up close
// From step 3 on, no step sets a recipe: every recipe that earns credit is the learner's own
// (tests/augment.test.js checks that no preset earns any part). The numbers in steps 1, 2 and 6
// come from world.js (the survey's run 1, and its 20-run averages), so they can't drift from what
// the bench shows; steps 3 to 5 react to the learner's own result through toy.js card().
// Philosophical: Siggy expects more changes to make a better reader, and is wrong in a useful way.

import { TOUR, AVG, RUNS, way } from "./world.js";

export const SHOW_ALL = ["yours", "recipe", "lesson", "digits", "closer"];
const W = TOUR.worst;
const drop = (a, b) => (Math.round((Number(a) - Number(b)) * 10) / 10).toFixed(1);

export const STEPS = [
  {
    id: "off",
    title: "Off-center",
    face: "amazed",
    say: `This little reader learned digits from 200 lessons, 20 of each, written by real people. Then it read 500 digits by 13 strangers. The middle square of the grid is those digits as written: ${TOUR.centerRight} of 500 right, ${TOUR.center}%. Every other square slides the same 500 digits first. One square over, it gets ${TOUR.ring1}% on average. Two squares over, ${TOUR.ring2}%. Same digits!`,
    task: `Find the worst square (${way(W.dx, W.dy)}, ${W.pct}%) and look at the digit shown up close below. What did the reader call it?`,
    focus: "closer",
    show: ["closer"],
    set: { recipe: [], run: 1, cell: [W.dx, W.dy], digit: 7 },
  },
  {
    id: "middle",
    title: "Every lesson in the middle",
    face: "puzzled",
    say: "Here's why, I think. Every lesson sits right in the middle of its card, stretched to the same height: a computer program did that to every form before anyone used them. The filters slide (Toy 9.1), and pooling forgives a few small wiggles (Toy 9.3). But the reader at the end gives every pooled square its own weight, so it learned where digits usually sit, too.",
    task: "Pick a few digits under “One lesson” and press “Another one”. Can you find a lesson that isn't in the middle?",
    focus: "lesson",
    show: ["lesson", "closer"],
    set: { recipe: [], run: 1, digit: 4 },
  },
  {
    id: "sideways",
    title: "Nudged lessons",
    face: "blep",
    say: "So here's a cheap trick: change the lessons. Each time a lesson comes up, nudge it first, a different way each time. Let's allow sideways nudges only, up to two squares left or right. My guess: it gets better at nudged digits. All of them?",
    task: "Turn on “Nudge sideways” and press Teach. Which squares of the Your recipe grid light up?",
    focus: "recipe",
    show: ["yours", "recipe", "lesson"],
    set: { digit: 7 },
  },
  {
    id: "updown",
    title: "Up and down, too",
    face: "happy",
    say: "It learns the nudges it's shown, and only those. A nudge down is as new to it as ever. So let's show it up and down as well.",
    task: "Add “Nudge up and down” and press Teach. Can you get the outer ring to 80% on average, with the middle still at 90% or more?",
    focus: "recipe",
    show: ["yours", "recipe", "lesson", "closer"],
    set: {},
  },
  {
    id: "upside",
    title: "Same digit, upside down?",
    face: "puzzled",
    say: "More changes, better reader? Let me turn some lessons upside down too. Same digit, new angle! Hmm. Look at this 6's versions. Some of them look an awful lot like a 9, and they're still labeled 6.",
    task: "Turn on “Upside down” and press Teach. Then look at Digit by digit: how many sixes and nines get mixed up now?",
    focus: "digits",
    show: ["yours", "recipe", "lesson", "digits"],
    set: { digit: 6 },
  },
  {
    id: "true",
    title: "Keep the label true",
    face: "amazed",
    say: `A change is only fair if the right answer stays the same. A nudge leaves a 6 a 6. Upside down, a 6 looks like a 9, and a mirrored 3 or 5 isn't a 3 or a 5 any more. Over ${RUNS} runs, Mirror cost ${drop(AVG.plain.center, AVG.mirror.center)} points on digits as written, Upside down ${drop(AVG.plain.center, AVG.upside.center)}, and all five changes at once ${drop(AVG.plain.center, AVG.all.center)}.`,
    task: "Try Mirror on its own, then all five at once. Which digits suffer most?",
    focus: "digits",
    show: SHOW_ALL,
    set: { digit: 5 },
  },
  {
    id: "learned",
    title: "What I learned",
    face: "happy",
    say: "Changed copies aren't new information. They're me telling the reader what doesn't matter: a nudge doesn't change a digit, so don't let it change your answer. Tell it something false, like “an upside-down 6 is still a 6”, and it learns that too. And one run is one run: some luck is in every result.",
    task: "Find the recipe you'd trust most, then press New run and teach it again. Does it hold up?",
    show: SHOW_ALL,
    set: {},
  },
];
