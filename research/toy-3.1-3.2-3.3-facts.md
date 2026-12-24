# Facts packet: Toys 3.1, 3.2 and 3.3 ("Four Ways to Draw a Line", "More Than Two Kinds", "Squeeze and Rebuild")

*v1.1 · 24 Dec 2026 · Flame Johnson (plane builder) (v1.1: MC9, one-versus-the-rest, for Gemini's
review of Toy 3.2). This file holds sources, not copy. Every fact
below was checked against the source named, on 23 Dec 2026, unless its confidence line says
otherwise. Facts that earlier packets already verified are cited there and not redone:
`toy-1.2-1.3-1.8-facts.md` (perceptron rule and convergence, P1–P3), `toy-1.4-1.5-1.6-facts.md`
(softmax history F2, calibration F4, hinge/slack F5, Bishop on squared error F6.5, log loss F6.4,
Legendre F7), `toy-2.3-2.4-2.6-facts.md` (Widrow & Hoff 1960 and Widrow 2005, F5.1–F5.3; Cauchy 1847,
F3), `toy-01-facts.md` (Verhulst and the logistic curve, F4.1), `toy-1.9-facts.md` (MNIST made at
AT&T Bell Labs, F2–F3).*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

**Reading notes.** Several old PDFs are scans with OCR text layers (Widrow & Hoff 1960, Widrow &
Lehr 1990, Cortes & Vapnik 1995, Baldi & Hornik 1989, Pearson 1901, Boser et al. 1992). Every quote
from those was checked against the rendered page image, not only the text layer, unless marked
"(text layer)". Where an OCR layer dropped a symbol (≠, α, μ) I restored it and say so.

**Two corrections to the brief's citations.** (1) Cox 1958 is pp. **215–232**, not 215–242
(Crossref record, LR1). (2) Rosset, Zhu & Hastie, *JMLR* 5:941–973 (2004) is titled "Boosting as a
Regularized Path to a Maximum Margin Classifier". "Margin Maximizing Loss Functions" is a different
paper by the same three authors, *NIPS 16* (2003), pp. 1237–1244 (LR8). Cite the one you mean.

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**A1. Chapter 3 section numbers, titles and start pages** (Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1, Contents pp. XIV ff., read 23 Dec
2026). Chapter 3 is "Machine Learning with Shallow Neural Networks", pp. 73–117 (chapter page,
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_3).

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 3.1 | Introduction | 73 | |
| 3.2 | Neural Architectures for Binary Classification Models | 75 | 3.1 |
| 3.2.1 | Revisiting the Perceptron | 75 | 3.1 |
| 3.2.2 | Least-Squares Regression | 76 | 3.1 |
| 3.2.2.1 | Widrow-Hoff Learning | 78 | 3.1 |
| 3.2.2.2 | Closed Form Solutions | 79 | 3.1 |
| 3.2.3 | Support Vector Machines | 79 | 3.1 |
| 3.2.4 | Logistic Regression | 81 | 3.1 |
| 3.2.5 | Comparison of Different Models | 82 | 3.1 |
| 3.3 | Neural Architectures for Multiclass Models | 84 | 3.2 |
| 3.3.1 | Multiclass Perceptron | 84 | 3.2 |
| 3.3.2 | Weston-Watkins SVM | 85 | 3.2 |
| 3.3.3 | Multinomial Logistic Regression (Softmax Classifier) | 86 | 3.2 |
| 3.4 | Unsupervised Learning with Autoencoders | 88 | 3.3 |
| 3.4.1 | Linear Autoencoder with a Single Hidden Layer | 89 | 3.3 |
| 3.4.1.1 | Connections with Singular Value Decomposition | 91 | 3.3 |
| 3.4.1.2 | Sharing Weights in the Encoder and Decoder | 91 | 3.3 |
| 3.4.2 | Nonlinear Activation Functions and Depth | 92 | 3.3 |
| 3.4.3 | Application to Visualization | 93 | |
| 3.4.4 | Application to Outlier Detection | 95 | 3.3 |
| 3.4.5 | Application to Multimodal Embeddings | 95 | |
| 3.4.6 | Benefits of Autoencoders | 96 | |
| 3.5 | Recommender Systems | 96 | |
| 3.8 / 3.9 | Summary / Bibliographic Notes and Software Resources | 113 / 113 | |

- Elsewhere in the book: 1.2.2 "What Objective Function Is the Perceptron Optimizing?" p. 8 (Toy
  1.2 packet A1); 6.3.2 "Classification with Hinge Loss" p. 224 and 6.4.2 "Kernel SVM Is a Special
  Case of RBF Networks" p. 228 (front matter). 3.7.3 "Multinomial Model" (p. 112) is about graph
  embeddings, not the softmax classifier (Toy 1.4 packet F1.1).
- Confidence: high for titles and pages. I read the contents, not the chapter bodies (paywalled), so
  the pages may say "Aggarwal §3.2.3 covers support vector machines" but never claim which figure,
  example or notation he uses inside a section. The 3.2–3.3 rows agree with Toy 1.4's table.

**A2. What the preface says Chapter 3 is for** (Preface, pp. VII–VIII, same PDF): "Many traditional
machine learning models can be understood as special cases of neural learning. Understanding the
relationship between traditional machine learning and neural networks is the first step to
understanding the latter. The simulation of various machine learning models with neural networks is
provided in Chapter 3. This will give the analyst a feel of how neural networks push the envelope of
traditional machine learning algorithms." Confidence: high.

**A3. The chapter's own opening** (abstract shown free on the Springer chapter page, read
23 Dec 2026): "Conventional machine learning often uses optimization and gradient-descent methods for
learning parameterized models. Neural networks are also parameterized models that are learned with
continuous optimization methods. In all these cases, the machine learning model constructs a loss
function in closed form, and gradient descent is used in order to learn the optimal parameters."
That's all the preview shows; the rest is "a preview of subscription content". Confidence: high.
- Useful framing for all three toys: four models, one recipe (a score, a loss, a descent). The pages
  can say Aggarwal frames these classic models as one-layer neural networks; they shouldn't
  paraphrase anything beyond A2–A3.

---

## 2. The perceptron, revisited (Toy 3.1)

**PC1. It stops at the first line that makes no mistakes; which line depends on where it starts
and the order it sees the points.** Bishop, C. M. (2006), *Pattern Recognition and Machine
Learning*, Springer, §4.1.7, p. 194. Free PDF from Microsoft Research:
https://www.microsoft.com/en-us/research/uploads/prod/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf
- Quote (p. 194): "Even when the data set is linearly separable, there may be many solutions, and
  which one is found will depend on the initialization of the parameters and on the order of
  presentation of the data points. Furthermore, for data sets that are not linearly separable, the
  perceptron learning algorithm will never converge."
- Convergence theorem and its limits: Toy 1.2 packet P2–P3 (Novikoff 1963). Confidence: high.

**PC2. Its implicit loss is the perceptron criterion, max(0, −y·score).** See E1 (section 6).

---

## 3. Least squares and Widrow–Hoff (Toy 3.1)

**LS1. The Widrow–Hoff rule learns from the error *before* the threshold, not the thresholded
answer.** Widrow, B., & Hoff, M. E., Jr. (1960). Adaptive switching circuits. *IRE WESCON Convention
Record*, Part 4, pp. 96–104. Scan: https://isl.stanford.edu/~widrow/papers/c1960adaptiveswitching.pdf
(page images read). No DOI (conference record).
- Quote (p. 98, §E): "The error signal measured and used in adaption of the neuron of Fig. 1 is the
  difference between the desired output and the sum before quantization. This error is indicated by
  ε in Fig. 9. The actual neuron error, indicated by ε_n in Fig. 9, is the difference between the
  neuron output and the desired output."
- And what they knew they were doing (p. 98): "The objective of adaption is the following. Given a
  collection of input patterns and the associated desired outputs, find the best set of weights a₀,
  a₁, ...a_m to minimize the mean square of the neuron error, ε̄_n². Individual neuron errors could
  only have the values of +2, 0, and −2 with a two-level quantizer. Minimization of ε̄_n² is therefore
  equivalent to minimizing the average number of neuron errors." Then: "The simple adaption procedure
  described in this paper minimizes ε̄² rather than ε̄_n²." (They go on to argue, under a Gaussian
  assumption on the error, that the two minimizations agree; that argument is theirs, under their
  assumption.)
- Inputs and targets were ±1 (p. 96): "The binary input signals on the individual lines have values
  of +1 or −1, rather than the usual values of 1 or 0." The reference switch tells the machine
  "whether the desired output for the particular input pattern is +1 or -1" (p. 97).
- A nice detail (p. 97): "In the actual machine, the quantizer is not built in as a device but is
  accomplished by the operator in viewing the output meter."
- Confidence: high. (Toy 2.3 packet F5.1 has the p. 98 quote too, plus the p. 99 gradient-estimate
  equation.)

**LS2. Widrow's 1990 statement of what LMS minimizes.** Widrow, B., & Lehr, M. A. (1990). 30 years
of adaptive neural networks: perceptron, Madaline, and backpropagation. *Proceedings of the IEEE*
78(9), 1415–1442. DOI [10.1109/5.58323](https://doi.org/10.1109/5.58323) (Crossref checked). Author
copy: https://isl.stanford.edu/people/widrow/papers/j199030years.pdf (page images checked).
- Quote (p. 1417): "In signal processing applications, the most popular method for adapting the
  weights is the simple LMS (least mean square) algorithm [58], [59], often called the Widrow-Hoff
  delta rule [42]. This algorithm minimizes the sum of squares of the linear errors over the training
  set. The linear error ε_k is defined to be the difference between the desired response d_k and the
  linear output s_k, during presentation k."
- And how it differs from the perceptron (p. 1424): "The learning rule for the α-Perceptron is very
  similar to LMS, but its behavior is in fact quite different." The perceptron rule uses the
  "quantizer error", "defined to be the difference between the desired response and the output of
  the quantizer" (p. 1425, eq. 17).
- Confidence: high.

**LS3. Even on data a line *can* split, the least-squares rule may not split it.** Widrow & Lehr
(1990), p. 1424, §B "Nonlinear Rules": "The α-LMS algorithm is a linear rule that makes error
corrections that are proportional to the error. It is known [105] that in some cases this linear rule
may fail to separate training patterns that are linearly separable."
- This is the inventor saying so; it pairs with Bishop's picture (LS4). Confidence: high.

**LS4. Squared error with ±1 targets punishes points that are "too correct", so they pull the line.**
Bishop (2006), §4.1.3 "Least squares for classification", pp. 185–186, and Fig. 4.4 (p. 186).
- Quotes (p. 185): "We have already seen that least-squares solutions lack robustness to outliers,
  and this applies equally to the classification application, as illustrated in Figure 4.4. Here we
  see that the additional data points in the right-hand figure produce a significant change in the
  location of the decision boundary, even though these point would be correctly classified by the
  original decision boundary in the left-hand figure. The sum-of-squares error function penalizes
  predictions that are ‘too correct’ in that they lie a long way on the correct side of the decision
  boundary." ("these point" [sic].)
- Fig. 4.4 caption (p. 186): "...extra data points are added at the bottom left of the diagram,
  showing that least squares is highly sensitive to outliers, unlike logistic regression."
- §7.1.2, p. 338: squared error "has the property, however, of placing increasing emphasis on data
  points that are correctly classified but that are a long way from the decision boundary on the
  correct side."
- The algebra the toy uses: with y = ±1, (y − s)² = (1 − y·s)², so a point at margin m = y·s costs
  (1 − m)²: zero at m = 1, and growing again past it (m = 3 costs 4, m = 5 costs 16). Our arithmetic.
- Confidence: high (Toy 1.4 packet F6.5 has the same Bishop quotes).

**LS5. It still classifies.** Widrow and Hoff's ADALINE was a classifier trained with this rule
(LS1; H1), and Bishop calls the least-squares discriminant usable but flawed: "even as a discriminant
function (where we use it to make decisions directly and dispense with any probabilistic
interpretation) it suffers from some severe problems" (p. 185). Confidence: high. Copy: "least
squares can draw a good line on tidy data; its trouble is points that are far on the right side".

**LS6. Where LMS came from, in Widrow's own two tellings (they differ slightly).**
- 2005: the gradient idea came first. "In the course of discussion, a new idea 'popped up'' about
  differentiating the expression for the error to find the gradient. ... The new idea used the square
  of a single value of error in place of the mean squared error." (Widrow 2005, p. 102; Toy 2.3
  packet F5.2.) His equation (2), checked on the page image: W_{k+1} = W_k + 2μ ε_k X_k, with
  ε_k = d_k − X_kᵀ W_k, "where μ is known as the *learning rate*."
- 1990: the gradient interpretation came later. Widrow & Lehr (1990, p. 1423): "In fact, the LMS
  algorithm had existed for several months as an error-reduction rule before it was discovered that
  the algorithm uses an instantaneous gradient to follow the path of steepest descent and minimize
  the mean-square error of the training set. It was then given the name 'LMS' (least mean square)
  algorithm."
- Confidence: high that each source says this. The page should quote one, attributed, or say
  "Widrow later recalled"; don't merge them.

**LS7. Perceptron and LMS were found the same year, independently.** Widrow & Lehr (1990, p. 1425):
"It is interesting to note that Rosenblatt's Perceptron learning rule was first presented in 1960
[106], and Widrow and Hoff's LMS rule was first presented the same year, a few months later [59].
These rules were developed independently in 1959." Confidence: high (their claim; Rosenblatt's own
dating is in Toy 1.1/1.2 packets).

---

## 4. Support vector machines (Toy 3.1)

**SVM1. The street is 2/‖w‖ wide.** Cortes, C., & Vapnik, V. (1995). Support-vector networks.
*Machine Learning* 20(3), 273–297. DOI [10.1007/BF00994018](https://doi.org/10.1007/BF00994018).
Free PDF from Springer (page images checked). Affiliation: "AT&T Bell Labs., Holmdel, NJ 07733, USA".
- With constraints y_i(w·x_i + b) ≥ 1 (eq. 10), p. 278: "The optimal hyperplane w₀·x + b₀ = 0 (11)
  is the unique one which separates the training data with a maximal margin: it determines the
  direction w/|w| where the distance between the projections of the training vectors of two
  different classes is maximal". Then eq. (13): ρ(w₀, b₀) = 2/|w₀| = 2/√(w₀·w₀).
- p. 279: "This means that the optimal hyperplane is the unique one that minimizes w·w under the
  constraints (10). Constructing an optimal hyperplane is therefore a quadratic programming problem."
- Confidence: high.

**SVM2. Only the support vectors decide the line.**
- Cortes & Vapnik, p. 275: "An optimal hyperplane is here defined as the linear decision function
  with maximal margin between the vectors of the two classes, see Fig. 2. It was observed that to
  construct such optimal hyperplanes one only has to take into account a small amount of the training
  data, the so called *support vectors*, which determine this margin."
- Fig. 2 caption (p. 275): "An example of a separable problem in a 2 dimensional space. The support
  vectors, marked with grey squares, define the margin of largest separation between the two
  classes."
- p. 279: "Vectors x_i for which y_i(w·x_i + b) = 1 will be termed *support vectors*."
- Bishop, Fig. 7.1 caption (p. 327): "The location of this boundary is determined by a subset of the
  data points, known as support vectors, which are indicated by the circles."
- **With a soft margin, support vectors also include points inside the street and on the wrong
  side.** Bishop §7.1.1, p. 334: "If a_n < C, then (7.31) implies that μ_n > 0, which from (7.28)
  requires ξ_n = 0 and hence such points lie on the margin. Points with a_n = C can lie inside the
  margin and can either be correctly classified if ξ_n ≤ 1 or misclassified if ξ_n > 1." (μ, ξ, ≤
  restored; dropped in the text layer.)
- Confidence: high. Copy: "only points on the edge of the street, inside it, or on the wrong side
  move the line" (not "only points on the edge").

**SVM3. The soft margin, and Cortes & Vapnik did use that term.** Toy 1.4 packet F5.1 (their §3,
pp. 280–281: "Let us call this solution *the soft margin hyperplane*"; slack constraints
y_i(w·x_i + b) ≥ 1 − ξ_i). Abstract (p. 273): "The idea behind the support-vector network was
previously implemented for the restricted case where the training data can be separated without
errors. We here extend this result to non-separable training data." Slack = hinge: Toy 1.4 F5.2
(Bishop eqs. 7.44–7.45). Confidence: high.

**SVM4. A soft-margin SVM is still pulled by wrong-side points, boundedly.** Bishop §7.1.1, p. 332:
"Note that while slack variables allow for overlapping class distributions, this framework is still
sensitive to outliers because the penalty for misclassification increases linearly with ξ."
- And a hard-margin SVM is *very* sensitive to an odd point near the boundary. Boser, B. E., Guyon,
  I. M., & Vapnik, V. N. (1992). A training algorithm for optimal margin classifiers. *Proceedings of
  the Fifth Annual Workshop on Computational Learning Theory* (COLT '92), pp. 144–152. DOI
  [10.1145/130385.130401](https://doi.org/10.1145/130385.130401) (Crossref checked). Read in an
  archived course copy:
  https://web.archive.org/web/2024id_/https://classes.engr.oregonstate.edu/eecs/fall2023/ai534-400/extra/boser-1992.pdf
  Quote (§3.1, page image checked): "Figure 2 compares the decision boundary for a maximum margin and
  mean squared error (MSE) cost functions. Unlike the MSE based decision function which simply ignores
  the outlier, optimal margin classifiers are very sensitive to atypical patterns that are close to
  the decision boundary." (The rest of the paragraph is garbled in the scan's text layer; its gist is
  that such points are easy to spot by their large coefficients and remove.)
- Intro (text layer; ligatures restored): "It will be demonstrated that maximizing the margin amounts
  to minimizing the maximum loss, as opposed to some average quantity such as the mean squared
  error."
- Rousseeuw, P. J., & Hubert, M. (2018). Anomaly detection by robust statistics. *WIREs Data Mining
  and Knowledge Discovery* 8(2), e1236. DOI [10.1002/widm.1236](https://doi.org/10.1002/widm.1236)
  (Crossref checked); read as arXiv:1707.09752v2: "An SVM classifier with an unbounded kernel, e.g. a
  linear kernel, is not robust and suffers the same problems as traditional linear classifiers."
- Confidence: high. This is the toy's lesson stated by others: far-correct points don't matter to
  the SVM; near or wrong-side points do, each with a capped pull.

**SVM5. Boser, Guyon & Vapnik (1992) said "supporting patterns".** Abstract: "The solution is
expressed as a linear combination of supporting patterns. These are the subset of training patterns
that are closest to the decision boundary." They credit the "generalized portrait" method in Vapnik
(1982) for maximum-margin hyperplanes and Aizerman, Braverman & Rozonoer (1964) for potential
functions. Cortes & Vapnik (1995) use "support vectors". Confidence: high (abstract and
references read; ligatures restored in "classifiers").

**SVM6. "Widest street" is Patrick Winston's teaching phrase.** MIT 6.034 Artificial Intelligence,
Fall 2010, Lecture 16 "Learning: Support Vector Machines", MIT OpenCourseWare transcript:
https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/72f5baea84b5c219b932e04ccb377179_PwhiWxHK8o.pdf
(read; course page
https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/resources/lecture-16-learning-support-vector-machines/).
- p. 3: "And that line is drawn with a view toward putting in the widest street that separates the
  positive samples from the negative samples. That's why I call it the widest street approach."
- p. 10: "And I discovered to my delight and amazement that the width of the street is 2 over the
  magnitude of w."
- Confidence: high for his wording. He says "I call it"; I found no claim that he coined the street
  picture, so the page says "as Patrick Winston taught it at MIT", not "Winston invented".
  (Transcripts are auto-generated and contain errors, e.g. "a purchase of learning" on p. 1; the two
  quoted lines read cleanly.)

**SVM7. Solving the dual two multipliers at a time (SMO).** Platt, J. C. (1998). *Sequential Minimal
Optimization: A Fast Algorithm for Training Support Vector Machines*. Microsoft Research Technical
Report MSR-TR-98-14, April 21, 1998.
https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tr-98-14.pdf (read).
- Abstract: "SMO breaks this large QP problem into a series of smallest possible QP problems. These
  small QP problems are solved analytically, which avoids using a time-consuming numerical QP
  optimization as an inner loop."
- §2: "For the standard SVM QP problem, the smallest possible optimization problem involves two
  Lagrange multipliers, because the Lagrange multipliers must obey a linear equality constraint. At
  every step, SMO chooses two Lagrange multipliers to jointly optimize, finds the optimal values for
  these multipliers, and updates the SVM to reflect the new optimal values".
- Confidence: high.

**SVM8. The "maximal violating pair" rule the toy uses.**
- Fan, R.-E., Chen, P.-H., & Lin, C.-J. (2005). Working set selection using second order information
  for training support vector machines. *JMLR* 6, 1889–1918.
  https://www.jmlr.org/papers/volume6/fan05a/fan05a.pdf (read). §2.1, pp. 1890–1891: "Currently a
  popular way to select the working set B is via the 'maximal violating pair:'" ... "This working set
  was first proposed in Keerthi et al. (2001) and is used in, for example, the software LIBSVM (Chang
  and Lin, 2001)."
- Keerthi, S. S., Shevade, S. K., Bhattacharyya, C., & Murthy, K. R. K. (2001). Improvements to
  Platt's SMO algorithm for SVM classifier design. *Neural Computation* 13(3), 637–649. DOI
  [10.1162/089976601300014493](https://doi.org/10.1162/089976601300014493). Abstract (via Crossref):
  "This article points out an important source of inefficiency in Platt's sequential minimal
  optimization (SMO) algorithm that is caused by the use of a single threshold value. Using clues from
  the KKT conditions for the dual problem, two threshold parameters are employed to derive
  modifications of SMO."
- Confidence: high (Fan et al. read; Keerthi abstract only, body not read).

**SVM9. When it happened.** Cortes & Vapnik (p. 275): "The conceptual part of this problem was solved
in 1965 (Vapnik, 1982) for the case of *optimal hyperplanes* for separable classes." p. 276: "In 1992
it was shown (Boser, Guyon, & Vapnik, 1992), that the order of operations for constructing a decision
function can be interchanged" (the kernel route). The soft margin is the 1995 paper's contribution
(SVM3). Confidence: high for what Cortes & Vapnik wrote. I did not read Vapnik (1982) or the 1960s
papers.

---

## 5. Logistic regression (Toys 3.1 and 3.2)

**LR1. Cox 1958.** Cox, D. R. (1958). The regression analysis of binary sequences. *Journal of the
Royal Statistical Society, Series B* 20(2), **215–232**. DOI
[10.1111/j.2517-6161.1958.tb00292.x](https://doi.org/10.1111/j.2517-6161.1958.tb00292.x).
- Summary (publisher's abstract via Crossref): "A sequence of 0's and 1's is observed and it is
  suspected that the chance that a particular trial is a 1 depends on the value of one or more
  independent variables. Tests and estimates for such situations are considered, dealing first with
  problems in which the independent variable is preassigned and then with independent variables that
  are functions of the sequence. There is a considerable amount of earlier work, which is reviewed."
- Confidence: high for the record and summary; body not read, so the page shouldn't claim Cox
  "invented logistic regression" (see LR2, H3).

**LR2. Berkson coined "logit" in 1944.** Berkson, J. (1944). Application of the logistic function to
bio-assay. *JASA* 39(227), 357–365. DOI
[10.1080/01621459.1944.10500699](https://doi.org/10.1080/01621459.1944.10500699) (Crossref checked;
text not read).
- Cramer, J. S. (2002). *The Origins of Logistic Regression*. Tinbergen Institute Discussion Paper
  TI 2002-119/4, https://papers.tinbergen.nl/02119.pdf (read; its text layer is letter-shifted and
  drops ligatures, so I decoded it; quotes restore "first"), §3, PDF p. 10: "in 1944 he turned his
  attention to the statistical methodology of bio-assay and proposed the use of the logistic, coining
  the term 'logit' by analogy to the 'probit' of Bliss (for which he was initially much derided)."
  Also: "Wilson was probably the first to publish an application of the logistic in bio-assay in
  Wilson and Worcester (1943), just before Berkson (1944)."
- PDF p. 13: "Analyses linking binary discrete responses to several covariates became known as
  logistic regression."
- Confidence: medium (careful secondary; Berkson's own wording unread). Cramer's own bibliography
  misprints Berkson 1944 as volume 9; Crossref says 39.

**LR3. The curve is Verhulst's.** Toy 01 packet F4.1 (named *logistique* in 1845). Confidence: high
there.

**LR4. The loss.** log(1 + e^(−y·score)) = −log σ(y·score): Toy 1.4 packet F6.4 (Bishop eq. 7.48).
A score of 0 costs ln 2 ≈ 0.693.

**LR5. Every point pulls, but far-correct points barely.** The gradient of the log loss for one point
is −y·σ(−y·score)·x, so a point's pull is proportional to σ(−m) with m = y·score. Bishop (2006,
§4.3.2, eq. 4.91, p. 206): "the contribution to the gradient from data point n is given by the
‘error’ y_n − t_n between the target value and the prediction of the model, times the basis function
vector φ_n." Computed 23 Dec 2026 (Python `math`):

| margin m = y·score | log loss | log pull σ(−m) | hinge max(0, 1−m) | perceptron max(0, −m) | squared (1−m)² |
|---|---|---|---|---|---|
| −3 | 3.0486 | 0.9526 | 4 | 3 | 16 |
| −1 | 1.3133 | 0.7311 | 2 | 1 | 4 |
| 0 | 0.6931 | 0.5000 | 1 | 0 | 1 |
| 1 | 0.3133 | 0.2689 | 0 | 0 | 0 |
| 2 | 0.1269 | 0.1192 | 0 | 0 | 1 |
| 3 | 0.0486 | 0.0474 | 0 | 0 | 4 |
| 5 | 0.0067 | 0.0067 | 0 | 0 | 16 |
| 10 | 0.0000454 | 0.0000454 | 0 | 0 | 81 |

- Reading the table: past m = 1 the hinge and perceptron ignore a point completely; log loss nearly
  does; squared error *grows*. That's the whole of Toy 3.1 in numbers. Confidence: high (computed).

**LR6. On data a line can split perfectly, plain (unpenalized) logistic regression has no best
answer: the weights grow without bound.**
- Bishop (2006, §4.3.2, p. 206): "It is worth noting that maximum likelihood can exhibit severe
  over-fitting for data sets that are linearly separable. This arises because the maximum likelihood
  solution occurs when the hyperplane corresponding to σ = 0.5, equivalent to wᵀφ = 0, separates the
  two classes and the magnitude of w goes to infinity." ... "Maximum likelihood provides no way to
  favour one such solution over another, and which solution is found in practice will depend on the
  choice of optimization algorithm and on the parameter initialization." ... "The singularity can be
  avoided by inclusion of a prior and finding a MAP solution for w, or equivalently by adding a
  regularization term to the error function."
- Soudry et al. (2018, below, p. 2): the logistic loss and cross-entropy "do not admit finite
  minimizers on separable problems. Instead, to drive the loss toward zero and thus minimize it, the
  norm of the predictor must diverge toward infinity."
- Albert, A., & Anderson, J. A. (1984). On the existence of maximum likelihood estimates in logistic
  regression models. *Biometrika* 71(1), 1–10. DOI
  [10.1093/biomet/71.1.1](https://doi.org/10.1093/biomet/71.1.1). I saw only short abstract excerpts
  through a fetch tool (the OUP page blocks scripts): they "prove existence theorems by considering
  the possible patterns of data points", sorted into "complete separation, quasicomplete separation
  and overlap"; "Our results suggest general rules for identifying infinite parameter estimates in
  log linear models for frequency tables." The abstract itself doesn't state the non-existence result
  in words.
- Confidence: high (Bishop, Soudry); medium for Albert & Anderson (standard citation, abstract only).
  This is why Toy 3.1's logistic learner carries a small penalty.

**LR7. Gradient descent on plain logistic regression heads toward the SVM's direction, slowly.**
Soudry, D., Hoffer, E., Nacson, M. S., Gunasekar, S., & Srebro, N. (2018). The implicit bias of
gradient descent on separable data. *JMLR* 19(70), 1–57.
https://jmlr.org/papers/volume19/18-188/18-188.pdf (read; CC-BY 4.0).
- Abstract: "We examine gradient descent on unregularized logistic regression problems, with
  homogeneous linear predictors on linearly separable datasets. We show the predictor converges to the
  direction of the max-margin (hard margin SVM) solution. ... Furthermore, we show this convergence is
  very slow, and only logarithmic in the convergence of the loss itself."
- **The bias caveat (p. 6):** with an intercept added as a constant input, the limit is "argmin
  ‖w‖² + b² s.t. y_n(wᵀx_n + b) ≥ 1, which is not the L2 max margin (SVM) solution ... where we do not
  have a b² penalty in the objective." Also: "We emphasize that this bias is specific to gradient
  descent, and changing the optimization algorithm, e.g. using adaptive learning rate methods such as
  ADAM ... changes this implicit bias." (p. 2)
- Confidence: high. Copy must say "in direction", "slowly", and not claim it lands on the toy's SVM
  line when the bias is treated differently.

**LR8. With a shrinking penalty, regularized logistic regression approaches the max-margin line.**
Rosset, S., Zhu, J., & Hastie, T. (2004). Margin maximizing loss functions. *Advances in Neural
Information Processing Systems 16* (NIPS 2003), pp. 1237–1244.
https://papers.neurips.cc/paper_files/paper/2003/file/0fe473396242072e84af286632d3f0ff-Paper.pdf
(read; pages from the proceedings metadata).
- Abstract: "We formulate and prove a sufficient condition for the solutions of regularized loss
  functions to converge to margin maximizing separators, as the regularization vanishes. This
  condition covers the hinge loss of SVM, the exponential loss of AdaBoost and logistic regression
  loss."
- Discussion: "Knowing that these algorithms 'converge', as regularization vanishes, to the same model
  (provided they use the same regularization) is an interesting insight."
- Caveats: it's a limit as the penalty → 0, for separable data, and "the same regularization" matters.
  If the toy penalizes w but not the bias for both logistic and SVM, the two lines should approach
  each other as the penalty shrinks; if one penalizes the bias and the other doesn't, they approach
  different lines (compare LR7). That last sentence is my inference from LR7–LR8, not a quote:
  medium.
- The JMLR paper the brief cited (Rosset, Zhu & Hastie 2004, *JMLR* 5:941–973, "Boosting as a
  Regularized Path to a Maximum Margin Classifier", read) proves the l1 version for boosting
  (exponential and binomial log-likelihood). Confidence: high for both.

**LR9. Wrong-side points still pull logistic regression hard.** Bishop (2006, §4.3.5, p. 212):
"Because such points can lie a long way to the wrong side of the ideal decision boundary, they can
seriously distort the classifier." (Context: outliers from measurement errors or mislabelling.)
Confidence: high. Pair with LR5: far-correct points fade, far-wrong points pull with nearly full
strength (σ(−m) → 1).

---

## 6. The losses, side by side (Toy 3.1)

**E1. The perceptron criterion.** Bishop (2006, §4.1.7, p. 193): "The perceptron criterion
associates zero error with any pattern that is correctly classified, whereas for a misclassified
pattern x_n it tries to minimize the quantity −wᵀφ(x_n)t_n." His eq. (4.54) sums −wᵀφ_n t_n over the
misclassified set; per point that is max(0, −t·score). Stochastic gradient descent on it, eq. (4.55),
is the perceptron rule (p. 194).
- LeCun, Y., Chopra, S., Hadsell, R., Ranzato, M., & Huang, F. J. (2006). A tutorial on energy-based
  learning. In G. Bakir et al. (eds.), *Predicting Structured Data*, MIT Press. Author PDF v1.0,
  August 19, 2006: http://yann.lecun.com/exdb/publis/pdf/lecun-06.pdf (read; page image checked),
  §3.2 "Two-Class Classifier", p. 18. With a linear model "the perceptron loss becomes:
  L_perceptron(W, S) = (1/P) Σ (sign(WᵀΦ(Xⁱ)) − Yⁱ) WᵀΦ(Xⁱ), (36) and the stochastic gradient descent
  update rule becomes the familiar perceptron learning rule". (Each wrong point contributes 2|score|,
  twice Bishop's criterion; right points contribute 0.)
- Collobert, R., & Bengio, S. (2004). Links between perceptrons, MLPs and SVMs. *Proceedings of
  ICML 2004*, p. 23 ff. DOI [10.1145/1015330.1015415](https://doi.org/10.1145/1015330.1015415)
  (Crossref checked). Read in a course copy:
  https://www.cl.uni-heidelberg.de/courses/ws14/deepl/CollobertBengio04.pdf. §2 (page image): "the
  original Perceptron algorithm (Rosenblatt, 1957) is equivalent to the use of the criterion
  Q(f_θ(x_l), y_l) = |−y_l f_θ(x_l)|₊ . (8)" with |z|₊ = max(0, z).
- Confidence: high.

**E2. The hinge is the perceptron criterion with its corner moved from 0 to 1.** max(0, 1 − m) versus
max(0, −m) (algebra). Collobert & Bengio (2004, §2, text layer): "the Cross-Entropy criterion
z ↦ log(1 + exp(−z)) used for MLPs is a 'smooth' version of the 'hard' margin criterion z ↦ |1 − z|₊
used for SVMs". And: "With this criterion, it appears obvious that machines (respectively Perceptrons)
are equivalent to SVMs (resp. linear SVMs). Only the training method remains different". The hinge
without the weight penalty, trained by SGD, they call the "Margin Perceptron" (eq. 15, §4), adding
"Note that this algorithm is far from being new".
- LeCun et al. (2006, p. 18): "Using this loss with G_W(X) = WᵀX and a regularizer of the form ‖W‖²
  gives the familiar linear support vector machine." (Their printed eq. 37 reads
  "max(0, m + 2YⁱG_W(Xⁱ))"; the + is a sign slip for −. Don't copy the formula from there.)
- Gentile & Warmuth's 1998 "linear hinge loss" has its corner at 0, i.e. the perceptron criterion
  (Toy 1.4 packet F5.3). Confidence: high.

**E3. Bishop's one-picture comparison.** Bishop Fig. 7.5 (p. 337) plots hinge, rescaled logistic,
misclassification and squared error together; caption and text in Toy 1.4 F5.2 and LS4 above.
"Both the logistic error and the hinge loss can be viewed as continuous approximations to the
misclassification error." (p. 338). Confidence: high.

---

## 7. More than two kinds (Toy 3.2)

**MC1. One score per class, highest wins; borders are straight lines where two scores tie.** Bishop
(2006, §4.1.2, p. 183): "We can avoid these difficulties by considering a single K-class discriminant
comprising K linear functions of the form y_k(x) = w_kᵀx + w_k0 (4.9) and then assigning a point x to
class C_k if y_k(x) > y_j(x) for all j ≠ k. The decision boundary between class C_k and class C_j is
therefore given by y_k(x) = y_j(x) and hence corresponds to a (D − 1)-dimensional hyperplane defined
by (w_k − w_j)ᵀx + (w_k0 − w_j0) = 0. (4.10)" (≠ restored.)
- The "difficulties" are the ambiguous regions you get by gluing two-class lines together. Fig. 4.2
  caption (p. 183): "Attempting to construct a K class discriminant from a set of two class
  discriminants leads to ambiguous regions, shown in green." Bishop credits the point to Duda and
  Hart (1973). Confidence: high.

**MC2. Each class's region is convex (one piece, no dents).** Bishop (p. 183): "The decision regions
of such a discriminant are always singly connected and convex." Proof sketch (pp. 183–184): any point
on the segment between two points of R_k has y_k(x̂) = λy_k(x_A) + (1 − λ)y_k(x_B), which beats every
other class's score because both ends do; "Thus R_k is singly connected and convex." (p. 184).
- Applies to softmax too: softmax doesn't change which score is largest (Toy 1.4 packet F3.5 for the
  order-preserving point), so its winner regions are these same regions. Confidence: high.

**MC3. Two classes: the same thing as Toy 3.1's single line.** Bishop (p. 184): "Note that for two
classes, we can either employ the formalism discussed here, based on two discriminant functions y₁(x)
and y₂(x), or else use the simpler but equivalent formulation described in Section 4.1.1 based on a
single discriminant function y(x)."
- Softmax with two classes is the sigmoid of the score difference: e^{a₁}/(e^{a₁} + e^{a₂}) =
  1/(1 + e^{−(a₁ − a₂)}) = σ(a₁ − a₂) (algebra). Goodfellow, Bengio & Courville (2016), *Deep
  Learning*, §6.2.2.3, https://www.deeplearningbook.org/contents/mlp.html, p. 180: softmax "can be
  seen as a generalization of the sigmoid function, which was used to represent a probability
  distribution over a binary variable." p. 183: "We can thus impose a requirement that one element of
  z be fixed. For example, we can require that z_n = 0. Indeed, this is exactly what the sigmoid unit
  does. Defining P(y = 1 | x) = σ(z) is equivalent to defining P(y = 1 | x) = softmax(z)₁ with a
  two-dimensional z and z₁ = 0." (As printed in the web version; with z₁ fixed at 0 the identity holds
  for softmax(z)₂, so the index looks like a slip. Quote the first two sentences, not the last.)
- Confidence: high.

**MC4. Softmax classifier = multinomial logistic regression.** Aggarwal's own title, §3.3.3
"Multinomial Logistic Regression (Softmax Classifier)" (A1). Bishop §4.3.4 "Multiclass logistic
regression" (p. 209): "the posterior probabilities are given by a softmax transformation of linear
functions of the feature variables". Softmax naming (Bridle 1989–90), Gibbs, Luce: Toy 1.4 packet
F2.1–F2.5. Shares add to 1 but are not automatically chances (calibration): Toy 1.4 F2.6, F4.1–F4.2.
Confidence: high.
- History (medium, via Cramer 2002, PDF p. 13): the multinomial logit's "multinomial generalization
  was first mooted by Cox (1966) and then, independently, by Theil (1969) who immediately saw its
  potential as a general approach to the modelling of shares." Theil, H. (1969), "A multinomial
  extension of the linear logit model", *International Economic Review* 10, 251–259 (Cramer's
  bibliography; not checked).

**MC5. The multiclass perceptron: raise the true class's score, lower the wrong winner's.** Crammer,
K., & Singer, Y. (2003). Ultraconservative online algorithms for multiclass problems. *JMLR* 3,
951–991. https://www.jmlr.org/papers/volume3/crammer03a/crammer03a.pdf (read).
- §3, p. 956: "For k classes we maintain a matrix M of k rows, one row per class. For each input
  instance x̄, the multiclass generalization of the Perceptron calculates the similarity-score between
  the instance and each of the k prototypes. The predicted label, ŷ, is the index of the row
  (prototype) of M which achieves the highest score". "If ŷ ≠ y the algorithm moves M̄_y toward x̄ by
  replacing M̄_y with M̄_y + x̄." (≠ restored.) Their version then subtracts x̄/|E| from every class
  in the "error set" E (classes scoring at least as high as the true one).
- The two-row update ("max update", the one the toy uses), §8, p. 975: it "changes only two of the
  prototypes on each round: the prototype M̄_y corresponding to the correct label y and the prototype
  M̄_r which attains the highest similarity-score. This update is therefore referred to as max update."
- Two classes reduce to the ordinary perceptron (abstract: "all the algorithms from the first family
  reduce to the Perceptron algorithm"). Confidence: high.

**MC6. It converges on data that one-score-per-class can split.** Crammer & Singer, Theorem 3
(p. 958, page image): for any algorithm in their family (which includes the max update), with
R = max_t ‖x̄ᵗ‖ and a unit-norm M* that "classifies the entire sequence correctly with margin
γ = min_t{M̄*_{yᵗ}·x̄ᵗ − max_{r≠yᵗ} M̄*_r·x̄ᵗ} > 0", "the number of mistakes that the algorithm makes is
at most 2R²/γ²." On p. 960 they add that "the bound of the above theorem reduces to the Perceptron's
mistake bound in the binary case (k = 2)." Confidence: high.

**MC7. Kesler's construction.** Crammer & Singer, Related Work (p. 953): "a multiclass version of the
Perceptron algorithm has already been provided in the widely read and cited book of Duda and Hart
(1973). The multicalss [sic] version in the book is called Kesler's construction." §4.2 (p. 961):
"Kesler's construction is attributed to Carl Kesler and was described by Nilsson (1965). The
construction reduces a multiclass classification problem to a binary problem by expanding each
instance in Rⁿ into an instance R^{n(k−1)}." and Kesler's update "amounts to a succession of our max
update". Confidence: medium for Duda & Hart and Nilsson (not read; via Crammer & Singer); high for
what Crammer & Singer say.

**MC8. Weston–Watkins (for completeness; Aggarwal §3.3.2).** Weston, J., & Watkins, C. (1999).
Support vector machines for multi-class pattern recognition. *ESANN 1999 Proceedings*, pp. 219–224.
https://www.esann.org/sites/default/files/proceedings/legacy/es1999-461.pdf (read). Abstract: "We
propose a formulation of the SVM that enables a multi-class pattern recognition problem to be solved
in a single optimisation." Confidence: high (abstract).

**MC9. One-versus-the-rest, said fairly (added 24 Dec 2026, Gemini's review).** Ryan Rifkin and
Aldebaro Klautau, "In defense of one-vs-all classification", *JMLR* 5 (2004): 101–141,
https://www.jmlr.org/papers/v5/rifkin04a.html (abstract read on the JMLR page). Their thesis: a
simple one-vs-all scheme is "as accurate as any other approach", on the condition that the binary
classifiers underneath are well-tuned, regularized ones such as support vector machines.
- What the page adds itself, from geometry rather than a source: three separately trained
  "X or not-X" lines share no scale, and when one kind's things sit inside the rubber band of the
  others (chase between nap and run away), no straight line splits "chase" from "not chase"
  (tests/multiclass.test.js checks a three-strip arrangement with the exact line checker, and that
  softmax sorts it).
- Confidence: high for the quoted phrase and its condition.

---

## 8. Squeeze and rebuild: linear autoencoders and PCA (Toy 3.3)

**AE1. A linear network trained on squared error has one best answer, the principal subspace, and
no other valleys.** Baldi, P., & Hornik, K. (1989). Neural networks and principal component analysis:
learning from examples without local minima. *Neural Networks* 2(1), 53–58. DOI
[10.1016/0893-6080(89)90014-2](https://doi.org/10.1016/0893-6080(89)90014-2). Scan from Baldi's site:
https://igb.uci.edu/~pfbaldi/publications/journals/1989/sdarticle.pdf (page images read).
- Abstract (p. 53): "We consider the problem of learning from examples in layered linear feed-forward
  neural networks using optimization methods, such as back propagation, with respect to the usual
  quadratic error function E of the connection weights. Our main result is a complete description of
  the landscape attached to E in terms of principal component analysis. We show that E has a unique
  minimum corresponding to the projection onto the subspace generated by the first principal vectors
  of a covariance matrix associated with the training patterns. All the additional critical points of
  E are saddle points (corresponding to projections onto subspaces generated by higher order
  vectors). The auto-associative case is examined in detail." (The scan's periods after "weights",
  "vectors)" and "detail" are faint; I've printed them.)
- Their main result, stated in the body (p. 54): "E has, up to equivalence, a unique local and global
  minimum corresponding to an orthogonal projection onto the subspace spanned by the first principal
  eigenvectors of a covariance matrix associated with the training patterns."
- Received 18 May 1988; affiliation University of California, San Diego. Confidence: high.

**AE2. "Unique" means the rebuild is unique, not the weights.** Baldi & Hornik (p. 54): "It is
important to notice from the onset that if C is any p × p invertible matrix, then AB = ACC⁻¹B =
(AC)(C⁻¹B). Therefore the matrices A and B are never unique since they can always be multiplied by
appropriate invertible matrices. Whenever uniqueness occurs it is in terms of the global map W = AB".
- With one hidden number (p = 1), C is any nonzero number: the encoder can be doubled and the
  decoder halved with the same rebuild. Our arithmetic.
- p. 56: "It is reasonable to think that for most solutions found by running a gradient descent
  algorithm on the function E, the final matrix C will not be the identity I_p. In fact, we even expect
  C to be rather 'random' looking. This is the main reason why the relation of auto-association to
  principal component analysis was not apparent in earlier simulations described in the literature".
- Bishop (2006, §12.4.2, p. 593) agrees: "Note, however, that these vectors need not be orthogonal or
  normalized."
- Confidence: high.

**AE3. Bourlard & Kamp (1988) got there first, by linear algebra.** Bourlard, H., & Kamp, Y. (1988).
Auto-association by multilayer perceptrons and singular value decomposition. *Biological Cybernetics*
59(4), 291–294. DOI [10.1007/BF00332918](https://doi.org/10.1007/BF00332918) (Springer metadata).
- Abstract (Springer page): "The multilayer perceptron, when working in auto-association mode, is
  sometimes considered as an interesting candidate to perform data compression or dimensionality
  reduction of the feature space in information processing applications. The present paper shows
  that, for auto-association, the nonlinearities of the hidden units are useless and that the optimal
  parameter values can be derived directly by purely linear techniques relying on singular value
  decomposition and low rank matrix approximation, similar in spirit to the well-known Karhunen-Loève
  transform."
- Baldi & Hornik's own comparison (p. 54): "An analysis of linear auto-association has been provided
  by Bourlard and Kamp (1988) based on singular value decomposition of matrices. However, their
  results for the linear case, which are comprised by ours, do not give a description of the landscape
  of E."
- Confidence: high (abstract and Baldi–Hornik's description; Bourlard–Kamp body not read).

**AE4. Bishop's textbook statement, with both citations.** Bishop (2006, §12.4.2, p. 593): "If the
hidden units have linear activations functions, then it can be shown that the error function has a
unique global minimum, and that at this minimum the network performs a projection onto the
M-dimensional subspace which is spanned by the first M principal components of the data (Bourlard and
Kamp, 1988; Baldi and Hornik, 1989)." And: "even with nonlinear hidden units, the minimum error
solution is again given by the projection onto the principal component subspace (Bourlard and Kamp,
1988)." (That second sentence is about one hidden layer with linear outputs; deeper nonlinear
autoencoders, which Bishop turns to next, can do more.) Confidence: high.

**AE5. Oja's single neuron finds the same first direction.** Oja, E. (1982). Simplified neuron model
as a principal component analyzer. *Journal of Mathematical Biology* 15(3), 267–273. DOI
[10.1007/BF00275687](https://doi.org/10.1007/BF00275687). Abstract (Springer page): "A simple linear
neuron model with constrained Hebbian-type synaptic modification is analyzed and a new class of
unconstrained learning rules is derived. It is shown that the model neuron tends to extract the
principal component from a stationary input vector sequence." Baldi & Hornik (p. 56) call it "exactly
the same result as the one obtained by Oja (1982) in a different setting". Confidence: high
(abstract).

**AE6. Pearson 1901: the line of closest fit minimizes perpendicular distances.** Pearson, K. (1901).
LIII. On lines and planes of closest fit to systems of points in space. *The London, Edinburgh, and
Dublin Philosophical Magazine and Journal of Science* (Series 6) 2(11), 559–572. DOI
[10.1080/14786440109462720](https://doi.org/10.1080/14786440109462720). Read on the publisher's scan
via an archived Zenodo copy:
https://web.archive.org/web/2024id_/https://zenodo.org/records/1430636/files/article.pdf (page images).
- p. 559: "(1) In many physical, statistical, and biological investigations it is desirable to
  represent a system of points in plane, three, or higher dimensioned space by the 'best-fitting'
  straight line or plane."
- Why not the ordinary regression line (p. 559): "the most probable stature of a man with a given
  length of leg l being s, the most probable length of leg for a man of stature s will not be l."
  And (2): "In many cases of physics and biology, however, the 'independent' variable is subject to
  just as much deviation or error as the 'dependent' variable."
- The criterion (p. 560): "Of course the term 'best fit' is really arbitrary; but a good fit will
  clearly be obtained if we make the sum of the squares of the perpendiculars from the system of
  points upon the line or plane a minimum." His figure draws the perpendiculars from P₁…Pₙ to a line
  AB.
- Through the centre (p. 561, italics his): "The best-fitting straight line for a system of points in
  a space of any order goes through the centroid of the system."
- Direction (p. 565): "Thus the best-fitting straight line for the system of points coincides in
  direction with the major axis of the correlation ellipse".
- Confidence: high.

**AE7. PCA's two definitions give one answer, and who gets which.** Bishop (2006, §12.1, p. 561):
"There are two commonly used definitions of PCA that give rise to the same algorithm. PCA can be
defined as the orthogonal projection of the data onto a lower dimensional linear space, known as the
*principal subspace*, such that the variance of the projected data is maximized (Hotelling, 1933).
Equivalently, it can be defined as the linear projection that minimizes the average projection cost,
defined as the mean squared distance between the data points and their projections (Pearson, 1901)."
- Hotelling, H. (1933). Analysis of a complex of statistical variables into principal components.
  *Journal of Educational Psychology* 24(6), 417–441, DOI
  [10.1037/h0071325](https://doi.org/10.1037/h0071325), and continued in 24(7), 498–520, DOI
  [10.1037/h0070888](https://doi.org/10.1037/h0070888) (Crossref for both; text not read). The
  phrase "principal components" is in his 1933 title; that he coined it is widely said but I didn't
  find it in a source I could read (medium).
- De Leeuw, J. (2013). *History of Nonlinear Principal Component Analysis*. UCLA Department of
  Statistics Papers, https://escholarship.org/uc/item/1vp9f9kz (read): "Principal Components Analysis
  (PCA) is often attributed to Hotelling [1933], but that is surely incorrect." "There is a
  full-fledged (although tedious) discussion of the technique in Pearson [1901]". He also points to
  "some modest PCA beginnings in Galton [1889]".
- Confidence: high for Bishop and de Leeuw as quoted. Copy: "Pearson (1901) found the line; Hotelling
  (1933) gave principal components their name and the variance view" is safe if "gave ... their name"
  is softened to "titled his paper with the name".

**AE8. The rebuild line passes through the middle of the points, if the network has biases.**
Pearson's centroid result (AE6). Baldi & Hornik's networks have no bias terms and their "covariance
matrix" is built from the raw patterns, so without biases (or centered data) the best one-number
rebuild is forced through the origin, the same pin Toy 1.3 shows for a line without a bias. The toy
should center the points or give encoder and decoder biases. Confidence: high for Pearson; the
no-bias consequence is our algebra (it parallels Toy 1.2 packet B1).

**AE9. Rebuild error is the distance to the line, and it's a classic outlier score.**
- After training to its best, a one-number linear autoencoder rebuilds each point at its
  perpendicular foot on the PCA line, so its rebuild error is the perpendicular distance (AE1, AE6).
  Rousseeuw & Hubert (2018; arXiv v2, "PCA outlier map") call this the orthogonal distance: "the
  orthogonal distance of each data point to the PCA subspace. This is just the Euclidean distance of
  the data point to its projection."
- Aggarwal §3.4.4 "Application to Outlier Detection" (A1, title only).
- Japkowicz, N., Myers, C., & Gluck, M. A. (1995). A novelty detection approach to classification.
  *Proceedings of IJCAI-95*, pp. 518–522 (pages from ijcai.org).
  https://www.ijcai.org/Proceedings/95-1/Papers/068.pdf (read). Abstract: "this approach consists of
  training an autoencoder to reconstruct positive input instances at the output layer and then using
  this autoencoder to recognize novel instances. Classification is possible, after training, because
  positive instances are expected to be reconstructed accurately while negative instances are not."
  (They scored "the sum of the absolute error" per input, not squared error.)
- Hawkins, S., He, H., Williams, G., & Baxter, R. (2002). Outlier detection using replicator neural
  networks. *DaWaK 2002*, LNCS 2454, pp. 170–180. DOI
  [10.1007/3-540-46145-0_17](https://doi.org/10.1007/3-540-46145-0_17). Abstract (Springer page): "We
  use replicator neural networks (RNNs) to provide a measure of the outlyingness of data records."
- Confidence: high (abstracts; Hawkins body not read).

**AE10. A big outlier drags the line toward itself, and can hide (masking).**
- Hubert, M., Rousseeuw, P. J., & Vanden Branden, K. (2005). ROBPCA: A new approach to robust principal
  component analysis. *Technometrics* 47(1), 64–79. DOI
  [10.1198/004017004000000563](https://doi.org/10.1198/004017004000000563). Read at
  https://www.asc.ohio-state.edu/statistics/statgen/joul_win2010/Robpca05.pdf. Abstract: "Classical
  PCA is based on the empirical covariance matrix of the data and hence is highly sensitive to
  outlying observations." §1 (p. 64): "Unfortunately, both the classical variance (which is being
  maximized) and the classical covariance matrix (which is being decomposed) are very sensitive to
  anomalous observations. Consequently, the first components are often attracted toward outlying
  points, and may not capture the variation of the regular observations."
- Rousseeuw & Hubert (2018, arXiv:1707.09752v2, Introduction): "classical methods can be affected by
  outliers so strongly that the resulting fitted model may not allow to detect the deviating
  observations. This is called the masking effect. Additionally, some good data points might even
  appear to be outliers, which is known as swamping." On PCA: bad leverage points "typically they
  [sic] have a large influence on classical PCA, as the eigenvectors will be tilted towards them."
  And a real case: "An analogous plot based on classical PCA (not shown) did not reveal the outliers,
  because they tilted the PCA subspace toward them."
- Candès, E. J., Li, X., Ma, Y., & Wright, J. (2011). Robust principal component analysis? *Journal of
  the ACM* 58(3), article 11, 1–37. DOI [10.1145/1970392.1970395](https://doi.org/10.1145/1970392.1970395)
  (Crossref). Quoted from arXiv:0912.3599v1 (2009), §1: "PCA is arguably the most widely used
  statistical tool for data analysis and dimensionality reduction today. However, its brittleness with
  respect to grossly corrupted observations often puts its validity in jeopardy – a single grossly
  corrupted entry in M could render the estimated L̂ arbitrarily far from the true L₀." (Published
  wording not checked.)
- Confidence: high. Copy: "a far-off point drags the line toward itself, which shrinks its own rebuild
  error; statisticians call outliers hiding this way 'masking'". (Strictly, masking is the fitted model
  failing to reveal outliers; the self-dragging case is one way it happens.)

---

## 9. History drawers (one or two per toy)

**H1 (Toy 3.1). ADALINE, the lunch-pail neuron, and the memistor.**
- The machine, the weekend build, the 4 × 4 switches and the letters: Toy 2.3 packet F5.1–F5.2 (Widrow
  & Hoff 1960 p. 97: "about the size of a lunch pail"; Widrow 2005: parts bought Saturday at "Zack
  Electronics in downtown Palo Alto", "By late Sunday afternoon, the single neuron was fabricated and
  working"). Widrow & Hoff 1960, p. 97 (page image): "The machine's total experience is stored in the
  values of the weights a₀...a₁₆." And p. 96: "The designer 'trains' the system to give the correct
  responses by 'showing' it examples of inputs and respective desired outputs. The more examples
  'seen', the better is the system performance."
- **The memistor.** Widrow, B. (1960). *An Adaptive "Adaline" Neuron Using Chemical "Memistors"*.
  Stanford Electronics Laboratories Technical Report No. 1553-2, October 17, 1960 (ONR Contract Nonr
  225(24)). Scan: https://isl.stanford.edu/~widrow/papers/t1960anadaptive.pdf (title page and Summary,
  p. iii, read as page images). Summary: "A new circuit element called a 'memistor' (a resistor with
  memory) has been devised that will have general use in adaptive circuits. With such an element it
  is possible to get an electronically variable gain control along with the memory required for
  storage of the system's experiences or training. ... The element consists of a resistive graphite
  substrate immersed in a plating bath. The resistance is reversibly controlled by electroplating."
  And: "It has been possible to train these neurons so that this training will remain effective for
  weeks."
- Widrow & Lehr (1990, p. 1420): "In the early 1960s, a 1000-weight Madaline I was built out of
  hardware [78] and used in pattern recognition research. The weights in this machine were memistors,
  electrically variable resistors developed by Widrow and Hoff which are adjusted by electroplating a
  resistive link [79]."
- **Hubel's correction** (Widrow & Lehr 1990, footnote 3, p. 1417): "In the neural network literature,
  such elements are often referred to as 'adaptive neurons.' However, in a conversation between David
  Hubel of Harvard Medical School and Bernard Widrow, Dr. Hubel pointed out that the Adaline differs
  from the biological neuron in that it contains not only the neural cell body, but also the input
  synapses and a mechanism for training them." The same page calls it the "adaptive linear element,"
  or Adaline (this settles Toy 2.3 packet's open item 9: Widrow himself used "adaptive linear" in
  1960, "adaptive linear element" in 1990, "adaptive linear neuron" in 2005).
- Confidence: high. Hoff later helped design the Intel 4004 (Toy 2.3 packet F5.3).

**H2 (Toy 3.1). The SVM at Bell Labs, tested on the digits that became MNIST.**
- Cortes and Vapnik wrote from "AT&T Bell Labs., Holmdel, NJ" (p. 273). Their large test (p. 287,
  page image): "The large database consists of 60,000 training and 10,000 test patterns, and is a
  50-50 mixture of the NIST training and test sets. The resolution of these patterns is 28 × 28
  yielding an input dimensionality of 784." Result (p. 289): "The combined performance of the ten
  classifiers on the test set is 1.1% error." They compared against "a linear classifier, a k =
  3-nearest neighbor classifier with 60,000 prototypes, and two neural networks specially constructed
  for digit recognition (LeNet1 and LeNet4)." That benchmark is the 1994 study that first used MNIST
  (Toy 1.9 packet F3.1, whose authors include Cortes, Guyon and Vapnik). Cortes & Vapnik don't name it
  "MNIST" in the paper.
- Boser (UC Berkeley), Guyon and Vapnik (AT&T Bell Laboratories) published the max-margin training
  algorithm at COLT 1992 (SVM4–SVM5).
- Confidence: high. Winston's colourful version of Vapnik's story is in the Low list.

**H3 (Toy 3.2). From a population curve to a classifier.** Verhulst names the *logistique* in 1845
(Toy 01 F4.1); Berkson coins "logit" in 1944 and is "initially much derided" (LR2, medium); Cox's
1958 paper on binary sequences (LR1); Cox (1966) and Theil (1969) generalize to many categories
(MC4, medium); Bridle names the softmax in 1989–90 (Toy 1.4 F2.1). Cramer also says McFadden "first
linked the multinomial logit to the theory of discrete choice from mathematical psychology" in 1973,
which "earned McFadden a Nobel prize in 2000" (PDF p. 13; medium, the Nobel site blocked my fetch).

**H4 (Toy 3.3). Pearson's line, 1901.** Leg length and stature, perpendiculars instead of vertical
gaps, the line through the centroid (AE6); de Leeuw: PCA "is often attributed to Hotelling [1933], but
that is surely incorrect" (AE7). Context for whoever writes the drawer: Pearson was a founder of
mathematical statistics and also a eugenicist, and early PCA applications came out of his lab's
anthropometry (de Leeuw mentions "seven physical traits of 3000 criminals" in MacDonell 1902). The
drawer can stick to the geometry; if it names Pearson's wider work it should say so plainly. (The
eugenics point is general knowledge, not checked against a source today: medium.)

**H5 (Toy 3.3). An autoencoder that listened to helicopter gearboxes.** Japkowicz, Myers & Gluck
(1995) built their novelty detector, HIPPO, on a model of the hippocampus (abstract: "based on the
[Gluck & Myers, 1993] model of the hippocampus, a part of the brain critically involved in learning
and memory") and tested it on "CH46 Helicopters gearbox fault detection". Why rebuild error helps
there (§1): "In machine fault diagnosis, for example, positive examples are plentiful and typically
involve recording from the machine during normal operation. Negative examples, however, involve
causing the machine to break down in each manner in which future failure is possible so that a
recording can be made of each failure type." Confidence: high.

**H6 (Toy 3.1, added after GPT's review). Real yarn and real cats.** Cornell Feline Health Center,
"Safe toys and gifts",
https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/safe-toys-and-gifts
(read 23 Dec 2026): "Avoid toys with small pieces or linear strand-like parts such as feathers and
string that may separate (especially when chewed) from the toy and be ingested." Confidence: high.
Copy: "My map is pretend. With real cats, vets advise against toys with string or strands that could
come loose and be swallowed."

**H7 (Toy 3.1, added after GPT's review). LIBSVM's working set.** LIBSVM's home page,
https://www.csie.ntu.edu.tw/~cjlin/libsvm/ (read 23 Dec 2026): "Since version 2.8, it implements an
SMO-type algorithm proposed in this paper:" (Fan, Chen & Lin 2005, the second-order rule). So the
maximal violating pair (SVM8) is what LIBSVM used before 2.8. Confidence: high.

---

## 10. For the pages: safe sentences

- "The perceptron stops at the first line that gets every point right. Which line depends on where
  it started and the order it saw the points." (PC1)
- "Least squares wants every score to land exactly on +1 or −1, so a point far on the right side
  counts as an error and tugs the line toward itself." (LS4)
- "Widrow and Hoff's rule learns from the score before the yes/no decision." (LS1–LS2)
- "Even when a line could split the points, least squares sometimes doesn't find it; Widrow said so
  himself." (LS3)
- "The SVM's street is 2/‖w‖ wide. Points beyond the edge of the street don't move it at all; points
  on the edge, inside it, or on the wrong side do, each with a capped pull." (SVM1–SVM4)
- "Logistic regression listens to every point, but a point far on the right side whispers." (LR5)
- "On points a line can split perfectly, plain logistic regression never finishes: its weights keep
  growing. A small penalty fixes that." (LR6)
- "With one score per class, the borders are straight lines where two scores tie, and each class's
  territory is one dent-free piece." (MC1–MC2)
- "Trained to its best, the squeeze-and-rebuild network puts every point back on one line: the line
  Karl Pearson described in 1901 as closest to all the points." (AE1, AE6)
- "The network's weights aren't unique; the rebuilt points are." (AE2)
- "A far-off point drags the line toward itself, which can hide it." (AE10)

---

## Commonly misstated (the copy avoids these)

1. **"Logistic regression outputs probabilities."** It outputs probability-shaped shares; whether they
   match real frequencies is calibration (Toy 1.4 F4). On separable data without a penalty the shares
   head to 0 and 1 because the weights run off to infinity (LR6).
2. **"SVMs are robust to outliers."** Only to far-correct points. Wrong-side and inside-the-street
   points still pull (linearly, Bishop p. 332), a hard-margin SVM is "very sensitive to atypical
   patterns that are close to the decision boundary" (Boser et al. 1992), and a linear-kernel SVM "is
   not robust" (Rousseeuw & Hubert). (SVM4)
3. **"Support vectors are the points on the margin."** With a soft margin they also include points
   inside the street and misclassified points (SVM2).
4. **"Least squares can't classify."** It can and did (ADALINE); it's sensitive to far-correct points
   and can miss a split that exists (LS3–LS5).
5. **"The Widrow–Hoff rule is the perceptron rule."** Widrow–Hoff uses the error before the threshold;
   the perceptron uses the thresholded error; "its behavior is in fact quite different" (LS1–LS2).
6. **"Widrow and Hoff invented gradient descent."** Steepest descent goes back to Cauchy 1847 (Toy 2.3
   F3); Widrow used it ("I used the method of steepest descent"). LMS's novelty was the one-sample
   gradient estimate (LS6).
7. **"The perceptron finds the best line."** First zero-mistake line, path-dependent (PC1).
8. **"Vapnik invented the SVM in 1995."** Optimal hyperplanes 1960s ("solved in 1965"); max-margin
   training with kernels, Boser, Guyon & Vapnik 1992; soft margin, Cortes & Vapnik 1995 (SVM9).
9. **"Cortes & Vapnik introduced the hinge loss."** Soft margin and slack, yes; the word "hinge", no
   (Toy 1.4 F5.1, F5.3).
10. **"Gradient descent on logistic regression converges to the SVM."** In direction only, very slowly,
    without a penalty, and with the bias handled the SVM's way (LR7).
11. **"An autoencoder learns PCA."** Only a linear one, on squared error, at its best point; and it
    learns the PCA *subspace* (the rebuild), not PCA's tidy axes, since its weights are fixed only up
    to an invertible matrix (AE1–AE2). Without biases or centering, its line is pinned to the origin
    (AE8).
12. **"Baldi and Hornik proved the weights are unique."** "Up to equivalence"; uniqueness is "in
    terms of the global map W = AB" (AE2).
13. **"Hotelling invented PCA."** Pearson 1901 had the line of closest fit (AE6–AE7).
14. **"Pearson's line is the regression line."** He drew perpendiculars precisely because regression
    of y on x and x on y give different lines (AE6).
15. **"Rebuild error always flags outliers."** A big outlier can tilt the line toward itself and mask
    (AE10).
16. **"Softmax gives probabilities"** / **"softmax regions can be any shape."** Shares, not chances
    (Toy 1.4); the winner regions of one-score-per-class are convex (MC2).
17. **"Memistor" = "memristor".** Widrow's 1960 memistor was an electroplated graphite resistor with
    memory (H1). Chua's memristor is a different, 1971 idea: Chua, L. O., "Memristor—the missing
    circuit element", *IEEE Transactions on Circuit Theory* 18(5), 507–519, DOI
    [10.1109/TCT.1971.1083337](https://doi.org/10.1109/TCT.1971.1083337) (Crossref; text not read).
18. **Citation slips in circulation:** Cox 1958 is pp. 215–232; "Margin maximizing loss functions" is
    NIPS 2003, not JMLR 5 (header note).
19. **"ADALINE stands for ADAptive LINear Element."** Widrow glossed it three ways over the years
    (H1); quote the source you use.

---

## What I couldn't check

- **Aggarwal's chapter bodies:** his notation, figures, and whether §3.2.5 compares the four losses
  in a picture. Titles and pages only (A1).
- **Cox 1958, Berkson 1944, Albert & Anderson 1984 bodies.** Records and summaries only (LR1, LR2,
  LR6). The Albert & Anderson abstract came through a summarizing fetch tool in short excerpts.
- **Hotelling 1933 text**, and so whether he coined "principal components" (AE7).
- **Duda & Hart (1973) and Nilsson (1965)** on Kesler's construction; Carl Kesler's identity (MC7).
- **Vapnik (1982), Vapnik & Lerner (1963), Vapnik & Chervonenkis (1964)**: the "generalized portrait"
  and the 1965 date are as Cortes & Vapnik and Boser et al. state them.
- **The rest of Boser et al.'s Figure 2 paragraph** (garbled scan text after "decision boundary").
- **Bourlard & Kamp, Oja, Hawkins et al. bodies** (abstracts only).
- **The published JACM wording of Candès et al.** (quoted arXiv v1).
- **Whether Rosset, Zhu & Hastie's theorem penalizes the intercept**; the toy-specific inference in LR8
  is mine.
- **Aggarwal's *Outlier Analysis*** (2nd ed. 2017): Springer's front matter didn't load.
- **Jolliffe & Cadima (2016)** PCA review: full text blocked; not used.
- **McFadden's Nobel citation** (nobelprize.org returned 403); Cramer's statement only.
- **First use of a hinge-like loss in neural networks**: not established. Gentile & Warmuth 1998 is
  the earliest named "hinge loss" found (Toy 1.4 F5.3); Collobert & Bengio say the margin perceptron
  is "far from being new" without a date I could read.

## Low / unverified (not for the pages)

- **Winston's history lesson** (MIT 6.034 transcript, p. 26): Vapnik "immigrated from the Soviet Union
  to the United States in about 1991"; did "the basic support vector idea in his Ph.D. thesis at
  Moscow University in the early '60s"; "In 1992, or thereabouts, Vapnik submits three papers to
  NIPS ... All of them were rejected"; "he bets a colleague a good dinner that support vector machines
  will eventually do better at handwriting recognition then neural nets." Lively, attributed, and
  unchecked; partly in tension with the record (Boser et al. 1992 appeared at COLT). If used at all:
  "as Patrick Winston told the story to his MIT class".
- The famous Vapnik–Jackel written bet (often dated 1995, with LeCun as witness): not checked.
- "ADALINE was the first neural network used commercially (echo cancellation)": widely repeated, not
  checked. Widrow 2005 credits Lucky's adaptive equalizer and Sondhi & Presti's echo canceller at
  Bell Labs as uses of LMS, which is a different claim (and prints "Londhi" for Sondhi).
