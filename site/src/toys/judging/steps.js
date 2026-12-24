// steps.js · the guided tour of toy 5.3, "Judging a Model", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): positive before the lazy test, so the slider comes first; shares, not
//   counts, stay put; a fixed number would flag 390, not 230; resets said out loud; average vs share.
//
// Practical: `show` reveals parts of the bench (matrix, rates, accuracy, predictive, common,
// roc, cal, update, cases; the dots and the cutoff are always there); `set` puts every setting
// back to a known place: how common whisker wilt is (percent), the cutoff (a level, 0 to 13) and
// whether the overconfident update is on. Every number a step's words state is checked against
// that step's preset in tests/judging.test.js, and no preset solves a case.
// Philosophical: Siggy works in a clinic here, and she learns what clinicians learn the hard way:
// a test's numbers answer different questions, and the one you need at the bedside (this cat
// tested positive: is she sick?) depends on where you are standing.

export const SHOW_ALL = ["matrix", "rates", "accuracy", "predictive", "common", "roc", "cal", "update", "cases"];
const START = { common: 50, cut: 8, update: false };

export const STEPS = [
  {
    id: "meet",
    title: "A thousand cats, one quick test",
    face: "amazed",
    say: "Welcome to my clinic! This month 1,000 cats came in with droopy whiskers, and every dot is one of them. The dark dots below the line have whisker wilt (a made-up cat illness, so nobody panic); the light dots above it don't. The vet's quick test gives each cat a score, low on the left, high on the right, and says \u201chas it\u201d for every cat right of the cutoff. So every cat lands in one of four boxes: caught, missed, false alarm or cleared.",
    task: "Drag the cutoff, just under the dots. Watch cats change box, and the table count them.",
    show: ["matrix"],
    set: { ...START },
  },
  {
    id: "trade",
    title: "Catching or clearing?",
    face: "puzzled",
    say: "Two numbers judge the test on cats whose truth we know. Of the sick cats, what share does it catch? That's its sensitivity. Of the healthy cats, what share does it clear? That's its specificity. Slide the cutoff left and it catches more sick cats, but flags more healthy ones too. Slide it right and it's the other way round. Every cutoff is a trade.",
    task: "Find a cutoff where both are at least 80%. Is there more than one?",
    show: ["matrix", "rates"],
    set: { ...START },
  },
  {
    id: "positive",
    title: "What does a positive mean?",
    face: "puzzled",
    say: "I've put the cutoff back where we started. Now a cat tests positive. Is she sick? Of the cats the test flags, the share who really are is its positive predictive value. At my clinic, 390 of the 450 flagged cats really have whisker wilt (86.7%). The negative predictive value asks the same of the cats the test calls fine: how many are really healthy?",
    task: "Slide \u201chow common\u201d from 50% down to 5%, the cat show, and leave the cutoff alone. The counts change, but do the shares of sick cats caught and healthy cats cleared? How many flagged cats are truly sick now?",
    note: "Here only the mix of sick and healthy cats changes (each group keeps the same pattern of scores), so the share of sick cats caught and the share of healthy cats cleared stay put. In real clinics, the things that change the mix (who gets sent, how sick they are) can shift those shares too.",
    show: ["matrix", "rates", "predictive", "common"],
    set: { ...START },
  },
  {
    id: "trap",
    title: "The lazy test",
    face: "blep",
    say: "Back to the cat show: 1,000 cats with perky whiskers, and only 50 of them have whisker wilt. One more number: accuracy counts every right answer, sick or healthy. Right now the test is right about 875 of the 1,000 cats (87.5%). Here's a trick: a \u201ctest\u201d that says \u201cfine\u201d to every single cat.",
    task: "Drag the cutoff all the way right, so the test flags no cat. What happens to accuracy? How many sick cats did it find?",
    show: ["matrix", "rates", "accuracy", "predictive", "common"],
    set: { common: 5, cut: 8, update: false },
  },
  {
    id: "roc",
    title: "Every cutoff at once",
    face: "happy",
    say: "Back at my clinic, with the starting cutoff. Each cutoff gives the test a pair of numbers: the share of sick cats it catches, and the share of healthy cats it flags by mistake. At the tour's cutoff that's 0.78 up (78% of sick cats caught) and 0.12 across (12% of healthy cats flagged: the 88% cleared, turned around). Plot every cutoff's pair and you get this curve, an ROC curve. The area under it says how well the scores rank the cats: pick one sick cat and one healthy cat at random. The sick one scores higher 86.6% of the time, and they tie 3.8% of the time; count a tie as half a win and you get the area, 0.885. An area of 1 would mean every sick cat outscores every healthy one; 0.5 is a coin toss.",
    task: "Move the cutoff and watch the orange dot ride the curve. Then change how common whisker wilt is. Does the curve move?",
    show: ["matrix", "rates", "accuracy", "predictive", "common", "roc"],
    set: { ...START },
  },
  {
    id: "cal",
    title: "Does 0.9 mean 9 in 10?",
    face: "puzzled",
    say: "The test prints its scores like chances, from 0 to 1. Are they honest? Put the cats in groups by score (0 to 0.1, 0.1 to 0.2, and so on) and compare each group's average score with the share that really has whisker wilt. If they match, the group's dot sits on the dashed diagonal. Here they do: the 230 cats scoring above 0.9 average 0.913, and 210 of them (91.3%) have it. But I built these scores from these very cats. To trust them tomorrow, we'd check them on new cats.",
    task: "Now slide to the cat show, 5%. Of the cats scoring above 0.9, how many really have whisker wilt? Read the line under Fig. 3.",
    show: ["matrix", "rates", "accuracy", "predictive", "common", "cal"],
    set: { ...START },
  },
  {
    id: "update",
    title: "Same order, new numbers",
    face: "amazed",
    say: "Like the neuron in Toy 1.1, the test works out a raw score (below zero when it leans toward healthy, above zero when it leans toward sick) and squashes it between 0 and 1. Now the maker sends an update that doubles every raw score before the squash, so low scores sink toward 0 and high ones climb toward 1 (Toy 1.5 did the same to my toys). Not one cat changes place in line. My cutoff sits between the same two groups of cats, so it flags exactly the same cats, and the curve and its area don't budge. But the scores get more extreme, so a clinic that kept a fixed number instead (flag every score of 0.9 and up) would flag 390 cats after the update, not 230.",
    task: "Switch on the overconfident update and watch the calibration chart. Which scores now promise too much, and which too little?",
    show: ["matrix", "rates", "accuracy", "predictive", "common", "roc", "cal", "update"],
    set: { ...START },
  },
  {
    id: "cases",
    title: "Your turn: three cases",
    face: "happy",
    say: "Now the challenge, and from here on your settings count. Case 1: catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats you can. Case 2: find a place and a cutoff where a positive is a coin flip, with 45% to 55% of the flagged cats truly sick. Case 3: the mirror of my lazy test. Make a \u201ctest\u201d that flags every single cat as sick, yet scores 95% or more on accuracy.",
    task: "Use the cutoff and how common whisker wilt is. The tracker under the dots ticks each case you crack.",
    show: SHOW_ALL,
    set: { ...START },
  },
];
