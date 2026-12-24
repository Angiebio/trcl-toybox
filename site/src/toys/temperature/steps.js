// steps.js · the guided tour of Toy 12.3, "Next Word, Please", as data.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/temperature-v1/): Siggy says from the start that she
//   looks only at her last word (that's why her loop is certain; big models read far more); the
//   temperature step is a fair test (same dice, two temperatures); temperature stretches or shrinks
//   the gaps before softmax shares out; long shots defined with their conditions; a worked nucleus
//   example; a big model at temperature 0 doesn't always loop.
// v0.1: first build.
//
// Practical: step 1's ask is the goal's first move (press "Next word"). `show` reveals parts of the
// bench a few at a time (sentence, words, next, by, ribbon, seed, temp, cut, challenge); `set` puts
// the settings, the dice seed and the sentence back to a known place (every step starts a fresh
// sentence). No preset hands over a challenge item: they all start with an empty sentence, and
// credit counts only in the challenge step and free play (tests/temperature.test.js checks).
// Philosophical: Siggy is the language model here, and she's honest about being a tiny one. She
// learns her own habits the way a learner does: by writing, getting stuck, and trying the knobs.

export const SHOW_ALL = ["sentence", "words", "next", "by", "ribbon", "seed", "temp", "cut"];
export const START_SEED = 3;

export const STEPS = [
  {
    id: "next",
    title: "Next word, please",
    face: "happy",
    say: "I'm writing a sentence one word at a time, the way a chatbot does. At each step my word table gives every word I know a score for coming next, and softmax turns the scores into shares that add up to 1, as in Toy 1.5. My table is tiny and made up: eleven words, and it only looks at my last word. A real chatbot reads everything written so far, with billions of numbers, and picks pieces of words called tokens. For now I just take the word with the biggest share.",
    task: "Press \u201cNext word\u201d to add my top word. Keep pressing.",
    show: ["sentence", "words", "next"],
    set: { by: "top" },
  },
  {
    id: "loop",
    title: "Round and round",
    face: "puzzled",
    say: "Uh oh. \u201cChased the yarn and chased the yarn and\u2026\u201d I only look at my last word, so once I'm back at \u201cand\u201d, always taking the top word sends me round the same loop forever. Big models read much more than one word, so they don't always loop, but a 2020 study found that always picking the likeliest words often gives text that's bland, or gets stuck in repetitive loops.",
    task: "Press \u201cFinish the sentence\u201d. Where do I start repeating myself?",
    show: ["sentence", "words", "next"],
    set: { by: "top" },
  },
  {
    id: "dice",
    title: "Roll the dice",
    face: "amazed",
    say: "So don't always take the top. Roll a number between 0 and 1, lay my shares end to end along a ruler, and pick the word the dart lands on. A word with a share of 0.3 owns 0.3 of the ruler, so it's picked about 3 times in 10. The top word still wins most often, but not every time.",
    task: "Switch to \u201cRoll the dice\u201d and press \u201cNext word\u201d a few times. Watch where the dart lands on the ruler.",
    show: ["sentence", "words", "next", "by", "ribbon"],
    set: { by: "dice" },
  },
  {
    id: "seed",
    title: "Same dice, same sentence",
    face: "blep",
    say: "My dice aren't truly random. They follow a seed, a starting number. Same seed, same settings, and I write exactly the same sentence again, roll for roll. That's how people make a run someone else can check. (Real chatbots don't always manage this, even with the dice turned off.)",
    task: "Finish a sentence, press \u201cStart over\u201d and finish it again: same words? Then press \u201cNew dice\u201d.",
    show: ["sentence", "words", "next", "by", "ribbon", "seed"],
    set: { by: "dice" },
  },
  {
    id: "temp",
    title: "Hot and cold",
    face: "amazed",
    say: "Temperature works as it did in Toy 1.5: it divides every score before softmax shares them out, which stretches the gaps between scores when it's cold and shrinks them when it's hot. Cold sharpens my shares, so the top words win more of the rolls; hot evens them out, so long shots win more often. (A long shot is a word with a share under 0.05 after that word, at temperature 1 with every word kept. Its dots stay when you change the odds.) Temperature doesn't teach me new words or make me cleverer. It only changes how the same scores get rolled.",
    task: "A fair test: finish a sentence at temperature 4, press \u201cStart over\u201d, and finish again at 0.5. Same dice, different heat. Then press \u201cNew dice\u201d and try another pair.",
    show: ["sentence", "words", "next", "by", "ribbon", "seed", "temp"],
    set: { by: "dice" },
  },
  {
    id: "cut",
    title: "Trim the tail",
    face: "happy",
    say: "The 2020 study blamed the long tail of unlikely words for sampled text going strange. So cut the tail off before rolling: keep only my top few words (top-k), or keep the fewest top words whose shares add up to at least p (the nucleus, or top-p). The words left share the whole ruler between them.",
    task: "At temperature 3, choose \u201cKeep the top k\u201d with k = 2, and finish a sentence. Then try the nucleus at 0.5.",
    note: "An example: after \u201cthe\u201d at temperature 1, \u201cyarn\u201d has 0.44 and \u201cmouse\u201d 0.29. Together they pass 0.5, so a nucleus of 0.5 keeps both. Here, as in some popular libraries, the temperature comes first and the cut second, so a hot temperature can make the nucleus hold more words.",
    show: SHOW_ALL,
    set: { by: "dice" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three sentences for you, and from here on they count. One that's sensible but that always-the-top could never write. One that runs away, with two or more long shots in it. And one that's hot but tidy: at temperature 2.5 or hotter, a finished sentence of four words or more with no long shots at all.",
    task: "Every control is on the bench. The tracker under my sentence ticks each one you write.",
    show: SHOW_ALL,
    set: { by: "dice" },
  },
];
