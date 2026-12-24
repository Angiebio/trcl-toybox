# Siggy's Toy Box

**Free, playful toys that show how neural networks learn.** Move a slider, watch something
happen, then find out why. Made for students outside computer science (nursing, pharmacy,
medicine, law, policy, business), teens, families and anyone curious. Play first, math second,
with the science one click down.

**Play:** https://toybox.therealcat.ai · **For AI helpers:** https://toybox.therealcat.ai/llms.txt

The guide is **Siggy**, a black lab kitten whose tail curls into an S (the sigmoid) and whose
whiskers, chest flame, tail and toe beans glow when she's thinking. The glow is driven by the
neuron's real numbers, so watching her is watching the math.

The toys follow the chapters of Charu C. Aggarwal's *Neural Networks and Deep Learning: A
Textbook* (2nd ed., Springer 2023) as a free companion. They point to the book's sections; they
don't copy it, and they aren't affiliated with it.

From [The Real Cat Labs](https://therealcat.ai), a 501(c)(3) nonprofit research lab. Toys by
Flame Johnson with Angela N. Johnson, PhD. The site is an early public draft (v1): pages are
being reviewed, so search engines are asked to wait.

## The toys

<!-- toys:start -->
| No. | Toy | Book | Play | Source | AI-helper guide |
|---|---|---|---|---|---|
| 1.1 | To Pounce or Not to Pounce: Teach Siggy when to pounce: set how hard each clue pulls her, watch her whiskers, tail and toe beans light up, and meet the sigmoid. | §1.2–1.3 | [play](https://toybox.therealcat.ai/pounce/) | [code](site/src/toys/pounce/) | [agents.md](https://toybox.therealcat.ai/pounce/agents.md) |
| 1.2 | Siggy's Perceptron: Drop toys and not-toys on a map and watch a line learn to split them, one mistake at a time. | §1.2, 1.2.2 | [play](https://toybox.therealcat.ai/perceptron/) | [code](site/src/toys/perceptron/) | [agents.md](https://toybox.therealcat.ai/perceptron/agents.md) |
| 1.3 | Why Bias?: A line pinned to the corner can't always do the job. Set it free, and see what a bias is for. | §1.2.1 | [play](https://toybox.therealcat.ai/bias/) | [code](site/src/toys/bias/) | [agents.md](https://toybox.therealcat.ai/bias/agents.md) |
| 1.4 | Pick Your Activation: Step, sigmoid, tanh, ReLU and friends, side by side: their shapes, their slopes, their flat spots. | §1.3.1 | [play](https://toybox.therealcat.ai/activations/) | [code](site/src/toys/activations/) | [agents.md](https://toybox.therealcat.ai/activations/agents.md) |
| 1.5 | Sharing Out the Certainty: Four toys, one kitten: turn scores into shares with softmax, and turn the temperature up and down. | §1.3.2 | [play](https://toybox.therealcat.ai/softmax/) | [code](site/src/toys/softmax/) | [agents.md](https://toybox.therealcat.ai/softmax/agents.md) |
| 1.6 | The Ouch Meter: How wrong was she? Squared, hinge and log loss each say 'ouch' differently. | §1.3.3 | [play](https://toybox.therealcat.ai/loss/) | [code](site/src/toys/loss/) | [agents.md](https://toybox.therealcat.ai/loss/agents.md) |
| 1.7 | Layers of Whiskers: Stack neurons into layers and watch clues flow forward through a small network. | §1.4 | [play](https://toybox.therealcat.ai/layers/) | [code](site/src/toys/layers/) | [agents.md](https://toybox.therealcat.ai/layers/agents.md) |
| 1.8 | The XOR Heartbreak: The puzzle no single line can solve, and why a hidden layer with a bend in it can. | §1.5 | [play](https://toybox.therealcat.ai/xor/) | [code](site/src/toys/xor/) | [agents.md](https://toybox.therealcat.ai/xor/agents.md) |
| 1.9 | Draw a Digit: Draw a number and watch a tiny network read it: see the 64 numbers it looks at, and why strangers' handwriting is the honest test. | §1.7.1 | [play](https://toybox.therealcat.ai/digits/) | [code](site/src/toys/digits/) | [agents.md](https://toybox.therealcat.ai/digits/agents.md) |
| 2.1 | Pass the Blame: A relay of tiny calculations: nudge one, see how far the ouch moves, and meet the chain rule. | §2.2–2.3 | [play](https://toybox.therealcat.ai/blame/) | [code](site/src/toys/blame/) | [agents.md](https://toybox.therealcat.ai/blame/agents.md) |
| 2.2 | Backprop by Hand: Work out, by hand, how much each weight would move the ouch, layer by layer back through a small network, then take a step. | §2.4 | [play](https://toybox.therealcat.ai/backprop/) | [code](site/src/toys/backprop/) | [agents.md](https://toybox.therealcat.ai/backprop/agents.md) |
| 2.3 | Downhill in the Fog: Gradient descent: feel the slope under your paws and step downhill. How strongly should she follow it? | §2.6 | [play](https://toybox.therealcat.ai/downhill/) | [code](site/src/toys/downhill/) | [agents.md](https://toybox.therealcat.ai/downhill/agents.md) |
| 2.4 | A Few at a Time: Mini-batches and a shrinking step size: noisier steps that still find the bottom. | §2.6.1–2.6.2 | [play](https://toybox.therealcat.ai/minibatch/) | [code](site/src/toys/minibatch/) | [agents.md](https://toybox.therealcat.ai/minibatch/agents.md) |
| 2.5 | Check Your Homework: Siggy worked out four slopes by hand. Check her homework with tiny nudges, and find out why a nudge can be too big or too small. | §2.6.3 | [play](https://toybox.therealcat.ai/gradcheck/) | [code](site/src/toys/gradcheck/) | [agents.md](https://toybox.therealcat.ai/gradcheck/agents.md) |
| 2.6 | Squash the Valley: Here, centering and scaling the clues turn a long thin valley into a round bowl, and the walk downhill gets easy. | §2.7.2 | [play](https://toybox.therealcat.ai/scaling/) | [code](site/src/toys/scaling/) | [agents.md](https://toybox.therealcat.ai/scaling/agents.md) |
| 2.7 | Don't Start as Twins: Start every weight the same and the hidden neurons never learn to differ. | §2.7.3 | [play](https://toybox.therealcat.ai/init/) | [code](site/src/toys/init/) | [agents.md](https://toybox.therealcat.ai/init/agents.md) |
| 3.1 | Four Ways to Draw a Line: Perceptron, least squares, SVM and logistic regression on the same dots, and an outlier that tests them. | §3.2 | [play](https://toybox.therealcat.ai/four-lines/) | [code](site/src/toys/four-lines/) | [agents.md](https://toybox.therealcat.ai/four-lines/agents.md) |
| 3.2 | More Than Two Kinds: Chase it, nap on it or run away: a softmax classifier carves the map into territories with straight borders. | §3.3 | [play](https://toybox.therealcat.ai/multiclass/) | [code](site/src/toys/multiclass/) | [agents.md](https://toybox.therealcat.ai/multiclass/agents.md) |
| 3.3 | Squeeze and Rebuild: An autoencoder squeezes data through a narrow gap; what it can't rebuild is often the odd one out. | §3.4 | [play](https://toybox.therealcat.ai/autoencoder/) | [code](site/src/toys/autoencoder/) | [agents.md](https://toybox.therealcat.ai/autoencoder/agents.md) |
| 3.4 | Recommend Me a Toy: Which toy will this cat like? Fill in the blanks of a ratings grid from hidden tastes, check the guesses against sealed ratings, and meet a kitten it knows nothing about. | §3.5 | [play](https://toybox.therealcat.ai/recommend/) | [code](site/src/toys/recommend/) | [agents.md](https://toybox.therealcat.ai/recommend/agents.md) |
| 3.5 | Words Near Words: Train word2vec on Siggy's tiny diary and watch words that keep the same company end up pointing the same way. | §3.6 | [play](https://toybox.therealcat.ai/word2vec/) | [code](site/src/toys/word2vec/) | [agents.md](https://toybox.therealcat.ai/word2vec/agents.md) |
| 4.1 | Why Go Deep?: Each layer of two neurons folds a line in half and doubles its zigzag; one wide layer pays a neuron for every straight piece. Then jiggle the weights and watch the pattern fall apart. | §4.2 | [play](https://toybox.therealcat.ai/depth/) | [code](site/src/toys/depth/) | [agents.md](https://toybox.therealcat.ai/depth/agents.md) |
| 4.2 | The Fading Signal: Pass a learning signal back through many layers and watch it fade away, or explode. | §4.3.2 | [play](https://toybox.therealcat.ai/fading/) | [code](site/src/toys/fading/) | [agents.md](https://toybox.therealcat.ai/fading/agents.md) |
| 4.3 | Cliffs and Valleys: A sudden cliff flings the learner off the map; gradient clipping holds the leash. | §4.3.3, 4.5.6 | [play](https://toybox.therealcat.ai/cliffs/) | [code](site/src/toys/cliffs/) | [agents.md](https://toybox.therealcat.ai/cliffs/agents.md) |
| 4.4 | Dying ReLUs: A neuron stuck at zero for every example stops learning while nothing changes its inputs. A new example or a leak can wake it. | §4.4.1–4.4.2 | [play](https://toybox.therealcat.ai/dying-relu/) | [code](site/src/toys/dying-relu/) | [agents.md](https://toybox.therealcat.ai/dying-relu/agents.md) |
| 4.5 | Skip the Queue: Skip connections give the signal a shortcut through a deep network. | §4.4.3 | [play](https://toybox.therealcat.ai/skip/) | [code](site/src/toys/skip/) | [agents.md](https://toybox.therealcat.ai/skip/agents.md) |
| 4.6 | The Optimizer Race: Plain descent, momentum, Nesterov, AdaGrad, RMSProp and Adam race down the same hill. | §4.5 | [play](https://toybox.therealcat.ai/optimizers/) | [code](site/src/toys/optimizers/) | [agents.md](https://toybox.therealcat.ai/optimizers/agents.md) |
| 4.7 | Newton's Shortcut: Use the curve of the hill, not just its slope, and watch saddle points play tricks. | §4.6 | [play](https://toybox.therealcat.ai/newton/) | [code](site/src/toys/newton/) | [agents.md](https://toybox.therealcat.ai/newton/agents.md) |
| 4.8 | Keep It Steady: Batch normalization re-centers and re-scales each batch so a layer's numbers stay steady as training shifts them. Why that helps is still argued. | §4.8 | [play](https://toybox.therealcat.ai/batchnorm/) | [code](site/src/toys/batchnorm/) | [agents.md](https://toybox.therealcat.ai/batchnorm/agents.md) |
| 5.1 | Too Good to Be True: A wiggly curve that passes through every dot, and fails on the next one: overfitting, bias and variance. | §5.1–5.2 | [play](https://toybox.therealcat.ai/too-good/) | [code](site/src/toys/too-good/) | [agents.md](https://toybox.therealcat.ai/too-good/agents.md) |
| 5.2 | Hide Some Answers: Hold-out and cross-validation: test on what the model never saw. | §5.3 | [play](https://toybox.therealcat.ai/holdout/) | [code](site/src/toys/holdout/) | [agents.md](https://toybox.therealcat.ai/holdout/agents.md) |
| 5.3 | Judging a Model: Accuracy can lie. Base rates, sensitivity, specificity, ROC curves and calibration, on a synthetic health check. | §5.3 | [play](https://toybox.therealcat.ai/judging/) | [code](site/src/toys/judging/) | [agents.md](https://toybox.therealcat.ai/judging/agents.md) |
| 5.4 | Shrink the Weights: L2 and L1 regularization: a gentle leash, and a leash that drops whole terms. | §5.4 | [play](https://toybox.therealcat.ai/shrink/) | [code](site/src/toys/shrink/) | [agents.md](https://toybox.therealcat.ai/shrink/agents.md) |
| 5.5 | Practice with Missing Whiskers: Dropout switches neurons off at random in practice, so none can lean on the others. It often helps on new examples, not always. | §5.5.4 | [play](https://toybox.therealcat.ai/dropout/) | [code](site/src/toys/dropout/) | [agents.md](https://toybox.therealcat.ai/dropout/agents.md) |
| 5.6 | Ask the Whole Litter: Bagging: a litter of kittens, each taught from its own handful of notes, votes on new things. Usually better than one kitten, not always. | §5.5.1–5.5.3 | [play](https://toybox.therealcat.ai/ensembles/) | [code](site/src/toys/ensembles/) | [agents.md](https://toybox.therealcat.ai/ensembles/agents.md) |
| 5.7 | Know When to Stop: Watch the practice miss and the quiz miss part ways, keep the best curve so far, and decide how long to wait before you stop. | §5.6 | [play](https://toybox.therealcat.ai/early-stop/) | [code](site/src/toys/early-stop/) | [agents.md](https://toybox.therealcat.ai/early-stop/agents.md) |
| 5.8 | Clean Up the Picture: A denoising autoencoder learns what clean handwriting looks like by fixing smudged digits. Even a doodled heart comes out digit-like. | §5.10.2 | [play](https://toybox.therealcat.ai/denoise/) | [code](site/src/toys/denoise/) | [agents.md](https://toybox.therealcat.ai/denoise/agents.md) |
| 6.1 | Bumps That Bend Space: Radial basis functions: place a few bumps and a circle becomes something a line can split. | §6.2–6.3 | [play](https://toybox.therealcat.ai/bumps/) | [code](site/src/toys/bumps/) | [agents.md](https://toybox.therealcat.ai/bumps/agents.md) |
| 6.2 | Connect the Bumps: Put a bump on every reading and connect the dots: too narrow and the curve sags between them, too wide and it turns shaky. | §6.3.4 | [play](https://toybox.therealcat.ai/interpolate/) | [code](site/src/toys/interpolate/) | [agents.md](https://toybox.therealcat.ai/interpolate/agents.md) |
| 7.1 | Siggy Remembers: A Hopfield network stores Siggy's pictures and rebuilds one from a spoiled scrap, a square at a time. Store too many and it mixes them up. | §7.2 | [play](https://toybox.therealcat.ai/hopfield/) | [code](site/src/toys/hopfield/) | [agents.md](https://toybox.therealcat.ai/hopfield/agents.md) |
| 7.2 | Dream a Little Dream: A restricted Boltzmann machine studies real handwriting, then dreams digits nobody wrote. With too few lessons, it copies. | §7.3–7.4 | [play](https://toybox.therealcat.ai/rbm/) | [code](site/src/toys/rbm/) | [agents.md](https://toybox.therealcat.ai/rbm/agents.md) |
| 8.1 | Remember the Last Squeak: A recurrent network reads one thing at a time and carries a memory forward. | §8.2, 8.2.2 | [play](https://toybox.therealcat.ai/rnn/) | [code](site/src/toys/rnn/) | [agents.md](https://toybox.therealcat.ai/rnn/agents.md) |
| 8.2 | Guess the Next Letter: A tiny language model trained on Siggy's cat stories guesses the next letter. Play Shannon's guessing game against it, then catch it repeating itself and inventing words. | §8.2.1 | [play](https://toybox.therealcat.ai/next-letter/) | [code](site/src/toys/next-letter/) | [agents.md](https://toybox.therealcat.ai/next-letter/agents.md) |
| 8.3 | The Forgetting Problem: One squeak, then a long quiet. Watch the learning signal back to step 1 fade or blow up, even while the memory holds. | §8.3 | [play](https://toybox.therealcat.ai/forgetting/) | [code](site/src/toys/forgetting/) | [agents.md](https://toybox.therealcat.ai/forgetting/agents.md) |
| 8.4 | Gates for Remembering: An LSTM's keep, write and show gates (forget, input, output) as dials you can turn, and a belt where nothing fades. | §8.5 | [play](https://toybox.therealcat.ai/lstm/) | [code](site/src/toys/lstm/) | [agents.md](https://toybox.therealcat.ai/lstm/agents.md) |
| 9.1 | Sliding Filters: Slide a small filter across Siggy's portrait to find her up-and-down lines and her whiskers. The idea was inspired by cells in a cat's visual cortex that answer to lines at particular angles. | §9.1–9.2 | [play](https://toybox.therealcat.ai/convolution/) | [code](site/src/toys/convolution/) | [agents.md](https://toybox.therealcat.ai/convolution/agents.md) |
| 9.2 | Padding and Strides: Predict how big a filter's map comes out: pad the edges with pretend paper, take bigger steps, and see which squares get looked at less. | §9.2.1–9.2.2 | [play](https://toybox.therealcat.ai/stride/) | [code](site/src/toys/stride/) | [agents.md](https://toybox.therealcat.ai/stride/agents.md) |
| 9.3 | Pool It Down: Shrink Siggy's portrait with max or average pooling, then slide a dot to find exactly how much shifting the smaller map forgives. | §9.2.4 | [play](https://toybox.therealcat.ai/pooling/) | [code](site/src/toys/pooling/) | [agents.md](https://toybox.therealcat.ai/pooling/agents.md) |
| 9.4 | Same Cat, New Angle: Teach a small network on nudged, turned and flipped copies of its lessons. It learns to ignore the changes you show it, and learns wrong answers from changes that turn one digit into another. | §9.3.4 | [play](https://toybox.therealcat.ai/augment/) | [code](site/src/toys/augment/) | [agents.md](https://toybox.therealcat.ai/augment/agents.md) |
| 9.5 | What the Filters Saw: Look inside a small trained network: see where each filter lights up, cover parts of a digit to test its answer, and find out why a pretty map isn't proof. | §9.5.1 | [play](https://toybox.therealcat.ai/feature-maps/) | [code](site/src/toys/feature-maps/) | [agents.md](https://toybox.therealcat.ai/feature-maps/agents.md) |
| 10.1 | Who Knows Whom: Each cat listens to its friends: message passing on a small graph, one round at a time. | §10.3, 10.3.1 | [play](https://toybox.therealcat.ai/message-passing/) | [code](site/src/toys/message-passing/) | [agents.md](https://toybox.therealcat.ai/message-passing/agents.md) |
| 10.2 | Neighborhood Watch: A real karate club split in two. From just two clues, guess which side each member took: how far can news travel, and how much should each friend count? | §10.3.2–10.3.3 | [play](https://toybox.therealcat.ai/graph-conv/) | [code](site/src/toys/graph-conv/) | [agents.md](https://toybox.therealcat.ai/graph-conv/agents.md) |
| 11.1 | Which Treat Jar?: Multi-armed bandits: keep going back to the jar that's been best so far, or try another? Greedy, curious and benefit-of-the-doubt kittens find out. | §11.2 | [play](https://toybox.therealcat.ai/bandits/) | [code](site/src/toys/bandits/) | [agents.md](https://toybox.therealcat.ai/bandits/agents.md) |
| 11.2 | Siggy's Maze: Q-learning: Siggy learns her way past the vacuum to the bowl, by trying. Settle for the treat by the door, or hold out for dinner? | §11.3, 11.5 | [play](https://toybox.therealcat.ai/maze/) | [code](site/src/toys/maze/) | [agents.md](https://toybox.therealcat.ai/maze/agents.md) |
| 11.3 | Learn the Habit: Policy gradients: Siggy keeps odds instead of guesses and nudges them after every dip. Why comparing with her usual matters, and why too big a nudge backfires. | §11.6, 11.6.2 | [play](https://toybox.therealcat.ai/policy/) | [code](site/src/toys/policy/) | [agents.md](https://toybox.therealcat.ai/policy/agents.md) |
| 11.4 | The Loophole: Pay Siggy for the wrong thing and she finds a loophole you didn't mean, like pacing beside the bowl forever. Then write a hint that can't backfire. | §11.9 | [play](https://toybox.therealcat.ai/loophole/) | [code](site/src/toys/loophole/) | [agents.md](https://toybox.therealcat.ai/loophole/agents.md) |
| 12.1 | Where to Look: How much should a word look at each word in its sentence, itself included? Aim one word's query and find out. | §12.2 | [play](https://toybox.therealcat.ai/attention/) | [code](site/src/toys/attention/) | [agents.md](https://toybox.therealcat.ai/attention/agents.md) |
| 12.2 | Queries, Keys and Values: Every word asks, offers and hands over by the same three recipes. Add places and a second head to tell "Siggy chased the mouse" from its flip. | §12.2.5 | [play](https://toybox.therealcat.ai/self-attention/) | [code](site/src/toys/self-attention/) | [agents.md](https://toybox.therealcat.ai/self-attention/agents.md) |
| 12.3 | Next Word, Please: How a language model picks its next word, and what the temperature dial really does. | §12.2.6 | [play](https://toybox.therealcat.ai/temperature/) | [code](site/src/toys/temperature/) | [agents.md](https://toybox.therealcat.ai/temperature/agents.md) |
| 12.4 | Fool the Reader: A few careful square changes and the digit reader is sure of the wrong answer. Hunt for the fewest by hand, then let one calculation push every square at once. | §12.4 | [play](https://toybox.therealcat.ai/adversarial/) | [code](site/src/toys/adversarial/) | [agents.md](https://toybox.therealcat.ai/adversarial/agents.md) |
| 12.5 | Forger and Detective: A generative adversarial network: a forger learns to fake Siggy's naps from a detective's scores alone. Sometimes it learns both kinds; often it fakes one kind and hops. | §12.5 | [play](https://toybox.therealcat.ai/gan/) | [code](site/src/toys/gan/) | [agents.md](https://toybox.therealcat.ai/gan/agents.md) |
| 12.6 | A Map That Sorts Itself: A self-organizing map arranges colors so that similar ones end up neighbors. Rush it and it twists; sort it again and there's more than one right answer. | §12.6, 12.6.2 | [play](https://toybox.therealcat.ai/som/) | [code](site/src/toys/som/) | [agents.md](https://toybox.therealcat.ai/som/agents.md) |
<!-- toys:end -->

More are on the way, chapter by chapter (the full map is on the home page and in `site/src/toys/registry.js`). Run `python tools/readme-toys.py` after a toy goes live.

## For learners

Each toy has the same shape, so you learn it once: Siggy's question, a short guided tour, free
play, a challenge that checks itself, a plain-words recap, the science (optional), the exact code
the toy runs, and a bit of history from Rummage, the lab's salvage gremlin. Playing together?
One of you predicts what Siggy will do; the other moves the slider.

## For instructors

Every toy has an **instructor view** for a projector (top right of a toy): bigger type, the
reading sections hidden, and the arrow keys step through the tour. Nothing to install, no
accounts; progress stays on each learner's device.

## For AI helpers

Each toy publishes `/<toy>/agents.md`: the learner's goal, the tour, the toy's data, the exact
code, the science with sources, and how to tutor without handing over the answers.
`/llms.txt` lists them all. If you're an assistant reading this repo: the same guides are built
from `site/src/toys/<toy>/guide.js`.

## How it's made (and checked)

- **The math is plain JavaScript** in `site/src/toys/<toy>/`, no machine-learning libraries. The
  page imports the same file it shows you.
- **Every claim the page makes has a test** (`site/tests/`): "the slope is at most 0.25",
  "there's more than one right answer", "no setting leaves the bee alone". Toy 1's page counts its
  own solutions at build time by trying all 265,625 slider settings.
- **Facts come from a packet** with primary sources: [research/toy-01-facts.md](research/toy-01-facts.md).
- **Outside eyes:** GPT and Gemini review each toy's technicals and framing, and a small model
  plays a learner with no CS and must name the goal from the first screen alone
  ([reviews/](reviews/)). We fix what they find.
- **Drawings** carry receipts (model, prompt, cost): [design/art/](design/art/).

## Run it

```bash
cd site
pnpm install
pnpm dev        # http://localhost:4321
pnpm test       # the math and every claim the pages make
pnpm build      # the static site, in dist/
```

A browser play-through of toy 1: serve `dist/` (`python -m http.server 4391 --directory dist`)
and run `PYTHONIOENCODING=utf-8 python tests/e2e/play_pounce.py`.

## Layout

```
PLAN.md                  the series: who it's for, the chapters, what's next
research/                fact packets, one per toy
reviews/                 the outside reviews (GPT, Gemini, the naive reader) and what we changed
design/art/              drawings and their receipts; design/plan/ the first plan page
tools/                   prep-art.py (drawings to web), art.py (new drawings), model-review.py
site/                    the Astro site: static files behind Caddy on Fly
  src/toys/registry.js   every toy, live or planned; the home page reads it
  src/toys/<toy>/        the toy's math, world, tour (as data), bench, guide
  src/pages/<toy>.astro  the toy's page
  src/lib/agents.js      the AI-helper guides and llms.txt
  tests/                 vitest for the math and the claims; tests/e2e for play-throughs
```

## Adding a toy

1. **Facts first:** a packet in `research/` with primary sources and what's commonly misstated.
2. **The math as short plain code** in `site/src/toys/<toy>/`, shown on the page as it runs.
3. **A test for every promise** the page makes.
4. **The tour as data** (`steps.js`): Siggy notices, guesses and gets surprised; the learner moves the sliders.
5. **Art** through `tools/art.py` (cast style, the canonical Siggy sheet as a reference), then `tools/prep-art.py`.
6. **The page**, in the same nine-part shape, with the goal in the first screen.
7. **Register it** in `registry.js` and give it a `guide.js` for AI helpers.
8. **Check it:** tests, accessibility, screenshots at phone to wide widths, a play-through.
9. **Outside eyes:** `python tools/model-review.py <toy> <tag>`. Fix, re-run the naive check, then ship.

## Credits and licence

Code and content are MIT, copyright 2026 The Real Cat Labs ([LICENSE](LICENSE)). Exceptions:
**Inter** (`site/public/fonts/`) is under the SIL Open Font License; **the lab's logo and
favicon** (`site/public/brand/`) are The Real Cat Labs' marks. Drawings by Flame Johnson and
Google's Gemini; Rummage visits from [jawas.ai](https://jawas.ai).
