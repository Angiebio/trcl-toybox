# Toys 5.1, 5.2 and 5.4 facts packet: "Too Good to Be True", "Hide Some Answers", "Shrink the Weights"

*v1.0 · 23 Dec 2026 · fact desk (Flame's research agent)*

This file holds sources, not copy. Every fact below was checked against the source named on 23 Dec 2026,
unless its confidence line says otherwise.

**Confidence key.** **High**: I read the primary source (or the publisher's or author's own copy) and quote it.
**Medium**: a reliable secondary source, a primary source I saw only in part, or my own reading of a source
that does not say it in one sentence. **Low / unverified**: widely repeated, but I could not check it. Those
are collected at the end. **Computed**: arithmetic I did myself (shown, so anyone can redo it); it is not a
citation.

Notes on reading: the 1970s papers (Stone 1974, Hoerl & Kennard 1970, Tibshirani 1996) and Geman et al. 1992
are OCR'd scans, and their text layers garble symbols. Every quote from them below was checked against a
rendered image of the page. Formulas are rewritten in plain Unicode. Square brackets inside quotes are mine.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

**F1.1 Where these toys live in the book (2nd-ed numbering).** Titles and start pages exactly as printed in
the contents of Springer's free front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(downloaded 23 Dec 2026, contents p. XVI checked against the rendered page). Book: Charu C. Aggarwal, *Neural
Networks and Deep Learning: A Textbook*, 2nd ed., Springer Cham 2023, DOI
[10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0).

Chapter 5 "Teaching Deep Learners to Generalize", pp. 165–213 (page range from Crossref), DOI
[10.1007/978-3-031-29642-0_5](https://doi.org/10.1007/978-3-031-29642-0_5):

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 5.1 Introduction | 165 | 5.1 |
| 5.1.1 Example: Linear Regression | 166 | 5.1 |
| 5.1.2 Example: Polynomial Regression | 167 | 5.1 |
| 5.2 The Bias-Variance Trade-Off | 171 | 5.1 |
| 5.3 Generalization Issues in Model Tuning and Evaluation | 174 | 5.2 |
| 5.3.1 Evaluating with Hold-Out and Cross-Validation | 176 | 5.2 |
| 5.3.2 Issues with Training at Scale | 177 | |
| 5.3.3 How to Detect Need to Collect More Data | 178 | |
| 5.4 Penalty-Based Regularization | 178 | 5.4 |
| 5.4.1 Connections with Noise Injection | 179 | |
| 5.4.2 L₁-Regularization | 180 | 5.4 |
| 5.4.3 L₁- or L₂-Regularization? | 181 | 5.4 |
| 5.4.4 Penalizing Hidden Units: Learning Sparse Representations | 181 | |
| 5.5 Ensemble Methods | 182 | |
| 5.5.1 Bagging and Subsampling · 5.5.2 Parametric Model Selection and Averaging · 5.5.3 Randomized Connection Dropping · 5.5.4 Dropout · 5.5.5 Data Perturbation Ensembles | 182 · 184 · 184 · 185 · 187 | |
| 5.6 Early Stopping | 188 | |
| 5.6.1 Understanding Early Stopping from the Variance Perspective | 189 | |

The L₁ and L₂ are printed with subscripts ("L₁-Regularization"). 5.2 has **no subsections** in the 2nd ed.

- Confidence: high for numbers, titles and pages.

**F1.2 1st-edition numbering (do not mix).** From Springer's front-matter PDF for the 1st ed. (Springer 2018,
DOI [10.1007/978-3-319-94463-0](https://doi.org/10.1007/978-3-319-94463-0)),
https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1: the same material was **Chapter 4**,
"Teaching Deep Learners to Generalize" (p. 169): 4.1 Introduction (169); 4.2 The Bias-Variance Trade-Off (174);
4.2.1 Formal View (175); 4.3 Generalization Issues in Model Tuning and Evaluation (178); 4.3.1 Evaluating with
Hold-Out and Cross-Validation (179); 4.4 Penalty-Based Regularization (181); 4.4.2 L1-Regularization (183);
4.4.3 L1- or L2-Regularization? (184).
- So: 1st-ed 4.x = 2nd-ed 5.x for these sections. The 2nd ed. **added** the two worked examples (5.1.1 linear,
  5.1.2 polynomial) and dropped the "Formal View" subsection under bias–variance.
- Confidence: high.

**F1.3 Aggarwal's own wording on overfitting and bias–variance (his 1st-edition slides, not the 2nd-ed
text).** The chapter text is paywalled and I did not read it. His site, http://www.charuaggarwal.net/neural.htm,
says the slides "are currently only for the first edition in large part". Deck:
http://www.charuaggarwal.net/Chap4slides.pdf, first section titled "Model Generalization and the Bias-Variance
Trade-Off ... Neural Networks and Deep Learning, Springer, 2018 Chapter 4, Section 4.1-4.2". Checked against
rendered slides.
- **The polynomial example (how many points, which degrees):** linear vs **order 4**, fitted to **five**
  points. "First impression: Polynomial model such as y = w0 + w1x + w2x2 + w3x3 + w4x4 is "better" than
  linear model y = w0 + w1x. Bias-variance trade-off says: "Not necessarily! How much data do you have?""
  [i.e. w₂x², w₃x³, w₄x⁴]. Next slide, titled "Different Training Data Sets with Five Points", shows a true
  curve labelled "TRUE MODEL", a straight "LINEAR SIMPLIFICATION", three draws of "SAMPLE FIVE TRAINING POINTS",
  and predictions at x = 2: "Zero error on training data but wildly varying predictions of x = 2".
- **Variance in his words:** "The higher-order model is more complex than the linear model and has less bias.
  But it has more parameters. For a small training data set, the learned parameters will be more sensitive to
  the nuances of that data set. Different training data sets will provide different predictions for y at a
  particular x. This variation is referred to as model variance."
- **Bias:** "Difference between (averaged) g(x, D) and f(x) caused by erroneous assumptions/simplifications in
  modeling [⇒] Bias". And: "If the true (unknown) model f(x) were an order-4 polynomial, and we used any
  polynomial of order-4 or greater in g(x, D), bias would be 0."
- **Noise is separate:** "Unlike bias and variance, noise is a property of the data rather than the model."
- **The equation:** "E[MSE] = Bias2 + Variance + Noise (1)" [Bias²], then "In linear models, the bias
  component will contribute more to E[MSE]. In polynomial models, the variance component will contribute more
  to E[MSE]. We have a trade-off, when it comes to choosing model complexity!"
- **Takeaway lines:** "A more accurate model for infinite data is not a more accurate model for finite data."
  and "Do not use a sledgehammer to swat a fly!"
- **Polynomial degree ↔ network size:** "Neural networks are inherently low-bias and high-variance learners ⇒
  Need ways of handling complexity." "In a neural network, increasing the number of hidden units in
  intermediate layers tends to increase complexity." And, in the regularization deck (Section 4.4): "A
  lower-order model has economy in parameters. A linear model uses two parameters, whereas an order-4 model uses
  five parameters. Economy in parameters discourages overfitting. Choosing a neural network with fewer units per
  layer enforces economy."
- Confidence: high that these are his slide words; medium as a guide to the 2nd-ed text (likely carried over,
  not checked).
- **Computed:** five points and an order-4 polynomial means five coefficients for five data points, so the
  curve passes through every point exactly. That is why his slide says "Zero error on training data".

**F1.4 Aggarwal on L2 vs L1 (same deck, "Penalty-Based Regularization ... Chapter 4, Section 4.4").**
- **Soft vs hard economy:** "Fixing the architecture up front is an inflexible solution. A softer solution uses
  a larger model but imposes a (tunable) penalty on parameter use." Model ŷ = Σᵢ₌₀ᵈ wᵢxⁱ (2); loss
  L = Σ₍ₓ,ᵧ₎∈D (y − ŷ)² + λ·Σᵢ₌₀ᵈ wᵢ², labelled "L2−Regularization". "The (tuned) value of λ decides the level of
  regularization." "Softer approach with a complex model performs better!"
- **L2 as decay:** "For learning rate α, effect on update is to multiply parameter with (1 − αλ) ∈ (0, 1)."
  Update wᵢ ⇐ wᵢ(1 − αλ) − α ∂L/∂wᵢ. "Interpretation: Decay-based forgetting!" "Unless a parameter is
  important, it will have small absolute value."
- **L1:** loss L = Σ(y − ŷ)² + λ·Σᵢ₌₀ᵈ |wᵢ|₁; update wᵢ ⇐ wᵢ − αλsᵢ − α ∂L/∂wᵢ, where sᵢ = −1 if wᵢ < 0 and
  +1 if wᵢ > 0.
- **Does he say L1 gives sparse solutions? Yes, but not via the diamond picture.** Slide "L1- or
  L2-Regularization?": "L1-regularization leads to sparse parameter learning. Zero values of wi can be dropped.
  Equivalent to dropping edges from neural network. L2-regularization generally provides better performance."
  His explanation is the update rule: L1 pushes every weight toward zero by the same fixed step (αλ), L2 by a
  fixed fraction. The diamond-vs-circle picture is Tibshirani's (F6.3) and ESL's (F6.6), not on his slides.
- **Watch the intercept:** both of his penalty sums start at **i = 0**, so as written they penalize w₀ (the
  constant term). ESL says to leave the intercept out (F5.5). The toy should pick one and say which.
- Confidence: high (slide words; symbols restored from the rendered slides).

**F1.5 Aggarwal on validation (1st-ed slides).** His Chapter 4 deck has **no slides for §4.3** (hold-out and
cross-validation); its sections are 4.1–4.2, 4.4, 4.5, 4.7, 4.10. The nearest is the tuning section of
http://www.charuaggarwal.net/Chap3slides.pdf (1st-ed §3.3; now 2nd-ed §2.7.1 "Tuning Hyperparameters"):
"Hyperparameters represent the parameters like number of layers, nodes per layer, learning rate, and
regularization parameter. Use separate validation set for tuning. Do not use same data set for backpropagation
training as tuning." And: "Accuracy tracked on a separate out-of-sample validation set."
- Confidence: high for the slide words. His §5.3.1 wording on hold-out vs k-fold: **not read** (unverified).

---

## 2. Bias and variance (toy 5.1)

**F2.1 Citation and where I read it.** Stuart Geman, Elie Bienenstock and René Doursat, "Neural Networks and the
Bias/Variance Dilemma", *Neural Computation* 4(1):1–58 (1992), DOI
[10.1162/neco.1992.4.1.1](https://doi.org/10.1162/neco.1992.4.1.1). Read in full as a scan hosted for a UC
Irvine course, https://www.ics.uci.edu/~smyth/courses/cs274/readings/bias_variance.pdf (58 pp.). Quotes checked
against page images.

**F2.2 The decomposition, and where the noise goes.** It is for **squared error**, and it is exact. Section 3.1,
"The Bias/Variance Decomposition of Mean-Squared Error", pp. 9–10.
- First they split off the noise (p. 9): E[(y − f(x;D))² | x, D] = E[(y − E[y|x])² | x, D] + (f(x;D) − E[y|x])².
  Quote: "E[(y − E[y|x])² | x, D] does not depend on the data, D, or on the estimator, f; it is simply the
  variance of y given x."
- Then they decompose what is left, averaged over training sets D (p. 10):
  E_D[(f(x;D) − E[y|x])²] = (E_D[f(x;D)] − E[y|x])² ["bias"] + E_D[(f(x;D) − E_D[f(x;D)])²] ["variance"].
- "Thus either bias or variance can contribute to poor performance." (p. 10)
- So the noise term (the spread of y around its true mean) is a **third, separate** piece that no model can
  remove. Geman et al. keep it out of their "bias" and "variance"; ESL §7.3 writes all three (F2.5).
- Confidence: high.

**F2.3 Their words for the dilemma.** p. 2: "The essence of the dilemma lies in the fact that estimation error
can be decomposed into two components, known as bias and variance; whereas incorrect models lead to high bias,
truly model-free inference suffers from high variance." p. 10: "There is often a tradeoff between the bias and
variance contributions to the estimation error, which makes for a kind of "uncertainty principle" (Grenander
1951)." p. 14: "But the price to pay for achieving low bias is high variance."
- Note "often" in the p. 10 sentence. And they present the problem as known, not as their discovery (p. 2):
  "These limitations are well known, and well understood in terms of what we will call the bias/variance
  dilemma."
- Confidence: high.

**F2.4 What they say about neural networks and sample size.**
- p. 2: model-free approaches are "slow to "converge," in the sense that large training samples are required to
  achieve acceptable performance." And: "Prohibitively large training sets are then required to reduce the
  variance contribution to estimation error."
- p. 12, on network size: "if we overparameterize, via a large number of hidden units and associated weights,
  then the bias will be reduced (indeed, with enough weights and hidden units, the network will interpolate the
  data), but there is then the danger of a significant variance contribution to the mean-squared error."
- pp. 14–15: "A machine sufficiently versatile to reasonably approximate a broad range of input/output mappings
  is necessarily sensitive to the idiosyncrasies of the particular data used for its training, and therefore
  requires a very large training set. Simply put, dedicated machines are harder to build but easier to train."
- p. 18 adds its own caveat: "The addition of hidden units contributes complexity and presumably versatility,
  and the expected price is higher variance." ... "However, as we shall see in Section 3.5.5, a somewhat more
  complex picture emerges from our experiments with handwritten numerals".
- Abstract (p. 1), their overall verdict in 1992: "we suggest that current-generation feedforward neural networks
  are largely inadequate for difficult problems in machine perception and machine learning".
- Confidence: high.

**F2.5 The three-term version in a standard textbook.** Hastie, Tibshirani & Friedman, *The Elements of
Statistical Learning*, 2nd ed. (Springer 2009, corrected 12th printing 13 Jan 2017), DOI
[10.1007/978-0-387-84858-7](https://doi.org/10.1007/978-0-387-84858-7); free PDF from
https://hastie.su.domains/ElemStatLearn/ (download page links the print-12 file). §7.3, p. 223, eq. 7.9, "using
squared-error loss": Err(x₀) = σ² + Bias²(f̂(x₀)) + Var(f̂(x₀)) = "Irreducible Error + Bias2 + Variance."
- Quote: "The first term is the variance of the target around its true mean f(x₀), and cannot be avoided no
  matter how well we estimate f(x₀), unless σ² = 0." ... "Typically the more complex we make the model f̂, the
  lower the (squared) bias but the higher the variance."
- For classification (0–1 loss), p. 226: "The overall point is that the bias–variance tradeoff behaves
  differently for 0–1 loss than it does for squared error loss."
- Confidence: high (σ restored; the text layer drops it).

**F2.6 Modern caveat: "double descent".** Mikhail Belkin, Daniel Hsu, Siyuan Ma and Soumik Mandal, "Reconciling
modern machine-learning practice and the classical bias–variance trade-off", *PNAS* 116(32):15849–15854 (2019),
DOI [10.1073/pnas.1903070116](https://doi.org/10.1073/pnas.1903070116), PMID 31341078, PMC6689936. Abstract read
from the PubMed/PMC record (PMC would not serve the full text).
- Quote (abstract): "This "double-descent" curve subsumes the textbook U-shaped bias–variance trade-off curve by
  showing how increasing model capacity beyond the point of interpolation results in improved performance."
- Also: "in modern practice, very rich models such as neural networks are trained to exactly fit (i.e.,
  interpolate) the data. Classically, such models would be considered overfitted, and yet they often obtain high
  accuracy on test data."
- Toy note: "the point of interpolation" is, for a polynomial, degree = (number of training points − 1). If the
  degree slider can go past that, the fit is no longer unique, and the toy has to say how it chooses one. Below
  that point the classic U-shape is the right story.
- Confidence: high for the abstract; body not read.

---

## 3. Cross-validation: who proposed what (toy 5.2)

**F3.1 Stone 1974: what he proposed.** M. Stone, "Cross-validatory Choice and Assessment of Statistical
Predictions", *J. R. Statist. Soc. B* 36(2):111–147 (1974), with discussion, DOI
[10.1111/j.2517-6161.1974.tb00994.x](https://doi.org/10.1111/j.2517-6161.1974.tb00994.x). Read as a JSTOR scan
hosted for a University of Washington course,
https://sites.stat.washington.edu/courses/stat527/s13/readings/Stone1974.pdf. Read to the Society on 5 Dec 1973.
- Summary (p. 111): "A generalized form of the cross-validation criterion is applied to the choice and
  assessment of prediction using the data-analytic concept of a prescription."
- His new step (p. 112): "We bring in the question of choice of predictor and employ the implied
  cross-validation criterion in a way that integrates the procedures of choice and assessment."
- That integration is what we now call **nested** cross-validation (p. 115): "Thus we see that cross-validatory
  assessment of a cross-validatory choice involves a "two-deep" analysis (cf. Mosteller and Tukey, 1968, p.
  147)." His leave-one-out criterion leaves out one item, then for the assessment two (the ith and the jth).
- A footnote on vocabulary (p. 111): "The term assessment is preferred to validation which has a ring of
  excessive confidence about it."
- The hold-out idea, in the plainest words in the literature (p. 111): "An example of controlled division is
  provided by the cautious statistician who sets aside a randomly selected part of his sample without looking at
  it and then plays without inhibition on what is left, confident in the knowledge that the set-aside data will
  deliver an unbiased judgment on the efficacy of his analysis."
- Confidence: high.

**F3.2 Stone's own history (he does not claim the idea).** Same paper, pp. 111–112.
- "The concept of such assessment is an old one."
- Larson 1931: "Larson (1931) employed random division of the sample in an educational multiple-regression study
  to investigate the "shrinkage of the coefficient of multiple correlation" between the fabrication and trying
  out of predictors." Larson's paper: S. C. Larson, "The shrinkage of the coefficient of multiple correlation",
  *J. Educational Psychology* 22(1):45–55 (1931), DOI [10.1037/h0072400](https://doi.org/10.1037/h0072400)
  (Crossref record; paper not read).
- He also names a 1951 "Symposium: The need and means of cross-validation" (Mosier, Cureton, Katzell and
  Wherry), so the word "cross-validation" predates him.
- Leave-one-out: "The refinement of this type of assessment that gives us our cross-validation criterion appears
  to have been developed by Lachenbruch following a suggestion in Mosteller and Wallace (1963)." And Mosteller
  and Tukey (1968), "to whom, however, we are indebted for the first clear general statement of the refinement."
  He quotes them: "Suppose that we set aside one individual case, optimize for what is left, then test on the
  set-aside case. Repeating this for every case squeezes the data almost dry."
- Geisser: "Independently, Geisser (1974) has arrived at the same method for choice of estimator in the very
  same context."
- Confidence: high that Stone wrote these. I did not read Mosteller & Tukey 1968 (a chapter in the *Handbook of
  Social Psychology*); the quote is as Stone reproduces it.

**F3.3 Geisser 1975 and Allen 1974 (records verified, papers not read).**
- Seymour Geisser, "The Predictive Sample Reuse Method with Applications", *JASA* 70(350):320–328 (1975), DOI
  [10.1080/01621459.1975.10479865](https://doi.org/10.1080/01621459.1975.10479865) (Crossref; publisher page
  returned 403).
- David M. Allen, "The Relationship Between Variable Selection and Data Agumentation [sic, Crossref title] and a
  Method for Prediction", *Technometrics* 16(1):125–127 (1974), DOI
  [10.1080/00401706.1974.10489157](https://doi.org/10.1080/00401706.1974.10489157). PRESS itself is in Allen
  1971, "Mean Square Error of Prediction as a Criterion for Selecting Variables", *Technometrics* 13(3):469–475,
  DOI [10.1080/00401706.1971.10488811](https://doi.org/10.1080/00401706.1971.10488811).
- In the printed discussion of Stone's paper, R. R. Hocking: "In this case the two-stage or double-cross
  validation leads to precisely the prediction sum of squares (PRESS) proposed by Allen (1971)." He adds that
  Allen (1974) recommends choosing the ridge constants this way, and closes: "while cross-validation only
  simulates validation, it is better than ignoring it altogether."
- Confidence: high for records and Hocking's words; medium for what Geisser and Allen themselves wrote (via
  Stone's discussion and F3.4).

**F3.4 A reliable survey's summary of credit.** Sylvain Arlot and Alain Celisse, "A survey of cross-validation
procedures for model selection", *Statistics Surveys* 4:40–79 (2010), DOI
[10.1214/09-SS054](https://doi.org/10.1214/09-SS054). Read as arXiv:0907.4728v1 (the text layer drops the
letter "c" in ligatures; restored here).
- §4.4 "Historical remarks": "Simple validation or hold-out was the first CV-like procedure. It was introduced in
  the psychology area (Larson, 1931)". And: "a primitive formulation of LOO can be found in a paper by Mosteller
  and Tukey (1968). Nevertheless, LOO was actually introduced independently by Stone (1974), by Allen (1974) and
  by Geisser (1975)." And: "The first author to study LOO as a model selection procedure was Stone (1974), who
  proposed to use LOO again for estimating the risk of the selected model."
- §4.3.2, on k-fold: "V-fold CV (VFCV) with V ∈ {1, ..., n} was introduced by Geisser (1975) as an alternative
  to the computationally expensive LOO".
- Confidence: medium (reliable secondary source, read in the preprint).
- **Commonly misstated:** "Stone invented cross-validation." Stone himself calls the idea "an old one", credits
  Larson 1931, a 1951 symposium, Lachenbruch, and Mosteller & Tukey 1968. His contributions: using CV for
  **choosing** a model, and assessing that choice with a second, outer layer of CV. Fair one-liner: "The hold-out
  idea goes back to at least 1931; Stone (1974), Allen (1974) and Geisser (1975) turned leave-one-out into a
  general tool, and Geisser proposed splitting into k groups."

---

## 4. k-fold, the test-set "vault", and the peeking trap (toy 5.2)

**F4.1 Train / validation / test, and the vault.** ESL 2nd ed. (F2.5), §7.2, p. 222.
- The two jobs: "Model selection: estimating the performance of different models in order to choose the best
  one. Model assessment: having chosen a final model, estimating its prediction error (generalization error) on
  new data."
- "If we are in a data-rich situation, the best approach for both problems is to randomly divide the dataset into
  three parts: a training set, a validation set, and a test set."
- "Ideally, the test set should be kept in a "vault," and be brought out only at the end of the data analysis.
  Suppose instead that we use the test-set repeatedly, choosing the model with smallest test-set error. Then the
  test set error of the final chosen model will underestimate the true test error, sometimes substantially."
- Proportions, with their own hedge: "It is difficult to give a general rule on how to choose the number of
  observations in each of the three parts, as this depends on the signal-to-noise ratio in the data and the
  training sample size. A typical split might be 50% for training, and 25% each for validation and testing".
- Confidence: high.

**F4.2 K-fold cross-validation.** ESL §7.10.1, pp. 241–243.
- p. 241: "We split the data into K roughly equal-sized parts".
- p. 242: "Typical choices of K are 5 or 10 (see below). The case K = N is known as leave-one-out
  cross-validation." After choosing the tuning value: "Our final chosen model is f(x, α̂), which we then fit to
  all the data."
- p. 242, what it estimates: "It turns out that cross-validation only estimates effectively the average error
  Err, as discussed in Section 7.12." (The average over training sets, not the error of the one model you
  trained.)
- p. 242, why not always leave-one-out: "With K = N, the cross-validation estimator is approximately unbiased for
  the true (expected) prediction error, but can have high variance because the N "training sets" are so similar
  to one another."
- p. 243: "Overall, five- or tenfold cross-validation are recommended as a good compromise: see Breiman and
  Spector (1992) and Kohavi (1995)."
- Confidence: high.

**F4.3 "The Wrong and Right Way to Do Cross-validation".** ESL §7.10.2, pp. 245–247.
- The trap (p. 245): with N = 50 samples, p = 5000 predictors that are pure noise, picking the 100 predictors
  most correlated with the labels **using all samples**, then cross-validating a 1-nearest-neighbour classifier:
  "Over 50 simulations from this setting, the average CV error rate was 3%. This is far lower than the true error
  rate of 50%."
- Why: "Leaving samples out after the variables have been selected does not correctly mimic the application of
  the classifier to a completely independent test set, since these predictors "have already seen" the left out
  samples." (p. 245)
- The rule (p. 246): "In general, with a multistep modeling procedure, cross-validation must be applied to the
  entire sequence of modeling steps. In particular, samples must be "left out" before any selection or filtering
  steps are applied." One exception: unsupervised screening that ignores the labels may come first.
- p. 247: "While this point may seem obvious to the reader, we have seen this blunder committed many times in
  published papers in top rank journals."
- Confidence: high.

**F4.4 Over-fitting the model-selection step.** Gavin C. Cawley and Nicola L. C. Talbot, "On Over-fitting in
Model Selection and Subsequent Selection Bias in Performance Evaluation", *JMLR* 11:2079–2107 (2010), free at
https://www.jmlr.org/papers/volume11/cawley10a/cawley10a.pdf.
- p. 2080: "In order to avoid this bias, model selection must be treated as an integral part of the model fitting
  process and performed afresh every time a model is fitted to a new sample of data." The protocol they point to:
  "nested cross-validation or "double cross" (Stone, 1974)".
- Abstract (p. 2079): "the degradation in performance due to over-fitting the model selection criterion can be
  surprisingly large".
- Confidence: high.

**F4.5 The same trap, measured in a medical setting.** Sudhir Varma and Richard Simon, "Bias in error estimation
when using cross-validation for model selection", *BMC Bioinformatics* 7:91 (2006), DOI
[10.1186/1471-2105-7-91](https://doi.org/10.1186/1471-2105-7-91), PMC1397873 (full text read via PMC).
- Conclusion (abstract): "We show that using CV to compute an error estimate for a classifier that has itself
  been tuned using CV gives a significantly biased estimate of the true error." ... "A nested CV procedure
  provides an almost unbiased estimate of the true error."
- Numbers (Table 1), on "null" data where the true error is 50%: the tuned classifiers' CV error estimates
  averaged 37.8% (shrunken centroids) and 41.7% (SVM).
- Small inconsistency inside the paper: the abstract says the SVM estimate was under 30% "on 38% of "null"
  data-sets"; Table 1 gives 22.2%. Quote the conclusion, not that number.
- Confidence: high.

**F4.6 Reusing a holdout safely is its own research problem.** Cynthia Dwork, Vitaly Feldman, Moritz Hardt,
Toniann Pitassi, Omer Reingold and Aaron Roth, "The reusable holdout: Preserving validity in adaptive data
analysis", *Science* 349(6248):636–638 (2015), DOI [10.1126/science.aaa9375](https://doi.org/10.1126/science.aaa9375),
PMID 26250683. Abstract read from PubMed; body paywalled, not read.
- "In common practice, however, data analysis is an intrinsically adaptive process, with new analyses generated
  on the basis of data exploration, as well as the results of previous analyses on the same data." ... "As an
  application, we show how to safely reuse a holdout data set many times to validate the results of adaptively
  chosen analyses."
- Confidence: high for the abstract. Their mechanism (differential privacy) is not described here.

**F4.7 For medicine students: internal vs external validation (TRIPOD).** Gary S. Collins, Johannes B. Reitsma,
Douglas G. Altman and Karel G. M. Moons, "Transparent reporting of a multivariable prediction model for
individual prognosis or diagnosis (TRIPOD): the TRIPOD Statement", published simultaneously in several journals
(2015), e.g. *BMJ* 350:g7594, DOI [10.1136/bmj.g7594](https://doi.org/10.1136/bmj.g7594); read in the *BMC
Medicine* 13:1 copy, DOI [10.1186/s12916-014-0241-z](https://doi.org/10.1186/s12916-014-0241-z), PMC4284921.
- "Quantifying the predictive ability of a model on the same data from which the model was developed (often
  referred to as apparent performance) will tend to give an optimistic estimate of performance, owing to
  overfitting".
- "Internal validation techniques use only the original study sample and include such methods as bootstrapping
  or cross-validation. Internal validation is a necessary part of model development".
- "After developing a prediction model, it is strongly recommended to evaluate the performance of the model in
  other participant data than was used for the model development." Kinds of external validation named: temporal,
  geographic, different setting, different participants.
- It also names our toy 5.4 tools: "penalization procedures (for example, ridge regression or lasso)".
- An AI update exists: TRIPOD+AI, Collins et al., *BMJ* 385:e078378 (2024), PMID 38626948 (record only; not read).
- Confidence: high for the 2015 Statement quotes.

---

## 5. Ridge (toy 5.4)

**F5.1 What Hoerl and Kennard proposed, and why.** Arthur E. Hoerl and Robert W. Kennard, "Ridge Regression:
Biased Estimation for Nonorthogonal Problems", *Technometrics* 12(1):55–67 (Feb 1970), DOI
[10.1080/00401706.1970.10488634](https://doi.org/10.1080/00401706.1970.10488634). Read as a scan hosted at
https://www.stat.cmu.edu/technometrics/70-79/VOL-12-01/v1201055.pdf (pages checked as images).
- Abstract (p. 55): "In multiple regression it is shown that parameter estimates based on minimum residual sum of
  squares have a high probability of being unsatisfactory, if not incorrect, if the prediction vectors are not
  orthogonal. Proposed is an estimation procedure based on adding small positive quantities to the diagonal of
  X′X. Introduced is the ridge trace, a method for showing in two dimensions the effects of nonorthogonality."
- The why (p. 55): "This estimation procedure is a good one if X′X, when in the form of a correlation matrix, is
  nearly a unit matrix. However, if X′X is not nearly a unit matrix, the least squares estimates are sensitive to
  a number of "errors.""
- The estimator (p. 57, eq. 2.1): β̂* = [X′X + kI]⁻¹X′Y, k ≥ 0, "to control the inflation and general instability
  associated with the least squares estimates".
- Confidence: high.

**F5.2 What they claimed: a little bias can buy a lot less variance.** p. 61: "These properties lead to the
conclusion that it is possible to move to k > 0, take a little bias, and substantially reduce the variance,
thereby improving the mean square error of estimation and prediction." p. 62: "Theorem 4.3. (Existence Theorem)
There always exists a k > 0 such that E[L₁²(k)] < E[L₁²(0)] = σ² Σ(1/λᵢ)." (L₁² is the squared distance from the
estimate to the true coefficients; λᵢ are eigenvalues of X′X.)
- What the theorem does **not** say: which k. The best k depends on the unknown true coefficients and noise
  level; they pick k by eye from the "ridge trace" (their §7). (My reading of §§4 and 7.)
- Confidence: high for the quotes; medium for the "does not say which k" reading.

**F5.3 Where the name comes from.** p. 57: "A. E. Hoerl first suggested in 1962 [9] [11] that ..." and "The family
of estimates given by k ≥ 0 has many mathematical similarities with the portrayal of quadratic response functions
[10]. For this reason, estimation and analysis built around (2.1) has been labeled "ridge regression."" Ref.
[10] is Hoerl, "Ridge analysis" (1964), a response-surface method. So "ridge" refers to ridges in response
surfaces, not to a ridge in the loss landscape.
- Confidence: high.

**F5.4 Tikhonov, worded carefully.** The same idea (add a small stabilizing penalty so an unstable problem gets a
stable answer) was developed independently in the Soviet literature on "ill-posed problems" by A. N. Tikhonov.
The Encyclopedia of Mathematics (EMS), entry "Ill-posed problems"
(https://encyclopediaofmath.org/wiki/Ill-posed_problems), says the resulting method "is called Tikhonov
regularization" and lists A. N. Tikhonov, "On stability of inverse problems", *Dokl. Akad. Nauk SSSR* 39:5
(1943) (pages given there as 176–179; other sources give 195–198, unchecked), and "Solution of incorrectly
formulated problems and the regularization method", *Soviet Math. Dokl.* 4 (1963) 1035–1038. Its smoothing
functional is M^α[z, u_δ] = ρ²(Az, u_δ) + αΩ[z].
- Hoerl & Kennard (1970) do not cite Tikhonov (checked their reference list).
- Safe wording: "Ridge regression is a special case of what mathematicians call Tikhonov regularization, which
  grew out of work on unstable 'inverse problems' (1943, developed 1963). Hoerl and Kennard arrived at it
  independently for statistics in 1970."
- Confidence: medium (reliable reference work; Tikhonov's papers not read; "independently" rests on the missing
  citation).

**F5.5 Standardize first; don't penalize the intercept.** ESL §3.4.1 (pp. 61–64).
- p. 63: "The ridge solutions are not equivariant under scaling of the inputs, and so one normally standardizes
  the inputs before solving (3.41)."
- pp. 63–64: "In addition, notice that the intercept β₀ has been left out of the penalty term. Penalization of the
  intercept would make the procedure depend on the origin chosen for Y; that is, adding a constant c to each of
  the targets yᵢ would not simply result in a shift of the predictions by the same amount c."
- p. 63, why it helps with correlated inputs: "A wildly large positive coefficient on one variable can be
  canceled by a similarly large negative coefficient on its correlated cousin."
- p. 63, the link to neural networks: "The idea of penalizing by the sum-of-squares of the parameters is also
  used in neural networks, where it is known as weight decay (Chapter 11)."
- p. 63: penalty form and constraint form are the same family: "There is a one-to-one correspondence between the
  parameters λ in (3.41) and t in (3.42)."
- Toy note: polynomial features x, x², ..., x¹⁰ have very different sizes unless x is first scaled (for example
  to [−1, 1]). A penalty on raw powers punishes some terms far more than others. See also the intercept note in
  F1.4.
- Confidence: high.

**Commonly misstated (ridge):** "Ridge always beats least squares." The theorem says some k > 0 helps (F5.2),
not that any particular k does; k has to be chosen (by validation in practice). "Ridge selects variables."
It shrinks but almost never sets a coefficient to exactly zero (Tibshirani: "it does not set any coefficients to
0", F6.1; ESL Fig. 3.10 caption: "the lasso profiles hit zero, while those for ridge do not", p. 70).

---

## 6. Lasso (toy 5.4)

**F6.1 The paper, the acronym, the claim.** Robert Tibshirani, "Regression Shrinkage and Selection via the
Lasso", *J. R. Statist. Soc. B* 58(1):267–288 (1996), DOI
[10.1111/j.2517-6161.1996.tb02080.x](https://doi.org/10.1111/j.2517-6161.1996.tb02080.x). Read as a JSTOR scan
hosted at https://sites.stat.washington.edu/courses/stat527/s13/readings/j_royal_stat_soc_b1996.pdf; checked
against page images.
- Acronym (p. 267): "We propose a new technique, called the lasso, for 'least absolute shrinkage and selection
  operator'. It shrinks some coefficients and sets others to 0, and hence tries to retain the good features of
  both subset selection and ridge regression."
- Summary (p. 267): "The 'lasso' minimizes the residual sum of squares subject to the sum of the absolute value of
  the coefficients being less than a constant. Because of the nature of this constraint it tends to produce some
  coefficients that are exactly 0 and hence gives interpretable models."
- His bias–variance framing (p. 267): "By doing so we sacrifice a little bias to reduce the variance of the
  predicted values and hence may improve the overall prediction accuracy."
- On ridge (p. 267): "Ridge regression is a continuous process that shrinks coefficients and hence is more
  stable: however, it does not set any coefficients to 0 and hence does not give an easily interpretable model."
- Confidence: high.

**F6.2 He standardizes the predictors.** p. 268: "We assume that the xᵢⱼ are standardized so that Σᵢxᵢⱼ/N = 0,
Σᵢxᵢⱼ²/N = 1." The intercept is not penalized: "for all t, the solution for α is α̂ = ȳ." And (p. 268): "Values
of t < t₀ will cause shrinkage of the solutions towards 0, and some coefficients may be exactly equal to 0."
- Confidence: high.

**F6.3 The geometric picture (his Fig. 2).** §2.3 "Geometry of Lasso", p. 270; Fig. 2 on p. 271, captioned
"Estimation picture for (a) the lasso and (b) ridge regression".
- "The elliptical contours of this function are shown by the full curves in Fig. 2(a); they are centred at the OLS
  estimates; the constraint region is the rotated square. The lasso solution is the first place that the contours
  touch the square, and this will sometimes occur at a corner, corresponding to a zero coefficient. The picture
  for ridge regression is shown in Fig. 2(b): there are no corners for the contours to hit and hence zero
  solutions will rarely result."
- He calls it a "rotated square" (the familiar "diamond"); note "sometimes" and "rarely".
- Same page: with p > 2 and correlated predictors, a lasso estimate can even have a **different sign** from least
  squares ("this need not be true", Fig. 3).
- Confidence: high.

**F6.4 The orthonormal-design formula (soft thresholding).** §2.2, p. 269, for XᵀX = I:
β̂ⱼ = sign(β̂ⱼ°)(|β̂ⱼ°| − γ)⁺ (eq. 3), "where γ is determined by the condition Σ|β̂ⱼ| = t." β̂ⱼ° is the least-squares
estimate; (·)⁺ means "keep if positive, else 0". Ridge in the same case: β̂ⱼ°/(1 + γ). In words (p. 269): "Ridge
regression scales the coefficients by a constant factor, whereas the lasso translates by a constant factor,
truncating at 0." He notes the same form as Donoho & Johnstone's "soft shrinkage" for wavelets.
- ESL's version (Table 3.4, p. 71): Ridge β̂ⱼ/(1 + λ); Lasso sign(β̂ⱼ)(|β̂ⱼ| − λ)₊, called "soft thresholding"
  (p. 69).
- Toy note: this is exactly the "why exactly zero" story in one line: any least-squares coefficient smaller than
  the threshold lands on 0; ridge only divides, so nothing lands on 0.
- Confidence: high.

**F6.5 Breiman's garrote, and the name.**
- 1996 paper, p. 268: "The motivation for the lasso came from an interesting proposal of Breiman (1993).
  Breiman's non-negative garotte minimizes ..." [Tibshirani spells it "garotte" here; Breiman's own title uses
  "garrote", and the 2011 retrospective writes "garrotte". Cite Breiman as L. Breiman, "Better subset regression
  using the nonnegative garrote", *Technometrics* 37 (1995), record not checked here.] The drawback he saw (p.
  268): "its solution depends on both the sign and the magnitude of the OLS estimates."
- Retrospective: Robert Tibshirani, "Regression shrinkage and selection via the lasso: a retrospective", *J. R.
  Statist. Soc. B* 73(3):273–282 (2011), DOI [10.1111/j.1467-9868.2011.00771.x](https://doi.org/10.1111/j.1467-9868.2011.00771.x).
  Paywalled at OUP; read in the author's posted copy of the published article,
  https://tibshirani.su.domains/ftp/lasso-retro.pdf (pages checked as images).
  - p. 273: "The lasso is just regression with an l1-norm penalty, and l1-norms have been around for a long time!
    My most direct influence was Leo Breiman's non-negative garrotte (Breiman, 1995)."
  - The name, pp. 273–274: the garrotte "is undefined when p > N (which was not a hot topic in 1995!) so I just
    combined the two stages into one (as a Canadian I also wanted a gentler name)."
  - Reception, p. 274: "After publication, the paper did not receive much attention until years later." His
    guesses include "(a) the computation in 1996 was slow compared with today", "(c) the statistical and
    numerical advantages of sparsity were not immediately appreciated (by me or the community)" and "(e) the
    community did not have the R language for fast, easy sharing of new software tools."
  - p. 273: the lasso "uses the smallest value of q (i.e. closest to subset selection) that yields a convex
    problem."
- Confidence: high.

**F6.6 ESL's diamond-and-disk picture.** ESL Fig. 3.11 (p. 71), caption: "Estimation picture for the lasso
(left) and ridge regression (right)." Text (p. 72): "Both methods find the first point where the elliptical
contours hit the constraint region. Unlike the disk, the diamond has corners; if the solution occurs at a corner,
then it has one parameter βⱼ equal to zero. When p > 2, the diamond becomes a rhomboid, and has many corners,
flat edges and faces; there are many more opportunities for the estimated parameters to be zero." And p. 69:
"making t sufficiently small will cause some of the coefficients to be exactly zero. Thus the lasso does a kind of
continuous subset selection."
- Confidence: high.

**F6.7 Correlated predictors: the lasso picks one.** Hui Zou and Trevor Hastie, "Regularization and variable
selection via the elastic net", *J. R. Statist. Soc. B* 67(2):301–320 (2005), DOI
[10.1111/j.1467-9868.2005.00503.x](https://doi.org/10.1111/j.1467-9868.2005.00503.x). Read in a partial copy
(pp. 301–310) at https://hastie.su.domains/Papers/B67.2%20(2005)%20301-320%20Zou%20&%20Hastie.pdf.
- p. 302: "If there is a group of variables among which the pairwise correlations are very high, then the lasso
  tends to select only one variable from the group and does not care which one is selected."
- p. 302: "In the p > n case, the lasso selects at most n variables before it saturates".
- Summary (p. 301): the elastic net "encourages a grouping effect, where strongly correlated predictors tend to be
  in or out of the model together."
- Toy note: on [−1, 1], powers like x and x³, or x² and x⁴, are strongly correlated, so which polynomial terms the
  lasso zeroes in toy 5.4 can flip with a small change in the data.
- Confidence: high.

**Commonly misstated (lasso):**
- "L1 always zeroes some weights." Only when the penalty is large enough (t small enough); at λ = 0 it is plain
  least squares. Tibshirani: zeros occur "sometimes" at a corner (F6.3).
- "The lasso finds the true variables." With correlated predictors it picks one of a group, arbitrarily (F6.7).
  Recovery of a "true" sparse model needs extra conditions (Tibshirani 2011 credits a literature on this; not
  checked here).
- "A zero means the term doesn't matter." It means the term was not needed **given the others and this λ**. A
  correlated stand-in may be carrying its signal.
- "The diamond picture explains everything." It is a two-coefficient picture with standardized predictors. In
  more dimensions there are more corners and edges (F6.6).

---

## 7. Runge's phenomenon (toy 5.1 history drawer)

**F7.1 Citation.** C. Runge, "Über empirische Funktionen und die Interpolation zwischen äquidistanten Ordinaten",
*Zeitschrift für Mathematik und Physik* 46:224–243 (1901). Paper not read; citation as given by Wikipedia and
MathWorld (Wolfram), and consistent with Trefethen's "[Runge 1901]".
- Confidence: medium for the bibliographic details.

**F7.2 What it is, in a reliable secondary source.** Lloyd N. Trefethen, *Approximation Theory and Approximation
Practice* (SIAM 2013), Chapter 13, "Equispaced points, Runge phenomenon". The book was written as MATLAB
"publish" files; I read the author's chapter source, https://www.chebfun.org/ATAP/chap13.m (printed typography
may differ).
- "Now we shall look at a catastrophically bad method!—interpolation in equally spaced points. This procedure is
  so unreliable that for generations, it has tainted people's views of the whole subject of polynomial
  interpolation."
- "It was Runge in 1901 who made the possibility of divergence famous".
- "Runge illustrated his discovery with an example that has become known as the Runge function: 1/(1+x²) on
  [−5,5], or equivalently, 1/(1+25x²) on [−1,1]".
- "What is happening is exponential convergence in the middle of the interval but exponential divergence near the
  ends." And: "We get a hint of convergence at first, but after n=10, things just get worse."
- The cure is the points, not the polynomial: "there is nothing wrong with this function for polynomial
  interpolation in Chebyshev points".
- Confidence: high for Trefethen's words.

**F7.3 Runge was not first.** Same chapter: "In 1884 and 1896, Méray published a pair of papers in which he
identified the fact that certain interpolation schemes do not converge". Trefethen adds that Méray's examples
"were rather contrived" and "had little impact".
- Confidence: high (as Trefethen's account).
- Toy note: Runge's phenomenon is about **interpolation** (a curve forced through every point) of a smooth
  function with **no noise**. Toy 5.1 is least-squares fitting of **noisy** points. The family resemblance is
  real (high-degree polynomials on equally spaced x swing near the ends), but the honest line is "a cousin of
  overfitting", not "the same thing".

---

## 8. "With four parameters I can fit an elephant" (toy 5.1 history drawer)

**F8.1 Dyson's account.** Freeman Dyson, "A meeting with Enrico Fermi", *Nature* 427:297 (22 Jan 2004), DOI
[10.1038/427297a](https://doi.org/10.1038/427297a). Read in a reprint of the Nature page hosted at the
University of Houston,
https://mosrp.uh.edu/content/07-news/weglein-a-perspective-on-advances-and-challenges-in-seismic-exploration-2024/FERMI_Dyson.pdf
(checked as an image).
- When and what: "One of the big turning points in my life was a meeting with Enrico Fermi in the spring of
  1953." Dyson's group at Cornell had computed meson–proton scattering with pseudoscalar meson theory; he rode the
  bus to Chicago "with a package of our theoretical graphs to show to Fermi."
- Fermi's verdict first: "There are two ways of doing calculations in theoretical physics ... One way, and this is
  the way I prefer, is to have a clear physical picture of the process that you are calculating. The other way is
  to have a precise and self-consistent mathematical formalism. You have neither."
- The exchange: "In desperation I asked Fermi whether he was not impressed by the agreement between our calculated
  numbers and his measured numbers. He replied, "How many arbitrary parameters did you use for your
  calculations?" I thought for a moment about our cut-off procedures and said, "Four." He said, "I remember my
  friend Johnny von Neumann used to say, with four parameters I can fit an elephant, and with five I can make him
  wiggle his trunk." With that, the conversation was over."
- Confidence: high.
- **Commonly misstated:** it is often credited to Fermi, or to von Neumann as a written quote. It is third-hand:
  von Neumann's saying, as Fermi remembered it, as Dyson told it 50 years later. Say "a saying Fermi attributed to
  John von Neumann, as Freeman Dyson recalled it". Also, Dyson's "four" were arbitrary cut-off parameters in a
  physics calculation, not a curve fit.

**F8.2 Someone actually drew the elephant.** Jürgen Mayer, Khaled Khairy and Jonathon Howard, "Drawing an
elephant with four complex parameters", *Am. J. Phys.* 78(6):648–649 (2010), DOI
[10.1119/1.3254017](https://doi.org/10.1119/1.3254017). Abstract from the Crossref record; body read in the copy
at https://fermatslibrary.com/s/drawing-an-elephant-with-four-complex-parameters.
- Abstract: "We define four complex numbers representing the parameters needed to specify an elephantine shape.
  The real and imaginary parts of these complex numbers are the coefficients of a Fourier coordinate expansion".
- Body: the saying "has become a well-known saying among physicists, but nobody has successfully implemented it."
  "The real part of the fifth parameter is the "wiggle parameter," which determines the x-value where the trunk
  is attached to the body". "Its imaginary part is used to make the shape more animal-like by fixing the
  coordinates for the elephant's eye." "The resulting shape is schematic and cartoonlike but is still
  recognizable as an elephant."
- **Computed:** four complex numbers are eight real numbers. Fair: "four complex parameters (eight numbers)".
- Confidence: high.

---

## 9. The Netflix Prize: a public quiz set and a hidden test set (toy 5.2)

**F9.1 How the qualifying data were split.** James Bennett and Stan Lanning (both Netflix), "The Netflix Prize",
*Proceedings of KDD Cup and Workshop 2007*, PDF at
https://www.cs.uic.edu/~liub/KDD-cup-2007/proceedings/The-Netflix-Prize-Bennett.pdf.
- "Contestants are required to make predictions for all 3 million withheld ratings in the qualifying set. The RMSE
  is computed immediately and automatically for a fixed but unknown half of the qualifying set (the "quiz"
  subset). This value is reported to the contestant and posted to the leader board, if appropriate. The RMSE for
  the other half of the qualifying set (the "test" subset) is not reported and is used by Netflix to identify
  potential winners of a Prize."
- The subsets were random: users' most recent ratings "were randomly assigned, with equal probability, to three
  subsets: quiz, test, and probe." The probe subset's answers were given out, for practice.
- Baseline: Cinematch RMSE on the quiz subset 0.9514.
- Size: the paper says the qualifying set held "over 3 million" ratings; the FAQ (F9.2) says "nearly 3 million".
  Say "about 3 million".
- Confidence: high.

**F9.2 Why the split, in Netflix's own words.** Prize FAQ, archived 18 Sep 2009,
http://web.archive.org/web/20090918155615/http://www.netflixprize.com:80/faq.
- "Why this whole quiz/test subset structure? Why not reveal a submission's RMSE on the test subset? We wanted a
  way of informing you and your competitive colleagues about your progress toward a prize while making it
  difficult for you to simply train and optimize against "the answer oracle". We also wanted a way for the judges
  to determine how robust your algorithm is. So we have you supply nearly 3 million predictions, then tell you and
  the world how you did on one half (the "quiz" subset) while we judge you on how you did on the other half (the
  "test" subset), without telling you that score or which prediction you make applies to which subset."
- Confidence: high.

**F9.3 The rules.** Prize Rules, archived 6 Jan 2010,
http://web.archive.org/web/20100106185508/http://www.netflixprize.com//rules.
- "A day must elapse between each team's submissions." (A limit on how often anyone could ask the quiz oracle.)
- "The RMSE for the first "quiz" subset will be reported publicly on the Site; the RMSE for the second "test"
  subset will not be reported publicly but will be employed to qualify a submission".
- Threshold: Cinematch scored 0.9514 on quiz and 0.9525 on test; "To qualify for the Grand Prize the RMSE of a
  Participant's submitted predictions on the test subset must be less than or equal to 90% of 0.9525, or 0.8572".
- Tie-break: "In the case of tied RMSE values on the test subsets, the submission received earliest by the Site
  will be judged first."
- Confidence: high.

**F9.4 How it ended (2009).**
- Final leaderboard (test scores), archived 5 Oct 2009,
  http://web.archive.org/web/20091005060841/http://www.netflixprize.com:80/leaderboard: "1 BellKor's Pragmatic
  Chaos 0.8567 10.06 2009-07-26 18:18:28" and "2 The Ensemble 0.8567 10.06 2009-07-26 18:38:22".
- Quiz leaderboard, archived 27 Sep 2009,
  http://web.archive.org/web/20090927161719/http://www.netflixprize.com:80/leaderboard?showtest=f&limit=20:
  "1 The Ensemble 0.8553 10.10 2009-07-26 18:38:22" and "2 BellKor's Pragmatic Chaos 0.8554 10.09 2009-07-26
  18:18:28".
- Netflix's announcement (forum post by "prizemaster", 18 Sep 2009),
  http://web.archive.org/web/20091005061113/http://www.netflixprize.com:80/community/viewtopic.php?id=1537:
  BellKor's Pragmatic Chaos won "for their verified submission on July 26, 2009 at 18:18:28 UTC, achieving the
  winning RMSE of 0.8567 on the test subset. This represents a 10.06% improvement over Cinematch's score on the
  test subset at the start of the contest." And: "Team BellKor's Pragmatic Chaos edged out team The Ensemble with
  the winning submission coming just 24 minutes before the conclusion of the nearly three-year-long contest.
  Historically the Leaderboard has only reported team scores on the quiz subset. The Prize is awarded based on
  teams' test subset score." Prize awarded 21 Sep 2009 in New York.
- **Computed:** 18:38:22 − 18:18:28 = 19 min 54 s between the two final submissions. (0.9525 − 0.8567)/0.9525 =
  10.06%.
- So: The Ensemble was ahead on the public quiz half by 0.0001; on the hidden test half the two were tied to four
  decimals, and the earlier submission won under the tie rule.
- Confidence: high (archived official pages).
- **Commonly misstated:**
  - "BellKor won by submitting 20 minutes before the deadline." The ~20 minutes is the gap between the two teams'
    final submissions (19 min 54 s). Netflix says BellKor's submission came 24 minutes before the contest closed.
  - "The Ensemble overfit the quiz set and lost on the test set." Not supported. They tied on test, and the tie
    was broken by time. The real lesson is the design: the public score was never the score that decided the
    prize. Netflix's stated reasons for the split were to make it "difficult for you to simply train and
    optimize against "the answer oracle"" and to judge "how robust your algorithm is" (F9.2).

---

## 10. Cats' daily rhythm: grounding the synthetic "zoomies score" world (toy 5.1/5.2 data)

**F10.1 Parker et al. 2019 (indoor colony).** Marine Parker, Sarah Lamoureux, Etienne Challet, Bertrand Deputte,
Vincent Biourge and Jessica Serra, "Daily rhythms in food intake and locomotor activity in a colony of domestic
cats", *Animal Biotelemetry* 7:25 (2019), DOI [10.1186/s40317-019-0188-0](https://doi.org/10.1186/s40317-019-0188-0),
open access (PDF read in full).
- Who: 14 neutered Chartreux and British Shorthair cats, two groups, in a cattery room, tracked 24 h/7 days for a
  week each (spring 2015) with UWB location tags and RFID feeders.
- Abstract: "the indoor individuals showed two main troughs of activity and food intake—in the middle of the day
  and in the middle of the night—and two main peaks: one in the morning (especially before sunrise and food
  renewal), the other in the evening (following the end of the work day of the animal staff and before sunset),
  supporting previous work demonstrating peaks at dusk and dawn and confirming the crepuscular nature of the
  species. No general pattern emerged according to a more nocturnal versus diurnal organisation."
- Conclusion: "Bimodality, more than chronotypes, seems therefore to best characterise the activity and feeding
  rhythms of the species".
- Their own caveat (p. 12): "In our conditions, we could not standardise human activity due to time constraints
  imposed to technicians. This might have differentially affected the activity of the cats." And (p. 11): peaks
  "relied on anticipation of food renewal in the morning and end of human presence in the late afternoon."
- Funding: "This study has been funded by Royal Canin." Three authors are at the Royal Canin Research Center.
- Confidence: high.

**F10.2 Parker et al. 2022 (indoor vs outdoor).** Marine Parker, Jessica Serra, Bertrand L. Deputte, Brunilde
Ract-Madoux, Marie Faustin and Etienne Challet, "Comparison of Locomotor and Feeding Rhythms between Indoor and
Outdoor Cats Living in Captivity", *Animals* 12(18):2440 (2022), DOI
[10.3390/ani12182440](https://doi.org/10.3390/ani12182440), PMC9494968 (full text read via PMC).
- Abstract: "Bimodality was detected in the activity and feeding rhythms of both groups, while twilight triggered
  crepuscular peaks." Simple summary: "Both populations moved and ate more at twilight and when humans were
  present." And: "the outdoor cats were more active at night than the indoor cats".
- Their literature summary (Introduction): "The activity pattern of the cat has most often been described as with
  a tendency towards nocturnality" ... "Be that as it may, crepuscularity seems to best characterise the activity
  pattern of the cat, with regular peaks occurring near twilight, whether natural or artificial".
- Confidence: high.

**F10.3 Piccione et al. 2013 (pet cats, two housing conditions).** G. Piccione, S. Marafioti, C. Giannetto, M.
Panzera and F. Fazio, "Daily rhythm of total activity pattern in domestic cats (Felis silvestris catus)
maintained in two different housing conditions", *J. Vet. Behav.* 8(4):189–194 (2013), DOI
[10.1016/j.jveb.2012.09.004](https://doi.org/10.1016/j.jveb.2012.09.004). Paywalled; abstract not available to me
(ScienceDirect 403; Semantic Scholar elides it).
- As described by Parker et al. 2019 (p. 12): "a group of pet cats having low access to an outdoor garden lived in
  stronger symbiosis with their owners and was most active during the photophase (daytime) compared to
  individuals having outdoor access more often and which exhibited more robust daily rhythmicity and the highest
  level of activity during the scotophase (nighttime". Parker et al. 2022 add that the low-access group was "also
  more active when their owners were home".
- Confidence: medium (secondary, via two papers by the same later group).

**F10.4 What we can honestly say.** Yes, with the scope inside the claim. The tracked colony cats show two daily
peaks near dawn and dusk and lulls at midday and midnight; the authors call this crepuscular. But the studied
cats were colony cats (one sponsor), the peaks also lined up with feeding and staff schedules, and pet cats with
little outdoor access can shift toward daytime and their people (F10.3).
- Suggested grounding sentence: "The numbers are made up, but the shape is borrowed from studies that tracked
  colony cats around the clock: activity peaked around dawn and dusk and dipped at midday and midnight. Real cats
  vary, and house cats often follow their people's schedule."
- **Commonly misstated:** "Cats are nocturnal." The literature is split; the reviews above say crepuscular, or
  bimodal, describes it best. "All house cats are most active at dawn and dusk." Housing and humans shift the
  pattern (F10.3).

---

## 11. Commonly misstated (collected for the pages)

- **"Bias–variance: total error = bias + variance."** For squared error it is bias² + variance + noise, exactly;
  the noise term belongs to the data, not the model (F2.2, F2.5, Aggarwal F1.3).
- **"The trade-off is a law."** Geman et al. say "often" (F2.3); for 0–1 loss it "behaves differently" (F2.5);
  past the interpolation point, test error can fall again ("double descent", F2.6).
- **"Geman et al. discovered bias–variance."** They present it as "well known" and bring it to neural networks
  (F2.3).
- **"Stone invented cross-validation."** Hold-out goes back to Larson 1931; Stone credits others and contributed
  CV-for-choice plus nested assessment (F3.1–F3.4).
- **"Cross-validation tells you how good your model is."** ESL: it "only estimates effectively the average
  error" over training sets (F4.2). And once CV picked the model, that same CV score is optimistic (F4.4, F4.5).
- **"It's fine to select features on all the data, then cross-validate."** ESL's example: 3% CV error when the
  truth is 50% (F4.3).
- **"Peeking at the test set once or twice is harmless."** ESL: repeated use "will underestimate the true test
  error, sometimes substantially" (F4.1); safe reuse needs special methods (F4.6).
- **"The Ensemble overfit the Netflix quiz set" / "20 minutes before the deadline."** Tie on test, broken by
  submission time; 19 min 54 s between the two submissions, 24 min before the close (F9.4).
- **"Ridge always beats least squares" / "ridge selects variables."** (F5.2, end of §5.)
- **"Ridge was named for a ridge in the loss surface."** Named after Hoerl's "ridge analysis" of response surfaces
  (F5.3).
- **"Ridge came from Tikhonov."** Same mathematics, separate origins; Hoerl & Kennard don't cite him (F5.4).
- **"L1 always zeroes weights" / "the lasso finds the true variables" / "a zero means it doesn't matter."**
  (§6 list, F6.3, F6.7.)
- **"Aggarwal explains L1 sparsity with the diamond."** His slides use the update rule; the diamond is
  Tibshirani's Fig. 2 and ESL's Fig. 3.11 (F1.4, F6.3, F6.6).
- **"Runge discovered that equally spaced interpolation can diverge."** Méray saw it first; Runge made it famous
  (F7.3). And it is about interpolation without noise, not least-squares fitting (F7.3 note).
- **"Fermi said 'with four parameters I can fit an elephant.'"** Von Neumann's saying, via Fermi, via Dyson
  (F8.1). "Four parameters" in Mayer et al. are four complex numbers, eight real ones (F8.2).
- **"Cats are nocturnal."** (F10.4.)

---

## 12. Low / unverified (a page will not state these)

1. **Aggarwal 2nd-ed wording for §§5.1.2, 5.2, 5.3.1, 5.4.2–5.4.3.** Paywalled. His 1st-ed slides are quoted
   instead (F1.3–F1.5); assume close, not identical. Whether the 2nd-ed §5.1.2 still uses five points and an
   order-4 polynomial is not checked.
2. **Aggarwal on hold-out vs k-fold.** No slide deck covers 1st-ed §4.3; nothing of his on cross-validation is
   quoted here.
3. **Geisser 1975 and Allen 1974 contents.** Records verified; papers not read (publisher 403). What each proposed
   is per Arlot & Celisse and Stone's discussion (F3.3–F3.4).
4. **Mosteller & Tukey 1968.** Quoted only as reproduced by Stone 1974 (F3.2).
5. **Tikhonov 1943/1963 papers.** Not read; page numbers for the 1943 note differ between sources (176–179 in
   the Encyclopedia of Mathematics vs 195–198 elsewhere) (F5.4).
6. **Runge 1901 itself.** Not read; bibliographic details from Wikipedia/MathWorld, consistent with Trefethen
   (F7.1).
7. **Breiman's garrote paper** (*Technometrics* 37, 1995, pp. 373–384 is the usual citation): record not
   checked. Tibshirani 1996 cites a 1993 version; the 2011 retrospective cites 1995.
8. **Dwork et al. 2015 body.** Only the abstract read (F4.6).
9. **Belkin et al. 2019 body and figures.** Only the abstract read (F2.6).
10. **TRIPOD+AI (2024).** Record only (F4.7).
11. **Piccione et al. 2013.** Abstract unavailable; findings via Parker et al. (F10.3).
12. **"Zoomies" / frenetic random activity periods (FRAPs).** No reputable veterinary source found in the time
    available. Search results pointed to Wikipedia, Live Science (blocked to my fetcher, 403) and Care.com, which
    say FRAPs are normal short bursts of running, of unknown cause, and in cats often at dusk and dawn or after
    using the litter box. Do not state any of this on a page without a veterinary source (Cornell Feline Health
    Center or International Cat Care would be the places to look).
13. **The exact Netflix qualifying-set size.** "Over 3 million" (Bennett & Lanning) vs "nearly 3 million"
    (FAQ). Use "about 3 million" (F9.1).

---

## 13. Added after the outside reviews (Flame, 23 Dec 2026)

**F13.1 L2 penalty vs weight decay.** Ilya Loshchilov and Frank Hutter, "Decoupled Weight Decay
Regularization", ICLR 2019, arXiv:1711.05101 (abstract read on arxiv.org, 23 Dec 2026): "L₂ regularization
and weight decay regularization are equivalent for standard stochastic gradient descent (when rescaled by
the learning rate), but as we demonstrate this is *not* the case for adaptive gradient algorithms, such as
Adam." Confidence: high for the abstract. Use: the equivalence holds for plain gradient descent; some
modern optimizers keep the two separate.

**F13.2 Single ridge weights can grow.** Computed: on Toy 5.4's day 1 (wiggle 11, the slider's 21
strengths), a single standardized ridge weight grew in size between neighbouring notches 30 times and
changed sign 17 times, while the weights' total size (√Σw²) fell at every notch (tests/widget-fit.test.js,
tests/shrink.test.js). GPT's review cites Tibshirani 1996 for the same point with correlated predictors.
So: "L2 shrinks the weights as a group", not "every weight".
