// steps.js · the guided tour of Toy 3.1, "Four Ways to Draw a Line", as data.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.3 (Gemini's review): a halo is a point's "say", not a "tug" (a point on its own side pushes the
//   line away, and "tug" means pull); every teacher's line comes toward a point on the wrong side, so
//   "never pulls toward a point" says "on its own side"; scores past ±1, not points; least squares
//   is the right rule for real measurements, which is why ±1 labels trip it; 0 on the line is 0.5
//   after the S-curve; the weights and the bias get their textbook names; step 8 answers step 1.
//   v0.2 (GPT's review): the first move is the goal's (drag the yarn) in step 1; the shared score is
//   explained before any teacher; the SVM's soft margin is said honestly (trespassers tug too);
//   least squares' pull shows as arrows, so dashed rings mean only mistakes; logistic regression's
//   number is "an estimate of a chance"; no universal cat claims about yarn.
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
    task: "Guess which line will move most, then drag the ball of yarn toward the bottom-right corner and check the table. We'll find out why next.",
    show: ["lines", "table", "points"],
    set: { points: "start", teacher: "svm", shown: ["perceptron", "squares", "svm", "logistic"], tugs: false, street: false },
  },
  {
    id: "perceptron",
    title: "Teacher 1: fix each mistake",
    face: "happy",
    say: "All four teachers score a thing the same way: a pull (weight) for wiggle × its wiggle, plus a pull for size × its size, plus a mood (bias), a starting lean added to every score. Above zero means toy; the line is where the score is zero. The first teacher is my perceptron from Toy 1.2. It checks things one at a time, nudges its numbers after every mistake, and stops after its first pass through all twelve with none.",
    task: "Look how close the purple line runs to some points. To the perceptron, any line with no mistakes is as good as any other. Would you trust it with a new toy that lands just past the line?",
    show: ["lines", "table"],
    set: { points: "start", teacher: "perceptron", shown: ["perceptron"], tugs: false, street: false },
  },
  {
    id: "squares",
    title: "Teacher 2: aim for +1 and −1",
    face: "puzzled",
    say: "Least squares wants every toy's score to be exactly +1 and every not-toy's exactly −1. It squares each miss, adds them all up, and picks the line with the smallest total. The halos show how much say each point has over that line: the thicker the halo, the more the total would change if that point's score moved a little.",
    task: "Find the little arrows, on the big dog and the yarn among others. Those points' scores are past +1 or −1, too far on their own side, so least squares pulls its line toward them to bring their scores back.",
    note: "A toy that scores +3 is “off by 2” to least squares, so being too right costs it too. That's the right rule for real measurements, like a dose, where 3 instead of 1 really is off by 2. Using +1 and −1 for yes-or-no is what makes it punish the too-right.",
    show: ["lines", "table", "tugs"],
    set: { points: "start", teacher: "squares", shown: ["perceptron", "squares"], tugs: true, street: false },
  },
  {
    id: "svm",
    title: "Teacher 3: the widest street",
    face: "amazed",
    say: "The support vector machine, or SVM, looks for the widest street between the toys and the not-toys, and puts its line down the middle. On this map, three points on the street's edges hold it in place: the support vectors, the only ones with halos. Every other point could wander off, and the SVM wouldn't care. (It will also let a point into its street if that buys a much wider street, and then that trespasser has a say too.)",
    task: "Drag a point with no halo somewhere else on its own side, staying out of the street. Does the green line move at all?",
    show: ["lines", "table", "tugs", "street", "points"],
    set: { points: "start", teacher: "svm", shown: ["perceptron", "squares", "svm"], tugs: true, street: true },
  },
  {
    id: "logistic",
    title: "Teacher 4: everyone gets a say",
    face: "happy",
    say: "Logistic regression squeezes each score into a number from 0 to 1 (on the line, where the score is 0, that's 0.5: fifty-fifty) and gives every point some ouch. A point on the wrong side pulls the line toward itself. A point on its own side pushes the line away, more gently the farther out it sits. Being too right never makes a point pull.",
    task: "No arrows here: logistic regression never pulls its line toward a point that's on its own side. Which halos are the narrowest?",
    note: "Its 0-to-1 number is the model's estimate of a chance: an estimate, not a promise, until it's checked on things it hasn't seen.",
    show: ["lines", "table", "tugs", "points"],
    set: { points: "start", teacher: "logistic", shown: ["perceptron", "squares", "svm", "logistic"], tugs: true, street: false },
  },
  {
    id: "flinch",
    title: "Drag the yarn: who flinches?",
    face: "amazed",
    say: "Now you know the four, try the test again. On my map the yarn is a toy, an obvious one. Drag it toward the bottom-right corner, wigglier and tinier, and it only gets more obviously a toy. Least squares' line is the thick one, with halos, and the table says how far each line moves while you drag.",
    task: "Drag the ball of yarn into the bottom-right corner. Which lines moved? Then make the SVM's or logistic regression's line the thick one and look at the yarn's halo.",
    note: "My map is pretend. With real cats, vets advise against toys with string or strands that could come loose and be swallowed.",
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
    say: "So whose line do I trust? It depends on what my data might do, and the fair test is things the lines haven't seen. First, three things to try; the tracker under my map ticks each one. Trip up least squares with points that are only too right. Find a point the SVM ignores. Then let one bad apple cost least squares more than it costs the SVM.",
    task: "The details are just below, under “Try this”.",
    show: SHOW_ALL,
    set: { points: "start", teacher: "svm", shown: ["perceptron", "squares", "svm", "logistic"], tugs: false, street: true },
  },
];
