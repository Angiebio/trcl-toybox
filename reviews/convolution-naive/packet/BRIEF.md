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

Toy 9.1 · about 12 minutes · Aggarwal §9.1–9.2

Sliding Filters

Your goal: build a little 3-by-3 filter that lights up the up-and-down lines in Siggy's portrait and ignores her side-to-side whiskers.

The filter is nine numbers in a little window that slides across the picture and makes a new picture, the map. It's the basic part of the networks that see pictures (convolutional neural networks). Press Start, then Slide. When you've found the first filter, find one for her whiskers.

Start
Playing together? One of you changes a filter number; the other predicts which parts of Siggy will light up on the map. Then swap.

THE GOAL: THESE LINES, NOT THOSE
light these up
leave these blank

Make the green up-and-down lines light up on the map, in orange or lilac. Leave her whiskers, where they reach past her head, blank (exactly 0). Her ears, eyes and chin can do what they like.

Picture · 16 × 16
→
Map · 14 × 14
Slide again
Pen
Eraser
Undo
Clear
Siggy
Finders:
up-and-down
side-to-side
0 of 2

On the map: orange is a total above 0, lilac below 0, paper exactly 0.

To draw with the keyboard: arrow keys move the pen, Shift with an arrow moves four squares, Space or Enter puts the pen down or lifts it, Escape lifts it.

Step 6 of 7 · Siggy says

Now my whiskers

Now the other way round: a filter for my whiskers. It should light up on side-to-side lines and say exactly 0 on flat ink and on up-and-down lines. If you found the last one, you may not need to start from scratch.

Make the side-to-side test square light up while the other two say 0. Watch my whiskers on the map.

A hint: try turning your up-and-down filter on its side, so its rows become its columns.

Back
Skip to free play
Next
THE FILTER · nine numbers, -4 to 4 (the kernel's weights)

Test squares: flat ink 0 · up-and-down 2 · side-to-side 2

−
0
+
−
−1
+
−
0
+
−
−1
+
−
4
+
−
−1
+
−
0
+
−
−1
+
−
0
+

Its nine numbers add up to 0.

Siggy's filter drawer:
Copy
Blur
All edges
All zeros

Full orange means 4, the most this filter can say; full lilac means −4, the least.

THREE TEST SQUARES · the strongest spot on each

The window fits at 16 spots on each test square. The number shown is the one farthest from 0, sign and all; a test square is blank only if all 16 are 0.

Flat ink
→
0: blank
Up-and-down line
→
2: lit
Side-to-side line
→
2: lit

It lights up on both lines, so it isn't either finder yet.

ONE SPOT, UP CLOSE · picture square × filter number, then add (a dot product)

Row 5, column 4 of the map. Its window covers rows 5 to 7 and columns 4 to 6 of the picture.

0 × 0
= 0
1 × −1
= −1
0 × 0
= 0
0 × −1
= 0
1 × 4
= 4
0 × −1
= 0
0 × 0
= 0
1 × −1
= −1
0 × 0
= 0

2
−1 + 4 − 1 = 2

Start the tour again

Try this

Two finders, by hand.

Change the numbers in the filter box, beside Siggy's card, until it passes one of these. Each row checks itself against the three test squares, and so does the tracker under the picture. It has to be a filter you changed yourself; the ones in Siggy's drawer don't pass either test.

An up-and-down finder

It lights up on the up-and-down line, and says exactly 0 on flat ink and on the side-to-side line.

not found yet

·

A side-to-side finder, for whiskers

It lights up on the side-to-side line, and says exactly 0 on flat ink and on the up-and-down line.

not found yet

·

0 of 2 found so far.

More to try
In free play, clear the picture and draw a solid block of ink. Make an up-and-down finder that turns its left edge orange and its right edge lilac. Then swap the colors, changing as few numbers as you can.
Back on Siggy: can any filter make the line down the left side of her head orange and the line down the right side lilac, right where each line is? (Tap the map square centered on each line and compare the nine squares under the window. The filter uses the same nine numbers everywhere.)
Build a slant finder for her ears that says 0 on all three test squares. Is it possible? (It is. What do its rows and its columns each add up to?)
What does a filter whose numbers add up to more than 0 do on flat ink? Less than 0?
In free play, clear the picture and draw a 7. Which of your finders lights up its slanted stroke: one, both, or neither?
Find two different up-and-down finders. Do their maps of Siggy look the same?

What just happened

You built a feature detector.

At every spot where it fit, your filter multiplied the nine squares under it by its nine numbers and added them up. That gave one number per spot, and together they made the map. The same nine numbers were used everywhere, so whatever the filter noticed, it noticed it anywhere in the picture.

Then you chose those numbers so that each square of the map is a score for the little patch under it: big, either way, near an up-and-down line, and exactly 0 on flat ink and side-to-side lines. (Other shapes, like a dot or a corner, can score too.) In a convolutional network, the first layer holds many filters like yours, each making its own map. Each total also gets a bias added and goes through an activation, often ReLU, which keeps the orange side and turns the lilac to 0. And nobody types the numbers in: training starts from random ones and nudges each, over many examples, in whichever direction makes the network's mistakes smaller.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the filter	W (3 × 3)	a kernel, or filter (its numbers are weights)
one spot's sum	Σ x · w	a dot product over the receptive field
the window		the receptive field of one map square
sliding it everywhere	x ⋆ W	convolution (strictly, cross-correlation)
the map	14 × 14	a feature map (a real layer adds a bias and an activation)
the same nine numbers everywhere		weight sharing (parameter sharing)
an up-and-down finder		a vertical edge detector

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The sum, written down

For a picture x and a 3-by-3 filter w, the map's square in row r and column c is

map[r][c] = Σᵢ Σⱼ x[r + i][c + j] · w[i][j]  (i, j = 0, 1, 2)

A 3-wide window fits 16 − 3 + 1 = 14 times across a 16-wide picture, so the map is 14 by 14. It shrinks by two squares each way; Toy 9.2, Padding and Strides, is about the edges.

Strictly, this is cross-correlation. Convolution in the mathematician's sense flips the filter first. Goodfellow, Bengio and Courville's Deep Learning puts it plainly: “Many machine learning libraries implement cross-correlation but call it convolution.” When a network learns its filters, the flip makes no difference: it simply learns the turned-around numbers. For a hand-made filter, a convolution would first turn it halfway round (180 degrees). That leaves a symmetric filter like Blur or All edges exactly as it was, swaps orange and lilac for a left-minus-right filter like [−1 0 1] in every row, and can change the pattern of others.

Why rows that add up to 0 ignore whiskers

Slide a filter over a side-to-side line and, wherever it stops, the line lies under one row of the filter, or under none. So the sum is just that row's total. On flat ink, the sum is the total of all nine numbers. Both come out 0, everywhere, exactly when each row adds up to 0. The filter then lights up on an up-and-down line as long as at least one column doesn't add up to 0, because an up-and-down line lies under one column at a time. Turn the whole argument on its side for the whisker finder.

Both signs count as lighting up here. In a real network a ReLU would keep only the orange; a second filter with every sign flipped would catch the lilac side.

We checked it the slow way: all 19,683 filters made of −1, 0 and 1, run on the three test squares. 312 of them are up-and-down finders, and the rule picks out exactly those, no more and no fewer.

The test squares use lines that run right across. In Siggy's portrait some side-to-side lines stop, like the ends of her chin, and where one stops, ink meets paper going sideways: a small up-and-down edge. So a good up-and-down finder can light up there. Out along her whiskers, past her head, it always says exactly 0: we checked every one of those 312 filters.

Nine numbers, used everywhere

Your filter has 9 numbers and makes a map of 196 squares. If every map square had its own connection to every one of the picture's 256 squares, as in the fully connected layers of earlier toys, that would be 50,176 numbers. Two ideas cut that down. Connecting each map square only to the 9 squares under its window leaves 1,764. Using the same nine numbers at every spot, weight sharing, leaves 9. Sharing is also why a filter finds a pattern wherever the pattern is. Yann LeCun's team put it this way in 1989: “All units in a plane share the same set of weights, thereby detecting the same feature at different locations.”

Real networks use many filters at once, each making its own map, and for color pictures each filter is 3 deep (red, green and blue). The next layer's filters slide over the stack of maps the first layer made, so they can find patterns made of patterns.

Is this how a cat sees?

A little, and the resemblance is part of the history. In 1959 David Hubel and Torsten Wiesel recorded single cells in the visual cortex of anesthetized cats. They found cells that responded best to a slit of light, a dark bar or an edge (“a boundary between light and darkness”) at one particular angle, in one particular patch of what the eye sees. In their words, “Effective driving of a unit required a stimulus specific in form, size, position and orientation.” In 1962 they sorted these cells into “simple” and “complex” ones.

A filter like yours is a cartoon of a simple cell: a small patch, an angle it prefers. It's a cartoon because real cells are much more than a weighted sum, and Hubel and Wiesel never called them edge detectors. Goodfellow and colleagues warn that “our cartoon picture of ‘simple cells’ and ‘complex cells’ might create a nonexistent distinction.” Toy 9.3, Pool It Down, meets the complex cells.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The history and the cats are §9.1.1; the basic structure of a convolutional network, §9.2. (The 1st edition numbers these differently.)
David H. Hubel and Torsten N. Wiesel, “Receptive fields of single neurones in the cat's striate cortex,” Journal of Physiology 148 (1959): 574–591, doi:10.1113/jphysiol.1959.sp006308.
David H. Hubel and Torsten N. Wiesel, “Receptive fields, binocular interaction and functional architecture in the cat's visual cortex,” Journal of Physiology 160 (1962): 106–154, doi:10.1113/jphysiol.1962.sp006837.
David H. Hubel, “Evolution of ideas on the primary visual cortex, 1955–1978: a biased historical account,” Nobel lecture, 8 December 1981, nobelprize.org.
Kunihiko Fukushima, “Neocognitron: a self-organizing neural network model for a mechanism of pattern recognition unaffected by shift in position,” Biological Cybernetics 36 (1980): 193–202, doi:10.1007/BF00344251.
Yann LeCun and colleagues, “Backpropagation applied to handwritten zip code recognition,” Neural Computation 1, no. 4 (1989): 541–551, doi:10.1162/neco.1989.1.4.541.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), chapter 9, free online.
The fact packet behind this page: research/toy-9.1-9.2-9.3-facts.md.

Peek at the code

The whole filter, in 39 lines.

This is the exact code the toy runs to make the map and the test squares' maps, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// filter.js: slide a small filter across a picture.
// This is the real code the toy runs, shown as it is.

// A picture is rows of numbers: 0 is paper, 1 is ink.
// A filter is a small square of numbers you choose:
// 3 rows of 3 here, each from -4 to 4.

// One spot: lay the filter on the picture with its
// top-left corner at row r, column c. Multiply each
// square by the filter number lying on top of it,
// then add up all nine answers.
export function oneSpot(picture, filter, r, c) {
  let total = 0;
  for (let i = 0; i < filter.length; i++) {
    for (let j = 0; j < filter[i].length; j++) {
      total += picture[r + i][c + j] * filter[i][j];
    }
  }
  return total;
}

// The map: one spot for every place the filter fits
// inside the picture, row by row, left to right. The
// same nine numbers are used at every spot.
// A 3-wide filter fits 2 fewer times than the picture
// is wide, so the map comes out 2 squares smaller.
export function slide(picture, filter) {
  const rows = picture.length - filter.length + 1;
  const cols = picture[0].length - filter[0].length + 1;
  const map = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(oneSpot(picture, filter, r, c));
    }
    map.push(row);
  }
  return map;
}

Fig. 1. filter.js, imported into this page from the same file the bench uses. The picture, the drawer and the test squares are in world.js beside it. The code counts rows and columns from 0; the page counts them from 1.

From Rummage's history drawer · 1959

The cell that wanted a line.

In the late 1950s, at Johns Hopkins, David Hubel and Torsten Wiesel were listening to single brain cells in the visual cortex of cats, under anesthesia. Each time a cell fired, it crackled through an audio monitor. They shone spots of light onto the cat's retina, and for weeks the cells would hardly respond.

Then, about a month in, came the surprise Hubel later described in his Nobel lecture. They were sliding a glass slide with a black dot on it into their instrument “when suddenly over the audiomonitor the cell went off like a machine gun.” The dot had nothing to do with it. The slide's edge was casting “a faint but sharp shadow, a straight dark line on a light background. That was what the cell wanted, and it wanted it, moreover, in just one narrow range of orientations.”

Their 1959 and 1962 papers mapped cells like it: each watched a small patch and cared about a line's angle. They shared the 1981 Nobel Prize in Physiology or Medicine with Roger Sperry. In 1980 Kunihiko Fukushima, in Tokyo, built a computer model on their idea, the neocognitron, with layers of “S-cells” and “C-cells” modeled on the simple and complex cells; it learned with no teacher at all. In 1989 Yann LeCun's team at Bell Labs trained shared filters like yours with backpropagation, to recognize handwritten digits cut from zip codes. Siggy, reading over Rummage's shoulder, would like it noted that the cats were there first.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/convolution/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 8.4
Gates for Remembering
Next · Toy 9.2 →
Padding and Strides

Chapter 9 · Convolutional Neural Networks

9.1
Sliding Filters
you're here
9.2
Padding and Strides
9.3
Pool It Down
9.4
Same Cat, New Angle
coming
9.5
What the Filters Saw
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Sliding Filters · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/convolution/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 9.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/convolution (MIT).

## The learner's goal

The page's goal: "build a little 3-by-3 filter that lights up the up-and-down lines in Siggy's portrait and ignores her side-to-side whiskers." Concretely, the learner edits nine whole numbers (-4 to 4) in a 3-by-3 filter. The toy slides it over a 16-by-16 picture of Siggy, a cartoon black kitten (a line drawing, every square 0 or 1), and shows the resulting 14-by-14 map. Two finders count toward the challenge ("n of 2"): an up-and-down finder (lights up on the up-and-down line, and says exactly 0 on flat ink and on the side-to-side line); a side-to-side finder, for whiskers (lights up on the side-to-side line, and says exactly 0 on flat ink and on the up-and-down line).

## How to help

- Ask before telling. "What does a side-to-side line look like to one row of the filter?" works better than the rule.
- Don't hand over a winning filter unless they ask outright. The rule behind it: a filter says exactly 0 on flat ink and on every side-to-side line exactly when each of its three rows adds up to 0; it then lights up on up-and-down lines as long as some column doesn't add up to 0. Turned on its side (rows and columns swapped), the same holds for the whisker finder. Lead them to it with the test squares and the one-spot sum.
- The one-spot view shows the nine products for any square of the map (they tap it). Use it: "Tap a square on a whisker. Which products are not zero?"
- Presets from the filter drawer never count, and none of them passes either test. Credit needs a filter they changed themselves.
- Colors: orange is a total above 0, lilac below 0, plain paper exactly 0. "Lights up" means orange or lilac, anything but 0. Each filter gets its own color scale (full color is the most that filter could possibly say on 0-to-1 squares), so compare shades within one map; to compare two filters, read their numbers.
- Each test square tries all 16 spots where the window fits and shows the number farthest from 0, sign and all; it stays blank only if all 16 are 0. Some winning filters give 0 when the window is centered on the line and light up beside it; that's still a pass.
- A finder that passes the test squares can still light up on Siggy's slanted ears, her eyes, and where a side-to-side line stops inside the picture (the ends of her chin and of the top of her head): there ink meets paper going sideways, which is a small up-and-down edge. That's right, not a bug. Out along her whiskers, past her head, an up-and-down finder always says exactly 0.
- Use their words first: filter, map, spot, test square. The textbook words are kernel (or filter), feature map (or activation map), receptive field, and convolution (in deep learning, really cross-correlation: the filter isn't flipped).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Slide a small filter across Siggy's portrait to find her up-and-down lines and her whiskers: a computer trick inspired by cells in a cat's visual cortex that respond to lines at particular angles.

### The guided tour (what Siggy says, step by step)

1. **A window that slides.** This is me, drawn in 16 by 16 squares of ink. The little 3-by-3 window is a filter: nine numbers. It stops at every spot on my picture, and at each spot it makes one new number. All those numbers together make a new picture, the map.
   *Try it:* Press Slide and watch the map build, one square at a time.
2. **Multiply, then add.** How does one spot get its number? Paper is 0 and ink is 1. Each square under the window is multiplied by the filter number lying on top of it, so an ink square adds its filter number and a paper square adds nothing. Then the nine answers are added up. With this filter only the middle number is 1, so every spot just copies its middle square. That's why the map looks like me, two squares smaller.
   *Try it:* Tap a few squares of the map and read the sum that made each one. Can you find a 1 and a 0?
3. **Your own numbers.** Now every filter number is 1, so each spot adds up all the ink under the window, and the map comes out thick and soft. The numbers are yours to change, from −4 to 4. A negative number counts the ink under it against the total.
   *Try it:* Tap the map to find the biggest total you can. Then make some filter numbers negative and watch parts of me turn lilac.
4. **Three test squares.** This filter has 4 in the middle, −1 above, below and on each side, and 0 in the corners. It compares the middle square with its four nearest neighbors, and where they differ, it lights up, in orange or lilac. Its nine numbers add up to 0, so on a patch that's all the same, all paper or all ink, the total is 0. To see exactly what a filter notices, I made three test squares.
   *Try it:* Which test squares light up with this filter? Add up its nine numbers yourself and check what it says on flat ink.
5. **Up-and-down only.** Now the main goal. I want a filter that lights up on up-and-down lines, like the sides of my head, and says exactly 0 on flat ink and on side-to-side lines, like my whiskers. Lighting up means orange or lilac: anything but 0. I keep getting it wrong. Can you find one?
   *Try it:* Change the filter's numbers until the up-and-down test square lights up and the other two say 0.
   *Note:* A hint, if you'd like one: a side-to-side line only ever lies along one row of the filter at a time. What would each row have to add up to?
6. **Now my whiskers.** Now the other way round: a filter for my whiskers. It should light up on side-to-side lines and say exactly 0 on flat ink and on up-and-down lines. If you found the last one, you may not need to start from scratch.
   *Try it:* Make the side-to-side test square light up while the other two say 0. Watch my whiskers on the map.
   *Note:* A hint: try turning your up-and-down filter on its side, so its rows become its columns.
7. **Draw your own.** A filter asks the same small question at every spot, with the same nine numbers, so it finds a line wherever the line is. Networks that see are built on that trick. They learn their filter numbers from examples, instead of having a kitten guess them.
   *Try it:* Clear the picture and draw something: a digit, a box, a cat of your own. Which of your filters finds what?

### The world

The picture: Siggy's portrait, 16 by 16, drawn as text in src/widgets/pixels/pictures.js. Up-and-down lines are the sides of her head (columns 5 and 12); side-to-side lines are the top of her head, her chin and two whiskers on each side that reach four squares past her head; her ears are slants; her eyes are short upright strokes, two squares tall. The learner can draw on it (a thin pen, one square wide, so squares stay 0 or 1), erase, clear, or put Siggy back.

The filter drawer (presets): Copy [0 0 0 / 0 1 0 / 0 0 0]; Blur [1 1 1 / 1 1 1 / 1 1 1]; All edges [0 -1 0 / -1 4 -1 / 0 -1 0]; All zeros [0 0 0 / 0 0 0 / 0 0 0].

The test squares are 6-by-6 patches: flat ink, up-and-down line, side-to-side line (the line runs down column 3, or along row 3). The filter slides over each, giving a 4-by-4 map, and the toy reports its strongest number. A filter "lights up" on a test square when that number isn't 0. Filter numbers are whole numbers and the squares are 0 or 1, so 0 really is exactly 0.

"Slide" animates the window over all 196 spots, building the map row by row; afterwards the map updates live as the filter or picture changes. The map is 14 by 14 because a 3-wide window fits 16 − 3 + 1 = 14 times across (no padding here; Toy 9.2 is about padding and strides).

### What the glow means

No kitten glow here: the map is the glow. Each map square is orange when the filter's total at that spot is above 0, lilac when below 0, plain paper at exactly 0; the strength of the color is the total divided by the most the filter could possibly say. The orange box on the picture is the filter's window for the spot shown up close; the orange outline on the map is the square that window made.

## The code the toy runs (exactly)

```js
// filter.js: slide a small filter across a picture.
// This is the real code the toy runs, shown as it is.

// A picture is rows of numbers: 0 is paper, 1 is ink.
// A filter is a small square of numbers you choose:
// 3 rows of 3 here, each from -4 to 4.

// One spot: lay the filter on the picture with its
// top-left corner at row r, column c. Multiply each
// square by the filter number lying on top of it,
// then add up all nine answers.
export function oneSpot(picture, filter, r, c) {
  let total = 0;
  for (let i = 0; i < filter.length; i++) {
    for (let j = 0; j < filter[i].length; j++) {
      total += picture[r + i][c + j] * filter[i][j];
    }
  }
  return total;
}

// The map: one spot for every place the filter fits
// inside the picture, row by row, left to right. The
// same nine numbers are used at every spot.
// A 3-wide filter fits 2 fewer times than the picture
// is wide, so the map comes out 2 squares smaller.
export function slide(picture, filter) {
  const rows = picture.length - filter.length + 1;
  const cols = picture[0].length - filter[0].length + 1;
  const map = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push(oneSpot(picture, filter, r, c));
    }
    map.push(row);
  }
  return map;
}
```

## The science, briefly

- map[r][c] = sum over i, j of picture[r + i][c + j] * filter[i][j]: one dot product per spot, the same nine weights at every spot (weight sharing). Real convolutional layers also add a bias and pass each total through an activation such as ReLU (Aggarwal §9.2.3), which keeps only the positive (orange) side; the toy shows the raw totals.
- Deep-learning libraries compute cross-correlation (no kernel flip) and call it convolution (Goodfellow, Bengio & Courville 2016, §9.1). Mathematical convolution first turns the filter 180 degrees: a symmetric filter (Blur, All edges) is unchanged, a left-minus-right one like [-1 0 1] in each row swaps orange and lilac, and others can change the map's pattern. With learned filters it makes no difference: the network learns the turned-around numbers.
- Output width without padding, stride 1: n − k + 1 (16 − 3 + 1 = 14).
- Row-sum rule (checked exhaustively in the tests for weights −1..1 and on random filters −4..4): zero on flat ink and on side-to-side lines exactly when every row sums to 0.
- Weights: connecting all 256 picture squares to all 196 map squares separately would need 50,176; connecting each map square only to the 9 squares under its window, 1,764; using the same nine at every spot (weight sharing), 9.
- Biology: Hubel & Wiesel (1959, 1962) recorded single cells in anesthetized cats' visual cortex that responded best to a slit, edge or bar at a particular orientation and position; they called them simple and complex cells, not edge detectors. Fukushima's neocognitron (1980) borrowed the two kinds as S-cells and C-cells and learned without a teacher; LeCun et al. (1989) trained shared 5x5 filters with backpropagation to recognize handwritten digits cut from zip codes.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.1.1 history and biological inspiration, §9.2 the basic structure of a convolutional network).
- Hubel & Wiesel 1959, J. Physiol. 148:574-591, doi:10.1113/jphysiol.1959.sp006308; Hubel & Wiesel 1962, J. Physiol. 160:106-154, doi:10.1113/jphysiol.1962.sp006837; Hubel's Nobel lecture (1981), nobelprize.org.
- Fukushima 1980, Biological Cybernetics 36:193-202, doi:10.1007/BF00344251.
- LeCun et al. 1989, Neural Computation 1(4):541-551, doi:10.1162/neco.1989.1.4.541.
- Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), ch. 9, deeplearningbook.org.
- The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md

