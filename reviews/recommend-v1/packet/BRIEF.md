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

Toy 3.4 · Aggarwal §3.5

Recommend Me a Toy

Your goal: guess which toys each cat will like from the ratings it already gave, then check your guesses against ratings we hid.

Six cats rated six toys, with gaps. Matrix factorization, the method at the heart of the Netflix Prize, gives every cat and every toy two hidden numbers and guesses each rating by multiplying and adding them. Press Start, then Train. Later you'll open a sealed envelope to check it, turn its hidden numbers, and meet a kitten it knows nothing about.

Start
Playing together? Before you press Train, one of you guesses a blank square's rating out loud; the other writes it down. Then see who the arithmetic agrees with.

FILL IN THE BLANK
	feather	laser	bag
Siggy	4	?	2
Luna	?	5	?
Mochi	?	1	4

From the paws they gave, guess the rest. Then check.

Start no. 1 · round 300 of 300 · practice miss 0.14

The ratings grid: six cats and Nova (rows) rate six toys (columns), 1 to 5 paws.
	feather	laser	mouse	box	bag	tunnel
Siggy	4	?
4.0
sealed in the envelope
	3	
2.2
(a guess; never tried)
	2	3
Mochi	
2.1
(a guess; never tried)
	1	3	?
4.5
sealed in the envelope
	4	4
Pepper	4	4	?
3.5
sealed in the envelope
	3	3	
3.4
(a guess; never tried)

Biscuit	1	
0.3
(a guess; never tried)
	2	3	3	?
2.5
sealed in the envelope

Luna	?
4.2
sealed in the envelope
	5	3	1	
1.1
(a guess; never tried)
	2
Tofu	3	2	
3.5
(a guess; never tried)
	5	?
4.2
sealed in the envelope
	4
Nova	
–
1
2
3
4
5
0.7
	
–
1
2
3
4
5
0.5
	
–
1
2
3
4
5
0.8
	
–
1
2
3
4
5
1.1
	
–
1
2
3
4
5
0.97
	
–
1
2
3
4
5
0.95
Train again
Step
Open the envelope

Trained: 300 rounds, practice miss 0.14 paws. Open the envelope to check.

Find:
beat it
·
turned
·
Nova
·
0 of 3

Step 6 of 7 · Siggy says

A new kitten

Nova hasn't rated anything, so no nudge ever touches her numbers. Her guesses come from her random start and nothing else. Over 200 different starts they ran anywhere from below 0 paws to about 3, and they say nothing about her. This is the cold start problem: a recommender like this one knows nothing about a newcomer until they rate something.

Give Nova a rating or two with the menus in her row (you decide what kind of kitten she is), then press Train again. Do her other guesses start to make sense?

Back
Skip to free play
Next
ONE GUESS · tap a square in the grid

Mochi and the box: (0.57 × 0.55) + (2.02 × 2.07) = 4.48 paws. The real rating is sealed in the envelope.

Bold numbers are real ratings. Lighter italic numbers are guesses. A “?” is a real rating sealed in the envelope; Nova's row has menus so you can rate for her.

THE TASTES MAP · the hidden numbers
Siggy
Mochi
Pepper
Biscuit
Luna
Tofu
Nova
feather
laser
mouse
box
bag
tunnel
Fig. 2. Every cat (dots) and toy (squares) placed by its two hidden numbers, the first across and the second up. For the square you picked, the two arrows are the cat's numbers and the toy's; their dot product is the guess. The axes have no names, on purpose.
THE ENVELOPE · ratings training never sees

Six ratings, one per cat, are sealed: Siggy's laser, Mochi's box, Pepper's mouse, Biscuit's tunnel, Luna's feather, Tofu's bag. Training never sees them.

NOVA · the new kitten

Nova has no ratings. Her guesses come from her random start alone.

Use the menus in Nova's row of the grid to give her ratings. Changing them starts the model again untrained. Clear Nova's ratings

Start the tour again

Try this

Check it, turn it, warm up the kitten.

Three things to find. Each one checks itself, here and in the tracker under the grid.

1

Beat the yardstick

Train a model yourself (press Train), then open the envelope. Your guesses have to miss the six sealed ratings by less than guessing each toy's average does (1.20 paws).

·

2

Same guesses, new picture

On a trained model, turn the tastes by at least 90 degrees either way. Every cat's and toy's numbers change; check that no guess does.

·

3

Warm up Nova

Give Nova at least two ratings with the menus in her row, train, and find a toy she hasn't rated with a guess of 4 paws or more.

·

0 of 3 found so far.

More to try
Set the rounds to 10 and train. Open the envelope. Does the model still beat the yardstick? Try 20, then 50.
Press New start a few times and train each one. Do the guesses for the blank squares change much? Does the tastes map look the same each time?
Give Nova a 5 for the feather and a 5 for the box, toys my friends never love together. What does she get for the tunnel?
Give Nova just one rating. Then give her the same rating for a second toy. Which of her guesses change most?
Step through a few nudges on an untrained model and watch the tastes map. Which points move?

What just happened

Two numbers each, fitted to the past.

The toy never learned what a feather is or why Luna likes chasing. It looked for two numbers per cat and two per toy that, multiplied and added, rebuild the 24 ratings it was given. Because every cat's numbers had to work with every toy's, cats who rated alike ended up with alike numbers, and that's what lets the guess for a toy a cat never tried borrow from cats like her. That borrowing has a name: collaborative filtering.

The sealed envelope is the honest test: ratings that exist but that training never saw. With the usual 300 rounds, 187 of 200 different starts beat the toy averages on it; with only 10 rounds, 29 did. The never-tried squares can't be checked at all, which is the everyday life of a real recommender. And the hidden numbers mean nothing on their own: turn them all together and every guess stays put. A newcomer with no ratings gets guesses from a random start: the cold start problem.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the ratings grid	R (cats × toys)	the ratings (utility) matrix, mostly empty
a cat's two hidden numbers	pc	a user's latent factor vector
a toy's two hidden numbers	qt	an item's latent factor vector
a guess	pc · qt	the predicted rating, a dot product
a nudge, a round		a stochastic gradient descent step, an epoch
the leash	λ	L2 regularization
the practice miss		the training RMSE
the sealed envelope		a held-out test set
turning the tastes	pcR, qtR	the factors are identifiable only up to a rotation
Nova with no ratings		the cold start problem (a new user)

The science below · optional

For the curious: factors, held-out checks, rotations and cold starts.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The model, in symbols

Every cat c gets a vector pc of K = 2 numbers and every toy t a vector qt. The guess is their dot product:

r̂ct = pc · qt = pc1qt1 + pc2qt2

Training looks for vectors that make the known ratings come out right, with a small penalty on big numbers:

minimize Σ over known (c, t) of (rct − pc · qt)² + λ(‖pc‖² + ‖qt‖²)

It does that by stochastic gradient descent, one known rating at a time: with the miss e = r − p · q, both vectors step at once, p ← p + γ(e q − λ p) and q ← q + γ(e p − λ q). Here γ = 0.03 and λ = 0.05; the numbers start at random between 0.1 and 1. That is the basic model in Yehuda Koren, Robert Bell and Chris Volinsky's 2009 article, with the same updates; their fuller models also add an overall average and a bias for each user and item, which this toy leaves out. The typical miss is the root mean square, the measure the Netflix Prize used.

The ratings are synthetic, and here's how we made them. We gave each cat and toy two hidden tastes of our own, rated each pair by their dot product plus a little randomness (up to ±0.4 paws, seed 11), rounded to whole paws from 1 to 5. Each cat has 4 ratings for training, 1 sealed and 1 never tried. Because two tastes made the data, two hidden numbers can fit it; real ratings are messier, and real models use more numbers (Koren and colleagues mention 20 to 100).

Checking a recommender honestly

Fitting the ratings you trained on says little: with enough numbers, a model can match them all and still guess badly. The check that counts is on ratings held out from training. The Netflix Prize did the same with a hidden “qualifying” set, scored on two halves: one half's score was shown on the public leaderboard, the other was kept secret and decided the prize, so teams couldn't tune to it by submitting over and over.

This toy's envelope holds 6 ratings, one per cat. The yardstick, guessing each toy's average training rating, misses them by 1.20 paws. Across starts 1 to 200, with 300 rounds, 187 beat it (the middle start missed by 0.55); with 10 rounds, 29 did. Six ratings is a tiny test, so treat any single result as a rough reading. Every time you open the envelope and then change a setting because of what you saw, the six ratings become a little less of a test.

Why the hidden numbers mean nothing on their own

A guess only uses dot products, and turning two arrows by the same angle never changes their dot product. So if one set of cat and toy vectors fits, so does the same set turned by any angle, or mirrored, and the penalty on big numbers doesn't change either. Madeleine Udell and colleagues put it generally: with that penalty, “if X, Y is a solution, then so is XT, T⁻¹Y for any orthogonal matrix T.” Here, across 20 starts and all 73 settings of the turn dial, the biggest change in any guess was 2e-15 paws, the computer's rounding.

So “first number = loves chasing” is a reading a person adds, not something the model knows. Koren, Bell and Volinsky say discovered factors “might measure obvious dimensions such as comedy versus drama, amount of action, or orientation to children; less well-defined dimensions such as depth of character development or quirkiness; or completely uninterpretable dimensions.” Their famous chart with axes named “serious” versus “escapist” is, in their words, a “simplified illustration” on “two hypothetical dimensions”; their chart from real Netflix data has axes they interpreted after the fact. (Simon Funk noticed a cousin of this in 2006: the scale of the factors “gets arbitrarily rolled in to the two side matrices.”)

The cold start problem

Nova has no ratings, so no nudge ever touches her numbers. Her guesses come from her random start alone: across 200 starts they ranged from −0.37 to 3.08 paws. Koren, Bell and Volinsky: collaborative filtering “suffers from what is called the cold start problem, due to its inability to address the system's new products and users.” The usual remedies are to ask newcomers for a few ratings (what you did for Nova) or to bring in other information about people or items.

That second remedy has a cost. Netflix planned a second contest, announced in 2009, on “predicting movie enjoyment by members who don't rate movies often, or at all,” with data including renters' ages, genders and ZIP codes. After questions from the U.S. Federal Trade Commission and a lawsuit, Netflix dropped it in March 2010.

Where it sits in the book, and the family

Aggarwal's Chapter 3 has a section on recommender systems (§3.5), between autoencoders (§3.4, whose linear form connects to the singular value decomposition, §3.4.1.1) and word2vec (§3.6, where §3.6.3 is titled “Word2vec (SGNS) is Logistic Matrix Factorization”). Toy 3.5's word arrows and company arrows are a matrix factorization too. Restricted Boltzmann machines for collaborative filtering come back in §7.5.2.

The name collaborative filtering comes from Tapestry, a Xerox PARC email system described in 1992: “Collaborative filtering simply means that people collaborate to help each other perform filtering by recording their reactions to documents that they read.” Tapestry filtered mail by people's notes; predicting ratings automatically came later.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Recommender systems are §3.5; see also §3.6.3 and §7.5.2. (The 1st edition numbers the recommender section 2.5.7.)
Y. Koren, R. Bell and C. Volinsky, “Matrix factorization techniques for recommender systems,” Computer 42, no. 8 (2009): 30–37, doi:10.1109/MC.2009.263.
J. Bennett and S. Lanning, “The Netflix Prize,” Proceedings of KDD Cup and Workshop 2007, cs.uic.edu.
S. Funk (B. Webb), “Netflix Update: Try This at Home,” 11 December 2006, sifter.org.
M. Udell, C. Horn, R. Zadeh and S. Boyd, “Generalized low rank models,” Foundations and Trends in Machine Learning 9, no. 1 (2016): 1–118, doi:10.1561/2200000055.
A. Narayanan and V. Shmatikov, “Robust de-anonymization of large sparse datasets,” 2008 IEEE Symposium on Security and Privacy: 111–125, doi:10.1109/SP.2008.33.
D. Goldberg, D. Nichols, B. M. Oki and D. Terry, “Using collaborative filtering to weave an information tapestry,” Communications of the ACM 35, no. 12 (1992): 61–70, doi:10.1145/138859.138867.
The fact packet behind this page: research/toy-12.6-3.4-facts.md.

Peek at the code

The whole recommender, in 75 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The bench calls nudge one rating at a time, the same nudges as round, so you can watch them. You don't need it to play.

Show the code
// mf.js · matrix factorization: the code Toy 3.4 runs to fill in a
// ratings grid, as the page shows it.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: every cat and every toy gets K hidden numbers (its
// tastes). A guess for cat c and toy t is the dot product of the two
// lists: multiply them number by number and add up. Training looks at
// the ratings we have, one at a time, and nudges the cat's numbers and
// the toy's numbers so that the guess moves toward the real rating
// (stochastic gradient descent, with a small leash toward zero).
// Blanks are never used in training; they only get guesses.
//
// Philosophical: nobody tells the toy what the hidden numbers mean.
// They're whatever lets the ratings we have be rebuilt from very few
// numbers, and that turns out to be enough to say something about the
// ratings we don't have.

export const K = 2;          // hidden numbers per cat and per toy
export const STEP = 0.03;    // learning rate: how big each nudge is
export const LEASH = 0.05;   // regularization: a pull toward zero

/** A guess: the dot product of a cat's tastes and a toy's. */
export function guess(cat, toy) {
  let s = 0;
  for (let i = 0; i < cat.length; i++) s += cat[i] * toy[i];
  return s;
}

/** Small random starting tastes, all between 0.1 and 1. */
export function start(nCats, nToys, rand) {
  const one = () => Array.from({ length: K }, () => 0.1 + 0.9 * rand());
  return {
    cats: Array.from({ length: nCats }, one),
    toys: Array.from({ length: nToys }, one),
  };
}

/** One nudge from one rating {c, t, r}. Returns the miss before it. */
export function nudge(m, { c, t, r }) {
  const cat = m.cats[c], toy = m.toys[t];
  const miss = r - guess(cat, toy);
  for (let i = 0; i < K; i++) {
    const a = cat[i], b = toy[i];          // both move from the old
    cat[i] += STEP * (miss * b - LEASH * a);
    toy[i] += STEP * (miss * a - LEASH * b);
  }
  return miss;
}

/** One round: every known rating once, in a shuffled order. */
export function round(m, ratings, rand) {
  const order = ratings.map((_, k) => k);
  for (let k = order.length - 1; k > 0; k--) {
    const j = Math.floor(rand() * (k + 1));
    [order[k], order[j]] = [order[j], order[k]];
  }
  for (const k of order) nudge(m, ratings[k]);
}

/** The typical miss over some ratings: the root mean square. */
export function typicalMiss(m, ratings) {
  let s = 0;
  for (const x of ratings) {
    s += (x.r - guess(m.cats[x.c], m.toys[x.t])) ** 2;
  }
  return Math.sqrt(s / ratings.length);
}

/** Turn every cat's and toy's tastes by the same angle (degrees). */
export function turn(m, degrees) {
  const a = (degrees * Math.PI) / 180;
  const co = Math.cos(a), si = Math.sin(a);
  const spin = ([x, y]) => [co * x - si * y, si * x + co * y];
  return { cats: m.cats.map(spin), toys: m.toys.map(spin) };
}

Fig. 4. mf.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2006 to 2009

A million dollars for ten percent.

On October 2, 2006, Netflix offered $1,000,000 to anyone who could predict its customers' movie ratings 10% better than its own system, Cinematch, measured by the root mean square miss. It released over 100 million ratings from more than 480,000 anonymous subscribers on nearly 18,000 movies. That December a programmer writing as Simon Funk posted “Try This at Home,” explaining how he'd tied for third place: give every movie and every viewer a list of hidden numbers and nudge them, one rating at a time. Koren, Bell and Volinsky later credited him with popularizing that way of training.

The prize was awarded on September 21, 2009, to BellKor's Pragmatic Chaos, three teams merged into one. On the secret test set it tied The Ensemble at 0.8567 to four decimal places, and it won under the rules because its entry arrived about 20 minutes earlier. Netflix said in 2012 that it put two earlier pieces into service, matrix factorization and restricted Boltzmann machines, but not the final blend of hundreds of methods: the extra accuracy “did not seem to justify the engineering effort.” And the anonymous data proved less anonymous than hoped: researchers showed that knowing a few of someone's ratings and roughly when they were made could single out that person's record, and matched some records to public movie reviews.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/recommend/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 3 · Machine Learning with Shallow Neural Networks

3.1
Four Ways to Draw a Line
3.2
More Than Two Kinds
3.3
Squeeze and Rebuild
3.4
Recommend Me a Toy
you're here
3.5
Words Near Words

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Recommend Me a Toy · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/recommend/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.4, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/recommend (MIT).

## The learner's goal

Guess which toys each cat will like from the ratings it already gave, then check the guesses against ratings we hid. Six cats rated six toys from 1 to 5 paws (synthetic ratings, made up by the lab from two hidden tastes plus a little randomness); a matrix factorization with 2 hidden numbers per cat and per toy fills in the blanks. The challenge asks for three finds: beat the yardstick (a model the learner trained must miss the 6 sealed ratings by less than each toy's average does, 1.20 paws), turn the tastes at least 90 degrees on a trained model and see no guess change, and warm up Nova (at least 2 ratings from the learner, trained, and a toy she hasn't rated guessed 4 paws or more).

## How to help

- Ask before telling. "What do you think Mochi will give the feather, and why?" works better than an explanation.
- The finds check themselves. "Beat the yardstick" needs the learner to press Train themselves before opening the envelope; a model the tour trained doesn't count.
- If the yardstick isn't beaten, look at the rounds: with 300 rounds, 187 of 200 starts beat it; with 10 rounds, only 29. New start tries another random start.
- For Nova, giving two toys 4 or 5 paws usually produces a 4-paw guess somewhere else (the feather and the laser at 5 is a near miss: the mouse comes out just under 4, and the grid prints it with two decimals so it can't pass for 4.0). Let the learner decide what kind of kitten Nova is. With no overall average in this model, a kitten who loves two different kinds of toy gets high guesses nearly everywhere; that's worth noticing.
- Don't let the learner name the hidden numbers as "chasing" and "hiding" as if the model knew: turning both sets together changes every number and no guess. People can name directions after looking; the model never does.
- Use their words: hidden numbers, guess, nudge, round, practice miss, envelope, yardstick. The textbook words are latent factors, predicted rating (a dot product), stochastic gradient descent step, epoch, training RMSE, held-out test set, baseline.

## What the toy shows

Which toy will this cat like? Fill in the blanks of a ratings grid from hidden tastes.

### The guided tour (what Siggy says, step by step)

1. **Six cats, six toys.** My friends and I rated six toys, from 1 paw (meh) to 5 paws (MINE). Some squares are blank: toys a cat never tried, plus one rating per cat I sealed in an envelope for later. Nova is new and hasn't rated anything. Can the ratings we have fill in the blanks?
   *Try it:* Press Train and watch guesses appear in the blank squares (in lighter italics, so you can tell them from real ratings).
2. **Two hidden numbers each.** Here's how it guesses. Every cat gets two hidden numbers, her tastes, and every toy gets two numbers too. To guess a rating, multiply the first numbers together, multiply the second numbers together, and add: that's called a dot product. Nobody chose these numbers. Training found them, so that the ratings we have come out about right.
   *Try it:* Tap any square in the grid to see its sum. Try Mochi's box, then Luna's laser.
3. **Learning by nudges.** Training is one rating at a time. I take a real rating, compare it with the current guess, and nudge that cat's two numbers and that toy's two numbers so the guess moves toward the real rating. A round is every real rating once, in a shuffled order. The blanks and the envelope are never used.
   *Try it:* Press Step to watch one nudge: the line under the grid says the guess before and after. Then press Train and watch the practice miss (Fig. 3) fall.
4. **The sealed envelope.** Getting the ratings we trained on right is the easy part. The real test is ratings the training never saw. That's why I sealed six away, one per cat. To beat, there's a simple yardstick: guess each toy's average rating. It misses the sealed ratings by 1.20 paws, typically.
   *Try it:* Press Train, then Open the envelope. Do the guesses beat the yardstick?
5. **What do the numbers mean?** Look at the tastes map: my laser-loving friends sit on one side, the box lovers on another. So is my first number "how much I love chasing"? Turn the whole map. Every cat and every toy turns together, the numbers all change, and not one guess changes, because turning both arrows together never changes their dot product. The numbers have no fixed meaning. People can name a direction after looking; the toy never does.
   *Try it:* Drag Turn the tastes. Watch my two numbers change, and the biggest change in any guess.
6. **A new kitten.** Nova hasn't rated anything, so no nudge ever touches her numbers. Her guesses come from her random start and nothing else. Over 200 different starts they ran anywhere from below 0 paws to about 3, and they say nothing about her. This is the cold start problem: a recommender like this one knows nothing about a newcomer until they rate something.
   *Try it:* Give Nova a rating or two with the menus in her row (you decide what kind of kitten she is), then press Train again. Do her other guesses start to make sense?
7. **Your turn.** Three things to find. Beat the yardstick: train a model yourself, open the envelope, and miss the sealed ratings by less than the toy averages do. Turn the tastes at least 90 degrees on a trained model and see that every guess stays the same. And warm up Nova: give her at least two ratings, train, and find a toy she hasn't rated with a guess of 4 paws or more.
   *Try it:* The tracker under the grid ticks each one. Fewer rounds of practice make the first one harder.

### The world

Cats (rows): Siggy, Mochi, Pepper, Biscuit, Luna, Tofu, and Nova, a new kitten with no ratings. Toys (columns): feather (a feather wand), laser (a laser dot), mouse (a catnip mouse), box (a cardboard box), bag (a paper bag), tunnel (a crinkle tunnel).

The grid as the page shows it, paws 1 to 5 ("sealed" ratings are in the envelope, shown when the learner opens it; "never tried" squares have no rating at all, only a guess):
- Siggy: feather 4, laser sealed (5), mouse 3, box never tried, bag 2, tunnel 3
- Mochi: feather never tried, laser 1, mouse 3, box sealed (4), bag 4, tunnel 4
- Pepper: feather 4, laser 4, mouse sealed (4), box 3, bag 3, tunnel never tried
- Biscuit: feather 1, laser never tried, mouse 2, box 3, bag 3, tunnel sealed (3)
- Luna: feather sealed (4), laser 5, mouse 3, box 1, bag never tried, tunnel 2
- Tofu: feather 3, laser 2, mouse never tried, box 5, bag sealed (4), tunnel 4

Training uses 24 ratings (4 per cat, 4 per toy). Sealed in the envelope: Siggy's laser, Mochi's box, Pepper's mouse, Biscuit's tunnel, Luna's feather, Tofu's bag. Never tried: Siggy's box, Mochi's feather, Pepper's tunnel, Biscuit's laser, Luna's bag, Tofu's mouse.

Controls: Train (all rounds, animated; Pause, Keep going), Step (one rating's nudge), Open the envelope, New start (new random starting numbers), Rounds (10, 20, 50, 100, 300, 1000; default 300), Turn the tastes (−180° to 180°), menus in Nova's row (none or 1 to 5 paws) and Clear Nova's ratings. Tapping a square shows its guess as a sum.

### What the glow means

Bold numbers in the grid are real ratings; lighter italic numbers are guesses; "?" is a sealed rating (opening the envelope shows it beside the guess). Shading is darker for higher numbers. Fig. 2 places each cat (dots) and toy (squares) by its two hidden numbers; the picked square's cat and toy are arrows. Fig. 3 is the practice miss per round, with the yardstick and the envelope's miss once opened. Siggy bleps at a new find and looks puzzled when the yardstick wins.

## The code the toy runs (exactly)

```js
// mf.js · matrix factorization: the code Toy 3.4 runs to fill in a
// ratings grid, as the page shows it.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: every cat and every toy gets K hidden numbers (its
// tastes). A guess for cat c and toy t is the dot product of the two
// lists: multiply them number by number and add up. Training looks at
// the ratings we have, one at a time, and nudges the cat's numbers and
// the toy's numbers so that the guess moves toward the real rating
// (stochastic gradient descent, with a small leash toward zero).
// Blanks are never used in training; they only get guesses.
//
// Philosophical: nobody tells the toy what the hidden numbers mean.
// They're whatever lets the ratings we have be rebuilt from very few
// numbers, and that turns out to be enough to say something about the
// ratings we don't have.

export const K = 2;          // hidden numbers per cat and per toy
export const STEP = 0.03;    // learning rate: how big each nudge is
export const LEASH = 0.05;   // regularization: a pull toward zero

/** A guess: the dot product of a cat's tastes and a toy's. */
export function guess(cat, toy) {
  let s = 0;
  for (let i = 0; i < cat.length; i++) s += cat[i] * toy[i];
  return s;
}

/** Small random starting tastes, all between 0.1 and 1. */
export function start(nCats, nToys, rand) {
  const one = () => Array.from({ length: K }, () => 0.1 + 0.9 * rand());
  return {
    cats: Array.from({ length: nCats }, one),
    toys: Array.from({ length: nToys }, one),
  };
}

/** One nudge from one rating {c, t, r}. Returns the miss before it. */
export function nudge(m, { c, t, r }) {
  const cat = m.cats[c], toy = m.toys[t];
  const miss = r - guess(cat, toy);
  for (let i = 0; i < K; i++) {
    const a = cat[i], b = toy[i];          // both move from the old
    cat[i] += STEP * (miss * b - LEASH * a);
    toy[i] += STEP * (miss * a - LEASH * b);
  }
  return miss;
}

/** One round: every known rating once, in a shuffled order. */
export function round(m, ratings, rand) {
  const order = ratings.map((_, k) => k);
  for (let k = order.length - 1; k > 0; k--) {
    const j = Math.floor(rand() * (k + 1));
    [order[k], order[j]] = [order[j], order[k]];
  }
  for (const k of order) nudge(m, ratings[k]);
}

/** The typical miss over some ratings: the root mean square. */
export function typicalMiss(m, ratings) {
  let s = 0;
  for (const x of ratings) {
    s += (x.r - guess(m.cats[x.c], m.toys[x.t])) ** 2;
  }
  return Math.sqrt(s / ratings.length);
}

/** Turn every cat's and toy's tastes by the same angle (degrees). */
export function turn(m, degrees) {
  const a = (degrees * Math.PI) / 180;
  const co = Math.cos(a), si = Math.sin(a);
  const spin = ([x, y]) => [co * x - si * y, si * x + co * y];
  return { cats: m.cats.map(spin), toys: m.toys.map(spin) };
}
```

## The science, briefly

- Guess: r̂ = p_c · q_t (K = 2). Training minimizes Σ_known (r − p·q)² + λ(‖p‖² + ‖q‖²) by SGD: e = r − p·q; p ← p + γ(e q − λ p), q ← q + γ(e p − λ q), both from the old values; γ = 0.03, λ = 0.05; starts uniform in [0.1, 1]. A round (epoch) is every known rating once, shuffled. This is Koren, Bell & Volinsky's (2009) basic model without biases.
- Held-out check: each toy's average training rating misses the sealed six by 1.20 (RMSE). With 300 rounds, 187/200 starts beat it (median 0.55); with 10 rounds, 29/200. Six ratings is a small test.
- Rotation: turning every p and q by the same angle (or any orthogonal map) leaves every dot product and the L2 penalty unchanged (Udell et al. 2016). Across 20 starts × 73 dial settings the biggest change in any guess was 1.8e-15.
- Cold start: Nova's numbers are never nudged without ratings, so her guesses come from her random start; across 200 starts they ranged from -0.37 to 3.08 paws. KBV 2009 name the cold start problem for "new products and users".
- History: Netflix Prize launched 2 Oct 2006 ($1M for 10% better RMSE than Cinematch); awarded 21 Sep 2009 to BellKor's Pragmatic Chaos, tied with The Ensemble at 0.8567 on the test set and first by about 20 minutes. Netflix deployed matrix factorization and RBMs from the 2007 Progress Prize, not the final blend. Simon Funk's Dec 2006 post popularized SGD for this (KBV's word). Don't say the winning algorithm went into production, or that the data was safely anonymized (Narayanan & Shmatikov 2008).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.5 Recommender Systems; see §3.6.3, §7.5.2).
- Koren, Bell & Volinsky 2009, IEEE Computer 42(8):30–37, doi:10.1109/MC.2009.263.
- Bennett & Lanning 2007, The Netflix Prize, KDD Cup and Workshop 2007.
- Funk 2006, Netflix Update: Try This at Home, https://sifter.org/~simon/journal/20061211.html
- Udell, Horn, Zadeh & Boyd 2016, Foundations and Trends in ML 9(1):1–118, doi:10.1561/2200000055.
- Narayanan & Shmatikov 2008, IEEE S&P, doi:10.1109/SP.2008.33.
- Goldberg et al. 1992, CACM 35(12):61–70, doi:10.1145/138859.138867.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.6-3.4-facts.md

