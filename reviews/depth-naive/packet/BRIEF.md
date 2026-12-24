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
All toys › Chapter 4: Why deep is hard, and the fixes

Toy 4.1 · about 12 minutes · Aggarwal §4.2

Why Go Deep?

Your goal: fold a straight line into a zigzag, then find out which costs fewer neurons: stacking them in layers, or lining them up side by side in one layer.

Here's one reason neural networks go deep, and its catch. Each layer of two neurons folds the line in half. How many teeth does that make, and what would the same zigzag cost if every neuron sat in one wide layer? Press Start, then Fold. No math needed.

Start
Playing together? One of you folds a real strip of paper in half while the other presses Fold. Open the paper and count the creases against the strip on screen.

In the textbook: why depth helps · Telgarsky's sawtooth (2016) · ReLU · linear regions

SAME ZIGZAG, TWO PRICES
stacked: 3 layers of 2 = 6 neurons
one wide layer: 8 neurons

Fold the line yourself, then try to copy it with neurons side by side. Why does stacking pull ahead, and what's the catch?

0
½
1
0
¼
½
¾
1
spot on the strip →
answer ↑
STACKED · 3 FOLDS
6neurons
8straight pieces
7corners
4teeth

Crease marks on the strip: 7, one at every corner.

Your turn:
2 teeth, no spares
4 teeth
12 folds
0 of 3

Step 6 of 8 · Siggy says

The bill

For one tooth both ways cost 2 neurons, and for two teeth, 4. Then they part. For 4 teeth my stack spends 6, and one wide layer needs 8: a neuron for every straight piece. At 10 folds it's 20 neurons against 1,024.

Fold all the way to 10 and find that row in the bill. If you like, switch to the wide layer and try the 4-tooth zigzag yourself.

Back
Skip to free play
Next
BUILD IT · stacked in layers (deep), or side by side (wide)
Stacked: fold it
One wide layer
FOLD · each fold is one more layer of 2 neurons
Fold
Unfold
Folds: 3 of 10

The green dashed line marks an answer of ½. The next layer folds the graph's top half down over it, then stretches it back to full height. (Real paper folds along the strip; the network folds the answers, and its new corners land exactly where the paper's creases would.) Past 7 folds the teeth are thinner than a pixel; the counts under the graph are exact.

THE BILL · neurons needed for each zigzag
Folds	Teeth	Straight pieces	Stacked	One wide layer
1	1	2	2	2
2	2	4	4	4
3	4	8	6	8
4	8	16	8	16
5	16	32	10	32
6	32	64	12	64
7	64	128	14	128
8	128	256	16	256
9	256	512	18	512
10	512	1,024	20	1,024

Green: the stack is cheaper. Every row is counted by the code, corner by corner.

x
y
Fig. 2. The network on the bench. Each circle is a neuron with one bend; x is the spot on the strip, y the answer. Stacked, every fold adds a column of two. One wide layer is a single column, with a circle for each peg (dashed ones are off).

Start the tour again

Try this

Copy the zigzags, then predict the bill.

Use the wide layer's pegs on the bench above. Each row checks itself, and so does the tracker under the graph. Only what you build counts: the tour never switches a peg on for you.

1

Two teeth, no spare neurons

Copy the 2-tooth zigzag with one wide layer and no spare neurons: none whose pull comes out 0.

pick "2 teeth" above the pegs

·

2

Four teeth

Copy the 4-tooth zigzag with one wide layer. The stack made it with 6 neurons. How many does it take you?

pick "4 teeth"

·

3

Twelve folds

In 2002 a high-school student folded real paper in half 12 times (the paper-folding story is below). The stack would fold the line 12 times with 24 neurons. How many neurons would one wide layer need to copy that zigzag?

Neurons one wide layer needs for 12 folds
Check

the bill stops at 10 folds

·

0 of 3 done so far.

More to try
Copy the 1-tooth tent with pegs at 0 and 4/8, then switch on 2/8 as well. The line doesn't change. Why does that neuron get a pull of exactly 0?
Jiggle at 1 fold, then at 10 folds. Which loses a bigger share of its straight pieces? (The science below has the counts for 101 jiggles at every fold.)
Fold a real strip of paper 4, 5, then 6 times. When does it get hard? Rummage's story below is about someone who refused to stop at 7.
Features built on features: in Toy 9.1, a filter finds up-and-down lines and another finds side-to-side ones. Imagine a second-layer filter that reads both maps and lights up only where an up-and-down line meets a side-to-side one. What shape has it found?
Turn on pegs 0, 3/8 and 5/8 against the 1-tooth tent: a lopsided shape with a flat-ish top. A wide layer puts each corner wherever its neuron sits; this two-neuron folding stack, folding at ½ every time, copies one tooth everywhere. What would a stack need to make shapes that don't repeat? (Real deep networks have wider layers, with weights they learn.)

What just happened

Stacking multiplies. Spreading out adds.

A neuron bends whatever it's given in one place. Put neurons side by side in one layer, all reading the strip, and their bends just add up: one neuron at 0 starts the climb, and each corner costs one more, so a zigzag with 1,024 straight pieces (1,023 corners) costs 1,024 neurons. Stack them instead, and a neuron in a later layer is given a zigzag already: it bends that once, which across the strip means switching on and off at many spots. So each layer folds everything the layers before it made, and every layer of two doubles the zigzag. Ten layers, twenty neurons, 512 teeth.

That's one real reason networks go deep: some patterns are enormously cheaper to build in layers. But only some. The stack's zigzag repeats one tooth over and over, because folding lands spots on top of each other and they get the same answer from then on. And it needs its weights exactly right: give them a small jiggle, and at many folds most of the pieces fall apart. Depth makes room for a pattern; it doesn't promise that training will find it.

ON THE BENCH	IN THE TEXTBOOKS
a neuron with one bend	a ReLU unit, max(0, z)
a fold (a layer of two neurons)	a hidden layer of width 2
pull, mood	weight, bias
straight pieces, corners	linear regions, breakpoints
the zigzag	a sawtooth: the tent map composed with itself
stacked · one wide layer	deep · shallow (one hidden layer)
the jiggle	a random perturbation of the weights
the bill	network size (number of units)

The science below · optional

For the curious: the proof, the fine print, the sources.

You don't need any of this to play. Aggarwal's §4.2, "Why Is Depth Beneficial?" (p. 120), makes the general point: stacking straight-line steps only ever gives another straight line, while stacking bent ones gives more powerful models, with each layer building on the features of the one before. The zigzag is not his example; it's one exact case of the idea, from the research papers below.

The tent and the zigzag, as formulas

On the strip from 0 to 1, one fold is

tent(x) = 2·ReLU(x) − 4·ReLU(x − ½), where ReLU(z) = max(0, z)

which climbs from 0 to 1 at slope 2 and comes back down. The stack applies it again and again: fk(x) = tent(tent(…tent(x)…)), k times. Matus Telgarsky (2016) works out exactly what that makes: “fk has 2k−1 copies of f”, each squeezed into a width of 1/2k−1. So k folds give 2k−1 teeth, 2k straight pieces and 2k − 1 corners, sitting at the multiples of 1/2k, and the slopes are ±2k. The toy counts all of these from the network itself, corner by corner (the code checks every corner), and the tests check them against the formula for every fold up to 10.

Telgarsky's own tent has one more ReLU wrapped around the outside. On this strip the tent never goes below 0, so that outer ReLU changes nothing, and the toy folds the adding-up (2A − 4B) into the next layer's pulls instead, the move Guido Montúfar and colleagues describe in 2014. That's why each fold here is exactly two neurons.

He also gives the folding picture in words: a tent layer has “the effect of reflecting (or folding) the graph … around the horizontal line through 1/2 and then rescaling by 2.” That's the animation you watch when you press Fold.

Why one wide layer can't keep up (a proof you can check)

At most one corner per neuron. A ReLU neuron reading the strip, ReLU(w·x + b), is straight except at one spot. Adding straight-except-at-one-spot lines together can only bend where one of them bends. So m neurons side by side make at most m corners, which is at most m + 1 straight pieces. (Montúfar and colleagues give this count for one input; Raman Arora and colleagues, 2018, show it's tight.) The k-fold zigzag has 2k − 1 corners, so one wide layer needs at least 2k − 1 neurons.

And one more. Suppose a wide layer had exactly one neuron per corner and no others. Then each neuron's pull must change the slope by exactly what the zigzag does at its corner: down by 2k+1 at a peak, up by 2k+1 at a valley. The slope of the very first piece comes only from neurons that are awake to the left of their bends, so it's a sum of ±2k+1s. The zigzag's first slope is 2k, which no sum of ±2k+1s can equal. So it takes 2k neurons, one for every straight piece, which is exactly what the pegs showed you (our code tried all 256 peg choices, and every way of facing those neurons for up to 4 folds).

That's for an ordinary wide layer, whose answer is each neuron's answer times its pull, all added up, plus a mood. Wire the strip straight to the answer as well (a skip connection, Toy 4.5) and one fewer will do. Arora and colleagues give the general range: a line with p straight pieces takes between p − 1 and p neurons in one layer.

The fine print: what depth does and doesn't promise

One wide layer can get close to anything, eventually. With enough neurons, each with a pull and a mood it can set freely, a single hidden layer can get as close as you like to any continuous curve on a bounded range (close, not exact): George Cybenko proved it in 1989 for S-shaped neurons, and Moshe Leshno and colleagues in 1993 for any bend that isn't a polynomial, ReLU included. So depth isn't about what's possible; it's about the price. Cybenko said as much about his own theorem: “we have focused only on existence,” and he suspected “the overwhelming majority of approximation problems will require astronomical numbers of terms.”

Some patterns are exponentially cheaper deep. Telgarsky's theorem: for every k there are networks with about k³ layers and only a few neurons in each that no network with about k layers can match closely unless its neuron count grows like 2k. Note what it says and doesn't: it's about whether good weights exist. It says nothing about training finding them.

Why this zigzag is so cheap: it repeats. Folding puts spots on top of each other, and from then on they get the same answer; Montúfar and colleagues describe each layer as folding the space of the layer before, so a deep network reuses its pieces “exponentially often”. That's why the two-neuron stack's zigzag repeats one tooth, while a wide layer can put its corners anywhere. Aggarwal's §4.2.1 makes the matching point, that depth can exploit repeated regularities in data. Repetition is what makes this example work; it isn't the only way depth can help, and deep networks with wider layers build plenty of shapes that don't repeat.

The jiggle, and what real networks do

Boris Hanin and David Rolnick (2019) shook a zigzag network like this one, adding bell-curve noise with a spread of 0.1 to its weights and biases, and found that it “ruins this beautiful structure”. The toy repeats their experiment on its own stack. Here are 101 jiggles (nos. 1 to 101) at every fold count, counted exactly:

Folds	Exact pieces	Median (the middle one)	Fewest	Most	As many pieces, or more
1	2	3	2	3	101 of 101
2	4	5	1	6	88 of 101
3	8	8	1	11	62 of 101
4	16	12	1	20	19 of 101
5	32	20	1	36	6 of 101
6	64	31	1	65	1 of 101
7	128	47	1	97	0 of 101
8	256	69	1	177	0 of 101
9	512	111	1	337	0 of 101
10	1,024	175	1	527	0 of 101

At one or two folds a jiggle often adds a corner (a first-layer neuron's bend slides onto the strip). With more folds the losses swamp that. And a count isn't a likeness: the one jiggle at 6 folds with 64 pieces or more has 65, lopsided, not the original 64. And look at jiggle no. 4: from 2 folds up it leaves a single straight piece. One early neuron goes quiet over the whole strip, and every layer after it has nothing left to fold.

Their bigger finding is about ordinary networks: at the start of training, the average number of straight pieces along a line grows only in proportion to the number of neurons, “far below the exponential upper bound”, and their experiments found it stays far below after training too. Other work (Eran Malach and Shai Shalev-Shwartz, 2019) asks whether gradient descent can use depth's advantages at all, and shows cases where it can't. Depth's practical value may lie as much in making training work as in raw expressive power; that's still argued.

Edges make shapes: the other story of depth

“Edges make shapes, shapes make whiskers” is the story of depth most people hear: each layer builds features out of the last layer's features. Aggarwal calls it hierarchical feature engineering (§4.2.1; for pictures, §9.2.7). There's real evidence for a version of it. When Matthew Zeiler and Rob Fergus (2014) looked inside a trained picture network, they wrote that “Layer 2 responds to corners and other edge/color conjunctions”, with dog faces and bird legs a few layers up. Chris Olah and colleagues (2020) traced curve detectors assembled from earlier line and curve detectors.

Keep it a cartoon, though. Those are hand-picked examples from particular networks; which layer holds what varies; Olah's team call their claims “deliberately speculative”; and single neurons often respond to several unrelated things. The zigzag is the version of the story you can prove.

Circuits got there first

Decades before the zigzag, computer scientists proved depth matters for logic circuits. Johan Håstad showed in 1986 that checking whether a list of bits has an odd number of 1s (parity) needs exponentially many AND and OR gates (with the inputs' opposites allowed too) if the circuit's depth is held to a fixed small number, while a deeper circuit does it cheaply. Telgarsky presents his result as the neural-network version of these “depth hierarchy theorems”.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §4.2 “Why Is Depth Beneficial?” (p. 120) and §4.2.1 on hierarchical feature engineering; §9.2.7 (p. 320) and §9.4.7 “The Effects of Depth” (p. 339).
Matus Telgarsky, “Benefits of depth in neural networks,” COLT 2016, PMLR 49:1517–1539; and the shorter “Representation benefits of deep feedforward networks,” arXiv:1509.08101 (2015).
Guido Montúfar, Razvan Pascanu, Kyunghyun Cho and Yoshua Bengio, “On the number of linear regions of deep neural networks,” NeurIPS 2014, arXiv:1402.1869.
Raman Arora, Amitabh Basu, Poorya Mianjy and Anirbit Mukherjee, “Understanding deep neural networks with rectified linear units,” ICLR 2018, arXiv:1611.01491.
Boris Hanin and David Rolnick, “Complexity of linear regions in deep networks,” ICML 2019, PMLR 97:2596–2604.
George Cybenko, “Approximation by superpositions of a sigmoidal function,” Mathematics of Control, Signals, and Systems 2 (1989): 303–314, doi:10.1007/BF02551274; Moshe Leshno, Vladimir Ya. Lin, Allan Pinkus and Shimon Schocken, “Multilayer feedforward networks with a nonpolynomial activation function can approximate any function,” Neural Networks 6 (1993): 861–867, doi:10.1016/S0893-6080(05)80131-5.
Eran Malach and Shai Shalev-Shwartz, “Is deeper better only when shallow is good?” (2019), arXiv:1903.03488.
Matthew D. Zeiler and Rob Fergus, “Visualizing and understanding convolutional networks,” ECCV 2014, doi:10.1007/978-3-319-10590-1_53; Chris Olah and colleagues, “Zoom In: An introduction to circuits,” Distill (2020), doi:10.23915/distill.00024.001.
Johan Håstad, “Almost optimal lower bounds for small depth circuits,” STOC 1986, doi:10.1145/12130.12132.
Historical Society of Pomona Valley, “Fold in half 12 times” (archived 2005), web.archive.org; Guinness World Records, “Most times to fold a piece of paper”.

Peek at the code

The whole folding network, in 47 lines.

This is the exact code the toy runs, with no machine-learning library: the tent, the stack written as a real network, and the wide layer. The exact corner counting lives in a second file, pieces.js, beside it. You don't need either to play.

Show the code
// fold.js: the folding network behind "Why Go Deep?"
// This is the real code the toy runs, shown as it is. No libraries.

// Every neuron here is a ReLU: it passes its total through if
// that's above zero, and answers 0 if not. Drawn as a line, a
// ReLU has exactly one bend, at zero.
export const relu = (z) => Math.max(0, z);

// One fold is a layer of two neurons. On a strip from 0 to 1:
//   neuron A = relu(x)         climbs from the start
//   neuron B = relu(x - 0.5)   wakes up at the middle
// and 2A - 4B is a tent: up from 0 to 1, then back down to 0.
export const tent = (x) => 2 * relu(x) - 4 * relu(x - 0.5);

// The deep stack, written as a real network. Each layer's two
// neurons read the layer before's tent, 2A - 4B, so the adding-up
// lives inside the next layer's pulls (its weights).
export function stack(folds) {
  const layers = [];
  for (let k = 0; k < folds; k++) {
    // the first layer reads the strip; later ones, a tent
    const pull = k === 0 ? [[1], [1]] : [[2, -4], [2, -4]];
    layers.push({ pull, mood: [0, -0.5] }); // mood: the bias
  }
  // The answer is the last layer's tent. With no folds at all,
  // the answer is the strip itself.
  const out = { pull: folds ? [2, -4] : [1], mood: 0 };
  return { layers, out };
}

// Run a network at one spot x of the strip.
export function run(net, x) {
  let a = [x];
  for (const { pull, mood } of net.layers) {
    a = pull.map((w, j) =>
      relu(w.reduce((s, wi, i) => s + wi * a[i], mood[j])));
  }
  const { pull, mood } = net.out;
  return pull.reduce((s, w, i) => s + w * a[i], mood);
}

// One wide layer: every neuron reads the strip itself. A neuron
// at spot t is relu(x - t), flat until t and then a ramp, so it
// bends the answer in one place only. Its pull is how hard.
export function wide(neurons, x) {
  return neurons.reduce((s, n) => s + n.pull * relu(x - n.at), 0);
}

Fig. 3. fold.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2002

A high-school junior folded paper in half twelve times.

Many references said you couldn't fold paper in half more than seven or eight times. Britney Gallivan's math teacher in Pomona, California, offered extra credit to anyone who could fold anything in half 12 times. She did it first with a square of gold foil, and then the challenge was restated: paper. She worked out the math too, in December 2001: a formula for how long the paper has to be. In her words, “you need four times the length to achieve the next fold.”

On 27 January 2002, while a junior in high school, she folded a single strip of paper in half 12 times. Guinness lists it as tissue paper, 4,000 feet long. In her words: “After eight hours of crawling on the floor, I was able to successfully fold the paper in half 12 times.”

Twelve folds piled up 212 = 4,096 layers. Her formula for a strip t thick folded n times is L = (π t / 6)(2n + 4)(2n − 1). A network has it easier: folding the number line once more costs the same two neurons, whether it's the second fold or the twelfth.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/depth/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 3.5
Words Near Words
Next · Toy 4.2 →
The Fading Signal

Chapter 4 · Deep Learning: Principles and Training Algorithms

4.1
Why Go Deep?
you're here
4.2
The Fading Signal
4.3
Cliffs and Valleys
4.4
Dying ReLUs
4.5
Skip the Queue
4.6
The Optimizer Race
4.7
Newton's Shortcut
4.8
Keep It Steady

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Why Go Deep? · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/depth/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/depth (MIT).

## The learner's goal

Fold a straight line into a zigzag with a stack of ReLU layers (two neurons each), then try to copy zigzags with one wide layer of neurons (pegs the learner switches on), and compare the price in neurons. The page's "Your turn": (1) copy the 2-tooth zigzag with one wide layer and no spare neurons (exactly 4 pegs: 0, 2/8, 4/8, 6/8); (2) copy the 4-tooth zigzag with one wide layer (all 8 pegs); (3) predict how many neurons one wide layer needs for a 12-fold zigzag (4,096; the stack needs 24).

## How to help

- Ask before telling. "What did the second fold do to the tent?" or "Where does the dashed zigzag turn a corner that your line doesn't?" works better than the answer.
- Don't give away which pegs copy the 2-tooth zigzag, or the 12-fold number, unless they ask outright. Nudge: each neuron in the wide layer bends the line at its own peg only; the line can't climb before its first neuron's spot (every neuron answers 0 there).
- Ticks count only after the learner's own tap on a peg or a target, or their own Check; tour presets never place pegs. If the learner's line already follows a straight stretch of the zigzag, a peg added inside that stretch gets a pull of 0 and bends nothing: the toy says so, and the 'no spare neurons' tick needs exactly the four useful pegs.
- If they answer 4,095 for 12 folds, they counted corners: one more neuron is needed to start the climb (the peg at 0). 24 is the stack's bill; 2,048 is the number of teeth.
- Keep the claim honest. Depth makes this zigzag far cheaper; it doesn't make every function cheaper, and one wide layer can approximate any continuous function with enough neurons. The zigzag's weights are hand-set; the jiggle shows how fragile they are, and training isn't guaranteed to find weights like these.
- Use their words first: fold (layer), neuron (ReLU unit), pull and mood (weight and bias), straight piece (linear region), corner, tooth, stack (deep), one wide layer (shallow).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional; the folding picture carries the idea.

## What the toy shows

Each layer of two neurons folds a line in half and doubles its zigzag; one wide layer pays a neuron for every straight piece. Then jiggle the weights and watch the pattern fall apart.

### The guided tour (what Siggy says, step by step)

1. **A strip of paper.** This is my strip, from 0 to 1. Every spot on it goes into a network and comes out as an answer, drawn above it. With no layers yet, the answer is just the spot: one straight piece. Each layer I add will be two neurons, and a neuron bends whatever it's given in one place.
   *Try it:* Press Fold to add the first layer of two neurons.
2. **Two neurons, one tent.** One layer, two neurons. One climbs steadily across the whole strip; the other wakes up at the middle and pulls down twice as hard, which turns the line back down. Together they make a tent: up to 1 and back to 0. Two straight pieces, one corner, one tooth.
   *Try it:* Press Fold again, and watch the dashed line. The new layer only sees the tent, and it folds the top half down over that line, then stretches.
3. **Every fold doubles.** Two folds: four straight pieces, two teeth. The second layer did to my tent what the first did to the strip: folded it in half. So every fold doubles the pieces, and every fold costs the same two neurons.
   *Try it:* Keep folding until the zigzag has 16 teeth. How many neurons did that take? The counts are under the graph.
4. **Real paper does it too.** Under the graph is my strip, opened out flat, with a crease at every corner of the zigzag. Fold a real strip of paper in half three times and open it: 7 creases, every eighth of the way along. The network folds its answers instead of the paper, but my three-fold zigzag has its 7 corners in exactly those spots.
   *Try it:* Press Unfold until there are 3 folds, and count the creases on the strip under the graph. Got a strip of paper? Fold it in half three times and check.
5. **Now spread out.** What if I don't stack my neurons? A wide network puts them all side by side in one layer, and each one reads the strip itself. Each neuron bends the line in one spot only, its own, and before its spot it's asleep (answering 0). You choose the spots. I'll work out their pulls (their weights) so that, after the first neuron wakes up, the line passes through my tent at every later neuron's spot and at the end.
   *Try it:* Tap the pegs under the graph to switch neurons on. Copy my one-tooth tent (the dashed line) with as few neurons as you can.
6. **The bill.** For one tooth both ways cost 2 neurons, and for two teeth, 4. Then they part. For 4 teeth my stack spends 6, and one wide layer needs 8: a neuron for every straight piece. At 10 folds it's 20 neurons against 1,024.
   *Try it:* Fold all the way to 10 and find that row in the bill. If you like, switch to the wide layer and try the 4-tooth zigzag yourself.
7. **Depth isn't free.** Here's the catch. My zigzag needs exactly the right pulls and moods. Jiggle no. 1 nudged every one of them (the weights and biases) by a small random amount, most of them less than a tenth: my 64 straight pieces became 35. Whole stretches went flat, and the teeth that are left are lopsided.
   *Try it:* Press New jiggle a few times and watch the count of pieces. Does any end with 64 pieces or more? If one does, does it still look like my zigzag? Then switch the jiggle off.
   *Note:* I chose these weights by hand. Small random nudges often spoil this design; training might find a different way to make a zigzag, and this experiment can't say how often. Researchers who jiggled a zigzag network like mine saw it fall apart the same way, and found that ordinary networks, random or trained, make far fewer pieces than the most they could.
8. **Your turn.** Your turn. Copy my 2-tooth zigzag with one wide layer and no spare neurons. Then copy the 4-tooth one. Then, below the bench, predict the bill for 12 folds.
   *Try it:* Pick a zigzag to copy above the pegs, then tap pegs. The tracker under the graph ticks each one you finish.

### The world

The strip runs from x = 0 to 1. A fold is a layer of two ReLU neurons, relu(x) and relu(x − 0.5) on the first layer, and relu(2a − 4b) and relu(2a − 4b − 0.5) after that (a, b: the layer before's two neurons); the answer is 2a − 4b of the last layer. It folds from 0 to 10 times (Fold and Unfold buttons; the fold is animated unless the learner prefers reduced motion). Under the graph, the strip is drawn opened out with a crease at every corner.

The bill (computed by pieces.js, exactly):

| Folds | Stack's neurons | Teeth | Straight pieces | One wide layer needs |
|---|---|---|---|---|
| 1 | 2 | 1 | 2 | 2 |
| 2 | 4 | 2 | 4 | 4 |
| 3 | 6 | 4 | 8 | 8 |
| 4 | 8 | 8 | 16 | 16 |
| 5 | 10 | 16 | 32 | 32 |
| 6 | 12 | 32 | 64 | 64 |
| 7 | 14 | 64 | 128 | 128 |
| 8 | 16 | 128 | 256 | 256 |
| 9 | 18 | 256 | 512 | 512 |
| 10 | 20 | 512 | 1,024 | 1,024 |

The wide layer: eight pegs at 0, 1/8, 2/8, 3/8, 4/8, 5/8, 6/8, 7/8. Each peg switched on is one neuron relu(x − t). The toy solves the pulls so the line stays at 0 until the first neuron's spot, then passes through the target zigzag at each later neuron's spot and at the strip's end. Targets: 1, 2 or 4 teeth (1, 2 or 3 folds). Checked over all 256 peg choices: the 1-tooth tent needs pegs 0 and 4/8 (2 neurons), the 2-tooth zigzag 0, 2/8, 4/8, 6/8 (4), and the 4-tooth zigzag all 8.

The jiggle: every pull and mood of the stack gets a bell-curve nudge with spread 0.1 (seeded; "jiggle no. 1", "no. 2", … are the same for everyone), and the pieces are counted exactly again. Over jiggles nos. 1–101: at 6 folds (64 pieces exact) the middle jiggle keeps 31, the most 65, and 1 of 101 keep 64 or more; at 10 folds (1,024 exact) the middle keeps 175 and the most 527. A jiggle can also add a corner or two (a first-layer neuron's bend slides onto the strip).

### What the glow means

There's no glowing kitten on this bench: the graph is the stage. The purple line is the stack's answer (orange when jiggled, with the exact zigzag faint behind it, or orange for the wide layer's line against a dashed target); the green dashed line at ½ is where the next fold will fold. The paper strip under the graph has a crease at every corner. The network picture beside the bench draws one circle per neuron, each with a little bend.

## The code the toy runs (exactly)

```js
// fold.js: the folding network behind "Why Go Deep?"
// This is the real code the toy runs, shown as it is. No libraries.

// Every neuron here is a ReLU: it passes its total through if
// that's above zero, and answers 0 if not. Drawn as a line, a
// ReLU has exactly one bend, at zero.
export const relu = (z) => Math.max(0, z);

// One fold is a layer of two neurons. On a strip from 0 to 1:
//   neuron A = relu(x)         climbs from the start
//   neuron B = relu(x - 0.5)   wakes up at the middle
// and 2A - 4B is a tent: up from 0 to 1, then back down to 0.
export const tent = (x) => 2 * relu(x) - 4 * relu(x - 0.5);

// The deep stack, written as a real network. Each layer's two
// neurons read the layer before's tent, 2A - 4B, so the adding-up
// lives inside the next layer's pulls (its weights).
export function stack(folds) {
  const layers = [];
  for (let k = 0; k < folds; k++) {
    // the first layer reads the strip; later ones, a tent
    const pull = k === 0 ? [[1], [1]] : [[2, -4], [2, -4]];
    layers.push({ pull, mood: [0, -0.5] }); // mood: the bias
  }
  // The answer is the last layer's tent. With no folds at all,
  // the answer is the strip itself.
  const out = { pull: folds ? [2, -4] : [1], mood: 0 };
  return { layers, out };
}

// Run a network at one spot x of the strip.
export function run(net, x) {
  let a = [x];
  for (const { pull, mood } of net.layers) {
    a = pull.map((w, j) =>
      relu(w.reduce((s, wi, i) => s + wi * a[i], mood[j])));
  }
  const { pull, mood } = net.out;
  return pull.reduce((s, w, i) => s + w * a[i], mood);
}

// One wide layer: every neuron reads the strip itself. A neuron
// at spot t is relu(x - t), flat until t and then a ramp, so it
// bends the answer in one place only. Its pull is how hard.
export function wide(neurons, x) {
  return neurons.reduce((s, n) => s + n.pull * relu(x - n.at), 0);
}
```

## The science, briefly

- The tent: tent(x) = 2·relu(x) − 4·relu(x − ½) on [0, 1]. Composed k times it has 2^(k−1) teeth, 2^k straight pieces and 2^k − 1 corners, at the multiples of 1/2^k, with slopes ±2^k (Telgarsky 2016, Lemma 3.11: 'f^k has 2^(k−1) copies of f'). Telgarsky's own tent adds an outer ReLU, which changes nothing on [0, 1]; here the adding-up is absorbed into the next layer's weights, as Montúfar et al. (2014) describe.
- One wide layer with m ReLU neurons on one input makes at most m corners, so at most m + 1 straight pieces (Montúfar et al. 2014's shallow count with one input; Arora et al. 2018). For this zigzag it needs exactly 2^k: one per corner, plus one, because with one neuron per corner every pull changes the slope by ±2^(k+1) and the first piece's slope (2^k) can't be a sum of those. With a skip connection (the input also wired straight to the answer), 2^k − 1 will do.
- Universal approximation: one hidden layer can approximate any continuous function on a box, given enough neurons (Cybenko 1989 for sigmoids; Leshno et al. 1993 for any non-polynomial activation, including ReLU). Depth changes the price, not what's possible. Cybenko: 'the overwhelming majority of approximation problems will require astronomical numbers of terms.'
- Telgarsky (2016): for every k there are networks with Θ(k³) layers and Θ(1) nodes per layer that networks with O(k) layers can't approximate unless they have Ω(2^k) nodes. It's a representation result (such weights exist), not a training result.
- Hanin & Rolnick (2019): slightly perturbing the sawtooth network's weights (Gaussian noise, standard deviation 0.1) 'ruins this beautiful structure'; at initialization the average number of pieces along a line grows linearly in the number of neurons, and empirically stays far below the maximum after training. The toy's jiggle repeats their perturbation.
- Folding: Montúfar et al. (2014) describe each hidden layer as folding the space of the layer before, so a deep network re-uses pieces of computation exponentially often; spots folded onto each other get the same answer from then on. That's why the cheap zigzag repeats one tooth: depth pays off for patterns that repeat (Aggarwal §4.2.1 on repeated regularities).
- Edges to shapes: in trained vision networks, early layers often hold edge-, line- and curve-like detectors and later layers larger, more class-specific patterns (Zeiler & Fergus 2014; Olah et al. 2020, who call their claims speculative). 'Layer 1 edges, layer 2 shapes' is a cartoon, not a law.
- Circuits: Håstad (1986) proved parity needs exponentially many gates in bounded-depth Boolean circuits; Telgarsky presents his result as the neural-network analog of such depth hierarchy theorems.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.2 Why Is Depth Beneficial?, p. 120; §4.2.1 hierarchical feature engineering; §9.2.7 and §9.4.7).
- Telgarsky, 'Benefits of depth in neural networks', COLT 2016, PMLR 49:1517–1539, https://proceedings.mlr.press/v49/telgarsky16.html; and 'Representation benefits of deep feedforward networks', arXiv:1509.08101.
- Montúfar, Pascanu, Cho & Bengio, 'On the number of linear regions of deep neural networks', NeurIPS 2014, arXiv:1402.1869.
- Arora, Basu, Mianjy & Mukherjee, 'Understanding deep neural networks with rectified linear units', ICLR 2018, arXiv:1611.01491.
- Hanin & Rolnick, 'Complexity of linear regions in deep networks', ICML 2019, PMLR 97:2596–2604, arXiv:1901.09021.
- Cybenko 1989, doi:10.1007/BF02551274; Leshno, Lin, Pinkus & Schocken 1993, doi:10.1016/S0893-6080(05)80131-5.
- Zeiler & Fergus, ECCV 2014, doi:10.1007/978-3-319-10590-1_53; Olah et al., 'Zoom In', Distill 2020, doi:10.23915/distill.00024.001.
- Håstad 1986, STOC, doi:10.1145/12130.12132.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.1-facts.md

