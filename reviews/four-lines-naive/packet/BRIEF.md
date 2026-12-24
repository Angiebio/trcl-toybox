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
All toys › Chapter 3: Lines, classes, squeezes and words

Toy 3.1 · about 12 minutes · Aggarwal §3.2

Four Ways to Draw a Line

Your goal: drag the ball of yarn around the map and watch which of four line-drawing rules moves its line, and why.

The four rules are the perceptron, least squares, the support vector machine and logistic regression. They draw the same kind of straight line through the same twelve things. They just disagree about what makes a line good.

Start
Playing together? One of you drags the yarn; the other calls out which line will jump before it does.

DRAG THIS
yarn
WATCH THESE
Perceptron
Least squares
SVM
Logistic regression
0
still
wiggly
how much it wiggles →
tiny
huge
↑ how big it is
P
LS
SVM
LR
Least squares: no mistakes
a straight line can get them all
Try this
trip
ignored
bad apple
0 of 3
Fig. 1. Siggy's map, with four teachers' lines. The thick line is the teacher you picked: on its orange side it says “toy”, on its lilac side “not a toy”. A halo shows how hard a point tugs on the thick line.
a toy
not a toy
a mistake (wrong side, or right on the line)
a tug
least squares pulls toward it

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down.

12 points: 6 a toy, 6 not a toy. Every point is on its own side.

Step 6 of 8 · Siggy says

Drag the yarn: who flinches?

Now you know the four, try the test again. On my map the yarn is a toy, an obvious one. Drag it toward the bottom-right corner, wigglier and tinier, and it only gets more obviously a toy. Least squares' line is the thick one, with halos, and the table says how far each line moves while you drag.

Drag the ball of yarn into the bottom-right corner. Which lines moved? Then make the SVM's or logistic regression's line the thick one and look at the yarn's halo.

My map is pretend. With real cats, vets advise against toys with string or strands that could come loose and be swallowed.

Back
Skip to free play
Next
THE TEACHERS · mistakes, and how far each line moved in your last drag
TEACHER	WRONG	MOVED

Perceptron (P) fix each mistake
	0	–

Least squares (LS) aim for +1 and −1
	0	–

SVM (SVM) the widest street
	0	–

Logistic regression (LR) everyone gets a say
	0	–

The SVM's street is 0.183 wide. The perceptron settled after 15 rounds.

“Moved” is the farthest any part of a line, inside the map, ends up from where it was when you grabbed the point. The map is 1 across.

DRAWN THICK · whose line is drawn thick, with its two sides shaded
Perceptron
Least squares
SVM
Logistic regression

 halos (each point's tug)
 the SVM's street

HALOS · who the thick-line teacher listens to

A wider halo means that teacher's ouch for the point is more sensitive to the point's score, right now: the point tugs harder on the thick line. It can't tell you exactly how far the line will move if you drag the point. For the SVM, no halo means no say: the point could move anywhere beyond the street and the line wouldn't change.

An arrow means least squares is pulling its line toward that point, because the point is past +1 or −1, too far on its own side.

POINTS · the things (the data)
Add a toy
Add a not-toy
Eraser

Drag any point to move it.
Put the starting points back

Start the tour again

Try this

Trip one, fool one, tempt one.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

Trip up least squares

Using only points that are obviously right, every one of them on or beyond the edges of the SVM's street, make least squares get some point wrong. Far toys deep in the bottom-right corner work. The yarn alone isn't quite enough here; the yarn and one more far toy are.

·

2

Find a point the SVM ignores

Drag a point a long way while the SVM's line stays perfectly still and least squares' line moves. (Exactly: one drag of at least 0.25 across the map; the SVM's line never moves 0.005; least squares' moves at least 0.05. The table shows both as you drag.) The yarn is a good choice.

·

3

One bad apple

Move things so that no straight line can put every toy on one side and every not-toy on the other, in a way that costs least squares more mistakes than the SVM. A toy deep among the not-toys is a good start.

·

0 of 3 done.

More to try
Make logistic regression's line the thick one and drag the yarn into the toy corner. Watch its halo shrink as it goes. Its line moves too, just a little: about 0.029 by the corner, against least squares' 0.229.
With the SVM's line thick and halos on, drag a support vector (a point with a halo) off the street's edge, deeper into its own side. Now the street has to find new edges. Which points become the new support vectors?
Drag a not-toy right into the middle of the SVM's street. Watch the street narrow, or let the point stay inside it and pay. The SVM's price for each trespass is set by one number, C = 100; a smaller C would let trespassers in sooner.
Make the bad apple even worse: drag the yarn all the way into the top-left corner. At (0.03, 0.97) least squares gets 3 wrong, against 1 for the SVM. Where does logistic regression stand?
No mouse? The map takes the keyboard too: arrow keys move a cursor, G picks up the nearest point, the arrows carry it, and G puts it down.
Erase points until only two are left, a toy and a not-toy. The SVM and logistic regression both put their line halfway between the two, at right angles to the gap. Least squares can hit +1 and −1 exactly with many different lines here: they all pass through the middle, at different angles. Which one did this toy's solver pick? (The one with the smallest numbers, which isn't at right angles.)

What just happened

Four ideas of a good line, and who each one listens to.

All four teachers draw the same kind of line and score a thing the same way: a pull for each feature, plus a mood. What differs is the ouch each one adds up. The perceptron feels nothing for a point on its own side, so it stops at the first line with no mistakes. Least squares wants every score to be exactly +1 or −1, so a point far on its own side still hurts, and it tilts its line toward that point. The SVM feels nothing for a point beyond its street's edge, so only the edge points hold it. Logistic regression gives everyone a small ouch that fades the farther a point is on its own side.

The yarn made the difference plain. Dragged to the bottom-right corner, it got more obviously a toy, and least squares' line still moved 0.23, the SVM's line didn't move at all, and logistic regression's barely moved (0.029). Dragged to (0.15, 0.9), deep among the not-toys, it became a bad apple: now no line could get all twelve right. Least squares leaned toward it and gave up a good point (2 wrong in all, against 1 for the SVM and 1 for logistic regression), and the perceptron never settled. Which teacher to trust depends on what your data might do.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a teacher's ouch	ℓ(m)	the loss function
how far on the right side, in score units	m = y · s	the (functional) margin
fix each mistake	max(0, −m)	the perceptron criterion
aim for +1 and −1	(1 − m)²	squared loss: least squares, Widrow–Hoff
the widest street	max(0, 1 − m) + a penalty on ‖w‖	hinge loss: the soft-margin SVM
everyone gets a say	log(1 + e^−m)	log loss: logistic regression
the street's width	2 / ‖w‖	twice the (geometric) margin
the points with halos, for the SVM	αᵢ > 0	support vectors
a tug (a halo's width)	|dℓ/dm|; for the SVM, αᵢ/C	how sensitive one point's loss is to its score; the SVM's dual multiplier
a bad apple		an outlier, or a mislabeled example

The science below · optional

For the curious: four losses, one recipe.

You don't need any of this to play. Open a section if you want the math or the history.

What each teacher adds up, exactly

Every teacher scores a thing x = (x₁, x₂) as s = w₁x₁ + w₂x₂ + b and says “toy” when s > 0. Write y = +1 for a toy and −1 for a not-toy, and m = y · s: positive on the right side, negative on the wrong side, in score units. Three of the teachers pick the line that makes a total as small as it can be:

least squares: Σ (y − s)² = Σ (1 − m)²
SVM: ½(w₁² + w₂²) + 100 · Σ max(0, 1 − m)
logistic regression: Σ log(1 + e^−m) + 0.05 · (w₁² + w₂²)

The perceptron is different. The total it's usually said to lower, Σ max(0, −m) (the perceptron criterion), is zero for the useless line with every number at zero, which scores every point 0. What makes the perceptron useful is what it does: it nudges on every mistake and every tie (m ≤ 0), and stops after the first clean round. Its ouch column below is that criterion.

Here's each ouch for one point, at a few margins (P perceptron, LS least squares, SVM hinge, LR logistic):

M	P	LS	SVM	LR
−1	1	4	2	1.313
0	0	1	1	0.693
1	0	0	0	0.313
2	0	1	0	0.127
3	0	4	0	0.049

Read across the m = 3 row, a point well inside its own side: the perceptron and the SVM feel nothing, logistic regression almost nothing, and least squares feels 4. Christopher Bishop's textbook puts it this way: “The sum-of-squares error function penalizes predictions that are ‘too correct’ in that they lie a long way on the correct side of the decision boundary.”

Tugs, halos and support vectors

A point's tug is how fast its ouch changes as its margin does, |dℓ/dm|: how sensitive that point's ouch is to its score, right now. It's a local measure. How far the line actually moves when you drag a point also depends on where the point goes and on all the other points. At each teacher's best line the tugs balance, and the line's pulls are a tug-weighted sum of the points. For least squares that's Σ (y − s) · (x, 1) = 0: every point with y − s ≠ 0 has a say, and a toy scoring above +1 has y − s < 0, so it pulls the line toward itself (the arrows). For logistic regression, 0.1 · w = Σ σ(−m) · y · x, where σ(−m) shrinks toward 0 the farther a point is on its own side, but never reaches it.

The hinge has a corner at m = 1, where its slope isn't defined, so for the SVM the toy uses the solver's own numbers instead. It gives each point a number αᵢ between 0 and C, and w = Σ αᵢ · y · x. Points beyond the street's edge get αᵢ = 0: no say at all, which is why the SVM's line ignores them. Points with αᵢ > 0 are the support vectors. With a soft margin like this one, they're the points on the edges, inside the street, or on the wrong side, not only the ones on the edges. Corinna Cortes and Vladimir Vapnik's 1995 paper: to build the widest street, “one only has to take into account a small amount of the training data, the so called support vectors, which determine this margin.” The toy's halo for the SVM is αᵢ / C.

Halos are scaled within each teacher, so compare them on one map, not across teachers. Their units differ: least squares' tugs can grow without limit; the others' stay between 0 and 1.

The settings, said plainly

The SVM pays C = 100 for each unit a point trespasses into its street. On the starting points that's enough that nothing trespasses, so its street, 0.183 wide, is exactly the widest empty street any line could leave between the two kinds (the toy checks that against an exact geometric calculation). A smaller C would let points into the street sooner and widen it.

Logistic regression carries a small penalty, 0.05 · (w₁² + w₂²), on big pulls; the mood b is free. Without it, on points a line can split perfectly, there's no best line at all: the pulls can grow forever, making every score more extreme and the ouch ever smaller. Bishop: “the magnitude of w goes to infinity.” Plain gradient descent on that unpenalized ouch does drift, very slowly, toward the SVM's direction (Soudry and colleagues proved it in 2018, for lines through the corner of the map), but that's a limit, not a destination.

The perceptron starts from all zeros, checks the points in order, nudges by 1, and gets 1000 rounds to settle. Its line depends on that order: Bishop again, “which one is found will depend on the initialization of the parameters and on the order of presentation of the data points.” That's why its line can shift a little even when a point it already got right moves.

How the toy finds each line

Least squares is solved in one go: setting the slope of its total to zero gives three equations in three unknowns, the normal equations. Logistic regression is solved by Newton's method, a few dozen steps that each use the curve of the ouch as well as its slope. The SVM is solved the way Platt's SMO (1998) does it: pick the two points that most break the rules for a best line, fix just those two, and repeat. The pair is chosen by the “maximal violating pair” rule of Keerthi and colleagues (2001), which the widely used LIBSVM software relied on until its version 2.8 (it now uses a refinement by Fan, Chen and Lin). The perceptron is Toy 1.2's rule, replayed. All four are re-solved every time a point moves.

The tests check each one against its own conditions for a best line, not against a picture: the slopes are zero for least squares and logistic regression, every αᵢ obeys the SVM's rules, and random nudges never do better.

A little history

Least squares as a learning rule comes from Bernard Widrow and Ted Hoff at Stanford in 1960 (Toy 2.4 has the story of their weekend build). Their key choice was to learn from the error before the yes-or-no decision. In their words, the error signal “is the difference between the desired output and the sum before quantization.” Thirty years later Widrow and Michael Lehr wrote that “in some cases this linear rule may fail to separate training patterns that are linearly separable.” Your challenge 1 is that sentence.

The widest street goes back further. Cortes and Vapnik date the idea of optimal hyperplanes to 1965; in 1992 Bernhard Boser, Isabelle Guyon and Vapnik published a way to train them, and in 1995 Cortes and Vapnik, at AT&T Bell Labs, added the soft margin that lets a few points trespass. “Widest street” is how Patrick Winston taught it in his MIT course: “That's why I call it the widest street approach.” And the S-shaped curve inside logistic regression is older than any of them: Pierre-François Verhulst named the curve “logistique” in a memoir printed in 1845, about how populations grow.

So whose line should you trust?

None of them, always. On tidy data the four mostly agree. If your data might hold points far on the right side (very typical cases, measured well), least squares can be dragged around by them; the other three won't be. If it might hold mistakes (a mistyped number, a mislabeled example), every teacher's line can move. On a badly wrong point, least squares' ouch grows with the square of how wrong it is, while the SVM's and logistic regression's grow only in step with it: their pull per point is capped, though the ouch isn't. If the mistakes leave no line that gets every point right, the perceptron never settles. And the perceptron's line is only one of many that work, so a small change in a measurement can flip its answer for a new thing just past the line. To choose a teacher for real, test each one on labeled examples it hasn't seen. Two features and twelve points are a toy, too; with many features you can't see the street, but the same ouches are doing the same things.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §3.2 covers all four: §3.2.1 Revisiting the Perceptron, §3.2.2 Least-Squares Regression (§3.2.2.1 Widrow-Hoff Learning), §3.2.3 Support Vector Machines, §3.2.4 Logistic Regression, §3.2.5 Comparison of Different Models.
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), free from Microsoft Research: §4.1.3 and Fig. 4.4 (least squares and outliers), §4.1.7 (the perceptron), §4.3.2 (logistic regression), §7.1 (SVMs).
Corinna Cortes and Vladimir Vapnik, “Support-vector networks,” Machine Learning 20 (1995): 273–297, doi:10.1007/BF00994018; Bernhard E. Boser, Isabelle M. Guyon and Vladimir N. Vapnik, “A training algorithm for optimal margin classifiers,” COLT '92, 144–152, doi:10.1145/130385.130401.
Bernard Widrow and Marcian E. Hoff, “Adaptive switching circuits,” IRE WESCON Convention Record, Part 4 (1960): 96–104, scan from Widrow's Stanford page; Bernard Widrow and Michael A. Lehr, “30 years of adaptive neural networks,” Proceedings of the IEEE 78 (1990): 1415–1442, doi:10.1109/5.58323.
John C. Platt, Sequential Minimal Optimization, Microsoft Research MSR-TR-98-14 (1998), free online; Rong-En Fan, Pai-Hsuen Chen and Chih-Jen Lin, “Working set selection using second order information for training support vector machines,” JMLR 6 (2005): 1889–1918.
Daniel Soudry and colleagues, “The implicit bias of gradient descent on separable data,” JMLR 19 (2018), free online.
Patrick Winston, “Learning: Support Vector Machines,” MIT 6.034, Fall 2010, lecture 16, MIT OpenCourseWare.
The fact packet behind this page, with quotes and what we couldn't check: research/toy-3.1-3.2-3.3-facts.md.

Peek at the code

All four teachers, in 209 lines.

This is the exact code the toy runs, with no machine-learning library: the four ouches, the tugs, and how each teacher finds its best line. The map, the table and Siggy are in other files. In this toy the calls are perceptron(points, 1000), leastSquares(points), svm(points, 100) and logistic(points, 0.1), every time a point moves. You don't need it to play.

Show the code
// linear.js: four ways to draw a line, the code behind "Four
// Ways to Draw a Line". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
import { pass } from "./perceptron.js";

// A point is { x: [x1, x2], c } with c = 1 for a toy and 0 for
// not a toy. All four teachers draw the same kind of line,
// { w: [w1, w2], b }, and score a point the same way:
//   score = w1 * x1 + w2 * x2 + b   (above zero means "toy")
// They differ in one thing only: what they call a good line.
// Each one adds up an "ouch" for every point and looks for the
// line with the least. The ouch depends on the point's margin:
//   margin = y * score, with y = +1 for a toy, -1 for not.
// A margin above 0 is the right side; below 0, the wrong side.

export const score = (line, x) =>
  line.w[0] * x[0] + line.w[1] * x[1] + line.b;
export const sign = (p) => (p.c === 1 ? 1 : -1);
export const margin = (line, p) => sign(p) * score(line, p.x);

// The four ouches, for one point with margin m.
export const ouch = {
  // perceptron: only points on the wrong side hurt
  perceptron: (m) => Math.max(0, -m),
  // least squares: (y - score)^2, which is (1 - m)^2. It wants
  // every margin to be exactly 1, so a point far on the RIGHT
  // side hurts too, and more the farther it goes.
  squares: (m) => (1 - m) ** 2,
  // SVM (hinge): hurts inside the street (m < 1), never beyond
  hinge: (m) => Math.max(0, 1 - m),
  // logistic: everything hurts a little; far right, hardly at all
  log: (m) => (m > 0 ? Math.log1p(Math.exp(-m))
    : -m + Math.log1p(Math.exp(m))),
};

// A point's tug: how fast its ouch changes when its margin does.
// A big tug means moving the line would change this point's
// ouch a lot, so the best line has to listen to it.
export const tug = {
  perceptron: (m) => (m <= 0 ? 1 : 0),
  squares: (m) => 2 * Math.abs(1 - m),
  log: (m) => 1 / (1 + Math.exp(m)),
  // (the SVM's tugs come out of its solver below: alpha / C)
};

// ---------- the perceptron: Toy 1.2's rule, from zero ----------
// No ouch to add up: it checks the points in order, nudges on
// each mistake, and stops after the first round with none.
export function perceptron(points, rounds = 1000) {
  const line = { w: [0, 0], b: 0, bias: true };
  for (let r = 1; r <= rounds; r++) {
    if (pass(line, points, 1) === 0) {
      return { w: line.w, b: line.b, settled: true, rounds: r };
    }
  }
  return { w: line.w, b: line.b, settled: false, rounds };
}

// ---------- least squares: solve it in one go ----------
// The best line makes the sum of (y - score)^2 as small as it
// can be. Setting its slope to zero gives three equations in
// three unknowns (w1, w2, b), "the normal equations".
export function leastSquares(points) {
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r = [0, 0, 0];
  for (const p of points) {
    const v = [p.x[0], p.x[1], 1];
    for (let i = 0; i < 3; i++) {
      r[i] += v[i] * sign(p);
      for (let j = 0; j < 3; j++) A[i][j] += v[i] * v[j];
    }
  }
  // fewer than 3 points, or all in a row: many lines tie; a
  // whisper of a penalty picks the one with the smallest numbers
  for (let i = 0; i < 3; i++) A[i][i] += 1e-9;
  const [w1, w2, b] = solve3(A, r);
  return { w: [w1, w2], b };
}

// ---------- logistic regression: Newton's method ----------
// Ouch: the log ouch added up over every point, plus
// lambda/2 * (w1^2 + w2^2), a small penalty on big pulls (the
// mood, b, is free). Without it, on points a line can split,
// the pulls would grow forever and never settle.
export function logistic(points, lambda, steps = 60) {
  if (!bothKinds(points)) return null;
  let t = [0, 0, 0]; // w1, w2, b
  for (let k = 0; k < steps; k++) {
    const g = [lambda * t[0], lambda * t[1], 0];
    const H = [[lambda, 0, 0], [0, lambda, 0], [0, 0, 1e-12]];
    for (const p of points) {
      const v = [p.x[0], p.x[1], 1], y = sign(p);
      const m = y * (t[0] * v[0] + t[1] * v[1] + t[2]);
      const q = tug.log(m), h = q * (1 - q);
      for (let i = 0; i < 3; i++) {
        g[i] -= q * y * v[i];
        for (let j = 0; j < 3; j++) H[i][j] += h * v[i] * v[j];
      }
    }
    const d = solve3(H, g);
    // take the Newton step, halving it while it makes things worse
    let s = 1;
    const now = logOuch(points, t, lambda);
    while (s > 1e-6) {
      const next = t.map((ti, i) => ti - s * d[i]);
      if (logOuch(points, next, lambda) <= now) { t = next; break; }
      s /= 2;
    }
    if (Math.hypot(...g) < 1e-12) break;
  }
  return { w: [t[0], t[1]], b: t[2] };
}
function logOuch(points, t, lambda) {
  let s = 0;
  for (const p of points) {
    s += ouch.log(margin({ w: [t[0], t[1]], b: t[2] }, p));
  }
  return s + (lambda / 2) * (t[0] ** 2 + t[1] ** 2);
}

// ---------- the SVM: the widest street, two points at a time ----------
// The street's edges are where the score is +1 and -1, so it is
// 2 / length(w) wide: a small w means a wide street. Ouch:
//   (w1^2 + w2^2) / 2  +  C * (hinge ouches added up)
// so it widens the street, paying C for each unit a point
// trespasses (Cortes and Vapnik's "soft margin", 1995).
// Solved the classic way (Platt's SMO): give each point a tug,
// alpha, between 0 and C; the line is w = sum of alpha * y * x.
// Repeatedly pick the two points that most break the rules for
// a best line, and fix just those two.
export function svm(points, C, tol = 1e-9) {
  if (!bothKinds(points)) return null;
  const n = points.length;
  const y = points.map(sign), a = new Array(n).fill(0);
  const K = (i, j) => points[i].x[0] * points[j].x[0]
    + points[i].x[1] * points[j].x[1];
  const G = new Array(n).fill(-1); // slope of the solver's ouch
  const up = (t) => (y[t] > 0 ? a[t] < C : a[t] > 0);
  const low = (t) => (y[t] > 0 ? a[t] > 0 : a[t] < C);
  for (let it = 0; it < 100000; it++) {
    let i = -1, j = -1, gi = -Infinity, gj = Infinity;
    for (let t = 0; t < n; t++) {
      const v = -y[t] * G[t];
      if (up(t) && v > gi) { gi = v; i = t; }
      if (low(t) && v < gj) { gj = v; j = t; }
    }
    if (gi - gj < tol) break; // nothing breaks the rules: done
    // move alpha_i and alpha_j along the one direction that keeps
    // sum(alpha * y) = 0, as far as helps, staying in [0, C]
    const q = Math.max(K(i, i) + K(j, j) - 2 * K(i, j), 1e-12);
    let s = (gi - gj) / q;
    s = Math.min(s, y[i] > 0 ? C - a[i] : a[i]);
    s = Math.min(s, y[j] > 0 ? a[j] : C - a[j]);
    a[i] += y[i] * s;
    a[j] -= y[j] * s;
    for (const t of [i, j]) { // land exactly on 0 or C, not a hair off
      if (a[t] < 1e-12 * C) a[t] = 0;
      if (a[t] > C * (1 - 1e-12)) a[t] = C;
    }
    for (let t = 0; t < n; t++) {
      G[t] += y[t] * s * (K(t, i) - K(t, j));
    }
  }
  const w = [0, 0];
  points.forEach((p, t) => {
    w[0] += a[t] * y[t] * p.x[0];
    w[1] += a[t] * y[t] * p.x[1];
  });
  // b: points with 0 < alpha < C sit exactly on an edge
  const edge = points.map((p, t) => t)
    .filter((t) => a[t] > 1e-9 * C && a[t] < C * (1 - 1e-9));
  let b;
  if (edge.length) {
    b = edge.reduce((s, t) => s + y[t] - (w[0] * points[t].x[0]
      + w[1] * points[t].x[1]), 0) / edge.length;
  } else {
    // no point on an edge: any b in the allowed range is best
    let lo = -Infinity, hi = Infinity;
    points.forEach((p, t) => {
      const r = y[t] - (w[0] * p.x[0] + w[1] * p.x[1]);
      if (up(t)) lo = Math.max(lo, r); else hi = Math.min(hi, r);
    });
    b = Number.isFinite(lo) && Number.isFinite(hi) ? (lo + hi) / 2
      : Number.isFinite(lo) ? lo : hi;
  }
  return { w, b, tugs: a.map((v) => v / C) };
}

// ---------- helpers ----------
function bothKinds(points) {
  return points.some((p) => p.c === 1) && points.some((p) => p.c !== 1);
}
// Solve a 3 x 3 system A t = r (Gaussian elimination).
function solve3(A0, r0) {
  const A = A0.map((row, i) => [...row, r0[i]]);
  for (let c = 0; c < 3; c++) {
    let p = c;
    for (let i = c + 1; i < 3; i++) {
      if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    }
    [A[c], A[p]] = [A[p], A[c]];
    for (let i = 0; i < 3; i++) {
      if (i === c) continue;
      const f = A[i][c] / A[c][c];
      for (let k = c; k < 4; k++) A[i][k] -= f * A[c][k];
    }
  }
  return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]];
}

Fig. 2. linear.js, imported into this page from the same file the map uses. The perceptron's rule itself is Toy 1.2's perceptron.js.

From Rummage's history drawer · 1960

A memory you could electroplate.

A learning machine has to keep its pulls somewhere. Rosenblatt's Mark I kept them in knobs turned by little motors (Toy 1.2). In October 1960 Bernard Widrow, at Stanford, described another way: “A new circuit element called a ‘memistor’ (a resistor with memory) has been devised that will have general use in adaptive circuits.” It was a piece of graphite sitting in a plating bath. Electroplating raised or lowered its resistance, and could undo it again, and that resistance was the pull. “It has been possible to train these neurons so that this training will remain effective for weeks.”

Widrow and Lehr later wrote that a 1,000-weight machine built in the early 1960s, Madaline I, used memistors for every weight. They also passed on a correction from the neuroscientist David Hubel: their trainable unit, the Adaline, “differs from the biological neuron in that it contains not only the neural cell body, but also the input synapses and a mechanism for training them.” (Don't mix it up with the “memristor”, a different idea from 1971.)

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/four-lines/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 2.7
Don't Start as Twins
Next · Toy 3.2 →
More Than Two Kinds

Chapter 3 · Machine Learning with Shallow Neural Networks

3.1
Four Ways to Draw a Line
you're here
3.2
More Than Two Kinds
3.3
Squeeze and Rebuild
3.4
Recommend Me a Toy
coming
3.5
Words Near Words

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Four Ways to Draw a Line · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/four-lines/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/four-lines (MIT).

## The learner's goal

Drag the ball of yarn around the map and watch which of four line-drawing rules moves its line, and why. The four are the perceptron, least squares, a linear support vector machine (SVM) and logistic regression, each fitting the same 12 points. Then three challenges: make least squares get a point wrong using only points that are too right; find a point the SVM ignores; and with one bad apple, make least squares give up more points than the SVM.

## How to help

- Ask before telling. "If the yarn goes even deeper into toy land, which teacher do you think will mind?" works better than the answer.
- The heart of it: each teacher has its own ouch for a point's margin m (margin = +1 or −1 for the right answer, times the score). Perceptron: max(0, −m), so only mistakes count. Least squares: (1 − m)², so points past m = 1 count too, more the farther they go. SVM: max(0, 1 − m) plus a penalty on narrow streets, so points beyond the street's edge count for nothing. Logistic: log(1 + e^(−m)), so everyone counts a little and far-right points almost nothing.
- Challenge 1 (trip up least squares): least squares must get at least one point wrong while every point sits on or beyond the edges of the SVM's street (so they're all obviously right, and a line could get them all with room to spare). Hint if stuck: drag the yarn into the bottom-right corner and add one more toy nearby, about (0.84, 0.03); least squares then misclassifies an ordinary toy near its line. The yarn alone isn't enough here. This is the picture in Bishop's textbook (2006, Fig. 4.4).
- Challenge 2 (a point the SVM ignores): one drag of at least 0.25 (the map is 1 across) during which the SVM's line never moves 0.005 or more, while least squares' line moves at least 0.05. Dragging the yarn into the toy corner does it. Not every halo-less point works: some barely move least squares.
- Challenge 3 (one bad apple): make the points unsplittable and get least squares to make more mistakes than the SVM. Hint: drag one toy deep into the not-toy corner (top left). The deeper, the more least squares leans.
- Don't say the SVM is "robust to outliers" without the qualifier: it ignores points far on the right side; points inside its street or on the wrong side still pull it, each with a capped pull.
- Logistic regression's 0-to-1 number is the model's estimate of a probability. Whether it deserves trust as a chance is calibration: check whether, of the things it gives about 80%, about 8 in 10 turn out right. House words: a score, not a promise, until it's checked.
- The halos show how sensitive each point's ouch is to its score right now (for the SVM, where the hinge has a corner, the solver's multiplier αᵢ/C). They don't predict exactly how far the line will move if the point is dragged. They're scaled per teacher, so compare halos within one map. Small arrows appear only for least squares, on points past +1 or −1: least squares pulls its line toward those.
- The perceptron doesn't minimize a useful total: its criterion, the sum of max(0, −m), is zero for the all-zeros line too. Describe it by what it does: nudge on every mistake or tie, stop after a clean round.
- "Moved" in the table is how far a line moved during the learner's last drag: the farthest any part of the new line (inside the map) sits from the old one, in map units.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly; the words on the page are tug, ouch, street, halo.

## What the toy shows

Perceptron, least squares, SVM and logistic regression on the same dots, and an outlier that tests them.

### The guided tour (what Siggy says, step by step)

1. **Four teachers, one map.** My toys-and-not-toys map again. Across: how much a thing wiggles. Up: how big it is. Orange circles are toys, purple squares aren't. Four teachers have each drawn me a straight line to split them, and every one of those lines gets all twelve right. So whose line do I trust?
   *Try it:* Guess which line will move most, then drag the ball of yarn toward the bottom-right corner and check the table. We'll find out why next.
2. **Teacher 1: fix each mistake.** All four teachers score a thing the same way: pull of wiggle × its wiggle, plus pull of size × its size, plus a mood, a starting lean added to every score. Above zero means toy; the line is where the score is zero. The first teacher is my perceptron from Toy 1.2. It checks things one at a time, nudges its numbers after every mistake, and stops at the first line with none.
   *Try it:* Look how close the purple line runs to some points. To the perceptron, any line with no mistakes is as good as any other. Would you trust it with a new toy that lands just past the line?
3. **Teacher 2: aim for +1 and −1.** Least squares wants every toy's score to be exactly +1 and every not-toy's exactly −1. It squares each miss, adds them all up, and picks the line with the smallest total. The halos show how hard each point tugs on that line: the wider the halo, the more the total would change if that point's score moved a little.
   *Try it:* Find the little arrows, on the big dog and the yarn among others. Those points are past +1 or −1, too far on their own side, and least squares pulls its line toward them to bring their scores back.
   *Note:* A toy that scores +3 is “off by 2” to least squares. Being too right costs it, too.
4. **Teacher 3: the widest street.** The support vector machine, or SVM, looks for the widest street between the toys and the not-toys, and puts its line down the middle. On this map, three points on the street's edges hold it in place: the support vectors, the only ones with halos. Every other point could wander off, and the SVM wouldn't care. (It will also let a point into its street if that buys a much wider street, and then that trespasser tugs too.)
   *Try it:* Drag a point with no halo somewhere else on its own side, staying out of the street. Does the green line move at all?
5. **Teacher 4: everyone gets a say.** Logistic regression turns each score into a number from 0 to 1 and gives every point some ouch: a big one on the wrong side, a smaller one the farther a point sits on its own side. So every point tugs, and the farther it is, the gentler its tug. Being too right never makes a point tug harder.
   *Try it:* No arrows here: logistic regression never pulls its line toward a point. Which halos are the narrowest?
   *Note:* Its 0-to-1 number is the model's estimate of a chance: a score, not a promise, until it's checked on things it hasn't seen.
6. **Drag the yarn: who flinches?** Now you know the four, try the test again. On my map the yarn is a toy, an obvious one. Drag it toward the bottom-right corner, wigglier and tinier, and it only gets more obviously a toy. Least squares' line is the thick one, with halos, and the table says how far each line moves while you drag.
   *Try it:* Drag the ball of yarn into the bottom-right corner. Which lines moved? Then make the SVM's or logistic regression's line the thick one and look at the yarn's halo.
   *Note:* My map is pretend. With real cats, vets advise against toys with string or strands that could come loose and be swallowed.
7. **One bad apple.** What if the yarn ended up deep among the not-toys? Maybe someone wrote down its size wrong. Then no straight line can get all twelve right. My perceptron never settles, and the other three each strike a different bargain.
   *Try it:* Drag the yarn deep into the top-left corner. Who gives up the most other points to chase it?
8. **Your turn.** Three things to try, and the tracker under my map ticks each one. Trip up least squares with points that are only too right. Find a point the SVM ignores. Then let one bad apple cost least squares more than it costs the SVM.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

A map with two features from 0 to 1: across, how much it wiggles; up, how big it is. Starting points:

| Thing | wiggle | size | label |
|---|---|---|---|
| the toy mouse | 0.62 | 0.34 | toy |
| (a toy) | 0.70 | 0.53 | toy |
| the ball of yarn | 0.72 | 0.40 | toy |
| (a toy) | 0.49 | 0.24 | toy |
| (a toy) | 0.64 | 0.50 | toy |
| (a toy) | 0.78 | 0.50 | toy |
| a sock | 0.34 | 0.42 | not a toy |
| (a not-toy) | 0.42 | 0.62 | not a toy |
| the big dog next door | 0.34 | 0.72 | not a toy |
| (a not-toy) | 0.26 | 0.58 | not a toy |
| (a not-toy) | 0.24 | 0.44 | not a toy |
| (a not-toy) | 0.44 | 0.52 | not a toy |

The ball of yarn is the point to drag. On the starting points every teacher gets all 12 right (mistakes: perceptron 0, least squares 0, SVM 0, logistic 0). The SVM's street is 0.183 wide (exactly the widest any line could leave here) and has 3 support vectors; the yarn is not one of them.

Dragging the yarn to (0.97, 0.03), deep in toy land, moves the lines by: perceptron 0.000, least squares 0.229, SVM 0.000, logistic 0.029 (map units). Dragging it to (0.15, 0.9), deep among the not-toys, makes the points unsplittable (the best any line can do is 1 wrong); then least squares gets 2 wrong, the SVM 1, logistic 1, and the perceptron never settles.

Settings: the perceptron starts from all zeros, checks points in order, nudges by 1, and gets 1000 rounds to settle before the toy says it can't (then it keeps wandering, one round every 0.4 s). Least squares uses targets +1 and −1 and is solved exactly (the normal equations). The SVM minimizes (w₁² + w₂²)/2 + C × (sum of hinge ouches) with C = 100, solved by SMO. Logistic regression minimizes the sum of log ouches + (λ/2)(w₁² + w₂²) with λ = 0.1 (the bias is not penalized), solved by Newton's method. Learners can add, drag and erase points, pick whose line is drawn thick, and switch halos and the SVM's street on and off.

### What the glow means

The thick line is the teacher the learner picked; its orange side says toy and its lilac side not a toy. The other teachers are thin lines: perceptron purple (solid), least squares orange (dashed), SVM green (solid, with a dotted street), logistic regression gold (dash-dot), labeled P, LS, SVM and LR. A dashed ring marks a mistake for the thick-line teacher. A halo's width is that point's tug on the thick line; a small dark arrow (least squares only) means its line is being pulled toward that point. Keyboard: arrows move a cursor, G picks up the nearest point, arrows carry it, G puts it down.

## The code the toy runs (exactly)

```js
// linear.js: four ways to draw a line, the code behind "Four
// Ways to Draw a Line". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
import { pass } from "./perceptron.js";

// A point is { x: [x1, x2], c } with c = 1 for a toy and 0 for
// not a toy. All four teachers draw the same kind of line,
// { w: [w1, w2], b }, and score a point the same way:
//   score = w1 * x1 + w2 * x2 + b   (above zero means "toy")
// They differ in one thing only: what they call a good line.
// Each one adds up an "ouch" for every point and looks for the
// line with the least. The ouch depends on the point's margin:
//   margin = y * score, with y = +1 for a toy, -1 for not.
// A margin above 0 is the right side; below 0, the wrong side.

export const score = (line, x) =>
  line.w[0] * x[0] + line.w[1] * x[1] + line.b;
export const sign = (p) => (p.c === 1 ? 1 : -1);
export const margin = (line, p) => sign(p) * score(line, p.x);

// The four ouches, for one point with margin m.
export const ouch = {
  // perceptron: only points on the wrong side hurt
  perceptron: (m) => Math.max(0, -m),
  // least squares: (y - score)^2, which is (1 - m)^2. It wants
  // every margin to be exactly 1, so a point far on the RIGHT
  // side hurts too, and more the farther it goes.
  squares: (m) => (1 - m) ** 2,
  // SVM (hinge): hurts inside the street (m < 1), never beyond
  hinge: (m) => Math.max(0, 1 - m),
  // logistic: everything hurts a little; far right, hardly at all
  log: (m) => (m > 0 ? Math.log1p(Math.exp(-m))
    : -m + Math.log1p(Math.exp(m))),
};

// A point's tug: how fast its ouch changes when its margin does.
// A big tug means moving the line would change this point's
// ouch a lot, so the best line has to listen to it.
export const tug = {
  perceptron: (m) => (m <= 0 ? 1 : 0),
  squares: (m) => 2 * Math.abs(1 - m),
  log: (m) => 1 / (1 + Math.exp(m)),
  // (the SVM's tugs come out of its solver below: alpha / C)
};

// ---------- the perceptron: Toy 1.2's rule, from zero ----------
// No ouch to add up: it checks the points in order, nudges on
// each mistake, and stops after the first round with none.
export function perceptron(points, rounds = 1000) {
  const line = { w: [0, 0], b: 0, bias: true };
  for (let r = 1; r <= rounds; r++) {
    if (pass(line, points, 1) === 0) {
      return { w: line.w, b: line.b, settled: true, rounds: r };
    }
  }
  return { w: line.w, b: line.b, settled: false, rounds };
}

// ---------- least squares: solve it in one go ----------
// The best line makes the sum of (y - score)^2 as small as it
// can be. Setting its slope to zero gives three equations in
// three unknowns (w1, w2, b), "the normal equations".
export function leastSquares(points) {
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r = [0, 0, 0];
  for (const p of points) {
    const v = [p.x[0], p.x[1], 1];
    for (let i = 0; i < 3; i++) {
      r[i] += v[i] * sign(p);
      for (let j = 0; j < 3; j++) A[i][j] += v[i] * v[j];
    }
  }
  // fewer than 3 points, or all in a row: many lines tie; a
  // whisper of a penalty picks the one with the smallest numbers
  for (let i = 0; i < 3; i++) A[i][i] += 1e-9;
  const [w1, w2, b] = solve3(A, r);
  return { w: [w1, w2], b };
}

// ---------- logistic regression: Newton's method ----------
// Ouch: the log ouch added up over every point, plus
// lambda/2 * (w1^2 + w2^2), a small penalty on big pulls (the
// mood, b, is free). Without it, on points a line can split,
// the pulls would grow forever and never settle.
export function logistic(points, lambda, steps = 60) {
  if (!bothKinds(points)) return null;
  let t = [0, 0, 0]; // w1, w2, b
  for (let k = 0; k < steps; k++) {
    const g = [lambda * t[0], lambda * t[1], 0];
    const H = [[lambda, 0, 0], [0, lambda, 0], [0, 0, 1e-12]];
    for (const p of points) {
      const v = [p.x[0], p.x[1], 1], y = sign(p);
      const m = y * (t[0] * v[0] + t[1] * v[1] + t[2]);
      const q = tug.log(m), h = q * (1 - q);
      for (let i = 0; i < 3; i++) {
        g[i] -= q * y * v[i];
        for (let j = 0; j < 3; j++) H[i][j] += h * v[i] * v[j];
      }
    }
    const d = solve3(H, g);
    // take the Newton step, halving it while it makes things worse
    let s = 1;
    const now = logOuch(points, t, lambda);
    while (s > 1e-6) {
      const next = t.map((ti, i) => ti - s * d[i]);
      if (logOuch(points, next, lambda) <= now) { t = next; break; }
      s /= 2;
    }
    if (Math.hypot(...g) < 1e-12) break;
  }
  return { w: [t[0], t[1]], b: t[2] };
}
function logOuch(points, t, lambda) {
  let s = 0;
  for (const p of points) {
    s += ouch.log(margin({ w: [t[0], t[1]], b: t[2] }, p));
  }
  return s + (lambda / 2) * (t[0] ** 2 + t[1] ** 2);
}

// ---------- the SVM: the widest street, two points at a time ----------
// The street's edges are where the score is +1 and -1, so it is
// 2 / length(w) wide: a small w means a wide street. Ouch:
//   (w1^2 + w2^2) / 2  +  C * (hinge ouches added up)
// so it widens the street, paying C for each unit a point
// trespasses (Cortes and Vapnik's "soft margin", 1995).
// Solved the classic way (Platt's SMO): give each point a tug,
// alpha, between 0 and C; the line is w = sum of alpha * y * x.
// Repeatedly pick the two points that most break the rules for
// a best line, and fix just those two.
export function svm(points, C, tol = 1e-9) {
  if (!bothKinds(points)) return null;
  const n = points.length;
  const y = points.map(sign), a = new Array(n).fill(0);
  const K = (i, j) => points[i].x[0] * points[j].x[0]
    + points[i].x[1] * points[j].x[1];
  const G = new Array(n).fill(-1); // slope of the solver's ouch
  const up = (t) => (y[t] > 0 ? a[t] < C : a[t] > 0);
  const low = (t) => (y[t] > 0 ? a[t] > 0 : a[t] < C);
  for (let it = 0; it < 100000; it++) {
    let i = -1, j = -1, gi = -Infinity, gj = Infinity;
    for (let t = 0; t < n; t++) {
      const v = -y[t] * G[t];
      if (up(t) && v > gi) { gi = v; i = t; }
      if (low(t) && v < gj) { gj = v; j = t; }
    }
    if (gi - gj < tol) break; // nothing breaks the rules: done
    // move alpha_i and alpha_j along the one direction that keeps
    // sum(alpha * y) = 0, as far as helps, staying in [0, C]
    const q = Math.max(K(i, i) + K(j, j) - 2 * K(i, j), 1e-12);
    let s = (gi - gj) / q;
    s = Math.min(s, y[i] > 0 ? C - a[i] : a[i]);
    s = Math.min(s, y[j] > 0 ? a[j] : C - a[j]);
    a[i] += y[i] * s;
    a[j] -= y[j] * s;
    for (const t of [i, j]) { // land exactly on 0 or C, not a hair off
      if (a[t] < 1e-12 * C) a[t] = 0;
      if (a[t] > C * (1 - 1e-12)) a[t] = C;
    }
    for (let t = 0; t < n; t++) {
      G[t] += y[t] * s * (K(t, i) - K(t, j));
    }
  }
  const w = [0, 0];
  points.forEach((p, t) => {
    w[0] += a[t] * y[t] * p.x[0];
    w[1] += a[t] * y[t] * p.x[1];
  });
  // b: points with 0 < alpha < C sit exactly on an edge
  const edge = points.map((p, t) => t)
    .filter((t) => a[t] > 1e-9 * C && a[t] < C * (1 - 1e-9));
  let b;
  if (edge.length) {
    b = edge.reduce((s, t) => s + y[t] - (w[0] * points[t].x[0]
      + w[1] * points[t].x[1]), 0) / edge.length;
  } else {
    // no point on an edge: any b in the allowed range is best
    let lo = -Infinity, hi = Infinity;
    points.forEach((p, t) => {
      const r = y[t] - (w[0] * p.x[0] + w[1] * p.x[1]);
      if (up(t)) lo = Math.max(lo, r); else hi = Math.min(hi, r);
    });
    b = Number.isFinite(lo) && Number.isFinite(hi) ? (lo + hi) / 2
      : Number.isFinite(lo) ? lo : hi;
  }
  return { w, b, tugs: a.map((v) => v / C) };
}

// ---------- helpers ----------
function bothKinds(points) {
  return points.some((p) => p.c === 1) && points.some((p) => p.c !== 1);
}
// Solve a 3 x 3 system A t = r (Gaussian elimination).
function solve3(A0, r0) {
  const A = A0.map((row, i) => [...row, r0[i]]);
  for (let c = 0; c < 3; c++) {
    let p = c;
    for (let i = c + 1; i < 3; i++) {
      if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    }
    [A[c], A[p]] = [A[p], A[c]];
    for (let i = 0; i < 3; i++) {
      if (i === c) continue;
      const f = A[i][c] / A[c][c];
      for (let k = c; k < 4; k++) A[i][k] -= f * A[c][k];
    }
  }
  return [A[0][3] / A[0][0], A[1][3] / A[1][1], A[2][3] / A[2][2]];
}
```

## The science, briefly

- Every teacher scores a point the same way, s = w₁x₁ + w₂x₂ + b, and says toy when s > 0. They differ only in the ouch they add up (Aggarwal §3.2 frames all four as one-layer networks with different losses).
- Least squares penalizes points that are 'too correct': Bishop (2006, §4.1.3): "The sum-of-squares error function penalizes predictions that are ‘too correct’ in that they lie a long way on the correct side of the decision boundary."
- The SVM's street is 2/‖w‖ wide (Cortes & Vapnik 1995, eq. 13); only support vectors determine it (their p. 275). With a soft margin, support vectors include points on the edges, inside the street and on the wrong side (Bishop §7.1.1). The soft margin is "still sensitive to outliers because the penalty for misclassification increases linearly" (Bishop p. 332).
- Without its penalty, logistic regression has no best line on points a line can split: its pulls grow forever (Bishop §4.3.2). Gradient descent's direction then creeps, very slowly, toward the max-margin direction (Soudry et al. 2018, for lines through the origin).
- The perceptron stops at the first line with no mistakes, which depends on its start and the order of the points (Bishop §4.1.7), and never settles when no line works.
- Widrow and Hoff's rule (1960) learned from the error before the threshold, (desired − score), which is least squares; Widrow later noted it "may fail to separate training patterns that are linearly separable" (Widrow & Lehr 1990).
- The toy's SVM solver checks itself: with a big C on splittable points its street equals the exact widest street computed geometrically (tests/plane-ch3.test.js).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.2.1 perceptron revisited, §3.2.2 least squares, §3.2.2.1 Widrow–Hoff, §3.2.3 SVMs, §3.2.4 logistic regression, §3.2.5 comparison).
- Bishop, Pattern Recognition and Machine Learning, Springer 2006 (§4.1.3, Fig. 4.4; §4.1.7; §4.3.2; §7.1).
- Cortes & Vapnik, Support-vector networks, Machine Learning 20 (1995) 273–297, doi:10.1007/BF00994018.
- Widrow & Hoff, Adaptive switching circuits, IRE WESCON Convention Record Part 4 (1960) 96–104; Widrow & Lehr, 30 years of adaptive neural networks, Proc. IEEE 78 (1990) 1415–1442, doi:10.1109/5.58323.
- Platt, Sequential Minimal Optimization, Microsoft Research MSR-TR-98-14 (1998); Fan, Chen & Lin, JMLR 6 (2005) 1889–1918.
- Soudry et al., The implicit bias of gradient descent on separable data, JMLR 19 (2018).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md

