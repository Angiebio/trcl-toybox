// steps.js · the guided tour of Toy 2.1, "Pass the Blame", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` may hold relay inputs, the
// squeak, which graph is showing, and which step is picked. `show` reveals the bench a little at a
// time: "nudge" (the nudge buttons), "local" (each arrow's slope), "line" (the multiplication
// written out), "blame" (every step's blame), "switch" (the two graphs). The numbers Siggy quotes
// (0.12, 0.125, 0.627, ...) are computed from these presets in tests/blame.test.js.
// Philosophical: she made a mistake and she wants to know whose fault it was. That's the oldest
// question in learning, and the chain rule is a fair way to answer it: everyone gets exactly the
// share of blame their own slope says they earned.

import { START } from "./relay.js";

export const SHOW_ALL = ["nudge", "local", "line", "blame", "switch"];

export const STEPS = [
  {
    id: "ouch",
    title: "Ouch",
    face: "puzzled",
    say: "I pounced on the robot vacuum. Ouch. Here's how I decided, cut into tiny steps like a relay race: my clue (it wiggles), times my pull, plus my mood, squished through my S into an answer. Then the ouch: how far my answer was from what I should have done, squared.",
    task: "Follow the relay from the clue to the ouch. Tap any step to see it, and drag the clue to watch every runner after it change.",
    show: [],
    set: { relay: START.relay, roads: START.roads, graph: "relay", picked: "x" },
  },
  {
    id: "nudge",
    title: "Nudge one, see who feels it",
    face: "amazed",
    say: "So whose fault was it? Here's a way to find out: nudge one number a tiny bit and watch who moves. A nudge only travels forward, to the steps after it.",
    task: "Tap “+0.1” to nudge my pull. The steps that move get an orange tag. Which ones don't move at all? Then pick another step and nudge that.",
    show: ["nudge"],
    set: { relay: START.relay, graph: "relay", picked: "w" },
  },
  {
    id: "local",
    title: "Each runner knows one slope",
    face: "happy",
    say: "Every step in the relay knows just one thing: how much its answer moves when its input moves a little. That's its local slope, written on its arrow. The × passes on “times the clue”. My S passes on “times 0.12”, because it's flattening out up here. The ouch passes on “times twice the miss”.",
    task: "Read the slope on each arrow. Then tap my mood and drag it up: what happens to the S's slope?",
    show: ["nudge", "local"],
    set: { relay: START.relay, graph: "relay", picked: "b" },
  },
  {
    id: "multiply",
    title: "Slopes multiply",
    face: "amazed",
    say: "Here's the trick. Nudge my pull by a tiny amount, and the ouch moves by that amount times every slope along the road, one after another. Multiply them all and you get how much the ouch feels my pull. That's its blame.",
    task: "Nudge my pull by +0.001 and compare how far the ouch moved with the multiplication under the relay. Then try +0.1: the match is a little off, because the slopes change along the way.",
    show: ["nudge", "local", "line"],
    set: { relay: START.relay, graph: "relay", picked: "w" },
  },
  {
    id: "back",
    title: "Pass the blame back",
    face: "happy",
    say: "Now run it backward. The ouch starts with a blame of 1 (it moves exactly as much as itself) and hands it back, step by step, each runner multiplying by its own slope. One sweep, and every number in the relay knows its share. That's backpropagation, in miniature.",
    task: "Press “Pass the blame back” and watch it run. Who's more to blame for the ouch: my pull or my clue? Why?",
    show: ["nudge", "local", "line", "blame"],
    set: { relay: START.relay, graph: "relay", picked: null },
  },
  {
    id: "roads",
    title: "Two roads",
    face: "amazed",
    say: "A new relay. A squeak makes me curious (twice as keen per squeak), but a loud squeak also scares me (fear grows with the square). My urge to pounce is curiosity minus fear. So a nudge to the squeak travels two roads at once, and the blame from both roads adds up.",
    task: "Nudge the squeak and compare with road 1 plus road 2 under the relay. Then make the squeak louder: what happens to the second road?",
    show: SHOW_ALL,
    set: { roads: START.roads, graph: "roads", picked: "s" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four missions, all about blame. Turn my pull's blame negative. Find a setting where my pull gets no blame at all, while I'm still wrong. Make me very wrong but barely able to feel it. And on the two-roads relay, make the roads cancel.",
    task: "Tap a step to change it. The missions below tick themselves, and the tracker under the relay counts them.",
    show: SHOW_ALL,
    set: { relay: START.relay, roads: START.roads, graph: "relay", picked: null },
  },
];
