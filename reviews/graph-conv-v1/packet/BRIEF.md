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

Toy 10.2 · Aggarwal §10.3.2–10.3.3

Neighborhood Watch

Your goal: reveal which club just two members of a real karate club joined, and let their friendships guess the other 32: get as many right as you can.

Underneath is a graph convolution, the layer inside graph convolutional networks and GraphSAGE: each member's new score mixes its own with its friends', and the big question is how much each friend should count. You'll see how far two clues travel, and why a popular member can drown everyone out.

Start
Playing together? One of you picks the two clues; the other guesses how many will come out right before pressing.

TWO CLUES
EVERYONE GUESSED
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
Mr. Hi
John A.

Round 0
0 of 32 right · 32 not reached

One round
10 rounds
Back one
Back to round 0
Our guesses
The real clubs

purple: Mr. Hi's club
orange: the officers' club
green outline: revealed
dashed: not reached
✗ wrong · = tie

Fig. 1. Zachary's karate club, 34 members and 78 friendships (a line: two members spent time together outside the club). Positions come from a spring layout and mean nothing; the lines are the data.

Step 6 of 7 · Siggy says

Talking too long, again

Toy 10.1's over-smoothing is here too. With Mr. Hi and John A. revealed and averaging, the guesses are great by round 2. Keep going and every score drifts toward the same weighted average, until a whole club gets the wrong guess. More rounds aren't always better.

Press 10 rounds until round 80, watching the count of right guesses. When does it start to slip?

Back
Skip to free play
Next
THE TWO CLUES · one member from each club
Mr. Hi's club
Mr. Hi
member 2
member 3
member 4
member 5
member 6
member 7
member 8
member 9
member 11
member 12
member 13
member 14
member 17
member 18
member 20
member 22
The officers' club
member 10
member 15
member 16
member 19
member 21
member 23
member 24
member 25
member 26
member 27
member 28
member 29
member 30
member 31
member 32
member 33
John A.

The revealed member of Mr. Hi's club starts at +1, the officer at −1, and everyone else at 0.

HOW MUCH A FRIEND COUNTS
Add them up
Average (GraphSAGE)
Kipf & Welling's GCN
Own weight
1.0
Friends' weight
1.0

New score = own weight × its score + friends' weight × (the average of its friends' scores). GraphSAGE keeps these two weights apart.

THE CHECK · against the club each member joined

Start the tour again

Try this

Three jobs for two clues.

Each job checks itself as you play. The tour is practice; jobs count from its last step on, or in free play, and stay ticked.

1

Within earshot

Reveal two members, neither Mr. Hi nor John A., so that every member has heard from one of them by round 2.

·

2

Quiet the crowd

With Mr. Hi (member 1) and member 25 revealed, get at least 28 of the other 32 right.

·

3

Perfect score

Reveal any two members, one from each club, and get every one of the other 32 right.

·

0 of 3 jobs done so far.

More to try
Can any two clues, one from each club, keep somebody out of earshot after 3 rounds? We tried all 289 pairs: 40 reach everyone by round 2, the other 249 by round 3, and none take longer.
Reveal Mr. Hi and John A., switch to the GCN and press One round twice. Who's wrong now? Is it the same member as with adding up?
Set the friends' weight to 0. What happens, and why? Then set the own weight to 0 instead, with Average.
With the GCN, slide its one weight from 0.5 to 2. Do any guesses change? Why not? (With one number per member, one weight can only stretch every score.)
Find a pair where adding up beats the GCN. (They exist: normalizing isn't always better.)

What just happened

You ran a graph convolution.

Two members' clubs were your only clues. Each round, every member's new score mixed its own with its friends' scores, and its guess was the score's sign. Because each round crosses one friendship, the clues reached the whole club in two or three rounds. That mixing step is a graph convolution, the layer inside graph convolutional networks and GraphSAGE.

Then you changed how much each friend counts. Adding up lets a member with many friends pile up a big total, so the popular instructor's side swallowed most of the club. Averaging keeps totals the same size whatever a member's friend count, but every one of Mr. Hi's 16 friends still heard him at full strength. Kipf and Welling's scaling divides every message by both members' friend counts (square-rooted, each plus one), so a popular member's voice is turned down, and with members 1 and 25 revealed it got 30 of 32 right where the others couldn't pass 21. It isn't always better: across all 289 pairs of clues it won for 112, tied for 112 and lost for 65. A real network gives each member many numbers and learns its weights from the labeled members; you set the weights by hand.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a member's score	hi	a node's feature (one number here)
the two clues		labeled nodes (semi-supervised learning)
add them up	Σj hj	sum aggregation
average	(1/di) Σj hj	mean aggregation (GraphSAGE-mean)
own weight, friends' weight	Wself, Wneigh	GraphSAGE's weights (via concatenation)
turn down popular voices	D̃−1/2ÃD̃−1/2	symmetric normalization (the GCN's renormalization trick)
one round	h ← …	one layer
the guess	sign(hi)	a predicted class
the real clubs	yi	ground-truth labels

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history behind them.

The three rules, as formulas

With s the own weight, f the friends' weight, N(i) member i's friends and di how many:

add up: hi ← s·hi + f·Σj∈N(i) hj

 

average: hi ← s·hi + f·(1/di)·Σj∈N(i) hj

 

GCN: hi ← w·(hi/(di+1) + Σj∈N(i) hj/√((di+1)(dj+1)))

Kipf and Welling (2017) write the GCN layer as H(l+1) = σ(D̃−1/2ÃD̃−1/2H(l)W(l)), with Ã = A + I the friendships plus a self-loop on everyone and D̃ its friend counts (each plus one): our third line with one number per member and no σ. GraphSAGE (William Hamilton, Rex Ying and Jure Leskovec, 2017) takes the mean of the neighbors, sticks it beside the node's own vector, and multiplies by a weight matrix; multiplying a stuck-together pair by W is the same as one weight for the node and one for its neighbors (Hamilton's 2020 textbook writes it that way). Real GraphSAGE also applies a ReLU, scales each result to length 1, offered LSTM and pooling aggregators as well as the mean (those did best in its tests), and samples a fixed number of neighbors to stay fast on huge graphs: 25, then 10. Aggarwal covers graph convolution in §10.3.2 and GraphSAGE in §10.3.3.

Why turn popular voices down, and why not always

Add up, and a member's total grows with its friend count: here the biggest score went from 1 to 4,189 in five rounds with members 1 and 25 revealed. Hamilton's textbook says summing “can be unstable and highly sensitive to node degrees.” Kipf and Welling's paper gives a related reason for their scaling: without it, repeating the step “can therefore lead to numerical instabilities and exploding/vanishing gradients”. Averaging fixes the size, but divides by the listener's friends only; the GCN's square roots divide by both ends, so a message from someone with many friends counts for less.

But adding up isn't simply wrong. Keyulu Xu and colleagues (2019) showed that “sum captures the full multiset, mean captures the proportion/distribution of elements of a given type, and the max aggregator ignores multiplicities”: two friends saying 5 and three friends saying 5 average to the same 5, but add to different totals. Hamilton adds that normalization “can also lead to a loss of information.” In this toy, over every way to reveal one member of each club (the best dial setting within 12 rounds), the GCN did better than both adding up and averaging for 112 pairs, tied for 112 and did worse for 65. With members 1 and 25 revealed we tried every dial setting and every round up to 100: adding up never got past 20 right and averaging never past 21; the GCN reached 30 at rounds 4, 5, 6.

How far clues travel, and how long is too long

Each round crosses one friendship, so after k rounds only members within k friendships of a clue have heard (Toy 10.1). With members 1 and 34 revealed, round 1 left 3 members unreached and 4 tied (friends of both leaders, where +1 and −1 cancel); round 2 reached everyone. Over all 289 pairs of clues, 40 reach every member by round 2 and the rest by round 3. Of the 256 pairs without Mr. Hi or John A., 21 reach everyone by round 2.

Keep going and over-smoothing sets in: with members 1 and 34 revealed and averaging, the count of right guesses first slips at round 13, and from round 63 every member gets the same guess, the officers' club, so all 16 unrevealed members of Mr. Hi's club are wrong. Kipf and Welling found two or three layers best on the citation datasets they tested; GraphSAGE's authors used two.

How this differs from a real graph network

Each member here holds one number, the weights are dials you set, there's no bend (nonlinearity) between rounds, and nothing is trained. A real graph convolutional network gives each member many numbers (features: words in a paper, a molecule's atoms), learns its weight matrices from the labeled members, and predicts the rest. With one number and one weight, a GCN's weight can only stretch every score, so here it never changes a guess.

Kipf and Welling did try the karate club, differently. An untrained three-layer GCN with random weights placed the members in a pattern that resembled the club's communities; and trained with one labeled member in each of four communities, found by a clustering method rather than the real split, it learned to separate them. Our two-club challenge is this toy's own design, not their experiment.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §10.3.2 Graph Convolution Function (p. 368), §10.3.3 GraphSAGE (p. 369).
Thomas N. Kipf and Max Welling, “Semi-supervised classification with graph convolutional networks,” ICLR 2017, arXiv:1609.02907.
William L. Hamilton, Rex Ying and Jure Leskovec, “Inductive representation learning on large graphs,” NeurIPS 2017, arXiv:1706.02216.
William L. Hamilton, Graph Representation Learning (Morgan & Claypool, 2020; now Springer), doi:10.1007/978-3-031-01588-5, chapter 5.
Keyulu Xu, Weihua Hu, Jure Leskovec and Stefanie Jegelka, “How powerful are graph neural networks?,” ICLR 2019, arXiv:1810.00826.
Wayne W. Zachary, “An information flow model for conflict and fission in small groups,” Journal of Anthropological Research 33(4):452–473 (1977), doi:10.1086/jar.33.4.3629752. The data as used here: the standard 78-friendship version, as in NetworkX's karate_club_graph.

Peek at the code

Three ways to listen, in 62 lines.

This is the exact code the toy runs, with no machine-learning library. You don't need it to play.

Show the code
// conv.js · one round of graph convolution, three ways, as Toy 10.2 runs it.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each member holds one number, its score. In a round, each
// member's new score is its own score times a weight, plus
// each friend's score times a weight. The three ways differ
// only in those weights:
//   "sum"   own × self, plus each friend × friend
//   "mean"  own × self, plus each friend × friend ÷ (its
//           number of friends): GraphSAGE's mean, whose two
//           weights keep a member and its friends apart
//   "gcn"   Kipf & Welling: a member counts itself as one
//           more friend, and every message is divided by
//           √((friends + 1) × (sender's friends + 1)); one
//           weight (the friend dial) multiplies it all.
// `friends[i]` lists member i's friends by number.

/** How much member i's new score takes from its own score and
 *  from each friend's: { own, from: [[friend, weight], ...] } */
export function weightsFor(i, friends, opts) {
  const { how = "sum", self = 1, friend = 1 } = opts;
  const mine = friends[i], d = mine.length;
  if (how === "gcn") {
    const di = d + 1;
    return {
      own: friend / di,
      from: mine.map((j) => {
        const dj = friends[j].length + 1;
        return [j, friend / Math.sqrt(di * dj)];
      }),
    };
  }
  const each = how === "mean" ? (d ? friend / d : 0) : friend;
  return { own: self, from: mine.map((j) => [j, each]) };
}

/** One round for everyone at once, from the old scores. */
export function oneLayer(h, friends, opts) {
  return h.map((own, i) => {
    const w = weightsFor(i, friends, opts);
    let s = w.own * own;
    for (const [j, c] of w.from) s += c * h[j];
    return s;
  });
}

/** k rounds; every round's scores, round 0 first. */
export function runLayers(h0, friends, k, opts) {
  const out = [h0];
  for (let r = 0; r < k; r++) {
    out.push(oneLayer(out[out.length - 1], friends, opts));
  }
  return out;
}

/** A score's guess: + is one side, − the other. A score that
 *  is 0, or tiny next to the biggest score (`tie` times it),
 *  is no guess at all. */
export function guessOf(v, biggest, tie = 1e-9) {
  if (v === 0 || Math.abs(v) <= tie * biggest) return null;
  return v > 0 ? "hi" : "off";
}

Fig. 2. conv.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1977

The most famous karate club in science.

From 1970 to 1972 the anthropologist Wayne Zachary watched a university karate club. He recorded which members spent time together outside the club, and over those years a dispute between the part-time instructor and the club's president, over the price of lessons, split the club in two. In his 1977 paper he called them “Mr. Hi” and “John A.”; everyone else is a number.

Zachary modeled the split as information flowing along friendships, and by later accounts his model put every member but one on the side they joined. The odd one out was member 9, who had leaned toward John A.'s side but joined Mr. Hi's club. His 34 members and 78 friendships became network science's favorite test: since 2013, the first speaker at a network-science conference to use the karate club as an example can be inducted into the “Zachary Karate Club Club”, and handed its trophy by the last holder.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/graph-conv/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 10 · Graph Neural Networks

10.1
Who Knows Whom
coming
10.2
Neighborhood Watch
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Neighborhood Watch · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/graph-conv/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 10.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/graph-conv (MIT).

## The learner's goal

Reveal which club just two members of a real karate club joined, and let their friendships guess the other 32: get as many right as you can. The revealed member of Mr. Hi's club starts at +1, the revealed officer at −1, everyone else at 0; each round, every member's new score mixes its own with its friends' (added up, averaged as in GraphSAGE, or scaled as in Kipf & Welling's GCN), and its guess is the score's sign. The challenge has three jobs: Within earshot (reveal two members, neither Mr. Hi nor John A., so that every member has heard from one of them by round 2); Quiet the crowd (with Mr. Hi (member 1) and member 25 revealed, get at least 28 of the other 32 right); Perfect score (reveal any two members, one from each club, and get every one of the other 32 right).

## How to help

- Ask before telling: "who is Mr. Hi's message reaching that member 25's isn't?" The panel's table shows exactly how much each friend's score counts for the picked member, under each rule.
- Don't hand over answers unless they ask outright. Quiet the crowd: with members 1 and 25 revealed, adding up never gets past 20 of 32 and averaging never past 21, over every dial setting and every round up to 100; the GCN reaches 30, at rounds 4, 5, 6. Within earshot: 21 of the 256 non-leader pairs reach everyone by round 2 (5–24, 5–28, 5–29, 5–32, 5–33, 6–24, 6–28, 6–29, 6–32, 6–33, 7–24, 7–28, 7–29, 7–32, 7–33, 11–24, 11–28, 11–29, 11–32, 11–33, 17–32); the hard corner is member 17. Perfect score: 72 of the 289 pairs can get all 32 right within 12 rounds with some setting (for example members 4 and 24, with any of the three rules).
- Jobs count only in the tour's last step or in free play, from the learner's own moves, and stay ticked.
- Keep the claims modest. Each member holds one number, the weights are dials set by hand, there's no nonlinearity and nothing is trained; a real GCN or GraphSAGE gives each member many numbers (features) and learns its weights from the labeled members. GraphSAGE also concatenates (equivalent to two weights), applies a ReLU, normalizes each embedding to unit length and samples a fixed number of neighbors (25, then 10, in its experiments).
- Normalizing isn't simply better. Across all 289 ways to reveal one member of each club (best dial setting within 12 rounds), the GCN beat both adding up and averaging for 112 pairs, tied for 112 and did worse for 65. Xu et al. (2019): sum can tell neighborhoods apart that mean and max can't. Hamilton (2020): normalization "can also lead to a loss of information".
- Zachary's club: 34 members, 78 friendships in the standard version, observed 1970 to 1972; the club split after a dispute between the instructor ("Mr. Hi", a pseudonym) and the president ("John A."). The labels are the club each member joined after the split. Kipf & Welling's own karate demo used four communities from a clustering method, not this split, and one labeled node per community; this two-club challenge is the toy's own design.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.

## What the toy shows

Graph convolution and GraphSAGE: how far can news travel, and how much should it count?

### The guided tour (what Siggy says, step by step)

1. **Two clues, 32 guesses.** This is a real friendship map: a university karate club that the anthropologist Wayne Zachary watched from 1970 to 1972. A line means two members spent time together outside the club. The club split in two after a dispute between the instructor, Mr. Hi (member 1), and the president, John A. (member 34): Zachary's made-up names for them. I'll reveal which side just those two took: Mr. Hi scores +1, John A. −1, everyone else 0. Each round, every member adds its friends' scores to its own.
   *Try it:* Press One round. Who gets a guess? (Purple means a guess of Mr. Hi's club, orange the officers' club.)
2. **How far do two clues travel?** Rounds are hops again: after one round only the leaders' friends have heard, and after two rounds every member is within two friendships of Mr. Hi or John A., so everyone has a guess. Zachary recorded which club each member really joined, so we can check every guess. A ✗ marks a wrong one.
   *Try it:* Press One round twice. How many of the 32 are right? Then switch the map to The real clubs and compare.
3. **One loud voice.** Now reveal member 25 for the officers instead of John A. Member 25 has 3 friends; Mr. Hi has 16. Adding up lets the popular member's side swallow the club: his +1 reaches 16 members in the first round, and their totals feed everyone they know. Watch the biggest score balloon, too: a member with many friends adds up many numbers.
   *Try it:* Press One round a few times. What's the most you can get right? How big is the biggest score by round 5?
4. **Average instead?** GraphSAGE (2017) can average the friends' scores instead of adding them, so a member with 16 friends doesn't get a sixteen-times bigger total than a member with one. It keeps one weight for a member's own score and another for its friends': the two dials. But an average divides by the listener's friends, not the speaker's. Each of Mr. Hi's 16 friends still hears him at full strength.
   *Try it:* Run some rounds and try the two dials. Can averaging get past 21 of 32 with these two revealed?
5. **Turn down the popular voices.** Thomas Kipf and Max Welling's graph convolution (2017) counts each member as one more of its own friends, then divides every message by the square root of both members' friend counts (each plus one). A message from a member with 16 friends gets divided by more than a message from a member with 2, so popular voices are turned down. It has just one weight, shared by a member and its friends.
   *Try it:* Tap member 12, whose only friend is Mr. Hi. In the panel, how much of Mr. Hi's score reaches member 12 each round? Switch between Add them up, Average and the GCN and compare.
6. **Talking too long, again.** Toy 10.1's over-smoothing is here too. With Mr. Hi and John A. revealed and averaging, the guesses are great by round 2. Keep going and every score drifts toward the same weighted average, until a whole club gets the wrong guess. More rounds aren't always better.
   *Try it:* Press 10 rounds until round 80, watching the count of right guesses. When does it start to slip?
7. **Your turn: three jobs.** From here on, your finds count. Within earshot: reveal two members, neither Mr. Hi nor John A., so that everyone has heard from one of them by round 2. Quiet the crowd: with Mr. Hi and member 25 revealed, get at least 28 of the other 32 right. Perfect score: reveal any two members, one from each club, and get all 32 right.
   *Try it:* Pick the two revealed members in the panel (or tap a member and reveal it). The tracker under the map ticks each job.

### The world

Zachary's karate club, 34 members and 78 friendships (the standard version, as in NetworkX's karate_club_graph). The club each member joined after the split: Mr. Hi's club (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 22) and the officers' club (10, 15, 16, 19, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34). Friend counts: 1:16 2:9 3:10 4:6 5:3 6:4 7:4 8:4 9:5 10:2 11:3 12:1 13:2 14:5 15:2 16:2 17:2 18:2 19:2 20:3 21:2 22:2 23:2 24:5 25:3 26:3 27:2 28:4 29:3 30:4 31:4 32:6 33:12 34:17. The friendships: 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-11 1-12 1-13 1-14 1-18 1-20 1-22 1-32 2-3 2-4 2-8 2-14 2-18 2-20 2-22 2-31 3-4 3-8 3-9 3-10 3-14 3-28 3-29 3-33 4-8 4-13 4-14 5-7 5-11 6-7 6-11 6-17 7-17 9-31 9-33 9-34 10-34 14-34 15-33 15-34 16-33 16-34 19-33 19-34 20-34 21-33 21-34 23-33 23-34 24-26 24-28 24-30 24-33 24-34 25-26 25-28 25-32 26-32 27-30 27-34 28-34 29-32 29-34 30-33 30-34 31-33 31-34 32-33 32-34 33-34. The learner picks one revealed member from each club (it starts at +1 for Mr. Hi's club, −1 for the officers'), how messages count (Add them up, Average (GraphSAGE), Kipf & Welling's GCN), a weight for a member's own score and one for its friends' (0 to 2 in steps of 0.1; the GCN uses only the friends' dial, as its one shared weight), and the rounds (1 or 10 at a time, up to 100). A score that is 0, or under a billionth of the biggest score, is no guess: a tie if the member has heard from a revealed member, "not reached" if it hasn't. Every tour step starts at round 0; no step's preset does a job. The map's positions come from a seeded spring layout (tools/karate-layout.mjs) and mean nothing; the lines are the data.

### What the glow means

Each member is a circle with its member number. With the map on Our guesses, purple means its score guesses Mr. Hi's club and orange the officers' club, stronger for a bigger score next to the biggest; white means no guess. A dashed outline: hasn't heard from either revealed member yet. A small ✗ tag: a wrong guess; "=" a tie. A thick green outline marks the two revealed members. With the map on The real clubs, the colors show the club each member joined.

## The code the toy runs (exactly)

```js
// conv.js · one round of graph convolution, three ways, as Toy 10.2 runs it.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each member holds one number, its score. In a round, each
// member's new score is its own score times a weight, plus
// each friend's score times a weight. The three ways differ
// only in those weights:
//   "sum"   own × self, plus each friend × friend
//   "mean"  own × self, plus each friend × friend ÷ (its
//           number of friends): GraphSAGE's mean, whose two
//           weights keep a member and its friends apart
//   "gcn"   Kipf & Welling: a member counts itself as one
//           more friend, and every message is divided by
//           √((friends + 1) × (sender's friends + 1)); one
//           weight (the friend dial) multiplies it all.
// `friends[i]` lists member i's friends by number.

/** How much member i's new score takes from its own score and
 *  from each friend's: { own, from: [[friend, weight], ...] } */
export function weightsFor(i, friends, opts) {
  const { how = "sum", self = 1, friend = 1 } = opts;
  const mine = friends[i], d = mine.length;
  if (how === "gcn") {
    const di = d + 1;
    return {
      own: friend / di,
      from: mine.map((j) => {
        const dj = friends[j].length + 1;
        return [j, friend / Math.sqrt(di * dj)];
      }),
    };
  }
  const each = how === "mean" ? (d ? friend / d : 0) : friend;
  return { own: self, from: mine.map((j) => [j, each]) };
}

/** One round for everyone at once, from the old scores. */
export function oneLayer(h, friends, opts) {
  return h.map((own, i) => {
    const w = weightsFor(i, friends, opts);
    let s = w.own * own;
    for (const [j, c] of w.from) s += c * h[j];
    return s;
  });
}

/** k rounds; every round's scores, round 0 first. */
export function runLayers(h0, friends, k, opts) {
  const out = [h0];
  for (let r = 0; r < k; r++) {
    out.push(oneLayer(out[out.length - 1], friends, opts));
  }
  return out;
}

/** A score's guess: + is one side, − the other. A score that
 *  is 0, or tiny next to the biggest score (`tie` times it),
 *  is no guess at all. */
export function guessOf(v, biggest, tie = 1e-9) {
  if (v === 0 || Math.abs(v) <= tie * biggest) return null;
  return v > 0 ? "hi" : "off";
}
```

## The science, briefly

- Add them up (a basic GNN layer, Hamilton 2020, Eq. 5.7, one number per node, no nonlinearity): h_i ← s·h_i + f·Σ_{j∈N(i)} h_j.
- GraphSAGE's mean aggregator (Hamilton, Ying & Leskovec 2017): h_N(v) = mean of neighbors; h_v ← σ(W·CONCAT(h_v, h_N(v))), and W·CONCAT(a, b) = W_self·a + W_neigh·b, so one weight for self and one for neighbors. Here: h_i ← s·h_i + f·(1/d_i)Σ h_j, without σ or the unit-length normalization.
- Kipf & Welling's GCN (ICLR 2017): H^(l+1) = σ(D̃^{-1/2} Ã D̃^{-1/2} H^(l) W^(l)), Ã = A + I. Here: h_i ← w·(h_i/(d_i+1) + Σ_j h_j/√((d_i+1)(d_j+1))), one number per node, no σ. With one number and one weight, w only changes the size of every score, never a guess.
- Why normalize: in the paper, the renormalization trick keeps the operator's eigenvalues in check (I + D^{-1/2}AD^{-1/2} has eigenvalues in [0, 2], and repeating it 'can therefore lead to numerical instabilities and exploding/vanishing gradients'); Kipf's 2016 blog adds that unnormalized A 'will completely change the scale of the feature vectors'. Hamilton (2020): summing 'can be unstable and highly sensitive to node degrees'.
- What sum can do that mean can't (Xu et al. 2019): 'sum captures the full multiset, mean captures the proportion/distribution of elements of a given type, and the max aggregator ignores multiplicities'.
- Over-smoothing returns with many rounds (Li, Han & Wu 2018; Toy 10.1).
- Zachary (1977) used a max-flow/min-cut model on weighted ties; later accounts say it placed every member but member 9 on the side they joined (member 9 leaned to John A.'s faction but joined Mr. Hi's club).

## Sources

- Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§10.3.2 Graph Convolution Function, p. 368; §10.3.3 GraphSAGE, p. 369).
- Kipf & Welling, Semi-Supervised Classification with Graph Convolutional Networks, ICLR 2017, arXiv:1609.02907.
- Hamilton, Ying & Leskovec, Inductive Representation Learning on Large Graphs, NeurIPS 2017, arXiv:1706.02216.
- Hamilton, Graph Representation Learning, Synthesis Lectures on AI and ML 14(3), 2020, doi:10.1007/978-3-031-01588-5.
- Xu, Hu, Leskovec & Jegelka, How Powerful are Graph Neural Networks?, ICLR 2019, arXiv:1810.00826.
- Zachary, An Information Flow Model for Conflict and Fission in Small Groups, Journal of Anthropological Research 33(4):452–473 (1977), doi:10.1086/jar.33.4.3629752.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-10.1-10.2-facts.md

