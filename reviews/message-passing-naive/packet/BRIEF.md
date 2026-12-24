You are reviewing an interactive teaching toy before it goes public. Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.

You get: the page's visible text; the toy's guide for AI helpers, which holds every step of its
guided tour (only one shows at a time), its little world, the exact JavaScript it runs and its
science notes; and four screenshots (the first screen, a mid-tour step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what an output score means;
   what the picture shows versus what the math does; analogies that break; history).
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
All toys › Chapter 10: Networks of friends

Toy 10.1 · about 15 minutes · Aggarwal §10.3, 10.3.1

Who Knows Whom

Your goal: find out how many rounds it takes Siggy's news to reach all 12 cats, then find ways to make it faster.

Every cat listens to its friends, round after round, and takes the average. You'll see why each round reaches one friendship further, and why talking too long washes everyone's numbers into one.

Start
Playing together? One of you guesses who'll hear next; the other presses One round.

In the textbook: message passing, the engine inside most graph neural networks · neighborhood aggregation · over-smoothing

ONE FRIENDSHIP A ROUND
round 0
round 1
round 2
THEN MAKE IT FASTER
a new friendship
100
0
0
1
0
1
0
1
0
2
0
3
0
4
0
4
0
5
0
5
0
6
0
7
Siggy
Mochi
Pepper
Biscuit
Luna
Tofu
Nori
Olive
June
Waffle
Clove
Pip

Round 0
1 of 12 have heard

One round
10 rounds
50 rounds
Back to round 0
Change friendships
Put them back

fill: its number
ring:
has heard Siggy's news
2
tag: friendships from
Siggy
green: new friendship · orange dots: cut
green: the news cat

Fig. 1. Twelve cats and their friendships. Each round, every cat takes the average of its own number and its friends' numbers, all at once. The printed number is the cat's number; “<.01” means above 0 but under 0.01.

Step 6 of 7 · Siggy says

Change the friendships

The friendships decide who hears whom, and how fast. Under the map, switch on Change friendships, then tap two cats: if they're friends you cut them apart, and if they aren't you make them friends. Changing a friendship starts the rounds over. If a friendship you cut has a way around it, my news still gets everywhere.

Switch on Change friendships (under the map) and cut me apart from Pepper: tap me, then Pepper. Run the rounds. Does Pip still hear? Any later than round 7? Then put the friendships back.

Back
Skip to free play
Next
THE STARTING NUMBERS · changing them starts over
News from one cat
Everyone's opinions

The news starts at Siggy with 100; everyone else has 0. To start it somewhere else, tap a cat, then Start the news at in its panel.

RINGS OF FRIENDS

Show how many friendships away each cat is

ONE CAT UP CLOSE · tap a cat to pick it

Siggy, 3 friends: Mochi, Pepper and Biscuit. Its number: 100.00 after round 0.

Its last round:

Press One round to see how its average is worked out.

Round 0: Siggy's number is only its own starting number.

The weight each cat's starting number has in the picked cat's number now
STARTING NUMBER OF	FRIENDSHIPS AWAY	WEIGHT
Siggy (itself)	0	1.00

The other 11: weight 0, not heard from (yet).

Start the news at Siggy
CHANGE THE FRIENDSHIPS · changing one starts over

Switch on Change friendships under the map, then tap two cats: friends get cut apart, and strangers become friends.

The friendships are as they were.

Each cat counts its own number too

THE FRIENDSHIPS, IN WORDS
Read the map as a list
Siggy: Mochi, Pepper and Biscuit
Mochi: Siggy and Pepper
Pepper: Siggy, Mochi, Biscuit and Luna
Biscuit: Siggy, Pepper and Luna
Luna: Pepper, Biscuit and Tofu
Tofu: Luna, Nori and Olive
Nori: Tofu, Olive and Waffle
Olive: Tofu, Nori and June
June: Olive and Waffle
Waffle: Nori, June and Clove
Clove: Waffle and Pip
Pip: Clove

Start the tour again

Try this

Three jobs for a gossip network.

Each job checks itself as you play. The tour is practice; jobs count from its last step on, or in free play, and stay ticked.

1

Fastest gossip

Start the news at a cat whose news reaches every cat in the fewest rounds, and run it until everyone has heard (friendships as they were).

·

2

Matchmaker

Add one new friendship so that Siggy's news reaches every cat in 4 rounds or fewer, and run it until everyone has heard.

·

3

Two camps

Cut just one friendship so the cats split into two groups that can't hear each other, then keep them talking until each group settles on its own number (every cat in a group within 0.01 of the others; 50 rounds at a time helps).

·

0 of 3 jobs done so far.

More to try
Get Siggy's news to every cat in 3 rounds with one new friendship. We tried all 50 friendships that aren't there yet: exactly 1 does it.
Three cats tie for slowest gossip, needing 7 rounds to reach everyone. Which three? Why those?
Start the news at Pepper and press 50 rounds a few times. Where does everyone settle? Now start it at Pip. Why does Pip's news settle at less than half of Pepper's?
Cut Waffle and Clove apart, so Clove and Pip only have each other. Switch off “each cat counts its own number too” and play opinions. What do Clove and Pip do, round after round?
Two new friendships, and Siggy's news reaches every cat in 2 rounds? We tried all 1,225 pairs of new friendships: exactly 1 pair does it. Which?

What just happened

You ran message passing.

Each round, every cat heard its friends' numbers and took the average with its own, all at once. That's one round of message passing, the step at the heart of most graph neural networks: the numbers a cat hears are its messages, and combining them is its update. Because news crosses at most one friendship per round, k rounds reach exactly the cats within k friendships. That's why the middle of the web was the fastest gossip, and why one well-placed friendship cut Siggy's trip from 7 rounds to 4 or fewer. In a network whose layers each listen only to neighbors, 3 layers can draw on members at most 3 friendships away.

Then you kept talking, and every cat's number drifted to the same value: an average in which a cat with more friends counts a little more. Every starting opinion still counted, but you could no longer tell the cats apart. That washing-out of differences is over-smoothing, and it's one reason many graph networks stop after two or three rounds. Only a group with no friendship across to the rest kept its own number. Many graph neural networks carry several numbers per member and learn how to transform and combine them (Toy 10.2 adds weights). Your cats followed one fixed rule, and nothing was trained.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a cat	i	a node (vertex)
a friendship	(i, j)	an edge
who's friends with whom	A	the adjacency matrix
a cat's number	hi	a node feature (embedding)
its friends' numbers, heard	hj, j ∈ N(i)	messages from the neighborhood
averaging them with its own	(hi + Σ hj) / (di + 1)	aggregate and update (a mean, with a self-loop)
one round	k → k + 1	one layer (one message-passing step)
friendships away	hops	the k-hop neighborhood (receptive field)
counting itself	A + I	a self-loop
cats you can't tell apart		over-smoothing (differences washed out)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history behind them.

The rule, as a formula

Write the friendships as a grid A (Aij = 1 if cats i and j are friends), let di be cat i's number of friends, and put the numbers in a column h. One round is

hi ← (hi + Σj ∈ N(i) hj) / (di + 1), that is, h ← (D + I)−1(A + I) h

where D holds the friend counts on its diagonal and I is the identity (the “counting itself” part, a self-loop on every cat). Switch counting off and each cat averages its friends only, h ← D−1A h (a cat with no friends keeps its number). Thomas Kipf and Max Welling's graph convolutional network (2017) adds the same self-loops, A + I, but divides each connection, the self-loop included, by √((di + 1)(dj + 1)), and then multiplies by weights it learns. GraphSAGE's “convolutional” variant (William Hamilton, Rex Ying and Jure Leskovec, 2017) averages a node with its neighbors much as we do. Most graph neural networks carry several numbers per node and learn how to transform and combine them; many also put a bend (a nonlinearity) in each round. Toy 10.2 adds the weights.

Aggarwal sets out this general framework in §10.3, with the neighborhood function in §10.3.1. In Justin Gilmer and colleagues' words (2017), each round has “message functions” and “vertex update functions”, and a hidden state at each node “updated based on messages”.

Why rounds are hops, exactly

A cat's new number uses only its own and its friends' old numbers, so in one round information can cross one friendship and no more. After k rounds a cat's number depends only on cats within k friendships. Keyulu Xu and colleagues (2019): “After k iterations of aggregation, a node is represented by its transformed feature vector, which captures the structural information within the node's k-hop neighborhood.” Kipf and Welling put it for their layers: a model with K layers depends on the “Kth-order neighborhood”. That's an upper limit for layers that each listen only to immediate neighbors; a network can still learn to ignore what reaches it, and some designs reach farther in one step.

Here it works the other way too: every number is non-negative and every cat counts itself, so once a cat has heard, its number never drops back to 0. Our tests check, for every one of the 12 starting cats and every round, that the cats whose number isn't 0 are exactly the cats within that many friendships. After k rounds a cat's number is a weighted average of the starting numbers, and within reach doesn't mean equal weight: after three rounds, Pepper's start has weight 0.25 in Siggy's number, her own 0.23, Tofu's 0.03. A weight is influence (how much Siggy's number rises if that start rises by 1); what a start adds right now is weight × start, and with opinion set 1 Siggy's own start (9) adds a hair more than Pepper's (8).

Over-smoothing, and when it happens

Keep averaging, each cat counting itself, on a group joined by friendships, and every number ends at the same value, though every starting number still counts toward it: the starting numbers averaged with each cat counted once for itself and once per friend (Σ(di + 1)hi / Σ(dj + 1)). It's the same fact as a random walk settling into its long-run pattern (David Levin, Yuval Peres and Elizabeth Wilmer's textbook proves it as a convergence theorem). On opinion set 1 the cats head for 4.98 while the plain average is 4.83; every cat is within 0.1 of every other from round 25, and within 0.01 from round 77.

The conditions matter. Groups with no friendship between them settle separately (your two camps). Without counting itself, a group that splits into two sides with friendships only across (two cats who have only each other, say) can swap numbers forever: try it in More to try. In 2018 Qimai Li, Zhichao Han and Xiao-Ming Wu showed that “the graph convolution of the GCN model is actually a special form of Laplacian smoothing, which is the key reason why GCNs work, but it also brings potential concerns of over-smoothing with many convolutional layers.” Their proof is for the smoothing step on its own, with no learned weights or bends in between, on graphs with no two-sided group of that kind (self-loops rule those out). Kenta Oono and Taiji Suzuki (2020) extended it to networks with weights and ReLU, when the weights are small enough. So deep graph networks can over-smooth; how fast depends on the graph and the weights. Kipf and Welling found two or three layers worked best on the citation networks they tested, GraphSAGE's authors used two, and a 2023 survey by T. Konstantin Rusch, Michael Bronstein and Siddhartha Mishra calls fixing over-smoothing “necessary but not sufficient” for building deep ones.

Message passing and attention

In attention (Toys 12.1 and 12.2), each word works out for itself how much to take from every other word. Here the friendships fix the weights: in one round a cat gives equal weight to itself and each friend, and none to anyone else. Graph attention networks (Petar Veličković and colleagues, 2018) mix the two, letting each node learn how much each neighbor counts. Aggarwal covers them in §12.2.8.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Chapter 10, Graph Neural Networks (new in this edition): §10.3 The General Framework (pp. 364–368), §10.3.1 The Neighborhood Function.
Thomas N. Kipf and Max Welling, “Semi-supervised classification with graph convolutional networks,” ICLR 2017, arXiv:1609.02907.
Qimai Li, Zhichao Han and Xiao-Ming Wu, “Deeper insights into graph convolutional networks for semi-supervised learning,” AAAI 2018, doi:10.1609/aaai.v32i1.11604.
Kenta Oono and Taiji Suzuki, “Graph neural networks exponentially lose expressive power for node classification,” ICLR 2020, arXiv:1905.10947.
Keyulu Xu, Weihua Hu, Jure Leskovec and Stefanie Jegelka, “How powerful are graph neural networks?,” ICLR 2019, arXiv:1810.00826.
William L. Hamilton, Rex Ying and Jure Leskovec, “Inductive representation learning on large graphs” (GraphSAGE), NeurIPS 2017, arXiv:1706.02216.
Petar Veličković, Guillem Cucurull, Arantxa Casanova, Adriana Romero, Pietro Liò and Yoshua Bengio, “Graph attention networks,” ICLR 2018, arXiv:1710.10903.
Justin Gilmer, Samuel S. Schoenholz, Patrick F. Riley, Oriol Vinyals and George E. Dahl, “Neural message passing for quantum chemistry,” ICML 2017, PMLR 70:1263–1272.
T. Konstantin Rusch, Michael M. Bronstein and Siddhartha Mishra, “A survey on oversmoothing in graph neural networks” (2023), arXiv:2303.10993.
David A. Levin and Yuval Peres, with Elizabeth L. Wilmer, Markov Chains and Mixing Times, 2nd ed. (AMS, 2017), free author copy, Theorem 4.9.

Peek at the code

Message passing, in 75 lines.

This is the exact code the toy runs, with no machine-learning library. The map, the rings and the tags use breadth-first search from the graphnet widget's graph.js. You don't need it to play.

Show the code
// listen.js · message passing, the way Toy 10.1 does it.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each cat holds a number. In one round every cat hears its
// friends' numbers (the messages) and takes the average of
// those and its own (the update). All cats do it at once,
// from the numbers they had before the round began.
//
// `friends[i]` lists cat i's friends by number.

/** One round: every cat's new number is the average of its own
 *  number and its friends' numbers. With countSelf off, a cat
 *  averages only its friends' numbers. */
export function oneRound(nums, friends, countSelf = true) {
  return nums.map((own, i) => {
    const heard = friends[i].map((j) => nums[j]);
    const all = countSelf ? [own, ...heard] : heard;
    // no friends, and not counting itself: nothing to hear,
    // so it keeps its own number
    if (all.length === 0) return own;
    return all.reduce((s, v) => s + v, 0) / all.length;
  });
}

/** Run k rounds; returns every round's numbers, round 0 first. */
export function runRounds(nums, friends, k, countSelf = true) {
  const out = [nums];
  for (let r = 0; r < k; r++) {
    out.push(oneRound(out[out.length - 1], friends, countSelf));
  }
  return out;
}

/** Whose starting numbers are in cat i's number after k rounds.
 *  Counting itself, that's every cat within k friendships. Not
 *  counting itself, a cat hears only from cats exactly one step
 *  further on each round, so it can lose touch with some. */
export function heardFrom(friends, i, k, countSelf = true) {
  let reached = new Set([i]);
  for (let r = 0; r < k; r++) {
    const next = new Set();
    for (const c of reached) {
      // the same rule as oneRound: itself (if counted), its
      // friends, or, with neither, its own number again
      if (countSelf || friends[c].length === 0) next.add(c);
      for (const f of friends[c]) next.add(f);
    }
    reached = next;
  }
  return [...reached].sort((a, b) => a - b);
}

/** The weight each cat's starting number has in cat i's number
 *  after k rounds (cat i's number is a weighted average of the
 *  starts). Start cat j alone at 1 and everyone else at 0:
 *  whatever cat i ends up with is j's weight. */
export function shares(friends, i, k, countSelf = true) {
  return friends.map((_, j) => {
    const start = friends.map((__, c) => (c === j ? 1 : 0));
    return runRounds(start, friends, k, countSelf)[k][i];
  });
}

/** Where a connected group ends up after many rounds (counting
 *  itself): the average of its starting numbers, each cat
 *  counted once for itself and once per friend. */
export function settlesAt(nums, friends, group) {
  let top = 0, bottom = 0;
  for (const c of group) {
    const weight = friends[c].length + 1;
    top += weight * nums[c];
    bottom += weight;
  }
  return top / bottom;
}

Fig. 2. listen.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1974

A committee that talks until it agrees.

Decades before graph neural networks, the statistician Morris DeGroot asked how a group of people could reach agreement. His 1974 paper, “Reaching a Consensus,” imagines “a group of individuals who must act together as a team or committee,” each with an opinion of their own, and its summary promises “a model ... which describes how the group might reach agreement ... by pooling their individual opinions.”

Later writers describe his model as each member replacing their opinion, again and again, with a weighted average of the group's opinions, which can include their own: very nearly what your cats did. In a committee, agreeing is the goal. In a graph neural network, where each member's own number is the thing worth keeping, the same pull toward agreement is the problem called over-smoothing.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/message-passing/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 9.5
What the Filters Saw
Next · Toy 10.2 →
Neighborhood Watch

Chapter 10 · Graph Neural Networks

10.1
Who Knows Whom
you're here
10.2
Neighborhood Watch

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Who Knows Whom · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/message-passing/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 10.1, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/message-passing (MIT).

## The learner's goal

Find out how many rounds it takes Siggy's news to reach all 12 cats, then find ways to make it faster. Each round, every cat's new number is the average of its own number and its friends' numbers. The challenge has three jobs: Fastest gossip (start the news at a cat whose news reaches every cat in the fewest rounds, and run it until everyone has heard (friendships as they were)); Matchmaker (add one new friendship so that Siggy's news reaches every cat in 4 rounds or fewer, and run it until everyone has heard); Two camps (cut just one friendship so the cats split into two groups that can't hear each other, then keep them talking until each group settles on its own number (every cat in a group within 0.01 of the others; 50 rounds at a time helps)).

## How to help

- Ask before telling: "which cats are one friendship away? two?" Counting rings by hand (breadth-first) is the whole skill, and the toy's "show friendships away" tags check it.
- Don't hand over answers unless they ask outright. Fastest gossip: the cats whose news reaches everyone in 4 rounds are Tofu, Nori, Olive (Siggy's news needs 7). Matchmaker: 11 of the 50 possible new friendships get Siggy's news everywhere in 4 rounds or fewer; exactly 1 gets it there in 3 (Siggy–Waffle), and exactly 1 of the 1,225 pairs of new friendships gets it there in 2 (Siggy–Olive and Siggy–Clove). Two camps: the friendships whose loss splits the web are Luna–Tofu, Waffle–Clove, Clove–Pip.
- Jobs count only in the tour's last step or in free play, from the learner's own moves, and stay ticked. Changing a friendship, the starting numbers or the rule starts the rounds over.
- Keep the claims modest. Each cat has one number and the rule is a plain average; nothing is trained. Many graph neural networks carry several numbers per node and learn how to transform and combine them (Toy 10.2 adds weights). "Rounds are hops" is exact here: a round carries a number at most one friendship, so k rounds reach at most k friendships, and with cats counting themselves exactly the cats within k. For GNNs whose layers each use only immediate neighbors, k layers can draw on at most k hops; other designs can reach farther.
- On over-smoothing: plain averaging with each cat counting itself, on a connected group, always ends with everyone equal (an average weighted by friends + 1). Li, Han & Wu (2018) proved this for the bare smoothing step and named the risk; with learned weights and nonlinearities between rounds it depends on the weights (Oono & Suzuki 2020). Don't say "GNNs can't go deep".
- Message passing and attention are cousins: in attention each word computes how much to take from each other word; here the friendships fix the weights.
- The panel's weights are influence, not contribution: after k rounds a cat's number is a weighted average of the starting numbers, and a weight says how much the number rises if that start rises by 1. What a cat adds right now is weight × start (after 3 rounds of opinion set 1, Pepper has the biggest weight in Siggy's number, 0.25 to her own 0.23, but Siggy's own start adds a hair more: 2.0275 to Pepper's 2.0272).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.

## What the toy shows

Each cat listens to its friends: message passing on a small graph, one round at a time.

### The guided tour (what Siggy says, step by step)

1. **Siggy has news.** Each head is a cat and each line is a friendship. I just found out the treat drawer is open! My number, 100, is only a marker for the news; everyone else starts at 0. Every round, all at the same moment, each cat takes the average of its own number and its friends' numbers. Nobody gives anything away, they only average, so any cat whose number isn't 0 has heard.
   *Try it:* Press One round. Who has heard? Why did my 100 drop?
2. **Rounds are hops.** Each round, my news goes exactly one friendship further. After two rounds my friends' friends have it, after three rounds theirs. The little tags count how many friendships away from me each cat is. After k rounds, every cat within k friendships has heard, and nobody farther.
   *Try it:* Before each press, guess who'll hear next. How many rounds until Pip, way out at the end, hears?
3. **Everyone talks at once.** Now every cat starts with its own opinion of the new cat tree, from 0 (hate it) to 10 (love it). A round works the same way: each cat hears its friends' opinions and averages them with its own. In a graph neural network, the numbers a cat hears are its messages, and averaging them with its own is the update. That's message passing.
   *Try it:* Press One round, then check how Pepper's average was worked out, in the panel below. Tap other cats to see theirs.
4. **Where a number comes from.** After two rounds, my number mixes in a little of every cat within two friendships, because my friends had already heard from theirs. The rings show whose starting opinions are in my number now. It's a weighted average, and some count more than others. In a graph neural network whose layers each listen only to friends, one round is one layer, so 3 layers can draw on cats at most 3 friendships away.
   *Try it:* Press One round three times and watch the rings grow around me. After three rounds, whose starting opinion has the biggest weight in my average? (I guessed mine.)
5. **Talking too long.** What if the cats never stop talking? Every round pulls each cat's number toward its friends'. Keep going and they all end up with the same number, an average in which cats with more friends count a little more. Every starting opinion still counts toward it, but soon you can't tell the cats apart by their numbers. In a graph neural network, washing out the differences between members like this is called over-smoothing, and stacking too many rounds (layers) invites it.
   *Try it:* Press 10 rounds twice, then One round at a time. In which round does the spread (highest minus lowest) first drop below 0.1?
6. **Change the friendships.** The friendships decide who hears whom, and how fast. Under the map, switch on Change friendships, then tap two cats: if they're friends you cut them apart, and if they aren't you make them friends. Changing a friendship starts the rounds over. If a friendship you cut has a way around it, my news still gets everywhere.
   *Try it:* Switch on Change friendships (under the map) and cut me apart from Pepper: tap me, then Pepper. Run the rounds. Does Pip still hear? Any later than round 7? Then put the friendships back.
7. **Your turn: three jobs.** From here on, your finds count. Fastest gossip: my news needed 7 rounds to reach everyone, so find the cat whose news gets to every cat fastest. Matchmaker: add one new friendship so my news reaches everyone in 4 rounds or fewer. Two camps: cut just one friendship so the cats split into two groups that can't hear each other, then keep them talking until each group settles on its own number.
   *Try it:* Use the tags (friendships away) to plan before you press. The tracker under the map ticks each job.

### The world

Twelve cats: Siggy (friends: Mochi, Pepper, Biscuit); Mochi (friends: Siggy, Pepper); Pepper (friends: Siggy, Mochi, Biscuit, Luna); Biscuit (friends: Siggy, Pepper, Luna); Luna (friends: Pepper, Biscuit, Tofu); Tofu (friends: Luna, Nori, Olive); Nori (friends: Tofu, Olive, Waffle); Olive (friends: Tofu, Nori, June); June (friends: Olive, Waffle); Waffle (friends: Nori, June, Clove); Clove (friends: Waffle, Pip); Pip (friends: Clove). 16 friendships. Two friend groups are joined by Luna–Tofu, with a tail out to Clove and Pip. Siggy's news: Siggy starts at 100, everyone else at 0; a cat whose number isn't 0 has heard (with cats counting their own numbers). Opinions: a whole number from 0 to 10 per cat, seeded (opinion set no. 1 is 9, 1, 8, 4, 1, 5, 7, 2, 8, 3, 8, 2 in the order above; New opinions moves to set 2, 3, ...). The learner can change one cat's starting opinion, start the news at any cat, run 1, 10 or 50 rounds, switch on "Change friendships" (tap two cats to join or cut them), switch off "each cat counts its own number too", and show friendships away (tags). Every tour step starts at round 0 with the friendships as they were; no step's preset does a job.

### What the glow means

Each cat's head fills from the bottom with its number (100 is full for the news, 10 for opinions), and the number is printed inside ("<.01" means above 0 but under 0.01). An orange ring: in news mode, the cat has heard (the news reached it at some round); with opinions, its starting number has a weight above 0 in the picked cat's number now, under the rule in use. Small round tags count friendships away from the news cat (or the picked cat). Little dots run along the friendships when a round is played, unless the reader prefers reduced motion; the numbers and the round counter carry the same information.

## The code the toy runs (exactly)

```js
// listen.js · message passing, the way Toy 10.1 does it.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each cat holds a number. In one round every cat hears its
// friends' numbers (the messages) and takes the average of
// those and its own (the update). All cats do it at once,
// from the numbers they had before the round began.
//
// `friends[i]` lists cat i's friends by number.

/** One round: every cat's new number is the average of its own
 *  number and its friends' numbers. With countSelf off, a cat
 *  averages only its friends' numbers. */
export function oneRound(nums, friends, countSelf = true) {
  return nums.map((own, i) => {
    const heard = friends[i].map((j) => nums[j]);
    const all = countSelf ? [own, ...heard] : heard;
    // no friends, and not counting itself: nothing to hear,
    // so it keeps its own number
    if (all.length === 0) return own;
    return all.reduce((s, v) => s + v, 0) / all.length;
  });
}

/** Run k rounds; returns every round's numbers, round 0 first. */
export function runRounds(nums, friends, k, countSelf = true) {
  const out = [nums];
  for (let r = 0; r < k; r++) {
    out.push(oneRound(out[out.length - 1], friends, countSelf));
  }
  return out;
}

/** Whose starting numbers are in cat i's number after k rounds.
 *  Counting itself, that's every cat within k friendships. Not
 *  counting itself, a cat hears only from cats exactly one step
 *  further on each round, so it can lose touch with some. */
export function heardFrom(friends, i, k, countSelf = true) {
  let reached = new Set([i]);
  for (let r = 0; r < k; r++) {
    const next = new Set();
    for (const c of reached) {
      // the same rule as oneRound: itself (if counted), its
      // friends, or, with neither, its own number again
      if (countSelf || friends[c].length === 0) next.add(c);
      for (const f of friends[c]) next.add(f);
    }
    reached = next;
  }
  return [...reached].sort((a, b) => a - b);
}

/** The weight each cat's starting number has in cat i's number
 *  after k rounds (cat i's number is a weighted average of the
 *  starts). Start cat j alone at 1 and everyone else at 0:
 *  whatever cat i ends up with is j's weight. */
export function shares(friends, i, k, countSelf = true) {
  return friends.map((_, j) => {
    const start = friends.map((__, c) => (c === j ? 1 : 0));
    return runRounds(start, friends, k, countSelf)[k][i];
  });
}

/** Where a connected group ends up after many rounds (counting
 *  itself): the average of its starting numbers, each cat
 *  counted once for itself and once per friend. */
export function settlesAt(nums, friends, group) {
  let top = 0, bottom = 0;
  for (const c of group) {
    const weight = friends[c].length + 1;
    top += weight * nums[c];
    bottom += weight;
  }
  return top / bottom;
}
```

## The science, briefly

- The rule: h_i ← (h_i + Σ_{j∈N(i)} h_j) / (d_i + 1), i.e. h ← (D + I)^{-1}(A + I) h, with A the friendship (adjacency) matrix, D the diagonal of friend counts and I the identity ("counting itself" is the self-loop A + I that Kipf & Welling's GCN also uses, with each connection divided by √((d_i + 1)(d_j + 1)) instead). Without counting itself: average over friends only (h ← D^{-1}A h), and a cat with no friends keeps its number.
- Rounds are hops: after k rounds a node's number depends only on nodes within k edges. Xu et al. (2019): "After k iterations of aggregation, a node is represented by its transformed feature vector, which captures the structural information within the node's k-hop neighborhood." Kipf & Welling (2017): a GCN with K layers depends on "the Kth-order neighborhood". Checked exhaustively here for every start cat and every round.
- Over-smoothing: with self-loops on a connected graph, repeated averaging converges to Σ(d_i + 1)h_i(0) / Σ(d_j + 1) for every node (the random walk with self-loops is irreducible and aperiodic; Levin, Peres & Wilmer, Markov Chains and Mixing Times, Thm 4.9). Opinion set 1 settles at 4.977 (the plain mean is 4.833); every cat is within 0.1 of every other from round 25 and within 0.01 from round 77. Separate groups settle separately. Without self-loops a bipartite group (two cats who only have each other) can swap values forever.
- Li, Han & Wu (AAAI 2018): "the graph convolution of the GCN model is actually a special form of Laplacian smoothing, which is the key reason why GCNs work, but it also brings potential concerns of over-smoothing with many convolutional layers." Their theorem is for the smoothing operator alone (no weights, no nonlinearity) on graphs with no bipartite components; the limit is per connected component. Oono & Suzuki (ICLR 2020) extend it to ReLU GCNs whose weights are small enough. Kipf & Welling found 2- or 3-layer models best on their citation datasets.
- History: Gori, Monfardini & Scarselli (IJCNN 2005) and Scarselli et al. (IEEE TNN 2009) presented the "graph neural network" model, whose nodes exchange information until a stable equilibrium (a fixed point); today's networks run a fixed number of rounds. Gilmer et al. (ICML 2017) gathered many models under the name Message Passing Neural Networks. DeGroot (1974) modeled a committee "reaching a consensus" by pooling opinions.

## Sources

- Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§10.3 Graph Neural Networks: The General Framework, pp. 364–368; §10.3.1 The Neighborhood Function, p. 368).
- Kipf & Welling, Semi-Supervised Classification with Graph Convolutional Networks, ICLR 2017, arXiv:1609.02907.
- Li, Han & Wu, Deeper Insights into Graph Convolutional Networks for Semi-Supervised Learning, AAAI 2018, doi:10.1609/aaai.v32i1.11604 (arXiv:1801.07606).
- Oono & Suzuki, Graph Neural Networks Exponentially Lose Expressive Power for Node Classification, ICLR 2020, arXiv:1905.10947.
- Xu, Hu, Leskovec & Jegelka, How Powerful are Graph Neural Networks?, ICLR 2019, arXiv:1810.00826.
- Gilmer, Schoenholz, Riley, Vinyals & Dahl, Neural Message Passing for Quantum Chemistry, ICML 2017, PMLR 70:1263–1272.
- Scarselli, Gori, Tsoi, Hagenbuchner & Monfardini, The Graph Neural Network Model, IEEE Transactions on Neural Networks 20(1):61–80 (2009), doi:10.1109/TNN.2008.2005605.
- DeGroot, Reaching a Consensus, Journal of the American Statistical Association 69(345):118–121 (1974), doi:10.1080/01621459.1974.10480137.
- Levin & Peres (with Wilmer), Markov Chains and Mixing Times, 2nd ed., AMS 2017, https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-10.1-10.2-facts.md

