// steps.js · the guided tour of Toy 12.1, "Where to Look", as data.
// v0.2 · 24DEC2026 · Flame Johnson (attention builder)
//   v0.2 (reviews/attention-v1/, GPT and Gemini): longer arrows push scores away from zero (negative
//   ones fall); direction and length both matter; "at right angles"; bars sit above the words; the
//   value of "it" sits near the middle by our choice.
//
// Practical: `show` reveals parts of the bench (sentence, compass, query, scores, mix, endings);
// `set` puts every ending's query back to the start (short, pointing nowhere useful) and picks the
// ending a step shows. No preset meets a target (tests/attention.test.js checks), and targets count
// only from the learner's own aiming, in the last step or free play.
//
// Philosophical: Siggy says "shares" here exactly as she did in Toy 1.5, because it's the same
// softmax doing the sharing. A share of attention is how much of each value gets mixed in; it is
// not, by itself, a reason.

export const SHOW_ALL = ["sentence", "compass", "query", "scores", "mix", "endings"];

export const STEPS = [
  {
    id: "who",
    title: "Who is \u201cit\u201d?",
    face: "amazed",
    say: "Read my sentence: \u201cSiggy chased the mouse because it squeaked.\u201d Who squeaked? You know it's the mouse. But how could a network reading \u201cit\u201d know where to look? With attention. \u201cIt\u201d sends out a question, an arrow called a query. Every word has its own arrow too, a key, and the better a key matches the query, the more \u201cit\u201d looks at that word.",
    task: "Drag the orange arrow (the query) toward the mouse's key. Watch the bar above \u201cmouse\u201d grow.",
    show: ["sentence", "compass", "query"],
    set: { ending: "squeaked" },
  },
  {
    id: "dot",
    title: "How well do two arrows match?",
    face: "puzzled",
    say: "Each match is a score called the dot product. Multiply the two across numbers, multiply the two up numbers, and add. Arrows pointing the same way score above zero, at right angles they score 0, and pointing opposite ways they score below zero. Length counts too: a long key pointing almost your way can beat a short key pointing exactly your way.",
    task: "Tap \u201cmouse\u201d in the sentence to see its score worked out. Then point the query the opposite way from the mouse's key. What happens to its score?",
    show: ["sentence", "compass", "query", "scores"],
    set: { ending: "squeaked" },
  },
  {
    id: "shares",
    title: "Scores into shares",
    face: "happy",
    say: "Scores can be any number, so I share them out with softmax, exactly as in Toy 1.5: every word gets a share, a bigger score gets a bigger share, and the shares add up to 1. Even a word I barely look at keeps a sliver. (The page rounds shares to two decimals, so a sliver can show as 0.00.)",
    task: "Make the mouse's score the biggest. Does the mouse get all of my attention, or just the most?",
    show: ["sentence", "compass", "query", "scores"],
    set: { ending: "squeaked" },
  },
  {
    id: "longer",
    title: "A longer arrow is pickier",
    face: "blep",
    say: "Keep the query pointing the same way but make it longer, and every score doubles: the ones above zero go up, the ones below zero go further down, and the gaps between them stretch. The shares get sharper, and the favorite takes more. Doubling the query does exactly what halving the temperature (softmax's sharpness dial) did in Toy 1.5.",
    task: "Point the query toward the mouse, then drag its tip farther out in the same direction. Watch the shares sharpen.",
    show: ["sentence", "compass", "query", "scores"],
    set: { ending: "squeaked" },
  },
  {
    id: "mix",
    title: "What \u201cit\u201d takes away",
    face: "amazed",
    say: "Looking isn't the point; taking is. Every word also has a value: what it hands over. \u201cIt\u201d ends up with a mix of all the values, each counted by its share. We gave \u201cit\u201d a value near the middle, so the star starts out muddled and you can watch it move toward whoever \u201cit\u201d looks at. Keys and values are separate: what a word offers a search needn't be what it hands over.",
    task: "Watch the orange star in the mix while you aim the query at the mouse, then at Siggy.",
    show: ["sentence", "compass", "query", "scores", "mix"],
    set: { ending: "squeaked" },
  },
  {
    id: "endings",
    title: "Your turn: three endings",
    face: "happy",
    say: "Same \u201cit\u201d, three endings: \u201cbecause it squeaked\u201d, \u201cbecause it was hungry\u201d and \u201cbecause it was fast\u201d. Who is \u201cit\u201d each time? Aim my query so \u201cit\u201d looks where it should. From here on, your finds count.",
    task: "Pick each ending and aim. Squeaked: the mouse gets 0.70 or more. Hungry: Siggy gets 0.70 or more. Fast: either could be fast, so split it, 0.40 to 0.50 each.",
    show: SHOW_ALL,
    set: { ending: "squeaked" },
  },
];
