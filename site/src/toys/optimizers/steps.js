// steps.js · the guided tour of Toy 4.6, "The Optimizer Race", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// race, board, chart, hill) and which hill to set (`set.hill`), always from that hill's paw print.
// Races on a preset hill from its paw print never count for a trophy (tests check the rule), so the
// tour can show every hill's winner without handing over the challenge: the learner has to pick a
// hill or a start herself.
// Philosophical: Siggy is the race's commentator, not a racer. She's as surprised as anyone that the
// simplest racer wins the first race and can't move in the fourth.

import { search } from "./search.js";

const f = search();
const s = (hill, racer) => f.paw[hill].racers[racer];

export const SHOW_ALL = ["race", "board", "chart", "hill"];

export const STEPS = [
  {
    id: "meet",
    title: "Six racers, one hill",
    face: "amazed",
    say: "Six friends are racing to my cushion, each walking downhill its own way. They all feel the same slope under their paws. What they do with it, and what they remember from earlier steps, is different. The first to settle on the cushion and stay there wins.",
    task: "Press Race and watch the letters run. The board below says who finished when.",
    note: "GD is plain gradient descent, the walk from Toy 2.3. The others are the optimizers people train neural networks with.",
    show: ["race", "board"],
    set: { hill: "round" },
  },
  {
    id: "round",
    title: "Simple wins the bowl",
    face: "happy",
    say: `On a round bowl, plain gradient descent, with no memory at all, wins easily: home at step ${s("round", "plain").settle}. Momentum (Mo) keeps a running speed, so it shoots past the middle and swings around before it settles, at step ${s("round", "momentum").settle}.`,
    task: "Race again and follow Mo's dashed orange trail. Then look at Fig. 2: each line is one racer's ouch, step by step.",
    note: "Fig. 2 counts in tens: each gridline is ten times the one below it.",
    show: ["race", "board", "chart"],
    set: { hill: "round" },
  },
  {
    id: "valley",
    title: "A long valley",
    face: "puzzled",
    say: `A long, narrow valley lying at a slant. Plain steps drop to the valley floor in a few strides, then crawl along it, because the floor is so gentle (home at step ${s("valley", "plain").settle}). Momentum keeps a running speed, so along the floor its gentle pushes pile up. Nesterov (Ne) feels the slope where it's about to coast to, so it brakes in time, and wins at step ${s("valley", "nesterov").settle}.`,
    task: "Race, and compare GD's trail with Ne's. Where does each one waste steps?",
    show: ["race", "board", "chart"],
    set: { hill: "valley" },
  },
  {
    id: "lined",
    title: "Line it up",
    face: "amazed",
    say: `The same valley, turned to line up with setting 1, and my paw print turned with it. For GD, Mo and Ne nothing changes: they take exactly the same steps as on the slanted valley, and Ne wins again at step ${s("lined", "nesterov").settle}. But AdaGrad, RMSProp and Adam give each setting its own step size, and lined up, that helps a lot: Adam now finishes at step ${s("lined", "adam").settle} instead of ${s("valley", "adam").settle}, and AdaGrad at step ${s("lined", "adagrad").settle} instead of never.`,
    task: "Race, and compare the board with the slanted valley's. Who changed, and who didn't?",
    note: "Their trick works setting by setting, along the map's own axes. On the slanted valley the steep and gentle directions each mix both settings, so the trick can't pull them apart.",
    show: ["race", "board", "chart"],
    set: { hill: "lined" },
  },
  {
    id: "plateau",
    title: "A flat table",
    face: "puzzled",
    say: `Out on this table the ground is so flat the slope is under 0.0001. GD, Mo and Ne take steps that size, so they hardly move. AdaGrad, RMSProp and Adam divide each step by how steep the ground has been, so small slopes still make full-size steps. AdaGrad wins at step ${s("plateau", "adagrad").settle}. RMSProp gets there at step ${s("plateau", "rmsprop").touch} but never settles.`,
    task: "Race and watch RP: why can't it sit still once it's there?",
    note: "RMSProp divides each step by a fading average of recent steepness. Near the bottom the slope and that average shrink together, so its steps stay about one learning rate long, too long to stay on a cushion this small.",
    show: ["race", "board", "chart"],
    set: { hill: "plateau" },
  },
  {
    id: "bumpy",
    title: "A dip on the way",
    face: "amazed",
    say: `A small dip on the way down. GD, AdaGrad and RMSProp get caught in it and never get out: it's low ground, but not the bottom. Momentum carries Mo, Ne and Adam (which has momentum built in) straight through. Nesterov wins at step ${s("bumpy", "nesterov").settle}. Polyak saw this in 1964: thanks to its inertia, he wrote, the heavy ball will “skip over” small dips.`,
    task: "Race. Which racers stop short, and which roll on?",
    show: ["race", "board", "chart"],
    set: { hill: "bumpy" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Five hills, five different stories. Now you run the races. Win my four trophies: a race won by plain GD, one won by a momentum racer, one won by a step-size racer (AdaGrad, RMSProp or Adam), and an upset: the same hill, a different start, a different winner.",
    task: "Pick a hill yourself, or tap the map to choose a new start, then press Race. Races count once you've picked the hill or the start.",
    show: SHOW_ALL,
    set: { hill: "round" },
  },
];
