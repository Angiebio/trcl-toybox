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
All toys › Chapter 9: Networks that see

Toy 9.3 · about 10 minutes · Aggarwal §9.2.4

Pool It Down

Your goal: shrink Siggy's picture by pooling, then slide a dot to find one slide the smaller map ignores, one it notices, and one that just moves it over.

Pooling shrinks a map by boiling each little window down to one number: its biggest (max pooling) or its average. Networks that see do it after their filters. Press Start, shrink Siggy, then slide a dot one square at a time and watch whether the small map notices, and what a two-square slide does.

Start
Playing together? Pick One dot. One of you slides it one square; the other says, before looking, whether the small map will change. Then swap.

THE GOAL: SHRINK, THEN WIGGLE
→

Her portrait, 256 numbers, pooled to 64. Then a dot, slid one square at a time: which slides does the small map ignore, which does it notice, and which just move it over?

Picture · 16 × 16 = 256
→
Small map · 8 × 8 = 64
Slide the picture:
←
↑
↓
→
Back to start
Slid: not slid
Found:
forgiven
noticed
a whole window
0 of 3

Blank is 0, full purple 1. The small map is drawn as big as the picture, so each square sits over its window. Dashed orange: different from the starting map.

To draw with the keyboard: arrow keys move the pen, Shift with an arrow moves four squares, Space or Enter puts the pen down or lifts it, Escape lifts it. Drawing makes your drawing the new starting picture.

Step 6 of 7 · Siggy says

A whole window

Now a bigger slide: two squares, straight, one whole window. Watch what happens to the small map this time. It doesn't just change. It moves.

Slide the dot two squares in one direction, then compare the small map with how it started.

Back
Skip to free play
Next
THE WIGGLE TEST · what the slide did to the small map

Not slid yet. Use the slide buttons under the picture.

POOLING · what each window keeps, and how big it is
Keep
Max
Average
Window
2 × 2
4 × 4
PICTURE · what gets pooled (a map of numbers, scaled 0 to 1 here)
Siggy
Siggy's edges
One dot
Draw your own
Pen
Eraser
Clear

Drawing on the picture makes your drawing the new starting point: slides count from there.

ONE WINDOW, UP CLOSE · tap a square of the small map

Square 4, 4 of the small map comes from rows 7 to 8 and columns 7 to 8 of the picture.

1
0
0
0

Max keeps the biggest: 1. (The average would be 0.25.)

Start the tour again

Try this

Three slides, three answers.

Use the slide buttons under the picture. Each row compares the small map now with the starting one, and so does the tracker, so press “Back to start” before trying another direction (and the same arrow twice for a whole window). Only your own slides count.

A slide it forgives

Slide the picture one square so the max-pooled map stays exactly as it was.

·

A slide it notices

Slide the picture one square so the max-pooled map changes.

·

A whole window

Slide the picture a whole window's width, straight, without pushing any ink off the edge, so the pooled map moves over by exactly one square.

·

0 of 3 found so far.

More to try
Does average pooling forgive the same one-square slides of the dot as max pooling? Why?
Draw a short line, three squares long, that crosses from one 2-by-2 window into the next. Find a one-square slide that max pooling forgives but average pooling notices. (With a line two squares long, kept on the paper, it can't be done. Why not?)
On Siggy's whole portrait, with 2-by-2 max pooling, none of the four one-square slides is forgiven. Switch to 4-by-4 windows: which one is?
Pool Siggy's edges with 4-by-4 windows. Which windows still say “there's an edge in here”?
With 2-by-2 windows, slide Siggy two squares right. The small map moves over, but the challenge doesn't count it. Why? Then try two squares down.

What just happened

You squashed a map, and tested its memory.

Pooling replaced each little window with one number: the biggest in it, or the average. The map came out with a quarter as many numbers, or a sixteenth with 4-by-4 windows. Max pooling keeps the strongest value in each window, and which window it was in, but forgets exactly where inside.

That forgetting is the point. A dot that moves around inside its own window doesn't change the small map at all, so the layers after it see exactly the same thing. One step across a window's edge and the small map changes (for the dot, just two of its squares), and a whole-window slide just moves it over. Those are three different kinds of “not minding”: nothing changed, most things stayed the same, and everything moved together. After one 2-by-2 pooling, a two-square slide is a one-square slide of the small map, which a second pooling layer may or may not forgive. Later layers see bigger parts of the picture, but even a one-pixel slide can sometimes change a big network's answer (the science below has the numbers).

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the small map	8 × 8	the pooled feature map
a window	w × w	a pooling region (with stride w, non-overlapping)
keep the biggest	max	max pooling
keep the average	mean	average pooling
a slide	(dx, dy)	a translation (shift) of the input
a slide it forgives (nothing changed)		invariance to that translation
most squares stayed the same		approximate local translation invariance
a whole window: the map moves along		translation equivariance
Siggy's edges	ReLU(x ⋆ W) / 4	a feature map after the ReLU layer (scaled)

The science below · optional

For the curious: the numbers and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

Max and average, written down

For a window W of the map, max pooling keeps max(W) and average pooling keeps the sum of W divided by the number of squares in it. The windows here are w by w and jump w squares at a time, so they tile the map without overlapping, and a 16-wide map becomes 16 ÷ w wide. That's Toy 9.2's size rule with no padding and steps as wide as the window: (16 − w) ÷ w + 1. Pooling has no numbers to learn; it's the same fixed rule everywhere.

In a network, pooling usually comes after a filter's map has been through ReLU, the step that sets negative numbers to 0. That's how “Siggy's edges” was made: Toy 9.1's all-edges filter, one ring of padding so the map stays 16 wide, ReLU, then divided by 4 so every number lands between 0 and 1.

How much does it forgive, exactly?

For a single dot and max pooling, there's an exact answer. A one-square slide is forgiven when the dot stays inside its window. Put the dot on each spot of one window in turn and try all four slides from each: a 2-by-2 window forgives 8 of the 16 (exactly half), a 4-by-4 window 48 of 64 (exactly three quarters). In general, a w-wide window forgives (w − 1) ÷ w of them. A slide of exactly w squares, straight, is never forgiven: the small map moves over by one square instead.

For a whole picture of 0s and 1s, the rule is: max pooling notices a slide exactly when some window gains its first ink or loses its last. Ink can cross from one window into another unnoticed, as long as every window keeps some. With a whole portrait, some window nearly always gains or loses: with Siggy and 2-by-2 max pooling, none of the four one-square slides is forgiven; with 4-by-4 windows, one is.

Goodfellow, Bengio and Courville put it carefully: pooling “helps to make the representation approximately invariant to small translations of the input. Invariance to translation means that if we translate the input by a small amount, the values of most of the pooled outputs do not change.” Approximately, small, most: each word is doing work.

In big networks: less forgiving than you'd think

It's often said that convolutional networks don't mind where things are in a picture. Aharon Azulay and Yair Weiss tested that on large modern networks and found that “the chance that a CNN output on a randomly chosen image will change after translating downward by a single pixel can be as high as 30%.” The output there is the network's top answer, and how often it changed depended on the network. Their explanation is the one this toy shows in miniature: big steps (strides, and the subsampling inside pooling) skip positions, so a one-pixel slide can land things in different windows.

Richard Zhang described max pooling as two steps, “(1) evaluating the max operator densely and (2) naive subsampling,” and showed that blurring the map between the two makes networks more stable under small shifts.

Max or average? Overlap or not?

Early convolutional networks shrank their maps by averaging or by taking bigger steps; the 1989 zip-code network in Toy 9.2's drawer used steps of 2. Dominik Scherer, Andreas Müller and Sven Behnke compared the options in 2010 and found that “a maximum pooling operation significantly outperforms subsampling operations.” Who first used max pooling is disputed between sources, so we won't name one.

Windows can overlap, too. AlexNet (2012) pooled 3-wide windows 2 squares apart, and its authors reported that this “reduces the top-1 and top-5 error rates by 0.4% and 0.3%” compared with 2-wide windows 2 apart. Scherer and colleagues, on a different dataset, found overlapping windows “no significant improvement.” Small effects, honestly reported both ways.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The ReLU layer is §9.2.3, pooling §9.2.4, and AlexNet §9.4.1. (The 1st edition numbers these differently.)
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §9.3 and §9.10, free online.
Aharon Azulay and Yair Weiss, “Why do deep convolutional networks generalize so poorly to small image transformations?” Journal of Machine Learning Research 20, no. 184 (2019): 1–25, jmlr.org.
Richard Zhang, “Making convolutional networks shift-invariant again,” ICML 2019, arXiv:1904.11486.
Dominik Scherer, Andreas Müller and Sven Behnke, “Evaluation of pooling operations in convolutional architectures for object recognition,” ICANN 2010, doi:10.1007/978-3-642-15825-4_10.
Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, “ImageNet classification with deep convolutional neural networks,” NeurIPS 2012, proceedings.neurips.cc.
David H. Hubel and Torsten N. Wiesel, “Receptive fields, binocular interaction and functional architecture in the cat's visual cortex,” Journal of Physiology 160 (1962): 106–154, doi:10.1113/jphysiol.1962.sp006837.
Kunihiko Fukushima, “Neocognitron,” Biological Cybernetics 36 (1980): 193–202, doi:10.1007/BF00344251.
The fact packet behind this page: research/toy-9.1-9.2-9.3-facts.md.

Peek at the code

Pooling and sliding, in 43 lines.

This is the exact code the toy runs to make the small map and to slide the picture. Plain JavaScript, no library. You don't need it to play.

Show the code
// pool.js: shrink a map by boiling each window down to
// one number, and slide a map over. This is the real
// code the toy runs.

// map: rows of numbers, each from 0 to 1.
// size: the window's width (2 or 4 here). The window
// jumps a whole window each time, so windows don't overlap.
// kind: "max" keeps the biggest number in each window;
// "average" keeps the average of all of them.
export function pool(map, size, kind) {
  const rows = Math.floor(map.length / size);
  const cols = Math.floor(map[0].length / size);
  const out = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const patch = [];
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          patch.push(map[r * size + i][c * size + j]);
        }
      }
      const total = patch.reduce((a, b) => a + b, 0);
      row.push(kind === "max"
        ? Math.max(...patch)
        : total / patch.length);
    }
    out.push(row);
  }
  return out;
}

// Slide a whole map dx squares right and dy squares down
// (negative numbers go left and up). Whatever slides off
// the edge is lost, and paper (0) slides in.
export function slideMap(map, dx, dy) {
  return map.map((row, r) => row.map((_, c) => {
    const rr = r - dy, cc = c - dx;
    const inside = rr >= 0 && cc >= 0 &&
      rr < map.length && cc < row.length;
    return inside ? map[rr][cc] : 0;
  }));
}

Fig. 1. pool.js, imported into this page from the same file the bench uses. The pictures and the challenge's rules are in world.js beside it.

From Rummage's history drawer · 1962

The cells that didn't mind exactly where.

In their 1962 paper, David Hubel and Torsten Wiesel described two kinds of cells in the cat's visual cortex. “Simple” cells cared exactly where a line was. “Complex” cells cared about its angle just as much, but in their words, “a stimulus was effective wherever it was placed in the field, provided that the orientation was appropriate.”

They guessed why: perhaps a complex cell listens to many simple cells that prefer the same angle, each watching a slightly different spot. They called the idea “obviously tentative” and said it “should not be interpreted literally”, and Hubel later noted problems with it in monkeys. It inspired engineers anyway. In Kunihiko Fukushima's 1980 neocognitron, each layer of “C-cells” was wired to S-cells so that “even if a stimulus pattern … is shifted a little in position, the C-cell will keep responding as before.” His C-cells added their inputs up through fixed connections; they didn't take a max.

Today's pooling layers come from that line of thinking. Goodfellow, Bengio and Courville say it plainly: complex cells “are invariant to small shifts in the position of the feature. This inspires the pooling units of convolutional networks.” Siggy, a cat who also doesn't mind exactly where the toy is as long as it's nearby, approves.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/pooling/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 9.2
Padding and Strides
Next · Toy 11.1 →
Which Treat Jar?

Chapter 9 · Convolutional Neural Networks

9.1
Sliding Filters
9.2
Padding and Strides
9.3
Pool It Down
you're here
9.4
Same Cat, New Angle
coming
9.5
What the Filters Saw
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Pool It Down · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/pooling/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 9.3, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/pooling (MIT).

## The learner's goal

The page's goal: "shrink Siggy's picture by pooling, then slide a dot to find one slide the smaller map ignores, one it notices, and one that just moves it over." The challenge has three parts ("n of 3"): a slide it forgives (slide the picture one square so the max-pooled map stays exactly as it was); a slide it notices (slide the picture one square so the max-pooled map changes); a whole window (slide the picture a whole window's width, straight, without pushing any ink off the edge, so the pooled map moves over by exactly one square). Each is judged against the picture as it was before any slide, and only for slides the learner made with the slide buttons.

## How to help

- Ask before telling. "Which window is the dot in now? Which one will it be in after you slide it?" works better than the answer.
- The rule behind the first two parts: with max pooling, a lone dot can move anywhere inside its own window and the small map doesn't change; one square out of its window and it does. The dot starts at row 7, column 7, the top-left square of its 2-by-2 window, so sliding it right or down is forgiven, and left or up is noticed. Let them find that.
- A whole-window slide (2 squares with 2-by-2 windows, 4 with 4-by-4), straight, moves the small map over by exactly one square, as long as nothing slides off the edge. That's the third part.
- Don't overclaim. Pooling makes a network a little less fussy about small shifts; it doesn't make it shift-proof. With the dot on each spot of one window in turn, four slides each, its one-square slides are forgiven 8 of 16 times (50%) with a 2-by-2 window and 48 of 64 (75%) with 4-by-4. With Siggy's whole portrait and 2-by-2 max pooling, none of the four one-square slides is forgiven.
- For pictures of 0s and 1s, max pooling notices a slide exactly when some window gains its first ink or loses its last; ink can cross between windows unnoticed if every window keeps some. On graded maps (Siggy's edges), max keeps the strongest response in each window, not a yes or no.
- Three different kinds of "not minding": forgiven here means every number of the small map stayed the same (exact invariance to that slide); "most numbers stayed the same" is the weaker sense Goodfellow et al. mean by approximately invariant; a whole-window slide moving the small map over is equivariance (the map moves with the picture). None of them says what a whole network would decide.
- Every comparison is with the starting picture (before any slide). Press "Back to start" before trying another direction; for a whole-window slide, press the same arrow twice.
- Max keeps the biggest number in each window; average keeps the mean. They agree when every square in the window is the same.
- Use their words first: small map, window, slide, forgiven. The textbook words are pooled feature map, pooling region, translation (shift), and "approximately invariant to small translations" (Goodfellow et al. 2016).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Shrink Siggy's portrait with max or average pooling, then slide a dot to find exactly how much shifting the smaller map forgives.

### The guided tour (what Siggy says, step by step)

1. **Shrink me.** My picture is 256 numbers: blank squares are 0 and purple ink is 1. Pooling squashes each 2-by-2 window into one number. Max pooling keeps the biggest of the four. So my portrait becomes 8 by 8, just 64 numbers, and you can still find my ears and whiskers.
   *Try it:* Tap a square of the small map. The orange box shows its four squares, and the numbers appear below. Which one won?
2. **Max or average.** Average pooling keeps the average of the four instead. A window with one inked square out of four gives 0.25, so my lines turn soft and gray. Max pooling would say 1: there's ink somewhere in here.
   *Try it:* Switch between Max and Average, tapping the same square each time. When do the two agree?
3. **Bigger windows.** With 4-by-4 windows that don't overlap, four windows fit across my 16 squares and four fit down. So my portrait becomes 4 by 4: 16 numbers instead of 256.
   *Try it:* Try 4-by-4 with Max, then with Average. Can you still tell I'm a cat?
4. **A feature map.** In a real network, pooling works on a filter's map, not on the picture. This is my portrait after an edge filter (Toy 9.1 builds these): each square scores how much it differs from its four neighbors, with negative scores set to 0. Max pooling keeps the strongest score in each window, and which window it was in, but not exactly where inside.
   *Try it:* Tap a few squares of the small map. What does each one still tell you, and what has it forgotten?
5. **The wiggle test.** One dot, and 2-by-2 max pooling. If I slide the dot over by one square, does the small map notice? I've got a hunch the answer is “it depends”.
   *Try it:* Use the slide buttons. Find a one-square slide that leaves the small map exactly as it was, and one that changes it. Press “Back to start” between tries.
6. **A whole window.** Now a bigger slide: two squares, straight, one whole window. Watch what happens to the small map this time. It doesn't just change. It moves.
   *Try it:* Slide the dot two squares in one direction, then compare the small map with how it started.
7. **How much does it forgive?** Here's what I found. A dot can move around inside its own window and max pooling doesn't notice; one square out of its window, and it does. Put the dot on each spot of one window in turn and try all four slides: a 2-by-2 window forgives 8 of the 16, half; a 4-by-4 window forgives 48 of 64, three quarters. A whole-window slide just moves the small map over. Pooling forgives some small wiggles, not all.
   *Try it:* Switch to 4-by-4 windows and try the dot's four one-square slides. Why does it forgive more of them now? Then try my whole portrait.

### The world

Pictures (16 by 16, each square scaled 0 to 1 here): Siggy, Siggy's edges, One dot, Draw your own. "Siggy's edges" is Toy 9.1's all-edges filter [0 -1 0 / -1 4 -1 / 0 -1 0] run on her portrait with one ring of zero padding (so it stays 16 wide), negatives set to 0 (ReLU), divided by 4 so it fits 0 to 1: a real feature map. Pooling: max or average, over 2-by-2 or 4-by-4 windows that don't overlap (16 by 16 becomes 8 by 8 or 4 by 4). The slide buttons move the whole picture one square at a time, up to 4 each way; what slides off the edge is lost and paper slides in. Drawing on the picture makes the drawing the new start (the slide resets). Tapping a square of the small map shows its window's numbers, the max and the average.

### What the glow means

No kitten glow: the orange box on the picture is the window behind the small-map square shown up close (outlined in solid orange). After a slide, every small-map square that differs from before the slide gets a dashed orange outline, and the page counts them.

## The code the toy runs (exactly)

```js
// pool.js: shrink a map by boiling each window down to
// one number, and slide a map over. This is the real
// code the toy runs.

// map: rows of numbers, each from 0 to 1.
// size: the window's width (2 or 4 here). The window
// jumps a whole window each time, so windows don't overlap.
// kind: "max" keeps the biggest number in each window;
// "average" keeps the average of all of them.
export function pool(map, size, kind) {
  const rows = Math.floor(map.length / size);
  const cols = Math.floor(map[0].length / size);
  const out = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const patch = [];
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          patch.push(map[r * size + i][c * size + j]);
        }
      }
      const total = patch.reduce((a, b) => a + b, 0);
      row.push(kind === "max"
        ? Math.max(...patch)
        : total / patch.length);
    }
    out.push(row);
  }
  return out;
}

// Slide a whole map dx squares right and dy squares down
// (negative numbers go left and up). Whatever slides off
// the edge is lost, and paper (0) slides in.
export function slideMap(map, dx, dy) {
  return map.map((row, r) => row.map((_, c) => {
    const rr = r - dy, cc = c - dx;
    const inside = rr >= 0 && cc >= 0 &&
      rr < map.length && cc < row.length;
    return inside ? map[rr][cc] : 0;
  }));
}
```

## The science, briefly

- Max pooling: the largest value in each window. Average pooling: the mean. With window size w and step w (no overlap), a 16-wide map becomes 16/w wide; in general floor((n − w)/s) + 1 (Dumoulin & Visin 2016, Relationship 7).
- Exact tolerance for a lone dot under max pooling: a one-square slide is forgiven when it stays inside the dot's window. Over the spots of one window, four slides each, that's (w − 1)/w: 8 of 16 (half) for w = 2, 48 of 64 (three quarters) for w = 4. A slide of exactly w moves the pooled map by one square (whatever falls off the edge is lost).
- Goodfellow, Bengio & Courville (2016, §9.3): pooling helps make the representation "approximately invariant to small translations": "the values of most of the pooled outputs do not change." Azulay & Weiss (2019, JMLR 20(184)): in their tests of large modern networks, shifting a picture down by one pixel changed the network's top answer on as many as 30% of images, depending on the network; strided subsampling ignores the sampling theorem. Zhang (2019, ICML): max pooling is a dense max followed by naive subsampling; blurring before subsampling restores some shift invariance.
- Overlapping pooling (AlexNet, 3-wide windows 2 apart) cut top-1/top-5 error by 0.4/0.3 points (Krizhevsky et al. 2012); Scherer et al. (2010) found max pooling significantly better than subsampling, and overlap no significant improvement.
- Biology: Hubel & Wiesel's (1962) complex cells responded to a properly oriented line or edge "wherever it was placed in the field", and they proposed, "obviously tentative", that complex cells pool simple cells with the same orientation at shifted positions. Fukushima's neocognitron (1980) built that as fixed C-cell layers over S-cells. Goodfellow et al. (§9.10): complex cells "are invariant to small shifts in the position of the feature. This inspires the pooling units of convolutional networks."

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.2.3 ReLU, §9.2.4 pooling, §9.4.1 AlexNet).
- Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §9.3 and §9.10, deeplearningbook.org.
- Azulay & Weiss 2019, JMLR 20(184):1-25, jmlr.org/papers/v20/19-519.html; Zhang 2019, ICML, arXiv:1904.11486.
- Hubel & Wiesel 1962, J. Physiol. 160:106-154, doi:10.1113/jphysiol.1962.sp006837; Fukushima 1980, doi:10.1007/BF00344251.
- Krizhevsky, Sutskever & Hinton 2012, NeurIPS; Scherer, Müller & Behnke 2010, ICANN, doi:10.1007/978-3-642-15825-4_10.
- The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md

