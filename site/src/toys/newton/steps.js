// steps.js · the guided tour of Toy 4.7, "Newton's Shortcut", as data.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/newton-gemini/): Siggy sketches "the shape of the ground", not always a bowl (where
//   the ground curves down the sketch is a pass or a dome); "no learning rate" is plain Newton's, on
//   a bowl; Fig. 2 slices her sketch, a pass, which along her first leap from the paw print arches
//   down; on the middle line even the saddle-free leap lands on the pass; the curve is a 2 × 2 table,
//   not "one for each pair"; the last step lists the notes in the tour's order.
//   v0.2, from the outside review (reviews/newton-v1/, GPT): Newton's guess is local, and one leap
//   works on the kittens' hill because it curves the same everywhere; step 1 says what the map is;
//   the band curves down from bottom to top (not every way); the jumping rule doesn't check what kind
//   of flat spot it found; the saddle-free step points downhill but a long leap can still land
//   higher; plain Newton's cost is for storing the table and solving directly; the soft valley and
//   the pass ask for a guess before they explain (`after`).
// v0.1: first tour.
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
    say: "This is the kittens' hill from Toy 2.3. Each spot is one guess at a straight line through my litter's weigh-ins: left to right is the line's weight at 8 weeks, bottom to top its weekly gain, and darker means bigger misses. My cushion, the orange ring, holds the best lines. GD, the lettered walker, is plain gradient descent: it feels only the slope and steps downhill. I'll also feel how the slope changes as I move, the curve of the ground. From slope and curve I sketch the shape of the ground near my paws, and jump to where my sketch is flat. That's Newton's method.",
    task: "Press Step once. Watch where each of us lands.",
    show: ["walk"],
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
  {
    id: "leap",
    title: "One leap",
    face: "amazed",
    say: `One step, and I'm on my cushion, at the very best line. GD, with a good learning rate (${GD_RATE.bowl}), takes ${f.paw.bowl.gd.arrivedAt} steps. No learning rate for me at all: on a bowl, the curve tells me exactly how far to go.`,
    task: "Tap a new start anywhere on the map and press Step. Does one leap work from everywhere?",
    note: `Fig. 2 slices the hill along my leap: the real ground (purple) and the bowl I sketched (green, dashed). Here they're the same curve everywhere, because a straight-line fit scored by squared error curves exactly the same everywhere: my sketch from one spot is right for the whole hill. It's the answer statisticians get by solving for the best line directly.`,
    show: ["walk", "guess"],
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
  {
    id: "soft",
    title: "A soft valley",
    face: "amazed",
    say: "A new hill, still one single valley: a bowl near the bottom, but nearly straight farther out. My sketch only knows the ground near my paws. What do you think happens when I sketch from out here?",
    after: "Out at the paw print the ground barely curves, so the bowl I sketched was enormous, with its bottom far, far away. I leapt way past the real one.",
    task: "Guess, then press Step. Then tap a start closer to the middle and try again.",
    note: `On this hill Newton heads home from anywhere within about ${r2(f.soft.line)} of the middle in both settings, and overshoots from farther out. GD, feeling only the slope, gets home from all of them.`,
    show: ["walk", "guess"],
    set: { hill: "soft", saddleFree: false, paw: true },
  },
  {
    id: "pass",
    title: "Two dips and a pass",
    face: "puzzled",
    say: "Two dips with a pass between them, and we both start just above the middle. Point to where you think each of us will end up.",
    after: `GD slid down into a dip, inside the orange ring at step ${f.paw.dip.gd.arrivedAt}. I went straight for the pass and stopped there. From the pass, walking left or right is uphill, but walking up or down the map is downhill, and my curve knew that. My jumping rule just doesn't check: it jumps to wherever my sketch is flat, and a pass is flat.`,
    task: "Guess, then press Walk. Then look at Fig. 2. It slices my sketch along my first leap: here my sketch was a pass, and along that leap it arches down, so I jumped to its top.",
    show: ["walk", "guess"],
    set: { hill: "dip", saddleFree: false, paw: true },
  },
  {
    id: "band",
    title: "The shaded band",
    face: "happy",
    say: "In the shaded band, going up or down the map, the ground curves down like a dome: those are the shoulders of the pass. Start me in the middle of the band, a little off the middle line, and Newton takes me to the pass. Start me well outside it and I find a dip. Dauphin and colleagues' fix: wherever the ground curves down, pretend it curves up just as much. Then my step at least points downhill.",
    task: "Turn on the saddle-free version and press Walk from the paw print. Then tap a start near the band's edge and try it again.",
    note: `Pointing downhill isn't landing downhill: near the band's edges the ground barely curves, so even the saddle-free leap can go much too far. From ${f.dip.inner} starts in the band, it reached a dip from ${f.dip.innerFixed}. And exactly on the middle line it fails too: the slope there has no up-or-down part, so its leap lands right on the pass, where there's no slope to push it off.`,
    show: ["walk", "guess", "band", "flip"],
    set: { hill: "dip", saddleFree: false, paw: true },
  },
  {
    id: "cost",
    title: "How big is the curve?",
    face: "puzzled",
    say: "On this map the slope is 2 numbers and the curve is 4, a 2 × 2 table: how each setting's slope changes when you nudge each setting. A network with a million settings has a million slope numbers and a million million curve numbers. Plain Newton, done directly, stores that whole table and solves with it, at every step.",
    task: "Slide the dial. At what size would the curve stop fitting on a one-terabyte drive?",
    show: ["cost"],
    set: { hill: "bowl", saddleFree: false, paw: true, size: 0 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes, each from a start you choose: one leap on the kittens' bowl, an overshoot on the soft valley, the wrong way on the double dip, and a size on the dial whose curve is too big to store.",
    task: "Pick a hill, tap the map to choose my start (with saddle-free off), then press Walk. The notes under the map tick themselves.",
    show: SHOW_ALL,
    set: { hill: "bowl", saddleFree: false, paw: true },
  },
];
