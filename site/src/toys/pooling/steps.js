// steps.js · the guided tour of Toy 9.3, "Pool It Down", as data.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: a "Your turn" step at the end, naming the three slides as
//   the challenge; an audit found the tour never said there was one)
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews): blank is 0 and ink is 1, and the orange box, said in step 1; step 3
//   counts windows instead of a formula; the edge map is a strength, not a yes or no; the window's
//   numbers stay on screen through the wiggle test; step 7 counts one window's spots.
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
    say: "My picture is 256 numbers: blank squares are 0 and purple ink is 1. Pooling squashes each 2-by-2 window into one number. Max pooling keeps the biggest of the four. So my portrait becomes 8 by 8, just 64 numbers, and you can still find my ears and whiskers.",
    task: "Tap a square of the small map. The orange box shows its four squares, and the numbers appear below. Which one won?",
    focus: "window",
    show: ["window"],
    set: { picture: "siggy", kind: "max", size: 2, spot: [1, 2] },
  },
  {
    id: "average",
    title: "Max or average",
    face: "blep",
    say: "Average pooling keeps the average of the four instead. A window with one inked square out of four gives 0.25, so my lines turn soft and gray. Max pooling would say 1: there's ink somewhere in here.",
    task: "Switch between Max and Average, tapping the same square each time. When do the two agree?",
    focus: "pool",
    show: ["pool", "window"],
    set: { kind: "average", size: 2 },
  },
  {
    id: "bigger",
    title: "Bigger windows",
    face: "puzzled",
    say: "With 4-by-4 windows that don't overlap, four windows fit across my 16 squares and four fit down. So my portrait becomes 4 by 4: 16 numbers instead of 256.",
    task: "Try 4-by-4 with Max, then with Average. Can you still tell I'm a cat?",
    focus: "pool",
    show: ["pool", "window"],
    set: { kind: "max", size: 4 },
  },
  {
    id: "edges",
    title: "A feature map",
    face: "amazed",
    say: "In a real network, pooling works on a filter's map, not on the picture. This is my portrait after an edge filter (Toy 9.1 builds these): each square scores how much it differs from its four neighbors, with negative scores set to 0. Max pooling keeps the strongest score in each window, and which window it was in, but not exactly where inside.",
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
    task: "Use the slide buttons. Find a one-square slide that leaves the small map exactly as it was, and one that changes it. Press “Back to start” between tries.",
    focus: "wiggle",
    show: ["slide", "pool", "picture", "wiggle", "window"],
    set: { picture: "dot", kind: "max", size: 2, spot: [3, 3] },
  },
  {
    id: "whole",
    title: "A whole window",
    face: "amazed",
    say: "Now a bigger slide: two squares, straight, one whole window. Watch what happens to the small map this time. It doesn't just change. It moves.",
    task: "Slide the dot two squares in one direction, then compare the small map with how it started.",
    focus: "wiggle",
    show: ["slide", "pool", "picture", "wiggle", "window"],
    set: { picture: "dot", kind: "max", size: 2 },
  },
  {
    id: "forgive",
    title: "How much does it forgive?",
    face: "happy",
    say: "Here's what I found. A dot can move around inside its own window and max pooling doesn't notice; one square out of its window, and it does. Put the dot on each spot of one window in turn and try all four slides: a 2-by-2 window forgives 8 of the 16, half; a 4-by-4 window forgives 48 of 64, three quarters. A whole-window slide just moves the small map over. Pooling forgives some small wiggles, not all.",
    task: "Switch to 4-by-4 windows and try the dot's four one-square slides. Why does it forgive more of them now? Then try my whole portrait.",
    show: SHOW_ALL,
    set: { picture: "dot", kind: "max", size: 2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three slides to find, with max pooling. One it forgives: a one-square slide that leaves the small map exactly as it was. One it notices: a one-square slide that changes it. And a whole window: a slide one window wide, straight, that moves the small map over without pushing any ink off the edge.",
    task: "Use the slide buttons, and press Back to start between tries. The line under the pictures says what each slide earned.",
    focus: "wiggle",
    show: SHOW_ALL,
    set: { picture: "dot", kind: "max", size: 2 },
  },
];
