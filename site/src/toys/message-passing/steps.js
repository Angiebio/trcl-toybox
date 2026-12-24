// steps.js · the guided tour of Toy 10.1, "Who Knows Whom", as data.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Practical: `show` reveals parts of the bench (rounds, hops, start, cat, smooth, edit, jobs);
// `set` puts the bench back to a known place: news or opinions, who starts the news, which opinion
// set, the friendships as they were, round 0, and the cat whose panel is open. No preset does a
// job (tests/message-passing.test.js checks), and jobs count only from the learner's own moves, in
// the last step or free play. Every number Siggy says at a preset ("Pip hears in round 7", "the
// spread drops under 0.1 after 25 rounds", "Pepper's start is the biggest share of mine") is
// computed in guide.js facts(), and the page refuses to build if one stops being true.
//
// Philosophical: Siggy guesses wrong in step 4, out loud. Her own number turns out to be mostly
// other cats. That's the lesson of the whole chapter, so she should be the one surprised by it.

export const SHOW_ALL = ["rounds", "hops", "start", "cat", "smooth", "edit", "jobs"];
export const BASE = { mode: "news", source: 0, set: 1, hops: false, picked: 0, countSelf: true };

export const STEPS = [
  {
    id: "news",
    title: "Siggy has news",
    face: "happy",
    say: "Each head is a cat and each line is a friendship. I just found out the treat drawer is open, so my number is 100 and everyone else's is 0. Every round, all at the same moment, each cat hears its friends' numbers and takes the average of those and its own. Any cat whose number isn't 0 has heard my news.",
    task: "Press One round. Who has heard?",
    show: ["rounds"],
    set: { ...BASE },
  },
  {
    id: "hops",
    title: "Rounds are hops",
    face: "amazed",
    say: "Each round, my news goes exactly one friendship further. After two rounds my friends' friends have it, after three rounds theirs. The little tags count how many friendships away from me each cat is. After k rounds, every cat within k friendships has heard, and nobody farther.",
    task: "Before each press, guess who'll hear next. How many rounds until Pip, way out at the end, hears?",
    show: ["rounds", "hops"],
    set: { ...BASE, hops: true },
  },
  {
    id: "talk",
    title: "Everyone talks at once",
    face: "puzzled",
    say: "Now every cat starts with its own opinion of the new cat tree, from 0 (hate it) to 10 (love it). A round works the same way: each cat hears its friends' opinions and averages them with its own. In a graph neural network, the numbers a cat hears are its messages, and averaging them with its own is the update. That's message passing.",
    task: "Press One round, then check Pepper's sum in the panel below. Tap other cats to see theirs.",
    show: ["rounds", "start", "cat"],
    set: { ...BASE, mode: "opinions", picked: 2 },
  },
  {
    id: "reach",
    title: "Where a number comes from",
    face: "amazed",
    say: "After two rounds, my number holds a little of every cat within two friendships, because my friends had already heard from theirs. The rings show whose starting opinions are inside my number right now. A graph neural network does one round per layer, so a network with 3 layers hears from 3 friendships away, and no farther.",
    task: "Press One round three times and watch the rings grow around me. After three rounds, whose starting opinion is the biggest part of my number? (I guessed mine.)",
    show: ["rounds", "start", "cat", "hops"],
    set: { ...BASE, mode: "opinions", picked: 0 },
  },
  {
    id: "smooth",
    title: "Talking too long",
    face: "puzzled",
    say: "What if the cats never stop talking? Every round pulls each cat's number toward its friends'. Keep going and they all end up with the same opinion, an average in which cats with more friends count a little more. Nobody's own view survives. Researchers call this over-smoothing.",
    task: "Press 10 rounds a few times and watch the spread (highest minus lowest). How many rounds until every cat is within 0.1 of every other?",
    show: ["rounds", "start", "cat", "smooth"],
    set: { ...BASE, mode: "opinions", picked: 0 },
  },
  {
    id: "edit",
    title: "Change the friendships",
    face: "blep",
    say: "The friendships decide who hears whom, and how fast. Switch on Change friendships, then tap two cats: if they're friends you cut them apart, and if they aren't you make them friends. Changing a friendship starts the rounds over. If a friendship you cut has a way around it, my news still gets everywhere.",
    task: "Switch on Change friendships and cut me apart from Pepper (tap me, then Pepper). Run the rounds: does Pip still hear? Is it any slower? Then put the friendships back.",
    show: ["rounds", "hops", "start", "cat", "edit"],
    set: { ...BASE, hops: true },
  },
  {
    id: "jobs",
    title: "Your turn: three jobs",
    face: "happy",
    say: "From here on, your finds count. Fastest gossip: my news needed 7 rounds to reach everyone, so find the cat whose news gets to every cat fastest. Matchmaker: add one new friendship so my news reaches everyone in 4 rounds or fewer. Two camps: cut just one friendship so the cats can never all agree, then keep them talking until each group settles.",
    task: "Use the tags (friendships away) to plan before you press. The tracker under the map ticks each job.",
    show: SHOW_ALL,
    set: { ...BASE },
  },
];
