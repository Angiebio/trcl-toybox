// steps.js · the guided tour of Toy 4.3, "Cliffs and Valleys", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// walk, rate, leash, steep) and what to set on arrival (`set`: rate, leash (0 = none), paw). Every
// step sends her back to the paw print. No preset gets her home in 8 steps (tests check: the
// presets are 0.8 with no leash, 0.05 with none, 0.8 with leash 1, and 0.8 with leash 10), and the
// field notes only count for settings the learner picked.
// Philosophical: Siggy doesn't know about cliffs. She finds one the way gradient descent does: by
// trusting the slope under her paws, which is fine until the slope is enormous.

import { search } from "./search.js";

const f = search();
const r1 = (n) => n.toFixed(1);
const ratio = Math.round(f.ratio);
const tip = f.at(0.05, 0);
const face = Math.round(f.face);

export const SHOW_ALL = ["walk", "rate", "leash", "steep"];

export const STEPS = [
  {
    id: "hill",
    title: "A plateau, a cliff, a valley",
    face: "amazed",
    say: `A new hill, seen from above. I start up on the high, nearly flat ground at the top: the plateau. Where the purple lines crowd together, the ground drops away fast. That's a cliff. My cushion is in the valley below it. Under my paws at the paw print, the ground's steepness is about ${r1(f.plateau)}.`,
    task: "Tap a few spots: on the plateau, right where the lines crowd together, and down in the valley. Watch “Steepness here” under the map.",
    note: "Steepness is how fast the ouch changes for a tiny step. It's a made-up hill, built to show one thing clearly.",
    show: [],
    set: { rate: 0.8, leash: 0, paw: true },
  },
  {
    id: "fling",
    title: "Big strides",
    face: "happy",
    say: "My learning rate is 0.8, a bold one. Up on the gentle plateau that's a brisk, happy walk. Let's see what happens at the edge.",
    task: "Press Step, one step at a time. The green arrow is my next step. Keep going until something surprising happens.",
    show: ["walk"],
    set: { rate: 0.8, leash: 0, paw: true },
  },
  {
    id: "why",
    title: "Why so far?",
    face: "puzzled",
    say: `I'm not falling. Every step is the same rule as before: straight downhill, learning rate × steepness. On the plateau the steepness is about ${r1(f.plateau)}. On the cliff's face it reaches about ${face}, some ${ratio} times steeper. Same learning rate, so a step there can be ${ratio} times longer: one step that starts on the face throws me way past my cushion and off the map.`,
    task: "Press Walk, then look at Fig. 2 below the controls: how steep the ground was under each step. Find the step that started on the cliff.",
    note: "Fig. 2 counts in tens: each gridline is ten times the one below it, so a slope of 1 and one of 40 fit on the same chart.",
    show: ["walk", "steep"],
    set: { rate: 0.8, leash: 0, paw: true },
  },
  {
    id: "tiptoe",
    title: "Tiptoe?",
    face: "puzzled",
    say: `One fix: tiptoe. With a learning rate of 0.05, even a step on the steepest part of the face is at most 0.05 × ${face} ≈ ${(0.05 * f.face).toFixed(1)} long, and that stays on the map. But up on the plateau, I'm crawling.`,
    task: "Press Walk and watch the step counter. How many steps does tiptoeing take?",
    note: tip.arrivedAt !== null ? `It takes ${tip.arrivedAt} steps. A safe learning rate has to be small enough for the steepest ground I'll ever meet, and then it's too small everywhere else.` : undefined,
    show: ["walk", "rate", "steep"],
    set: { rate: 0.05, leash: 0, paw: true },
  },
  {
    id: "leash",
    title: "A leash",
    face: "happy",
    say: "Better idea: keep my bold learning rate, and put me on a leash. Before every step I check the slope. If it's steeper than the leash, I keep its direction but shrink it to the leash's length. So no step can be longer than learning rate × leash. The dotted circle around me shows that reach. People call this gradient clipping.",
    task: "Press Walk. In Fig. 2, the orange dots are the steps the leash cut. Did it cut one on the cliff?",
    show: ["walk", "rate", "leash", "steep"],
    set: { rate: 0.8, leash: 1, paw: true },
  },
  {
    id: "length",
    title: "How long a leash?",
    face: "puzzled",
    say: "Now a long leash: 10. On the cliff's face it lets a step be 0.8 × 10 = 8 long, and the map is only 10 wide. A leash that long hardly holds anything.",
    task: "Press Walk. Then drag the leash shorter until I stay on the map. Then much shorter: what happens to my steps on the gentle plateau?",
    show: SHOW_ALL,
    set: { rate: 0.8, leash: 10, paw: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Get me from the paw print to my cushion in ${f.challengeSteps} steps or fewer. Then, over different walks, fill in my four field notes: flung off, tiptoe, a short leash, and home in ${f.challengeSteps}.`,
    task: "Pick a learning rate and a leash yourself, then press Walk. Each walk starts at the paw print; the notes under the map tick themselves.",
    show: SHOW_ALL,
    set: { rate: 0.8, leash: 0, paw: true },
  },
];
