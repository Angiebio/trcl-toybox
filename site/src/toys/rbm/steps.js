// steps.js · the guided tour of Toy 7.2, "Dream a Little Dream", as data.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// which sits first under the card (`focus`), and what to set on arrival (`set`):
//   digit: 0–9          which kind of digit she learns from
//   count: 3|10|30|100  how many lessons in the pile (setting either forgets what she studied)
// A preset never studies or dreams for the learner: a tick needs a Study the learner pressed
// (world.js), and tests/rbm.test.js walks every step to prove it.
// Philosophical: Siggy is the machine's student here, a little dazzled that a pile of other
// people's handwriting can turn into dreams of her own, and a little sheepish when it can't.

export const SHOW_ALL = ["inside", "compare", "tiles", "dreams", "lessons"];

export const STEPS = [
  {
    id: "study",
    title: "Teach me some sevens",
    face: "amazed",
    say: "On the left are 30 real handwritten 7s, written by people for a public collection of digits. I want to learn what a 7 looks like so well that I can dream up new ones, 7s nobody wrote. My machine is small and new: so far it has only counted how often each square is inky in the pile.",
    task: "Press Study and wait a moment while I learn. Then press Dream.",
    show: [],
    set: { digit: 7, count: 30 },
  },
  {
    id: "inside",
    title: "Two layers",
    face: "happy",
    say: "My machine has two layers: the 256 squares of a picture, and 16 hidden units. Every square is linked to every hidden unit, but nothing is linked inside a layer. That's the “restricted” in its name. Show it a picture and each hidden unit rolls dice to decide whether to switch on; its links decide how loaded the dice are.",
    task: "Tap a 7 in the pile on the left. The hidden units light up for it: the brighter, the better its chance of switching on.",
    focus: "inside",
    show: ["inside"],
    set: {},
  },
  {
    id: "compare",
    title: "Dream and compare",
    face: "blep",
    say: "Here's how I study. I look at a real 7, and my hidden units switch on. Then I dream one quick step: from those hidden units I redraw the picture. Then I compare. Links that light up together on the real 7 get a little stronger; links that light up together in my quick dream get a little weaker. Over and over, ten 7s at a time.",
    task: "Press Show me one. Left: a real 7. Middle: my quick dream from it. Right: where they differ, which is where my links change the most.",
    note: "This shortcut is called contrastive divergence (Geoffrey Hinton, 2002). It isn't the exact rule: Hinton wrote that it works well “even though it is only crudely approximating” the slope it's after.",
    focus: "compare",
    show: ["inside", "compare"],
    set: {},
  },
  {
    id: "tiles",
    title: "What my hidden units learned",
    face: "amazed",
    say: "Each tile is one hidden unit's 256 links, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Nobody told them what to look for. When I dream, whichever units are on add their links together, and that decides how inky each square is likely to be.",
    task: "Look at the tiles. Can you find one that looks like part of a 7: a slanted stroke, or the bar along the top?",
    focus: "tiles",
    show: ["inside", "compare", "tiles"],
    set: {},
  },
  {
    id: "dream",
    title: "Dreaming",
    face: "blep",
    say: "To dream, I start from static and let the two layers take turns: the hidden units roll their dice from the picture, then the picture rolls its dice from the hidden units, 200 times. Every roll is random, but it's random on a leash: each dream has a number, and with the same studying, the same number always dreams the same dream.",
    task: "Press Dream a few times and watch each dream come out of the static. Then press Dream it again: same number, same dream.",
    focus: "dreams",
    show: ["inside", "tiles", "dreams"],
    set: {},
  },
  {
    id: "handful",
    title: "A handful, or dozens?",
    face: "puzzled",
    say: "Now teach me only 3 sevens. I'll study them just as long, 3,000 looks in all. Will I dream new 7s, or just the three I saw? And what if you give me 100?",
    task: "Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again.",
    focus: "lessons",
    show: ["inside", "tiles", "dreams", "lessons"],
    set: { count: 3 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Catch me dreaming new handwriting for three different digits. A dream counts when it's new, 8 or more squares different from every lesson, and the digit reader from Toy 1.9, which never saw my dreams, reads it as the digit I learned.",
    task: "Choose a digit and a pile size under Lessons, press Study, then Dream. The tracker under the grids ticks each digit you catch.",
    focus: "lessons",
    show: SHOW_ALL,
    set: { digit: 4, count: 30 },
  },
];
