// steps.js · the guided tour of Toy 3.5, "Words Near Words", as data.
// v0.2 · 24DEC2026 · Flame Johnson (attention builder)
//   v0.2 (reviews/word2vec-v1/, GPT and Gemini): the diary's construction said out loud; neighbours
//   counted after the little words go, either way round; the score is "diary pair or random draw",
//   not a chance; the 40x arrow named in the tour; blorp parked at the middle by us; "at right
//   angles"; why the nap words sit between; clear blorp's lines between groups.
//
// Practical: `show` reveals parts of the bench (map, play, diary, word, nudge, seed, blorp);
// `set` says where each step starts: `passes` is how far the seed-1 run is trained before the
// step begins (0 = a fresh random start), and every step clears blorp's lines, so no preset hands
// over a job (tests/word2vec.test.js checks). Words Siggy says about the map at a step's preset
// (who's close to whom, whether a score went up) are checked against that exact run by the tests.
//
// Philosophical: the word "meaning" is the one this toy has to be careful with. Siggy says
// "company" every time she could say "meaning", and the one time she says "meaning" she says
// what kind.

export const SHOW_ALL = ["map", "play", "diary", "word", "nudge", "seed", "blorp"];

export const STEPS = [
  {
    id: "drift",
    title: "My diary, as a map",
    face: "amazed",
    say: "This is my diary: thirty short lines about my day, written so that meals, play and naps never share a line. Every word gets a spot on this map, and right now the spots are random. The colors and shapes are mine, so you can follow along; the map is never told them. When I train, each word gets nudged by the company it keeps. Can the map find my three kinds of line on its own?",
    task: "Press Play under the map and watch. Do words of the same color find each other?",
    show: ["map", "play", "diary"],
    set: { passes: 0 },
  },
  {
    id: "company",
    title: "Who keeps company with whom",
    face: "puzzled",
    say: "Here's all the map ever learns from: which words stand near each other in a line. First I leave out little words like \u201cI\u201d, \u201cthe\u201d and \u201cin\u201d, because they stand next to everything. Then any two words up to two places apart, either way round, keep company. So \u201cI ate the tuna\u201d only says that \u201cate\u201d and \u201ctuna\u201d keep company. Funny thing: \u201csalmon\u201d and \u201ctuna\u201d never share a line, and they still ended up side by side.",
    task: "Pick \u201csalmon\u201d in the word picker. Which words keep it company in my diary? Now pick \u201ctuna\u201d. What do the two have in common?",
    show: ["map", "play", "diary", "word"],
    set: { passes: 200, pick: "salmon" },
  },
  {
    id: "nudge",
    title: "One nudge at a time",
    face: "blep",
    say: "Training is lots of tiny nudges. Here's my secret: every word has two arrows. The solid one is its spot on the map. The hollow one, its company arrow, is how it looks as someone else's neighbor. A pair's score multiplies one word's solid arrow by the other's hollow arrow (a dot product) and squashes that into 0 to 1: how much the pair looks like a real diary pair rather than a random draw. A nudge takes a real pair and up to five random draws, and takes one small step that tries to raise the real pair's score and lower the random ones'. All in one step, so a pull and a push can fight: most nudges do what they aim for, not every one.",
    task: "Press \u201cOne nudge\u201d a few times. Green rings mark the real neighbor's hollow arrow, orange rings the random draws'. The green arrow is the word's move, drawn 40 times longer so you can see it. Does the real pair's score usually go up? Do the random ones always go down?",
    show: ["map", "play", "nudge"],
    set: { passes: 30 },
  },
  {
    id: "near",
    title: "Close, or alike?",
    face: "puzzled",
    say: "There are two ways to be near on my map. Two tips can be close together, or two solid arrows can point the same way. To find a word's neighbors, word2vec's tools go by the second: the cosine of the angle between the arrows. It's 1 for the same direction, 0 at right angles and \u22121 for opposite. How long an arrow is doesn't count here (in training's scores it does).",
    note: "With only two numbers per word there's little room: here the nap words' spoke ends up between the other two, so it points fairly close to both, though nap words never share a line with them.",
    task: "Pick \u201cate\u201d. How alike is it to the meal words? To the nap words? To the play words? Which word's tip is closest?",
    show: ["map", "play", "word"],
    set: { passes: 200, pick: "ate" },
  },
  {
    id: "spin",
    title: "Spin the map",
    face: "amazed",
    say: "Here's a puzzle. Start me over from a new random start and train again. The groups usually form again, but pointing in new directions, sometimes mirror-flipped. The directions on my map mean nothing by themselves. Training only ever compares arrows with each other, so spinning every solid and hollow arrow together would score exactly the same. What counts is who ends up near whom.",
    task: "Press \u201cNew random start\u201d, then Play. Do the same words end up together? Which way do the groups point this time?",
    show: ["map", "play", "seed"],
    set: { passes: 0 },
  },
  {
    id: "blorp",
    title: "Your turn: a word nobody knows",
    face: "happy",
    say: "A brand-new word just turned up: blorp. It means nothing at all. I've parked it at the very middle of the map, with no direction, until you train it. (Real word2vec simply has no arrow for a word it has never seen.) Give it some company! Write it into my diary, train, and see where it goes. From here on, your finds count.",
    task: "Add a line with the buttons just below my card, guess where blorp will go, then press Play under the map. Land it among the meal words, the play words and the nap words, one at a time: clear its lines between groups (ticks stay).",
    show: SHOW_ALL,
    set: { passes: 200 },
  },
];
