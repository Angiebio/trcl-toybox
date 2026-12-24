// steps.js · the guided tour of Toy 9.3, "Pool It Down", as data.
// v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// "slide" for the slide buttons in the stage; "pool", "picture", "window", "wiggle" in the panel),
// which sits first (`focus`), and what to set on arrival (`set`):
//   picture: key     load a picture (world.js PICTURES); the slide goes back to the start
//   kind, size       max or average; 2 or 4
//   spot: [r, c]     the small map's square shown up close
// No step slides anything: every slide that earns credit is the learner's (tests/pooling.test.js).
// Philosophical: Siggy wants to know how much pooling forgives, so she tests it the way you'd test
// a friend's memory: move one thing a little, and see if they notice.

export const SHOW_ALL = ["slide", "pool", "picture", "window", "wiggle"];

export const STEPS = [
  {
    id: "shrink",
    title: "Shrink me",
    face: "amazed",
    say: "Pooling squashes each 2-by-2 window of my picture into one square. Max pooling keeps the biggest number in the window. My 16-by-16 portrait becomes 8 by 8: a quarter as many squares, and you can still find my ears and whiskers.",
    task: "Tap a square of the small map to see the four squares it came from. Is it the biggest of the four?",
    focus: "window",
    show: ["window"],
    set: { picture: "siggy", kind: "max", size: 2, spot: [1, 2] },
  },
  {
    id: "average",
    title: "Max or average",
    face: "blep",
    say: "Average pooling keeps the average of the four instead. A window with one inked square out of four gives 0.25, so my lines turn soft and grey. Max pooling would say 1: there's ink somewhere in here.",
    task: "Switch between Max and Average, tapping the same square each time. When do the two agree?",
    focus: "pool",
    show: ["pool", "window"],
    set: { kind: "average", size: 2 },
  },
  {
    id: "bigger",
    title: "Bigger windows",
    face: "puzzled",
    say: "With 4-by-4 windows my 16-by-16 portrait becomes 4 by 4. The size rule from Toy 9.2 works for pooling too, with no padding and steps as wide as the window: (16 − 4) ÷ 4 + 1 = 4.",
    task: "Try 4-by-4 with Max, then with Average. Can you still tell I'm a cat?",
    focus: "pool",
    show: ["pool", "window"],
    set: { kind: "max", size: 4 },
  },
  {
    id: "edges",
    title: "A feature map",
    face: "amazed",
    say: "In a real network, pooling works on a filter's map, not on the picture. This is my map from Toy 9.1's all-edges filter, with every negative number set to 0. Max pooling keeps whether there's an edge somewhere in each window, and which window, but not exactly where inside it.",
    task: "Tap a few squares of the small map. What does each one still tell you, and what has it forgotten?",
    focus: "picture",
    show: ["pool", "picture", "window"],
    set: { picture: "edges", kind: "max", size: 2, spot: [2, 2] },
  },
  {
    id: "wiggle",
    title: "The wiggle test",
    face: "puzzled",
    say: "One dot, and 2-by-2 max pooling. If I slide the dot over by one square, does the small map notice? I've got a hunch the answer is “it depends”.",
    task: "Use the slide buttons. Find a one-square slide that leaves the small map exactly as it was, and one that changes it.",
    focus: "wiggle",
    show: ["slide", "pool", "picture", "wiggle"],
    set: { picture: "dot", kind: "max", size: 2, spot: [3, 3] },
  },
  {
    id: "whole",
    title: "A whole window",
    face: "amazed",
    say: "Now a bigger slide: two squares, straight, one whole window. Watch what happens to the small map this time. It doesn't just change. It moves.",
    task: "Slide the dot two squares in one direction, then compare the small map with how it started.",
    focus: "wiggle",
    show: ["slide", "pool", "picture", "wiggle"],
    set: { picture: "dot", kind: "max", size: 2 },
  },
  {
    id: "forgive",
    title: "How much does it forgive?",
    face: "happy",
    say: "Here's what I found. A dot can move around inside its own window and max pooling doesn't notice; one square out of its window, and it does. Counted over every spot in a window, 2-by-2 windows forgive half of all one-square slides and 4-by-4 windows three quarters. A whole-window slide just moves the small map over. So pooling forgives some small wiggles, never all.",
    task: "Switch to 4-by-4 windows and try the dot's one-square slides again. Then try them on my whole portrait.",
    show: SHOW_ALL,
    set: { picture: "dot", kind: "max", size: 2 },
  },
];
