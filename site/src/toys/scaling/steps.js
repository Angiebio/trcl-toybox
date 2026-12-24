// steps.js · the guided tour of Toy 2.6, "Squash the Valley", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2, from the outside reviews (reviews/scaling-v1/): step 1 explains the map and shows the
//   growth chart, so the toy stands on its own (GPT, Gemini); the knob is the learning rate; the
//   limit is stated exactly (just under 0.014, so 0.014 is already too big; GPT, Gemini); the round
//   bowl still lets a big rate carry her past the bottom (GPT).
// v0.1: first tour.
//
// Practical: `set` picks the ruler (center, scale) and the learning rate (`size`); every step starts
// at the paw print. `show` reveals walk, fit, ruler and size. No preset reaches the cushion in 3
// steps (tests/scaling.test.js).
// Philosophical: Siggy expects the units to be the whole story, and is surprised: scaling alone
// leaves the valley tilted. The tilt comes from measuring age far from where the data lives.

import { touchiness, HILLS } from "./world.js";
import { shape } from "../../widgets/landscape/surface.js";

export const SHOW_ALL = ["walk", "fit", "ruler", "size"];
const limit = shape(HILLS.birth).flyOff;
const t12 = touchiness("birth");

export const STEPS = [
  {
    id: "valley",
    title: "A long, thin valley",
    face: "amazed",
    say: "I'm after the straight line that best fits my litter's weigh-ins, the marks on the growth chart. Every spot on this map is one line; the purple rings join lines that miss equally, and the lowest ground misses least. Today I'm counting age from birth, the way you'd write it on a growth chart. And look at my hill! A long, thin, tilted valley.",
    task: "Press Walk. I drop into the valley fast... and then?",
    note: "My cushion is every line whose typical miss is 60 g or less. Even the best line misses by about 46 g, because kittens differ.",
    show: ["walk", "fit"],
    set: { center: false, scale: false, size: 0.01 },
  },
  {
    id: "touchy",
    title: "Touchy knobs",
    face: "puzzled",
    say: `Why so thin? Nudge my gain by 1 gram a week and my guess for a ${t12}-week-old moves ${t12} grams. Nudge my base by 1 gram and every guess moves just 1. One knob is far touchier than the other, so the hill is steep one way and nearly flat the other.`,
    task: "Tap a few spots along the bottom of the valley and watch the growth chart. Do those lines fit almost equally well? What do they have in common?",
    show: ["walk", "fit"],
    set: { center: false, scale: false, size: 0.01 },
  },
  {
    id: "limit",
    title: "The limit",
    face: "amazed",
    say: `A bigger learning rate, then? Across the valley the hill is so steep that I bounce higher and higher and fly out. Here the limit is ${limit.toFixed(5)}, just under 0.014, so even 0.014 is too big. Below it I settle, but the long way down the valley takes hundreds of steps.`,
    task: "Press Walk and watch me fly. Then try learning rates under the limit, and count.",
    show: ["walk", "size"],
    set: { center: false, scale: false, size: 0.02 },
  },
  {
    id: "scale",
    title: "Change the units?",
    face: "puzzled",
    say: "Gain is touchy because age runs up to 12 weeks. So let me measure age in spreads instead: a spread is how far ages typically sit from the average, about 2.6 weeks here. That should fix it... Huh. It's better, but the valley is still long and tilted.",
    task: "Walk me down. Then flip 'in spreads' off and on and compare the two valleys. Watch the growth chart while you flip.",
    show: SHOW_ALL,
    set: { center: false, scale: true, size: 0.05 },
  },
  {
    id: "center",
    title: "Count from the middle",
    face: "amazed",
    say: "Here's the tilt. Counted from birth, every age is positive, so raising the base and lowering the gain cancel out in the middle of our weigh-ins: the knobs step on each other's toes. Count age from 8 weeks, the middle of the data, and they stop. Both switches on: a perfectly round bowl!",
    task: "Walk me down. Every step points straight at my cushion.",
    show: ["walk", "ruler", "size"],
    set: { center: true, scale: true, size: 0.05 },
  },
  {
    id: "round",
    title: "Straight downhill",
    face: "blep",
    say: "On a round bowl, downhill points at the bottom from everywhere, so I never zigzag across a valley, and one learning rate suits every direction at once. Careful, though: a big enough rate still carries me past the bottom. On this bowl that starts above 0.5.",
    task: "Tap anywhere on the map and walk me down from there. Then try 0.8: which side of the cushion do I land on?",
    show: ["walk", "ruler", "size"],
    set: { center: true, scale: true, size: 0.2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Get me from the paw print to my cushion in 3 steps or fewer. On the hill as it comes, counted from birth, it can't be done: we checked every learning rate on the slider. So squash the valley first.",
    task: "Use the two switches and the learning rate, then press Walk from the paw print. The tracker under the map keeps your best on each hill.",
    show: SHOW_ALL,
    set: { center: false, scale: false, size: 0.01 },
  },
];
