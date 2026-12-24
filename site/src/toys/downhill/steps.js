// steps.js · the guided tour of Toy 2.3, "Downhill in the Fog", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`: fit, walk, size, section, fog) and what to set on arrival (`set`: size, fog, paw).
// Every step sends her back to the paw print. No preset step size solves the challenge (tests
// check: the cushion in 10 steps or fewer needs a step size from 0.10 to 0.13, and the tour never
// sets one), and field notes only count for step sizes the learner picked.
// Philosophical: Siggy doesn't know the hill either. She feels, steps, slips, and is surprised,
// and the learner works out the rule by watching her.

import { search } from "./search.js";

const found = search();
const edge = found.flyOff.toFixed(2);

export const SHOW_ALL = ["fit", "walk", "size", "section", "fog"];

export const STEPS = [
  {
    id: "hill",
    title: "A hill made of guesses",
    face: "amazed",
    say: "These dots are my littermates and me, weighed every week. I want the straight line that fits our weights best. Here's the trick: every spot on this map is one line. Across is how heavy the line says we are at 8 weeks; up is how much it says we gain each week. Low ground means small misses.",
    task: "Tap a few spots on the map and watch the line on the growth chart change. Find somewhere high and somewhere low.",
    show: ["fit"],
    set: { size: 0.05, fog: false, paw: true },
  },
  {
    id: "fog",
    title: "Then the fog rolls in",
    face: "puzzled",
    say: "But down on the hill, I can't see any of that. The fog is thick. All I can feel is which way the ground tilts under my paws. So I'll do the simplest thing there is: step the way it tilts down most steeply.",
    task: "Press Step a few times. The fog clears only where I've walked, and the line on the chart gets better.",
    show: ["fit", "walk"],
    set: { size: 0.05, fog: true, paw: true },
  },
  {
    id: "stride",
    title: "Steep ground, long strides",
    face: "happy",
    say: "Did you see? My first steps were long and my later ones short, and I never changed my step size. Each step is the slope times my step size. On steep ground I stride; near the flat bottom I shuffle.",
    task: "Press Walk and let me go all the way. How many steps did it take? The counter under the map keeps score.",
    show: ["fit", "walk"],
    set: { size: 0.05, fog: true, paw: true },
  },
  {
    id: "tiny",
    title: "Baby steps",
    face: "puzzled",
    say: "What if I'm extra careful? Tiny steps, so I never slip. I'll get there... eventually. Very eventually.",
    task: "Press Walk and watch the counter. Then drag the step size smaller still and walk again. That's one of my field notes, under the map.",
    show: ["fit", "walk", "size"],
    set: { size: 0.02, fog: true, paw: true },
  },
  {
    id: "leap",
    title: "Giant leaps",
    face: "amazed",
    say: "Okay, bigger steps! But now I overshoot the valley floor, land on the far slope, and bounce back. Zig, zag. The hill is much steeper across the valley than along it, so one step size is a giant leap one way and a small step the other.",
    task: "Press Step slowly and watch the cross-section, Fig. 3: the ring is where each step lands. Does it land past the bottom?",
    show: ["fit", "walk", "size", "section"],
    set: { size: 0.14, fog: true, paw: true },
  },
  {
    id: "fly",
    title: "Too big",
    face: "amazed",
    say: `Bigger still and... uh oh. Every leap lands higher than the last, and I go flying off the map! On this hill there's a sharp line. Above a step size of ${edge}, each zigzag grows instead of shrinking.`,
    task: "Press Walk and watch my typical miss climb. Then find the biggest step size where I still settle down.",
    note: `Why ${edge}? It's 2 divided by how sharply the hill curves across the valley. Toy 2.6, Squash the Valley, is about changing that curve.`,
    show: ["fit", "walk", "size", "section"],
    set: { size: 0.18, fog: true, paw: true },
  },
  {
    id: "lift",
    title: "Lift the fog",
    face: "happy",
    say: "Here's what you can see and I can't: the hill is a long oval. Steep across, gentle along. One step size has to suit both directions at once, which is why there's no perfect step size, only good ones.",
    task: "Lift the fog and try a few step sizes. Tap the map to start me somewhere new.",
    show: SHOW_ALL,
    set: { size: 0.06, fog: false, paw: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Now get me from the paw print to my cushion in ${found.challengeSteps} steps or fewer. And fill in my field notes on the way: tiny steps, a zigzag, a fly-off, and just right.`,
    task: "Pick a step size and press Walk. The notes under the map tick themselves. Back to the paw print starts me over.",
    show: SHOW_ALL,
    set: { size: 0.05, fog: true, paw: true },
  },
];
