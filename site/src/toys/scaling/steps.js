// steps.js · the guided tour of Toy 2.6, "Squash the Valley", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: `set` picks the ruler (center, scale) and the step size; every step starts at the paw
// print. `show` reveals walk, fit, ruler and size. No preset reaches the cushion in 3 steps
// (tests/scaling.test.js), and the challenge only counts step sizes the learner picked.
// Philosophical: Siggy expects the units to be the whole story, and is surprised: scaling alone
// leaves the valley tilted. The tilt comes from measuring age far from where the data lives.

import { touchiness, HILLS } from "./world.js";
import { shape } from "../../widgets/landscape/surface.js";

export const SHOW_ALL = ["walk", "fit", "ruler", "size"];
const limit = shape(HILLS.birth).flyOff.toFixed(3);
const t12 = touchiness("birth");

export const STEPS = [
  {
    id: "valley",
    title: "A long, thin valley",
    face: "amazed",
    say: "Same kittens, same lines, same cushion as before. One change: I'm counting age from birth, the way you'd write it on a growth chart. And look at my hill! It's a long, thin, tilted valley.",
    task: "Press Walk. I drop into the valley fast... and then?",
    show: ["walk"],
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
    title: "The speed limit",
    face: "amazed",
    say: `Bigger steps, then? Across the valley the hill is so steep that bigger steps throw me right out. Here the speed limit is about ${limit}: any step size above it, and each zigzag grows. Below it, the long way down takes hundreds of steps.`,
    task: "Press Walk and watch me fly. Then try step sizes just under the limit, and count.",
    show: ["walk", "fit", "size"],
    set: { center: false, scale: false, size: 0.02 },
  },
  {
    id: "scale",
    title: "Change the units?",
    face: "puzzled",
    say: "Gain is touchy because age runs up to 12 weeks. So let me measure age in spreads instead: a spread is how far ages typically sit from the average, about 2.6 weeks here. That should fix it... Huh. It's better, but the valley is still long and tilted.",
    task: "Walk me down. Then flip 'in spreads' off and on and compare the two valleys.",
    show: SHOW_ALL,
    set: { center: false, scale: true, size: 0.05 },
  },
  {
    id: "center",
    title: "Count from the middle",
    face: "amazed",
    say: "Here's the tilt. Counted from birth, every age is positive, so raising the base and lowering the gain cancel out in the middle of our weigh-ins: the knobs step on each other's toes. Count age from 8 weeks, the middle of the data, and they stop. Both switches on: a perfectly round bowl!",
    task: "Walk me down. Every step points straight at my cushion.",
    show: SHOW_ALL,
    set: { center: true, scale: true, size: 0.05 },
  },
  {
    id: "round",
    title: "Straight downhill",
    face: "blep",
    say: "On a round bowl, downhill points at the bottom from everywhere. No zigzags, no crawling along a crack. And one step size suits every direction at once, because every direction curves the same.",
    task: "Tap anywhere on the map and walk me down from there. Then try a bigger step size.",
    show: SHOW_ALL,
    set: { center: true, scale: true, size: 0.2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Get me from the paw print to my cushion in 3 steps or fewer. On the hill as it comes, counted from birth, it can't be done: we checked every step size. So squash the valley first.",
    task: "Use the two switches and the step size, then press Walk. The tracker under the map keeps your best on each hill.",
    show: SHOW_ALL,
    set: { center: false, scale: false, size: 0.01 },
  },
];
