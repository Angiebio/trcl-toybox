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

Toy 11.3 · about 15 minutes · Aggarwal §11.6, 11.6.2

Learn the Habit

Your goal: help Siggy build a habit for the best treat jar (90% odds of picking it) without locking onto a worse one. You choose how big her nudges are: press Start, then Step.

In Toy 11.1 Siggy kept a guess for each jar. Here she keeps odds of picking each jar and nudges them after every dip, a little more of whatever went better than usual. You'll see why comparing with her usual matters, and why too big a nudge backfires.

Start
Playing together? Before each Fast-forward, each of you guesses which jar Siggy will form a habit for (or none) and by which dip. The right jar wins; if you both get it, the closer dip wins and picks the next nudge size.

In the textbook: policy gradients · the gradient bandit algorithm · REINFORCE · a baseline

THE SAME FOUR JARS
fish
star
moon
heart
ODDS THAT GROW A HABIT
25% each
→
a habit

Kitten no. 9, ready: equal odds, 25% each. Press Step or Play.
Nudge size 0.80 · comparing with her usual

Dips
0 of 1,000
Treats
0
Her usual
none yet
Habit
none yet
Missed treats
0.0

25%

lean 0.00

treats 50%

FISH

25%

lean 0.00

treats 30%

STAR

25%

lean 0.00

treats 75%

MOON

25%

lean 0.00

treats 60%

HEART

Behind the lids: once her first dip sets her usual, this line works out what her next nudge would be on average, over every way that dip could go.

Step
Play
Fast-forward
Replay
Next kitten

Kitten no. 9 · 1,000 dips per kitten · bars: her odds of picking each jar · dashed line: 90%, a habit · dotted: where the bar was

Fig. 1. Four jars and one kitten. Under each jar, the purple bar is Siggy's odds of picking it (they always add up to 100%), and the small number is how much she leans toward it. She chooses by rolling those odds. With the lids lifted, each jar's chance of giving a treat appears under it (“treats 75%”), never on the bar: odds are what she'll do, not what a jar is worth. (Here “odds” means the everyday chance of picking a jar, adding up to 100%, not the statistician's odds ratio.)

Step 6 of 7 · Siggy says

Odds or guesses?

So which works better here, keeping odds or keeping guesses like Toy 11.1? Same 200 kittens, same jars, same luck, 1,000 dips each. Keeping odds has a price, too: a few of my kittens lock onto a worse jar, while in these 200 runs every benefit-of-the-doubt kitten ended favoring the moon jar; and over a short summer of just 100 dips, the greedy rule does better than I do.

Press “Run 200 kittens” at 0.80, then compare my missed treats with Toy 11.1's line under the table.

Back
Skip to free play
Next
WHAT SHE COMPARES WITH · the baseline
Compare each dip's pay with her usual
4 points just for dipping

Her usual is the average pay of her dips so far (a treat pays 1 point, an empty dip 0). Unticked, she measures every dip against 0. The 4 points are added to every dip, treat or not. Changing either replays this kitten from the start, with the same luck.

NUDGE SIZE · how far one surprise moves her (step size, α)
Nudge size
0.80

tiny (0.05)
huge (3.00)

16 sizes, closer together at the small end: 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40, 0.50, 0.60, 0.80, 1.00, 1.20, 1.60, 2.00, 2.50, 3.00. Moving it replays this kitten from the start.

THE LIDS · the hidden chances
Lift the lids (each jar's real chance, missed treats, the exact next nudge)

Missed treats, as in Toy 11.1: every dip into a worse jar adds the gap between its chance and the best jar's (0.15 for the heart jar instead of the moon jar), even when that dip gives a treat. Siggy never sees them while she learns.

Run 200 kittens
with 0.80, her usual

Not run yet.

a moon habit
a habit for a worse jar (color: which)
still deciding

Toy 11.1's rules kept a guess (an average) for each jar: greedy always picks the best average so far; curious does too, except that now and then it picks a jar at random; benefit of the doubt (UCB1) adds a bonus for jars tried less. On the same 200 kittens and jars, 1,000 dips each, missed treats on average: greedy 72.1 · curious (0.25) 61.7 · curious at its best setting (0.07) 36.6 · benefit of the doubt 66.4.

Fig. 2. 200 kittens (kittens no. 1 to 200), each with 1,000 dips at the same four jars and her own luck. Each square is one kitten at dip 1,000, colored by the jar she favors then: solid if her odds for it are 90% or more (a habit she still has; an earlier one may have faded), pale if she's still deciding, slashed if the habit is for a worse jar. Missed treats are counted as in Toy 11.1: every dip into a worse jar adds the gap between its chance and the moon jar's (the heart jar instead of the moon jar adds 0.15), whether or not that dip gave a treat. The nudge check works out each nudge to the moon jar's lean twice, on dips 2 to 100 of every kitten: once the way she compared and once the other way (her usual or 0), so both averages and both swings come from the very same dips.

Start the tour again

Try this

Three things to find.

Take Siggy's tour first; it's practice. From its last step on, and in free play, each one you find gets a tick that stays. Ticks count only for settings you made yourself.

1

A habit for a worse jar

Find a kitten whose odds for a worse jar reach 90% while she compares with her usual. (Kitten no. 1 at 0.80 never does; try Next kitten, or a bigger nudge.)

·

2

Every habit right, nearly

Move the nudge size and press Run 200 kittens: can you get at least 199 of the 200 kittens to end with a moon habit? (At 0.80, 191 do.)

·

3

Thriftier than Siggy

Find a nudge size where the 200 kittens miss fewer treats on average than Siggy's 0.80, which misses 22.8.

·

0 of 3 found so far.

More to try
Tick “4 points just for dipping” while she compares with her usual. Does anything change at all? Why not? (A clue: what happens to her usual?)
Kitten no. 9 against 0 formed a habit for the heart jar and later climbed out. At which nudge sizes does she stay stuck for all 1,000 dips?
Run 200 kittens against 0 at a tiny nudge (0.10). Does a small nudge make up for not comparing? What does it cost?
Watch one kitten at 0.05 for all 1,000 dips. Has she formed a habit? Is “too small” a danger, or just slow?
Is there a single nudge size that clears both lines, 2 and 3? What does that tell you about choosing one?

What just happened

You watched a habit grow out of surprises.

Siggy never kept a guess for any jar. She kept a lean toward each jar, shared her odds out from those leans, rolled the odds to choose, and after each dip nudged her leans by her surprise: the pay minus her usual. On average each nudge points toward more pay, and that is the whole idea of a policy gradient, the same idea as Ronald Williams's REINFORCE (1992) and, much bigger, part of how AlphaGo learned.

Comparing with her usual didn't change that average direction, but it calmed the nudges. At nudge size 0.80 the moon jar's lean swung by 0.14 a dip with her usual and by 0.22 on the same dips scored against 0, and 9 of 200 kittens ended with a habit for a worse jar instead of 66. Too big a nudge made her commit early: at 3, half the habits had formed by dip 8 and 58 kittens ended on a worse jar. Too small and she hardly decides: at 0.05, only 42 of 200 formed a moon habit in 1,000 dips. At 0.80, on these jars, she missed fewer treats over 1,000 dips than any of Toy 11.1's rules at any setting, though not over the first 100, where greedy did better. That's one set of jars: on Sutton and Barto's test problems (2,000 made-up ten-armed bandits), the benefit of the doubt (UCB) came out ahead. Policy gradients earn their keep beyond four jars, where a network chooses among thousands of words or a continuum of steering angles and a guess for every action is out of reach.

ON THE BENCH	IN THE TEXTBOOKS
a dip into a jar	an action (pulling an arm)
her odds of picking each jar	her policy, π (strictly, probabilities; “odds” is the everyday word here, not the statistician's ratio)
how much she leans toward a jar	an action preference, H (a score or logit)
turning leanings into odds	softmax (Toy 1.5), also called a Gibbs or Boltzmann distribution
pay: 1 point for a treat	a reward, R
her usual	the baseline, R̄ (the average reward so far)
surprise (pay minus usual)	reward minus baseline
nudge size	the step size, α (the learning rate)
the nudge	a stochastic gradient-ascent step: the gradient bandit algorithm, the simplest REINFORCE
a habit (odds of 90% or more)	a nearly deterministic policy (the 90% line is this toy's own)
committing early	premature convergence; “committal” behavior
missed treats	regret (strictly, pseudo-regret)
a kitten · a litter of 200	one run (one random seed) · 200 runs

The science below · optional

For the curious: the formulas and the sources.

You don't need any of this to play. Open a section if you want the formulas, the history or the fine print.

The formulas

Siggy's odds of picking jar j come from how much she leans toward each jar, by softmax:

oddsj = eleanj ÷ (elean1 + elean2 + elean3 + elean4)

Richard Sutton and Andrew Barto's textbook calls this “a soft-max distribution (i.e., Gibbs or Boltzmann distribution)” (2nd ed., §2.8, p. 37). After a dip into jar J that pays R, with surprise = R − usual and nudge size α:

leanJ ← leanJ + α × surprise × (1 − oddsJ)
leank ← leank − α × surprise × oddsk  for every other jar k

That's their gradient bandit algorithm (equations 2.11 and 2.12). Her usual is the average pay of her earlier dips, “up to but not including” this one, in the book's words. On her very first dip she has no earlier dips, so that dip counts as its own usual and teaches her nothing; the book starts the same way. (Strictly, a baseline shouldn't depend on the current dip at all, as Ronald Williams required in 1992; this bends that for one dip, and the only effect is that dip 1 moves nothing.)

Why does this climb toward more pay? Sutton and Barto show that the average nudge, over everything that could happen on a dip, equals the nudge size times the slope of her expected pay with respect to each lean: “the expected update of the gradient bandit algorithm is equal to the gradient of expected reward” (p. 40). Each real nudge is one noisy sample of that slope. The averaging only works because she picks by rolling her own odds, which is why this bench has no “you pick” button.

The 90% habit line is this toy's own. Nothing in the method stops there: when one jar is best, its preference keeps being “driven infinitely higher” (Sutton and Barto, p. 323), so the odds keep sharpening without ever reaching 100%.

Same direction, less noise (and a little more)

Why doesn't her usual change the average direction? Take any number b that doesn't depend on which jar she picks, and subtract it from every pay. For each jar, the part of the nudge that b contributes is −α × b × (1 if she picked that jar, else 0, minus its odds), and over her odds that averages to exactly zero, because she picks each jar exactly as often as its odds say. That holds for any such b; whether the swings shrink depends on b, and her usual is a good choice here. Sutton and Barto: the baseline “can be any scalar that does not depend on” the action (p. 39), and it “does not affect the expected update” but “does affect the variance of the update and thus the rate of convergence” (p. 40). With the lids lifted, the line under the jars works out that average both ways, exactly, from wherever the kitten stands: an average over every way the next dip could go, not a forecast of the next dip. The tests check the match from a thousand random spots.

The noise on this bench, at nudge size 0.80, dips 2 to 100 of all 200 kittens: comparing with her usual, the moon jar's lean moved +0.025 a dip on average with a typical swing (standard deviation) of 0.14. Scored against 0 on the very same dips: +0.027, swinging 0.22. With 4 points for dipping, scored against 0: swinging 1.33. The averages differ a little only by luck; the swings are the point. At the end of 1,000 dips, 9 kittens had a habit for a worse jar with her usual, 66 against 0, and 140 against 0 with the 4 points.

A baseline does more than calm things down. Wesley Chung and colleagues (2021) showed that where it sits also sets how quickly a learner commits: compare with something low, and most surprises come out positive, so whatever she picks becomes more likely “regardless of their quality”. They call that committal behavior, and it's exactly what the 4 points do against 0. With her usual, the 4 points change nothing at all: the same dips, the same odds, kitten for kitten (the page checks every one of the 200 at 0.80 and at 3). Sutton and Barto ran the same experiment with rewards shifted to about +4 (their Figure 2.5): with the baseline the shift had “absolutely no effect”; without it, performance was “significantly degraded”.

Does she ever climb out of a wrong habit?

Sometimes, on this bench. At nudge size 3, 109 of 200 kittens had a habit for a worse jar at some point, and 51 of them had climbed out by dip 1,000; at 0.80, 32 and 23. Kitten no. 53 at 3 never did: in 1,000 dips she tried the moon jar 1 time.

The theory is recent. Jincheng Mei and colleagues (NeurIPS 2024) proved that for the version without a baseline, comparing with 0, her chance of picking the best choice tends to 100% in the long run, with probability 1, at any fixed nudge size, as long as pay stays within bounds and no two choices are equally good on average. This bench meets those conditions with “Compare with her usual” unticked. But eventually can be a long time: at nudge size 3 with the 4 points against 0, 154 of 200 kittens still had a habit for a worse jar after 1,000 dips, and in the paper's own runs with big steps some were still near a wrong choice after a million. Dorian Baudry and colleagues (NeurIPS 2025) showed, for two choices, a sharp threshold: past a step size about as big as the gap between them, the cost can grow much faster on some problems. With more choices the picture is more complicated; they expect the threshold to shrink as choices are added. For the version with her usual and a big nudge, this toy's default, our fact desk found no theorem either way.

Older learners that nudge the odds themselves, rather than leanings, can lock in for good. Williams (1992, p. 244) notes that the classic “linear reward-inaction” learning automaton always has “a nonzero probability of its converging to an inferior choice of action”.

Odds or guesses: which is better? It depends

On these jars, over 1,000 dips (kittens no. 1 to 200), keeping odds at nudge size 0.80 missed 22.8 treats on average. Toy 11.1's rules on the same kittens: greedy 72.1, curious at 0.25 61.7, the benefit of the doubt (UCB1) 66.4, and curiosity at its best setting (0.07) 36.6. The best nudge size on the slider, 0.60, missed 20.9.

The other side of the ledger. Over only the first 100 dips, greedy missed 8.7, curiosity at 0.07 8.0, and odds at 0.80 9.4 (UCB1, 13.7). At 0.80, 9 of 200 kittens locked onto a worse jar, while every one of UCB1's kittens ended favoring the moon jar. And the nudge size needed tuning, as the curiosity dial does; both were tuned on these same 200 kittens, which flatters both.

Elsewhere the ranking changes. On Sutton and Barto's test problems (ten arms, 1,000 steps), well-tuned UCB came out ahead of the gradient bandit, and every method did best “at an intermediate value of their parameter, neither too large nor too small”; their verdict: “Overall, on this problem, UCB seems to perform best” (Figure 2.6, pp. 42–43). The real reasons to keep odds show up beyond bandits (their §13.1): odds can approach a sure choice, where ε-greedy always keeps a share of random picks; the best behavior can be random on purpose, as in bluffing at poker; and odds stretch naturally to actions that come in a continuum, such as how far to turn a steering wheel (their §13.7; Aggarwal's §11.6.4, “Continuous Action Spaces”).

Where this goes in deep learning

Replace Siggy's four leanings with the outputs of a neural network, and the same nudge, pushed back through the network's weights, is Williams's REINFORCE (1992). In a bandit like this one, as Mei and colleagues put it, REINFORCE “becomes equivalent to the stochastic gradient bandit algorithm”. In tasks with many steps, the pay may come long after the move, and her usual becomes a learned estimate for each situation: actor-critic methods, Aggarwal's §11.6.3. Richard Sutton, David McAllester, Satinder Singh and Yishay Mansour (2000) showed how to follow this slope when a learned function holds the odds; Sutton and Barto note that Peter Marbach and John Tsitsiklis reached the same theorem first.

DeepMind's AlphaGo (2016) improved its move-picking network “by policy gradient reinforcement learning”, updating it “using the REINFORCE algorithm” with a baseline. Telling detail: in its search the team used the earlier network trained on human moves, which “performed better”, presumably because the reinforcement-learned one “optimizes for the single best move”. A strong habit, in this toy's words. OpenAI's InstructGPT (2022) was fine-tuned with PPO, which its authors call “a new family of policy gradient methods”, in what the InstructGPT paper calls “a bandit environment”: each prompt and answer is one dip, a learned judge's score is the pay, and a penalty keeps the model from drifting too far from where it started.

In Aggarwal's chapter this is §11.6, “Policy Gradient Methods” (p. 407); the kind of nudge Siggy makes is his §11.6.2, “Likelihood Ratio Methods” (p. 409).

How this toy's numbers are made

The jars are Toy 11.1's: fish 50%, star 30%, moon 75%, heart 60%. Each kitten is a random seed, and every jar has its own stream of luck per kitten, shared with Toy 11.1, so kitten no. 53 meets the same jar luck in both toys. Siggy's dice, for rolling her odds, are a separate stream. A kitten gets 1,000 dips, on the bench or in a litter; a litter is always kittens no. 1 to 200, so the numbers on this page don't change when you reload it.

Odds are printed as whole percents that add up to exactly 100, and a jar never prints at 90% until it has really reached 90%; odds that round to 0 or 100 print as “<1%” and “>99%”, because softmax odds never reach either end. The nudge check uses dips 2 to 100 of each kitten, 19,800 nudges in all, and scores each the way she did and the other way, on the same jar and the same pay. At build time the page runs all 16 nudge sizes three ways (with her usual, against 0, and against 0 with 4 points): 48 litters, 9,600,000 dips. Line 2 is cleared by nudge sizes 0.15 to 0.30 and line 3 by 0.50 to 0.60, all with her usual; nothing against 0 clears either, and no preset in the tour does. With other jars, other numbers.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §11.6, p. 407; §11.6.2, p. 409. The other sources below are this toy's, not the book's.
Richard S. Sutton and Andrew G. Barto, Reinforcement Learning: An Introduction, 2nd ed. (MIT Press, 2018), free online. §2.8 (pp. 37–40), Figure 2.6 (p. 42), Chapter 13.
Ronald J. Williams, “Simple statistical gradient-following algorithms for connectionist reinforcement learning,” Machine Learning 8 (1992): 229–256, doi:10.1007/BF00992696.
Richard S. Sutton, Temporal Credit Assignment in Reinforcement Learning, PhD thesis, University of Massachusetts Amherst (1984), scan. Reinforcement comparison.
Wesley Chung, Valentin Thomas, Marlos C. Machado and Nicolas Le Roux, “Beyond variance reduction: understanding the true impact of baselines on policy optimization,” ICML 2021, PMLR 139: 1999–2009, proceedings.
Jincheng Mei and colleagues, “Small steps no more: global convergence of stochastic gradient bandits for arbitrary learning rates,” NeurIPS 2024, doi:10.52202/079017-2371.
Dorian Baudry, Emmeran Johnson, Simon Vary, Ciara Pike-Burke and Patrick Rebeschini, “Does stochastic gradient really succeed for bandits?” NeurIPS 2025, proceedings.
Richard S. Sutton, David McAllester, Satinder Singh and Yishay Mansour, “Policy gradient methods for reinforcement learning with function approximation,” Advances in Neural Information Processing Systems 12 (2000): 1057–1063.
David Silver and colleagues, “Mastering the game of Go with deep neural networks and tree search,” Nature 529 (2016): 484–489, doi:10.1038/nature16961.
John Schulman and colleagues, “Proximal policy optimization algorithms” (2017), arXiv:1707.06347; Long Ouyang and colleagues, “Training language models to follow instructions with human feedback” (2022), arXiv:2203.02155.
The full fact packet, with quotes and confidence notes: research/toy-11-facts.md (section 7).

Peek at the code

Odds, a roll and a nudge, in 67 lines.

This is the exact code the toy runs for every dip, with no machine-learning library: plain JavaScript you can read top to bottom. The jars and their luck come from Toy 11.1's bandit.js. You don't need it to play.

Show the code
// gradient.js: Siggy keeps odds instead of guesses. The real code
// the toy runs (a policy gradient: the gradient bandit).
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { cost, makeJars } from "./bandit.js";
import { stream } from "./rng.js";

// Her odds of picking each jar come from how much she leans toward
// it, by softmax (Toy 1.5): lean harder, better odds. The odds always
// add up to 1, and leaning more toward every jar changes nothing.
export function odds(lean) {
  const top = Math.max(...lean); // taking it off keeps exp() safe
  const e = lean.map((h) => Math.exp(h - top));
  const total = e.reduce((s, v) => s + v, 0);
  return e.map((v) => v / total);
}

// She rolls her odds to choose: a jar at 70% gets about 7 dips in 10.
export function roll(p, rand) {
  let r = rand();
  for (let j = 0; j < p.length - 1; j++) {
    r -= p[j];
    if (r < 0) return j;
  }
  return p.length - 1;
}

// The nudge (Sutton and Barto's gradient bandit, 2018, §2.8).
// Surprise is her pay minus what she compares it with. The jar she
// picked moves by step × surprise × (1 − its odds); every other jar
// moves the other way, by step × surprise × its own odds.
export function nudge(lean, p, j, surprise, step) {
  return lean.map((h, a) =>
    h + step * surprise * ((a === j ? 1 : 0) - p[a]));
}

// One kitten: Toy 11.1's jars with the same luck (bandit.js), her
// own dice, no leaning yet (so even odds), and her usual: the
// average pay of her dips so far.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    lean: rates.map(() => 0), usual: 0, dips: 0,
    tries: rates.map(() => 0), treats: 0, missed: 0,
  };
}

// One dip. A treat pays 1 point and an empty dip 0, plus `bonus`
// points just for dipping. With compare off she measures her pay
// against 0 instead of against her usual.
export function dip(kit, { step, compare = true, bonus = 0 }) {
  const p = odds(kit.lean);
  const j = roll(p, kit.dice);
  const treat = kit.jars.open(j);
  const pay = treat + bonus;
  // her first dip has nothing before it, so it is its own usual
  // (Sutton and Barto start the same way): no surprise, no nudge
  const usual = kit.dips ? kit.usual : pay;
  const against = compare ? usual : 0;
  const surprise = pay - against;
  kit.lean = nudge(kit.lean, p, j, surprise, step);
  kit.dips += 1;
  kit.usual += (pay - kit.usual) / kit.dips;
  kit.tries[j] += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j); // Toy 11.1's missed treats
  return { j, treat, pay, usual, against, surprise, before: p };
}

Fig. 3. gradient.js, imported into this page from the same file the bench and the 200-kitten litters use.

From Rummage's history drawer · 1992

A rule whose name spells out the rule.

In 1992 Ronald J. Williams, of Northeastern University's College of Computer Science in Boston, published a family of learning rules for networks that act by chance, like Siggy rolling her odds. He named them REINFORCE and spelled the acronym out in full: “REward Increment = Nonnegative Factor × Offset Reinforcement × Characteristic Eligibility.” Read it against the bench: the nudge equals the nudge size, times the surprise (pay offset by a baseline), times how much that jar's odds respond.

Williams built a baseline into the rule, and pointed to a strategy Richard Sutton had studied in his 1984 thesis, comparing each reward with the rewards you've been getting. Sutton called it reinforcement comparison. It is generally believed, Williams wrote, to give “superior performance in general”. Siggy's usual is that comparison, in a kitten's words.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/policy/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 11.2
Siggy's Maze
Next · Toy 11.4 →
The Loophole

Chapter 11 · Deep Reinforcement Learning

11.1
Which Treat Jar?
11.2
Siggy's Maze
11.3
Learn the Habit
you're here
11.4
The Loophole

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Learn the Habit · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/policy/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 11.3, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/policy (MIT).

## The learner's goal

Help Siggy, a cartoon black kitten, build a habit for the best of four treat jars (90% odds of picking it) without locking onto a worse one; the learner chooses how big her nudges are. The jars are fish, star, moon, heart, the same jars and luck as Toy 11.1. She keeps odds of picking each jar (a softmax over how much she leans toward each), rolls them to choose, and after every dip nudges them: up for the jar she picked if its pay beat her usual (her average pay so far), down if not (Sutton and Barto's gradient bandit, the simplest REINFORCE). The learner presses Step, Play or Fast-forward, and can change the nudge size (step size α), whether she compares with her usual or with 0 (the baseline), and whether every dip pays 4 extra points. Then three things to find: (1) a kitten who forms a habit (odds of 90% or more) for a worse jar while comparing with her usual; (2) a nudge size where at least 199 of 200 kittens end 1,000 dips with a moon habit; (3) a nudge size where the 200 kittens miss fewer treats on average than the tour's 0.80 (22.8).

## How to help

- Ask before telling: "before you press Fast-forward, which jar do you think she'll form a habit for, and roughly by which dip?"
- Don't hand over a nudge size that clears line 2 or 3 unless asked outright. Hints that keep the thinking theirs: a big nudge learns fast but can commit to whatever got lucky early; a tiny one rarely goes wrong but may not decide within 1,000 dips; the safest setting and the thriftiest setting need not be the same.
- On the baseline, be precise: comparing with any number fixed before she picks (her usual, 0, anything that doesn't depend on which jar she picked) leaves the AVERAGE nudge unchanged. A good comparison, like her usual here, shrinks the swing; a bad one can grow it (against 0 with 4 bonus points is effectively a comparison 4 below her pay, and the swings balloon). With the lids lifted the page works out the average next nudge exactly both ways (an average over every way the next dip could go, not a prediction of the next dip). But it's not only noise: a low comparison makes most surprises positive, so she commits to whatever she does (Chung et al. 2021 call it committal behavior); that's what the 4 points do against 0, while with her usual they change nothing at all.
- Don't say a big nudge makes her stuck "forever". For the version without a baseline (comparing with 0), bounded pay and no ties, Mei et al. (NeurIPS 2024) proved her chance of picking the best jar tends to 100% in the long run, with probability 1, at any fixed nudge size; but the long run can be very long. Baudry et al. (NeurIPS 2025) found a sharp step-size threshold, about the size of the gap, for two arms; with more arms it is more complicated. For the version with her usual and a big nudge, no theorem either way was found. On this bench at 3, 109 of 200 kittens had a worse-jar habit at some point and 51 climbed out within 1,000 dips.
- Be honest about which is better, odds or guesses: it depends. Here, over 1,000 dips, odds at 0.80 missed 22.8 treats on average against greedy 72.1, curious (0.25) 61.7 and UCB1 66.4; but over the first 100 dips greedy did better, 9 of 200 odds-kittens locked onto a worse jar, and UCB1's kittens all ended favoring the best jar. On Sutton and Barto's 10-armed testbed, UCB "seems to perform best". Policy methods earn their keep beyond bandits (huge or continuous action spaces, deliberately random policies, networks).
- She must choose by rolling her own odds; the expected nudge equals the gradient of expected pay only then. That's why the page has no 'you pick' mode.
- "Odds" on this page means probabilities of picking each jar (the everyday word), not the statistician's p/(1−p). The 90% habit line is the toy's own convention, not part of the method.
- Challenge ticks count only in the last tour step ("Your turn") and in free play, for settings the learner changed since the bench last took a preset. Changing the nudge size, the comparison or the 4 points replays the current kitten from the start with the same luck.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). Reinforcing what beat expectations, and the danger of praising everything, map onto habits, incentives and training; keep the math optional.

## What the toy shows

Policy gradients: Siggy keeps odds instead of guesses and nudges them after every dip. Why comparing with her usual matters, and why too big a nudge backfires.

### The guided tour (what Siggy says, step by step)

1. **Odds, not guesses.** The same four jars as Toy 11.1, with the same luck. But this time I don't keep a guess for each jar. I keep odds: how likely I am to pick each one. They start at 25% each, so my first dips are a roll of the dice. After each dip I compare its pay with my usual. Better? I nudge that jar's odds up. Worse? Down. The same? No change. My very first dip only sets my usual.
   *Try it:* Press Step ten times, slowly. After each dip, read the line beside my face: which jar's odds went up or down, and what happened to the other three?
2. **Better than usual?** Under each bar is my lean toward that jar, and my odds are shared out from the four leans. A treat pays 1 point, an empty dip 0, and my usual is my average pay so far. The surprise is pay minus usual: a treat when my usual is 0.6 is +0.4, an empty dip −0.6. The surprise moves my lean toward that jar, and my leans toward the others the opposite way. Then the odds are shared out again, so the other bars usually, though not always, move the other way. When one jar's odds reach 90%, I'll call it a habit.
   *Try it:* Press Play or Fast-forward and watch the bars. Which jar do I form a habit for, and by which dip? Then lift the lids.
3. **Without my usual.** What if I don't compare with my usual, and measure every dip against 0 instead? Then every treat is good news, even a treat from the star jar, and an empty dip teaches me nothing at all. Now add 4 points just for dipping. Every dip is good news, so whatever I just did, I do more of.
   *Try it:* Press Play: where do my odds go this time? Then tick “4 points just for dipping” and press Replay. Last, tick “Compare with my usual” again, keep the 4 points, and Replay once more.
4. **Same direction, less noise.** One kitten is luck, so here are 200 kittens with 1,000 dips each. Comparing with my usual doesn't change which way a nudge points on average: it takes the same amount off every surprise, and over all the ways a dip can turn out, that evens out. What it changes is the noise, how wildly a single nudge can swing.
   *Try it:* Press “Run 200 kittens”, under the controls. Then untick “Compare with my usual” and run them again. Which row has more kittens with a habit for a worse jar? Read the nudge check under the table.
   *Note:* With the lids lifted, the line under the jars works out what my next nudge would be on average, over every way the next dip could go, both ways. The two averages match to every digit.
5. **Too big a nudge.** Big nudges learn fast. Too fast: one lucky treat early on and that jar's odds shoot up, and I try the others so rarely that I can stay wrong for hundreds of dips. Here's kitten no. 53 again, the one greedy Siggy got stuck with in Toy 11.1, with my nudge size turned up to 3.
   *Try it:* Press Play. Then press “Run 200 kittens” at this nudge size. How many end with a habit for a worse jar, and how early do habits form?
6. **Odds or guesses?** So which works better here, keeping odds or keeping guesses like Toy 11.1? Same 200 kittens, same jars, same luck, 1,000 dips each. Keeping odds has a price, too: a few of my kittens lock onto a worse jar, while in these 200 runs every benefit-of-the-doubt kitten ended favoring the moon jar; and over a short summer of just 100 dips, the greedy rule does better than I do.
   *Try it:* Press “Run 200 kittens” at 0.80, then compare my missed treats with Toy 11.1's line under the table.
7. **Your turn.** Three things to find. One: a kitten who forms a habit for a worse jar while comparing with her usual. Two: a nudge size where at least 199 of the 200 kittens end with a habit for the moon jar. Three: a nudge size where the 200 kittens miss fewer treats on average than my 0.80 did.
   *Try it:* For the first, try Next kitten, or a bigger nudge. For the others, move the nudge size and press Run 200 kittens. The tracker under the jars ticks each one.

### The world

Four jars with hidden chances of a treat: fish 50%, star 30%, moon 75%, heart 60% (the moon jar is best). A treat pays 1 point, an empty dip 0, plus 4 if "4 points just for dipping" is ticked. Each kitten is a random seed; each jar has its own stream of luck per kitten, shared with Toy 11.1; Siggy's dice for rolling her odds are a separate stream. Every kitten gets 1,000 dips. She starts leaning toward no jar (odds 25% each). Her usual is the average pay of her earlier dips; her first dip counts as its own usual, so it moves nothing. The nudge-size slider has 16 stops: 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40, 0.50, 0.60, 0.80, 1.00, 1.20, 1.60, 2.00, 2.50, 3.00. The tour's story kitten is no. 9 (at 0.80 with her usual she forms a moon habit; against 0 she forms a habit for a worse jar first and later climbs out); kitten no. 53 at 3 forms a heart habit within a few dips and keeps it; the challenge starts on kitten no. 1 at 0.80, who never forms a worse-jar habit. Litters are kittens no. 1 to 200. At 0.80 with her usual: 191 moon habits, 9 worse-jar habits, 22.8 missed treats on average; against 0: 133, 66, 66.1. At 3 with her usual: 141, 58, half the habits formed by dip 8. Line 2 is cleared (with her usual) by nudge sizes 0.15, 0.20, 0.25, 0.30; line 3 by 0.50, 0.60; nothing against 0 clears either.

### What the glow means

Under each jar, the purple bar is Siggy's odds of picking it (they add up to 100%; printed as whole percents by largest remainder, never shown at 90% before reaching it, and "<1%" or ">99%" rather than 0 or 100); a dashed line marks 90% (a habit), and a jar with a habit glows; a dotted mark shows where the bar was before the last dip, and a small ▲ or ▼ says by how many percentage points it moved. The small "lean" number is her preference for that jar. With the lids lifted, each jar's real chance of a treat appears under it as "treats 75%" (never on the bar), missed treats show in the tallies, and a line under the jars gives the average and the swing of her next nudge to the moon jar's lean, over every way the next dip could go, worked out exactly from the hidden chances, both with her usual and against 0. In the 200-kitten figure each square is one kitten after 1,000 dips, colored by the jar she favors: solid for a habit, pale while still deciding, slashed for a habit for a worse jar. The nudge check under the table scores dips 2 to 100 of every kitten two ways (her way and the other comparison, same jar, same pay) and prints each way's average and swing (standard deviation).

## The code the toy runs (exactly)

```js
// gradient.js: Siggy keeps odds instead of guesses. The real code
// the toy runs (a policy gradient: the gradient bandit).
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { cost, makeJars } from "./bandit.js";
import { stream } from "./rng.js";

// Her odds of picking each jar come from how much she leans toward
// it, by softmax (Toy 1.5): lean harder, better odds. The odds always
// add up to 1, and leaning more toward every jar changes nothing.
export function odds(lean) {
  const top = Math.max(...lean); // taking it off keeps exp() safe
  const e = lean.map((h) => Math.exp(h - top));
  const total = e.reduce((s, v) => s + v, 0);
  return e.map((v) => v / total);
}

// She rolls her odds to choose: a jar at 70% gets about 7 dips in 10.
export function roll(p, rand) {
  let r = rand();
  for (let j = 0; j < p.length - 1; j++) {
    r -= p[j];
    if (r < 0) return j;
  }
  return p.length - 1;
}

// The nudge (Sutton and Barto's gradient bandit, 2018, §2.8).
// Surprise is her pay minus what she compares it with. The jar she
// picked moves by step × surprise × (1 − its odds); every other jar
// moves the other way, by step × surprise × its own odds.
export function nudge(lean, p, j, surprise, step) {
  return lean.map((h, a) =>
    h + step * surprise * ((a === j ? 1 : 0) - p[a]));
}

// One kitten: Toy 11.1's jars with the same luck (bandit.js), her
// own dice, no leaning yet (so even odds), and her usual: the
// average pay of her dips so far.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    lean: rates.map(() => 0), usual: 0, dips: 0,
    tries: rates.map(() => 0), treats: 0, missed: 0,
  };
}

// One dip. A treat pays 1 point and an empty dip 0, plus `bonus`
// points just for dipping. With compare off she measures her pay
// against 0 instead of against her usual.
export function dip(kit, { step, compare = true, bonus = 0 }) {
  const p = odds(kit.lean);
  const j = roll(p, kit.dice);
  const treat = kit.jars.open(j);
  const pay = treat + bonus;
  // her first dip has nothing before it, so it is its own usual
  // (Sutton and Barto start the same way): no surprise, no nudge
  const usual = kit.dips ? kit.usual : pay;
  const against = compare ? usual : 0;
  const surprise = pay - against;
  kit.lean = nudge(kit.lean, p, j, surprise, step);
  kit.dips += 1;
  kit.usual += (pay - kit.usual) / kit.dips;
  kit.tries[j] += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j); // Toy 11.1's missed treats
  return { j, treat, pay, usual, against, surprise, before: p };
}
```

## The science, briefly

- Softmax odds π(a) = e^{H(a)} / Σ_b e^{H(b)}; after a dip into A with reward R: H(A) += α(R − R̄)(1 − π(A)), H(b) −= α(R − R̄)π(b) for b ≠ A (Sutton & Barto 2018, §2.8, eqs. 2.11–2.12; R̄ is the average of earlier rewards, R̄_1 = R_1).
- The expected update equals the gradient of expected reward, so the rule is stochastic gradient ascent (S&B pp. 38–40). Any baseline that doesn't depend on the chosen action leaves the expected update unchanged and changes its variance (p. 40). Chung, Thomas, Machado & Le Roux (ICML 2021): the baseline also changes committal behavior, and for natural policy gradient it can decide convergence.
- Global convergence of the stochastic gradient bandit to the best arm was proved for small constant steps (Mei et al., ICML 2023) and for any constant step (Mei et al., NeurIPS 2024), both for the version without a baseline, with bounded rewards and distinct means. Baudry et al. (NeurIPS 2025): past a step size on the order of the reward gap, regret can grow polynomially on some instances.
- REINFORCE (Williams 1992): Δw = α(r − b)∂ln g/∂w, "REward Increment = Nonnegative Factor × Offset Reinforcement × Characteristic Eligibility"; in a bandit it is the gradient bandit. Sutton (1984) studied reinforcement comparison. The policy gradient theorem: Marbach & Tsitsiklis, then independently Sutton, McAllester, Singh & Mansour (2000). AlphaGo's RL policy network used REINFORCE with a baseline (Silver et al. 2016); InstructGPT was fine-tuned with PPO, a policy-gradient method, in what its authors call a bandit environment (Ouyang et al. 2022; Schulman et al. 2017).
- Aggarwal 2nd ed.: §11.6 Policy Gradient Methods (p. 407), §11.6.2 Likelihood Ratio Methods (p. 409), §11.6.3 Actor-Critic Methods (p. 411), §11.6.4 Continuous Action Spaces (p. 413). The book's reference list includes Williams 1992, Sutton et al. 2000 and Silver et al. 2016; the other sources here are the toy's own.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.6, p. 407; §11.6.2, p. 409).
- Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (§2.8, Figure 2.6, Chapter 13).
- Williams 1992, Machine Learning 8:229–256, doi:10.1007/BF00992696.
- Chung, Thomas, Machado & Le Roux 2021, ICML, PMLR 139:1999–2009, https://proceedings.mlr.press/v139/chung21a.html.
- Mei et al. 2024, NeurIPS, doi:10.52202/079017-2371 (arXiv:2502.07141); Mei et al. 2023, ICML, PMLR 202 (arXiv:2402.17235); Baudry et al. 2025, NeurIPS.
- Silver et al. 2016, Nature 529:484–489, doi:10.1038/nature16961; Schulman et al. 2017, arXiv:1707.06347; Ouyang et al. 2022, arXiv:2203.02155.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md (section 7).

