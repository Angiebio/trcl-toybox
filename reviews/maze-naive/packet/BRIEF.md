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
All toys › Chapter 11: Learning from treats

Toy 11.2 · about 15 minutes · Aggarwal §11.3, 11.5

Siggy's Maze

Your goal: help Siggy learn her way to the big bowl of treats just by trying: she starts knowing nothing. Press Start, then Step.

This is Q-learning, a way of learning by trial and error that Chris Watkins introduced in 1989: no map and no one showing her the way, only treats and scares. On Siggy's tour you'll meet the three dials every learner like her has: how much to explore, how patient to be, and how much one experience should change her mind.

Start
Playing together? Take turns: one of you sets the dials, the other predicts where the green route will end. Fast-forward 100 trips, then swap.

WHAT'S IN THE ROOM
bowl +10
treat +3
vacuum −10
WHAT SIGGY KNOWS

Nothing. She never draws a map, not even of the walls; she only learns how good each move looks.

A brand-new Siggy at the door.
She knows nothing yet. Press Step or Play.

Trips
0
Bowl
0
Door treat
0
Vacuum
0
+10
−10
+3

Her route now (her favorite moves, no exploring, no slips): none yet: she has no favorite move at the door.

Step
Play
Fast-forward
Replay
New Siggy

Siggy no. 4 · triangles: how good each move looks (orange good, lilac bad) · arrow: her favorite move · green dashes: her route now (orange if it loops) · hatched: squares she can never reach

Fig. 1. The room, 7 squares by 5. Each square is split into four triangles, one per move (up, right, down, left), shaded by her Q-value for it: the points she expects from that move if she follows her favorite moves afterward, later points counting a little less (+10 bowl, +3 treat, −10 vacuum). Blank means a guess of 0. A trip ends at the treat, the bowl or the vacuum, or after 40 moves. The hatched squares are cut off behind the treat and the vacuum, so she can never reach them.

Step 6 of 7 · Siggy says

A slippery floor

The vacuum just mopped. Now one move in five, I slide sideways instead of where I meant. The learning rate says how much one move's news changes my guess for that move. At 1, I replace the old guess completely with the newest news, so a single surprising slide can flip a square's arrow, and on a slippery floor that keeps happening.

Fast-forward and watch the count of arrows that changed. Then slide the learning rate down to 0.20 and fast-forward about 300 trips more. Do my arrows settle?

Back
Skip to free play
Next
EXPLORING · how often she moves at random (exploration rate, ε)
Exploring
100%

never
every move

PATIENCE · how much each extra move of waiting shrinks a treat (discount, γ)
Patience
0.90

only now counts
later counts almost fully

LEARNING RATE · how much one move's news changes her guess (α)
Learning rate
1.00

barely budges
keeps only the latest

THE FLOOR · does every move go where she means?
Mopped floor: one move in five slides sideways

No trips yet.

Arrows that changed in the last trip: 0 · the 20-trip count starts after 20 trips on the mopped floor

Fig. 2. Her last 50 trips, oldest first: bowl door treat vacuum nap. And how many squares changed their favorite move during the last trip.

Start the tour again

Try this

Three things to teach her.

Take Siggy's tour first; it's practice. From its last step on, and in free play, each one you teach a brand-new Siggy gets a tick that stays.

1

The bowl in 6 moves

On the dry floor, train her until her route goes straight to the bowl: 6 moves.

·

2

A short-sighted Siggy

Set her patience low enough that the treat by the door truly is her best bet, then train her until her route goes there.

·

3

Steady on a mopped floor

On the mopped floor, her route reaches the bowl and her arrows hold steady: fewer than 10 arrow changes in all over her last 20 trips.

·

0 of 3 taught so far.

More to try
Train her to the bowl, then set exploring to 0 and patience to 0.50 and keep playing. Does she change her route? How fast? (Old guesses only change when she tries those moves again.)
On the mopped floor with patience at 0.95, the exact answer key goes the long way, up and around the vacuum (8 moves instead of 6). Can you get her to learn that? Why is it so hard to tell the two routes apart by trying?
Set the learning rate to 0.05. How many trips until her route reaches the bowl? Is slow always bad?
With exploring at 100%, watch which squares light up first. Which squares can she never reach before a trip ends? Of those she can reach, which take longest to learn, and why?
Make her very patient (0.99) on the mopped floor. Is a longer route worth taking to avoid a costly slip? Look at the squares next to the vacuum.

What just happened

You watched Q-learning learn.

Siggy kept one guess for every move from every square: the points she expects from it if she makes her best-looking moves afterward, counting later points a little less. After each move she nudged that guess toward what just happened: the treat she got (or the scare), plus the best guess from the square she landed on. Good news crept backward from the treats, one square at a time, along the moves she tried.

Three dials shaped her. Exploring decided whether she learned a route to the bowl at all: with a learning rate of 0.5 and patience of 0.9, exploring one move in ten left 100 of 100 new Siggys still heading for the treat by the door after 200 trips, while wandering at random taught 99 of 100 the six-move route within 150 trips. Patience decided what “best” means: from 0.01 to 0.74, a treat two moves away beats a bowl six moves away (at exactly 0 nothing later counts at all). And the learning rate decided how much one experience counts, which mattered once the floor got slippery.

ON THE BENCH	IN THE TEXTBOOKS
a square · a move	a state · an action
a treat, the vacuum	a reward (positive, negative)
a trip	an episode
a triangle's shade	Q(s, a), the action value
her favorite move · her route	the greedy policy
exploring	ε-greedy exploration (ε)
patience	the discount factor γ
learning rate	the step size, or learning rate, α
learning the best route while wandering	off-policy learning
the mopped floor	stochastic transitions

The science below · optional

For the curious: the formula and the sources.

You don't need any of this to play. Open a section if you want the formula, the history or the fine print.

The formula

After moving from square s with move a, getting reward r and landing on square s′, Siggy updates:

Q(s, a) ← (1 − α) · Q(s, a) + α · [ r + γ · max Q(s′, ·) ]

It's a blend: keep a share 1 − α of the old guess, take a share α of the new evidence. The evidence is the reward plus the best guess from where she landed, discounted by γ because it's one move later. When she reaches the treat, the bowl or the vacuum there's no “later”, so the evidence is just r. After 40 moves she naps and starts again at the door, but a nap isn't an ending she learns from: her guess there still counts what could come next. This is how Watkins wrote one-step Q-learning in his 1989 thesis (p. 96), calling α a “learning factor”. Sutton and Barto write the same rule as Q ← Q + α [target − Q].

The learning rate is a mixing share, not a distance: at α = 1 the old guess for that one move is replaced entirely by the new evidence (which still leans on her other guesses); at α = 0.1 one move changes it by a tenth of the gap.

Patience, exactly

The very next treat counts in full; each extra move of waiting multiplies a treat's worth by γ. From the door, the treat two moves away is worth 3 × γ and the bowl six moves away is worth 10 × γ⁵. At γ = 0.9 that's 2.70 against 5.90: the bowl wins. At γ = 0.6 it's 1.80 against 0.78: the treat wins. Working it out exactly for every setting of the dial (by planning, with the whole map known), the bowl starts winning at γ = 0.75 on the dry floor.

On the mopped floor the answer shifts: slips make every route longer and the vacuum riskier, so the bowl starts winning only at γ = 0.84, and from γ = 0.90 the best plan goes the long way round, up through the top passage, so a slip can't send her into the vacuum. (The answer key is value iteration, Richard Bellman's dynamic programming: it plans with the map, which Siggy never sees.)

Some books count the delay one move differently (a reward k moves away worth γk or γk−1); both are right under their own counting.

Learning while wandering: off-policy

Siggy's update uses the best guess from where she lands, whatever she actually does next. So her guesses learn about the best moves even while she moves at random, which is why 100% exploring still taught her the route. Learning about one way of behaving while doing another is called off-policy. Its cousin SARSA learns from the move she actually takes next instead (on-policy), and so learns the values of how she really behaves, exploring and all.

Sutton and Barto's cliff-walking example shows the difference: Q-learning learns the shortest path along a cliff edge but keeps falling off while it explores; SARSA learns a longer, safer path. Learning the best route is not the same as behaving safely while still learning.

Is Q-learning guaranteed to work?

Under conditions, yes. In 1992 Watkins and Peter Dayan proved that Q-learning “converges to the optimum action-values with probability 1 so long as all actions are repeatedly sampled in all states and the action-values are represented discretely”. Their theorem also needs bounded rewards and a learning rate that shrinks in a particular way over time (the rates add up to infinity, their squares don't). This bench keeps the learning rate fixed, so on the mopped floor her guesses keep wobbling a little forever; that's why a smaller rate looks steadier.

The proof is for a table of guesses, one per square and move, as here. With a neural network in place of the table, Q-learning can be unstable or even diverge, which is the problem deep reinforcement learning had to solve.

Where the “deep” comes in

This room has 35 squares and 4 moves, so the table has 140 guesses. A video game screen has more possible situations than could ever be listed. In 2015 Volodymyr Mnih and colleagues at DeepMind replaced the table with a convolutional neural network that read the raw screen. They trained a separate network for each of 49 Atari 2600 games, with the same design and settings every time, and reported “a level comparable to that of a professional human games tester” across the set, with more than 75% of the human tester's score on 29 games (on a scale where random play scores 0). Aggarwal's §11.5.1 is Q-learning; §11.5.2 and §11.5.3 put a network in the table's place.

Why “Q”?

Q is usually read as “quality”: how good a move is from a given square. Watkins and Dayan's 1992 abstract speaks of “the quality of particular actions at particular states”, and in 2022 the Simons Institute's blog reported Watkins's own answer that the letter stands for quality.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §11.3 (the framework, p. 393) and §11.5 (bootstrapping, p. 398; Q-learning §11.5.1, p. 399; SARSA §11.5.4, p. 404).
Christopher J. C. H. Watkins, Learning from Delayed Rewards, PhD thesis, King's College, Cambridge (1989), scan.
Christopher J. C. H. Watkins and Peter Dayan, “Q-learning,” Machine Learning 8 (1992): 279–292, doi:10.1007/BF00992698.
Richard S. Sutton and Andrew G. Barto, Reinforcement Learning: An Introduction, 2nd ed. (MIT Press, 2018), free online. §6.5 Q-learning (p. 131), Example 6.6 cliff walking (p. 132), §3.3 discounting (p. 55).
Volodymyr Mnih and colleagues, “Human-level control through deep reinforcement learning,” Nature 518 (2015): 529–533, doi:10.1038/nature14236.
Edward L. Thorndike, Animal Intelligence: An Experimental Study of the Associative Processes in Animals, Psychological Review Monograph Supplements 2, no. 4 (1898); and Animal Intelligence: Experimental Studies (Macmillan, 1911), free online.

Peek at the code

The maze and the learning rule, in 75 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// grid.js: Siggy's maze, and how she learns it (Q-learning).
// The real code the toy runs. v0.1 · 24DEC2026 · Flame Johnson.
import { pick } from "./rng.js";

// The maze is drawn as text, one row per string:
//   S start   # wall   . floor   t a treat   B a bowl of treats
//   V the robot vacuum
export const MOVES = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const MOVE_NAMES = ["up", "right", "down", "left"];

export function parse(rows) {
  const h = rows.length, w = rows[0].length;
  const cells = rows.join("").split("");
  return { w, h, cells, start: cells.indexOf("S") };
}

// One move. A wall or the edge means she stays where she is.
export function move(world, s, a) {
  const x = (s % world.w) + MOVES[a][0];
  const y = Math.floor(s / world.w) + MOVES[a][1];
  if (x < 0 || y < 0 || x >= world.w || y >= world.h) return s;
  const s2 = y * world.w + x;
  return world.cells[s2] === "#" ? s : s2;
}

// On a mopped (slippery) floor she sometimes slides sideways:
// a share `slip` of her moves go left or right of where she meant.
export function slide(a, slip, rand) {
  if (slip > 0 && rand() < slip) return (a + (rand() < 0.5 ? 1 : 3)) % 4;
  return a;
}

// What each square pays when she steps onto it, and whether her
// trip ends there. Every other square pays 0.
export const PAYS = { t: 3, B: 10, V: -10 };
export const basic = {
  reward: (world, s, s2) => PAYS[world.cells[s2]] || 0,
  ends: (world, s2) => world.cells[s2] in PAYS,
};

// Her guesses: Q[s * 4 + a] is how good move a looks from square
// s: the treats she expects, counting later ones a bit less.
export const table = (world) => new Float64Array(world.cells.length * 4);
export const best = (Q, s) =>
  Math.max(Q[s * 4], Q[s * 4 + 1], Q[s * 4 + 2], Q[s * 4 + 3]);

// Choose: usually her best-looking move (ties by a coin), but a
// share eps of the time a random one, to explore.
export function choose(Q, s, eps, rand) {
  if (eps > 0 && rand() < eps) return pick(4, rand);
  const top = best(Q, s);
  const ties = [0, 1, 2, 3].filter((a) => Q[s * 4 + a] >= top - 1e-12);
  return ties[pick(ties.length, rand)];
}

// Learn from one move (Watkins, 1989): blend the old guess with
// what just happened, the treat r plus the best guess from where
// she landed, worth gamma as much because it's one move later.
//   alpha: how much one move's news changes her guess
//   gamma: how much a treat one move later counts (0 to 1)
export function learn(Q, s, a, r, s2, done, alpha, gamma) {
  const later = done ? 0 : gamma * best(Q, s2);
  const i = s * 4 + a;
  Q[i] = (1 - alpha) * Q[i] + alpha * (r + later);
}

// One move of a trip, all of it: choose, slide, land, learn.
export function stepOnce(world, Q, s, o, rand, rules = basic) {
  const a = choose(Q, s, o.eps, rand);
  const s2 = move(world, s, slide(a, o.slip || 0, rand));
  const r = rules.reward(world, s, s2);
  const done = rules.ends(world, s2);
  learn(Q, s, a, r, s2, done, o.alpha, o.gamma);
  return { a, s2, r, done };
}

Fig. 3. grid.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1898

Some of the first trial-and-error learners in a lab were cats.

In 1898 the psychologist Edward Thorndike put hungry cats in wooden puzzle boxes with food outside. A cat would claw and squeeze all over the box until, by chance, it pulled the loop or pressed the button that opened the door. Thorndike wrote that “gradually all the other non-successful impulses will be stamped out and the particular impulse leading to the successful act will be stamped in by the resulting pleasure,” until a cat put back in the box went straight for the loop.

In his 1911 book he gave his best-known statement of the Law of Effect: responses “closely followed by satisfaction” become “more firmly connected with the situation”, and those followed by discomfort less so. Sutton and Barto's textbook calls Thorndike perhaps the first to state trial-and-error learning as a principle, and traces reinforcement learning back to it. Siggy's triangles are a law of effect written in arithmetic.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/maze/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 11.1
Which Treat Jar?
Next · Toy 11.4 →
The Loophole

Chapter 11 · Deep Reinforcement Learning

11.1
Which Treat Jar?
11.2
Siggy's Maze
you're here
11.3
Learn the Habit
coming
11.4
The Loophole

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Siggy's Maze · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/maze/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 11.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/maze (MIT).

## The learner's goal

Teach Siggy, a cartoon black kitten, her way to a bowl of treats in a small maze, by letting her try: she starts knowing nothing and learns by Q-learning. Along the way: how good news travels backward from a reward, why exploring matters (with little exploring she keeps returning to a single treat by the door), learning the best route while wandering at random (off-policy), patience (the discount factor) deciding between a small treat now and a bowl later, and the learning rate on a slippery floor. Then three things to teach a brand-new Siggy: (1) on the dry floor, a route straight to the bowl in 6 moves; (2) a short-sighted Siggy whose route goes to the door treat because her patience is low enough that it truly is the best bet; (3) on the mopped floor, a route to the bowl with steady arrows (fewer than 10 arrow changes in all over her last 20 trips).

## How to help

- Ask before telling: "before you fast-forward, where do you think the orange will spread first?"
- Don't hand over dial settings unless asked outright. Hints that keep the thinking theirs: (1) she can't learn about a bowl she never reaches, so think about exploring; (2) work out 3 × patience against 10 × patience⁵, or slide patience and watch the route; (3) on a slippery floor, how much should one surprising slide change her mind?
- Be exact about stuck versus short-sighted: with patience 0.9 and little exploring, Siggy usually keeps going to the door treat even though the bowl is better (she never found it). Below patience 0.75 on the dry floor, the door treat really is the better bet for her. The challenge's second case needs the second kind.
- Off-policy: the update uses the best guess from the square she lands on, not the move she'll actually make, so even 100% random exploring teaches the best route. Q-values are the discounted points expected when she follows her best-looking moves afterward, not what she'll collect while exploring. Her route line shows the greedy policy (always her favorite move, no exploring, no slipping).
- At learning rate 1, only the guess for the move just made is replaced (by the reward plus the discounted best guess where she landed), not everything she knows; on the slippery floor one surprising slide can still flip that square's arrow. After a 40-move nap she restarts at the door without treating the nap as an ending.
- Q-learning's convergence proof (Watkins & Dayan 1992) needs every move tried in every square again and again, a table of values, bounded rewards and a learning rate that shrinks over time. This bench keeps the learning rate fixed, so on the slippery floor the values keep wobbling; a smaller rate wobbles less. Don't say Q-learning always finds the best route, and don't say it works the same with neural networks.
- Challenge ticks count only for a Siggy who was brand-new in the last tour step ("Your turn") or in free play (New Siggy or Replay makes one) and trained there.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). Keep the math optional; the trade-offs (explore or exploit, now or later, how much one experience should count) are everyday ones.

## What the toy shows

Q-learning: Siggy learns her way past the vacuum to the bowl, by trying. Settle for the treat by the door, or hold out for dinner?

### The guided tour (what Siggy says, step by step)

1. **Siggy's first trip.** Somewhere in this room is a whole bowl of treats. I don't know where, and I'll never draw myself a map, not even of the walls. All I can do is try a move and see what happens. Each square has four triangles, one for each move I could make from it. Right now they're all blank: every guess is zero.
   *Try it:* Press Step a few times, then Play. Watch what happens to the triangles when my trip ends at something.
2. **News travels backward.** When a move leads me to a treat, that move's triangle turns orange: good news. A move that leads me to the vacuum turns lilac. The next time I make a move that lands me on that square, that move learns from it too: “this leads somewhere good”. So the news creeps backward, one square at a time, but only along moves I happen to try.
   *Try it:* Press Fast-forward and let me make about 20 trips, then pause. Where has the orange spread? The arrows show my favorite move in each square.
3. **The treat by the door.** I found a treat two squares from the door, so I keep going back for it. The green dashed line is my route now: my favorite move on every square, with no exploring and no slips. I only wander off at random one move in ten. Is there something better out there?
   *Try it:* Fast-forward about 200 trips. Where does my route go? Did I ever find the bowl?
4. **Wander more.** Here's the surprise. Even if every move I make is random, my triangles still learn which moves are best, because each one learns from the best guess where I land, not from what I'll actually do next. So I can wander everywhere and still learn the best route. Textbooks call that learning off-policy.
   *Try it:* Turn exploring all the way up to 100% and fast-forward about 100 trips. Then look at my route. Finally turn exploring down to 0 and press Play to watch me walk it.
5. **A treat now, or a bowl later?** Patience says how much waiting shrinks a treat. A treat on my very next move counts in full; each extra move of waiting multiplies its worth by my patience. The bowl is worth 10 but it's six moves away; the treat by the door is worth 3 and two moves away. Which wins depends on how patient I am.
   *Try it:* Slide patience down to 0.60 and fast-forward about 50 trips (I need time to relearn). Where does my route go now? Can you find the patience where I change my mind?
6. **A slippery floor.** The vacuum just mopped. Now one move in five, I slide sideways instead of where I meant. The learning rate says how much one move's news changes my guess for that move. At 1, I replace the old guess completely with the newest news, so a single surprising slide can flip a square's arrow, and on a slippery floor that keeps happening.
   *Try it:* Fast-forward and watch the count of arrows that changed. Then slide the learning rate down to 0.20 and fast-forward about 300 trips more. Do my arrows settle?
7. **Your turn.** Three things to teach me, each starting from a brand-new Siggy (press New Siggy). One: on the dry floor, a route to the bowl in 6 moves. Two: a short-sighted Siggy whose route goes to the treat by the door because she's impatient, not because she's stuck. Three: on the mopped floor, a route to the bowl with steady arrows: fewer than 10 arrow changes in all over my last 20 trips.
   *Try it:* Set the dials, press New Siggy, and fast-forward. The tracker under the maze ticks each one.

### The world

A room 7 squares wide and 5 tall, drawn as text (S start, # wall, t treat, B bowl, V vacuum):

    .......
    .#...#.
    S.....B
    .##V##.
    t......

Stepping onto the treat by the door pays 3, the bowl 10, the vacuum -10; each ends the trip and she starts again at S. Every other move pays 0; bumping a wall or the edge leaves her where she was. A trip also ends after 40 moves (a nap, not learned from as an ending). The door treat is 2 moves from S; the bowl is 6 moves straight along the middle row, past the square above the vacuum, or 8 moves around through the top passage. Dials: exploring ε 0 to 1; patience γ 0 to 0.99; learning rate α 0.05 to 1. The mopped floor makes 20% of moves slide to one side (left or right of the intended direction, equally likely). Q-values start at 0. Exact answer key (value iteration): on the dry floor the bowl beats the door treat from patience 0.75; on the mopped floor from 0.84, and from 0.90 the best route goes around the vacuum (8 moves). The tour's kittens are fixed seeds; each step's claims are checked in the toy's tests.

### What the glow means

Each square is split into four triangles, one per move (up, right, down, left), shaded by her Q-value for that move: the discounted points she expects if she follows her favorite moves afterward (orange positive, lilac negative, stronger for bigger values, full at 10; blank means a guess of 0, often an untried move). A purple arrow shows her favorite move where one move is strictly best (lilac if even her favorite looks bad). The green dashed line is her route now: her favorite moves with no exploring and no slips, drawn only as far as she has a favorite (a tie stops it; orange if it loops). Hatched squares (the bottom corridor and the square below the bowl) can never be reached, because the treat and the vacuum end any trip that steps on them. A faint purple line is her path this trip. Fig. 2 shows her last 50 trips as colored ticks (orange bowl, gold door treat, lilac vacuum, gray nap) and how many squares changed their favorite move in the last trip.

## The code the toy runs (exactly)

```js
// grid.js: Siggy's maze, and how she learns it (Q-learning).
// The real code the toy runs. v0.1 · 24DEC2026 · Flame Johnson.
import { pick } from "./rng.js";

// The maze is drawn as text, one row per string:
//   S start   # wall   . floor   t a treat   B a bowl of treats
//   V the robot vacuum
export const MOVES = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const MOVE_NAMES = ["up", "right", "down", "left"];

export function parse(rows) {
  const h = rows.length, w = rows[0].length;
  const cells = rows.join("").split("");
  return { w, h, cells, start: cells.indexOf("S") };
}

// One move. A wall or the edge means she stays where she is.
export function move(world, s, a) {
  const x = (s % world.w) + MOVES[a][0];
  const y = Math.floor(s / world.w) + MOVES[a][1];
  if (x < 0 || y < 0 || x >= world.w || y >= world.h) return s;
  const s2 = y * world.w + x;
  return world.cells[s2] === "#" ? s : s2;
}

// On a mopped (slippery) floor she sometimes slides sideways:
// a share `slip` of her moves go left or right of where she meant.
export function slide(a, slip, rand) {
  if (slip > 0 && rand() < slip) return (a + (rand() < 0.5 ? 1 : 3)) % 4;
  return a;
}

// What each square pays when she steps onto it, and whether her
// trip ends there. Every other square pays 0.
export const PAYS = { t: 3, B: 10, V: -10 };
export const basic = {
  reward: (world, s, s2) => PAYS[world.cells[s2]] || 0,
  ends: (world, s2) => world.cells[s2] in PAYS,
};

// Her guesses: Q[s * 4 + a] is how good move a looks from square
// s: the treats she expects, counting later ones a bit less.
export const table = (world) => new Float64Array(world.cells.length * 4);
export const best = (Q, s) =>
  Math.max(Q[s * 4], Q[s * 4 + 1], Q[s * 4 + 2], Q[s * 4 + 3]);

// Choose: usually her best-looking move (ties by a coin), but a
// share eps of the time a random one, to explore.
export function choose(Q, s, eps, rand) {
  if (eps > 0 && rand() < eps) return pick(4, rand);
  const top = best(Q, s);
  const ties = [0, 1, 2, 3].filter((a) => Q[s * 4 + a] >= top - 1e-12);
  return ties[pick(ties.length, rand)];
}

// Learn from one move (Watkins, 1989): blend the old guess with
// what just happened, the treat r plus the best guess from where
// she landed, worth gamma as much because it's one move later.
//   alpha: how much one move's news changes her guess
//   gamma: how much a treat one move later counts (0 to 1)
export function learn(Q, s, a, r, s2, done, alpha, gamma) {
  const later = done ? 0 : gamma * best(Q, s2);
  const i = s * 4 + a;
  Q[i] = (1 - alpha) * Q[i] + alpha * (r + later);
}

// One move of a trip, all of it: choose, slide, land, learn.
export function stepOnce(world, Q, s, o, rand, rules = basic) {
  const a = choose(Q, s, o.eps, rand);
  const s2 = move(world, s, slide(a, o.slip || 0, rand));
  const r = rules.reward(world, s, s2);
  const done = rules.ends(world, s2);
  learn(Q, s, a, r, s2, done, o.alpha, o.gamma);
  return { a, s2, r, done };
}
```

## The science, briefly

- Q-learning update (Watkins 1989, one-step Q-learning; Watkins & Dayan 1992, eq. 1): Q(s,a) ← (1 − α)Q(s,a) + α[r + γ max_b Q(s′,b)], with no future term at the end of a trip. Equivalent to Sutton & Barto (6.8): Q ← Q + α[target − Q].
- Discounting: the next reward counts fully and each extra step multiplies a reward's worth by γ (Sutton & Barto §3.3 count the delay so a reward k steps ahead is worth γ^(k−1); Watkins & Dayan count γ^s; both consistent within themselves).
- Convergence (Watkins & Dayan 1992): with a lookup table, bounded rewards, every action sampled in every state repeatedly, and learning rates whose sum diverges and whose squares' sum converges, Q converges to the optimal values with probability 1. Not guaranteed with other representations; Mnih et al. (2015) note neural-network Q-learning can be unstable or diverge.
- Off-policy versus on-policy: Q-learning learns the greedy policy's values while behaving ε-greedily; SARSA learns the values of the behavior itself. Sutton & Barto's cliff walking (Example 6.6): Q-learning learns the edge path but falls off while exploring; SARSA learns a safer path.
- Deep Q-learning (Mnih et al. 2015): a convolutional network instead of the table, one network trained separately per game with the same design and settings, reaching "a level comparable to that of a professional human games tester" across 49 Atari games (above 75% of the human tester's score on 29, on a scale where random play is 0). Not "superhuman at all 49", and not one network playing every game.
- History: Thorndike's puzzle-box cats (1898) were among the first lab studies of trial-and-error learning (he also studied chicks), and his 1911 book gives the best-known statement of the Law of Effect, which Sutton & Barto cite as the root of trial-and-error learning. Q is usually read as "quality" (Watkins's answer as reported by the Simons Institute blog, 2022).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.3 framework, p. 393; §11.5 bootstrapping, p. 398; §11.5.1 Q-learning, p. 399; §11.5.4 SARSA, p. 404).
- Watkins 1989, Learning from Delayed Rewards, PhD thesis, Cambridge (scan: https://www.cs.rhul.ac.uk/~chrisw/new_thesis.pdf).
- Watkins & Dayan 1992, Machine Learning 8:279–292, doi:10.1007/BF00992698.
- Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (§6.5, Example 6.6, §3.3).
- Mnih et al. 2015, Nature 518:529–533, doi:10.1038/nature14236.
- Thorndike 1898, Psychological Review Monograph Supplements 2(4); Thorndike 1911, Animal Intelligence, p. 244 (http://psychclassics.yorku.ca/Thorndike/Animal/).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md

