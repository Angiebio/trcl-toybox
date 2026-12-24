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

Toy 9.2 · about 12 minutes · Aggarwal §9.2.1–9.2.2

Padding and Strides

Your goal: predict how many squares wide the map will be, for any picture, window, padding and step, before the window slides.

A window slides across a picture, and at every stop it writes one number into a new grid, the map. So the stops decide the map's size. In Toy 9.1 the map came out smaller than the picture; here you'll find out exactly how much smaller, and how to change it: pad the edges with pretend paper, or let the window take bigger steps. Press Start, then make a guess before each slide.

Start
Playing together? One of you sets up the picture, the window, the padding and the steps; the other says how wide the map will be before anyone presses Slide. Then swap.

THE GOAL: SAY IT BEFORE IT SLIDES
→
?

A picture 10 wide inside a dotted ring of pretend paper (12 across in all), a 3-wide window taking steps of 2. How wide is its map? By the end you'll know before it slides.

Picture · 8 × 8
→
Map · ? × ?
?
The map is hidden until the window slides.
Slide
Challenge rounds:
R1
R2
R3
R4
R5
0 of 5

Dotted squares: pretend paper (padding). Hatched: never looked at.

Step 6 of 7 · Siggy says

The step that doesn't fit

Now my picture is 8 wide. A 3-wide window has 5 squares of room, and steps of 2 fit into 5 twice, with 1 left over. Half a step doesn't happen, so the window stops early, across and down. My last column and my bottom row are never looked at: 8 + 8 − 1 = 15 squares, because they share a corner.

Find a picture width where steps of 2 leave nothing out.

Leftover room isn't always picture. With padding, it can land in the pretend paper. And a step wider than the window can jump over squares in the middle even when the steps fit exactly: try a 1-wide window with steps of 2.

Back
Skip to free play
Next
PICTURE AND WINDOW · widths in squares (n and the filter size, k)
Picture
8
Window
1
2
3
4
5
PADDING · rings of pretend paper, every square 0 (zero padding; the number of rings is p)
None
1 ring
2 rings
STEP · squares the window moves each time (stride, s)
1 square
2 squares
3 squares
COUNTING THE SPOTS · the size rule, worked out

Press Slide, then count the spots.

HOW OFTEN · how many stops look at each square
Show it on the picture

Top-left corner: looked at 1 time; bottom-right corner: 0 times. A middle square: 4 times. 15 squares are never looked at (hatched).

Start the tour again

Try this

Five rounds, called before they slide.

Each round sets up a picture, a window, padding and steps. Type how wide the map will be, then slide to check. Miss one and the next try brings new numbers with the same idea, so keep counting rather than remembering.

Round 1: No padding, one square at a time

Room to move, plus the first spot.

Play this round

·

Round 2: Pretend paper all round

Padding adds room on both sides.

Play this round

·

Round 3: Steps of 2

Whole steps of 2 in the room, plus the first spot.

Play this round

·

Round 4: A step that doesn't fit

Half a step doesn't happen: round down.

Play this round

·

Round 5: All of it at once

Padding, then room, then whole steps, then the first spot.

Play this round

·

0 of 5 predicted so far.

More to try
Find two different settings that both turn an 8-wide picture into a 4-wide map.
At steps of 1, which padding keeps the map the same width as the picture for a 5-wide window? For a 4-wide one? (One of those has no answer here. Why?)
With the "how often" view on, find a setting where some squares in the middle of the picture are never looked at.
Can a map ever be wider than its picture? Find the widest map you can make from a 5-wide picture.
Set a 1-wide window and steps of 2. What is the map, really?

What just happened

You found the size rule by counting.

A map has one square for every spot the window stops at. So its width is the number of starting spots across: the room the window has to move, in whole steps, plus the spot it starts on. Pretend paper around the edge adds room on both sides, and bigger steps mean fewer stops.

Networks use both on purpose. Padding keeps a map from shrinking layer after layer, and gives the edges of a picture more of a say. Bigger steps shrink a map fast and save work, at the price of skipping some spots, and some squares if a step doesn't fit.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the picture's width	n	the input's width (spatial size)
the window's width	k	the filter (kernel) size
rings of pretend paper	p	zero padding
the step	s	the stride
the map's width	⌊(n + 2p − k) / s⌋ + 1	the output size
no padding (steps of 1: width n − k + 1)	p = 0	“valid” convolution
padding that keeps the size (odd k, steps of 1)	p = (k − 1) / 2	“same” (or half) padding

The science below · optional

For the curious: the rule and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The size rule

For a picture n wide, a window k wide, p rings of padding and steps of s:

map width = ⌊(n + 2p − k) / s⌋ + 1

The ⌊ ⌋ means “round down”. Vincent Dumoulin and Francesco Visin's guide to convolution arithmetic gives exactly this as its Relationship 6, and explains the rounding for a picture without padding: “sometimes the last possible step does not coincide with the kernel reaching the end of the input, i.e., some input units are left out.” With padding, the leftover may land in the pretend paper instead, and every picture square can still be read. And a step wider than the window jumps over squares in the middle even when the steps fit exactly. The bench hatches every square the window never covers, whatever the reason. For a picture with different width and height, use the rule on each direction separately.

Valid, same and full

Three amounts of padding have names, and the widths below assume steps of 1. No padding at all is “valid” (the window only goes where it fits): the map is n − k + 1 wide. Padding of (k − 1)/2 for an odd-width window keeps the map exactly as wide as the picture, so it's called “same” (or “half”) padding. Padding of k − 1 lets the window overlap the picture by even one square, giving n + k − 1: “full”. Those three names come from the MATLAB software, as Goodfellow, Bengio and Courville note in their Deep Learning, §9.5.

The VGG networks of 2014, for example, give every 3-wide window one ring of zeros, “such that the spatial resolution is preserved after convolution”, so a deep stack of layers doesn't shrink the picture away.

Why the edges need help

On a 5-by-5 picture with a 3-wide window and no padding, a corner square is inside 1 window stop and the center square inside 9. One ring of padding (“same” padding here) raises the corner to 4; two rings (“full”), to 9, the same as the center. Goodfellow and colleagues note that even with “same” padding, “the input pixels near the border … influence fewer output pixels than the input pixels near the center. This can make the border pixels somewhat underrepresented in the model.” That's what “full” padding fixes. Yet they add that the amount of padding that gives the most accurate network usually “lies somewhere between ‘valid’ and ‘same’.”

Zero blends in on this bench because blank paper is 0 here. In a picture where 0 is not blank (black, in many photos), a ring of zeros can look like a frame to a filter. Zero isn't the only choice of pretend paper: the 1989 network in Rummage's drawer below used −1, the value that meant blank background in its pictures.

Big steps in real networks

A step of 2 gives the same map as a step of 1 keeping only every other row and every other column of its stops (about a quarter of them), without wasting the work of computing the rest. Networks use bigger steps to shrink a picture quickly. AlexNet, the 2012 network that won a famous image-recognition contest, began with 11-wide windows taking steps of 4: in its authors' words, “96 kernels of size 11 × 11 × 3 with a stride of 4 pixels.” Toy 9.3, Pool It Down, meets another way to shrink a map.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Padding is §9.2.1 and strides §9.2.2. (The 1st edition numbers these differently.)
Vincent Dumoulin and Francesco Visin, “A guide to convolution arithmetic for deep learning” (2016), arXiv:1603.07285. Pictures of every case.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §9.5, free online.
Karen Simonyan and Andrew Zisserman, “Very deep convolutional networks for large-scale image recognition,” ICLR 2015, arXiv:1409.1556. The VGG networks.
Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, “ImageNet classification with deep convolutional neural networks,” NeurIPS 2012, proceedings.neurips.cc.
Yann LeCun and colleagues, “Backpropagation applied to handwritten zip code recognition,” Neural Computation 1, no. 4 (1989): 541–551, doi:10.1162/neco.1989.1.4.541.
The fact packet behind this page: research/toy-9.1-9.2-9.3-facts.md.

Peek at the code

The size rule, in 41 lines.

This is the exact code the toy runs: it counts the starting spots, works out the same number in one line, and slides the window. Plain JavaScript, no library. You don't need it to play.

Show the code
// size.js: how big the map comes out, and the slide that
// makes it. This is the real code the toy runs.

// n: the picture's width. k: the window's width.
// p: rings of pretend paper (padding) around the edge.
// s: how many squares the window moves each time (stride).

// The window's left edge can start at 0, s, 2s, ... as
// long as the whole window still fits inside the picture
// and its padding. Count those starting spots.
export function startSpots(n, k, p, s) {
  const spots = [];
  for (let x = 0; x + k <= n + 2 * p; x += s) spots.push(x);
  return spots;
}

// The same count in one line: the room the window has to
// move, in whole steps (round down), plus the first spot.
export function mapSize(n, k, p, s) {
  return Math.floor((n + 2 * p - k) / s) + 1;
}

// The slide, with a filter of all 1s, so each spot simply
// counts the ink under the window. picture: n rows of n
// numbers, 0 (paper) or 1 (ink). Squares in the padding
// are pretend paper: always 0.
export function slide(picture, k, p, s) {
  const n = picture.length;
  const ink = (r, c) =>
    r < 0 || c < 0 || r >= n || c >= n ? 0 : picture[r][c];
  const spots = startSpots(n, k, p, s);
  return spots.map((y) => spots.map((x) => {
    let total = 0;
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) {
        total += ink(y + i - p, x + j - p);
      }
    }
    return total;
  }));
}

Fig. 1. size.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1989

The network that padded with −1.

In 1989 Yann LeCun and his colleagues at AT&T Bell Laboratories trained a network to recognize handwritten digits cut from zip codes: 9,298 of them, from mail that passed through the post office in Buffalo, New York, each scaled to 16 by 16 squares. It learned from 7,291 and was tested on the other 2,007. Its first layer slid 5-by-5 filters across each digit, and every filter used the same weights at every spot.

It took steps of 2. In the paper's words, the windows of neighboring units were “two pixels apart. Thus, the input image is undersampled and some position information is eliminated.” And at the edges it padded, not with zeros but with a “virtual background plane” set to −1, because −1 meant blank paper in its pictures.

Its first layer made twelve feature maps, each 8 by 8. Can our size rule, with equal rings all round, get 16 down to 8? With two rings: 16 + 2 × 2 − 5 = 15 squares of room, 7 whole steps of 2, plus the first spot, makes 8. That's our reconstruction, not the paper's arithmetic: its background lay past every edge, and it doesn't say exactly which squares the windows reached. Rummage checked it twice anyway, because that's what you do with a drawer this old.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/stride/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 9.1
Sliding Filters
Next · Toy 9.3 →
Pool It Down

Chapter 9 · Convolutional Neural Networks

9.1
Sliding Filters
9.2
Padding and Strides
you're here
9.3
Pool It Down
9.4
Same Cat, New Angle
coming
9.5
What the Filters Saw
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Padding and Strides · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/stride/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 9.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/stride (MIT).

## The learner's goal

The page's goal: "predict how many squares wide the map will be, for any picture, window, padding and step, before the window slides." The challenge has 5 rounds (1. no padding, one square at a time; 2. pretend paper all round; 3. steps of 2; 4. a step that doesn't fit; 5. all of it at once). In a round the settings are locked; the learner types the map's width, then "Slide to check" judges it before the map is shown. A wrong answer shows the true width and the count, and the next try at that round brings new numbers with the same idea, so the answer they just saw can't be reused.

## How to help

- Ask before telling. "Where can the window's left edge start? Where must it stop?" works better than the formula.
- Teach the count first: the window's left edge starts at 0, s, 2s, ... as long as the whole window fits in the padded picture. The number of starting spots is the map's width. The formula floor((n + 2p − k) / s) + 1 is the same count: the room to move (n + 2p − k), in whole steps of s (round down), plus the first spot.
- Don't give the answer to a round. Ask them to say the room to move, then how many whole steps fit, then add the first spot.
- The commonest slips: forgetting the +1 (the first spot), adding padding only once instead of on both sides (2p), and rounding up when a step doesn't fit (it rounds down: only whole steps count).
- Leftover room and skipped squares are different things. Leftover room may fall in the padding (then every picture square can still be covered) or in the picture (then the last columns and rows are missed). Separately, a step wider than the window jumps over squares in the middle even when the steps fit exactly (try a 1-wide window with steps of 2). The bench hatches every square the window never covers.
- The map has as many rows as columns here, so a 6-wide map is 6 by 6: 36 squares. A step of 2 keeps every other row and every other column of the step-1 stops, about a quarter of them.
- The picture is the middle of Siggy's 16-by-16 portrait; its content doesn't change the map's size. The filter is all 1s, so each map square is just the ink under the window: that keeps attention on size.
- Pictures and windows are square here, so one number (the width) is the whole answer. For a picture of different width and height, the rule works on each direction separately.
- Use their words first: window, pretend paper, step, map. The textbook words are filter (kernel), zero padding, stride, feature map. At stride 1: "valid" (no padding) gives n − k + 1, "same" or "half" (p = (k − 1)/2, odd k only) keeps the width n, and "full" (p = k − 1) gives n + k − 1. With bigger steps, use the full rule.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Predict how big a filter's map comes out: pad the edges with pretend paper, take bigger steps, and see which squares get looked at less.

### The guided tour (what Siggy says, step by step)

1. **Why did my map shrink?** In Toy 9.1 my 16-by-16 portrait made a map only 14 squares wide. Here's the middle of my portrait, 8 squares wide, and a 3-wide window. At each stop the window counts the ink under it and writes that number in one square of a new grid, the map. Before it slides: how wide will the map be?
   *Try it:* Make a guess in your head. Then press Slide and count the spots where the window stops along the top row.
2. **Count the starting spots.** The window can't hang off the edge. In 8 squares, a 3-wide window has 8 − 3 = 5 squares of room to move, plus the spot it starts on: 6 stops across, and 6 down, so a 6-by-6 map. That's my whole shrinking mystery.
   *Try it:* Try window widths from 1 to 5. Predict each map's width before you press Slide.
3. **Pretend paper.** Here's a trick: a ring of pretend paper around the edge, squares that are always 0. Blank paper is 0 in my picture too, so it blends right in. Now the window can hang over the edge, and with one ring and a 3-wide window, the map comes out exactly as wide as the picture.
   *Try it:* Slide with one ring, then two. Then pick a 5-wide window: how many rings keep the map 8 wide?
4. **Who gets looked at?** These numbers aren't ink. Each one says how many of the window's stops include that square (underneath, ink is still 1 and paper 0). With no padding, a corner gets looked at once and a square in the middle nine times. My edges get far fewer chances to count!
   *Try it:* Add padding and watch the corner's number. How many rings make every square count the same?
   *Note:* Two rings even out the looks, but then the corner stop is 8 squares of pretend paper and 1 of picture. Goodfellow and colleagues write that the best amount usually lies between none and “same” padding, which for a 3-wide window is one ring.
5. **Bigger steps.** The window doesn't have to move one square at a time. With steps of 2 it jumps two squares each time, across and down, so the map comes out about half as wide and half as tall: about a quarter as many squares.
   *Try it:* Slide with steps of 2, then 3. Count the spots each time, and predict before you press Slide.
6. **The step that doesn't fit.** Now my picture is 8 wide. A 3-wide window has 5 squares of room, and steps of 2 fit into 5 twice, with 1 left over. Half a step doesn't happen, so the window stops early, across and down. My last column and my bottom row are never looked at: 8 + 8 − 1 = 15 squares, because they share a corner.
   *Try it:* Find a picture width where steps of 2 leave nothing out.
   *Note:* Leftover room isn't always picture. With padding, it can land in the pretend paper. And a step wider than the window can jump over squares in the middle even when the steps fit exactly: try a 1-wide window with steps of 2.
7. **Your turn: predict.** Five rounds, five settings. Work out each map's width before the window slides, and I'll check. Padding first, then the room to move, then whole steps, then the first spot. Rummage's old network in the drawer below: 16 wide plus two rings is 20; a 5-wide window leaves 15 of room; 7 whole steps of 2; plus the first spot, 8.
   *Try it:* Type your prediction and press “Slide to check”. Get all five.

### The world

Settings: picture width n from 5 to 12 (the middle n by n of Siggy's portrait), window width k in {1, 2, 3, 4, 5}, padding p in {0, 1, 2} rings of zeros ("pretend paper"), step (stride) s in {1, 2, 3}. The picture canvas shows the padded picture: dotted squares are padding; hatched squares are never covered by the window (when steps don't fit evenly, or, with the "how often" view on, squares looked at 0 times). The map and the count wait for Slide after every change. The "how often" view writes on each picture square how many of the window's stops include it.

The rounds' first tries: round 1: picture 8, window 3, padding 0, step 1; round 2: picture 7, window 3, padding 1, step 1; round 3: picture 9, window 3, padding 0, step 2; round 4: picture 8, window 3, padding 0, step 2; round 5: picture 10, window 5, padding 2, step 3. Later tries use other settings of the same kind.

### What the glow means

No kitten glow: the orange box on the picture is the window at its current stop, and the orange outline on the map is the square that stop made. Darker map squares had more ink under the window.

## The code the toy runs (exactly)

```js
// size.js: how big the map comes out, and the slide that
// makes it. This is the real code the toy runs.

// n: the picture's width. k: the window's width.
// p: rings of pretend paper (padding) around the edge.
// s: how many squares the window moves each time (stride).

// The window's left edge can start at 0, s, 2s, ... as
// long as the whole window still fits inside the picture
// and its padding. Count those starting spots.
export function startSpots(n, k, p, s) {
  const spots = [];
  for (let x = 0; x + k <= n + 2 * p; x += s) spots.push(x);
  return spots;
}

// The same count in one line: the room the window has to
// move, in whole steps (round down), plus the first spot.
export function mapSize(n, k, p, s) {
  return Math.floor((n + 2 * p - k) / s) + 1;
}

// The slide, with a filter of all 1s, so each spot simply
// counts the ink under the window. picture: n rows of n
// numbers, 0 (paper) or 1 (ink). Squares in the padding
// are pretend paper: always 0.
export function slide(picture, k, p, s) {
  const n = picture.length;
  const ink = (r, c) =>
    r < 0 || c < 0 || r >= n || c >= n ? 0 : picture[r][c];
  const spots = startSpots(n, k, p, s);
  return spots.map((y) => spots.map((x) => {
    let total = 0;
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) {
        total += ink(y + i - p, x + j - p);
      }
    }
    return total;
  }));
}
```

## The science, briefly

- Output width = floor((n + 2p − k) / s) + 1 (Dumoulin & Visin 2016, arXiv:1603.07285, Relationship 6). Without padding at stride 1: n − k + 1.
- At stride 1: half (same) padding p = (k − 1)/2 keeps the width for odd k; full padding p = k − 1 grows it by k − 1 (Dumoulin & Visin; Goodfellow et al. 2016 §9.5 gives MATLAB's names valid, same and full).
- Without padding, border squares are covered by fewer window stops: on a 5-by-5 picture with a 3-wide window, a corner once and the center nine times; with one ring of padding, the corner four times; with two, every square nine times. Goodfellow et al. (§9.5): border pixels "influence fewer output pixels" and can be "somewhat underrepresented".
- A stride of s keeps every s-th stop of the stride-1 slide, across and down (Dumoulin & Visin §1.1). The floor in the formula drops the leftover room; in an unpadded picture that leaves its last columns and rows unread, as Dumoulin & Visin note ("some input units are left out"). With padding the leftover may be pretend paper, and s > k skips squares in the middle regardless.
- Real networks: VGG pads 3x3 convolutions by 1 to keep the size (Simonyan & Zisserman 2015); AlexNet's first layer uses 11x11 filters at stride 4; LeCun et al. (1989) used stride 2 and a 'virtual background plane' of −1 (blank, in their images' scale) past the edges; their first layer's 8-by-8 maps from 16-by-16 digits are reproduced by two equal rings, our reconstruction (the paper doesn't give the arrangement).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.2.1 padding, §9.2.2 strides).
- Dumoulin & Visin, A guide to convolution arithmetic for deep learning, arXiv:1603.07285 (2016).
- Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §9.5, deeplearningbook.org.
- LeCun et al. 1989, Neural Computation 1(4):541-551, doi:10.1162/neco.1989.1.4.541.
- The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md

