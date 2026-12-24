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
All toys › Chapter 5: Learning the lesson, not the answers

Toy 5.5 · about 12 minutes · Aggarwal §5.5.4

Practice with Missing Whiskers

Your goal: help Siggy predict how far a toy mouse slides when she bats it, on slides she's never seen, by switching her whiskers off at random while she practices.

Her whiskers are the helper neurons in a small network. Switching them off at random during practice is called dropout. You'll see it make her worse at practice and, often, better on new slides; you'll see why; and you'll find where it doesn't help.

Start
Playing together? One of you picks a keep probability and predicts whether dropout will win on the new slides; the other presses Practice.

PRACTICE: 8 SLIDES
batted mouse
THEN: 40 NEW SLIDES

Guess them well too, by practicing with whiskers missing.

On the bench
How far the mouse slides

0
0.5
1
0
0.5
1
1.5
how hard she bats it →
where it stops (from the chalk mark)
Network
	practice ouch	new-slide ouch
no dropout	0.0001	0.0199
with dropout keep 0.80	0.0091	0.0109

On the new slides, dropout did better this time.

Fig. 1. Across: how hard Siggy bats the toy mouse. Up: where it stops, measured from a chalk mark on the rug (below 0: short of the mark). Purple dots are her eight practice slides; small hollow dots are forty new slides she never practices on. The dashed purple line is the guess of the network that practiced without dropout; the orange line, the one that practiced with it. Drag along the graph to read both guesses. The ouch measures how far off the guesses are, smaller is better (half each squared miss, averaged); both networks are scored with every whisker in.

Step 6 of 8 · Siggy says

256 teams in one

With eight whiskers there are 256 possible teams, and every practice slide trained one of them, all sharing the same pulls. Using every whisker with no extra scaling is the same as averaging all 256 teams, each weighted by how likely it was. Here that's exact, because my guess is a plain sum of what my whiskers send and nothing bends after them. Without the 1.25, the teams' average would give my whiskers only 0.8 of their share.

Press “Show the 256-team average”. Does it land on my dropout guess? Then show a few single teams.

When something bends after the dropped layer (more S-shaped layers, or an S on the final answer), the full network is only an approximation to that average. It works well in practice, but there's no general proof it's close.

Back
Skip to free play
Next
PRACTICE · both networks, the same slides, the same start
Keep
0.80

The chance each whisker stays in for a practice slide. 1 means no dropout.

Practice (8,000 rounds)
Start over
8,000 rounds done

A CROWD OF TEAMS · every way to leave whiskers out
Show the 256-team average
Show five single teams, faintly

SIGGY'S WHISKERS · the dropout network's eight helpers; tap one to switch it off in both
strength
0.85
Siggy

Tap a whisker to switch it off in both networks (at test time).

Start the tour again

Try this

When does dropout earn its keep?

The tour's last step gives Siggy new practice slides and a new start, with dropout off. Find a keep probability where dropout beats no dropout on the new slides, then one where it does worse. Then, with both networks practiced, find the single whisker whose loss hurts the no-dropout guess the most. The tracker under the graph ticks each part.

Take me to the challenge

0 of 3 parts done so far.

More to try
Switch off two or three whiskers at once. How many can the dropout network lose before its guess goes wrong?
In free play, switch the scaling to the 2014 paper's way and practice again. Does the new-slide ouch change much?
With 24 practice slides, try every keep from 0.5 to 0.95. Is there any keep where dropout wins? (Careful: the more settings you try against the same 40 new slides, the more they become check slides, and the best score you find flatters a little.)
Set the keep to 0.3. What does the dropout guess look like? Why might too little practice per whisker do that?
Playing together? One of you hides the new-slide column with a hand; the other guesses from the curves alone which network will win.

What just happened

Missing whiskers made a better guesser, this time.

Without dropout, Siggy's network bent its guess to catch every practice slide, bumps and all, and did worse on slides it hadn't seen: it memorized. Inside, some of its whiskers made big pushes up and big pulls down that nearly cancelled, so losing the wrong one could wreck the guess, while losing others hardly mattered.

With dropout, every practice slide drew a fresh random team of whiskers, so none could rely on a particular partner being there. Practice got harder, the guess got smoother, and on the new slides it usually did better. At test time every whisker takes part, which here is exactly the average of all 256 teams. And it isn't magic: drop too much, or give the network plenty of practice slides, and dropout can make things worse.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a whisker	hⱼ	a hidden unit
switching whiskers off at random in practice	rⱼ = 1 or 0	dropout
keep	p	the retention probability (libraries often set the drop rate, 1 − p)
sending 1/keep as much	hⱼ · rⱼ / p	inverted dropout
practice slides / new slides		training set / test set
memorizing the bumps		overfitting
whiskers propping each other up		co-adaptation
a team		a thinned network
the 256-team average		model averaging (the weight scaling inference rule)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

Exactly what the scaling does

In practice, each whisker j gets a coin flip rⱼ that comes up 1 with probability p (the keep) and 0 otherwise, fresh for every slide. Siggy's guess is then c + Σ vⱼ · rⱼ · hⱼ / p. On average rⱼ / p is 1, so for a given bat and given pulls her total is c + Σ vⱼhⱼ on average: exactly what she computes at test time with every whisker in and no scaling. For example, a whisker that normally sends 4 sends 5 four times out of five and 0 otherwise: 4 on average. Single guesses still swing, and those misses shape what she learns, which is why dropout changes the training at all. That's inverted dropout, the way libraries do it.

The 2014 paper by Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever and Ruslan Salakhutdinov did it the other way round: “If a unit is retained with probability p during training, the outgoing weights of that unit are multiplied by p at test time.” Both make practice and test match on average. Watch the names: in that paper p is the chance a unit stays; PyTorch's dropout layer takes p as “probability of an element to be zeroed” and Keras takes a “rate” of units to drop, and both scale the survivors up by 1/(1 − that number) during training.

The crowd view: 256 teams in one

With n whiskers there are 2ⁿ ways to leave some out. The 2014 paper describes training with dropout as “training a collection of 2^n thinned networks with extensive weight sharing, where each thinned network gets trained very rarely, if at all.” At test time, using every unit with scaled weights stands in for averaging them all.

How good is that stand-in? Here it's exact: Siggy's guess is a plain sum of what her whiskers send, and only that one layer is dropped, so the probability-weighted average of all 256 teams equals the full network (Pierre Baldi and Peter Sadowski showed this kind of linear case in 2014; the page checks it when it's built, and the tests check it by listing all 256 teams). With one hidden layer and a softmax output, Hinton and colleagues noted in 2012 that it equals a geometric mean of the teams' answers instead (renormalized to add up to 1, as Goodfellow and colleagues spell out). When something bends after the dropped layer, it's an approximation; Ian Goodfellow, Yoshua Bengio and Aaron Courville wrote that “there is not yet any theoretical argument for the accuracy of this approximate inference rule in deep nonlinear networks, but empirically it performs very well.”

Why it can help: whiskers that can't lean on each other

The 2012 paper's own explanation: dropout “prevents complex co-adaptations in which a feature detector is only helpful in the context of several other specific feature detectors. Instead, each neuron learns to detect a feature that is generally helpful for producing the correct answer given the combinatorially large variety of internal contexts in which it must operate.”

We measured two things in the toy that fit that story (evidence, not proof). Over all 40 runs, the no-dropout network's whiskers sent signals about 10.5 times bigger than what they added up to (big pushes cancelling); with dropout, about 1.4 times. Switching off the worst whisker raised the new-slide ouch by 0.343 on average without dropout and 0.008 with it, and the dropout network was the sturdier one in 40 of 40 runs.

When it doesn't help

Over 40 runs with 8 practice slides, dropout lowered the new-slide ouch in 35 at keep 0.8, 29 at 0.65 and 24 at 0.5. With 24 practice slides: 28, 21 and 15. More dropout isn't more help, and more data leaves less to fix.

The papers say the same. Srivastava and colleagues found that “for extremely small data sets (100, 500) dropout does not give any improvements”, that a dropout network “typically takes 2-3 times longer to train”, and that Bayesian neural networks did better than dropout on a small genetics dataset. Goodfellow and colleagues add that dropout “reduces the effective capacity of a model”, so it usually needs a bigger one, and that “for very large datasets, regularization confers little reduction in generalization error.”

What we measured, and its limits

One caution about our own comparison: every run is scored on the same 40 new slides, and if you pick the keep by looking at those scores, they become check slides (a validation set). A fair final score would need fresh slides that weren't used to choose anything.

Each run: a fresh network (one clue, eight tanh whiskers, a plain sum for the guess) from its own seed; its own 8 or 24 practice slides; 8,000 rounds of practice at a learning rate of 0.2 on all the slides at once; dropout on the whiskers only, with inverted scaling; the same 40 new slides for every run. The slides are made up: a smooth curve, bumped up or down by up to 0.25. This is one tiny network doing curve-fitting, not a picture-recognizer with millions of numbers, and the keep that works best here says nothing about the keep that works best anywhere else.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Dropout is §5.5.4 (p. 185), inside §5.5, ensemble methods; randomized connection dropping is §5.5.3. (The 1st edition numbers these differently.)
Geoffrey E. Hinton, Nitish Srivastava, Alex Krizhevsky, Ilya Sutskever and Ruslan R. Salakhutdinov, “Improving neural networks by preventing co-adaptation of feature detectors” (2012), arXiv:1207.0580.
Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever and Ruslan Salakhutdinov, “Dropout: a simple way to prevent neural networks from overfitting,” Journal of Machine Learning Research 15 (2014): 1929–1958, JMLR.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §7.12, dropout.
Pierre Baldi and Peter Sadowski, “The dropout learning algorithm,” Artificial Intelligence 210 (2014): 78–122, doi:10.1016/j.artint.2014.02.004.
Li Wan, Matthew Zeiler, Sixin Zhang, Yann Le Cun and Rob Fergus, “Regularization of neural networks using DropConnect,” ICML 2013, PMLR 28(3):1058–1066. Dropping weights instead of units.
Yarin Gal and Zoubin Ghahramani, “Dropout as a Bayesian approximation,” ICML 2016, PMLR 48:1050–1059. Keeping dropout on at prediction time, on purpose, to measure uncertainty: a different use.

Peek at the code

Practice with missing whiskers, in 98 lines.

This is the exact code the toy runs, with no machine-learning library: guess adds up what the whiskers send, practice runs one round with whiskers sitting out at random (and the 1/keep), and averageThinned averages all 256 teams. You don't need it to play.

Show the code
// dropout.js: Siggy's eight whiskers learn how far the toy
// mouse slides, with whiskers switched off at random while
// she practices. This is the real code the toy runs, shown
// as it is. No libraries.

// The dice (mulberry32): the same seed rolls the same numbers.
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A fresh network: one clue (how hard she bats the mouse),
// eight helpers (her whiskers), each with tanh's S, and her
// guess, a plain sum of what the whiskers send plus a mood.
export function fresh(seed, n = 8) {
  const roll = dice(seed), u = (s) => (roll() * 2 - 1) * s;
  const w = [], b = [], v = [];
  for (let j = 0; j < n; j++) { w.push(u(5)); b.push(u(3)); }
  for (let j = 0; j < n; j++) v.push(u(0.5));
  return { w, b, v, c: 0.5 };
}

// The clue goes in centered, from -1 to 1 (Toy 2.6 says why).
export const centered = (x) => 2 * x - 1;

// Her guess for a bat of strength x. `on` says which whiskers
// take part (all, unless told), and `scale` multiplies what
// each one sends.
export function guess(net, x, on = null, scale = 1) {
  const s = centered(x);
  const h = net.w.map((w, j) => Math.tanh(w * s + net.b[j]));
  let y = net.c;
  h.forEach((a, j) => { if (!on || on[j]) y += net.v[j] * a * scale; });
  return { h, y };
}

// The ouch: half each squared miss, averaged over the slides.
export const ouch = (net, slides, on = null, scale = 1) =>
  slides.reduce((s, [x, y]) =>
    s + 0.5 * (guess(net, x, on, scale).y - y) ** 2, 0) / slides.length;

// One round of practice on every slide. With dropout, each
// whisker sits out each slide with chance 1 - keep, and the
// ones that stay send 1/keep times as much (inverted dropout),
// so on average her total is what it would be with all of
// them. A whisker that sat out gets no blame that time.
export function practice(net, slides, { keep, rate, roll, scaleUp = true }) {
  const n = net.w.length, sc = keep < 1 && scaleUp ? 1 / keep : 1;
  const gw = Array(n).fill(0), gb = Array(n).fill(0);
  const gv = Array(n).fill(0);
  let gc = 0, on = null;
  for (const [x, y] of slides) {
    on = net.w.map(() => keep >= 1 || roll() < keep);
    const { h, y: out } = guess(net, x, on, sc);
    const miss = (out - y) / slides.length;
    gc += miss;
    for (let j = 0; j < n; j++) {
      if (!on[j]) continue;
      gv[j] += miss * h[j] * sc;
      const atTotal = miss * net.v[j] * sc * (1 - h[j] ** 2);
      gw[j] += atTotal * centered(x);
      gb[j] += atTotal;
    }
  }
  return {
    net: {
      w: net.w.map((w, j) => w - rate * gw[j]),
      b: net.b.map((b, j) => b - rate * gb[j]),
      v: net.v.map((v, j) => v - rate * gv[j]),
      c: net.c - rate * gc,
    },
    on, // who took part on the last slide (for the picture)
  };
}

// The crowd view: average her guess over all 2^8 = 256 ways
// to switch whiskers off, each weighted by how likely it is,
// each team scaled the way it practiced (scaleUp: 1/keep).
// That equals the full network's test-time guess exactly
// here, because her guess is a plain sum of the whiskers
// and nothing bends after them. With bends after the
// dropped layer, it's only an approximation.
export function averageThinned(net, x, keep, scaleUp = true) {
  const n = net.w.length;
  let avg = 0;
  for (let m = 0; m < 2 ** n; m++) {
    const on = net.w.map((_, j) => ((m >> j) & 1) === 1);
    const k = on.filter(Boolean).length;
    const chance = keep ** k * (1 - keep) ** (n - k);
    avg += chance * guess(net, x, on, scaleUp ? 1 / keep : 1).y;
  }
  return avg;
}

Fig. 2. dropout.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2004 to 2016

Three sparks, and one false start.

In 2016 someone asked Geoffrey Hinton, online, how dropout was conceived. He answered that there were “three aha moments.” Around 2004, Radford Neal suggested the brain might be big because it learns a large ensemble of models. Then a trip to his bank: “The tellers kept changing and I asked one of them why. He said he didn't know but they got moved around a lot. I figured it must be because it would require cooperation between employees to successfully defraud the bank. This made me realize that randomly removing a different subset of neurons on each example would prevent conspiracies and thus reduce overfitting.”

And then the honest part: “I tried this out rather sloppily (I didn't have an adviser) in 2004 and it didn't seem to work any better than keeping the squared weights small so I forgot about it.” In 2011 a talk by Christos Papadimitriou sent him back to it. What Hinton heard was “that the whole point of sexual reproduction was to break up complex co-adaptations. He may not have said it quite like that, but that's what I heard.” And: “So I went back and tried harder and in collaboration with my grad students we showed that it worked really well.” The 2014 paper still opens its motivation with evolution, and with conspiracies: “Ten conspiracies each involving five people is probably a better way to create havoc than one big conspiracy that requires fifty people to all play their parts correctly.”

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/dropout/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.4
Shrink the Weights
Next · Toy 5.6 →
Ask the Whole Litter

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
5.3
Judging a Model
5.4
Shrink the Weights
5.5
Practice with Missing Whiskers
you're here
5.6
Ask the Whole Litter
5.7
Know When to Stop
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Practice with Missing Whiskers · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/dropout/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/dropout (MIT).

## The learner's goal

Help Siggy, a cartoon kitten, predict how far a toy mouse slides when she bats it, on slides she's never seen, by switching her whiskers off at random while she practices. Her network: one clue (how hard she bats a toy mouse) → eight helper neurons ("whiskers", tanh) → her guess of how far it slides (a plain weighted sum). Two networks practice the same slides from the same start; one uses dropout. The topic is dropout: what it does in practice, inverted scaling, the ensemble view, why it can reduce overfitting, and when it doesn't help.

## How to help

- Ask before telling. "Which ouch matters more, practice or new slides?" works better than the answer.
- Keep means the chance a whisker stays in for one practice slide (Srivastava et al. 2014 call it p, the retention probability). Libraries usually ask for the drop rate instead (PyTorch's p, Keras's rate), which is 1 − keep. Say which one you mean.
- Inverted dropout (the toy's default): the whiskers still in send 1/keep times as much during practice, so Siggy's total is the same on average as with all of them; at test every whisker is in and nothing is scaled. The 2014 paper's way (also on the bench in free play): no scaling in practice, each whisker's outgoing pull times keep at test. Both match on average.
- The ensemble view: with 8 whiskers there are 256 teams sharing the same pulls. In this toy the full network at test equals the probability-weighted average of all 256 exactly, because the guess is a plain sum of the whiskers and nothing bends after them. Don't generalize that: when nonlinear layers follow the dropped one it's an approximation with no general guarantee (it works well in practice); with one hidden layer and softmax it's a renormalized geometric mean.
- Picking the keep by looking at the 40 new slides turns them into check slides (a validation set); a fair final score needs fresh slides. Don't call the toy's new-slide ouch a final test score after the learner has tuned on it. Don't say dropout always helps or always reduces overfitting. In the toy's 40 runs it helped most at keep 0.8 with 8 slides and helped less, or hurt, with keep 0.5 or 24 slides. Use the counts below.
- The challenge (new slides, seed 32, starts with keep 1, untrained) has three parts: (1) a keep below 1 where dropout's new-slide ouch is lower than no dropout's (for this run, 0.8 does it: 0.0133 vs 0.0174); (2) a keep below 1 where it's higher (0.65 does it: 0.0185); (3) after practice, switch off exactly one whisker: the one that raises the no-dropout network's new-slide ouch the most. Please let them search; hint at trying lower and higher keeps rather than naming one.
- Some whiskers matter hugely to the no-dropout network and some barely; it is the big cancelling pushes that make removals hurt. Don't say every removal wrecks it. Toy words first: whisker (hidden unit), keep (retention probability), switching off at random (dropout), practice slides / new slides (training / test set), practice ouch / new-slide ouch (training / test loss, half the squared miss, averaged), memorizing (overfitting), team (thinned network), leaning on each other (co-adaptation).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Dropout switches neurons off at random in practice, so none can lean on the others. It often helps on new examples, not always.

### The guided tour (what Siggy says, step by step)

1. **Practice makes a memorizer.** I bat a toy mouse across the rug and guess where it stops, measured from a chalk mark (below 0: it stopped short). We made up the slides, and the rug is bumpy. Each of my eight whiskers (helpers) reads how hard I batted and makes a signal; a pull says how much that adds or takes away; I add them up, plus my mood. They learn from eight practice slides (purple dots). The hollow dots are forty new slides I never practice on.
   *Try it:* Press Practice. Then compare my ouch on the practice slides with my ouch on the new ones. The ouch measures how far off my guesses are: smaller is better, and 0 would mean every guess exact.
2. **Too good to be true.** My practice ouch is 0.0001: I hit nearly every practice slide, bumps and all. On the new slides it's 0.0199. I learned the rug's bumps, not how the mouse slides. That's called overfitting.
   *Try it:* Drag along the graph. Where does my guess bend just to catch one practice dot?
3. **Practice with missing whiskers.** Now a trick. Every time I practice a slide, each whisker gets a fresh chance to join in: it stays with a chance of 0.8 (the keep probability) and sits out otherwise. Sometimes the same team turns up again; sometimes all eight join. The whiskers in send 1 ÷ 0.8 = 1.25 times as much, so for any one bat my total comes out the same on average. That's dropout. After practice, both networks are scored with every whisker in.
   *Try it:* Press Practice and watch my whiskers flicker in and out. Then compare my two guesses: without dropout (purple, dashed) and with it (orange).
4. **Worse at practice, better at the test.** With dropout my practice ouch went up, from 0.0001 to 0.0091: I can't memorize every bump when any whisker might be missing. But my ouch on the new slides went down, from 0.0199 to 0.0109.
   *Try it:* Look at the two rows under the graph. Which number should I care about?
   *Note:* One run can be lucky, so we ran 40, each with its own practice slides and its own start. Dropout (keep 0.8) did better on the new slides in 35 of them.
5. **Tape one whisker back.** Here's what happened inside. Without dropout, some of my whiskers push my guess way up and others pull it way down, and the bumps come from them nearly cancelling. Switch off one of the big pushers and the balance breaks. Others hardly matter. With dropout, any push might lose its partner on any slide, so big cancelling pushes were risky, and they stayed small.
   *Try it:* Tap a whisker on the diagram to switch it off in both networks, then tap it again to put it back before trying the next. Which removals hurt, and which barely matter?
   *Note:* Across 40 runs, switching off the worst whisker raised the new-slide ouch by 0.343 on average without dropout, and by 0.008 with it. And without dropout, my whiskers' sends were about 10.5 times bigger than what they added up to; with it, about 1.4 times.
6. **256 teams in one.** With eight whiskers there are 256 possible teams, and every practice slide trained one of them, all sharing the same pulls. Using every whisker with no extra scaling is the same as averaging all 256 teams, each weighted by how likely it was. Here that's exact, because my guess is a plain sum of what my whiskers send and nothing bends after them. Without the 1.25, the teams' average would give my whiskers only 0.8 of their share.
   *Try it:* Press “Show the 256-team average”. Does it land on my dropout guess? Then show a few single teams.
   *Note:* When something bends after the dropped layer (more S-shaped layers, or an S on the final answer), the full network is only an approximation to that average. It works well in practice, but there's no general proof it's close.
7. **Not always.** Does dropout always help? No. Drop too much and I can't learn the real pattern well: with my eight slides, keep 0.5 gives a new-slide ouch of 0.0209, worse than 0.0199 without dropout. And with more practice slides the real pattern is easier to spot, so there's less for dropout to fix: with 24 slides, keep 0.8 gives 0.0109 against 0.0098 without.
   *Try it:* One change at a time: with 8 slides, try keep 0.5 and press Practice. Then set keep back to 0.8, switch to 24 slides, and practice again.
   *Note:* Over 40 runs with 8 slides, dropout helped in 35 at keep 0.8, 29 at 0.65 and 24 at 0.5. With 24 slides: 28, 21 and 15.
8. **Your turn.** New practice slides and a new start. Find three things: a keep probability where dropout beats no dropout on the new slides; one where it does worse; and the one whisker whose loss hurts my no-dropout guess the most. (Picking a keep by looking at the new slides turns them into check slides: a fair final score would need fresh slides nobody looked at.)
   *Try it:* Set the keep, press Practice, and compare the new-slide ouches. For the third, switch whiskers off one at a time.

### The world

Synthetic data: slide = 0.9 × (1 − e^(−3 × strength)) + 0.05, each slide bumped up or down by up to 0.25 (uniform). Practice: 8 slides (or 24), different for each seed; 40 new slides, the same for every run. The tour uses seed 17, the challenge seed 32.

Network: each whisker j computes h_j = tanh(w_j × (2 × strength − 1) + b_j); the guess is c + Σ v_j h_j. Fresh weights: w ~ U(−5, 5), b ~ U(−3, 3), v ~ U(−0.5, 0.5), c = 0.5, from the seed. Practice: 8,000 rounds of full-batch gradient descent at learning rate 0.2, ouch = average of ½(guess − slide)². With dropout, every whisker gets a fresh keep/drop coin flip for every slide in every round. Keep slider: 0.3 to 1, step 0.05. Scaling: During practice: × 1/keep or At test time: × keep.

Measured over 40 runs (each with its own slides and start). With 8 slides: no dropout averaged practice ouch 0.001425, new-slide ouch 0.019815; dropout helped on new slides in 35 runs at keep 0.8 (mean 0.014122), 29 at 0.65, 24 at 0.5. With 24 slides: 28, 21 and 15. Worst single-whisker damage (new-slide ouch increase): 0.343092 without dropout vs 0.007957 with keep 0.8 (dropout sturdier in 40/40). Whisker sends vs their sum: 10.5× without dropout, 1.4× with. The 2014 paper's scaling at keep 0.8 helped in 35/40.

### What the glow means

Fig. 1 plots both guesses (where the mouse stops, from a chalk mark; below 0 means short of it) against strength: no dropout as a dashed purple line, dropout as an orange line; purple dots are the practice slides, small hollow dots the new slides. The table under it gives each network's practice ouch and new-slide ouch. The whisker diagram is the dropout network: whiskers flicker off (sand-colored, dashed) with real random masks while it practices (each frame shows the team on one slide; every slide gets its own fresh draw); after practice, tapping a whisker switches it off in both networks at test time. "Show the 256-team average" draws the exact weighted average of all teams as a green dashed line (it lands on the dropout guess); "five single teams" draws five random teams faintly.

## The code the toy runs (exactly)

```js
// dropout.js: Siggy's eight whiskers learn how far the toy
// mouse slides, with whiskers switched off at random while
// she practices. This is the real code the toy runs, shown
// as it is. No libraries.

// The dice (mulberry32): the same seed rolls the same numbers.
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A fresh network: one clue (how hard she bats the mouse),
// eight helpers (her whiskers), each with tanh's S, and her
// guess, a plain sum of what the whiskers send plus a mood.
export function fresh(seed, n = 8) {
  const roll = dice(seed), u = (s) => (roll() * 2 - 1) * s;
  const w = [], b = [], v = [];
  for (let j = 0; j < n; j++) { w.push(u(5)); b.push(u(3)); }
  for (let j = 0; j < n; j++) v.push(u(0.5));
  return { w, b, v, c: 0.5 };
}

// The clue goes in centered, from -1 to 1 (Toy 2.6 says why).
export const centered = (x) => 2 * x - 1;

// Her guess for a bat of strength x. `on` says which whiskers
// take part (all, unless told), and `scale` multiplies what
// each one sends.
export function guess(net, x, on = null, scale = 1) {
  const s = centered(x);
  const h = net.w.map((w, j) => Math.tanh(w * s + net.b[j]));
  let y = net.c;
  h.forEach((a, j) => { if (!on || on[j]) y += net.v[j] * a * scale; });
  return { h, y };
}

// The ouch: half each squared miss, averaged over the slides.
export const ouch = (net, slides, on = null, scale = 1) =>
  slides.reduce((s, [x, y]) =>
    s + 0.5 * (guess(net, x, on, scale).y - y) ** 2, 0) / slides.length;

// One round of practice on every slide. With dropout, each
// whisker sits out each slide with chance 1 - keep, and the
// ones that stay send 1/keep times as much (inverted dropout),
// so on average her total is what it would be with all of
// them. A whisker that sat out gets no blame that time.
export function practice(net, slides, { keep, rate, roll, scaleUp = true }) {
  const n = net.w.length, sc = keep < 1 && scaleUp ? 1 / keep : 1;
  const gw = Array(n).fill(0), gb = Array(n).fill(0);
  const gv = Array(n).fill(0);
  let gc = 0, on = null;
  for (const [x, y] of slides) {
    on = net.w.map(() => keep >= 1 || roll() < keep);
    const { h, y: out } = guess(net, x, on, sc);
    const miss = (out - y) / slides.length;
    gc += miss;
    for (let j = 0; j < n; j++) {
      if (!on[j]) continue;
      gv[j] += miss * h[j] * sc;
      const atTotal = miss * net.v[j] * sc * (1 - h[j] ** 2);
      gw[j] += atTotal * centered(x);
      gb[j] += atTotal;
    }
  }
  return {
    net: {
      w: net.w.map((w, j) => w - rate * gw[j]),
      b: net.b.map((b, j) => b - rate * gb[j]),
      v: net.v.map((v, j) => v - rate * gv[j]),
      c: net.c - rate * gc,
    },
    on, // who took part on the last slide (for the picture)
  };
}

// The crowd view: average her guess over all 2^8 = 256 ways
// to switch whiskers off, each weighted by how likely it is,
// each team scaled the way it practiced (scaleUp: 1/keep).
// That equals the full network's test-time guess exactly
// here, because her guess is a plain sum of the whiskers
// and nothing bends after them. With bends after the
// dropped layer, it's only an approximation.
export function averageThinned(net, x, keep, scaleUp = true) {
  const n = net.w.length;
  let avg = 0;
  for (let m = 0; m < 2 ** n; m++) {
    const on = net.w.map((_, j) => ((m >> j) & 1) === 1);
    const k = on.filter(Boolean).length;
    const chance = keep ** k * (1 - keep) ** (n - k);
    avg += chance * guess(net, x, on, scaleUp ? 1 / keep : 1).y;
  }
  return avg;
}
```

## The science, briefly

- Hinton et al. (2012): each hidden unit "randomly omitted from the network with a probability of 0.5"; dropout "prevents complex co-adaptations"; at test the "mean network" with outgoing weights halved; for one hidden layer with softmax, exactly the geometric mean of the 2^N networks' predictions.
- Srivastava et al. (2014): units retained with probability p; "If a unit is retained with probability p during training, the outgoing weights of that unit are multiplied by p at test time"; 2^n thinned networks with weight sharing; typical p 0.5 for hidden units, 0.8 for inputs; no improvement on extremely small datasets (100, 500); 2–3× training time.
- Inverted dropout (CS231n; PyTorch: p = probability of zeroing, survivors scaled by 1/(1−p) in training, identity at evaluation; Keras: rate, scaled by 1/(1 − rate)). The sum is unchanged only on average.
- Weight scaling inference rule (Goodfellow et al. 2016, §7.12): exact for some models without nonlinear hidden units; "There is not yet any theoretical argument for the accuracy of this approximate inference rule in deep nonlinear networks, but empirically it performs very well." Exact here (linear output fed by the one dropped layer; Baldi & Sadowski 2014).
- Not always helpful: reduces effective capacity (bigger models needed), little benefit for very large datasets, less effective with extremely few labeled examples (Goodfellow et al.; Srivastava et al.). Hinton's own 2004 attempt "didn't seem to work any better than keeping the squared weights small" (Google Brain AMA, 2016).
- Related but different: DropConnect drops weights, not units (Wan et al. 2013); MC dropout keeps dropout on at prediction time to estimate uncertainty (Gal & Ghahramani 2016).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.5 Ensemble Methods; §5.5.4 Dropout, p. 185).
- Hinton, Srivastava, Krizhevsky, Sutskever & Salakhutdinov 2012, arXiv:1207.0580.
- Srivastava, Hinton, Krizhevsky, Sutskever & Salakhutdinov 2014, JMLR 15:1929–1958, https://jmlr.org/papers/v15/srivastava14a.html
- Goodfellow, Bengio & Courville 2016, Deep Learning §7.12, https://www.deeplearningbook.org/contents/regularization.html
- Baldi & Sadowski 2014, Artificial Intelligence 210:78–122, doi:10.1016/j.artint.2014.02.004.
- Wan et al. 2013, PMLR 28(3):1058–1066; Gal & Ghahramani 2016, PMLR 48:1050–1059.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md

