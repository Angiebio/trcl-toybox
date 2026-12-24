# Facts packet: Toys 1.2, 1.3 and 1.8 ("Siggy's Perceptron", "Why Bias?", "The XOR Heartbreak")

*v1.1 · 23 Dec 2026 (v1.1: section 8, what the outside reviews corrected) · v1.0 · 23 Dec 2026 · Flame Johnson (plane builder). This file holds sources, not copy. Every fact
below was checked against the source named, on 23 Dec 2026, unless its confidence line says
otherwise. The Rosenblatt and Mark I facts that Toy 1.1's packet already verified are cited there
(`research/toy-01-facts.md`, §3) and re-checked where marked.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**A1. Section titles and pages, Chapter 1** (Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1, read 23 Dec 2026):
1.2 Single Computational Layer: The Perceptron (p. 5); 1.2.1 Use of Bias (p. 8); 1.2.2 What
Objective Function Is the Perceptron Optimizing? (p. 8); 1.4 Multilayer Neural Networks (p. 13);
1.5 The Importance of Nonlinearity (p. 17); 1.5.1 Nonlinear Activations in Action (p. 18).
Chapter 3 has 3.2.1 Revisiting the Perceptron and 3.2.4 Logistic Regression.
- Confidence: high for titles and pages. I read the contents, not the chapter bodies (paywalled), so
  the pages say "Aggarwal §1.5 is about why a network needs a nonlinearity" (the title says so) and
  never claim which example he uses there.

**A2. His history line** (Preface, same PDF): "Rosenblatt's perceptron algorithm was seen as a
fundamental cornerstone of neural networks, which caused an initial period of euphoria — it was soon
followed by disappointment as the initial successes were somewhat limited." Confidence: high.

**A3. His Figure 1.5 is the Mark I** (Acknowledgments, same PDF): "The Smithsonian Institution made
the image of the Mark I perceptron (cf. Figure 1.5) available at no cost." Confidence: high.

---

## 2. The perceptron learning rule

**P1. The rule.** Show the machine one example. If it answers correctly, change nothing. If it
answers wrongly, add the example's features (times a step size) to the weights when the right answer
is positive, subtract them when it's negative; the bias moves the same way, as a weight on a constant
input of 1.
- Novikoff's statement of the error-correction procedure (Novikoff 1963, below, §II): the weight
  vector changes "if at all, only by the addition of one or another of the set" of (class-signed)
  input vectors; "the process of recursively readjusting the weights by the method known as 'error
  correction'". Weinberger's Cornell notes (CS4780, Lecture 3,
  https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote03.html): an update means
  "w becomes w + yx"; and on bias: "without the bias term, the hyperplane that w defines would always
  have to go through the origin", absorbed by "adding a constant dimension".
- Aggarwal's form, W ⇐ W + α(y − ŷ)X with y, ŷ ∈ {−1, +1}, is the same rule: (y − ŷ) is 0 when right
  and ±2 when wrong. (His §1.2; I know his notation from the 1st edition and common teaching use, not
  from reading the 2nd-ed page, so the page doesn't quote it.)
- Confidence: high for the rule (Novikoff, Weinberger, and our own tested code).
- **The toy's version:** `widgets/plane/perceptron.js`. Points are checked in a fixed order, round and
  round; a point exactly on the line counts as wrong (as in the proofs: Novikoff's condition is a
  strict inequality). Step size 0.5, and the line starts from a set place (not zero), so the step
  size does change the path. The tests replay it.

**P2. The convergence theorem (what it says, and its limits).** If some line puts every example
strictly on its own side, the error-correction procedure makes only a finite number of corrections,
from any starting weights, and stops changing.
- Primary: Albert B. J. Novikoff, *On Convergence Proofs for Perceptrons*, Technical Report, Stanford
  Research Institute, prepared for the Office of Naval Research under Contract Nonr 3438(00), January
  1963. DTIC AD0298258, https://apps.dtic.mil/sti/tr/pdf/AD0298258.pdf (read the archived copy,
  https://web.archive.org/web/2023/https://apps.dtic.mil/sti/tr/pdf/AD0298258.pdf). Its
  acknowledgment: "This report is substantially the same as a talk given at the Brooklyn Polytechnic
  Institute Symposium on Automata, in April 1962." (The proceedings version is usually cited as
  Novikoff, A. B. J. (1962), "On convergence proofs on perceptrons," *Proceedings of the Symposium on
  the Mathematical Theory of Automata*, Vol. 12, pp. 615–622, Polytechnic Institute of Brooklyn. I
  did not see the proceedings; the pages cite the 1963 report I read.)
- Quotes: "A short proof is given of the convergence (in a finite number of steps) of an algorithm for
  adjusting weights in a single-threshold device. The algorithm in question can be interpreted as the
  error-correction procedure introduced by Rosenblatt". In "the private language of perceptron
  workers": "a finite number of corrections will teach the perceptron to perform any given dichotomy
  of signals, if the dichotomy is within the capacity of the perceptron at all."
- The bound: from his inequalities (4) and (5), with a separating vector y of margin θ (every
  example has (w_i, y) > θ) and M the largest squared input length, the number of corrections n
  satisfies (θ²/‖y‖²) n² ≤ ‖v₀‖² + (2·0 + M) n when the threshold is 0 and v₀ = 0, so n ≤ M‖y‖²/θ²,
  the familiar (R/γ)² with R the largest input length and γ the margin. Weinberger states it as "at
  most 1/γ² mistakes" after scaling inputs to length ≤ 1.
- Who proved it first: Novikoff himself says the theorem "is among the first theorems proved by
  Rosenblatt and his collaborators. It also enjoys the peculiar distinction of being one of the most
  often re-proved results in the field." He credits H. D. Block's 1962 *Reviews of Modern Physics*
  paper for the precise mathematical statement, and notes that S. Agmon (1954) had studied similar
  correction procedures for linear inequalities.
  - Block, H. D. (1962). The perceptron: A model for brain functioning. I. *Reviews of Modern Physics*
    34(1), 123–135. DOI [10.1103/RevModPhys.34.123](https://doi.org/10.1103/RevModPhys.34.123)
    (Crossref metadata checked; text not read).
  - Agmon, S. (1954). The relaxation method for linear inequalities. *Canadian Journal of Mathematics*
    6, 382–392. DOI [10.4153/CJM-1954-037-2](https://doi.org/10.4153/CJM-1954-037-2) (metadata).
- Confidence: high (primary read, quotes checked).
- **Commonly misstated:**
  1. "Rosenblatt's 1958 paper proved the perceptron converges." The 1958 *Psychological Review*
     paper is a theory-of-the-brain paper (Toy 1.1 packet, F3.1); the convergence proofs are
     1960–62 (Rosenblatt's group, Block, Novikoff).
  2. "Novikoff proved it first." He says plainly it was one of the first theorems of Rosenblatt's
     group and that his contribution is a short, transparent proof.
  3. "It finds the best line." It stops at the first line that gets every example right; nothing in
     the rule prefers a line with a wide gap (that's the support vector machine, Toy 3.1).
  4. "It converges quickly." The bound grows as the gap (margin) shrinks; a narrow gap can mean many
     corrections. The toy shows this live ("Squeeze the gap").

**P3. When no line can split the data, the perceptron never settles.** If no line puts every
example on its own side, then whatever the weights, some example is wrong, so every full pass
through the examples makes at least one correction: the weights keep changing forever.
- This follows in one line from the rule (P1). Weinberger's Cornell notes: "(If the data is not
  linearly separable, it will loop forever.)" Confidence: high.
- **It wanders but doesn't run away:** the weights stay bounded. Block, H. D., & Levin, S. A. (1970).
  On the boundedness of an iterative procedure for solving a system of linear inequalities.
  *Proceedings of the American Mathematical Society* 26(2), 229–235. DOI
  [10.1090/S0002-9939-1970-0265383-5](https://doi.org/10.1090/S0002-9939-1970-0265383-5). The title
  says it; I could not get past the AMS bot check to read the text, and a search summary credits
  Efron (1964) with an earlier proof and Minsky and Papert with an argument for the same theorem.
  Confidence: medium (title and metadata only). The page may say "its numbers stay bounded"
  with this citation; the toy's own tests check it for the toy's data (10,000 passes).
- **Commonly misstated:** "it diverges" or "the weights blow up" on non-separable data (they don't;
  the line cycles). Also, "never settles" is about the plain rule; variants such as the pocket
  algorithm or averaging do settle on a good line, and the page doesn't claim otherwise.

**P4. Exact checks the toys run.** "No line can do it" and "the best any line can do is k" are
computed, not guessed (`widgets/plane/lines.js`): an optimal line can be slid to touch one point and
turned to touch a second without changing any other point's side, so trying every line through two
points, with the points on it split by a small tilt, finds the true minimum. The tests check the
checker: its witness line really makes the claimed count, and 4,000 random lines per random point
set never beat it. Confidence: high (our own math, tested).

---

## 3. Bias (Toy 1.3)

**B1. Without a bias, the line must pass through the origin.** w₁x₁ + w₂x₂ = 0 holds at (0, 0) for
every w, so the boundary always passes through the origin; the bias b moves it off. Weinberger
(above): "without the bias term, the hyperplane that w defines would always have to go through the
origin". Aggarwal's section on this is §1.2.1 "Use of Bias" (A1; body not read). Confidence: high.

**B2. The bias is a weight on an input that's always 1.** The same notes absorb it "by adding a
constant dimension". The old name for it is the threshold: a unit fires when its weighted sum
exceeds θ, which is w·x − θ > 0, so b = −θ. McCulloch and Pitts' units fired when "a certain fixed
number of synapses" were excited (Toy 1.1 packet, F2.2), a threshold; Novikoff's θ is "a threshold
which must be exceeded for the response of the perceptron to be correct". Confidence: high.

**B3. When the pin hurts.** A pinned line can split the data only if, seen from the origin, all of
one class lies within a half-turn that the other class stays out of. Data whose natural split runs
away from the origin needs the bias; data whose split runs through it doesn't. (Geometry; the toy's
`bestPinned` computes the best a pinned line can do and the tests check it like P4.) Confidence:
high.

---

## 4. XOR and the hidden layer (Toy 1.8)

**X1. XOR is not linearly separable.** Label (0,1) and (1,0) as 1, (0,0) and (1,1) as 0. A line
w₁x₁ + w₂x₂ + b would need b ≤ 0, w₂ + b > 0, w₁ + b > 0 and w₁ + w₂ + b ≤ 0. Adding the middle two
gives w₁ + w₂ + 2b > 0, so w₁ + w₂ + b > −b ≥ 0, a contradiction. (Standard; our proof; the toy's
`bestLine` confirms the best line misses one corner group.) Confidence: high.

**X2. A hidden layer with a nonlinearity solves it; the classic statement.** Rumelhart, D. E.,
Hinton, G. E., & Williams, R. J. (1986). Learning internal representations by error propagation. In
D. E. Rumelhart & J. L. McClelland (Eds.), *Parallel Distributed Processing: Explorations in the
Microstructure of Cognition*, Vol. 1 (pp. 318–362). MIT Press. Volume DOI
[10.7551/mitpress/5236.001.0001](https://doi.org/10.7551/mitpress/5236.001.0001). Read in the copy at
https://cs.uwaterloo.ca/~y328yu/classics/bp.pdf.
- Quotes: "A classic example of this case is the exclusive-or (XOR) problem … This problem and many
  others like it cannot be performed by networks without hidden units with which to create their own
  internal representations of the input patterns." "It is useful to begin with the exclusive-or
  problem since it is the classic problem requiring hidden units". "We have taught the system to
  solve the XOR problem hundreds of times. … In only two cases has the system encountered a local
  minimum and thus been unable to solve the problem. Both cases involved the two hidden units version
  of the problem".
- And on Minsky and Papert: "as Minsky and Papert also pointed out, if there is a layer of simple
  perceptron-like hidden units … there is always a recoding (i.e., an internal representation) of the
  input patterns in the hidden units in which the similarity of the patterns among the hidden units
  can support any required mapping".
- Confidence: high.
- The companion *Nature* letter is a different paper: Rumelhart, Hinton & Williams (1986), "Learning
  representations by back-propagating errors," *Nature* 323, 533–536, DOI
  [10.1038/323533a0](https://doi.org/10.1038/323533a0) (metadata checked). Cite the PDP chapter for
  XOR.

**X3. A hidden layer WITHOUT a nonlinearity is still one straight line.** If the hidden units pass
their totals straight through, the output's total is v·(Wx + b) + c = (vW)x + (v·b + c): one weight
per feature and one bias, the same as a single unit. Its boundary is a straight line, so it fails XOR
exactly as one line does.
- Rumelhart, Hinton & Williams (1986, same chapter): "hidden units with linear activation functions
  provide no advantage". Aggarwal §1.5's title, "The Importance of Nonlinearity", is the textbook
  pointer (body not read). Confidence: high (the algebra, and the quote).
- **The toy's evidence:** with the bend off, training on the toy's 12 points settles on a log loss of
  about 0.693, essentially ln 2 (0.6931), the loss of answering 0.5 for everything: a shrug. Tests
  check it, and check that the "no bend" network equals a single line numerically.

**X4. Small networks can get stuck.** With two hidden units, gradient descent sometimes lands in a
local minimum (RHW's "two cases", X2). In our toy (12 points, weights started uniformly in −1…1, step
size 1, up to 6,000 steps) the counts are computed at build time and printed by the page; when I
wrote this, 59 of 200 starts with two hidden units didn't solve it, 5 of 200 with three, 0 of 200
with four. Our setup differs from RHW's, so the page doesn't compare the rates. Confidence: high
(computed; the page prints the live numbers).

**X5. XOR is the two-input case of parity.** XOR is 1 when an odd number of its inputs are on; parity
generalizes that to many inputs. (Definition.) This links XOR to what Minsky and Papert analyzed.

---

## 5. Minsky and Papert's *Perceptrons* (1969), for 1.8's history drawer

**M1. The book.** Marvin Minsky and Seymour Papert, *Perceptrons: An Introduction to Computational
Geometry*, MIT Press, 1969; expanded edition 1988 (new prologue and epilogue); reissued 2017 with a
foreword by Léon Bottou (ISBN 9780262534772).
- Bottou's foreword (2017, http://leon.bottou.org/publications/pdf/perceptrons-2017.pdf): "Minsky and
  Papert's analysis focuses on characterizing the computational abilities of perceptrons for specific
  tasks, such as parity or connectedness, whose geometrical interpretation helps in both establishing
  the proofs and appreciating their consequences." And: "when Minsky and Papert prove that no
  finite-order perceptron can represent the connectedness predicate (§5.2)". Confidence: high.

**M2. Their doubt about many-layered machines was a judgment, not a proof.** Quote (1969 text,
Chapter 13, pp. 231–232 of the expanded edition): "There is no reason to suppose that any of these
virtues carry over to the many-layered version. Nevertheless, we consider it to be an important
research problem to elucidate (or reject) our intuitive judgment that the extension is sterile."
- Source: Quote Investigator, "Our Intuitive Judgment That the Extension Is Sterile" (24 Jul 2026),
  https://quoteinvestigator.com/2026/07/24/perceptron-sterile/, which says it checked scans of the
  book. Confidence: medium-high (careful secondary, not my own reading of the book).
- They knew a layer of hidden units could recode a problem like XOR (RHW's sentence, X2).

**M3. What happened next, and the argument about it.**
- Bottou (2017): "Following the publication of the book, research on perceptron-style learning
  machines remained unfashionable until the mid-1980s. Funding was no longer forthcoming." The revival
  came "in the mid-1980s with the work of the PDP Research Group and the early successes of the
  multilayer perceptron back-propagation algorithm."
- Minsky and Papert's own answer (1988 Prologue, quoted by Bottou): "progress had already come to a
  virtual halt because of the lack of adequate basic theories."
- Olazaran, M. (1996). A sociological study of the official history of the perceptrons controversy.
  *Social Studies of Science* 26(3), 611–659. DOI
  [10.1177/030631296026003005](https://doi.org/10.1177/030631296026003005). Abstract (via OpenAlex):
  Minsky and Papert's proofs "were interpreted as showing that further progress in neural nets was not
  possible"; "this official interpretation of the debate was a result of the emergence,
  institutionalization and (importantly) legitimation of the symbolic AI approach"; and the 1980s
  revival brought a "subsequent rewriting of the official history of the debate."
- Mitchell (2019), as quoted by Quote Investigator: "The limitations Minsky and Papert proved for
  simple perceptrons were already known to people working in this area." Confidence: medium.
- Confidence for the drawer's framing ("historians still argue how much the book itself caused the
  slump"): high, on Olazaran and Bottou.

**Commonly misstated (Minsky and Papert):**
1. "Minsky and Papert proved neural networks can't do XOR." They analyzed single-layer perceptrons
   (and orders of locality) on tasks like parity and connectedness; a hidden layer can do XOR, and
   they said so.
2. "They proved multilayer networks are useless." Their pessimism about many layers was, in their
   words, an "intuitive judgment".
3. "The book single-handedly caused the AI winter." Funding and fashion did turn away (Bottou), but
   how much the book caused it is argued (Olazaran; Minsky and Papert 1988). Even good course notes
   repeat the simple version (Weinberger's notes tie the perceptron's limits to the "A.I. Winter").
4. "XOR was Minsky and Papert's discovery." That XOR can't be split by one line is elementary and
   was known; their contribution was a careful theory of what perceptrons can compute.

---

## 6. The Mark I Perceptron (1.2's history drawer)

Re-checked 23 Dec 2026 against the Smithsonian's own record through its Open Access API
(edanmdm:nmah_334414; the web page sits behind a bot check). Title "Electronic Neural Network, Mark I
Perceptron", ID 1987.0819.01.
- "By the following year, he and colleagues had constructed this device, the Mark I Perceptron, an
  electronic embodiment of the idea. The machine was created at the Cornell Aeronautical Laboratory in
  Buffalo, New York, with funding from the Office of Naval Research and the Rome Air Development
  Center." "Right of these is the array of potentiometers that comprises the A unit." "The Mark I
  Perceptron came to the Smithsonian in 1967 from Cornell University as a transfer from the Office of
  Naval Research." Location: "Currently not on view". Confidence: high.
- From Toy 1.1's packet, F3.5–F3.7 (the 1960 operators' manual, high): an eye of "Four hundred
  photoresistors … mounted in a 20 x 20 array in the film plane of a modified view camera"; weights as
  potentiometers turned by small D.C. motors: "The positions taken by the wipers of the potentiometers
  of all the 512 A-units constitute the memory of the perceptron. The memory is only able to change
  slowly, the potentiometer shafts turning approximately one-sixteenth of a revolution per minute at
  the full feedback voltage of 50 volts." During a reset, operators wait until "the small D.C. motors
  of the A-units become inaudible".
- The 1958 public demonstration ran on an IBM 704, not the Mark I (F3.2, Cornell Chronicle 2019).
- Build dates conflict (F3.4): "date made 1958" (Smithsonian), "December 1958" start (Cornell
  Chronicle caption), manual February 1960, public demonstration 23 June 1960 (Nilsson, medium). The
  drawer says "built at the Cornell Aeronautical Laboratory around 1958 to 1960".
- **Commonly misstated:** the Mark I ran the 1958 demonstration (it didn't); "it learned to read" (the
  sources here say it sorted patterns of light on its 20 × 20 eye; no reading claim goes on the page).

---

## 7. For the pages: safe sentences

- "If some straight line can split your points, the perceptron is guaranteed to find one after a
  limited number of mistakes (the convergence theorem, proved several times around 1960 to 1962;
  Novikoff 1962/63)."
- "The narrower the gap between the two kinds, the more mistakes it may need."
- "If no line can split them, it never settles: every round finds at least one mistake to learn
  from."
- "Without a bias, the line must pass through the origin."
- "No single line can split XOR. A hidden layer with a bend can. A hidden layer without a bend is
  still one straight line in disguise."
- "With only two hidden units, training sometimes gets stuck." (counts printed live by the page)

## Could not verify (kept off the pages)

- The text of Block & Levin (1970) and of Block (1962): metadata only.
- Novikoff's 1962 proceedings version (pages 615–622 as usually cited).
- Aggarwal's chapter bodies: which example §1.5 uses; his exact wording in §1.2.1.
- The exact page in *Perceptrons* where XOR or parity of two inputs is discussed.
- Efron (1964) boundedness report.
- What patterns the Mark I was trained on in its 1960 demonstrations (letters, shapes): not checked.

---

## 8. Corrections and additions after the outside reviews (v1.1)

Reviews: `reviews/{perceptron,bias,xor}-v1/` (GPT, Gemini, two naive readers). Each item below
is now true on the pages and checked by a test or computed at build time.

- **A nudge's promise.** A nudge moves the missed point's own score toward the right side, by
  rate × (‖x‖² + 1) > 0. It doesn't promise to fix that point in one go, or to leave others alone:
  on Toy 1.2's starting map, some nudges leave the point still wrong and some raise the total
  mistakes. ("A wrong toy always pulls the line toward itself" was wrong: the line can overshoot.)
- **Ties and the (y − ŷ) form.** The toy counts a score of exactly 0 as a mistake for either class
  and nudges. With ŷ ∈ {−1, +1}, (y − ŷ) is 0 or ±2 away from ties; many write-ups pick a side at
  0, so a tie gets no nudge. Doubling the step traces the same lines only from a zero start.
- **Novikoff's γ** is the margin in the augmented space (bias as a constant input), not the street
  on the map; the feature-space margin bounds it from above (γ_aug ≤ γ_map), so a narrow street
  forces a small γ. On the map, the best line's margin is half the widest street.
- **The widest street** = the distance between the two classes' convex hulls (rubber bands); 0 when
  they touch or overlap. `lines.js widestGap`, tested against 20,000 directions per random set.
  Rubber-band picture of separability: Boyd & Vandenberghe, *Convex Optimization*, §8.6 (cited by
  GPT; standard).
- **Squeeze.** Toy 1.2's squeeze now measures the street (halve it), and the nudge count is the
  observation: of 217 single-toy placements that halve the street, all 217 needed more nudges than
  the starting map's 31 (`tests/perceptron.test.js` asserts > 90%). More nudges can also come from
  arrangements that don't narrow the street (GPT's (0.85, 0.36) example), which is why the
  challenge no longer counts nudges.
- **Toy 1.2's start** is the same line with 3× the pulls, (0, 3, −1.5), so no nudge on the starting
  map throws the line off the map (was 7 of 14); 31 nudges, about 12 rounds. The not-toy at
  (0.30, 0.50) moved to (0.30, 0.56) so no starting point sits exactly on the first line.
- **Toy 1.3's rule** is "toys wiggle more than halfway" (every not-toy wiggles a little, up to 0.44).
  Why no line through the corner beats 3 wrong: in order of direction from the corner the first
  nine things run toy, not-toy, toy three times; one cut can't get any run fully right (GPT's
  flashlight argument; page Fig. 3; tested for every cut).
- **Toy 1.3's fix** is the bias letting the line slide as well as turn; training then finds pulls
  and a bias together. (At the starting pulls no bias alone can work: one toy scores −0.668, one
  not-toy +0.002.)
- **XOR takes helpers AND a bend.** One tanh helper followed by a sigmoid is monotone in one linear
  score, so its border is straight (tested on 20 trained one-helper nets). The green lines are
  where each helper's answer crosses zero; they're not decision borders (GPT: at seed 7, (0.70,
  0.70) lies past a green line and still scores 0.554).
- **Why exactly 9 of 12.** Every grouping of one point per corner into three fours gives three
  little XORs, so every line misses at least 3; cutting off the vacuum's corner gets 9 (tested for
  all 216 groupings).
- **"Stuck" vs slow.** Of the 59 two-helper starts that miss 6,000 steps, start no. 177 solves at
  11,850; the other 58 still hadn't at 30,000 (computed 23 Dec 2026). The pages say "hadn't solved
  it within 6,000 steps", not "local minimum". Gemini's claim that standard XOR has no finite local
  minima (Hamey 1998) was not checked and isn't used.
- **RHW comparison.** They report two local-minimum cases in hundreds of runs, both with two hidden
  units; they don't report a failure-rate trend by width, so the page says only that in our runs
  wider networks missed the deadline less often.
- **Neuroscience.** Dropped "for decades XOR-like problems were thought to need several layers"
  (earlier single-neuron models existed: GPT cites a 1993 model, Gemini Mel 1992 and Poirazi 2003;
  not checked, so not cited). Kept: Beniaguev et al. 2021 (5–8 layer network to mimic a detailed
  single-neuron model) and Gidon et al. 2020, both from Toy 1.1's packet F6.2. Gemini's description
  of the dCaAP response as peaking at threshold and falling for stronger input was not checked
  here and isn't on the page.
- **1969–1986.** "Out of fashion and out of funding" softened to "fell away in mainstream AI ...
  though some of its researchers carried the ideas into other fields" (Bottou 2017: "Compelled to
  change fields, perceptron researchers applied their unfashionable ideas wherever they went").
- **McCulloch–Pitts.** The threshold sentence now includes the inhibitory veto and "no learning
  rule" (F2.2 of Toy 1.1's packet).
