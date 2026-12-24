# Toys 2.5, 4.2 and 4.5 facts packet: "Check Your Homework", "The Fading Signal", "Skip the Queue"

*v1.1 · 24 Dec 2026 · fact desk (Flame). v1.1: F6.7b, where the Identity Mappings paper put the activation, and its "ReLU before addition" result (for Toy 4.5's "How this toy simplifies").*

This file holds sources, not copy. Every fact below was checked against the source named, on 23 Dec 2026,
unless its confidence line says otherwise. Quotes are exact as read. Where I read a scan, a page image or an OCR
text layer, the confidence line says so. Where a PDF text layer dropped superscripts or primes, I restored them
from the page image and say so. Ligatures (ﬁ, ﬂ) are written out as plain letters.

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (or only as OCR).
**Low / unverified**: widely repeated, but I could not check it. Those are collected at the end.

**Which toy uses what.** Toy 2.5 (gradient checking, finite differences, floating point): sections 1 (F1.1,
F1.3), 2, 3, 4, 7 (F7.4–F7.5). Toy 4.2 (the fading signal): sections 1 (F1.1, F1.2, F1.4), 5, 7 (F7.1–F7.3).
Toy 4.5 (skip connections): sections 1 (F1.1, F1.5), 6, 7 (F7.3). History drawers: section 4, F5.2–F5.3, F6.4,
F6.9, and the stories at the end.

**The four things most likely to trip the copy** (details in "Commonly misstated"): (1) Aggarwal's vanishing-
gradient section is **§4.3.2**, not §4.3.1. (2) The ResNet paper itself says vanishing gradients were "largely
addressed" by initialization and normalization, and that its degradation problem is "unlikely to be caused by
vanishing gradients". (3) The "+1" does not guarantee anything for a single example; He et al.'s own argument is
about a mini-batch. (4) Bigger sigmoid weights do not rescue the signal in general; Hochreiter & Schmidhuber:
"the use of larger initial weights will not help".

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

Bibliographic record as in `toy-01-facts.md` F1.1 (Springer Cham 2023, DOI
[10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0)). 1st ed.: Springer 2018, DOI
[10.1007/978-3-319-94463-0](https://doi.org/10.1007/978-3-319-94463-0).

**F1.1 Where the three toys live (2nd-ed numbering, corrected).** Section numbers, titles and start pages from
Springer's free front-matter PDF, which prints the full contents:
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 . Chapter 4 is "Deep Learning: Principles and
Training Algorithms", pp. 119–163 ([DOI …_4](https://doi.org/10.1007/978-3-031-29642-0_4)).

| Toy | Section (title as printed) | Starts p. |
|---|---|---|
| 2.5 | 2.6.3 Checking the Correctness of Gradient Computation | 60 |
| (2.5, optional) | 2.7.3 Initialization | 66 |
| — | 4.3 Why Is Training Deep Networks Hard? | 122 |
| — | 4.3.1 Geometric Understanding of the Effect of Gradient Ratios | 122 |
| **4.2** | **4.3.2 The Vanishing and Exploding Gradient Problems** | **124** |
| — | 4.3.3 Cliffs and Valleys | 126 |
| — | 4.3.4 Convergence Problems with Depth | 127 |
| — | 4.3.5 Local Minima | 127 |
| (4.2/4.5) | 4.4 Depth-Friendly Neural Architectures | 129 |
| 4.2 (ReLU as partial fix) | 4.4.1 Activation Function Choice | 129 |
| 4.2 (dead units) | 4.4.2 Dying Neurons and "Brain Damage" | 130 |
| | 4.4.2.1 Leaky ReLU | 130 |
| | 4.4.2.2 Maxout Networks | 131 |
| **4.5** | **4.4.3 Using Skip Connections** | **131** |
| 4.2 (initialization) | 4.5.1 Importance of Preprocessing and Initialization | 132 |
| 4.2 (exploding fix) | 4.5.6 Gradient Clipping | 139 |
| (4.5, optional) | 4.8 Batch Normalization | 150 |
| (4.2, recurrent) | 8.3 The Challenges of Training Recurrent Networks | 278 |
| (4.2, history) | 8.5 Long Short-Term Memory (LSTM) | 285 |
| (4.5, read more) | 9.4.5 ResNet | 335 |
| (4.5, read more) | 9.4.7 The Effects of Depth | 339 |

- Confidence: high for numbers, titles, pages.
- **Registry correction:** fading = **§4.3.2** (p. 124), not §4.3.1. §4.3.1 is about gradient ratios as a
  geometric picture (long thin valleys; already used by toy 2.6 in `toy-2.3-2.4-2.6-facts.md`). Skip connections
  = **§4.4.3** (p. 131): the registry is right. §4.4 has exactly three subsections (4.4.1–4.4.3); §4.3 has five
  (4.3.1–4.3.5). The other skip-connection home is §9.4.5 "ResNet" (p. 335) in the CNN chapter. There is no
  section titled "residual" anywhere in the contents; the only other "skip" title is 3.6.2 "Neural Embedding
  with Skip-Gram Model" (p. 103), which is about word embeddings, not skip connections.

**F1.2 Chapter 4's opening (pp. 119–120, Springer's free two-page preview,
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_4 ).**
- Epigraph: "I hated every minute of training, but I said, `Don't quit. Suffer now and live the rest of your
  life as a champion.'" –Muhammad Ali
- §4.1: "One key point is that the backpropagation algorithm is rather unstable to minor changes in the
  algorithmic setting, such as the initialization point used by the approach. This instability is particularly
  significant when one is working with very deep networks."
- Chapter organization: "The common challenges of training deep networks are presented in section 4.3. Simple
  solutions based on neural architectures are presented in section 4.4."
- Confidence: high. The preview stops on p. 120, before §4.3.2.

**F1.3 Aggarwal's gradient check, in his own 1st-edition slides (Toy 2.5).** Source: Aggarwal's lecture slides
for the 1st edition, chapter 3, slide group headed "Chapter 3, Section 3.3", linked from his book page
http://www.charuaggarwal.net/neural.htm ; PDF http://www.charuaggarwal.net/Chap3slides.pdf (slides 33–34). His
page says the slides are "currently only for the first edition in large part." Read on rendered slide images
(the text layer drops ε, ρ, ≈ and ∂).
- Slide "How to Check Correctness of Backpropagation": "Consider a particular weight w of a randomly selected
  edge in the network." "Let L(w) be the current value of the loss." "The weight of this edge is perturbed by
  adding a small amount ε > 0 to it." "Estimate of derivative: ∂L(w)/∂w ≈ [L(w + ε) − L(w)]/ε (12)". "When the
  partial derivatives do not match closely enough, it might be indicative of an incorrectness in
  implementation."
- Slide "What Does "Closely Enough" Mean?": "Algorithm-determined derivative is G_e and the approximate
  derivative is G_a." "ρ = |G_e − G_a| / |G_e + G_a| (13)". "The ratio should be less than 10^−6." "If ReLU is
  used, the ratio should be less than 10^−3." "Should perform the checks for a sample of the weights a few
  times during training."
- So, in the 1st-ed teaching material: **one-sided (forward) difference**, ratio ρ with |G_e + G_a| in the
  denominator (the sum inside one absolute value, not |G_e| + |G_a|), threshold 10^−6, looser 10^−3 "If ReLU is
  used". Your recollection of the formula and thresholds is right for the 1st ed.; the looser threshold is tied
  to ReLU specifically on the slide (hinge is not mentioned).
- Confidence: high for the slide wording (1st ed.). **Not verified for the 2nd ed.:** I could not read the body
  of 2nd-ed §2.6.3 (p. 60); Springer's preview stops at p. 30 and Google Books was unavailable. Copy that names
  ρ, 10^−6 or 10^−3 should say "Aggarwal's teaching slides" or "Aggarwal (1st ed.)", not cite 2nd-ed §2.6.3 for
  them.
- Per-toy note (2.5): the toy can use a centered difference (CS231n, Baydin; F2.1, F2.4) and still honour
  Aggarwal by showing his ratio. If the toy shows both conventions, label them: Aggarwal's ρ (sum in the
  denominator) vs CS231n's relative error (max in the denominator). They are not the same number, and the
  thresholds belong to their own formula. A small wrinkle in Aggarwal's form: if G_e = −G_a the denominator is
  zero; CS231n's form avoids that (F2.2).

**F1.4 Aggarwal on vanishing and exploding gradients, 1st-ed slides (Toy 4.2).** Same PDF, slide group "Chapter
3, Section 3.4" (slides around 50–58), read on rendered images for the formulas.
- "The weights/activation derivatives in different layers affect the backpropagated gradient in a
  multiplicative way." "With increasing depth this effect is magnified." "The partial derivatives can either
  increase or decrease with depth."
- His example is the toy's exact picture: "Neural network with one node per layer." "Backpropagated partial
  derivative get multiplied by weights and activation function derivatives." "Unless the values are exactly
  one, the partial derivatives will either continuously increase (explode) or decrease (vanish)." "Hard to
  initialize weights exactly right."
- "Partial derivative of sigmoid with output o ⇒ o(1 − o)." "Maximum value at o = 0.5 of 0.25." "For 10 layers,
  the activation function alone will multiply by less than 0.25^10 ≈ 10^−6." (0.25^10 = 9.54 × 10^−7; F7.1.)
- "At extremes of output values, the partial derivative is close to 0, which is called *saturation*." "The tanh
  activation function with partial derivative (1 − o²) has a maximum value of 1 at o = 0, but saturation will
  still cause problems."
- Exploding: "Initializing weights to very large values to compensate for the activation functions can cause
  exploding gradients." "Exploding gradients can also occur when weights across different layers are shared
  (e.g., recurrent neural networks)."
- Slide title "A Partial Fix to Vanishing Gradients": "The ReLU has a partial derivative of 1 for nonnegative
  inputs." "However, it can have a partial derivative of 0 in some cases and never get updated." "Neuron is
  permanently dead!" Leaky ReLU slide: "The gains with the leaky ReLU are not guaranteed."
- "Other Comments on Vanishing and Exploding Gradients": "The methods discussed above are only partial fixes."
- Confidence: high for the 1st-ed slides. The toy's own framing ("ReLU and careful initialization are partial
  fixes") is Aggarwal's word: "partial fix(es)". 2nd-ed §4.3.2 body not read.

**F1.5 Aggarwal on ResNet, 1st-ed CNN slides (Toy 4.5).** http://www.charuaggarwal.net/Chap8slides.pdf , slide
group headed "Chapter 8.4" (1st-ed numbering; in the 2nd ed. the CNN chapter is 9 and ResNet is §9.4.5).
- "ResNet Motivation": "Increasing depth has advantages but also makes the network harder to train." "Even the
  error on the training data is high!" "Selecting an architecture with unimpeded gradient flows is helpful!"
- "ResNet brought the depth of neural networks into the hundreds." "Principle of partially copying features
  across layers."
- Slide figure: a residual module drawn as weight layer, ReLU, weight layer, with an "IDENTITY" path and
  "F(x)+x".
- Confidence: high for the slides. Two things not to copy from them: the slide says "Human-level performance
  with top-5 error rate of 3.6%" (the paper says 3.57%, and "human-level" is a separate claim; see "Commonly
  misstated" 15), and its depth table is garbled in the text layer.

**F1.6 What I could not read in Aggarwal 2nd ed.** The bodies of §2.6.3, §4.3.2, §4.4.3 and §9.4.5. Contents,
titles and pages are verified (F1.1); wording is verified only from his 1st-ed slides (F1.3–F1.5). Listed again
under "Low / unverified".

---

## 2. Checking gradients numerically (Toy 2.5)

**F2.1 Centered vs one-sided, and h (CS231n).** Stanford CS231n course notes, "Neural Networks Part 3", section
"Gradient Checks", https://cs231n.github.io/neural-networks-3/#gradcheck (read 23 Dec 2026).
- "Use the centered formula. The formula you may have seen for the finite difference approximation when
  evaluating the numerical gradient looks as follows: df(x)/dx = [f(x + h) − f(x)]/h (bad, do not use) where h
  is a very small number, in practice approximately 1e-5 or so. In practice, it turns out that it is much better
  to use the centered difference formula of the form: df(x)/dx = [f(x + h) − f(x − h)]/2h (use instead)"
- "This requires you to evaluate the loss function twice to check every single dimension of the gradient (so it
  is about 2 times as expensive), but the gradient approximation turns out to be much more precise. To see this,
  you can use Taylor expansion of f(x+h) and f(x−h) and verify that the first formula has an error on order of
  O(h), while the second formula only has error terms on order of O(h^2) (i.e. it is a second order
  approximation)."
- Confidence: high.

**F2.2 Relative error and its thresholds (CS231n).** Same page.
- The formula: |f′_a − f′_n| / max(|f′_a|, |f′_n|).
- "Notice that normally the relative error formula only includes one of the two terms (either one), but I
  prefer to max (or add) both to make it symmetric and to prevent dividing by zero in the case where one of the
  two is zero (which can often happen, especially with ReLUs). However, one must explicitly keep track of the
  case where both are zero and pass the gradient check in that edge case."
- "In practice:
  - relative error > 1e-2 usually means the gradient is probably wrong
  - 1e-2 > relative error > 1e-4 should make you feel uncomfortable
  - 1e-4 > relative error is usually okay for objectives with kinks. But if there are no kinks (e.g. use of tanh
    nonlinearities and softmax), then 1e-4 is too high.
  - 1e-7 and less you should be happy."
- "Also keep in mind that the deeper the network, the higher the relative errors will be. So if you are
  gradient checking the input data for a 10-layer network, a relative error of 1e-2 might be okay because the
  errors build up on the way. Conversely, an error of 1e-2 for a single differentiable function likely
  indicates incorrect gradient."
- Confidence: high. Note the denominator: CS231n uses max (or, it says, add) of the two absolute values;
  Aggarwal's slide uses |G_e + G_a| (F1.3).

**F2.3 Double precision, kinks, and "smaller isn't better" (CS231n).** Same page.
- "Use double precision. A common pitfall is using single precision floating point to compute gradient check.
  It is often that case that you might get high relative errors (as high as 1e-2) even with a correct gradient
  implementation. In my experience I've sometimes seen my relative errors plummet from 1e-2 to 1e-8 by
  switching to double precision." [sic, "It is often that case"]
- "Kinks refer to non-differentiable parts of an objective function, introduced by functions such as ReLU
  (max(0,x)), or the SVM loss, Maxout neurons, etc." Its example: checking ReLU at x = −1e6, "the analytic
  gradient at this point is exactly zero. However, the numerical gradient would suddenly compute a non-zero
  gradient because f(x+h) might cross over the kink (e.g. if h > 1e-6)".
- "Be careful with the step size h. It is not necessarily the case that smaller is better, because when h is
  much smaller, you may start running into numerical precision problems. Sometimes when the gradient doesn't
  check, it is possible that you change h to be 1e-4 or 1e-6 and suddenly the gradient will be correct."
- "Stick around active range of floating point. It's a good idea to read through "What Every Computer Scientist
  Should Know About Floating-Point Arithmetic"" (Goldberg; F3.4).
- Confidence: high. Per-toy note (2.5): JavaScript numbers are already doubles (F3.1), so the toy is in CS231n's
  "use double precision" regime by default.

**F2.3b A check at one point can pass by accident (CS231n; added by the builder, 23 Dec 2026).** Same page,
paragraph "Gradcheck during a 'characteristic' mode of operation": "a gradient check is performed at a
particular (and usually random), single point in the space of parameters." … "it is not immediately certain
that the gradient is correctly implemented globally." … "a random initialization might not be the most
"characteristic" point in the space of parameters" and "may in fact introduce pathological situations where
the gradient seems to be correctly implemented but isn't." Paragraph "Check only few dimensions": "it is only
practical to check some of the dimensions of the gradient and assume that the others are correct." … "make sure
to gradient check a few dimensions for every separate parameter."
- Confidence: high (read on the live page by the builder; quoted in fragments). Per-toy note (2.5): this is the
  source for mission 4's hidden bug (Siggy's pull answer is right only while the mood is 0).

**F2.4 Truncation vs round-off, peer-reviewed (Baydin et al. 2018).** Baydin, Pearlmutter, Radul & Siskind,
"Automatic Differentiation in Machine Learning: a Survey", *JMLR* 18(153):1–43, 2018,
https://jmlr.org/papers/v18/17-468.html (PDF https://jmlr.org/papers/volume18/17-468/17-468.pdf), §2.1 "AD Is Not
Numerical Differentiation", pp. 4–6. Re-checked against the PDF text layer.
- Eq. (1) is the forward difference. "This has the advantage of being uncomplicated to implement, but the
  disadvantages of performing O(n) evaluations of f for a gradient in n dimensions and requiring careful
  consideration in selecting the step size h."
- "Numerical approximations of derivatives are inherently ill-conditioned and unstable, with the exception of
  complex variable methods that are applicable to a limited set of holomorphic functions (Fornberg, 1981). This
  is due to the introduction of truncation and round-off errors inflicted by the limited precision of
  computations and the chosen value of the step size h. Truncation error tends to zero as h → 0. However, as h
  is decreased, round-off error increases and becomes dominant (Figure 3)." (Footnote markers 5, 6, 7 omitted.)
- Footnote 5: "Using the limit definition of the derivative for finite difference approximation commits both
  cardinal sins of numerical analysis: "thou shalt not add small numbers to big numbers", and "thou shalt not
  subtract numbers which are approximately equal"."
- Footnote 6: "Truncation error is the error of approximation, or inaccuracy, one gets from h not actually being
  zero. It is proportional to a power of h."
- Footnote 7: "Round-off error is the inaccuracy one gets from valuable low-order bits of the final answer having
  to compete for machine-word space with high-order bits of f(x + he_i) and f(x) (Eq. 1), which the computer has
  to store just until they cancel in the subtraction at the end. Round-off error is inversely proportional to a
  power of h."
- Eq. (2): ∂f/∂x_i(x) = [f(x + he_i) − f(x − he_i)]/2h + O(h²), "where the first-order errors cancel and one
  effectively moves the truncation error from first-order to second-order in h." Footnote 8: "This does not
  avoid either of the cardinal sins, and is still highly inaccurate due to truncation."
- Figure 3 plots error against h for forward and center differences of a truncated logistic map at x0 = 0.2,
  with regions labelled "Round-off error dominant" (small h) and "Truncation error dominant" (large h).
- Confidence: high. Per-toy note (2.5): the "two cardinal sins" footnote is a lovely, quotable line, and Figure
  3 is the published version of the toy's own U-shaped error curve (our numbers: F7.4).

**F2.5 Werbos's advice to test by perturbation (re-checked).** Werbos, P. J. (1990). Backpropagation through
time: what it does and how to do it. *Proc. IEEE* 78(10), 1550–1560. DOI
[10.1109/5.58337](https://doi.org/10.1109/5.58337). Read on the page image of the scan at
https://www.cs.cmu.edu/~bhiksha/courses/deeplearning/Fall.2016/pdfs/Werbos.backprop.pdf ; the quote is on
**p. 1552** (page footer seen), §"D. Calculating Derivatives: Theoretical Background".
- "Many papers on backpropagation suggest that we need only use the conventional chain rule for partial
  derivatives to calculate the derivatives of E with respect to all of the weights. Under certain conditions,
  this can be a rigorous approach, but its generality is limited, and it requires great care with the side
  conditions (which are rarely spelled out); calculations of this sort can easily become confused and erroneous
  when networks and applications grow complex. Even when using (7) below, it is a good idea to test one's
  gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code."
- Confidence: high (page image read). Matches `toy-1.7-2.1-2.2-facts.md` F6.3.

**F2.6 The two conventions side by side (summary for builders, all from F1.3 and F2.1–F2.3).**

| | Aggarwal (1st-ed slides) | CS231n notes |
|---|---|---|
| Difference | one-sided: [L(w + ε) − L(w)]/ε | centered: [f(x + h) − f(x − h)]/2h; one-sided "(bad, do not use)" |
| Step | "a small amount ε > 0" (no value given) | "approximately 1e-5 or so"; try 1e-4 or 1e-6 if it fails |
| Ratio | ρ = \|G_e − G_a\| / \|G_e + G_a\| | \|f′_a − f′_n\| / max(\|f′_a\|, \|f′_n\|) |
| Pass | ρ < 10^−6 | ≤ 1e-7 "happy"; < 1e-4 OK only with kinks |
| With ReLU / kinks | ρ < 10^−3 | 1e-4 "usually okay for objectives with kinks" |

- Confidence: high for each cell as attributed. Per-toy note: our own run (F7.4) shows that with a one-sided
  difference at h = 1e-5 the sigmoid check gives ρ ≈ 6 × 10^−7, just under Aggarwal's 10^−6; at h = 1e-4 it gives
  6 × 10^−6, which would "fail" a correct slope. A centered difference passes easily at either h. That is a fair,
  sourced reason for the toy to prefer centered, without saying Aggarwal is wrong.

---

## 3. Floating point (Toy 2.5)

**F3.1 JavaScript numbers are IEEE 754 binary64 doubles.** ECMAScript® 2027 Language Specification (living draft
dated "December 23, 2026"), §6.1.6.1 "The Number Type",
https://tc39.es/ecma262/#sec-ecmascript-language-types-number-type :
- "The Number type has exactly 18,437,736,874,454,810,627 (that is, 2^64 − 2^53 + 3) values, representing the
  double-precision floating point IEEE 754-2019 binary64 values as specified in the IEEE Standard for Binary
  Floating-Point Arithmetic, except that the 9,007,199,254,740,990 (that is, 2^53 − 2) distinct NaN values of
  the IEEE Standard are represented in ECMAScript as a single special NaN ("not a number") value."
  (Superscripts restored; the HTML-to-text step flattened them.)
- Also, in the spec's notational conventions: "Numbers: IEEE 754-2019 binary64 (double-precision floating
  point) values."
- Confidence: high. Python floats are the same binary64 format (`sys.float_info.mant_dig` = 53), which is why
  the Python numbers in section 7 match JavaScript (checked in Node.js too).

**F3.2 Number.EPSILON.** Same spec, §21.1.2.1:
- "The value of Number.EPSILON is the Number value for the magnitude of the difference between 1 and the
  smallest value greater than 1 that is representable as a Number value, which is approximately
  2.2204460492503130808472633361816 × 10^-16."
- The spec does **not** write "2^−52". That it equals 2^−52 is computed: in Node.js `Number.EPSILON === 2**-52`
  is `true`; in Python `sys.float_info.epsilon == 2.0**-52` is `True` (F7.5).
- Not the smallest positive number: §21.1.2.9 "The value of Number.MIN_VALUE is the smallest positive value of
  the Number type, which is approximately 5 × 10^-324."
- Confidence: high.

**F3.3 Math.exp is not bit-for-bit the same everywhere (a builder's note, verified).** Same spec:
- §4.2 "Hosts and Implementations": "An implementation-approximated facility is one that defers its definition
  to an external source while recommending an ideal behaviour. … Some mathematical operations, such as
  Math.exp, are implementation-approximated."
- §21.3.2.14 Math.exp, last step: "Return an implementation-approximated Number value representing the
  exponential function of ℝ(n)." §21.3.2 note: "it is recommended (but not specified by this standard) that
  implementations use the approximation algorithms for IEEE 754-2019 arithmetic contained in fdlibm".
- §6.1.6.1.3 Number::exponentiate (the `**` operator): "It returns an implementation-approximated value
  representing the result of raising base to the exponent power."
- Seen on this machine: Node.js gives `Math.exp(-0.49999)` = 0.60653672504955724598 and Python gives
  0.60653672504955713496 (they differ in the last place). In Node.js, `10**-5 === 1e-5` is `false`
  (9.9999999999999991e-6 vs 1.0000000000000000818e-5). Because of these last-place differences, the centered
  check at h = 1e-5 gave an error of 5.2 × 10^−12 in Node.js and 4.0 × 10^−13 in Python; every other row of the
  F7.4 table matched to the digits shown.
- Confidence: high for the spec text and for what I observed. Per-toy note (2.5): write step sizes as literals
  (`1e-5`, not `10**-5`), and don't promise visitors the exact digits of the tiny-h rows; promise the shape (error
  falls, bottoms out, climbs). This is itself a nice teaching moment: tiny h makes the answer depend on the
  machine's last digits.

**F3.4 Goldberg (1991) on 0.1, cancellation, and why a standard helps.** Goldberg, D. (1991). What every
computer scientist should know about floating-point arithmetic. *ACM Computing Surveys* 23(1), 5–48. DOI
[10.1145/103162.103163](https://doi.org/10.1145/103162.103163) (Crossref checked). Read in Oracle's reprint,
https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html , which says: "This appendix is an edited
reprint of the paper What Every Computer Scientist Should Know About Floating-Point Arithmetic, by David
Goldberg, published in the March, 1991 issue of Computing Surveys."
- On 0.1 (section "Rounding Error"): "There are two reasons why a real number might not be exactly
  representable as a floating-point number. The most common situation is illustrated by the decimal number 0.1.
  Although it has a finite decimal representation, in binary it has an infinite repeating representation."
- On cancellation (subsection "Cancellation"): "When subtracting nearby quantities, the most significant digits
  in the operands match and cancel each other. There are two kinds of cancellation: catastrophic and benign."
  "Catastrophic cancellation occurs when the operands are subject to rounding errors." "When they are
  subtracted, cancellation can cause many of the accurate digits to disappear, leaving behind mainly digits
  contaminated by rounding error." And, on its worked example: "The subtraction did not introduce any error, but
  rather exposed the error introduced in the earlier multiplications."
- On why a precise standard matters (section "The IEEE Standard"): "One reason for completely specifying the
  results of arithmetic operations is to improve the portability of software. When a program is moved between
  two machines and both support IEEE arithmetic, then if any intermediate result differs, it must be because of
  software bugs, not from differences in arithmetic."
- Its acknowledgments: "This article was inspired by a course given by W. Kahan at Sun Microsystems from May
  through July of 1988".
- Confidence: high for the reprint's wording. Medium that every sentence is word-for-word the 1991 journal
  text (the reprint says "edited"; I did not see the ACM PDF). Per-toy note (2.5): f(x + h) − f(x) with tiny h
  is exactly "subtracting nearby quantities"; Goldberg's word "cancellation" is the honest name for what the toy
  shows.

**F3.5 Optimal step sizes: about √ε for one-sided, about ∛ε for centered.** Shi, Xuan, Oztoprak & Nocedal,
"On the numerical performance of finite-difference-based methods for derivative-free optimization",
*Optimization Methods and Software* 38(2), 289–311 (2023, online 26 Sep 2022), DOI
[10.1080/10556788.2022.2121832](https://doi.org/10.1080/10556788.2022.2121832) (Crossref). Read in the arXiv
version, https://arxiv.org/abs/2102.09762 (titled "On the Numerical Performance of Derivative-Free Optimization
Methods Based on Finite-Difference Approximations"), §2.1, p. 8.
- "we let ϵ(x) ≡ 0, so that the only errors in the function evaluations are due to machine precision, which we
  denote by ϵ_M." Then eq. (2.3): forward differencing with "h_i = max{1, |[x]_i|}√ϵ_M"; eq. (2.4): central
  differencing with "h_i = max{1, |[x]_i|} ∛ϵ_M".
- Computed for doubles (F7.5): √ε = 1.49 × 10^−8; ∛ε = 6.06 × 10^−6.
- Our own run agrees (F7.4): the forward error is smallest near h = 1e-7 to 1e-8 (about 4 × 10^−9), and the
  centered error is smallest near h = 1e-5 (about 4 × 10^−13).
- Confidence: high that this paper (Nocedal is a co-author of *Numerical Optimization*) uses these rules; they
  state them as the step choice, not with a derivation. The textbook derivations (Nocedal & Wright §8.1; Press et
  al., *Numerical Recipes* §5.7) were **not read**: the NR chapter PDF is locked with a reader plug-in and N&W
  was not reachable. Copy can say "numerical analysts choose h near the square root (one-sided) or cube root
  (centered) of the machine's precision" and cite Shi et al.; do not cite N&W or NR page numbers.

---

## 4. William Kahan and IEEE 754 (history drawer for Toy 2.5)

**F4.1 Kahan's Turing Award citation (1989).** ACM A.M. Turing Award page,
https://amturing.acm.org/award_winners/kahan_1023746.cfm . The live page refuses automated readers (HTTP 403 /
browser check), so I read the Wayback Machine's snapshot of that exact page dated 20 May 2026
(http://web.archive.org/web/20260520081800/https://amturing.acm.org/award_winners/kahan_1023746.cfm).
- Citation, exact: "For his fundamental contributions to numerical analysis. One of the foremost experts on
  floating-point computations. Kahan has dedicated himself to "making the world safe for numerical
  computations!""
- The same page lists "ACM Turing Award, 1989". The Heidelberg Laureate Forum's page shows the first sentence
  only, "For his fundamental contributions to numerical analysis." (it notes the citation is shortened).
- Confidence: high (archived copy of the primary page; first sentence confirmed on a second site). Per-toy note:
  the citation is for numerical analysis broadly; IEEE 754 is in the biography, not the citation.

**F4.2 What the ACM biography says about IEEE 754 (author: Thomas Haigh).** Same snapshot.
- Why a standard was needed: "In 1977 Kahan became active in the fledgling IEEE effort initiated by Robert
  Stewart to define a standard for computer arithmetic. Variations in floating-point arithmetics implemented on
  different kinds of computers often caused programs written in a standard language such as FORTRAN to give very
  different results when recompiled and run on another computer. The sudden proliferation of microprocessors and
  workstation systems threatened to worsen diversity and render uneconomical the development, testing and wide
  distribution of engineering and even some business software."
- What happened: "Most people expected the IEEE committee to endorse the existing approach of some particular
  manufacturer, such as DEC or IBM. Instead, Kahan persuaded the committee to endorse an entirely new design
  modeled on his then-secret work for Intel. The committee's doubts about efficient implementation were
  eventually overcome in what Kahan termed "late-night educational sessions." By the time the standard was
  officially adopted as IEEE 754 in 1985, it had already been implemented widely based on drafts published from
  1979 onward with the help of his then graduate student Jerome Coonen. Kahan won the ACM's Turing Award in 1989
  for his work in creating that IEEE 754 standard, and he has often been called "The Father of Floating Point"."
- Intel: "During a long and productive relationship with Intel he specified the design for its floating-point
  arithmetic on several chips starting with the 8087, released in 1980, and then the 80387 and 486DX."
- What he claims for himself: "Kahan takes personal credit for just two aspects of the 8087 and the IEEE
  standard that evolved from it: its "inexact flag" that programmers could test to see if a result had been
  approximated, and the provision of a NaN (Not a Number) code to report the creation of a result for which no
  numerical representation is possible (such as the quotient 0/0)."
- The effect: "Adoption of the standard did a great deal to improve the robustness of floating point arithmetic
  and improve consistency of results across different computing platforms."
- Background: born in Canada in 1933; "His family called him "Velvel", or "little wolf,""
- Confidence: high (archived primary page). Note the biography itself contains a small tension worth keeping
  out of copy: the citation is for "numerical analysis", while the biography says he won "for his work in
  creating that IEEE 754 standard". Safe: "the Turing Award (1989), whose biography credits his leading role in
  IEEE 754".

---

## 5. The fading signal (Toy 4.2)

**F5.1 The sigmoid's slope tops out at 0.25 (computed; also in Aggarwal F1.4 and LSTM F5.3).** σ′(z) = σ(z)(1 −
σ(z)), largest at z = 0 where it equals exactly 0.25. Table in F7.1; 0.25^n in F7.2. Confidence: high.

**F5.2 Hochreiter's 1991 diploma thesis: what it is and what it shows (read in the German original).**
Hochreiter, J. [Sepp] (1991). *Untersuchungen zu dynamischen neuronalen Netzen* [Investigations of dynamic
neural networks]. Diplomarbeit im Fach Informatik, Institut für Informatik, Technische Universität München. PDF
hosted by the supervisor: https://people.idsia.ch/~juergen/SeppHochreiter1991ThesisAdvisorSchmidhuber.pdf (74
PDF pages). I read the German text layer and, for the passages quoted, the page images. English renderings are
mine.
- Title page: "DIPLOMARBEIT IM FACH INFORMATIK"; "Josef Hochreiter"; "Aufgabensteller: Professor Dr. W.
  Brauer"; "Betreuer: Dr. Jürgen Schmidhuber"; dated "15 Juni 1991". So the formal assigning professor was
  Wilfried Brauer and the day-to-day supervisor was Jürgen Schmidhuber. Hochreiter's 1998 paper (below) cites it
  as "Diploma Thesis, Institut für Informatik, Lehrstuhl Prof. Brauer, Technische Univ. München, 1991".
- **It is about recurrent networks and learning across time.** Einleitung, p. 1: "Mit BP-Lernalgorithmen ist es
  also sehr schwer einem Netz beizubringen, sich Eingaben zu `merken', bis diese zur Erzeugung einer später
  gewünschten Ausgabe gebraucht werden. Weiterhin nehmen die üblichen BP-Lernalgorithmen für rekurrente Netze
  sehr viel Rechenzeit in Anspruch." (So with backprop learning algorithms it is very hard to teach a network to
  "remember" inputs until they are needed to produce a desired output later. Moreover, the usual backprop
  algorithms for recurrent nets take a great deal of computing time.) Chapter 2 is "Untersuchungen zum
  Fehlerrückfluß" (investigations of error backflow), covering the Williams–Zipser method and "unfolding in
  time".
- **The core finding**, §2.3 "Zusammenfassung der Untersuchungen zum Fehlerrückfluß", p. 21 (page image read):
  the network output's dependence on a weight w_ij depends on "dem b-fachen Produkt P = ∏_{k=1}^{b}
  f′_{i_k}(s_{i_k}(q − k)) w_{i_k j_k} anderer Gewichte" (the b-fold product P of other weights, each times a
  slope f′). "Da aber P in Abhängigkeit von den Gewichten exponentiell fällt bzw. steigt, ist eine Einstellung von
  P auf einen Wert, welcher um 1.0 liegt, sehr schwierig und langwierig, da eine sehr kleine Lernrate hierzu
  benötigt wird." (But since P falls or rises exponentially depending on the weights, setting P to a value
  around 1.0 is very difficult and slow, because it needs a very small learning rate.) "Bei Lernbeginn werden die
  Gewichte um 0 initialisiert … Die Initialisierung führt nun aber zu einem sehr kleinen Wert für P, was eine lange
  Lernphase zur Folge hat." (At the start of learning the weights are initialized around 0 … but this
  initialization leads to a very small value of P, which results in a long learning phase.)
- **The fix he built**, Kapitel 4 "Konstanter Fehlerrückfluß" (constant error backflow), p. 48 (page image
  read): "Eine andere Möglichkeit, um zu verhindern, daß der Fehler beim Zurückpropagieren durch die Zeit zu klein
  wird, ist den Fehlerrückfluß konstant zu halten." (Another way to keep the error from becoming too small as it
  propagates back through time is to hold the error backflow constant.) "Deshalb wird der Rückfluß des Fehlers
  nur über eine einzige Einheit durchgeführt. Diese Einheit baut eine Brücke in die Vergangenheit durch ein
  starkes positives, rekurrentes Gewicht auf sich, das während des Lernens fixiert ist." (So the error flows back
  through a single unit only. This unit builds a bridge into the past through a strong positive recurrent weight
  onto itself, held fixed during learning.) He names it a "konstanten Fehlerrückflußknoten (KFR-Knoten)". The
  same page, discussing Mozer's related system, notes a factor that "ist kleiner 1 für w_ii < 4.0". Introduction:
  "Es werden hier `Speicherknoten' eingführt [sic], welche Information über einen beliebig langen Zeitraum tragen
  können." (Memory units are introduced that can carry information over an arbitrarily long time.) §4.4 is
  titled "Neuronaler Langzeitspeicher" (neural long-term memory).
- How the 1997 LSTM paper summarizes it: "We briefly review Hochreiter's (1991) analysis of this problem"; §3.1.2
  is titled "Outline of Hochreiter's Analysis (1991, pp. 19–21)" (F5.3).
- Confidence: high (primary read in German; I read German). Per-toy note (4.2): the thesis is about **recurrent
  nets unrolled in time**, not about stacks of different feedforward layers. Safe: "a 1991 student thesis,
  written in German, showed why error signals fade or blow up as they travel back through many steps of a
  recurrent network". Avoid "proved" (the thesis itself says "Es wurden nicht alle Aussagen mathematisch exakt
  bewiesen", not every claim was proved exactly) and avoid "discovered vanishing gradients" (F5.12).

**F5.3 Hochreiter & Schmidhuber (1997), "Long Short-Term Memory".** *Neural Computation* 9(8), 1735–1780. DOI
[10.1162/neco.1997.9.8.1735](https://doi.org/10.1162/neco.1997.9.8.1735). The bioinf.jku.at copy has an expired
certificate; I read the published typeset version mirrored at
https://deeplearning.cs.cmu.edu/F23/document/readings/LSTM.pdf (header "Neural Computation 9, 1735–1780 (1997)";
"Communicated by Ronald Williams"). Primes and subscripts checked on page images (pp. 1739–1740).
- Abstract: "Learning to store information over extended time intervals by recurrent backpropagation takes a
  very long time, mostly because of insufficient, decaying error backflow. We briefly review Hochreiter's (1991)
  analysis of this problem, then address it by introducing a novel, efficient, gradient-based method called long
  short-term memory (LSTM)." "LSTM can learn to bridge minimal time lags in excess of 1000 discrete-time steps by
  enforcing constant error flow through constant error carousels within special units."
- §1: "error signals flowing backward in time tend to (1) blow up or (2) vanish; the temporal evolution of the
  backpropagated error exponentially depends on the size of the weights (Hochreiter, 1991)."
- §3.1.3 "Intuitive Explanation of Equation 3.2" (p. 1739): "If |f′_{l_m}(net_{l_m}(t − m)) w_{l_m l_{m−1}}| >
  1.0 for all m (as can happen, e.g., with linear f_{l_m}), then the largest product increases exponentially with
  q. That is, the error blows up, and conflicting error signals arriving at unit v can lead to oscillating weights
  and unstable learning (for error blowups or bifurcations, see also Pineda, 1988; Baldi & Pineda, 1991; Doya,
  1992). On the other hand, if |f′_{l_m}(net_{l_m}(t − m)) w_{l_m l_{m−1}}| < 1.0 for all m, then the largest
  product decreases exponentially with q. That is, the error vanishes, and nothing can be learned in acceptable
  time."
- p. 1740: "If f_{l_m} is the logistic sigmoid function, then the maximal value of f′_{l_m} is 0.25." … "[the
  factor] goes to zero for |w_{l_m l_{m−1}}| → ∞, and is less than 1.0 for |w_{l_m l_{m−1}}| < 4.0 (e.g., if the
  absolute maximal weight value w_max is smaller than 4.0). Hence with conventional logistic sigmoid activation
  functions, the error flow tends to vanish as long as the weights have absolute values below 4.0, especially in
  the beginning of the training phase. In general, the use of larger initial weights will not help, though, as
  seen above, for |w_{l_m l_{m−1}}| → ∞ the relevant derivative goes to zero "faster" than the absolute weight can
  grow (also, some weights will have to change their signs by crossing zero). Likewise, increasing the learning
  rate does not help either; it will not change the ratio of long-range error flow and short-range error flow.
  BPTT is too sensitive to recent distractions. (A very similar, more recent analysis was presented by Bengio et
  al., 1994.)"
- The fix, §3.2.1: "To enforce constant error flow through j, we require f′_j(net_j(t)) w_jj = 1.0." §3.2.2 "The
  Constant Error Carousel": "In the experiments, this will be ensured by using the identity function f_j: f_j(x) =
  x, ∀x, and by setting w_jj = 1.0. We refer to this as the constant error carousel (CEC). CEC will be LSTM's
  central feature (see section 4)."
- Confidence: high. Per-toy note (4.2): the toy's "with sigmoid each slope is at most 0.25, so it shrinks"
  matches; its "big weights can make it explode" needs care (F7.3): with a sigmoid, a big weight usually pushes
  the unit into its flat region, so the product shrinks anyway; that is exactly the paper's "larger initial
  weights will not help". Explosion is natural with linear-ish units ("as can happen, e.g., with linear f").
  For 4.5, the CEC is a sibling of the skip idea: a path whose slope is held at exactly 1.0.

**F5.4 Bengio, Simard & Frasconi (1994).** "Learning Long-Term Dependencies with Gradient Descent is Difficult",
*IEEE Transactions on Neural Networks* 5(2), 157–166. DOI
[10.1109/72.279181](https://doi.org/10.1109/72.279181) (Crossref). Read on page images of a scan (no text layer)
at http://www.comp.hkbu.edu.hk/~markus/teaching/comp7650/tnn-94-gradient.pdf ; "Manuscript received April 21,
1993; revised December 21, 1993."
- Abstract, exact: "Recurrent neural networks can be used to map input sequences to output sequences, such as for
  recognition, production or prediction problems. However, practical difficulties have been reported in training
  recurrent neural networks to perform tasks in which the temporal contingencies present in the input/output
  sequences span long intervals. We show why gradient based learning algorithms face an increasingly difficult
  problem as the duration of the dependencies to be captured increases. These results expose a trade-off between
  efficient learning by gradient descent and latching on information for long periods. Based on an understanding
  of this problem, alternatives to standard gradient descent are considered."
- Their own one-line result (Introduction, pp. 157–158): "The theoretical results of Section IV show that either
  such a system is stable and resistant to noise or, alternatively, it is efficiently trainable by gradient
  descent, but not both. The analysis shows that when trying to satisfy conditions 1) and 2) above, the magnitude
  of the derivative of the state of a dynamical system at time t with respect to the state at time 0 decreases
  exponentially as t increases." (Conditions 1 and 2: store information for an arbitrary duration; be resistant to
  noise.)
- Their term: "the long-term storage of definite bits of information into the state variables of the dynamic
  system is referred to as *information latching*."
- Confidence: high (scan read). **It is about recurrent networks**, explicitly, from the first word of the
  abstract. It is not a study of deep feedforward stacks. Per-toy note (4.2): cite it for "signals fade over long
  time spans in recurrent nets", not for "deep feedforward nets".

**F5.5 Glorot & Bengio (2010): gradients across layers, and the normalized ("Xavier") initialization.**
"Understanding the difficulty of training deep feedforward neural networks", AISTATS, PMLR 9:249–256,
https://proceedings.mlr.press/v9/glorot10a.html (PDF read).
- Abstract: "We find that the logistic sigmoid activation is unsuited for deep networks with random
  initialization because of its mean value, which can drive especially the top hidden layer into saturation."
  "Finally, we study how activations and gradients vary across layers and during training, with the idea that
  training may be more difficult when the singular values of the Jacobian associated with each layer are far from
  1. Based on these considerations, we propose a new initialization scheme that brings substantially faster
  convergence."
- The standard initialization they started from, eq. (1): "the following commonly used heuristic: W_ij ∼ U[−1/√n,
  1/√n]".
- §4.2.1 (pp. 252–253): "Bradley (2009) found that back-propagated gradients were smaller as one moves from the
  output layer towards the input layer, just after initialization. He studied networks with linear activation at
  each layer, finding that the variance of the back-propagated gradients decreases as we go backwards in the
  network."
- Their derivation's assumptions: "For a dense artificial neural network using symmetric activation function f
  with unit derivative at 0 (i.e. f′(0) = 1)", and "Consider the hypothesis that we are in a linear regime at the
  initialization". Two conditions, n_i Var[W^i] = 1 (forward) and n_{i+1} Var[W^i] = 1 (backward), and "As a
  compromise between these two constraints, we might want to have ∀i, Var[W^i] = 2/(n_i + n_{i+1}) (12)".
- "We can see that the variance of the gradient on the weights is the same for all layers, but the variance of
  the back-propagated gradient might still vanish or explode as we consider deeper networks. Note how this is
  reminiscent of issues raised when studying recurrent neural networks (Bengio et al., 1994), which can be seen as
  very deep networks when unfolded through time."
- "The standard initialization that we have used (eq.1) gives rise to variance with the following property: n
  Var[W] = 1/3 (15) … This will cause the variance of the back-propagated gradient to be dependent on the layer
  (and decreasing). The normalization factor may therefore be important when initializing deep networks because
  of the multiplicative effect through layers, and we suggest the following initialization procedure … We call
  it the normalized initialization: W ∼ U[−√6/√(n_j + n_{j+1}), √6/√(n_j + n_{j+1})] (16)".
- §4.3 (p. 254): "As first noted by Bradley (2009), we observe (Figure 7) that at the beginning of training, after
  the standard initialization (eq. 1), the variance of the back-propagated gradients gets smaller as it is
  propagated downwards. However we find that this trend is reversed very quickly during learning. Using our
  normalized initialization we do not see such decreasing back-propagated gradients (bottom of Figure 7)."
  Figure 8 caption: "Even though with standard initialization the back-propagated gradients get smaller, the
  weight gradients do not!"
- Sigmoid vs tanh, conclusions (p. 255): "The more classical neural networks with sigmoid or hyperbolic tangent
  units and standard initialization fare rather poorly, converging more slowly and apparently towards ultimately
  poorer local minima." "For tanh networks, the proposed normalized initialization can be quite helpful,
  presumably because the layer-to-layer transformations maintain magnitudes of activations (flowing upward) and
  gradients (flowing backward)." Table 1 (5 hidden layers) reports test errors for Sigmoid, Tanh, Tanh N,
  Softsign, Softsign N on four datasets.
- Confidence: high. Per-toy note (4.2): the formula is derived for tanh-like units (f′(0) = 1), **not** for the
  sigmoid (whose f′(0) = 0.25). If the toy offers "careful initialization" as a button, name what it does (e.g.,
  "scale the starting weights so the signal neither shrinks nor grows on average") rather than implying Xavier
  makes a sigmoid chain safe. Their own words for the result are modest: "can be quite helpful".

**F5.6 He, Zhang, Ren & Sun (2015): initialization for ReLU, variance 2/n.** "Delving Deep into Rectifiers:
Surpassing Human-Level Performance on ImageNet Classification", ICCV 2015, pp. 1026–1034, DOI
[10.1109/ICCV.2015.123](https://doi.org/10.1109/ICCV.2015.123) (Crossref). Read in arXiv v1 (6 Feb 2015),
https://arxiv.org/abs/1502.01852 , §2.2 "Initialization of Filter Weights for Rectifiers".
- "Rectifier networks are easier to train [8, 16, 34] compared with traditional sigmoid-like activation networks.
  But a bad initialization can still hamper the learning of a highly non-linear system."
- On Xavier: "Its derivation is based on the assumption that the activations are linear. This assumption is
  invalid for ReLU and PReLU."
- The reason (forward case): with ReLU, "E[x_l²] = ½ Var[y_{l−1}]", so "Var[y_l] = ½ n_l Var[w_l] Var[y_{l−1}]
  (8)", and over L layers a product of ½ n_l Var[w_l] terms. "This product is the key to the initialization
  design. A proper initialization method should avoid reducing or magnifying the magnitudes of input signals
  exponentially. So we expect the above product to take a proper scalar (e.g., 1). A sufficient condition is: ½
  n_l Var[w_l] = 1, ∀l. (10) This leads to a zero-mean Gaussian distribution whose standard deviation (std) is
  √(2/n_l). This is our way of initialization. We also initialize b = 0."
- Backward case: "We consider a sufficient condition that the gradient is not exponentially large/small: ½ n̂_l
  Var[w_l] = 1, ∀l. (14)"
- Their test: a 30-layer model: "Our initialization is able to make the extremely deep model converge. On the
  contrary, the "Xavier" method completely stalls the learning, and the gradients are diminishing as monitored in
  the experiments." For a 22-layer model, both converge, and "We have not observed clear superiority of one to the
  other on accuracy."
- Confidence: high (arXiv version). Per-toy note (4.2): "ReLU helps, but a bad start can still sink it" is a
  direct paraphrase of their first sentence above.

**F5.7 ReLU as a partial fix: what it fixes and what it doesn't.**
- What it fixes. Glorot, Bordes & Bengio (2011), "Deep Sparse Rectifier Neural Networks", AISTATS, PMLR
  15:315–323, https://proceedings.mlr.press/v15/glorot11a.html (PDF re-read): "Because of this linearity,
  gradients flow well on the active paths of neurons (there is no gradient vanishing effect due to activation
  non-linearities of sigmoid or tanh units), and mathematical investigation is easier." Note the qualifier "on
  the active paths" and "due to activation non-linearities": the weights still multiply.
- Same paper, "Potential Problems": "One may hypothesize that the hard saturation at 0 may hurt optimization by
  blocking gradient back-propagation." Their experiments "tend to contradict that hypothesis", and "We hypothesize
  that the hard non-linearities do not hurt so long as the gradient can propagate along some paths, i.e., that
  some of the hidden units in each layer are non-zero."
- What it doesn't fix (1), dead units. Goodfellow, Bengio & Courville (2016), *Deep Learning*, MIT Press, §6.3.1
  "Rectified Linear Units and Their Generalizations" (pp. 188–189 by the HTML page markers),
  https://www.deeplearningbook.org/contents/mlp.html : "the derivative of the rectifying operation is 1
  everywhere that the unit is active." "One drawback to rectified linear units is that they cannot learn via
  gradient-based methods on examples for which their activation is zero." Aggarwal's slide: "Neuron is
  permanently dead!" (F1.4); his 2nd-ed §4.4.2 is titled "Dying Neurons and "Brain Damage"" (F1.1).
- What it doesn't fix (2), the weights. He et al. 2015: "a bad initialization can still hamper the learning"
  (F5.6). Goodfellow et al. §8.2.5 on repeated multiplication (F5.8).
- Confidence: high. Per-toy note (4.2): "ReLU's slope is 1 when the unit is on and 0 when it's off; it removes the
  0.25 shrink from the curve, but the weights still multiply and an 'off' unit passes nothing back."

**F5.8 Goodfellow, Bengio & Courville (2016) on repeated multiplication.** https://www.deeplearningbook.org
(chapters read in the official HTML).
- §8.2.5 "Long-Term Dependencies" (pp. 285–286): "Another difficulty that neural network optimization algorithms
  must overcome arises when the computational graph becomes extremely deep. Feedforward networks with many layers
  have such deep computational graphs. So do recurrent networks … Repeated application of the same parameters
  gives rise to especially pronounced difficulties." "Any eigenvalues λ_i that are not near an absolute value of
  1 will either explode if they are greater than 1 in magnitude or vanish if they are less than 1 in magnitude.
  The vanishing and exploding gradient problem refers to the fact that gradients through such a graph are also
  scaled according to diag(λ)^t. Vanishing gradients make it difficult to know which direction the parameters
  should move to improve the cost function, while exploding gradients can make learning unstable."
- Same section, the important nuance: "Recurrent networks use the same matrix W at each time step, but
  feedforward networks do not, so even very deep feedforward networks can largely avoid the vanishing and
  exploding gradient problem (Sussillo, 2014)."
- §10.7 "The Challenge of Long-Term Dependencies" (from p. 396): "The basic problem is that gradients propagated
  over many stages tend to either vanish (most of the time) or explode (rarely, but with much damage to the
  optimization)." Later: "Very deep feedforward networks with carefully chosen scaling can thus avoid the
  vanishing and exploding gradient problem, as argued by Sussillo (2014). The vanishing and exploding gradient
  problem for RNNs was independently discovered by separate researchers (Hochreiter, 1991; Bengio et al., 1993,
  1994)."
- §10.11.1 "Clipping Gradients" (from p. 409) describes cliffs where "the parameter gradient is very large".
- Confidence: high. Per-toy note (4.2): if the toy uses **one shared w** for every layer, it is really the
  recurrent case (same matrix each step) and Goodfellow's eigenvalue story applies cleanly. If each layer has its
  own w, the shrinking from σ′ ≤ 0.25 still holds, but the textbook says well-scaled feedforward nets "can
  largely avoid" the problem. Neutral phrasing for the history: "independently discovered" (their words).

**F5.9 Pascanu, Mikolov & Bengio (2013): definitions and clipping.** "On the difficulty of training recurrent
neural networks", ICML 2013, PMLR 28(3):1310–1318, https://proceedings.mlr.press/v28/pascanu13.html (PDF read;
arXiv 1211.5063).
- §2 "Exploding and vanishing gradients": "Introduced in Bengio et al. (1994), the exploding gradients problem
  refers to the large increase in the norm of the gradient during training. Such events are due to the explosion
  of the long term components, which can grow exponentially more than short term ones. The vanishing gradients
  problem refers to the opposite behaviour, when long term components go exponentially fast to norm 0, making it
  impossible for the model to learn correlation between temporally distant events."
- Abstract: "We propose a gradient norm clipping strategy to deal with exploding gradients and a soft constraint
  for the vanishing gradients problem."
- §3.2 "Scaling down the gradients": "one mechanism to deal with the exploding gradient problem is to rescale
  their norm whenever it goes over a threshold" (Algorithm 1: if ‖ĝ‖ ≥ threshold then ĝ ← (threshold/‖ĝ‖) ĝ).
  "This algorithm is similar to the one proposed by Tomas Mikolov". "One good heuristic for setting this threshold
  is to look at statistics on the average norm over a sufficiently large number of updates."
- Confidence: high. Note "Introduced in Bengio et al. (1994)" is their attribution; Hochreiter 1991 is earlier
  (F5.2, F5.12). Don't copy that attribution as settled.

**F5.10 Batch normalization, one line (optional).** Ioffe & Szegedy (2015), "Batch Normalization: Accelerating
Deep Network Training by Reducing Internal Covariate Shift", arXiv 1502.03167 (v3 read; ICML 2015): "Finally,
Batch Normalization makes it possible to use saturating nonlinearities by preventing the network from getting
stuck in the saturated modes." Confidence: high. Useful only because ResNet credits "intermediate normalization
layers" (F6.3).

**F5.11 Making the weight explode a sigmoid chain is harder than it looks (computed, consistent with F5.3).**
At z = 0 the per-layer factor is w·0.25, so it exceeds 1 only when |w| > 4; w = 6 at z = 0 gives 1.5 per layer
and 1.5^10 ≈ 57.7 (F7.3). But z = 0 requires the pre-activation to sit at zero (for example, a bias that cancels
w × input). If w = 6 and the pre-activation lands at z = 2, the factor is 6 × 0.105 = 0.63 and ten layers give
0.0098. With no bias and an input of 1 (so z = w), the factor w·σ′(w) can never exceed 0.224 (at w ≈ 1.54).
- Confidence: high (arithmetic). Per-toy note (4.2): if the toy lets visitors make the signal explode with a big
  w, either hold z at 0 by construction and say so ("we keep each unit at its steepest point"), or show
  explosion with a linear/ReLU unit. Hochreiter & Schmidhuber are the source for "larger initial weights will not
  help" with sigmoids.

**F5.12 The 1991-vs-1994 priority question (keep off the page).**
- Schmidhuber (who supervised the 1991 thesis) calls it "a milestone of explicit DL research" and says
  "Hochreiter's work formally identified a major reason: Typical deep NNs suffer from the now famous problem of
  vanishing or exploding gradients." (Schmidhuber, "Deep Learning in Neural Networks: An Overview", arXiv
  1404.7828 v4, §5.9 "1991: Fundamental Deep Learning Problem of Gradient Descent".)
- In his 2019–2026 essay "Deep Learning: Our Miraculous Year 1990-1991" (arXiv 2005.05744) he writes: "In 1994,
  others published results essentially identical to the 1991 vanishing gradient results of Sepp." and that later
  papers by the 1994 first author "cited only their own 1994 paper but not Sepp's original work."
- On the other side, the LSTM paper itself calls Bengio et al. 1994 "A very similar, more recent analysis"
  (F5.3), and Goodfellow et al. (with Bengio as co-author) say the problem "was independently discovered by
  separate researchers (Hochreiter, 1991; Bengio et al., 1993, 1994)" (F5.8). Pascanu et al. write "Introduced in
  Bengio et al. (1994)" (F5.9).
- Confidence: high that these are the parties' own words. The dispute is real and unresolved in print. Safe copy:
  "In 1991 a student thesis in Munich, and in 1994 a paper from Montréal and Bell Labs, each showed why …".

---

## 6. Skip the queue (Toy 4.5)

**F6.1 The residual idea, in He et al.'s words.** He, Zhang, Ren & Sun, "Deep Residual Learning for Image
Recognition", CVPR 2016, pp. 770–778, DOI [10.1109/CVPR.2016.90](https://doi.org/10.1109/CVPR.2016.90)
(Crossref). Read in arXiv v1 (10 Dec 2015), https://arxiv.org/abs/1512.03385 .
- Abstract: "We explicitly reformulate the layers as learning residual functions with reference to the layer
  inputs, instead of learning unreferenced functions. We provide comprehensive empirical evidence showing that
  these residual networks are easier to optimize, and can gain accuracy from considerably increased depth."
- §1: "Formally, denoting the desired underlying mapping as H(x), we let the stacked nonlinear layers fit another
  mapping of F(x) := H(x)−x. The original mapping is recast into F(x)+x. We hypothesize that it is easier to
  optimize the residual mapping than to optimize the original, unreferenced mapping. To the extreme, if an
  identity mapping were optimal, it would be easier to push the residual to zero than to fit an identity mapping
  by a stack of nonlinear layers."
- "The formulation of F(x)+x can be realized by feedforward neural networks with "shortcut connections" (Fig. 2).
  Shortcut connections [2, 34, 49] are those skipping one or more layers. In our case, the shortcut connections
  simply perform identity mapping, and their outputs are added to the outputs of the stacked layers".
- Confidence: high (arXiv v1; the CVPR typeset wording was not compared line by line). Per-toy note (4.5): the
  paper's own motivation is **ease of optimization** ("easier to optimize"), framed as a hypothesis, not "it
  keeps the gradient alive". The gradient-flow argument comes from the follow-up paper (F6.7).

**F6.2 The degradation problem.** Same paper, §1:
- "When deeper networks are able to start converging, a degradation problem has been exposed: with the network
  depth increasing, accuracy gets saturated (which might be unsurprising) and then degrades rapidly.
  Unexpectedly, such degradation is not caused by overfitting, and adding more layers to a suitably deep model
  leads to higher training error, as reported in [11, 42] and thoroughly verified by our experiments."
- "There exists a solution by construction to the deeper model: the added layers are identity mapping, and the
  other layers are copied from the learned shallower model. The existence of this constructed solution indicates
  that a deeper model should produce no higher training error than its shallower counterpart. But experiments
  show that our current solvers on hand are unable to find solutions that are comparably good or better than the
  constructed solution (or unable to do so in feasible time)."
- Confidence: high.

**F6.3 What the ResNet paper says about vanishing gradients (the key "don't overclaim" facts).** Same paper.
- §1: "An obstacle to answering this question was the notorious problem of vanishing/exploding gradients [1, 9],
  which hamper convergence from the beginning. This problem, however, has been largely addressed by normalized
  initialization [23, 9, 37, 13] and intermediate normalization layers [16], which enable networks with tens of
  layers to start converging for stochastic gradient descent (SGD) with backpropagation [22]." ([1] is Bengio et
  al. 1994; [9] Glorot & Bengio 2010; [13] He et al. 2015; [16] Ioffe & Szegedy 2015.)
- §4.1, on the 34-layer plain net: "We argue that this optimization difficulty is unlikely to be caused by
  vanishing gradients. These plain networks are trained with BN [16], which ensures forward propagated signals to
  have non-zero variances. We also verify that the backward propagated gradients exhibit healthy norms with BN. So
  neither forward nor backward signals vanish. In fact, the 34-layer plain net is still able to achieve
  competitive accuracy (Table 3), suggesting that the solver works to some extent. We conjecture that the deep
  plain nets may have exponentially low convergence rates, which impact the reducing of the training error. The
  reason for such optimization difficulties will be studied in the future."
- Confidence: high. Your recollection of both phrases is exact. Per-toy note (4.5): the paper does **not** claim
  residual connections solve vanishing gradients; it says the problem it attacks is something else. Safe: "Later
  analysis showed the identity path also gives the backward signal a road with slope exactly 1 (F6.7), which is
  one reason very deep residual nets train" — and pair it with Veit (F6.10).

**F6.4 The ILSVRC 2015 result.** Same paper.
- Abstract: "On the ImageNet dataset we evaluate residual nets with a depth of up to 152 layers—8× deeper than VGG
  nets [41] but still having lower complexity. An ensemble of these residual nets achieves 3.57% error on the
  ImageNet test set. This result won the 1st place on the ILSVRC 2015 classification task."
- §4.1: "Our 152-layer ResNet has a single-model top-5 validation error of 4.49%. This single-model result
  outperforms all previous ensemble results (Table 5). We combine six models of different depth to form an
  ensemble (only with two 152-layer ones at the time of submitting). This leads to 3.57% top-5 error on the test
  set (Table 5). This entry won the 1st place in ILSVRC 2015."
- The paper also reports first places on ImageNet detection, ImageNet localization, COCO detection and COCO
  segmentation.
- Confidence: high. Per-toy note: 3.57% is the **ensemble** of six models; the single 152-layer net's figure is
  4.49% top-5 on **validation**. Don't write "a 152-layer network got 3.57%".

**F6.5 The 1202-layer CIFAR-10 experiment.** Same paper, §4.2 "Exploring Over 1000 layers":
- "We explore an aggressively deep model of over 1000 layers. We set n = 200 that leads to a 1202-layer network,
  which is trained as described above. Our method shows no optimization difficulty, and this 10^3-layer network
  is able to achieve training error <0.1% (Fig. 6, right). Its test error is still fairly good (7.93%, Table 6)."
  (The text layer reads "103-layer"; the original is a superscript, 10³.)
- "But there are still open problems on such aggressively deep models. The testing result of this 1202-layer
  network is worse than that of our 110-layer network, although both have similar training error. We argue that
  this is because of overfitting. The 1202-layer network may be unnecessarily large (19.4M) for this small
  dataset."
- Confidence: high. Per-toy note (4.5): a fair, honest drawer line: "they trained one 1,202 layers deep; it
  learned its training set almost perfectly but tested worse than their 110-layer net."

**F6.6 Skip connections before ResNet, in the ResNet paper's own words.** Same paper, §2 "Related Work":
- "Practices and theories that lead to shortcut connections [2, 34, 49] have been studied for a long time. An early
  practice of training multi-layer perceptrons (MLPs) is to add a linear layer connected from the network input to
  the output [34, 49]."
- "Concurrent with our work, "highway networks" [42, 43] present shortcut connections with gating functions [15].
  These gates are data-dependent and have parameters, in contrast to our identity shortcuts that are
  parameter-free. When a gated shortcut is "closed" (approaching zero), the layers in highway networks represent
  non-residual functions. On the contrary, our formulation always learns residual functions; our identity
  shortcuts are never closed, and all information is always passed through, with additional residual functions to
  be learned. In addition, highway networks have not demonstrated accuracy gains with extremely increased depth
  (e.g., over 100 layers)."
- Confidence: high. Per-toy note (4.5): don't write "ResNet invented skip connections".

**F6.6b Where ResNet's shortcuts were not plain copies (added by the builder, 23 Dec 2026, after GPT's review).**
Same paper, §3.3: "The identity shortcuts (Eqn.(1)) can be directly used when the input and output are of the same
dimensions (solid line shortcuts in Fig. 3). When the dimensions increase (dotted line shortcuts in Fig. 3), we
consider two options: (A) The shortcut still performs identity mapping, with extra zero entries padded for
increasing dimensions" … and §4.1 compares "(A) zero-padding shortcuts are used for increasing dimensions" with
projection shortcuts. Read in the arXiv v1 text layer. Confidence: high. Per-toy note (4.5): "always exactly the
input" overstates; "in most blocks simply copied the input; where a block changed size, zero-padding or a
projection" is safe.

**F6.7 Why the identity path helps the backward signal (He et al., "Identity Mappings").** He, Zhang, Ren & Sun,
"Identity Mappings in Deep Residual Networks", ECCV 2016, LNCS pp. 630–645, DOI
[10.1007/978-3-319-46493-0_38](https://doi.org/10.1007/978-3-319-46493-0_38) (Crossref). Read in arXiv v3
("ECCV 2016 camera-ready"), https://arxiv.org/abs/1603.05027 , §2 "Analysis of Deep Residual Networks" and §3.
- Setup: the original unit is "y_l = h(x_l) + F(x_l, W_l), (1) x_{l+1} = f(y_l). (2)" and "in [1] f is ReLU. The
  function h is set as an identity mapping: h(x_l) = x_l." Then: "If f is also an identity mapping: x_{l+1} ≡ y_l,
  we can put Eqn.(2) into Eqn.(1) and obtain: x_{l+1} = x_l + F(x_l, W_l). (3)" and, recursively, "x_L = x_l +
  Σ_{i=l}^{L−1} F(x_i, W_i), (4)".
- Eq. (5): "∂E/∂x_l = ∂E/∂x_L · ∂x_L/∂x_l = ∂E/∂x_L (1 + ∂/∂x_l Σ_{i=l}^{L−1} F(x_i, W_i))."
- "Eqn.(5) indicates that the gradient ∂E/∂x_l can be decomposed into two additive terms: a term of ∂E/∂x_L that
  propagates information directly without concerning any weight layers, and another term of ∂E/∂x_L (∂/∂x_l Σ F)
  that propagates through the weight layers. The additive term of ∂E/∂x_L ensures that information is directly
  propagated back to any shallower unit l. Eqn.(5) also suggests that it is unlikely for the gradient ∂E/∂x_l to be
  canceled out for a mini-batch, because in general the term ∂/∂x_l Σ F cannot be always -1 for all samples in a
  mini-batch. This implies that the gradient of a layer does not vanish even when the weights are arbitrarily
  small."
- The conditions matter: "Our derivations reveal that if both h(x_l) and f(y_l) are identity mappings, the signal
  could be directly propagated from one unit to any other units, in both forward and backward passes." In the
  original ResNet, f is ReLU, so the clean result holds strictly for the new "pre-activation" unit this paper
  proposes (its abstract: "when using identity mappings as the skip connections and after-addition activation").
- Scaled shortcut, §3: "Let's consider a simple modification, h(x_l) = λ_l x_l, to break the identity shortcut"
  giving eq. (8) with first term ∏λ_i. "For an extremely deep network (L is large), if λ_i > 1 for all i, this
  factor can be exponentially large; if λ_i < 1 for all i, this factor can be exponentially small and vanish,
  which blocks the backpropagated signal from the shortcut and forces it to flow through the weight layers. This
  results in optimization difficulties as we show by experiments." And for gating or 1×1 convolutions on the
  shortcut, the first term becomes ∏h′_i, which "may also impede information propagation and hamper the training
  procedure".
- Abstract result: "We report improved results using a 1001-layer ResNet on CIFAR-10 (4.62% error) and
  CIFAR-100, and a 200-layer ResNet on ImageNet."
- Confidence: high (arXiv camera-ready). Per-toy note (4.5): the toy's "local slope of the sum is 1 + the layer's
  own slope" is exactly the per-block version of eq. (5). Two honest limits from the paper itself: (a) "unlikely
  … to be canceled out **for a mini-batch**", i.e., the argument is statistical over many examples; for one
  example the layer's slope can be −1 and the sum's slope 0 (F7.3); (b) it needs the shortcut to be a pure
  identity (λ = 1). "Does not vanish even when the weights are arbitrarily small" is about small weights, where
  F′ → 0 and the factor → 1.

**F6.7b Where the activation goes: "ReLU before addition" was tried and did worse (added 24 Dec 2026, answering
Gemini's review of Toy 4.5).** Same paper (arXiv v3, ECCV camera-ready), §4.1 "On the Usage of Activation
Functions" and Table 2, text extracted from the arXiv PDF on 24 Dec 2026.
- "ReLU before addition. A naïve choice of making f into an identity mapping is to move the ReLU before addition
  (Fig. 4(c)). However, this leads to a non-negative output from the transform F, while intuitively a “residual”
  function should take values in (−∞, +∞). As a result, the forward propagated signal is monotonically
  increasing. This may impact the representational ability, and the result is worse (7.84%, Table 2) than the
  baseline."
- Table 2, CIFAR-10 test error (%), ResNet-110 / ResNet-164: original unit, Fig. 4(a), 6.61 / 5.93; BN after
  addition, 4(b), 8.17 / 6.50; ReLU before addition, 4(c), 7.84 / 6.14; ReLU-only pre-activation, 4(d), 6.71 /
  5.91; full pre-activation, 4(e), 6.37 / 5.46.
- The recommended unit: "we view the activation functions (ReLU and BN) as “pre-activation” of the weight layers,
  in contrast to conventional wisdom of “post-activation”."
- Per-toy note (4.5): the toy's block is y = f(w·x + b) + x, a layer that ends in its bend with nothing after the
  sum, so for the S and ReLU it can only add (F ≥ 0): structurally the 4(c) arrangement, not the recommended
  pre-activation unit. The shortcut itself is clean (slope exactly 1), which is the part of the paper's advice it
  does follow. Unsafe wording: "the form He and colleagues recommended" (the page said this until v0.3).
- Confidence: high (text extracted from the PDF; the 4(c) ResNet-164 figure, 6.14, is worse than the original's
  5.93 too).

**F6.8 What the +1 does and doesn't guarantee (computed, F7.3).** Over 10 layers with per-layer factor 1 + F′:
F′ = +0.05 gives 1.63; F′ = +0.125 gives 3.25; F′ = −0.1 gives 0.35; F′ = −0.5 gives 0.00098; F′ = −1 gives 0;
F′ = +0.5 gives 57.7. A plain chain with slope 0.05 per layer gives 9.8 × 10^−14. The identity road on its own
always multiplies by exactly 1.
- Confidence: high (arithmetic). Safe wording: "a skip keeps one road whose slope is exactly 1, so the backward
  signal always has a way through that no layer can shrink. The total can still shrink or grow, because each
  layer's own slope is added to that 1." Unsafe: "the +1 guarantees the signal never fades".

**F6.9 Highway networks: gated shortcuts, months before ResNet.**
- Srivastava, Greff & Schmidhuber, "Highway Networks", arXiv 1505.00387, v1 submitted **3 May 2015** (arXiv
  API), presented at the ICML 2015 Deep Learning Workshop. Abstract: "We refer to networks with this
  architecture as highway networks, since they allow unimpeded information flow across several layers on
  information highways. The architecture is characterized by the use of gating units which learn to regulate the
  flow of information through a network. Highway networks with hundreds of layers can be trained directly using
  stochastic gradient descent and with a variety of activation functions". §1: the gating "is inspired by Long
  Short Term Memory recurrent neural networks"; "In preliminary experiments, we found that highway networks as
  deep as 900 layers can be optimized using simple Stochastic Gradient Descent (SGD) with momentum."
- Its equations: "y = H(x, W_H)· T(x, W_T) + x · C(x, W_C). (2) We refer to T as the transform gate and C as the
  carry gate"; with C = 1 − T, the layer's Jacobian is I when T = 0 and H′ when T = 1 (eqs. 4–5).
- Srivastava, Greff & Schmidhuber, "Training Very Deep Networks", arXiv 1507.06228, v1 **22 July 2015**; NeurIPS
  2015 (proceedings record not opened). Abstract: "Our so-called highway networks allow unimpeded information
  flow across many layers on information highways. They are inspired by Long Short-Term Memory recurrent
  networks and use adaptive gating units to regulate the information flow. Even with hundreds of layers, highway
  networks can be trained directly through simple gradient descent."
- Dates for comparison: ResNet arXiv v1 **10 Dec 2015**; Identity Mappings v1 16 Mar 2016.
- Priority, neutrally: He et al. call highway networks "Concurrent with our work" (F6.6). Schmidhuber's essay
  calls ResNet "an open-gated Highway Net variant" ("ResNets are like Highway Nets whose gates are always open")
  and says highway nets came "7 months" earlier (arXiv 2005.05744). The dates are facts; "variant" vs
  "concurrent" is contested.
- Confidence: high for quotes and arXiv dates. Keep the dispute off the page. Safe: "Highway networks (May 2015)
  used gated shortcuts; ResNet (December 2015) used plain, always-open ones."

**F6.10 Veit, Wilber & Belongie (2016): residual nets as many paths, mostly short.** "Residual Networks Behave
Like Ensembles of Relatively Shallow Networks", NeurIPS 2016, arXiv 1605.06431 (v2 read; v1 20 May 2016).
- Abstract: "we propose a novel interpretation of residual networks showing that they can be seen as a collection
  of many paths of differing length." "Finally, and most surprising, most paths are shorter than one might
  expect, and only the short paths are needed during training, as longer paths do not contribute any gradient.
  For example, most of the gradient in a residual network with 110 layers comes from paths that are only 10-34
  layers deep. Our results reveal one of the key characteristics that seem to enable the training of very deep
  networks: Residual networks avoid the vanishing gradient problem by introducing short paths which can carry
  gradient throughout the extent of very deep networks."
- §1, the sentence that keeps copy honest: "Our results could provide a first explanation: residual networks do
  not resolve the vanishing gradient problem by preserving gradient flow throughout the entire depth of the
  network. Rather, they enable very deep networks by shortening the effective paths. For now, short paths still
  seem necessary to train very deep networks."
- §3: "Each path is a unique configuration of which residual module to enter and which to skip. … It follows that
  residual networks have 2^n paths connecting input to output layers." (Text layer reads "2n"; it is 2 to the n.)
- §4: "The results show that the gradient magnitude of a path decreases exponentially with the number of modules
  it went through in the backward pass". "Surprisingly, almost all of the gradient updates during training come
  from paths between 5 and 17 modules long. These are the effective paths, even though they constitute only 0.45%
  of all paths through this network." (54-module network.)
- Confidence: high (arXiv). Per-toy note (4.5): this is the best single source for a "Did you know?" line: "n
  skips make 2ⁿ routes, and most of the learning signal travels the short ones." It also says, in the authors'
  words, that the long routes still fade.

---

## 7. Computed numbers (Python 3.13 floats, IEEE 754 binary64; cross-checked in Node.js)

Python floats and JavaScript Numbers are the same IEEE 754 binary64 doubles (F3.1), so these numbers are what a
browser toy will see, except in the last digits of the tiny-h rows (F3.3). Script run 23 Dec 2026.

**F7.1 Sigmoid and its slope.**

| z | σ(z) | σ′(z) |
|---|---|---|
| 0 | 0.500000 | **0.250000** (maximum; grid search over −10…10 confirms) |
| 0.5 | 0.622459 | 0.235004 |
| 1 | 0.731059 | 0.196612 |
| 2 | 0.880797 | 0.104994 |
| 3 | 0.952574 | 0.045177 |
| 5 | 0.993307 | 0.006648 |
| −5 | 0.006693 | 0.006648 |

**F7.2 The best case for a sigmoid chain: 0.25 per layer.**

| layers n | 0.25^n |
|---|---|
| 1 | 0.25 |
| 2 | 0.0625 |
| 5 | 9.77 × 10^−4 |
| 10 | 9.54 × 10^−7 (about one millionth; Aggarwal's slide: "≈ 10^−6") |
| 20 | 9.09 × 10^−13 |
| 30 | 8.67 × 10^−19 |

**F7.3 Chains with weights, and skip sums.**

| Chain | Per layer | After 10 layers |
|---|---|---|
| w·σ′(0) with w = 4 | 1.0 (the threshold: exceeds 1 only if \|w\| > 4) | 1 |
| w = 6, z held at 0 | 1.5 | 57.665 (and 1.5^20 = 3325.3) |
| w = 6, z = 2 | 0.630 | 0.0098 |
| no bias, input 1 (z = w): best possible w·σ′(w) | 0.224 (at w ≈ 1.54) | 3.2 × 10^−7 |
| skip, 1 + F′, F′ = +0.05 | 1.05 | 1.629 |
| skip, F′ = 0.25 × 0.5 = +0.125 | 1.125 | 3.247 |
| skip, F′ = −0.1 | 0.9 | 0.349 |
| skip, F′ = −0.5 | 0.5 | 0.00098 |
| skip, F′ = −1 | 0 | 0 |
| skip, F′ = +0.5 | 1.5 | 57.665 |
| plain, slope 0.05 (no skip) | 0.05 | 9.77 × 10^−14 |
| plain, slope 0.125 (no skip) | 0.125 | 9.31 × 10^−10 |
| identity road alone | 1 | 1 |

(Without a bias, the input sets how far a sigmoid factor can go: with input y the best factor is 0.224/y, so it
passes 1 only when y < 0.224. Computed for y = 1, 0.5, 0.25, 0.1: 0.224, 0.448, 0.896, 2.239.)

**F7.4 Finite differences of σ at x = 0.5, exact slope σ′(0.5) = 0.2350037122015945.** Absolute error of each
estimate, and Aggarwal's ρ = |G_e − G_a|/|G_e + G_a| for each.

| h | forward error | centered error | forward ρ | centered ρ |
|---|---|---|---|---|
| 1e-1 | 3.03 × 10^−3 | 1.61 × 10^−4 | 6.5 × 10^−3 | 3.4 × 10^−4 |
| 1e-2 | 2.89 × 10^−4 | 1.61 × 10^−6 | 6.2 × 10^−4 | 3.4 × 10^−6 |
| 1e-3 | 2.88 × 10^−5 | 1.61 × 10^−8 | 6.1 × 10^−5 | 3.4 × 10^−8 |
| 1e-4 | 2.88 × 10^−6 | 1.60 × 10^−10 | 6.1 × 10^−6 | 3.4 × 10^−10 |
| 1e-5 | 2.88 × 10^−7 | 3.96 × 10^−13 (Node.js: 5.16 × 10^−12) | 6.1 × 10^−7 | 8.4 × 10^−13 |
| 1e-6 | 2.88 × 10^−8 | 1.07 × 10^−11 | 6.1 × 10^−8 | 2.3 × 10^−11 |
| 1e-7 | 3.49 × 10^−9 | 1.56 × 10^−10 | 7.4 × 10^−9 | 3.3 × 10^−10 |
| 1e-8 | 4.29 × 10^−9 | 4.29 × 10^−9 | 9.1 × 10^−9 | 9.1 × 10^−9 |
| 1e-9 | 2.90 × 10^−8 | 2.90 × 10^−8 | 6.2 × 10^−8 | 6.2 × 10^−8 |
| 1e-10 | 5.84 × 10^−7 | 2.90 × 10^−8 | 1.2 × 10^−6 | 6.2 × 10^−8 |
| 1e-11 | 1.39 × 10^−5 | 8.36 × 10^−6 | 3.0 × 10^−5 | 1.8 × 10^−5 |
| 1e-12 | 8.05 × 10^−5 | 2.50 × 10^−5 | 1.7 × 10^−4 | 5.3 × 10^−5 |
| 1e-13 | 7.47 × 10^−4 | 1.92 × 10^−4 | 1.6 × 10^−3 | 4.1 × 10^−4 |
| 1e-14 | 1.86 × 10^−3 | 1.86 × 10^−3 | 4.0 × 10^−3 | 4.0 × 10^−3 |
| 1e-15 | 1.30 × 10^−2 | 4.26 × 10^−2 | 2.8 × 10^−2 | 8.3 × 10^−2 |

- Reading it: for large h, the forward error shrinks 10× per step (O(h)) and the centered error 100× per step
  (O(h²)), as CS231n and Baydin say (F2.1, F2.4). Below about 1e-8 (forward) and 1e-5 (centered), round-off takes
  over and the error grows again; at h = 1e-15 both estimates are wrong in the second or third digit. The best
  rows sit near √ε ≈ 1.5 × 10^−8 and ∛ε ≈ 6 × 10^−6 (F3.5, F7.5).
- Node.js matched every row to the digits shown except the centered error at h = 1e-5 (F3.3).

**F7.5 Machine epsilon and 0.1 + 0.2.**
- ε = 2.220446049250313 × 10^−16 = 2^−52 (Python `sys.float_info.epsilon == 2.0**-52` → True; Node.js
  `Number.EPSILON === 2**-52` → true). √ε = 1.4901 × 10^−8; ∛ε = 6.0555 × 10^−6.
- `0.1 + 0.2` → 0.30000000000000004 in both Python and Node.js; `0.1 + 0.2 === 0.3` is **false** in Node.js
  (`== 0.3` is False in Python). The difference is 5.55 × 10^−17.
- The double nearest 0.1 is exactly 0.1000000000000000055511151231257827021181583404541015625.
- Confidence: high for all of section 7 (computed; script and outputs in the session, numbers transcribed).

---

## Possible history-drawer stories

**S1. The man who made computers agree on arithmetic (Toy 2.5).** Supported sentences:
- Before there was a standard, computers did floating-point arithmetic in different ways, so the same FORTRAN
  program could "give very different results when recompiled and run on another computer." (F4.2)
- In 1977 a mathematician named William Kahan joined an IEEE effort to write a standard for computer arithmetic.
  (F4.2)
- Most people expected the committee to adopt an existing company's approach; instead Kahan persuaded it to adopt
  a new design based on his work for Intel. (F4.2)
- It became IEEE 754 in 1985, and he won the Turing Award, computing's top prize, in 1989. (F4.1, F4.2)
- His Turing citation says he "dedicated himself to "making the world safe for numerical computations!"" (F4.1)
- The numbers in this toy are IEEE 754 doubles; JavaScript's rulebook says so. (F3.1)
- He takes personal credit for just two pieces: a flag that says "this result was rounded" and NaN, "Not a
  Number", for answers like 0/0. (F4.2)
- Avoid: "Kahan invented floating point." "Father of Floating Point" is a nickname he "has often been called"
  (F4.2).

**S2. The thesis in German, and the carousel (Toy 4.2; links to 4.5).** Supported sentences:
- In June 1991, Sepp Hochreiter, a student at the Technical University of Munich, finished his diploma thesis,
  written in German. (F5.2)
- It asked why networks that loop back on themselves find it so hard to learn from something that happened many
  steps ago. (F5.2)
- His answer: the learning signal travelling back is multiplied by a long chain of factors, so it shrinks or grows
  exponentially, and starting with small weights makes it tiny. (F5.2)
- In the same thesis he built a unit with a fixed connection to itself, so the signal could pass back without
  shrinking. (F5.2)
- In 1997, Hochreiter and Jürgen Schmidhuber, who had supervised the thesis, published LSTM. Its heart is the
  "constant error carousel", a unit that passes its value to itself with weight 1.0. (F5.2, F5.3)
- Bengio, Simard and Frasconi published a closely related analysis in 1994; the deep learning textbook says the
  problem "was independently discovered by separate researchers". (F5.4, F5.8)
- Avoid: "went unnoticed", "first to discover vanishing gradients", "proved" (Low list; F5.12; F5.2).

**S3. 152 layers (Toy 4.5).** Supported sentences:
- In 2015 a team at Microsoft Research won the ImageNet image-recognition contest (ILSVRC) with residual networks.
  (F6.4; affiliation on the Identity Mappings paper, F6.7)
- Their networks were up to 152 layers deep, "8× deeper than VGG nets", and an ensemble of them got 3.57% top-5
  error on the test set. (F6.4)
- They found that simply stacking more ordinary layers made training error go up, not down, and it wasn't
  overfitting. (F6.2)
- Their fix was to let each block add its own small change to its input: output = F(x) + x. (F6.1)
- They also trained a network 1,202 layers deep. (F6.5)
- Avoid: "the first very deep network" (highway networks, May 2015, F6.9); "solved vanishing gradients" (F6.3);
  "human-level" (Commonly misstated 15).

**S4 (optional). Werbos's advice from 1990 (Toy 2.5).** Supported sentence: one of backpropagation's pioneers,
Paul Werbos, wrote in 1990 that "it is a good idea to test one's gradient calculations using explicit
perturbations in order to be sure that there is no bug in one's code." That's this toy. (F2.5)

**S5 (optional). The two cardinal sins (Toy 2.5, a quote card rather than a story).** A 2018 survey notes that the
nudge-and-compare method "commits both cardinal sins of numerical analysis: "thou shalt not add small numbers to
big numbers", and "thou shalt not subtract numbers which are approximately equal"." (F2.4)

---

## Commonly misstated, in one place (the copy avoids these)

1. **"Aggarwal §4.3.1 covers vanishing gradients."** It is §4.3.2 "The Vanishing and Exploding Gradient
   Problems", p. 124. §4.3.1 is "Geometric Understanding of the Effect of Gradient Ratios". (F1.1)
2. **"ResNets solved the vanishing gradient problem."** The ResNet paper says vanishing/exploding gradients had
   been "largely addressed by normalized initialization … and intermediate normalization layers", and that its
   degradation problem is "unlikely to be caused by vanishing gradients" (plain nets with BN had "healthy norms").
   Veit et al.: residual nets "do not resolve the vanishing gradient problem by preserving gradient flow throughout
   the entire depth". (F6.3, F6.10)
3. **"The +1 guarantees the gradient never vanishes."** He et al.: "unlikely … to be canceled out for a
   mini-batch". For one example, 1 + F′ can be 0 or negative, and the product over many layers can still shrink or
   grow (F7.3). What is guaranteed: one road with slope exactly 1, if the shortcut is a pure identity (λ = 1).
   (F6.7, F6.8)
4. **"Bigger weights rescue a sigmoid chain" / "big weights make it explode" without a caveat.** Hochreiter &
   Schmidhuber: "the use of larger initial weights will not help", because the slope "goes to zero "faster" than
   the absolute weight can grow". A sigmoid factor exceeds 1 only if |w| > 4 and the unit sits near its steepest
   point. (F5.3, F5.11)
5. **"ReLU fixes vanishing gradients."** A partial fix (Aggarwal's word): slope 1 when on, 0 when off ("cannot
   learn … on examples for which their activation is zero"); weights still multiply; "a bad initialization can
   still hamper the learning". (F1.4, F5.6, F5.7)
6. **"Xavier/Glorot initialization makes sigmoid nets safe" or "is the ReLU initialization."** Glorot & Bengio
   derive it for symmetric activations with f′(0) = 1 in a linear regime; He et al. derive variance 2/n for ReLU
   and say the linear assumption "is invalid for ReLU". (F5.5, F5.6)
7. **"Bengio et al. 1994 showed this for deep feedforward networks."** It is about recurrent networks and long
   time spans ("information latching"). Same for Hochreiter 1991 and Pascanu 2013. Glorot & Bengio 2010 is the
   feedforward one. (F5.2, F5.4, F5.5, F5.9)
8. **Who discovered vanishing gradients, stated as settled.** Hochreiter 1991 and Bengio et al. 1994 both, with a
   live priority dispute; Goodfellow et al.: "independently discovered". Pascanu et al.'s "Introduced in Bengio et
   al. (1994)" is one side. (F5.12)
9. **"Deep feedforward nets always suffer the vanishing gradient problem."** Goodfellow et al.: "even very deep
   feedforward networks can largely avoid" it, citing Sussillo (2014); the repeated-same-matrix case (recurrent
   nets) is the pronounced one. (F5.8)
10. **"A smaller h is always better" / "one-sided is wrong."** Smaller h eventually makes it worse (round-off;
    F2.3, F2.4, F7.4). One-sided is what Aggarwal's slides use; CS231n calls it "(bad, do not use)". Present both
    honestly; prefer centered with a sourced reason. (F1.3, F2.6)
11. **One relative-error formula with one threshold.** Aggarwal: |G_e − G_a|/|G_e + G_a| < 10^−6 (10^−3 with
    ReLU). CS231n: |f′_a − f′_n|/max(|f′_a|, |f′_n|), with a graded scale (1e-7 happy, 1e-4 OK with kinks, 1e-2
    probably wrong). Don't mix one formula with the other's thresholds. (F2.6)
12. **"Number.EPSILON is the smallest number JavaScript can store."** It is the gap between 1 and the next double
    (2^−52); the smallest positive value is Number.MIN_VALUE ≈ 5 × 10^−324. (F3.2)
13. **"Kahan invented floating point."** Floating point predates him; he led the design behind IEEE 754 and "has
    often been called" its father. His Turing citation is "for his fundamental contributions to numerical
    analysis". (F4.1, F4.2)
14. **"ResNet invented skip connections" / "Highway networks came after ResNet."** ResNet says shortcut
    connections "have been studied for a long time"; Highway Networks were posted 3 May 2015, ResNet 10 Dec 2015.
    (F6.6, F6.9)
15. **"ResNet reached human-level accuracy" / "the first to beat humans."** Aggarwal's slide says "Human-level
    performance with top-5 error rate of 3.6%". The "human-level" comparison was claimed earlier, in February
    2015, by the same group's PReLU paper (4.94%: "surpasses for the first time the reported human-level
    performance (5.1% in [22])"), and the 5.1% figure itself was not checked here. Keep "human-level" off. (F1.5,
    F5.6; Low list)
16. **"A 152-layer network got 3.57%."** 3.57% (test, top-5) is an ensemble of six models; the single 152-layer
    model got 4.49% (validation, top-5). (F6.4)
17. **Hochreiter's thesis "was about deep networks" in today's feedforward sense, or "advised by Schmidhuber"
    alone.** It is about recurrent nets and learning across time; the title page names Prof. W. Brauer as
    "Aufgabensteller" and Dr. Jürgen Schmidhuber as "Betreuer". (F5.2)
18. **The citation for LSTM's carousel as "weight 1".** The paper says identity activation **and** w_jj = 1.0;
    the product f′·w = 1.0 is the requirement, not the weight alone. (F5.3)

## Low / unverified, keep off the page

- **Aggarwal 2nd-ed body text** of §2.6.3, §4.3.2, §4.4.3 and §9.4.5 (contents only). In particular, whether the
  2nd ed. keeps the one-sided difference, ρ = |G_e − G_a|/|G_e + G_a|, 10^−6 and 10^−3 (verified only in his
  1st-ed slides, F1.3). The 1st-ed **book** text was not read either (slides only).
- **Textbook derivations of the optimal step** (Nocedal & Wright, *Numerical Optimization*, 2nd ed., §8.1;
  Press et al., *Numerical Recipes* §5.7). Not read (NR's PDF is DRM-locked; N&W not reachable). The √ε / ∛ε
  rule is supported by Shi et al. (F3.5) and by our own numbers (F7.4) instead.
- **"Hochreiter's thesis went largely unnoticed (because it was in German)."** The only support found is
  Schmidhuber's own writing ("Back then, few people were interested", about his lab's 1990–91 work generally) and
  a blog. He supervised the thesis. Not neutral; keep off.
- **Hochreiter, Bengio, Frasconi & Schmidhuber (2001)**, "Gradient flow in recurrent nets: the difficulty of
  learning long-term dependencies" (in Kolen & Kremer, eds., *A Field Guide to Dynamical Recurrent Networks*):
  not read. Hochreiter (1998), "The vanishing gradient problem during learning recurrent neural nets and problem
  solutions", *IJUFKS* 6(2): only its abstract and reference list read (https://www.bioinf.jku.at/publications/older/2304.pdf).
- **Bengio, Frasconi & Simard (1993)** (cited by Goodfellow et al. alongside 1994): not read.
- **Sussillo (2014)**, the source for "very deep feedforward networks can largely avoid" the problem: not read;
  only Goodfellow et al.'s summary.
- **Bradley (2009)** thesis (Glorot & Bengio's source for decreasing back-propagated gradients): not read.
- **The ImageNet "human-level" 5.1% figure** (Russakovsky et al. 2015 / Karpathy's annotation): not read.
- **NeurIPS proceedings versions** of "Training Very Deep Networks" (2015) and Veit et al. (2016), and the
  **CVPR / ECCV typeset versions** of the two ResNet papers: I read the arXiv versions (v1 for ResNet, the ECCV
  camera-ready v3 for Identity Mappings). Wording in the typeset versions was not compared line by line.
- **The live ACM Turing page for Kahan** (blocked to automated readers; Wayback snapshot of 20 May 2026 read).
  If copy quotes the citation, a human click on https://amturing.acm.org/award_winners/kahan_1023746.cfm before
  publishing is cheap insurance.
- **Goldberg's 1991 journal text** word for word (read in Oracle's "edited reprint").
- **Schmidhuber's priority claims** (highway vs ResNet, 1991 vs 1994): his position, quoted in F5.12 and F6.9 so
  the desk knows the dispute exists; not facts for the page.
- **Specific pre-1985 machine stories** (which computers rounded how, e.g., IBM hexadecimal, Cray without a guard
  digit). Goldberg mentions Cray systems lacking a guard digit; anything more specific was not checked.
- **The origin of the phrase "dying ReLU"** (not sourced; Aggarwal titles §4.4.2 "Dying Neurons and "Brain
  Damage"" and his slide says "Neuron is permanently dead!").
- **Mozer (1990/1992)** fixed time constants, mentioned by both the thesis and the LSTM paper: not read.
