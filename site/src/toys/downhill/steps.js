// steps.js · the guided tour of Toy 2.3, "Downhill in the Fog", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2, from the outside reviews (reviews/downhill-v1/): the knob is the learning rate, a
//   multiplier, not a distance (GPT, Gemini); step 1 explains the map before asking for anything
//   (GPT); "too big" says what the demo shows: her first leap helps, then the bounces grow (GPT,
//   Gemini); crossing the valley floor, bouncing but settling, and flying off are three things with
//   three thresholds (GPT); "across" means one thing (Gemini). One figure at a time, so the one a
//   step talks about sits right under the controls (Gemini).
// v0.1: first tour.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench are showing
// (`show`: fit, walk, size, section, fog) and what to set on arrival (`set`: size is the learning
// rate, fog, paw). Every step sends her back to the paw print. No preset rate solves the challenge
// (tests check: it needs 0.10 to 0.13, and the tour never sets one), and field notes only count for
// rates the learner picked.
// Philosophical: Siggy doesn't know the hill either. She feels, steps, slips, and is surprised,
// and the learner works out the rule by watching her.

import { search } from "./search.js";

const found = search();
const edge = found.flyOff.toFixed(2);
const cross = found.zigzag.toFixed(3);

export const SHOW_ALL = ["fit", "walk", "size", "section", "fog"];

export const STEPS = [
  {
    id: "hill",
    title: "A hill made of guesses",
    face: "amazed",
    say: "I'm after the straight line that best fits my litter's weigh-ins: the marks on the growth chart just below. Every spot on this map is one line. Picture looking down on a hill from above: left to right is the line's weight at 8 weeks, bottom to top is its weekly gain. The purple rings join lines that miss equally badly, and the lowest ground, inside the smallest ring, misses least.",
    task: "Tap a few spots on the map and watch the orange line on the growth chart move. Find a line that fits well and one that fits badly.",
    note: "My cushion is every line whose typical miss is 60 g or less. Even the best line misses by about 46 g, because kittens differ.",
    show: ["fit"],
    set: { size: 0.05, fog: false, paw: true },
  },
  {
    id: "fog",
    title: "Then the fog rolls in",
    face: "puzzled",
    say: "But down on the hill I can't see any of that. The fog is thick. All I can feel is which way the ground tilts under my paws. So I'll do the simplest thing there is: step the way it tilts down most steeply.",
    task: "Press Step a few times. The fog clears where I've walked, and the line on the growth chart gets better.",
    show: ["fit", "walk"],
    set: { size: 0.05, fog: true, paw: true },
  },
  {
    id: "stride",
    title: "Steep ground, long strides",
    face: "happy",
    say: "Did you see? My first steps were long and my later ones short, and nobody changed anything. Each step goes straight downhill, and its length is my learning rate times how steep the ground is. On steep ground I stride; near the flat bottom I shuffle.",
    task: "Press Walk and let me go all the way. How many steps did it take? The counter under the map keeps score.",
    show: ["fit", "walk"],
    set: { size: 0.05, fog: true, paw: true },
  },
  {
    id: "tiny",
    title: "Baby steps",
    face: "puzzled",
    say: "My learning rate is how strongly I follow the slope. What if I'm extra careful and keep it tiny? I never slip. I'll get there... eventually. Very eventually.",
    task: "Press Walk and watch the counter. Then drag the learning rate smaller still and walk again. That earns one of my field notes, under the map.",
    show: ["walk", "size"],
    set: { size: 0.02, fog: true, paw: true },
  },
  {
    id: "leap",
    title: "Big leaps",
    face: "amazed",
    say: `A bigger learning rate! Now each step carries me right across the valley floor to the far slope, and back. Zig, zag. But every crossing is a little smaller than the one before, so I still settle. That starts above ${cross} on this hill.`,
    task: "Press Step slowly and watch the slice of hill in Fig. 3, the one along my arrow. The ring is where each step lands: short of the lowest point on that slice, or past it?",
    show: ["walk", "size", "section"],
    set: { size: 0.14, fog: true, paw: true },
  },
  {
    id: "fly",
    title: "Too big",
    face: "amazed",
    say: `Bigger still. Watch closely: my first leap actually helps a little, because it carries me along the valley. But each bounce across the valley lands higher than the last, and soon I go flying off the map. On this hill there's a sharp line: above ${edge}, the bounces grow instead of shrinking.`,
    task: "Press Step a few times and watch my typical miss: down at first, then up, up, up. Then find the biggest learning rate where I still settle.",
    note: `Why ${edge}? It comes from how sharply the hill curves across the valley. The science below has the arithmetic, and Toy 2.6, Squash the Valley, changes that curve.`,
    show: ["walk", "size", "section"],
    set: { size: 0.18, fog: true, paw: true },
  },
  {
    id: "lift",
    title: "Lift the fog",
    face: "happy",
    say: "Here's what you can see and I can't: the hill is a long oval. Steep across the valley (up and down on this map), gentle along its floor (left to right). One learning rate has to suit both directions at once, which is why there's no perfect learning rate, only good ones.",
    task: "Untick the fog and try a few learning rates. Tap the map to start me somewhere new.",
    show: SHOW_ALL,
    set: { size: 0.06, fog: false, paw: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: `Now get me from the paw print to my cushion in ${found.challengeSteps} steps or fewer. Then, over different walks, fill in my four field notes: tiny steps, a zigzag, a fly-off, and just right.`,
    task: "Pick a learning rate yourself and press Walk. Each walk starts at the paw print; the notes under the map tick themselves.",
    show: SHOW_ALL,
    set: { size: 0.05, fog: true, paw: true },
  },
];
