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

Toy 11.1 · Aggarwal §11.2

Which Treat Jar?

Your goal: help Siggy find the best of four treat jars, without wasting too many dips on the others. Start by tapping a jar.

It's the puzzle of the usual restaurant or a new one: keep going back to what's worked, or try something that might be better? Machine learners call it a multi-armed bandit, and it's the simplest piece of reinforcement learning, where a learner improves by trying things and counting rewards. You'll watch three ways of choosing, on one kitten and on two hundred.

Start
Playing together? In “You pick”, one of you dips while the other keeps a secret guess about which jar is best. Lift the lids after 20 dips and see who was closer.

FOUR JARS, ALL ALIKE
fish
star
moon
heart
WHICH GIVES THE MOST?

Each jar gives a treat some of the time. Only dipping in tells you how often.

Kitten no. 53, ready. Press Play or Step.
Choosing: benefit of the doubt (UCB1).

Dips
0 of 100
Treats
0
Missed treats
0.0

?
not tried

FISH

?
not tried

STAR

?
not tried

MOON

?
not tried

HEART

Step
Play
Fast-forward
Replay
Next kitten

Kitten no. 53 · each kitten gets 100 dips · bars: her guess · stripes: her bonus · green line: the real chance

Fig. 1. Four jars and one kitten. Under each jar, the purple bar is Siggy's guess: the share of her dips into it that gave a treat. Missed treats count how many fewer treats she expects than if she'd always used the best jar.

Step 6 of 8 · Siggy says

The benefit of the doubt

A cleverer idea. A jar I've hardly tried might be better than it looks, so I give it a bonus: big when I've tried it only a little, shrinking as my dips pile up. Then I pick the jar with the highest guess plus bonus. Peter Auer, Nicolò Cesa-Bianchi and Paul Fischer published this rule in 2002 and called it UCB1.

Press Play and watch the striped part of each bar, my bonus, shrink as I dip in.

Back
Skip to free play
Next
THE LIDS · the hidden chances
Lift the lids (show each jar's real chance)
HOW SIGGY CHOOSES · the strategy, or policy
You pick
Greedy
Curious
Benefit of the doubt

Greedy: always the best average so far. Curious: the same, but now and then a random jar. Benefit of the doubt: the best average plus a bonus for jars tried less (UCB1). Each tastes every jar once first. Changing the rule replays this kitten from the start, with the same luck.

CURIOSITY · how often she picks a random jar (exploration rate, ε)
Curiosity
0.25

never (greedy)
about 1 in 3

Used by the curious rule. At 0.25, about one dip in four goes to a jar picked at random.

1,000 dips
10,000 dips
Run 200 kittens

Not run yet for 1,000 dips.

0
2.5
5
7.5
10
0
250
500
750
1k
dips
missed treats (average)
Fig. 2. 200 kittens (kittens no. 1 to 200), each with the same four jars and her own luck. The lines are the average missed treats so far. Her favorite is the jar she dipped into most. The last stretch is the final tenth of the summer, scaled to 1,000 dips: what dipping still costs once she's had time to learn.

Start the tour again

Try this

Three things to find.

Take Siggy's tour first; it's practice. From its last step on, and in free play, each one you find gets a tick that stays.

1

Greedy gets stuck

Find a kitten whose greedy run ends with a worse jar as her favorite after 100 dips. (Kitten no. 1 doesn't; use Next kitten.)

·

2

A short summer

Set the curiosity dial so 200 kittens miss fewer than 40 treats on average in 1,000 dips.

·

3

A long summer

Now fewer than 135 on average in 10,000 dips.

·

0 of 3 found so far.

More to try
In “You pick”, play 100 dips yourself on kitten no. 53. Did you get more treats than greedy Siggy (54) or curious Siggy (70)? How did you decide when to stop exploring?
Is there one curiosity setting that clears both summers? Why does the long summer want less curiosity?
Set the dial all the way up, to 0.30. What happens to missed treats over the long summer, and why doesn't more curiosity help?
Run greedy on ten kittens in a row. How often does it get stuck? Compare with Fig. 2's count for 200 kittens.
Watch the benefit of the doubt on one kitten. Which jar's stripes are tallest after 100 dips, and why?

What just happened

You met the explore-or-exploit puzzle.

Every dip was a choice between using what Siggy knew (exploiting) and finding out more (exploring). Greedy Siggy never explored after her first taste, so one unlucky empty dip could hide the best jar forever: across 200 kittens with 1,000 dips each, 70 of them (35%) ended up favoring a worse jar.

Curious Siggy escaped by sometimes picking at random, but a fixed curiosity never stops costing: she keeps checking jars she already knows are worse. That's why the right setting depended on the summer. Over 1,000 dips the settings from 0.04 to 0.10 cleared the line; over 10,000, only 0.02 to 0.04 did. The benefit of the doubt (UCB1) explored where she knew least, and explored less as she grew sure. It didn't win either summer on missed treats here, but it needed no dial, 100% of its kittens ended up favoring the best jar, and by the end of the long summer each 1,000 dips cost it only 4.5 missed treats, against 52.7 for curiosity at 0.25.

ON THE BENCH	IN THE TEXTBOOKS
a treat jar	an arm (a slot machine's lever), an action
a treat	a reward (here 1 or 0)
her guess for a jar	the estimated value of an action (a sample average)
using the best-looking jar · trying another	exploiting · exploring
greedy	the greedy policy
curious, with its dial	ε-greedy, with exploration rate ε
the benefit of the doubt	an upper confidence bound (UCB1)
missed treats	regret
a kitten	one run (one random seed)

The science below · optional

For the curious: the formulas and the sources.

You don't need any of this to play. Open a section if you want the formulas, the history or the fine print.

The formulas

Siggy's guess for jar j after nj dips is its average: treats from j ÷ nj. Greedy picks the jar with the biggest average. Curious (ε-greedy) does the same, except that with probability ε it picks a jar uniformly at random. UCB1 picks the jar with the biggest

averagej + √(2 ln n ÷ nj)

where n is her total dips so far. That's the rule as Peter Auer, Nicolò Cesa-Bianchi and Paul Fischer published it in 2002 (their Figure 1): play each machine once, then always the one with the biggest sum. Their analysis assumes every reward lies between 0 and 1, as a treat (1) or an empty dip (0) does.

Missed treats are what textbooks call regret. After n dips it is n × (best chance) − Σ (chance of each jar she picked): the treats she expects to have missed by not always using the best jar. It's measured against the best jar's average, not against the luckiest possible dips, so a kitten can be lucky and still have missed treats.

Which rule is best? It depends

Honestly, no rule wins every time. Auer and colleagues proved that UCB1's regret grows no faster than the logarithm of the number of dips, at every point in time, not just in the long run. They also showed that a fixed ε makes regret grow in a straight line, and that letting ε shrink over time can fix that. In their own experiments a well-tuned shrinking-ε rule “performs almost always best”, while untuned its performance “degrades rapidly”. That matches this bench: a curiosity dial set well for one summer beat UCB1, and the same dial set for a short summer was worse over a long one.

In the standard textbook, Richard Sutton and Andrew Barto test greedy and ε-greedy on 2,000 made-up 10-armed problems. Greedy “often got stuck performing suboptimal actions”; it found the best action in only about a third of the problems (Sutton and Barto, 2nd ed., pp. 29–30). On their test problems UCB generally did better than ε-greedy, though they note it's hard to use beyond bandits.

Is there a limit to how well any rule can do? Tze Leung Lai and Herbert Robbins (1985) showed that a rule which does reasonably well on every possible set of jars must, in the long run, give up an amount that keeps growing at least like the logarithm of the number of dips; how fast depends on how hard the jars are to tell apart. (A rule that always picks the fish jar has no regret when the fish jar happens to be best; the limit is for rules that must work whatever the jars are.)

How this toy's numbers are made

The jars' chances are fish 50%, star 30%, moon 75%, heart 60%. Each kitten is a random seed. Every jar has its own stream of luck, so a kitten's fifth dip into the moon jar turns out the same whichever rule got her there, and every rule is compared on the same luck. Siggy has a separate coin for breaking ties and for exploring. With the dial at 0 the curious rule flips no coin at all, so it is exactly greedy.

The 200-kitten averages use kittens no. 1 to 200, the same ones every time, so the numbers on this page don't change when you reload it. Over 1,000 dips: greedy 72.1 missed treats, curiosity at 0.25 61.7, UCB1 66.4. Over 10,000: greedy 697.6, curiosity at 0.25 539.6, UCB1 159.5. With other jars, other numbers: rules that win here can lose elsewhere.

Why “bandit”?

A slot machine used to be called a one-armed bandit, for its lever and because it takes your money. In the 1950s Robert Bush and Frederick Mosteller studied how people learn with a “two-armed bandit” machine with a lever on each side, and the name stuck: Sutton and Barto's k-armed bandit is a slot machine with k levers (Lattimore and Szepesvári's Bandit Algorithms, Chapter 1, tells the story).

Where this goes in deep learning

A bandit has no situations to read: every dip faces the same four jars. Reinforcement learning proper adds situations (where Siggy is, what she sees) and actions with consequences that come later. Toy 11.2, Siggy's Maze, adds both. Deep reinforcement learning then uses a neural network to estimate values for situations too many to list. Aggarwal's §11.2, “Stateless Algorithms: Multi-Armed Bandits”, starts his chapter here for the same reason. Bandit ideas come back in §11.7, Monte Carlo tree search, the planning method behind AlphaGo.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §11.2, p. 391. The histories below are this toy's own sources, not the book's.
Peter Auer, Nicolò Cesa-Bianchi and Paul Fischer, “Finite-time analysis of the multiarmed bandit problem,” Machine Learning 47 (2002): 235–256, doi:10.1023/A:1013689704352. UCB1, and why a fixed ε grows regret in a straight line.
Richard S. Sutton and Andrew G. Barto, Reinforcement Learning: An Introduction, 2nd ed. (MIT Press, 2018), free online. Chapter 2.
William R. Thompson, “On the likelihood that one unknown probability exceeds another in view of the evidence of two samples,” Biometrika 25 (1933): 285–294, doi:10.1093/biomet/25.3-4.285.
Herbert Robbins, “Some aspects of the sequential design of experiments,” Bulletin of the American Mathematical Society 58 (1952): 527–535, doi:10.1090/S0002-9904-1952-09620-8.
T. L. Lai and Herbert Robbins, “Asymptotically efficient adaptive allocation rules,” Advances in Applied Mathematics 6 (1985): 4–22, doi:10.1016/0196-8858(85)90002-8.
Tor Lattimore and Csaba Szepesvári, Bandit Algorithms (Cambridge, 2020), free online. Chapter 1 and §4.9 for the history.

Peek at the code

The jars and the rules, in 88 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// bandit.js: Siggy and the treat jars. The real code the toy runs.
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { stream, pick } from "./rng.js";

// Each jar gives a treat with its own hidden chance (rates[j]).
// Every jar has its own luck: her 5th dip into a jar turns out
// the same whichever way of choosing got her there. So for one
// kitten, every rule meets the same jars with the same luck.
export function makeJars(rates, seed) {
  const luck = rates.map((_, j) => stream(seed, j));
  return { rates, open: (j) => (luck[j]() < rates[j] ? 1 : 0) };
}

// What Siggy believes: how often she's tried each jar, and how
// many treats it gave. Her guess for a jar is its average.
export function fresh(k) {
  return { tries: Array(k).fill(0), treats: Array(k).fill(0), t: 0 };
}
export const guess = (b, j) => (b.tries[j] ? b.treats[j] / b.tries[j] : 0);

// The benefit of the doubt (UCB1, Auer and colleagues, 2002):
// big for a jar she's barely tried, shrinking as tries pile up.
export const doubt = (b, j) => Math.sqrt((2 * Math.log(b.t)) / b.tries[j]);

// The jar with the highest score; ties are broken by a coin.
function best(k, score, rand) {
  let top = -Infinity, ties = [];
  for (let j = 0; j < k; j++) {
    const s = score(j);
    if (s > top + 1e-12) { top = s; ties = [j]; }
    else if (Math.abs(s - top) <= 1e-12) ties.push(j);
  }
  return ties[pick(ties.length, rand)];
}

// Three ways to choose. Each first tastes every jar once.
//   greedy:  always the jar with the best average so far
//   epsilon: usually that, but a random jar a share eps of the time
//   ucb:     the best average plus the benefit of the doubt
export function choose(b, rule, rand, eps = 0.1) {
  const k = b.tries.length;
  const untried = b.tries.indexOf(0);
  if (untried >= 0) return untried;
  // (with eps = 0 she flips no coin, so she's exactly greedy)
  if (rule === "epsilon" && eps > 0 && rand() < eps) {
    return pick(k, rand);
  }
  if (rule === "ucb") return best(k, (j) => guess(b, j) + doubt(b, j), rand);
  return best(k, (j) => guess(b, j), rand);
}

// Missed treats (regret): how many fewer treats she expects than
// if she'd known the best jar from the start. Each dip into a worse
// jar costs the gap between its rate and the best rate.
export const cost = (rates, j) => Math.max(...rates) - rates[j];

// One kitten: her jars, her own coin (for ties and exploring),
// what she believes, and her running totals.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    beliefs: fresh(rates.length), treats: 0, missed: 0,
  };
}

// One dip. She chooses by `rule`, unless you choose jar j for her.
// Then she opens it and updates what she believes.
export function dip(kit, rule, eps, j = choose(kit.beliefs, rule, kit.dice, eps)) {
  const treat = kit.jars.open(j);
  const b = kit.beliefs;
  b.tries[j] += 1;
  b.treats[j] += treat;
  b.t += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j);
  return { j, treat };
}

// A whole run: `tries` dips, one kitten (one seed), one rule.
export function run(rates, rule, tries, seed, eps = 0.1) {
  const kit = kitten(rates, seed);
  const missed = [];
  for (let n = 0; n < tries; n++) {
    dip(kit, rule, eps);
    missed.push(kit.missed);
  }
  return { beliefs: kit.beliefs, missed, treats: kit.treats };
}

Fig. 3. bandit.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1933

The first treat-jar puzzle was about patients.

In 1933 William R. Thompson, of Yale's pathology department, asked a question doctors still face: with two treatments and no certainty which is better, how should you split the next patients between them? Rather than decide once and for all, he suggested giving each treatment to a share of patients that grows as the evidence for it grows. The payoff, he wrote, would be “a considerable saving of individuals otherwise sacrificed to the inferior treatment.”

Nearly twenty years later the statistician Herbert Robbins restated the problem in 1952 and made it a standard puzzle in statistics. The name came from psychology labs of the 1950s, where people learned by pulling the levers of a “two-armed bandit”. A popular way of choosing today, Thompson sampling, is named after that 1933 paper.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/bandits/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 11 · Deep Reinforcement Learning

11.1
Which Treat Jar?
you're here
11.2
Siggy's Maze
coming
11.3
Learn the Habit
coming
11.4
The Loophole
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Which Treat Jar? · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/bandits/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 11.1, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/bandits (MIT).

## The learner's goal

Help Siggy, a cartoon black kitten, find the best of four treat jars (fish, star, moon, heart) that look exactly alike, without wasting too many dips on the others. Each jar gives a treat with its own hidden chance. Along the way: exploring versus exploiting, three ways of choosing (greedy; curious, i.e. ε-greedy; benefit of the doubt, i.e. UCB1), and missed treats (regret) averaged over 200 simulated kittens. Then three things to find: (1) a kitten whose greedy run gets stuck with a worse jar as her favorite after 100 dips; (2) a curiosity setting that misses fewer than 40 treats on average over 1,000 dips; (3) one that misses fewer than 135 over 10,000 dips.

## How to help

- Ask before telling: "before you press Play, guess which jar greedy Siggy will end up on."
- Don't hand over a winning curiosity setting unless asked outright. Hints that keep the thinking theirs: too little curiosity and some kittens stay stuck; too much and every kitten keeps paying for checking jars she already knows are worse; the longer the summer, the more that steady cost adds up.
- Be honest about which rule is best: it depends. On this bench a well-set curiosity dial misses fewer treats than UCB1 over both summers, but the best setting differs between them, and UCB1 needs no dial, ends with the best jar as favorite in 100% of kittens over 1,000 dips, and has the cheapest late stretch over 10,000 dips. Auer et al. (2002) found a well-tuned shrinking-ε rule almost always best in their experiments, and fragile when untuned. Don't teach "UCB always beats ε-greedy" or "greedy never finds the best jar" (here greedy's favorite is the best jar in 65% of kittens).
- Missed treats (regret) are measured against the best jar's average chance, not against luck: each dip into a worse jar costs the gap between the two chances. A lucky kitten can collect many treats and still have missed some.
- Challenge ticks count only in the last tour step ("Your turn") and in free play, for runs and dial settings the learner made. Changing the rule or the dial replays the current kitten from the start with the same luck.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). The explore-or-exploit idea maps onto choosing treatments, restaurants or suppliers; keep the math optional.

## What the toy shows

Multi-armed bandits: keep going back to the best jar, or try a new one?

### The guided tour (what Siggy says, step by step)

1. **Four jars, one kitten.** Four treat jars, and they look exactly alike. Each one gives me a treat some of the time, but some jars more often than others, and I can only find out by dipping in. The bar under each jar is my guess so far: the share of my dips into it that gave a treat.
   *Try it:* Tap the jars to give me 20 dips, spread out however you like. Which jar do you think is best?
2. **Lift the lids.** Every jar has a hidden chance of giving a treat. Lift the lids and a green line shows each jar's real chance beside my guess. After only a few dips a guess can be way off: two empty dips in a row can make a good jar look hopeless.
   *Try it:* Tick “Lift the lids”. How close were my guesses? Which jar did you dip into least?
3. **Greedy Siggy.** New plan. I'll taste each jar once, then always go back to whichever jar has done best so far. No dips wasted on jars that look worse. That's called being greedy, and it sounds sensible, doesn't it?
   *Try it:* Press Play and watch where my 100 dips go. When I'm done, lift the lids.
4. **A little curiosity.** Same kitten, same jars, same luck. One change: a quarter of the time, I'll dip into a jar picked at random, just to check on it. Exploring costs me a few treats now. Does it pay?
   *Try it:* Press Play. Where do my dips go this time? Then move the curiosity dial and press Replay to run the same kitten again.
5. **200 kittens.** One kitten is luck. So here are 200 kittens, each with 1,000 dips at the same four jars. The chart counts missed treats: how many fewer treats a kitten got, on average, than if she'd known the best jar from the start. Each dip into a worse jar costs the gap between the two jars' chances: the heart jar instead of the moon jar costs 0.15 of a treat.
   *Try it:* Press “Run 200 kittens”. Whose missed treats pile up faster? How many greedy kittens ended up favoring a worse jar?
6. **The benefit of the doubt.** A cleverer idea. A jar I've hardly tried might be better than it looks, so I give it a bonus: big when I've tried it only a little, shrinking as my dips pile up. Then I pick the jar with the highest guess plus bonus. Peter Auer, Nicolò Cesa-Bianchi and Paul Fischer published this rule in 2002 and called it UCB1.
   *Try it:* Press Play and watch the striped part of each bar, my bonus, shrink as I dip in.
7. **The long summer.** Now 10,000 dips each. Being curious a quarter of the time costs me the same, dip after dip, forever: I keep checking jars I already know are worse. The benefit of the doubt explores less and less as it grows sure, so each stretch of dips costs it fewer missed treats than the stretch before.
   *Try it:* Choose 10,000 dips and run 200 kittens. In the table, compare what the last 1,000 dips cost each rule.
   *Note:* A well-tuned curiosity dial can still miss fewer treats over a whole summer (that's your challenge). But to tune it you'd need to know how long the summer is and how different the jars are. UCB1 has no dial.
8. **Your turn.** Three things to find. One: a kitten whose greedy run gets stuck, with a worse jar as her favorite after 100 dips. Two: a curiosity setting that misses fewer than 40 treats on average over a short summer of 1,000 dips. Three: one that misses fewer than 135 over a long summer of 10,000.
   *Try it:* For the first, use the greedy rule and Next kitten. For the others, set the curiosity dial and run the kittens for each summer. The tracker under the jars ticks each one.

### The world

Four jars with hidden chances of a treat: fish 50%, star 30%, moon 75%, heart 60% (the moon jar is best). Each kitten is a random seed; each jar has its own stream of luck per kitten, so every rule meets the same luck; Siggy has a separate coin for ties and exploring. Every rule first tastes each jar once (in the order fish, star, moon, heart). A single kitten gets 100 dips. The tour's story kitten is no. 53: the moon jar is empty on its first taste and greedy Siggy never returns to it; curious Siggy (ε = 0.25) ends with the moon jar as her favorite. The challenge starts on kitten no. 1, whose greedy run finds the moon jar. The curiosity dial runs 0 to 0.3 in steps of 0.01; at 0 the curious rule is exactly greedy. Many-kitten averages use kittens no. 1 to 200. Over 1,000 dips: greedy 72.1 missed treats (best jar is favorite for 65%), curious at 0.25 61.7, UCB1 66.4. Over 10,000 dips: greedy 697.6, curious at 0.25 539.6, UCB1 159.5; cost of the last stretch, per 1,000 dips: greedy 69.5, curious at 0.25 52.7, UCB1 4.5.

### What the glow means

Under each jar, the purple bar is Siggy's guess (her treats from that jar ÷ her dips into it); the numbers say the guess and the count. Under the benefit-of-the-doubt rule, a striped extension above the bar is her bonus, √(2 ln n ÷ dips into that jar); a caret means it reaches past the top. With the lids lifted, a green line marks the jar's real chance. After each dip a treat or the word "empty" pops up over the jar. The tallies count dips, treats and missed treats for the current kitten.

## The code the toy runs (exactly)

```js
// bandit.js: Siggy and the treat jars. The real code the toy runs.
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { stream, pick } from "./rng.js";

// Each jar gives a treat with its own hidden chance (rates[j]).
// Every jar has its own luck: her 5th dip into a jar turns out
// the same whichever way of choosing got her there. So for one
// kitten, every rule meets the same jars with the same luck.
export function makeJars(rates, seed) {
  const luck = rates.map((_, j) => stream(seed, j));
  return { rates, open: (j) => (luck[j]() < rates[j] ? 1 : 0) };
}

// What Siggy believes: how often she's tried each jar, and how
// many treats it gave. Her guess for a jar is its average.
export function fresh(k) {
  return { tries: Array(k).fill(0), treats: Array(k).fill(0), t: 0 };
}
export const guess = (b, j) => (b.tries[j] ? b.treats[j] / b.tries[j] : 0);

// The benefit of the doubt (UCB1, Auer and colleagues, 2002):
// big for a jar she's barely tried, shrinking as tries pile up.
export const doubt = (b, j) => Math.sqrt((2 * Math.log(b.t)) / b.tries[j]);

// The jar with the highest score; ties are broken by a coin.
function best(k, score, rand) {
  let top = -Infinity, ties = [];
  for (let j = 0; j < k; j++) {
    const s = score(j);
    if (s > top + 1e-12) { top = s; ties = [j]; }
    else if (Math.abs(s - top) <= 1e-12) ties.push(j);
  }
  return ties[pick(ties.length, rand)];
}

// Three ways to choose. Each first tastes every jar once.
//   greedy:  always the jar with the best average so far
//   epsilon: usually that, but a random jar a share eps of the time
//   ucb:     the best average plus the benefit of the doubt
export function choose(b, rule, rand, eps = 0.1) {
  const k = b.tries.length;
  const untried = b.tries.indexOf(0);
  if (untried >= 0) return untried;
  // (with eps = 0 she flips no coin, so she's exactly greedy)
  if (rule === "epsilon" && eps > 0 && rand() < eps) {
    return pick(k, rand);
  }
  if (rule === "ucb") return best(k, (j) => guess(b, j) + doubt(b, j), rand);
  return best(k, (j) => guess(b, j), rand);
}

// Missed treats (regret): how many fewer treats she expects than
// if she'd known the best jar from the start. Each dip into a worse
// jar costs the gap between its rate and the best rate.
export const cost = (rates, j) => Math.max(...rates) - rates[j];

// One kitten: her jars, her own coin (for ties and exploring),
// what she believes, and her running totals.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    beliefs: fresh(rates.length), treats: 0, missed: 0,
  };
}

// One dip. She chooses by `rule`, unless you choose jar j for her.
// Then she opens it and updates what she believes.
export function dip(kit, rule, eps, j = choose(kit.beliefs, rule, kit.dice, eps)) {
  const treat = kit.jars.open(j);
  const b = kit.beliefs;
  b.tries[j] += 1;
  b.treats[j] += treat;
  b.t += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j);
  return { j, treat };
}

// A whole run: `tries` dips, one kitten (one seed), one rule.
export function run(rates, rule, tries, seed, eps = 0.1) {
  const kit = kitten(rates, seed);
  const missed = [];
  for (let n = 0; n < tries; n++) {
    dip(kit, rule, eps);
    missed.push(kit.missed);
  }
  return { beliefs: kit.beliefs, missed, treats: kit.treats };
}
```

## The science, briefly

- Greedy picks the highest sample average; ε-greedy does so except that with probability ε it picks uniformly at random; UCB1 picks the highest average + √(2 ln n / n_j) after playing each arm once (Auer, Cesa-Bianchi & Fischer 2002, Figure 1, rewards in [0, 1]).
- Regret after n plays = n·μ* − Σ_j μ_j E[T_j(n)] (Auer et al. 2002, p. 236). UCB1's expected regret is bounded by a logarithm of n uniformly over time; a constant ε gives regret that grows linearly; a decreasing ε_n can give logarithmic regret but needs tuning (they found a well-tuned ε_n-greedy almost always best in experiments).
- Lai & Robbins (1985): for policies that must do well on every problem (consistent policies), expected regret must grow at least logarithmically, asymptotically, at a rate set by how hard the arms are to tell apart.
- Sutton & Barto (2018), §2.3: on 2,000 random 10-armed problems, greedy often got stuck and found the optimal action in about one-third of tasks; ε = 0.1 explored more and found it sooner. §2.7: UCB generally beat ε-greedy on that testbed but is hard to extend beyond bandits.
- History: Thompson (1933) asked how to allocate patients between two treatments while learning; Robbins (1952) restated the problem for statistics; the name comes from Bush & Mosteller's "two-armed bandit" learning experiments of the 1950s (via Lattimore & Szepesvári 2020). Robbins did not invent or name it.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.2 Stateless Algorithms: Multi-Armed Bandits, p. 391).
- Auer, Cesa-Bianchi & Fischer 2002, Machine Learning 47:235–256, doi:10.1023/A:1013689704352.
- Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (Chapter 2).
- Thompson 1933, Biometrika 25:285–294, doi:10.1093/biomet/25.3-4.285; Robbins 1952, Bull. AMS 58:527–535, doi:10.1090/S0002-9904-1952-09620-8; Lai & Robbins 1985, Adv. Appl. Math. 6:4–22, doi:10.1016/0196-8858(85)90002-8.
- Lattimore & Szepesvári, Bandit Algorithms, Cambridge 2020, https://tor-lattimore.com/downloads/book/book.pdf.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md

