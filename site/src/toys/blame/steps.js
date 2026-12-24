// steps.js · the guided tour of Toy 2.1, "Pass the Blame", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews, reviews/blame-v1/): "blame" is said plainly to mean sensitivity (how
//   far the ouch moves per tiny nudge), not fault or a share of it; step 1 says what the score
//   means; each arrow has its own slope (a step with two inputs has two); step 4 divides the
//   ouch's move by the nudge before comparing; step 5 compares Siggy's own settings (pull, mood),
//   not a clue from the world; the two-roads relay says it measures the urge, not an ouch; finding
//   blames (backpropagation) is kept apart from using them (learning, Toy 2.2).
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` may hold relay inputs, the
// squeak, which graph is showing, and which step is picked. `show` reveals the bench a little at a
// time: "nudge" (the nudge buttons), "local" (each arrow's slope), "line" (the multiplication
// written out), "blame" (every step's blame), "switch" (the two graphs). Every number Siggy says
// is worked out here from the presets, and tests/blame.test.js checks them.
// Philosophical: she made a mistake and wants to know which of her numbers matters most. The
// honest answer isn't "whose fault was it" but "what happens if I change it", and that's a
// question a nudge can answer and the chain rule can predict.

import { START, work } from "./relay.js";

const w = work("relay", START.relay);
const f2 = (v) => v.toFixed(2);
// four significant figures: enough that multiplying the shown numbers gives the shown result
const p4 = (v) => (Number.isInteger(v) ? String(v) : Number(v.toPrecision(4)).toString());
const road = [w.local.L[0], w.local.a[0], w.local.z[0], w.local.m[0]]; // from the ouch back to the pull
export const SAID = {
  a: f2(w.value.a), L: f2(w.value.L), sl: f2(w.local.a[0]),
  road: road.map(p4), bw: w.blame.w.toFixed(3), bb: w.blame.b.toFixed(3), bx: w.blame.x.toFixed(3),
  x: f2(START.relay.x), w: f2(START.relay.w),
};

export const SHOW_ALL = ["nudge", "local", "line", "blame", "switch"];

export const STEPS = [
  {
    id: "ouch",
    title: "Ouch",
    face: "puzzled",
    say: `I pounced on the robot vacuum. Ouch. Here's my decision as a relay of tiny steps: my clue (how much it wiggles, 0 to 1), times my pull (how much that clue counts), plus my mood (a head start), squeezed through my S, a curve that turns any total into a score from 0 to 1. I scored ${SAID.a} when the target was 0, stay put. My ouch is my miss squared: (${SAID.a} − 0)² = ${SAID.L}.`,
    task: "Follow the relay from the clue to the ouch. Tap any step to see it, and drag the clue to watch every step after it change.",
    show: [],
    set: { relay: START.relay, roads: START.roads, graph: "relay", picked: "x" },
  },
  {
    id: "nudge",
    title: "Which number matters most?",
    face: "amazed",
    say: "Which of my numbers makes the biggest difference to my ouch? Let's find out by experiment: nudge one number a tiny bit and see how far the ouch moves. A nudge only travels forward, to the steps after it. In this toy, a number's blame means exactly that: how far my ouch moves per tiny nudge of it. Not whose fault it was.",
    task: "Tap “+0.1” to nudge my pull. The steps that move turn orange. Which ones don't move at all? Then pick another step and nudge that.",
    show: ["nudge"],
    set: { relay: START.relay, graph: "relay", picked: "w" },
  },
  {
    id: "local",
    title: "Each arrow has its own slope",
    face: "happy",
    say: `Every step knows one thing about each arrow coming into it: how much its answer moves when that input moves a little, with the others held still. That's the arrow's local slope, in green. Into “clue × pull”, my pull's arrow passes on “times the clue” (×${SAID.x}) and my clue's arrow passes on “times the pull” (×${SAID.w}). My S passes on ×${SAID.sl}, because it's flattening out up here. The ouch passes on twice my miss.`,
    task: "Read the slope on each arrow. Then tap my mood and drag it up: what happens to the S's slope?",
    show: ["nudge", "local"],
    set: { relay: START.relay, graph: "relay", picked: "b" },
  },
  {
    id: "multiply",
    title: "Slopes multiply",
    face: "amazed",
    say: `Here's the trick. Nudge my pull and the ouch moves by the nudge times every slope along the road, one after another: ${SAID.road.join(" × ")} ≈ ${SAID.bw} for every unit of nudge. That's my pull's blame, worked out without nudging anything.`,
    task: "Nudge my pull by +0.001. The ouch moves about 0.000125; divide that by the nudge, 0.001, and compare with the multiplication under the relay. Then try +0.1: the match drifts a little, because the slopes change along the way.",
    show: ["nudge", "local", "line"],
    set: { relay: START.relay, graph: "relay", picked: "w" },
  },
  {
    id: "back",
    title: "Pass the blame back",
    face: "happy",
    say: "Now run it backward. The ouch starts with a blame of 1 (it moves exactly as much as itself) and hands it back, each arrow multiplying by its own slope. One sweep, and every number knows how far the ouch moves per nudge of it. Blames aren't shares of the fault: they can be negative, and they don't add up to the ouch. Working them out is backpropagation; using them to change my numbers is learning, in Toy 2.2.",
    task: "Press “Pass the blame back”. My pull and my mood are mine to change (the clue and “should” come from the world). Which of the two moves my ouch more, and why?",
    show: ["nudge", "local", "line", "blame"],
    set: { relay: START.relay, graph: "relay", picked: null },
  },
  {
    id: "roads",
    title: "Two roads",
    face: "amazed",
    say: "A new relay, with no ouch: this one ends at my urge to pounce. A squeak makes me curious (twice the squeak), but a loud one scares me (the squeak squared), and my urge is curiosity minus fear. Circles show values (fear is 0.60² = 0.36); green numbers show how fast things change (fear grows ×1.20 per nudge here). A nudge to the squeak takes two roads, and their effects add up.",
    task: "Nudge the squeak and compare with road 1 plus road 2 under the relay. Then make the squeak louder: what happens to the second road?",
    show: SHOW_ALL,
    set: { roads: START.roads, graph: "roads", picked: "s" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four missions. Put a toy in the grass and make my pull's blame negative. Make my pull blameless while I'm still wrong. Make me very wrong but barely able to feel it. And on the two-roads relay, make the roads cancel.",
    task: "Tap a step to change it. The missions below tick themselves, and the tracker under the relay counts them.",
    show: SHOW_ALL,
    set: { relay: START.relay, roads: START.roads, graph: "relay", picked: null },
  },
];
