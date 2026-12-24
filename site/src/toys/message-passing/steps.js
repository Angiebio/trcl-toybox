// steps.js · the guided tour of Toy 10.1, "Who Knows Whom", as data.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//   v0.2 (reviews/message-passing-v1/): 100 is a marker, not a pile to share out; weights, not shares;
//   three layers can reach at most three friendships, for layers that listen only to friends;
//   over-smoothing is losing the differences, not losing the opinions; step 5 lands on round 25.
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
    say: "Each head is a cat and each line is a friendship. I just found out the treat drawer is open! My number, 100, is only a marker for the news; everyone else starts at 0. Every round, all at the same moment, each cat takes the average of its own number and its friends' numbers. Nobody gives anything away, they only average, so any cat whose number isn't 0 has heard.",
    task: "Press One round. Who has heard? Why did my 100 drop?",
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
    task: "Press One round, then check how Pepper's average was worked out, in the panel below. Tap other cats to see theirs.",
    show: ["rounds", "start", "cat"],
    set: { ...BASE, mode: "opinions", picked: 2 },
  },
  {
    id: "reach",
    title: "Where a number comes from",
    face: "amazed",
    say: "After two rounds, my number mixes in a little of every cat within two friendships, because my friends had already heard from theirs. The rings show whose starting opinions are in my number now. It's a weighted average, and some count more than others. In a graph neural network whose layers each listen only to friends, one round is one layer, so 3 layers can draw on cats at most 3 friendships away.",
    task: "Press One round three times and watch the rings grow around me. After three rounds, whose starting opinion has the biggest weight in my average? (I guessed mine.)",
    show: ["rounds", "start", "cat", "hops"],
    set: { ...BASE, mode: "opinions", picked: 0 },
  },
  {
    id: "smooth",
    title: "Talking too long",
    face: "puzzled",
    say: "What if the cats never stop talking? Every round pulls each cat's number toward its friends'. Keep going and they all end up with the same number, an average in which cats with more friends count a little more. Every starting opinion still counts toward it, but soon you can't tell the cats apart by their numbers. In a graph neural network, washing out the differences between members like this is called over-smoothing, and stacking too many rounds (layers) invites it.",
    task: "Press 10 rounds twice, then One round at a time. In which round does the spread (highest minus lowest) first drop below 0.1?",
    show: ["rounds", "start", "cat", "smooth"],
    set: { ...BASE, mode: "opinions", picked: 0 },
  },
  {
    id: "edit",
    title: "Change the friendships",
    face: "blep",
    say: "The friendships decide who hears whom, and how fast. Under the map, switch on Change friendships, then tap two cats: if they're friends you cut them apart, and if they aren't you make them friends. Changing a friendship starts the rounds over. If a friendship you cut has a way around it, my news still gets everywhere.",
    task: "Switch on Change friendships (under the map) and cut me apart from Pepper: tap me, then Pepper. Run the rounds. Does Pip still hear? Any later than round 7? Then put the friendships back.",
    show: ["rounds", "hops", "start", "cat", "edit"],
    set: { ...BASE, hops: true },
  },
  {
    id: "jobs",
    title: "Your turn: three jobs",
    face: "happy",
    say: "From here on, your finds count. Fastest gossip: my news needed 7 rounds to reach everyone, so find the cat whose news gets to every cat fastest. Matchmaker: add one new friendship so my news reaches everyone in 4 rounds or fewer. Two camps: cut just one friendship so the cats split into two groups that can't hear each other, then keep them talking until each group settles on its own number.",
    task: "Use the tags (friendships away) to plan before you press. The tracker under the map ticks each job.",
    show: SHOW_ALL,
    set: { ...BASE },
  },
];
