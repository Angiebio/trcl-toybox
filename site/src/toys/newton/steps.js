// steps.js · the guided tour of Toy 4.7, "Newton's Shortcut", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// walk, guess, band, flip, cost, hill) and what to set (`set`: hill, saddleFree, size index, paw).
// Two walkers share the map: Siggy reads the curve (Newton), GD feels only the slope. The field
// notes need a start the learner tapped, so no preset can earn one (tests check), and the dial's
// note needs her own drag.
// Philosophical: Siggy is delighted by the shortcut, and then she isn't. The tour lets the learner
// feel both before anyone says "Hessian".

import { search } from "./search.js";
import { GD_RATE } from "./world.js";

const f = search();
const r2 = (n) => n.toFixed(2);

export const SHOW_ALL = ["walk", "guess", "band", "flip", "cost", "hill"];

export const STEPS = [
  {
    id: "curve",
    title: "Slope, and curve",
    face: "happy",
    say: "Remember my kittens' hill from Toy 2.3? GD, the lettered walker, feels only the slope under its paws and steps downhill. I'm going to feel one more thing: how the slope changes as I move, the curve of the ground. With the slope and the curve together, I can guess the shape of the whole bowl and jump straight to its bottom. That's Newton's method.",
    task: "Press Step once. Watch where each of us lands.",
    show: ["walk"],
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
  {
    id: "leap",
    title: "One leap",
    face: "amazed",
    say: `One step, and I'm on my cushion, at the very best line. GD, with a good learning rate (${GD_RATE.bowl}), takes ${f.paw.bowl.gd.arrivedAt} steps. No learning rate for me at all: the curve tells me how far to go.`,
    task: "Tap a new start anywhere on the map and press Step. Does one leap work from everywhere?",
    note: `Fig. 2 slices the hill along my leap: the real ground (purple) and the bowl I guessed (green, dashed). Here they're the same curve, because a straight-line fit scored by squared error really is a bowl. It's the answer statisticians get by solving for the best line directly.`,
    show: ["walk", "guess"],
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
  {
    id: "soft",
    title: "A soft valley",
    face: "amazed",
    say: "A new hill: a bowl near the bottom, but nearly straight farther out. Out at the paw print the ground barely curves, so the bowl I guess is enormous, and its bottom is far, far away. I leap way past.",
    task: "Press Step. Then tap a start closer to the middle and try again.",
    note: `On this hill Newton heads home from anywhere within about ${r2(f.soft.line)} of the middle in both settings, and overshoots from farther out. GD, feeling only the slope, gets home from all of them.`,
    show: ["walk", "guess"],
    set: { hill: "soft", saddleFree: false, paw: true },
  },
  {
    id: "pass",
    title: "Two dips and a pass",
    face: "puzzled",
    say: `Two dips with a pass between them. GD slides down into a dip, step ${f.paw.dip.gd.arrivedAt}. I head straight for the pass and stop there. The slope is flat on a pass, and a flat slope is all Newton's method is looking for: it can't tell a bottom from a pass.`,
    task: "Press Walk and see where each of us ends up. Then look at Fig. 2: across the pass, the bowl I guessed is upside down, and I jumped to its top.",
    show: ["walk", "guess"],
    set: { hill: "dip", saddleFree: false, paw: true },
  },
  {
    id: "band",
    title: "The shaded band",
    face: "happy",
    say: "In the shaded band the ground curves like a dome from bottom to top, the shoulders of the pass. Start me in the middle of the band and Newton takes me to the pass. Start me well outside it and I find a dip. Dauphin and colleagues' fix: wherever the ground curves down, pretend it curves up just as much. Then Newton's step heads downhill.",
    task: "Turn on the saddle-free version and press Walk from the paw print. Then tap a start near the band's edge and try it again.",
    note: `Near the band's edges the ground barely curves at all, so even the saddle-free version can leap too far: from ${f.dip.inner} starts in the band, it reached a dip from ${f.dip.innerFixed}.`,
    show: ["walk", "guess", "band", "flip"],
    set: { hill: "dip", saddleFree: false, paw: true },
  },
  {
    id: "cost",
    title: "How big is the curve?",
    face: "puzzled",
    say: "On this map the slope is 2 numbers and the curve is 4: one for each pair of settings. A network with a million settings has a million slope numbers and a million million curve numbers, and Newton has to solve with all of them, at every step.",
    task: "Slide the dial. At what size would the curve stop fitting on a one-terabyte drive?",
    show: ["cost"],
    set: { hill: "bowl", saddleFree: false, paw: true, size: 0 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes, each from a start you choose: one leap on the kittens' bowl, the wrong way on the double dip, an overshoot on the soft valley, and a size on the dial whose curve is too big to store.",
    task: "Pick a hill, tap the map to choose my start, then press Walk. The notes under the map tick themselves.",
    show: SHOW_ALL,
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
];
