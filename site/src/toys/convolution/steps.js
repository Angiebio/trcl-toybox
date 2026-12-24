// steps.js · the guided tour of Toy 9.1, "Sliding Filters", as data.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: a "Your turn" step at the end, naming both finders as the
//   challenge; an audit found the tour never said there was one, and the stage's challenge line
//   shows only on the last step)
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews, reviews/convolution-v1/): paper is 0 and ink is 1, said before the
//   multiplying starts; the all-edges filter's corners are 0, so it compares the middle with its
//   four nearest neighbors; "lights up" means orange or lilac, anything but 0; the drawing tools
//   show from step 3.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// "slide", "draw" in the stage; "filter", "spot", "tests" in the panel), which sits first under
// the card (`focus`), and what to set on arrival (`set`):
//   filter: key       load a filter from the drawer (world.js FILTERS); no key, no change
//   slid: true/false  whether the map has been built yet (step 1 starts it empty)
//   spot: [r, c]      which spot of the map is shown up close
//   picture: "siggy"  put Siggy's portrait back on the picture
// Steps 5, 6 and 8 load no filter: the learner keeps what they made. No drawer filter passes a test
// square challenge, and tests/convolution.test.js walks every step to prove a preset never earns
// credit.
// Philosophical: Siggy is a scientist who'd rather test than trust, so the tour turns "it finds
// edges" into three test squares and a number that has to be exactly 0.

export const SHOW_ALL = ["slide", "draw", "filter", "spot", "tests"];

export const STEPS = [
  {
    id: "slide",
    title: "A window that slides",
    face: "amazed",
    say: "This is me, drawn in 16 by 16 squares of ink. The little 3-by-3 window is a filter: nine numbers. It stops at every spot on my picture, and at each spot it makes one new number. All those numbers together make a new picture, the map.",
    task: "Press Slide and watch the map build, one square at a time.",
    show: ["slide"],
    set: { filter: "copy", picture: "siggy", slid: false, spot: [0, 0] },
  },
  {
    id: "spot",
    title: "Multiply, then add",
    face: "puzzled",
    say: "How does one spot get its number? Paper is 0 and ink is 1. Each square under the window is multiplied by the filter number lying on top of it, so an ink square adds its filter number and a paper square adds nothing. Then the nine answers are added up. With this filter only the middle number is 1, so every spot just copies its middle square. That's why the map looks like me, two squares smaller.",
    task: "Tap a few squares of the map and read the sum that made each one. Can you find a 1 and a 0?",
    focus: "spot",
    show: ["slide", "spot"],
    set: { slid: true, spot: [4, 3] },
  },
  {
    id: "numbers",
    title: "Your own numbers",
    face: "blep",
    say: "Now every filter number is 1, so each spot adds up all the ink under the window, and the map comes out thick and soft. The numbers are yours to change, from −4 to 4. A negative number counts the ink under it against the total.",
    task: "Tap the map to find the biggest total you can. Then make some filter numbers negative and watch parts of me turn lilac.",
    focus: "filter",
    show: ["slide", "draw", "filter", "spot"],
    set: { filter: "blur", slid: true, spot: [4, 3] },
  },
  {
    id: "tests",
    title: "Three test squares",
    face: "amazed",
    say: "This filter has 4 in the middle, −1 above, below and on each side, and 0 in the corners. It compares the middle square with its four nearest neighbors, and where they differ, it lights up, in orange or lilac. Its nine numbers add up to 0, so on a patch that's all the same, all paper or all ink, the total is 0. To see exactly what a filter notices, I made three test squares.",
    task: "Which test squares light up with this filter? Add up its nine numbers yourself and check what it says on flat ink.",
    focus: "tests",
    show: ["slide", "draw", "filter", "tests", "spot"],
    set: { filter: "edges", slid: true },
  },
  {
    id: "updown",
    title: "Up-and-down only",
    face: "puzzled",
    say: "Now the main goal. I want a filter that lights up on up-and-down lines, like the sides of my head, and says exactly 0 on flat ink and on side-to-side lines, like my whiskers. Lighting up means orange or lilac: anything but 0. I keep getting it wrong. Can you find one?",
    task: "Change the filter's numbers until the up-and-down test square lights up and the other two say 0.",
    note: "A hint, if you'd like one: a side-to-side line only ever lies along one row of the filter at a time. What would each row have to add up to?",
    focus: "filter",
    show: ["slide", "draw", "filter", "tests", "spot"],
    set: { slid: true },
  },
  {
    id: "whiskers",
    title: "Now my whiskers",
    face: "happy",
    say: "Now the other way round: a filter for my whiskers. It should light up on side-to-side lines and say exactly 0 on flat ink and on up-and-down lines. If you found the last one, you may not need to start from scratch.",
    task: "Make the side-to-side test square light up while the other two say 0. Watch my whiskers on the map.",
    note: "A hint: try turning your up-and-down filter on its side, so its rows become its columns.",
    focus: "filter",
    show: ["slide", "draw", "filter", "tests", "spot"],
    set: { slid: true },
  },
  {
    id: "draw",
    title: "Draw your own",
    face: "happy",
    say: "A filter asks the same small question at every spot, with the same nine numbers, so it finds a line wherever the line is. Networks that see are built on that trick. They learn their filter numbers from examples, instead of having a kitten guess them.",
    task: "Clear the picture and draw something: a digit, a box, a cat of your own. Which of your filters finds what?",
    show: SHOW_ALL,
    set: { slid: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Two finders to make by hand. An up-and-down finder lights up on the up-and-down test square and says exactly 0 on flat ink and on side-to-side lines. A side-to-side finder, for my whiskers, is the other way round. The filters in my drawer don't count: change the numbers yourself.",
    task: "Change the filter's numbers. The line under the pictures says what your filter does after every change, and the tracker ticks each finder.",
    note: "Stuck? A side-to-side line only ever lies along one row of the filter at a time. What would each row have to add up to?",
    focus: "filter",
    show: SHOW_ALL,
    set: { slid: true },
  },
];
