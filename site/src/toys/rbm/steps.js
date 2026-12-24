// steps.js · the guided tour of Toy 7.2, "Dream a Little Dream", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (GPT's and Gemini's reviews, reviews/rbm-v1/): units switch on, links are numbers nudged
//   up or down; squares have their own starting tendency; the picture shows chances, judged at one
//   half; the unstudied machine's one blurry average; the challenge asks for three different dreams.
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
    say: "In Her lessons are 30 real handwritten 7s, written by people for a public collection of digits. I want to learn what a 7 looks like so well that I can dream up new ones, 7s nobody wrote, and not just one: lots of different ones. My machine is small and new: so far it has only counted how often each square is inky in the pile.",
    task: "Press Dream first: what does a machine dream before it has studied? Then press Study, wait a moment, and press Dream a few times.",
    show: [],
    set: { digit: 7, count: 30 },
  },
  {
    id: "inside",
    title: "Two layers",
    face: "happy",
    say: "My machine has two layers: the 256 squares of a picture, and 16 hidden units. Every square is linked to every hidden unit, but nothing is linked inside a layer. That's the “restricted” in its name. Show it a picture and each hidden unit rolls dice to decide whether to switch on; its links decide how loaded the dice are.",
    task: "Tap a 7 in Her lessons. The hidden units light up for it: the brighter, the better its chance of switching on.",
    focus: "inside",
    show: ["inside"],
    set: {},
  },
  {
    id: "compare",
    title: "Dream and compare",
    face: "blep",
    say: "Here's how I study. I look at a real 7 and see which hidden units are likely to switch on. Then I dream one quick step: from those units I redraw the picture as ink chances, and look again. Then I compare. For each link, how much its square and its hidden unit go together on the real 7, minus how much they go together in my quick dream, nudges the link's number up or down. Where my quick dream already matches, the two cancel. Ten 7s at a time.",
    task: "Press Show me one. Left: a real 7. Middle: my quick dream from it. Right: where my quick dream missed ink (orange) or added ink (lilac). A link changes most where that happens and its hidden unit was likely to be on.",
    note: "This shortcut is called contrastive divergence (Geoffrey Hinton, 2002). It isn't the exact rule: Hinton wrote that it works well “even though it is only crudely approximating” the slope it's after.",
    focus: "compare",
    show: ["inside", "compare"],
    set: {},
  },
  {
    id: "tiles",
    title: "What my hidden units learned",
    face: "amazed",
    say: "Each tile is one hidden unit's 256 links, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Nobody told them what to look for. Every square also has its own starting tendency to be inky. When I dream, each square starts from that, and every hidden unit that's on pushes it up or down through its links.",
    task: "Look at the tiles. Can you find one that looks like part of a 7: a slanted stroke, or the bar along the top?",
    focus: "tiles",
    show: ["inside", "compare", "tiles"],
    set: {},
  },
  {
    id: "dream",
    title: "Dreaming",
    face: "blep",
    say: "To dream, I start from static and let the two layers take turns: the hidden units roll their dice from the picture, then the picture rolls its dice from the hidden units, 200 times. Every roll is random, but my links load the dice, so 7-ish strokes build on each other out of the static. The picture shows each square's chance of ink, darker for likelier; to judge a dream, chances over a half count as ink.",
    task: "Press Dream a few times and watch each dream come out of the static. Each has a number: press Dream it again to replay the very same dice rolls, and the same dream.",
    focus: "dreams",
    show: ["inside", "tiles", "dreams"],
    set: {},
  },
  {
    id: "handful",
    title: "A handful, or dozens?",
    face: "puzzled",
    say: "Before I studied, every dream was the same blurry average 7: new, in a way, but always the same one. Now teach me only 3 sevens. I'll look at them just as many times, 3,000 looks, with the same nudge each look. Will I dream new 7s, different ones, or just the three I saw? And what if you give me 100?",
    task: "Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again. The gallery labels each dream with its pile.",
    focus: "lessons",
    show: ["inside", "tiles", "dreams", "lessons"],
    set: { count: 3 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Catch me dreaming three different digits that nobody wrote: three dreams of one digit, each new (8 or more squares different from every lesson), each 8 or more squares different from the others, and each read as that digit by the digit reader from Toy 1.9. The reader is another machine making its best guess, so look for yourself too.",
    task: "Choose a digit and how many lessons under Lessons, press Study, then Dream. The three slots under the pictures fill as you catch them.",
    focus: "lessons",
    show: SHOW_ALL,
    set: { digit: 4, count: 3 },
  },
];
