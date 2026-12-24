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

Toy 9.5 · about 12 minutes · Aggarwal §9.5.1

What the Filters Saw

Your goal: look inside a little network that reads digits: see where its six pattern-spotters light up, then cover parts of a digit to test what its answer depends on.

In a network that sees, each filter makes a map of where its little pattern shows up (Toy 9.1). This one learned to read handwritten digits, and here it is opened up: its six maps for any digit, what each filter lights up for most, and a test people use to ask what an answer depends on: cover part of the picture and watch. Press Start.

Start
Playing together? One of you points to a spot on the digit; the other predicts whether covering it will change the answer. Then tap it to check, and swap.

In the textbook: feature maps · visualizing a trained network · occlusion sensitivity (Zeiler and Fergus, 2014)

THE GOAL: LOOK INSIDE, THEN TEST IT
a 9
filter 5's map
covered: reads 3

The map lights up where filter 5's pattern matches. One small cover, and the 9 reads as a 3. Did that spot matter, or does the covered picture just look strange?

The digit · a stranger's 8
→
Six maps · trained
1
2
3
4
5
6
It reads
8
its biggest share: 98% · right ✓
Found
(the challenge's rules are under Try this)
:
Change its mind
Fix a misread
Paper or ink?
0 of 3

Maps: deeper purple, a bigger response, on one scale for this picture (which responses matter most to the answer is another question). Outlined map: the filter shown up close. Orange square on the digit: the cover.

With the digit focused: arrow keys move the cover's spot, Enter or Space puts the cover down or lifts it, Escape lifts it.

Step 6 of 7 · Siggy says

Paper or ink?

Careful, though. The network practiced on ordinary handwriting, and a square of solid ink or a sudden gap makes patterns unlike anything it practiced on. So a drop can mean “this part mattered” or just “this looks strange now”. Paper and ink ask different questions. And sometimes a cover really does change the digit: rub out part of an 8's top loop and it might look like a 6.

Put a cover on one spot, then switch between Paper and Ink. Find a spot where the two fills give different answers.

Back
Skip to free play
Next
ITS VOTE · a share for each digit, adding to 100%: a score, not a promise
0
<1%
1
<1%
2
<1%
3
<1%
4
<1%
5
<1%
6
<1%
7
<1%
8
98%
(the top share)
9
2%
THE DIGIT · strangers' handwriting, or yours
0
1
2
3
4
5
6
7
8
9

Another one
One it gets wrong
Draw my own

THE COVER · 4 by 4 squares; tap the digit
Paper
Ink
Remove the cover
Sweep every spot

No cover yet. Tap the digit (or focus it and use the arrow keys and Enter).

Start the tour again

Try this

Three covers, three surprises.

Put covers on the digit yourself, on the trained network. Each part is checked the moment you place a cover. Of the 30 strangers' digits it reads right, 8 keep their answer wherever you put a paper cover, so if one won't budge, try ink or another digit; “One it gets wrong” gives you the misreads.

Change its mind

On a digit it reads right, put a cover that changes its answer.

·

Fix a misread

On a digit it reads wrong, put a cover that makes it right.

·

Paper or ink?

Put a cover where a paper cover and an ink cover give different answers.

·

0 of 3 found so far.

More to try
Find a filter that's bright on the inside edges of a 0's loop, and check its favorite spots. Is it a "loop finder"?
Run the sweep on a 1 and on an 8. Which one depends on more of its picture?
Pick one it gets wrong and turn on the sweep. Which cover positions raise the right digit's share most (the cool ones)? Does putting the cover there fix the answer, and would you still call the covered picture that digit?
Switch to Before its lessons and run the sweep. Does that sweep mean anything?
Before reading your drawing, the bench centers it and stretches it to the training digits' size (Toy 1.9's steps). Draw a digit small and off to one side: what might go wrong without that step, for a network like this one (Toy 9.4)?

What just happened

You opened a network, and tested what you saw.

Each of the six filters is nine numbers. Slid over the digit, each made a map that's bright where its little pattern matches: filter 5, ink above and paper below, lights up along the bottoms of strokes. The maps are real and easy to read into. But filter 5's favorite spots turned up in 6 different digits, so it finds a small stroke pattern, not a digit; and even “bottom-edge finder” is our shorthand for its strongest matches, not every place it fires. After the maps, a scoring layer of 4,870 learned numbers, most of the network, weighs all six maps to vote.

Covering part of the digit is a test of what the answer depends on, and it's a useful one. It's also easy to over-read. A cover can hurt or help, and paper and ink can give different answers. A square of solid ink or a sudden gap makes patterns unlike the handwriting the network practiced on, and sometimes a cover honestly turns one digit into another. So a big drop says “something changed here”, not “here is the reason”.

And the network before its lessons made maps that follow the ink just as well, because blank paper is all zeros and its biases started at zero, so every spot away from the ink works out to zero. It read only 12.8% of the strangers' digits right. Even a network that learned nothing makes convincing maps; to see whether training helped, you count how often each reads new handwriting right. Pictures from inside a network can't do that job alone.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a filter's nine numbers	W (3 × 3)	a convolutional filter (kernel)
a map	ReLU(x ⋆ W + b)	a feature map (activation map)
favorite spots		top-activating dataset examples
the cover, and the sweep		occlusion sensitivity
paper or ink		the baseline (replacement value)
its vote	softmax	softmax outputs: probabilities in form; how far to trust them (calibration) is checked separately
the network before its lessons		a model-parameter randomization test

The science below · optional

For the curious: the numbers and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The network, exactly

The same kind of network Toy 9.4 trains in your browser, with six filters instead of four: a 20-by-20 picture (16 by 16 gray squares, each the share of ink in a 2-by-2 patch of UCI's 32-by-32 scans, framed by 2 squares of paper); six 3-by-3 filters making six 18-by-18 maps; ReLU; 2-by-2 max pooling down to 9 by 9; a fully connected scoring layer giving each digit a score from all 486 pooled numbers; softmax. 4,930 numbers in all.

It was trained offline, in numpy, on all 3,823 training digits by 30 writers (Adam, the step size shrinking from 0.01 to 0.0005, 4,000 steps of 32 digits). The number of steps was chosen on a validation slice of those same writers (2,000, 4,000 or 8,000; the fewest within 0.3 points of the best), then it was trained again on everything. The 1,797 digits by 13 other writers were scored once, at the end: 1,739 right, 96.8%. The weights are rounded to five decimals, and the page's JavaScript gives the same answers as Python's on 120 of those strangers' digits (a test checks every share to six decimals).

What a map is, and what it isn't

A map is arithmetic: at each spot, nine squares times nine numbers, added up, plus a bias, with negatives set to 0. It shows where a filter's pattern matched strongly. It doesn't show what the filter is “for”. Patrice Simard and colleagues, describing the first-layer filters of a digit-reading network in 2003, chose their words carefully: after training they “look like edge, ink, or intersection detectors”. Look like.

In big networks the picture gets harder. Chris Olah, Alexander Mordvintsev and Ludwig Schubert found units that respond to “strange mixtures of ideas” (one to two kinds of animal faces and to car bodies) and concluded that “neurons are not necessarily the right semantic units for understanding neural nets.” A later Distill essay calls such units “polysemantic neurons” that “respond to multiple unrelated inputs.” Six 3-by-3 filters on digits are far simpler, and the lesson still carries: a filter's job doesn't have to match one word of ours.

Favorite spots

A filter's favorite spots here are its eight highest map squares across all 3,823 training digits, one per picture. Olah and colleagues call this kind of evidence dataset examples, and note its strength and its weakness: real examples show the variety a feature responds to, but “it's entirely possible for genuine examples to still mislead us by only showing us one “facet” of what a feature represents.” Eight spots are a small window. Several filters here max out on many different pictures at once (any patch with full ink under every plus number and none under the minus ones gives the highest possible value), so which eight you see is partly a matter of ties.

Covering parts of a picture

Matthew Zeiler and Rob Fergus ran this test on a big photo network, sliding a gray square over each picture and “monitoring the output of the classifier.” They called it a sensitivity analysis. In one of their examples, covering a Pomeranian's face, but not the ball beside it, changed the answer to “tennis ball”. In another, the strongest single feature map fired on text on a car, while the answer depended most on the wheel: a bright map and an important part aren't the same thing.

Later work found the catch. Sara Hooker and colleagues pointed out that pictures with parts removed “come from a different distribution” than the training pictures, so “it is unclear whether degradation in performance is due to the introduction of artifacts outside of the original training distribution or because we actually removed information.” Ruth Fong and Andrea Vedaldi showed that “the meaning of an explanation depends on the meaning of the changes applied to the input”: paper and ink are different changes. And Connor Shorten and Taghi Khoshgoftaar note that if the top part of an 8 is cropped out, “it is not any different from a '6'.” A cover can make the right answer change for good reason. On this bench, 22 of the 30 strangers' digits it reads right change their answer under some single paper cover; 8 keep it wherever the paper cover goes.

Cynthia Rudin's warning fits every map on this page: knowing where a network “is looking within the image does not tell the user what it is doing with that part of the image.”

The same network, before its lessons

Julius Adebayo and colleagues proposed a simple sanity check for pictures that claim to explain a network: make the same picture for “a randomly initialized untrained network of the same architecture”, and see whether it looks different. Some popular methods made nearly the same pictures either way, and the authors warned that “visual inspection is a poor guide in judging whether an explanation is sensitive to the underlying model and data.” They tested saliency maps, not feature maps or occlusion, but the check works the same way here.

This toy's untrained network is the trained one's real starting point: the same random numbers its lessons began from, before any training. Blank paper is all zeros and its filter biases start at exactly 0, so every spot away from the ink works out to 0 (nine zeros times anything, plus 0): its maps can only light up near ink, and so they follow the digit's shape whatever its nine numbers are. (The maps are also drawn on a scale set by each picture's own brightest square, which hides how weak or strong the raw responses are.) It reads 230 of the 1,797 strangers' digits right (12.8%; guessing would average 10%). The answers tell the networks apart; the maps alone barely do.

What this toy doesn't show

It's one small network with one layer of filters, trained on tidy, centered digits. Big networks stack many layers, and what a deep layer's units respond to is much harder to see and to name. Occlusion here uses one cover size and two fills; other sizes and other fills (gray, blur, noise) can give different maps, and none is the “true” one. The favorite spots come from the training digits; another dataset would give other favorites. And the challenge's surprises (a cover that helps, two fills that disagree) are facts about this network on these digits, not laws.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Visualizing the features of a trained network is §9.5.1; ZFNet, the network Zeiler and Fergus built this way, is §9.4.2. (The 1st edition numbers these differently.)
Matthew D. Zeiler and Rob Fergus, “Visualizing and understanding convolutional networks,” ECCV 2014, doi:10.1007/978-3-319-10590-1_53 (arXiv:1311.2901).
Chris Olah, Alexander Mordvintsev and Ludwig Schubert, “Feature Visualization,” Distill (2017), doi:10.23915/distill.00007.
Chris Olah, Nick Cammarata, Ludwig Schubert, Gabriel Goh, Michael Petrov and Shan Carter, “Zoom In: An introduction to circuits,” Distill (2020), doi:10.23915/distill.00024.001.
Julius Adebayo, Justin Gilmer, Michael Muelly, Ian Goodfellow, Moritz Hardt and Been Kim, “Sanity checks for saliency maps,” NeurIPS 2018, arXiv:1810.03292.
Sara Hooker, Dumitru Erhan, Pieter-Jan Kindermans and Been Kim, “A benchmark for interpretability methods in deep neural networks,” NeurIPS 2019, arXiv:1806.10758.
Ruth C. Fong and Andrea Vedaldi, “Interpretable explanations of black boxes by meaningful perturbation,” ICCV 2017, doi:10.1109/ICCV.2017.371.
Cynthia Rudin, “Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead,” Nature Machine Intelligence 1 (2019): 206–215, doi:10.1038/s42256-019-0048-x.
Patrice Y. Simard, Dave Steinkraus and John C. Platt, “Best practices for convolutional neural networks applied to visual document analysis,” ICDAR 2003, doi:10.1109/ICDAR.2003.1227801.
Connor Shorten and Taghi M. Khoshgoftaar, “A survey on Image Data Augmentation for Deep Learning,” Journal of Big Data 6 (2019): 60, doi:10.1186/s40537-019-0197-0.
E. Alpaydin and C. Kaynak, Optical Recognition of Handwritten Digits (UCI Machine Learning Repository, 1998), doi:10.24432/C50P49, CC BY 4.0.
The fact packet behind this page: research/toy-9.4-9.5-facts.md.

Peek at the code

Opening it up, in 55 lines.

This is the exact code the toy runs to load the network, read one map, cover part of a digit and sweep the cover, then the network itself (176 lines, shared with Toy 9.4). Plain JavaScript, no library. You don't need it to play.

Show the cover and the sweep (inside.js)
// inside.js: looking inside the filter network of "What the
// Filters Saw", and covering parts of a digit to test it.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// This is the real code the toy runs. The network itself is
// cnn.js (Toy 9.4 trains the same kind in your browser); its
// 4,930 learned numbers are in net-weights.json.

import { shapeOf, look } from "../../widgets/pixels/cnn.js";

export const SIZE = 20, COVER = 4;

// The numbers a trained network learned, ready for cnn.js.
export function netOf(saved) {
  return {
    ...shapeOf(saved.size, saved.filters),
    F: Float64Array.from(saved.F.flat()),
    fb: Float64Array.from(saved.fb),
    W: Float64Array.from(saved.W.flat()),
    b: Float64Array.from(saved.b),
  };
}

// One filter's map, as rows of numbers (after ReLU).
export function mapOf(net, seen, k) {
  const { map } = net, at = k * map * map;
  return Array.from({ length: map }, (_, r) =>
    Array.from(seen.maps.subarray(at + r * map, at + r * map + map)));
}

// Cover a COVER x COVER patch whose top-left square is (r, c).
// `fill` is what goes on top: 0 is paper, 1 is full ink.
export function cover(img, r, c, fill = 0, size = COVER) {
  const out = Float64Array.from(img);
  for (let i = r; i < r + size; i++) {
    for (let j = c; j < c + size; j++) out[i * SIZE + j] = fill;
  }
  return out;
}

// Slide the cover over every spot, and note the share the
// network gives `digit` with that spot covered, and its answer.
// (Zeiler & Fergus did this with a gray square on photos.)
export function sweep(net, img, digit, fill = 0, size = COVER) {
  const spots = SIZE - size + 1;
  const share = [], answer = [];
  for (let r = 0; r < spots; r++) {
    share.push([]); answer.push([]);
    for (let c = 0; c < spots; c++) {
      const seen = look(net, cover(img, r, c, fill, size));
      share[r].push(seen.shares[digit]);
      answer[r].push(seen.guess);
    }
  }
  return { share, answer, spots };
}

Fig. 1. inside.js, imported into this page from the same file the bench uses. The trained numbers are in net-weights.json, made by tools/train-feature-maps.py.
Show the network (cnn.js)
// cnn.js: a tiny filter network for 20 x 20 pictures of digits.
// v0.3 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.3: what Adam's step is, said carefully; v0.2: blame's
// comment says which way it points.)
// This is the real code Toys 9.4 and 9.5 run. No libraries.
//
// The recipe, in four moves:
//   1. a few filters, 3 x 3 each, slide over the picture
//      (Toy 9.1); each makes an 18 x 18 map
//   2. negative numbers become 0 (ReLU)
//   3. 2 x 2 max pooling shrinks each map to 9 x 9 (Toy 9.3)
//   4. a scoring layer gives each digit a score: a weighted sum
//      of every pooled square, plus a bias; softmax turns the
//      ten scores into ten shares that add up to 1
// Toy 9.4 trains it in your browser; Toy 9.5 opens one up.

const K3 = 3; // filters are 3 x 3

// The sizes that follow from the picture's width.
export function shapeOf(size, filters) {
  const map = size - K3 + 1;      // 20 - 3 + 1 = 18
  const pool = Math.floor(map / 2); // 18 / 2 = 9
  return { size, filters, map, pool, flat: filters * pool * pool };
}

// A new network with small random numbers in it.
// `rand` is a seeded random number maker, so run no. 3
// starts from the same numbers for everyone.
export function makeNet({ size = 20, filters = 4, rand }) {
  const s = shapeOf(size, filters);
  const bell = () => {
    let u = 0;
    while (u === 0) u = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const fill = (n, spread) =>
    Float64Array.from({ length: n }, () => bell() * spread);
  return {
    ...s,
    F: fill(filters * 9, Math.sqrt(2 / 9)), // the filters
    fb: new Float64Array(filters),          // a bias each
    W: fill(10 * s.flat, Math.sqrt(1 / s.flat)), // scoring layer
    b: new Float64Array(10),                // a bias per digit
  };
}

// Look at one picture (size x size numbers, 0 = paper,
// 1 = full ink). Returns every step, so a toy can show them.
export function look(net, img) {
  const { size, filters, map, pool, flat, F, fb, W, b } = net;
  if (img.length !== size * size) {
    throw new Error(`cnn.js: a picture is ${size * size} numbers`);
  }
  // 1 and 2: each filter's map, with negatives set to 0.
  // f is the filter's first number; p, q, s start the three
  // rows of the 3 x 3 window, one line per row.
  const maps = new Float64Array(filters * map * map);
  for (let k = 0; k < filters; k++) {
    const f = k * 9;
    for (let r = 0; r < map; r++) {
      for (let c = 0; c < map; c++) {
        const p = r * size + c, q = p + size, s = q + size;
        const sum = fb[k] +
          F[f] * img[p] + F[f + 1] * img[p + 1] + F[f + 2] * img[p + 2] +
          F[f + 3] * img[q] + F[f + 4] * img[q + 1] + F[f + 5] * img[q + 2] +
          F[f + 6] * img[s] + F[f + 7] * img[s + 1] + F[f + 8] * img[s + 2];
        maps[(k * map + r) * map + c] = sum > 0 ? sum : 0;
      }
    }
  }
  // 3: keep the biggest of each 2 x 2 window, and where it was
  const pooled = new Float64Array(flat);
  const from = new Int32Array(flat);
  for (let k = 0; k < filters; k++) {
    for (let r = 0; r < pool; r++) {
      for (let c = 0; c < pool; c++) {
        // the window's four squares: top left, its right
        // neighbor, the one below, and below-right
        const a = (k * map + 2 * r) * map + 2 * c;
        let at = a;
        if (maps[a + 1] > maps[at]) at = a + 1;
        if (maps[a + map] > maps[at]) at = a + map;
        if (maps[a + map + 1] > maps[at]) at = a + map + 1;
        pooled[(k * pool + r) * pool + c] = maps[at];
        from[(k * pool + r) * pool + c] = at;
      }
    }
  }
  // 4: one score per digit, then softmax (subtracting the top
  // score first changes nothing but keeps exp from overflowing)
  const scores = new Float64Array(10);
  let guess = 0;
  for (let d = 0; d < 10; d++) {
    let sum = b[d];
    for (let i = 0; i < flat; i++) sum += W[d * flat + i] * pooled[i];
    scores[d] = sum;
    if (sum > scores[guess]) guess = d;
  }
  const shares = new Float64Array(10);
  let total = 0;
  for (let d = 0; d < 10; d++) {
    shares[d] = Math.exp(scores[d] - scores[guess]);
    total += shares[d];
  }
  for (let d = 0; d < 10; d++) shares[d] /= total;
  return { maps, pooled, from, scores, shares, guess };
}

// How far the ouch (cross-entropy) would move for a tiny nudge
// of each number: its gradient, worked out backward through the
// network (backpropagation, Chapter 2), added into `g`. study()
// then takes a small step meant to lower the ouch.
export function blame(net, img, digit, g) {
  const { size, map, flat, W } = net;
  const seen = look(net, img);
  const dS = seen.shares.map((p, d) => p - (d === digit ? 1 : 0));
  const dPool = new Float64Array(flat);
  for (let d = 0; d < 10; d++) {
    g.b[d] += dS[d];
    for (let i = 0; i < flat; i++) {
      g.W[d * flat + i] += dS[d] * seen.pooled[i];
      dPool[i] += dS[d] * W[d * flat + i];
    }
  }
  // only the square that won each window passes blame back,
  // and only if ReLU let it through
  for (let i = 0; i < flat; i++) {
    const at = seen.from[i];
    if (seen.maps[at] <= 0 || dPool[i] === 0) continue;
    const k = Math.floor(at / (map * map));
    const r = Math.floor(at / map) % map, c = at % map;
    g.fb[k] += dPool[i];
    for (let a = 0; a < 3; a++) {
      for (let q = 0; q < 3; q++) {
        g.F[k * 9 + a * 3 + q] +=
          dPool[i] * img[(r + a) * size + c + q];
      }
    }
  }
  return seen;
}

// A study partner that remembers which way each number has
// been moving, and steps by recent slopes, not just this one
// batch's (Adam: Kingma & Ba 2015, Toy 4.6).
export function makeCoach(net, { rate = 0.01, l2 = 1e-4 } = {}) {
  const keys = ["F", "fb", "W", "b"];
  const zeros = () =>
    Object.fromEntries(keys.map((k) => [k, net[k].map(() => 0)]));
  return { rate, l2, t: 0, m: zeros(), v: zeros(), zeros, keys };
}

// One lesson step: blame on a small batch of pictures, then
// move every number a little the other way.
export function study(net, coach, imgs, digits) {
  const g = coach.zeros();
  let right = 0;
  imgs.forEach((img, n) => {
    if (blame(net, img, digits[n], g).guess === digits[n]) right++;
  });
  coach.t++;
  const { rate, l2, t, m, v } = coach;
  // early on, the running averages start near 0: scale them up
  const m1 = 1 - 0.9 ** t, v1 = 1 - 0.999 ** t;
  for (const key of coach.keys) {
    const p = net[key];
    for (let i = 0; i < p.length; i++) {
      const gi = g[key][i] / imgs.length + l2 * p[i];
      m[key][i] = 0.9 * m[key][i] + 0.1 * gi;
      v[key][i] = 0.999 * v[key][i] + 0.001 * gi * gi;
      const step = m[key][i] / m1 / (Math.sqrt(v[key][i] / v1) + 1e-8);
      p[i] -= rate * step;
    }
  }
  return right;
}

Fig. 2. widgets/pixels/cnn.js: filters, ReLU, pooling, the scoring layer. This page uses its look only; Toy 9.4 also uses its learning.

From Rummage's history drawer · 2013

They looked inside, and fixed it.

In 2012 a network called AlexNet won the ImageNet challenge, a big contest in naming what's in photos. The next year, Matthew Zeiler and Rob Fergus looked inside it, layer by layer. What they saw in its first layers bothered them: “The first layer filters are a mix of extremely high and low frequency information, with little coverage of the mid frequencies,” and the second layer showed “aliasing artifacts caused by the large stride 4.”

So they changed it: smaller first filters (7 by 7 instead of 11 by 11) and smaller steps (2 instead of 4). The new network kept more detail in its early layers and named photos better. In the 2013 challenge, the winning classification entry, Clarifai, entered by Matthew Zeiler, had its architecture chosen, in the organizers' words, “using the visualization technique of (Zeiler and Fergus, 2013).”

Rummage likes this story because it's how he fixes engines: you don't trust the sound of it, you open it up and look. Then you test what you think you saw.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/feature-maps/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 9.4
Same Cat, New Angle
Next · Toy 10.1 →
Who Knows Whom

Chapter 9 · Convolutional Neural Networks

9.1
Sliding Filters
9.2
Padding and Strides
9.3
Pool It Down
9.4
Same Cat, New Angle
9.5
What the Filters Saw
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# What the Filters Saw · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/feature-maps/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 9.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/feature-maps (MIT).

## The learner's goal

The page's goal: "look inside a little network that reads digits: see where its six pattern-spotters light up, then cover parts of a digit to test what its answer depends on." The challenge has three parts ("n of 3"): Change its mind (on a digit it reads right, put a cover that changes its answer); Fix a misread (on a digit it reads wrong, put a cover that makes it right); Paper or ink? (put a cover where a paper cover and an ink cover give different answers). Each is checked on the trained network, for covers the learner placed; tour steps never place a cover.

## How to help

- Ask before telling. "Before you put the cover there, what do you think the answer will become?" works better than the answer.
- A map shows where one filter's little 3-by-3 pattern matched the picture strongly (after ReLU, negatives are 0). It doesn't say what the filter "means". The six maps share one scale for the picture on show, so a dim map is a small response; which responses matter most to the answer is another question (pooling and the scoring layer's signed weights decide that).
- A filter is not a concept. Filter 5 has ink-above, paper-below numbers, and its eight brightest spots in the training digits were in 6 different digits (6, 1, 9, 2, 4, 5). Any name for a filter is the learner's guess.
- The occlusion test (covering part of the picture, after Zeiler & Fergus 2014): a drop in the right answer's share can mean the covered part mattered, or that the covered picture is now unlike anything in the lessons (Hooker et al. 2019), or that it honestly became a different digit (an 8 with part of its top rubbed out might look like a 6). Paper and ink covers ask different questions (Fong & Vedaldi 2017).
- The sanity check: the same network before its lessons (its random starting numbers) still makes maps that follow the ink, because blank paper is all zeros and each filter's bias starts at 0, so every spot away from the ink works out to exactly 0 (the filter's nine numbers themselves don't sum to zero). But it reads only 12.8% of the strangers' digits right, against 96.8% trained. Even an untrained network makes convincing maps; whether training helped shows in how often each reads new handwriting right (Adebayo et al. 2018 made the same check for saliency methods).
- The shares are the network's vote among the ten digits: a score, not a promise. They can be high and wrong.
- Use their words first: map, filter, pattern-spotter, cover, sweep, before its lessons. The textbook words: feature map, convolutional filter (kernel), activation, occlusion sensitivity, saliency, model-parameter randomization test.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Look inside a small trained network: see where each filter lights up, cover parts of a digit to test its answer, and find out why a pretty map isn't proof.

### The guided tour (what Siggy says, step by step)

1. **Six filters, six maps.** This reader learned from 3,823 digits by 30 people. It's the same kind of filter network as Toy 9.4, with six filters, and it reads 96.8% of 1,797 strangers' digits right. Here's a stranger's 3, and the six maps its filters made: each map is bright where its filter's little pattern matches the picture. After the maps comes a scoring layer, 4,870 more learned numbers, that weighs every spot of all six maps to vote for a digit.
   *Try it:* Look at the six maps. Which are bright along the 3's strokes, and which only along some edges of them?
2. **What filter 5 looks for.** Here's how a map is made: ink on a plus number adds, ink on a minus takes away, paper adds nothing; then a small starting amount (its bias), and anything below 0 becomes 0. Filter 5's nine numbers: plus (orange) along the top, minus (purple) along the bottom. So it's brightest where there's ink above and paper below: the bottom edge of a stroke.
   *Try it:* Find filter 5's brightest squares on its map. Are they under the bottoms of strokes? Then try another filter's numbers.
3. **Its favorite spots.** Among all 3,823 training pictures, filter 5's eight strongest spots (several tied) were at the bottom of a 6, a 1, a 9, a 2, a 4 and a 5. It isn't a "6 finder" or a "1 finder". It finds one small pattern that turns up in many digits. Calling it a "bottom-edge finder" is my guess about it, not something it knows.
   *Try it:* Look at the favorite spots of two other filters. Would you give either one a name? Would the name fit all eight spots?
4. **Cover it up.** Here's a test people really use: cover part of the picture and watch the answer. Matthew Zeiler and Rob Fergus slid a gray square over photos this way, in a paper published in 2014. If covering a spot changes the answer, that spot mattered to it. Or did it?
   *Try it:* Tap this 9 to put a 4-by-4 paper cover on it. Find a spot that changes its answer.
5. **Cover every spot.** Now the patient version: put the whole cover at every one of its 289 positions in turn, and color each by how much the right digit's share changed: warm where it fell, cool where it rose. Zeiler and Fergus drew maps like this for photos of dogs and cars. A share can fall without the answer changing, so the count of changed answers is under the map too.
   *Try it:* Look at the sweep on this 9. Is the warmest spot where you'd look to read it? Then pick a 3 and a 7 and compare.
6. **Paper or ink?** Careful, though. The network practiced on ordinary handwriting, and a square of solid ink or a sudden gap makes patterns unlike anything it practiced on. So a drop can mean “this part mattered” or just “this looks strange now”. Paper and ink ask different questions. And sometimes a cover really does change the digit: rub out part of an 8's top loop and it might look like a 6.
   *Try it:* Put a cover on one spot, then switch between Paper and Ink. Find a spot where the two fills give different answers.
7. **Before its lessons.** Here's the same network before it learned anything: its starting numbers, picked at random, filters and scoring layer alike. Look at the maps. They still look like the digit! Blank paper is all zeros, and before training each filter's bias is 0 too, so away from the ink every spot works out to 0. But it reads just 12.8% of the strangers' digits right: tracing the ink isn't reading. Even a network that learned nothing makes convincing maps; to see whether training helped, you count how often each one reads new handwriting right.
   *Try it:* Switch between Trained and Before its lessons. What changes in the maps? What changes in the answer?

### The world

The network (cnn.js, the same kind Toy 9.4 trains): 6 filters of 3x3 on a 20x20 picture → six 18x18 maps → ReLU → 2x2 max pooling (9x9 each) → a fully connected scoring layer (486 numbers per digit) → softmax; 4,930 numbers. Trained offline in numpy (tools/train-feature-maps.py) on UCI optdigits: 3,823 digits by 30 writers, 4000 steps chosen on a validation slice of those writers; tested once on 1,797 digits by 13 other writers: 1,739 right (96.8%). Untrained (same seed's starting numbers): 230 right (12.8%). Digits: 30 strangers' digits it reads right (three of each) and 6 it misreads; or the learner's drawing, sized like Toy 1.9's (32x32 pad → standardized → 2x2 averages → 16x16 → framed). Cover: 4x4 squares of paper (0) or ink (1), placed by tapping (the tapped square near its middle) or by arrow keys and Enter. Sweep: every cover position (17x17), colored by how much the right digit's share fell. Each filter's favorite spots: its 8 highest map squares across the training digits, one per picture.

### What the glow means

No kitten glow. Maps: purple, brighter where the filter matched more strongly, one shared scale per picture. Filter numbers: orange for plus, purple for minus. Sweep: warm where covering lowered the right answer's share, cool where it raised it. An orange box marks the cover; a dashed one, where the keyboard would put it.

## The code the toy runs (exactly)

```js
// inside.js: looking inside the filter network of "What the
// Filters Saw", and covering parts of a digit to test it.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// This is the real code the toy runs. The network itself is
// cnn.js (Toy 9.4 trains the same kind in your browser); its
// 4,930 learned numbers are in net-weights.json.

import { shapeOf, look } from "../../widgets/pixels/cnn.js";

export const SIZE = 20, COVER = 4;

// The numbers a trained network learned, ready for cnn.js.
export function netOf(saved) {
  return {
    ...shapeOf(saved.size, saved.filters),
    F: Float64Array.from(saved.F.flat()),
    fb: Float64Array.from(saved.fb),
    W: Float64Array.from(saved.W.flat()),
    b: Float64Array.from(saved.b),
  };
}

// One filter's map, as rows of numbers (after ReLU).
export function mapOf(net, seen, k) {
  const { map } = net, at = k * map * map;
  return Array.from({ length: map }, (_, r) =>
    Array.from(seen.maps.subarray(at + r * map, at + r * map + map)));
}

// Cover a COVER x COVER patch whose top-left square is (r, c).
// `fill` is what goes on top: 0 is paper, 1 is full ink.
export function cover(img, r, c, fill = 0, size = COVER) {
  const out = Float64Array.from(img);
  for (let i = r; i < r + size; i++) {
    for (let j = c; j < c + size; j++) out[i * SIZE + j] = fill;
  }
  return out;
}

// Slide the cover over every spot, and note the share the
// network gives `digit` with that spot covered, and its answer.
// (Zeiler & Fergus did this with a gray square on photos.)
export function sweep(net, img, digit, fill = 0, size = COVER) {
  const spots = SIZE - size + 1;
  const share = [], answer = [];
  for (let r = 0; r < spots; r++) {
    share.push([]); answer.push([]);
    for (let c = 0; c < spots; c++) {
      const seen = look(net, cover(img, r, c, fill, size));
      share[r].push(seen.shares[digit]);
      answer[r].push(seen.guess);
    }
  }
  return { share, answer, spots };
}
```

## The science, briefly

- This network: 96.8% of 1,797 strangers' digits right; 12.8% before training. The JavaScript forward pass matches numpy's on 120 held-out digits (tests/feature-maps.test.js).
- Zeiler & Fergus (2014, ECCV; arXiv 1311.2901): visualized a trained network's features and ran "a sensitivity analysis of the classifier output by occluding portions of the input image" with a grey square; in their figure, covering a Pomeranian's face changed the answer to "tennis ball". Their visualizations of AlexNet's first layers showed problems that led them to smaller first-layer filters and stride, and a better network.
- Olah, Mordvintsev & Schubert (2017, Distill): some units respond to "strange mixtures of ideas"; "neurons are not necessarily the right semantic units for understanding neural nets." Olah et al. (2020, Zoom In): "polysemantic neurons".
- Adebayo et al. (2018, NeurIPS, Sanity Checks for Saliency Maps): compare an explanation on the trained model with the same method on "a randomly initialized untrained network of the same architecture"; "visual inspection is a poor guide". (They tested saliency methods, not occlusion.)
- Hooker et al. (2019): covered or removed inputs "come from a different distribution" than the training data. Fong & Vedaldi (2017): "the meaning of an explanation depends on the meaning of the changes applied to the input". Shorten & Khoshgoftaar (2019): an 8 with its top part cropped out "is not any different from a '6'".

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.5.1 Visualizing the Features of a Trained Network; §9.4.2 ZFNet).
- Zeiler & Fergus 2014, ECCV, doi:10.1007/978-3-319-10590-1_53; Olah, Mordvintsev & Schubert 2017, Distill, doi:10.23915/distill.00007; Olah et al. 2020, Distill, doi:10.23915/distill.00024.001.
- Adebayo et al. 2018, NeurIPS, arXiv:1810.03292; Hooker et al. 2019, NeurIPS, arXiv:1806.10758; Fong & Vedaldi 2017, ICCV, doi:10.1109/ICCV.2017.371; Rudin 2019, Nat. Mach. Intell., doi:10.1038/s42256-019-0048-x.
- Alpaydin & Kaynak 1998, UCI, doi:10.24432/C50P49.
- The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.4-9.5-facts.md

