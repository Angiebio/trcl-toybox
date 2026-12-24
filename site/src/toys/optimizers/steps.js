// steps.js · the guided tour of Toy 4.6, "The Optimizer Race", as data.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/optimizers-gemini/): the last step says "starting spot" (the page's Start button
//   is something else), and an upset can be measured against a tour race she watched.
//   v0.2, from the outside review (reviews/optimizers-v1/, GPT): Siggy asks for a prediction before
//   each race and explains after it (`say` before, `after` once the replay ends), so the tour stops
//   spoiling its own experiments; the racers don't feel "the same slope" once they spread out;
//   step 1 says what a spot and its height mean; "never" is "not within 300 steps".
// v0.1: first tour.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// race, board, chart, hill) and which hill to set (`set.hill`), always from that hill's paw print.
// Races on a preset hill from its paw print never count for a trophy (tests check the rule), so the
// tour can show every hill's winner without handing over the challenge: the learner has to pick a
// hill or a start herself.
// Philosophical: Siggy is the race's commentator, not a racer. She guesses along with the learner
// and is as surprised as anyone that the simplest racer wins the first race and can't move in the
// fourth.

import { search } from "./search.js";
import { RULES } from "./world.js";

const f = search();
const s = (hill, racer) => f.paw[hill].racers[racer];
const done = (x) => (x.settle !== null ? `step ${x.settle}` : `not within ${RULES.maxSteps} steps`);

export const SHOW_ALL = ["race", "board", "chart", "hill"];

export const STEPS = [
  {
    id: "meet",
    title: "Six racers, one hill",
    face: "amazed",
    say: "Picture a network with just two settings it can learn. Every spot on this map is one pair of settings, and the height of the ground is the ouch: how badly the network does with them. Six friends are racing downhill to my cushion, the lowest ground. They all start on the paw print. Each step, each racer feels the slope where it stands and turns it into a step by its own rule, and some of them remember earlier steps.",
    task: "Press Race and watch the letters run. The board below says who got home when.",
    note: "Home means getting within 0.01 of the lowest ouch and staying there to the end of the race (300 steps at most). GD is plain gradient descent, the walk from Toy 2.3; the others are optimizers people train neural networks with.",
    show: ["race", "board"],
    set: { hill: "round" },
  },
  {
    id: "round",
    title: "Simple wins the bowl",
    face: "happy",
    say: "A perfectly round bowl. Momentum (Mo) keeps a running speed from step to step. GD remembers nothing at all. Who do you think gets home first?",
    after: `GD, with no memory at all, wins easily: home at step ${s("round", "plain").settle}. Momentum's speed carries it past the middle, and it swings around before it settles, at step ${s("round", "momentum").settle}.`,
    task: "Make your guess, then press Race and follow Mo's dashed orange trail. Fig. 2 shows each racer's ouch, step by step.",
    note: "Fig. 2 counts on a ten-times scale: each gridline is ten times the one below it.",
    show: ["race", "board", "chart"],
    set: { hill: "round" },
  },
  {
    id: "valley",
    title: "A long valley",
    face: "puzzled",
    say: "A long, narrow valley lying at a slant: steep across, very gentle along its floor. Nesterov (Ne) keeps a speed like Momentum, but feels the slope where it's about to coast to before it pushes. Who will like this hill?",
    after: `GD drops to the valley floor in a few strides, then crawls along it, because the floor is so gentle: home at step ${s("valley", "plain").settle}. Momentum's gentle pushes along the floor pile up into speed. Nesterov brakes in time and wins at step ${s("valley", "nesterov").settle}.`,
    task: "Guess, then press Race and compare GD's trail with Ne's. Where does each one waste steps?",
    show: ["race", "board", "chart"],
    set: { hill: "valley" },
  },
  {
    id: "lined",
    title: "Line it up",
    face: "amazed",
    say: "The same valley, turned to line up with setting 1, and my paw print turned with it. AdaGrad, RMSProp and Adam give each setting its own step size. Which racers do you think care which way the valley points?",
    after: `GD, Mo and Ne take exactly the same steps as on the slanted valley, and Ne wins again at step ${s("lined", "nesterov").settle}. But lined up, the step-size racers do much better: Adam gets home at step ${s("lined", "adam").settle} instead of ${s("valley", "adam").settle}, and AdaGrad at step ${s("lined", "adagrad").settle} instead of ${done(s("valley", "adagrad"))}.`,
    task: "Guess, then press Race and compare the board with the slanted valley's. Who changed, and who didn't?",
    note: "Their trick works setting by setting, along the map's own axes. On the slanted valley the steep and gentle directions each mix both settings, so the trick can't pull them apart.",
    show: ["race", "board", "chart"],
    set: { hill: "lined" },
  },
  {
    id: "plateau",
    title: "A flat table",
    face: "puzzled",
    say: "Out on this table the ground tilts by less than 0.0001. GD and the momentum racers step learning rate × slope, so think how small that is. AdaGrad, RMSProp and Adam divide each slope by how steep the ground has been. What happens when the ground has been almost flat all along?",
    after: `GD, Mo and Ne hardly move. The step-size racers rescale those tiny slopes into much bigger steps, and AdaGrad wins at step ${s("plateau", "adagrad").settle}. RMSProp reaches the cushion at step ${s("plateau", "rmsprop").touch} but never settles.`,
    task: "Guess, then press Race and watch RP once it's there. Why can't it sit still?",
    note: "RMSProp divides each step by a fading average of recent steepness. Near the bottom the slope and that average shrink together, so its steps stay about one learning rate long, too long to stay on a cushion this small.",
    show: ["race", "board", "chart"],
    set: { hill: "plateau" },
  },
  {
    id: "bumpy",
    title: "A dip on the way",
    face: "amazed",
    say: "A small dip on the way down: low ground, but not the bottom. Which racers do you think will stop in it, and which will roll on?",
    after: `GD, AdaGrad and RMSProp get caught in the dip and never get out. Momentum carries Mo, Ne and Adam (which has momentum built in) straight through, and Nesterov wins at step ${s("bumpy", "nesterov").settle}. Polyak saw this in 1964: thanks to its inertia, he wrote, the heavy ball will “skip over” small dips.`,
    task: "Guess, then press Race. Which racers stop short, and which roll on?",
    show: ["race", "board", "chart"],
    set: { hill: "bumpy" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Five hills, five different stories. Now you run the races. Win my four trophies: a race won by plain GD, one won by a momentum racer, one won by a step-size racer (AdaGrad, RMSProp or Adam), and an upset: a new starting spot that changes the winner on a hill you've already seen raced (my tour's races count for that).",
    task: "Pick a hill yourself, or tap the map to choose a new starting spot, then press Race. A race counts once you've picked the hill or the starting spot.",
    show: SHOW_ALL,
    set: { hill: "round" },
  },
];
