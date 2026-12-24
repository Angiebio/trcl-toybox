// steps.js · the guided tour of Toy 3.1, "Four Ways to Draw a Line", as data.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// and what to set on arrival (`set`): `points: "start"` puts the twelve starting points back,
// `teacher` picks whose line is the ink and the wash, `shown` lists which teachers' lines are on
// the map, `tugs` and `street` switch the halos and the SVM's street on or off. No preset moves a
// point, so every challenge tick is the learner's (tests/four-lines.test.js checks).
// Philosophical: Siggy meets four teachers the way a student does, one at a time, before she has
// to choose. Then she stops listening to what they say and watches what they do when one ball of
// yarn goes wandering.

export const SHOW_ALL = ["lines", "table", "points", "pick", "tugs", "street"];

export const STEPS = [
  {
    id: "map",
    title: "Four teachers, one map",
    face: "amazed",
    say: "My toys-and-not-toys map again. Across: how much a thing wiggles. Up: how big it is. Orange circles are toys, purple squares aren't. Four teachers have each drawn me a straight line to split them, and every one of those lines gets all twelve right. So whose line do I trust?",
    task: "Find the ball of yarn. Soon you'll drag it around and watch which lines jump.",
    show: [],
    set: { points: "start", teacher: "perceptron", shown: [], tugs: false, street: false },
  },
  {
    id: "perceptron",
    title: "Teacher 1: fix each mistake",
    face: "happy",
    say: "The first teacher is my perceptron from Toy 1.2. It checks the things one at a time, nudges its line after every mistake, and stops at the first line with no mistakes at all. To the perceptron, any line with no mistakes is as good as any other.",
    task: "Look at how close the purple line runs to some of the points. Would you trust it with a new toy that lands just past the line?",
    show: ["lines", "table"],
    set: { points: "start", teacher: "perceptron", shown: ["perceptron"], tugs: false, street: false },
  },
  {
    id: "squares",
    title: "Teacher 2: aim for +1 and −1",
    face: "puzzled",
    say: "Least squares wants every toy's score to be exactly +1 and every not-toy's exactly −1. It squares each miss, adds them all up, and picks the line with the smallest total. The halos show how hard each point tugs on that line: the wider the halo, the more the total would change if that point's score moved a little.",
    task: "Find the dashed halos, on the big dog and the yarn among others. Those points are past +1 or −1, too far on their own side, and least squares pulls its line toward them to bring their scores back.",
    note: "A toy that scores +3 is “off by 2” to least squares. Being too right costs it, too.",
    show: ["lines", "table", "tugs"],
    set: { points: "start", teacher: "squares", shown: ["perceptron", "squares"], tugs: true, street: false },
  },
  {
    id: "svm",
    title: "Teacher 3: the widest street",
    face: "amazed",
    say: "The support vector machine, or SVM, looks for the widest empty street between the toys and the not-toys, and puts its line down the middle. Only the points on the street's edges hold it in place. Those are the support vectors, and they're the only ones with halos. Every other point could wander off, and the SVM wouldn't care.",
    task: "Drag a point with no halo somewhere else on its own side, staying out of the street. Does the green line move at all?",
    show: ["lines", "table", "tugs", "street", "points"],
    set: { points: "start", teacher: "svm", shown: ["perceptron", "squares", "svm"], tugs: true, street: true },
  },
  {
    id: "logistic",
    title: "Teacher 4: everyone gets a say",
    face: "happy",
    say: "Logistic regression turns each score into a number from 0 to 1 and gives every point some ouch: a big one on the wrong side, a smaller one the farther a point sits on its own side. So every point tugs, and the farther it is, the gentler its tug. Being too right never makes a point tug harder.",
    task: "Every halo here is solid: logistic regression never pulls its line toward a point. Which halos are the narrowest?",
    note: "Its 0-to-1 number looks like a chance, but it's a score, not a promise.",
    show: ["lines", "table", "tugs", "points"],
    set: { points: "start", teacher: "logistic", shown: ["perceptron", "squares", "svm", "logistic"], tugs: true, street: false },
  },
  {
    id: "flinch",
    title: "Drag the yarn: who flinches?",
    face: "amazed",
    say: "Now the test. Any cat would agree the yarn is a toy. Drag it toward the bottom-right corner, wigglier and tinier, and it only gets more obviously a toy. All four lines are on the map, least squares is in ink, and the table says how far each line moves while you drag.",
    task: "Drag the ball of yarn into the bottom-right corner. Which lines moved? Then put the SVM or logistic regression in ink and look at the yarn's halo.",
    show: ["lines", "table", "points", "pick", "tugs"],
    set: { points: "start", teacher: "squares", shown: ["perceptron", "squares", "svm", "logistic"], tugs: true, street: false },
  },
  {
    id: "apple",
    title: "One bad apple",
    face: "puzzled",
    say: "What if the yarn ended up deep among the not-toys? Maybe someone wrote down its size wrong. Then no straight line can get all twelve right. My perceptron never settles, and the other three each strike a different bargain.",
    task: "Drag the yarn deep into the top-left corner. Who gives up the most other points to chase it?",
    show: ["lines", "table", "points", "pick"],
    set: { points: "start", teacher: "squares", shown: ["perceptron", "squares", "svm", "logistic"], tugs: false, street: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to try, and the tracker under my map ticks each one. Trip up least squares with points that are only too right. Find a point the SVM ignores. Then let one bad apple cost least squares more than it costs the SVM.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", teacher: "svm", shown: ["perceptron", "squares", "svm", "logistic"], tugs: false, street: true },
  },
];
