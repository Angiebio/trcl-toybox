// steps.js · the guided tour of Toy 9.2, "Padding and Strides", as data.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (GPT's and Gemini's reviews, reviews/stride-v1/): the map is defined in step 1 (one square
//   per stop); widths across and down make a 6-by-6 map; visit counts aren't ink; zero padding
//   blends in only because blank is 0 here; two rings even out the looks at a price; the last
//   column and the bottom row both get missed; padding and steps worked together before round 5.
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
    say: "In Toy 9.1 my 16-by-16 portrait made a map only 14 squares wide. Here's the middle of my portrait, 8 squares wide, and a 3-wide window. At each stop the window counts the ink under it and writes that number in one square of a new grid, the map. Before it slides: how wide will the map be?",
    task: "Make a guess in your head. Then press Slide and count the spots where the window stops along the top row.",
    show: [],
    set: { n: 8, k: 3, p: 0, s: 1, visits: false },
  },
  {
    id: "count",
    title: "Count the starting spots",
    face: "amazed",
    say: "The window can't hang off the edge. In 8 squares, a 3-wide window has 8 − 3 = 5 squares of room to move, plus the spot it starts on: 6 stops across, and 6 down, so a 6-by-6 map. That's my whole shrinking mystery.",
    task: "Try window widths from 1 to 5. Predict each map's width before you press Slide.",
    focus: "size",
    show: ["size", "count"],
    set: { n: 8, k: 3, p: 0, s: 1 },
  },
  {
    id: "pad",
    title: "Pretend paper",
    face: "blep",
    say: "Here's a trick: a ring of pretend paper around the edge, squares that are always 0. Blank paper is 0 in my picture too, so it blends right in. Now the window can hang over the edge, and with one ring and a 3-wide window, the map comes out exactly as wide as the picture.",
    task: "Slide with one ring, then two. Then pick a 5-wide window: how many rings keep the map 8 wide?",
    focus: "pad",
    show: ["size", "pad", "count"],
    set: { n: 8, k: 3, p: 1, s: 1 },
  },
  {
    id: "visits",
    title: "Who gets looked at?",
    face: "amazed",
    say: "These numbers aren't ink. Each one says how many of the window's stops include that square (underneath, ink is still 1 and paper 0). With no padding, a corner gets looked at once and a square in the middle nine times. My edges get far fewer chances to count!",
    task: "Add padding and watch the corner's number. How many rings make every square count the same?",
    note: "Two rings even out the looks, but then the corner stop is 8 squares of pretend paper and 1 of picture. Goodfellow and colleagues write that the best amount usually lies between none and “same” padding, which for a 3-wide window is one ring.",
    focus: "visits",
    show: ["size", "pad", "visits"],
    set: { n: 8, k: 3, p: 0, s: 1, visits: true },
  },
  {
    id: "stride",
    title: "Bigger steps",
    face: "happy",
    say: "The window doesn't have to move one square at a time. With steps of 2 it jumps two squares each time, across and down, so the map comes out about half as wide and half as tall: about a quarter as many squares.",
    task: "Slide with steps of 2, then 3. Count the spots each time, and predict before you press Slide.",
    focus: "step",
    show: ["size", "pad", "step", "count"],
    set: { n: 9, k: 3, p: 0, s: 2, visits: false },
  },
  {
    id: "leftover",
    title: "The step that doesn't fit",
    face: "puzzled",
    say: "Now my picture is 8 wide. A 3-wide window has 5 squares of room, and steps of 2 fit into 5 twice, with 1 left over. Half a step doesn't happen, so the window stops early, across and down. My last column and my bottom row are never looked at: 8 + 8 − 1 = 15 squares, because they share a corner.",
    task: "Find a picture width where steps of 2 leave nothing out.",
    note: "Leftover room isn't always picture. With padding, it can land in the pretend paper. And a step wider than the window can jump over squares in the middle even when the steps fit exactly: try a 1-wide window with steps of 2.",
    focus: "visits",
    show: ["size", "pad", "step", "count", "visits"],
    set: { n: 8, k: 3, p: 0, s: 2, visits: true },
  },
  {
    id: "predict",
    title: "Your turn: predict",
    face: "happy",
    say: "Five rounds, five settings. Work out each map's width before the window slides, and I'll check. Padding first, then the room to move, then whole steps, then the first spot. Rummage's old network in the drawer below: 16 wide plus two rings is 20; a 5-wide window leaves 15 of room; 7 whole steps of 2; plus the first spot, 8.",
    task: "Type your prediction and press “Slide to check”. Get all five.",
    focus: "predict",
    show: SHOW_ALL,
    set: { round: 0, visits: false },
  },
];
