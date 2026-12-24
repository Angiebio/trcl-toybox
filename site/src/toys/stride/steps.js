// steps.js · the guided tour of Toy 9.2, "Padding and Strides", as data.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// "size" for the picture and filter widths, "pad", "step", "count" for the counting, "visits",
// "predict" for the challenge), which sits first (`focus`), and what to set on arrival (`set`):
//   n, k, p, s     the picture's width, the window's width, the padding, the step (stride)
//   visits: bool   show how often each square is looked at
//   round: i       start round i of the challenge (it loads its numbers; it never answers them)
// The map always waits for Slide after a change, so every step is a chance to predict first.
// tests/stride.test.js checks every number Siggy says against these presets.
// Philosophical: Siggy keeps guessing before she looks. That's the habit the challenge rewards.

export const SHOW_ALL = ["size", "pad", "step", "count", "visits", "predict"];

export const STEPS = [
  {
    id: "shrink",
    title: "Why did my map shrink?",
    face: "puzzled",
    say: "In Toy 9.1 my 16-square portrait made a map only 14 squares wide. Here's the middle of my portrait, 8 squares wide, and a 3-wide window that counts the ink under it. Before it slides: how wide will its map be?",
    task: "Make a guess in your head. Then press Slide and count the spots where the window stops along the top row.",
    show: [],
    set: { n: 8, k: 3, p: 0, s: 1, visits: false },
  },
  {
    id: "count",
    title: "Count the starting spots",
    face: "amazed",
    say: "The window can't hang off the edge. In 8 squares, a 3-wide window has 8 − 3 = 5 squares of room to move, plus the spot it starts on: 6 spots, so 6 squares of map. That's my whole shrinking mystery.",
    task: "Try filter widths from 1 to 5. Predict each map's width before you press Slide.",
    focus: "size",
    show: ["size", "count"],
    set: { n: 8, k: 3, p: 0, s: 1 },
  },
  {
    id: "pad",
    title: "Pretend paper",
    face: "blep",
    say: "Here's a trick: a ring of pretend paper around the edge, squares that are always 0. Now the window can hang over the edge. With one ring and a 3-wide window, the map comes out exactly as wide as the picture.",
    task: "Slide with one ring, then two. Then pick a 5-wide window: how many rings keep the map 8 wide?",
    focus: "pad",
    show: ["size", "pad", "count"],
    set: { n: 8, k: 3, p: 1, s: 1 },
  },
  {
    id: "visits",
    title: "Who gets looked at?",
    face: "amazed",
    say: "Each number here says how many times the window looks at that square. With no padding, a corner square gets looked at once and a square in the middle nine times. My edges hardly count!",
    task: "Add padding and watch the corner's number. How many rings make every square count the same?",
    focus: "visits",
    show: ["size", "pad", "visits"],
    set: { n: 8, k: 3, p: 0, s: 1, visits: true },
  },
  {
    id: "stride",
    title: "Bigger steps",
    face: "happy",
    say: "The window doesn't have to move one square at a time. With steps of 2 it jumps two squares each time, down as well as across, and the map comes out about half as wide.",
    task: "Slide with steps of 2, then 3. Count the spots each time, and predict before you press Slide.",
    focus: "step",
    show: ["size", "pad", "step", "count"],
    set: { n: 9, k: 3, p: 0, s: 2, visits: false },
  },
  {
    id: "leftover",
    title: "The step that doesn't fit",
    face: "puzzled",
    say: "Now my picture is 8 wide. A 3-wide window has 5 squares of room, and steps of 2 fit into 5 twice, with 1 left over. Half a step doesn't happen, so the window stops early, and my last column is never looked at at all.",
    task: "Find a picture width where steps of 2 leave nothing out.",
    focus: "visits",
    show: ["size", "pad", "step", "count", "visits"],
    set: { n: 8, k: 3, p: 0, s: 2, visits: true },
  },
  {
    id: "predict",
    title: "Your turn: predict",
    face: "happy",
    say: "Five rounds, five settings. Work out each map's width before the window slides, and I'll check. Count the spots, or use the short way: the room to move, in whole steps, plus the first spot.",
    task: "Type your prediction and press “Slide to check”. Get all five.",
    focus: "predict",
    show: SHOW_ALL,
    set: { round: 0, visits: false },
  },
];
