// steps.js · the guided tour of Toy 12.2, "Queries, Keys and Values", as data.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: `show` reveals parts of the bench (grid, qkv, meaning, flip, places, sqrt, head2,
// jobs); `set` puts the dials, places, dividing and sentence back to a known place, and picks the
// word whose numbers are shown. No preset does a job (tests/self-attention.test.js checks), and jobs
// count only from the learner's own dials, in the last step or free play. Every row Siggy describes
// at a preset ("chased looks most at itself", "each word looks at its own place") is checked there.
//
// Philosophical: the √d step quotes the paper's own hedge, "we suspect". A toy about attention
// should pay attention to how sure its sources were.

export const SHOW_ALL = ["grid", "qkv", "meaning", "flip", "places", "sqrt", "head2", "jobs"];
const BASE = { places: false, scaled: true, sentence: "a", head1: { meaning: 1, place: 0, turn: 0 }, head2: { meaning: 1, place: 0, turn: 0 } };

export const STEPS = [
  {
    id: "all",
    title: "Everyone looks at once",
    face: "amazed",
    say: "In Toy 12.1 only \u201cit\u201d looked. In self-attention every word looks at every word, itself included, all at the same time. Each row of this grid is one word looking: how it shares out its attention, adding up to 1. With this first recipe, each word looks most at itself and at words with numbers like its own: I look at myself and the mouse about equally.",
    task: "Tap a word in the grid's rows to see its own query, key and value. Which word does \u201cchased\u201d look at most?",
    show: ["grid", "qkv"],
    set: { ...BASE, pick: 1 },
  },
  {
    id: "recipe",
    title: "One recipe for every word",
    face: "puzzled",
    say: "Every word makes three small lists of numbers from its own four: a query (what it's looking for), a key (what it offers to anyone looking) and a value (what it hands over). The same recipe makes them for every word: a little grid of numbers, a matrix. The meaning dial sets how much a query cares about meaning. Turn it, and every row changes at once.",
    task: "Turn the meaning dial down to \u22121. Now where does each word look? Why did every row change together?",
    show: ["grid", "qkv", "meaning"],
    set: { ...BASE, pick: 1 },
  },
  {
    id: "flip",
    title: "Who chased whom?",
    face: "puzzled",
    say: "Flip my sentence to \u201cthe mouse chased Siggy\u201d. The grid's rows and columns move, but look at the row for \u201cchased\u201d: it gives each word exactly the same share as before, only in a new order. Every word does. Without help, self-attention can't tell who chased whom. Word order is invisible to it.",
    task: "Flip the sentence back and forth and compare the row for \u201cchased\u201d. Does any number change?",
    show: ["grid", "qkv", "meaning", "flip"],
    set: { ...BASE, pick: 1 },
  },
  {
    id: "places",
    title: "Clock hands for places",
    face: "amazed",
    say: "The fix: give each word its place. Word 1 gets a clock hand pointing at 12, word 2 at 2 o'clock, word 3 at 4, word 4 at 6. Those two extra numbers go into its key. The place dial sets how much a query cares about places, and the turn says which place to ask for. With no turn, each word asks for its own place.",
    task: "Switch places on, turn the meaning dial to 0 and the place dial up to 4. Where does each word look now? Flip the sentence: does it still look the same?",
    show: ["grid", "qkv", "meaning", "flip", "places"],
    set: { ...BASE, pick: 1 },
  },
  {
    id: "sqrt",
    title: "Why divide by \u221ad?",
    face: "blep",
    say: "Every score in my grid is divided by 2, the square root of 4, because my queries and keys have 4 numbers each. In 2017 Vaswani and colleagues did this in their transformer. Their reason: with d numbers in each, a dot product of random arrows is typically about \u221ad in size, and they \u201csuspect\u201d big scores push softmax into regions where it has extremely small gradients, so learning crawls. Dividing by \u221ad brings typical scores back to about 1.",
    task: "In the box below, set the length to 512 and switch dividing off. How big is the top share? How much does it move for a tiny nudge? Now switch dividing back on.",
    show: ["grid", "sqrt"],
    set: { ...BASE, places: true, head1: { meaning: 0, place: 4, turn: 0 }, pick: 1, dim: 2 },
  },
  {
    id: "heads",
    title: "Your turn: two heads",
    face: "happy",
    say: "One head can only share out each word's attention one way. So transformers run several heads side by side, each with its own recipe, and join up what they find. Here's my second head. Your jobs: a head that looks one word back, a head that looks one word ahead, and then both at once. They have to work on both sentences. From here on, your finds count.",
    task: "Set each head's dials (and places, if you need them). The tracker under the grids checks both sentences every time you move a dial.",
    show: SHOW_ALL,
    set: { ...BASE, pick: 1 },
  },
];
