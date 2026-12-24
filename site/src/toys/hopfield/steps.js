// steps.js · the guided tour of Toy 7.1, "Siggy Remembers", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (GPT's review, reviews/hopfield-v1/): links are "be like me" or "be my opposite", not
//   stronger or weaker; paper votes too; pictures are valleys only while they hold still; ghosts
//   are often blends, not always; the shelf asks a stricter question than the physicists' 14 per 100;
//   the challenge hint always clears 30 squares; the map follows the orange square while stepping.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// which sits first under the card (`focus`), and what to set on arrival (`set`):
//   stored: [keys]     what's in her memory       cue: key | null   put a stored picture on the grid
//   flips: n           then spoil n squares of it (seeded, so everyone gets the same smudge)
//   seed: n            the visiting order for Remember
// Presets never tick the challenge: a tick needs a cue or a shelf the learner changed themselves
// (world.js), and tests/hopfield.test.js walks every step to prove it.
// Philosophical: Siggy is the memory here, so she reports from the inside, a little surprised by
// her own habits, and the learner does the spoiling and the remembering.

export const SHOW_ALL = ["shelf", "votes", "links", "energy", "static", "order"];

export const STEPS = [
  {
    id: "smudge",
    title: "Three pictures, one memory",
    face: "amazed",
    say: "I keep three pictures in my memory: my face, my toy mouse and a feather. Not as files, though. My memory is 100 squares, and each one knows which other squares it usually agrees with. Spoil a picture, and let's see if I can get it back.",
    task: "The mouse is on the grid on the left. Rub out a big piece of it with the eraser (it turns ink into paper), or press Smudge a few times. Then press Remember.",
    show: [],
    set: { stored: ["siggy", "mouse", "feather"], cue: "mouse", seed: 1 },
  },
  {
    id: "votes",
    title: "One square at a time",
    face: "happy",
    say: "Here's how I remember. I pick one square and every other square votes: ink or paper? Each vote counts as much as the link between the two squares. Paper squares vote too: a rubbed-out square isn't missing, it's paper. If the votes add up to ink, the square turns ink; if they add up to paper, it turns paper. Then I pick another square. One at a time, never all at once.",
    task: "Press Step a few times. The orange square is the one being asked, and while you step, the map shows every other square's vote for it: orange votes for ink, lilac for paper.",
    focus: "votes",
    show: ["votes"],
    set: { cue: "mouse", flips: 25, seed: 2 },
  },
  {
    id: "energy",
    title: "Always downhill",
    face: "amazed",
    say: "Every time a square flips to agree with its votes, a number called the energy goes down. It's low when squares agree with their links. Since a flip can only lower it, I can't go round in circles: I roll downhill like a ball in a bumpy valley and stop at the bottom. With only a few pictures stored, each one sits at the bottom of a valley.",
    task: "Press Remember and watch the energy curve. Does it ever go up?",
    focus: "energy",
    show: ["votes", "energy"],
    set: { cue: "feather", flips: 35, seed: 3 },
  },
  {
    id: "links",
    title: "Where the votes come from",
    face: "blep",
    say: "Who taught the squares how to vote? The pictures did, when I stored them. For every pair of squares, each picture where they match, both ink or both paper, adds 1 to their link, and each picture where they differ takes 1 away. A positive link votes “be like me”; a negative one votes “be my opposite”; the farther from zero, the louder. No square links to itself.",
    task: "Switch the map to Links, then tap squares on the grid on the right (the one you tap gets a dashed green outline). Orange means “we usually match”, lilac “we usually differ”.",
    note: "This way of storing is named after Donald Hebb, who suggested in 1949 that when one brain cell keeps helping another to fire, the link between them grows stronger.",
    focus: "votes",
    show: ["votes", "links", "energy"],
    set: { cue: "siggy" },
  },
  {
    id: "ghosts",
    title: "Ghost memories",
    face: "puzzled",
    say: "Something odd. Start me from pure static and I don't always find one of my pictures. Sometimes I land on a picture turned inside out, ink for paper: store a picture and you store its negative too. And sometimes I settle on a ghost, a picture I never stored, often a blend of the ones I did. The way I learned dug those valleys too.",
    task: "Press Static, then Remember. Do it a few times. Do you get a picture, a negative, or a ghost?",
    focus: "votes",
    show: ["votes", "links", "energy", "static"],
    set: { cue: null },
  },
  {
    id: "overfill",
    title: "Too many memories",
    face: "puzzled",
    say: "How many pictures fit? Scientists count that in different ways. For huge networks of random patterns, physicists worked out about 14 for every 100 squares, if a few wrong squares are allowed. Here we ask a stricter question: does every picture I've stored stay exactly as it is? And my pictures aren't random: the fish and the heart match in 77 of their 100 squares.",
    task: "Add pictures to my memory with the boxes on the shelf: try the fish and the heart. Watch the “holds still” marks. Does every picture still stay put when you hand it back exactly?",
    focus: "shelf",
    show: ["shelf", "votes", "links", "energy", "static"],
    set: { stored: ["siggy", "mouse", "feather"] },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find. Rebuild one of my pictures from a cue with at least 30 squares wrong. Catch me settling on a ghost. And overfill my memory until a picture I stored can't even hold still.",
    task: "The tracker under the grids ticks each one. Stuck? Press Use as cue on my face, rub out its left half, and press Remember; or put the fish and the heart on my shelf.",
    focus: "shelf",
    show: SHOW_ALL,
    set: { stored: ["siggy", "mouse", "feather"], cue: "siggy", seed: 7 },
  },
];
