# Toys 5.7, 6.1 and 6.2 facts packet: "Know When to Stop", "Bumps That Bend Space", "Connect the Bumps"

*v1.0 · 24 Dec 2026 · fact desk (Flame's research agent)*

This file holds sources, not copy. Every fact below was checked against the source named on 24 Dec 2026,
unless its confidence line says otherwise.

**Confidence key.** **High**: I read the primary source (or the publisher's or author's own copy) and quote it.
**Medium**: a reliable secondary source, a primary source I saw only in part, or my own reading of a source
that does not say it in one sentence. **Low / unverified**: widely repeated, but I could not check it. Those
are collected at the end. **Computed**: arithmetic I did myself (shown, so anyone can redo it); it is not a
citation.

Notes on reading: Morgan & Bourlard (1990), Wang, Venkatesh & Judd (1994), Cover (1965), Broomhead & Lowe
(1988), Fornberg & Wright (2004) and Franke's 1979 report are OCR'd scans; every quote from them was checked
against a rendered image of the page. Prechelt's two papers, Schaback (1995), Driscoll & Fornberg (2002) and
Fornberg, Larsson & Flyer (2011) were read in the authors' own posted copies (preprints or manuscripts); their
text layers drop ligatures ("fi", "ff") and some symbols, which I restored from page images. The *Deep
Learning* book's HTML drops ε and ≪ (private-use glyphs); restored from the raw HTML. Formulas are rewritten in
plain Unicode. Square brackets inside quotes are mine.

---

## 1. The companion textbook (Aggarwal)

**F1.1 Where these toys live in the book (2nd-ed numbering).** Titles and start pages exactly as printed in the
contents of Springer's free front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(downloaded 24 Dec 2026; contents pp. XVI–XVII). Book: Charu C. Aggarwal, *Neural Networks and Deep Learning:
A Textbook*, 2nd ed., Springer Cham 2023, DOI [10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0).
Page ranges from Crossref.

Chapter 5 "Teaching Deep Learners to Generalize", pp. 165–213, DOI
[10.1007/978-3-031-29642-0_5](https://doi.org/10.1007/978-3-031-29642-0_5):

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 5.6 Early Stopping | 188 | 5.7 |
| 5.6.1 Understanding Early Stopping from the Variance Perspective | 189 | 5.7 |
| (next: 5.7 Unsupervised Pretraining) | 189 | |

So §5.6 including 5.6.1 runs about pp. 188–189 (two pages at most).

Chapter 6 "Radial Basis Function Networks", pp. 215–230, DOI
[10.1007/978-3-031-29642-0_6](https://doi.org/10.1007/978-3-031-29642-0_6):

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 6.1 Introduction | 215 | 6.1 |
| 6.2 Training an RBF Network | 218 | 6.1, 6.2 |
| 6.2.1 Training the Hidden Layer | 218 | 6.1 |
| 6.2.2 Training the Output Layer | 220 | 6.1, 6.2 |
| 6.2.3 Iterative Construction of Hidden Layer | 221 | |
| 6.2.4 Fully Supervised Learning of Hidden Layer | 222 | |
| 6.3 Variations and Special Cases of RBF Networks | 223 | |
| 6.3.1 Classification with Perceptron Criterion | 224 | 6.1 |
| 6.3.2 Classification with Hinge Loss | 224 | 6.1 |
| 6.3.3 Example of Linear Separability Promoted by RBF | 224 | 6.1 |
| 6.3.4 Application to Interpolation | 226 | 6.2 |
| 6.4 Relationship with Kernel Methods | 227 | |
| 6.4.1 Kernel Regression Is a Special Case of RBF Networks | 227 | |
| 6.4.2 Kernel SVM Is a Special Case of RBF Networks | 228 | |
| 6.5 Summary · 6.6 Bibliographic Notes and Software Resources · 6.7 Exercises | 229 · 229 · 229 | |

- The Preface (p. VIII) says: "We have included some "forgotten" architectures like RBF networks and Kohonen
  self-organizing maps because of their potential in many applications."
- Confidence: high for numbers, titles and pages. I read the contents and the free two-page preview of Chapter 6
  (F1.3), not the chapter bodies (paywalled).

**F1.2 1st-edition numbering (do not mix).** From Springer's 1st-ed front matter,
https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1 (Springer 2018, DOI
[10.1007/978-3-319-94463-0](https://doi.org/10.1007/978-3-319-94463-0)); page ranges from Crossref.
- Early stopping: **4.6** Early Stopping (p. 192), **4.6.1** Understanding Early Stopping from the Variance
  Perspective (p. 192), in Chapter 4 (pp. 169–216). The 1st ed. also had a short **1.4.1.3** Early Stopping
  (p. 27) in Chapter 1.
- RBF: **Chapter 5** "Radial Basis Function Networks" (pp. 217–233): 5.1 Introduction (217); 5.2 Training an RBF
  Network (220); 5.2.1 Training the Hidden Layer (221); 5.2.2 Training the Output Layer (222); 5.2.2.1 Expression
  with Pseudo-Inverse (224); 5.2.3 Orthogonal Least-Squares Algorithm (224); 5.2.4 Fully Supervised Learning (225);
  5.3 Variations and Special Cases (226); 5.3.1 Perceptron Criterion (226); 5.3.2 Hinge Loss (227); 5.3.3 Example
  of Linear Separability Promoted by RBF (227); 5.3.4 Application to Interpolation (228); 5.4 Relationship with
  Kernel Methods (229); 5.4.1 "Kernel Regression as a Special Case..." (229); 5.4.2 "Kernel SVM as a Special
  Case..." (230); 5.4.3 Observations (231). Also 1.6.2 Radial Basis Function Networks (p. 37).
- So: 1st-ed 4.6 = 2nd-ed 5.6; 1st-ed Ch. 5 = 2nd-ed Ch. 6. The 2nd ed. dropped the pseudo-inverse and
  orthogonal-least-squares subsection titles (6.2.3 is now "Iterative Construction of Hidden Layer") and the
  "Observations" subsection, and changed "as a" to "Is a" in the kernel titles.
- Confidence: high.

**F1.3 Aggarwal's own 2nd-ed words, Chapter 6 opening (pp. 215–216).** Read in Springer's free preview of the
chapter's first two pages, https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_6 (checked
against rendered pages).
- Epigraph (p. 215): ""Two birds disputed about a kernel, when a third swooped down and carried it off."–
  African Proverb"
- Architecture (p. 215): "an RBF network typically uses only an input layer, a single hidden layer (with a special
  type of behavior defined by RBF functions), and an output layer."
- The hidden layer's job (p. 215): "The hidden layer takes the input points, in which the class structure might
  not be linearly separable, and transforms them into a new space that is (often) linearly separable."
- **He does invoke Cover** (p. 216): "This principle is based on Cover's theorem on separability of patterns [87],
  which states that pattern classification problems are more likely to be linearly separable when cast into a
  high-dimensional space with a nonlinear transformation. Furthermore, certain types of transformations in which
  features represent small localities in the space are more likely to lead to linear separability."
- Size of the hidden layer (p. 216): "Although the dimensionality of the hidden layer is typically greater than
  the input dimensionality, it is always less than or equal to the number of training points. An extreme case in
  which the dimensionality of the hidden layer is equal to the number of training points can be shown to be
  roughly equivalent to kernel learners." And: "For low-dimensional inputs, it is typical for the value of m to be
  larger than the input dimensionality d, but smaller than the number of training points n."
- Output layer (p. 216): "The output layer uses an activation and loss function based on nature of the
  application. For example, binary predictions might use logistic loss, whereas real-valued predictions might used
  [sic] squared loss with identity activation."
- Universal approximation (p. 216): "Like feed-forward networks, RBF networks are universal function
  approximators."
- **The Gaussian formula exactly as he writes it** (p. 216, eq. 6.1): hᵢ = Φᵢ(X̄) = exp(−‖X̄ − μ̄ᵢ‖² / (2·σᵢ²))
  ∀i ∈ {1, ..., m}. Each hidden unit has a prototype μ̄ᵢ and "a bandwidth denoted by σᵢ. Although the prototype
  vectors are always specific to particular units, the bandwidths of different units σᵢ are often set to the same
  value σ. The prototype vectors and bandwidth(s) are usually learned either in an unsupervised way, or with the
  use of mild supervision."
- Note: p. 215 prints a stray "?" ("what we have seen in ?the previous chapters"); a typo in the book, not mine.
- Confidence: high (publisher's own preview). Reference [87] is presumably Cover 1965, but the bibliography is
  paywalled (unverified).

**F1.4 Aggarwal's 1st-edition slides on RBF networks (not the 2nd-ed text).** His site,
http://www.charuaggarwal.net/neural.htm, says the slides are "currently only for the first edition in large part."
Deck: http://www.charuaggarwal.net/Chap5slides.pdf, headed "Neural Networks and Deep Learning, Springer, 2018
Chapter 5 Radial Basis Function Networks" (11 slides; checked against rendered slides).
- Same Gaussian, same σ: "hᵢ = Φᵢ(X̄) = exp(−‖X̄ − μ̄ᵢ‖²/(2·σᵢ²)) ∀i ∈ {1, ..., m} (1)"; "Common to set each
  σᵢ = σ"; output "ŷ = Σᵢ₌₁ᵐ wᵢhᵢ [Real-valued outputs]".
- Slide "How do RBF Networks Classify Nonlinearly Separable Classes?": "Work on Cover's principle of separability
  of patterns." "Transforming low-dimensional data to high-dimensional space leads to greater ease in linear
  separation." "The prototypes define local influence regions of the space." "Each feature corresponds to a local
  region." "The final layer puts each region on the appropriate side of the separator."
- Slide "Illustration of Separation Process": four clusters in an XOR-like layout, labelled "NOT LINEARLY
  SEPARABLE IN INPUT SPACE BUT SEPARABLE IN 4-DIMENSIONAL HIDDEN SPACE", with "One prototype from each cluster."
  and "Each local region is mapped to its own feature with a possible linear separator as W̄ = [1, −1, 1, −1]."
- **Centres and widths** (slide "Training the Hidden Layer"): "The prototypes can be sampled from data or can be
  centroids of clusters." "Let dₘₐₓ be maximum distance between pairs of prototypes and dₐᵥₑ be average distance."
  "Two heuristic choices of σ are dₘₐₓ/√m and 2·dₐᵥₑ." "The bandwidth can also also [sic] be tuned on validation
  data."
- Two-phase training: "Learn the prototype vectors μ̄ᵢ and bandwidth σ in an unsupervised manner." "Learn the
  weights of the output layer in supervised manner."
- Kernel link (slide "Kernel Methods are Special Cases of RBF Networks"): "Set the prototypes to all data points
  and:" "Linear output layer (squared loss) for kernel regression/Fisher discriminant." "Linear output layer (hinge
  loss) for SVM" "Logistic output layer (log loss) for kernel logistic regression".
- When to use: "RBF networks are best when the data is noisy (but structure is less intricate)." "Unsupervised
  feature engineering is robust to noise."
- Against supervising the hidden layer: "Generally, supervision of hidden layer leads to overfitting." "RBF
  prototype/bandwidth parameters have too complicated a loss surface to be learned in a supervised manner." "Only
  mild forms of supervision desirable (e.g., tuning σ or mildly supervised prototype collection)."
- Confidence: high that these are his slide words; medium as a guide to the 2nd-ed text.
- **Not on the slides:** early stopping (his Chapter 4 deck has no §4.6 slides; the combined deck
  AllSlides.pdf has none either), interpolation, Micchelli, least-squares/pseudo-inverse formulas, the perceptron
  criterion for RBF. See Low / unverified.

---

## 2. Early stopping in practice (toy 5.7)

**F2.1 The textbook definition.** Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning* (MIT Press
2016), §7.8 "Early Stopping", pp. 241–249, free at https://www.deeplearningbook.org/contents/regularization.html.
- Opening (pp. 241–243): "When training large models with sufficient representational capacity to overfit the
  task, we often observe that training error decreases steadily over time, but validation set error begins to rise
  again. See figure 7.3 for an example of this behavior, which occurs reliably."
- Roll back to the best (p. 243): "This means we can obtain a model with better validation set error (and thus,
  hopefully better test set error) by returning to the parameter setting at the point in time with the lowest
  validation set error. Every time the error on the validation set improves, we store a copy of the model
  parameters. When the training algorithm terminates, we return these parameters, rather than the latest
  parameters. The algorithm terminates when no parameters have improved over the best recorded validation error for
  some pre-specified number of iterations."
- Popularity (p. 243): "This strategy is known as early stopping. It is probably the most commonly used form of
  regularization in deep learning. Its popularity is due to both its effectiveness and its simplicity." (Note
  "probably".)
- Fig. 7.3 caption (p. 243): "Learning curves showing how the negative log-likelihood loss changes over time
  (indicated as number of training iterations over the dataset, or epochs). In this example, we train a maxout
  network on MNIST. Observe that the training objective decreases consistently over time, but the validation set
  average loss eventually begins to increase again, forming an asymmetric U-shaped curve."
- Training time as a dial (p. 243): "One way to think of early stopping is as a very efficient hyperparameter
  selection algorithm. In this view, the number of training steps is just another hyperparameter." And: "In the
  case of early stopping, we are controlling the effective capacity of the model by determining how many steps it
  can take to fit the training set."
- Confidence: high.

**F2.2 Algorithm 7.1 and "patience".** Same book, p. 244. Caption: "The early stopping meta-algorithm for
determining the best amount of time to train." Definitions: "Let n be the number of steps between evaluations.
Let p be the "patience," the number of times to observe worsening validation set error before giving up."
- The loop, in the book's notation: start with j ← 0, v ← ∞; "while j < p do": train n steps, v′ ←
  ValidationSetError(θ); "if v′ < v then" j ← 0, θ* ← θ, i* ← i, v ← v′ "else" j ← j + 1. Result: "Best
  parameters are θ*, best number of training steps is i*."
- So, as written, the counter j resets only on a **new best**; any check that is not a new best (worse, or merely
  equal) adds one. "Worsening" in the caption means "not better than the best so far", not "worse than the last
  check". (My reading of the pseudocode.)
- Cost note (p. 245): "An additional cost to early stopping is the need to maintain a copy of the best
  parameters."
- Confidence: high for the words; medium for the "not better than the best so far" gloss (it is what the
  pseudocode does).

**F2.3 It needs a validation set, and what to do afterwards.** Same book, pp. 245–246.
- "Early stopping requires a validation set, which means some training data is not fed to the model. To best
  exploit this extra data, one can perform extra training after the initial training with early stopping has
  completed."
- Algorithm 7.2: "A meta-algorithm for using early stopping to determine how long to train, then retraining on all
  the data." (Split, run Algorithm 7.1 to get i*, then "Set θ to random values again. Train on X⁽ᵗʳᵃⁱⁿ⁾ and
  y⁽ᵗʳᵃⁱⁿ⁾ for i* steps.") Caveat: "there is not a good way of knowing whether to retrain for the same number of
  parameter updates or the same number of passes through the dataset."
- Algorithm 7.3: "Meta-algorithm using early stopping to determine at what objective value we start to overfit,
  then continue training until that value is reached." Caveat: "the objective on the validation set may not ever
  reach the target value, so this strategy is not even guaranteed to terminate."
- Confidence: high.

**F2.4 Early stopping ≈ L2, and the exact conditions.** Same book, pp. 247–249.
- The claim, as scoped (p. 247): "Indeed, we can show how—in the case of a simple linear model with a quadratic
  error function and simple gradient descent—early stopping is equivalent to L2 regularization."
- Conditions used in the derivation: a quadratic approximation Ĵ around the minimum w* with Hessian H (eq. 7.33);
  start at the origin, w⁽⁰⁾ = 0 (footnote 3: "the argument holds for any other initial value w⁽⁰⁾"); learning rate
  ε "chosen to be small enough to guarantee |1 − ελᵢ| < 1"; then after τ steps Qᵀw⁽ᵗ⁾ = [I − (I − εΛ)ᵗ]Qᵀw*
  (eq. 7.40), versus L2's Qᵀw̃ = [I − (Λ + αI)⁻¹α]Qᵀw* (eq. 7.42).
- Conclusion (pp. 248–249): if ε, α and τ satisfy (I − εΛ)ᵗ = (Λ + αI)⁻¹α (eq. 7.43), "then L2 regularization and
  early stopping can be seen as equivalent (at least under the quadratic approximation of the objective
  function)." Further, "if all λᵢ are small (that is, ελᵢ ≪ 1 and λᵢ/α ≪ 1) then τ ≈ 1/(εα), α ≈ 1/(τε)."
- Which directions learn first (p. 249): "Parameter values corresponding to directions of significant curvature
  (of the objective function) are regularized less than directions of less curvature. Of course, in the context of
  early stopping, this really means that parameters that correspond to directions of significant curvature tend to
  learn early relative to parameters corresponding to directions of less curvature."
- And the limit of the equivalence (p. 249): "Early stopping is of course more than the mere restriction of the
  trajectory length; instead, early stopping typically involves monitoring the validation set error in order to
  stop the trajectory at a particularly good point in space."
- Geometry (p. 247): "Bishop (1995a) and Sjöberg and Ljung (1995) argued that early stopping has the effect of
  restricting the optimization procedure to a relatively small volume of parameter space in the neighborhood of the
  initial parameter value θₒ, as illustrated in figure 7.4."
- Confidence: high (ε and ≪ restored from the raw HTML).

**F2.5 "Patience" in software: Keras.** Keras 3 API docs, `keras.callbacks.EarlyStopping`,
https://keras.io/api/callbacks/early_stopping/ (raw page checked 24 Dec 2026).
- Signature defaults: monitor="val_loss", min_delta=0, patience=0, verbose=0, mode="auto", baseline=None,
  restore_best_weights=False, start_from_epoch=0.
- "Stop training when a monitored metric has stopped improving."
- patience: "Number of epochs with no improvement after which training will be stopped. Defaults to 0."
- min_delta: "Minimum change in the monitored quantity to qualify as an improvement, i.e. an absolute change of
  less than min_delta, will count as no improvement. Defaults to 0."
- restore_best_weights: "Whether to restore model weights from the epoch with the best value of the monitored
  quantity. If False, the model weights obtained at the last step of training are used. An epoch will be restored
  regardless of the performance relative to the baseline. If no epoch improves on baseline, training will run for
  patience epochs and restore weights from the best epoch in that set. Defaults to False."
- start_from_epoch: "Number of epochs to wait before starting to monitor improvement. This allows for a warm-up
  period in which no improvement is expected and thus training will not be stopped. Defaults to 0."
- **Toy note:** in Keras, rolling back to the best is **off by default** (restore_best_weights=False), and the
  default patience is 0. The toy's "stop, then roll back to the best" is the textbook version (F2.2, F2.7), not the
  Keras default.
- Confidence: high.

**F2.6 Prechelt: the basic recipe, and real curves.** Lutz Prechelt, "Early Stopping — But When?", in G. B. Orr
and K.-R. Müller (eds.), *Neural Networks: Tricks of the Trade*, LNCS 1524, Springer 1998, pp. 55–69, DOI
[10.1007/3-540-49430-8_3](https://doi.org/10.1007/3-540-49430-8_3); reprinted in the 2nd ed. (LNCS 7700, 2012),
pp. 53–67, DOI [10.1007/978-3-642-35289-8_5](https://doi.org/10.1007/978-3-642-35289-8_5) (both Crossref). Read
in the author's preprint hosted by KIT, https://publikationen.bibliothek.kit.edu/7498/1832 (title "Early Stopping
| but when?"; Fakultät für Informatik, Universität Karlsruhe; pages checked as images). Typesetting may differ from
the printed chapter.
- Abstract: "Validation can be used to detect when overfitting starts during supervised training of a neural
  network; training is then stopped before convergence to avoid the overfitting ("early stopping"). The exact
  criterion used for validation-based early stopping, however, is usually chosen in an ad-hoc fashion or training
  is stopped interactively."
- The idealized recipe (§1.2): "1. Split the training data into a training set and a validation set, e.g. in a
  2-to-1 proportion. 2. Train only on the training set and evaluate the per-example error on the validation set
  once in a while, e.g. after every fifth epoch. 3. Stop training as soon as the error on the validation set is
  higher than it was the last time it was checked. 4. Use the weights the network had in that previous step as the
  result of the training run."
- **Real curves have several dips** (§1.3, about his Fig. 2, "A real validation error curve", Glass dataset, 4+4
  hidden units): "Real validation error curves almost always have more than one local minimum. The above curve
  exhibits as many as 16 local minima before severe overfitting begins at about epoch 400. Of these local minima, 4
  are the global minimum up to where they occur. The optimal stopping point in this example would be epoch 205.
  Note that stopping in epoch 400 compared to stopping shortly after the first "deep" local minimum at epoch 45
  trades an about sevenfold increase of learning time for an improvement of validation set error by 1.1% (by
  finding the minimum at epoch 205)."
- "The only thing all curves seem to have in common is that the differences between the first and the following
  local minima are not huge."
- His framing: "choosing a stopping criterion predominantly involves a tradeoff between training time and
  generalization error."
- Confidence: high.

**F2.7 Prechelt's three stopping rules (GL, PQ, UP), exactly.** Same chapter, §2.1 (checked as images).
- Errors: Eₜᵣ(t) training error, Eᵥₐ(t) validation error, Eₜₑ(t) test error, "the average error per example",
  measured after epoch t. The test error "is not known to the training algorithm but estimates the generalization
  error and thus benchmarks the quality of the network resulting from training."
- Best so far: Eₒₚₜ(t) := min over t′ ≤ t of Eᵥₐ(t′), "the lowest validation set error obtained in epochs up to t".
- **GL (generalization loss):** GL(t) = 100 · (Eᵥₐ(t)/Eₒₚₜ(t) − 1), "the relative increase of the validation error
  over the minimum-so-far (in percent)". Rule GLα: "stop after first epoch t with GL(t) > α".
- **PQ (progress quotient):** a "training strip of length k" is k epochs n+1 ... n+k with n divisible by k;
  training progress "(in per thousand)" Pₖ(t) := 1000 · (Σ_{t′=t−k+1}^{t} Eₜᵣ(t′) / (k · min_{t′=t−k+1}^{t} Eₜᵣ(t′)) −
  1), "that is, "how much was the average training error during the strip larger than the minimum training error
  during the strip?"" Rule PQα: "stop after first end-of-strip epoch t with GL(t)/Pₖ(t) > α".
- **UP (consecutive increases):** "UP₁: stop after first end-of-strip epoch t with Eᵥₐ(t) > Eᵥₐ(t − k)"; "UPₛ:
  stop after epoch t iff UPₛ₋₁ stops after epoch t − k and Eᵥₐ(t) > Eᵥₐ(t − k)". In words: "stop when the
  generalization error increased in s successive strips."
- "In the following we will always assume strips of length 5 and measure the validation error only at the end of
  each strip."
- Safety net: "None of these criteria alone can guarantee termination. We thus complement them by the rule that
  training is stopped when the progress drops below 0.1 or after at most 3000 epochs."
- **Roll back to the best:** "All stopping criteria are used in the same way: They decide to stop at some time t
  during training and the result of the training is then the set of weights that exhibited the lowest validation
  error Eₒₚₜ(t)."
- The 14 criteria tested (§3.2): "GL₁, GL₂, GL₃, GL₅, PQ₀.₅, PQ₀.₇₅, PQ₁, PQ₂, PQ₃, UP₂, UP₃, UP₄, UP₆, and UP₈."
- Toy note: the toy's "patience" (checks without a new best) is closest to Keras/Goodfellow (F2.2, F2.5), not to
  Prechelt's UP (consecutive increases versus the previous strip). Name the toy's rule plainly.
- Confidence: high.

**F2.8 Prechelt's conclusion, with the numbers.**
- Abstract (chapter): "An empirical investigation on multi-layer perceptrons shows that there exists a tradeoff
  between training time and generalization: From the given mix of 1296 training runs using different 12 problems
  and 24 different network architectures I conclude slower stopping criteria allow for small improvements in
  generalization (here: about 4% on average), but cost *much* more training time (here: about factor 4 longer on
  average)."
- §2.2: "The results indicate that "slower" criteria, which stop later than others, on the average lead to improved
  generalization compared to "faster" ones. However, the training time that has to be expended for such
  improvements is rather large on average and also varies dramatically when slow criteria are used. The systematic
  differences between the criteria *classes* are only small."
- His rules: "1. Use fast stopping criteria unless small improvements of network performance (e.g. 4%) are worth
  large increases of training time (e.g. factor 4). 2. To maximize the probability of finding a "good" solution (as
  opposed to maximizing the average quality of solutions), use a GL criterion. 3. To maximize the average quality
  of solutions, use a PQ criterion if the network overfits only very little or an UP criterion otherwise."
- Quantification (§3, the answer to his question "6. *Quantification*", just before §3.5): "In the range of criteria examined we can roughly trade a 4% decrease in test error
  (from 1.024 to 0.988) for an about fourfold increase in training time (from 0.766 to 3.095). Within this range,
  some criteria are somewhat better than others, but there is no panacea."
- Setup (§3.2): 12 Proben1 problems (9 classification, 3 approximation), each split "into training (50%),
  validation (25%), and test set (25% of examples) in three different random ways, resulting in 36 datasets",
  each trained with "12 different feedforward network topologies", with "two runs ... with linear output units and
  one with sigmoidal output units", RPROP training. "Altogether, 1296 training runs were made for the comparison,
  giving 18144 stopping criteria performance records for the 14 criteria."
- **Computed:** 12 problems × 3 splits × 12 topologies × 3 runs = 1296; 1296 × 14 = 18144. The abstract's "24
  different network architectures" does not match the body's "12 different feedforward network topologies"; 12
  topologies × 2 output-unit types = 24 would reconcile them (my guess). Quote "12 problems, 1296 runs, 14
  criteria" and avoid the 24.
- Companion paper: Lutz Prechelt, "Automatic early stopping using cross validation: quantifying the criteria",
  *Neural Networks* 11(4):761–767 (June 1998), DOI
  [10.1016/S0893-6080(98)00010-0](https://doi.org/10.1016/S0893-6080(98)00010-0) (Crossref). Read in the author's
  preprint, https://publikationen.bibliothek.kit.edu/7398/1205 ("Appeared in Neural Networks 1998", dated
  "December 12, 1997"). Abstract: "14 different automatic stopping criteria from 3 classes were evaluated
  empirically for their efficiency and effectiveness in 12 different classification and approximation tasks using
  multi layer perceptrons with RPROP training." Conclusion: "Systematic differences between the criteria
  *classes*, if any, are insignificant." Its rule 3 in the preprint reads "To minimize the average quality of
  solutions" (checked on the page image), evidently a slip for "maximize" (the chapter says "maximize"). Quote the
  chapter's version.
- Confidence: high.

**F2.9 Why the chosen step needs an untouched test set.** Three pieces, one of them my reasoning.
- Prechelt kept a separate test set and judged the criteria on it (F2.7, F2.8: "4% decrease in test error"). His
  setup also says (§3.2): "The validation set is never used for weight adjustment. This decision was made in order
  to obtain pure stopping criteria results. In contrast, in a real application one would include the validation set
  examples in the training set and retrain from scratch after a reasonable stopping time has been computed." (Same
  idea as Goodfellow's Algorithm 7.2, F2.3.)
- Goodfellow's own hedge (F2.1): "better validation set error (and thus, hopefully better test set error)".
- A sentence to handle with care. Prechelt §1.3: "If representative data is used, the validation error is an
  unbiased estimate of the actual network performance; so we expect a 1.1% decrease of the generalization error in
  this case. Nevertheless, overfitting might sometimes go undetected because the validation set is finite and thus
  not perfectly representative of the problem." **My reading:** the validation error of a weight set fixed in
  advance is unbiased; the validation error of the step **picked because it was the lowest** of many checks is not,
  because the pick favours checks where the validation noise happened to be kind. That is the model-selection
  optimism of toy 5.2 (packet toy-5.1-5.2-5.4-facts.md, F4.1 ESL's "vault" and F4.4 Cawley & Talbot 2010), applied
  to one dial, the stopping step.
- Confidence: high for the quotes; medium for the reasoning (standard, but no source above says it about early
  stopping in one sentence).

---

## 3. Why stopping early helps, and where the U-shape breaks (toy 5.7)

**F3.1 Spectral bias: smooth parts first.** Nasim Rahaman, Aristide Baratin, Devansh Arpit, Felix Draxler, Min
Lin, Fred A. Hamprecht, Yoshua Bengio and Aaron Courville, "On the Spectral Bias of Neural Networks", *Proc. 36th
ICML*, PMLR 97 (2019); read as arXiv:1806.08734v3 (31 May 2019), which carries the PMLR header.
- Abstract: "By using tools from Fourier analysis, we highlight a learning bias of deep networks towards low
  frequency functions – i.e. functions that vary globally without local fluctuations – which manifests itself as a
  frequency-dependent learning speed."
- Introduction: "we find that these networks prioritize learning the low frequency modes, a phenomenon we call the
  spectral bias." Contribution 2: "We find empirical evidence of a spectral bias: i.e. lower frequencies are
  learned first."
- **The early-stopping link, in their Fig. 4 caption** (validation curves with noise added to the target): "Gist:
  Low frequency noise affects the network more than their high-frequency counterparts. Further, for high-frequency
  noise, one finds that the validation loss dips early in the training. Both these observations are explained by
  the fact that network readily fit lower frequencies, but learn higher frequencies later in the training."
- Scope, in their words: "We focus the discussion on networks with rectified linear unit (ReLU) activations"; and
  "high frequencies get easier to learn when the data lies on a lower-dimensional manifold of complex shape".
- Toy note: this is the honest one-line "why" for toy 5.7's curve: the net picks up the smooth trend first and the
  jagged noise later, so the check error dips while the smooth part is being learned and rises once the noise is.
  Scope: shown for ReLU nets on their tasks, not a law.
- Confidence: high.

**F3.2 For linear least squares, gradient descent fits the big directions first.** Alnur Ali, J. Zico Kolter and
Ryan J. Tibshirani, "A Continuous-Time View of Early Stopping for Least Squares Regression", *Proc. 22nd AISTATS*,
PMLR 89 (2019); read as arXiv:1810.10082v4.
- "Yao et al. (2007) point out that early stopped gradient descent is a spectral filter, just like ℓ2
  regularization."
- The two shrinkage maps on the eigenvalues s of XᵀX/n: "This map is g_ridge(s, λ) = s/(s + λ) for ridge, and
  g_gf(s, t) = 1 − exp(−ts) for gradient flow. We see both apply more shrinkage for smaller values of s, i.e.,
  lower-variance directions of XᵀX/n, but do so in apparently different ways." They note the calibration λ = 1/t
  gives "grossly similar behaviors", and prove (abstract) "that the risk of gradient flow is no more than 1.69 times
  that of ridge, along the entire path".
- The same point in *Deep Learning* §7.8 (F2.4): directions of "significant curvature tend to learn early".
- Cited source behind it: Y. Yao, L. Rosasco and A. Caponnetto, "On early stopping in gradient descent learning",
  *Constructive Approximation* 26 (2007) 289–315 (citation as given by Ali et al.; not read).
- Confidence: high for Ali et al.'s and Goodfellow's words.

**F3.3 Epoch-wise double descent: the U is common, not a law.** Preetum Nakkiran, Gal Kaplun, Yamini Bansal,
Tristan Yang, Boaz Barak and Ilya Sutskever, "Deep Double Descent: Where Bigger Models and More Data Hurt", ICLR
2020; read as arXiv:1912.02292v1 (4 Dec 2019).
- Abstract: "we show that double descent occurs not just as a function of model size, but also as a function of
  the number of training epochs."
- The claim (§1): "The test error of a large model first decreases (at the beginning of training), then increases
  (around the critical regime), then decreases once more (at the end of training)—that is, training longer can
  correct overfitting." Peak location: "a corresponding peak in test performance when models are trained just long
  enough to reach ≈0 train error."
- **Who gets which curve** (§6): "sufficiently large models can undergo a "double descent" behavior where test
  error first decreases then increases near the interpolation threshold, and then decreases again. In contrast, for
  "medium sized" models, for which training to completion will only barely reach ≈0 error, the test error as a
  function of training time will follow a classical U-like curve where it is better to stop early. Models that are
  too small to reach the approximation threshold will remain in the "under parameterized" regime where increasing
  train time monotonically decreases test error."
- **Condition:** "many settings of dataset and architecture exhibit epoch-wise double descent, in the presence of
  label noise." "As in model-wise double descent, the test error peak is accentuated with label noise." Their
  settings: ResNet18s and 5-layer CNNs on CIFAR-10/100 with 10–20% label noise, Adam or SGD, up to 4K epochs.
- Their practical note (App. E.1): "A practical recommendation resulting from epoch-wise double descent is that
  stopping the training when the test error starts to increase may not always be the best strategy. In some cases,
  the test error may decrease again after reaching a maximum, and the final value may be lower than the minimum
  earlier in training."
- And the framing (§1): "In some settings, "early stopping" improves test performance, while in other settings
  training neural networks to zero training error only improves performance."
- Confidence: high (arXiv v1; the ICLR camera-ready not compared).

**F3.4 A theory of the three phases (for a network like an RBF net).** Changfeng Wang, Santosh S. Venkatesh and
J. Stephen Judd, "Optimal Stopping and Effective Machine Complexity in Learning", in *Advances in Neural
Information Processing Systems 6* (NIPS 1993, publ. 1994), pp. 303–310, free at
https://papers.nips.cc/paper_files/paper/1993/file/43fa7f58b7eac7ac872209342e62e8f1-Paper.pdf (OCR'd; abstract
checked on the page image). Affiliations: University of Pennsylvania (Wang, Venkatesh), Siemens Corporate Research
(Judd).
- Abstract: "We study the problem of when to stop learning a class of feedforward networks – networks with linear
  outputs neuron and fixed input weights – when they are trained with a gradient descent algorithm on a finite
  number of examples. Under general regularity conditions, it is shown that there are in general three distinct
  phases in the generalization performance in the learning process, and in particular, the network has better
  generalization performance when learning is stopped at a certain time before the global minimum of the empirical
  error is reached." And: "It is shown that stopping learning before the global minimum of the empirical error has
  the effect of network size selection."
- Toy note: "fixed input weights, trained linear outputs" is exactly the shape of an RBF network with fixed bumps.
- Prechelt's bias–variance gloss on it (chapter §4, checked as image): "At the beginning of training (phase I), the
  error is dominated by what Wang et al. call the *approximation error* — the network has hardly learned anything
  and is still very biased. During training this part of the error is further and further reduced. At the same
  time, however, another component of the error increases: the *complexity error* that is induced by the increasing
  variance of the network model as the possible magnitude and diversity of the weights grows." And: "The task of
  early stopping as described in the present work is to detect when phase II ends and the dominance of the variance
  part begins." He adds that Wang et al.'s analysis "applies to networks where only output weights are being
  trained; no hidden layer training is captured."
- Confidence: high. (This is the nearest verified source to Aggarwal's "variance perspective"; his own §5.6.1
  wording is unverified.)

---

## 4. Early stopping: history, as sources tell it (toy 5.7 history drawer)

**F4.1 Morgan & Bourlard (NIPS 2, 1989; published 1990).** N. Morgan and H. Bourlard, "Generalization and
Parameter Estimation in Feedforward Nets: Some Experiments", in D. S. Touretzky (ed.), *Advances in Neural
Information Processing Systems 2* (Morgan Kaufmann 1990), pp. 630–637; free at
https://papers.neurips.cc/paper_files/paper/1989/file/63923f49e5241343aa7acb6a06a751e7-Paper.pdf (the NeurIPS site
files it under 1989, the conference year; Prechelt cites it as 1990). OCR'd; quotes checked on page images.
Affiliations: Morgan, International Computer Science Institute, Berkeley; Bourlard, Philips Research Laboratory
Brussels.
- Abstract: "We report the results of these studies, and show the application of cross-validation techniques to
  prevent overfitting."
- Introduction: "cross-validation techniques, which have also proved quite useful for autoregressive model order
  determination, appear to improve generalization when used as a stopping criterion for iteration, and thus
  preventing overtraining."
- What they did (speech data, p. 635): "improvement on the test set was checked after each iteration." And: "in
  this case, we stopped iterating (by any one particular criterion) when that criterion was leading to no new test
  set performance improvement. While we had not yet done the simulations described above, we had observed the
  necessity for such an approach over the course of our speech research."
- **Their words for the sets are swapped relative to today:** "this approach was systematized by splitting the data
  in three parts: one for the training, one for the test and a third one absolutely independent of the training
  procedure for validation. No significant difference was observed between classification rates for the test and
  validation data." (Their "test" set is our validation set; their "validation" set is our test set.)
- Conclusion (p. 636): "perhaps the most significant result is that it was possible to greatly reduce the
  sensitivity to the choice of network size by directly observing the network performance on an independent test
  set during the course of learning (cross-validation). If iterations are not continued past this point, fewer
  measurements are required."
- Who credits them: Prechelt (NN 1998 preprint) names "early stopping (Morgan & Bourlard, 1990)" as the reference
  for the technique; Ali et al. (2019): "the foundations of the idea date back at least 30 years in machine
  learning, where early-stopped gradient descent was found to be effective in training neural networks (Morgan and
  Bourlard, 1989)".
- Confidence: high.

**F4.2 Wang, Venkatesh & Judd (1994).** See F3.4. Their own introduction (p. 304): "Recently, it has often been
observed that when a network is trained by a gradient descent algorithm, there exists a critical region in the
training epochs where the trained network generalizes best, and after that region the generalization error will
increase (frequently called over-training)." So by 1993 the observation was "often" made. Confidence: high
(OCR'd; text matches the page).

**F4.3 Sjöberg & Ljung (1995).** J. Sjöberg and L. Ljung, "Overtraining, regularization and searching for a
minimum, with application to neural networks", *International Journal of Control* 62(6):1391–1407 (Dec 1995), DOI
[10.1080/00207179508921605](https://doi.org/10.1080/00207179508921605); earlier version in *IFAC Proceedings
Volumes* 25(14):73–78 (1992), DOI [10.1016/S1474-6670(17)50715-6](https://doi.org/10.1016/S1474-6670(17)50715-6)
(Crossref records). Paper not read. What they argued, per *Deep Learning* §7.8 (F2.4): that early stopping
restricts the optimization "to a relatively small volume of parameter space in the neighborhood of the initial
parameter value". Confidence: high for the records; medium for the content (secondary).

**F4.4 The older line: stopping an iteration early in inverse problems.**
- L. Landweber, "An Iteration Formula for Fredholm Integral Equations of the First Kind", *American Journal of
  Mathematics* 73(3):615–624 (July 1951), DOI [10.2307/2372313](https://doi.org/10.2307/2372313) (Crossref; first
  page 615; paper not read).
- Otto Neall Strand, "Theory and Methods Related to the Singular-Function Expansion and Landweber's Iteration for
  Integral Equations of the First Kind", *SIAM J. Numer. Anal.* 11(4):798–825 (Sept 1974), DOI
  [10.1137/0711066](https://doi.org/10.1137/0711066). Abstract (Crossref): the iteration f̂ₖ = f̂ₖ₋₁ + DK*(g −
  Kf̂ₖ₋₁) is studied "both with respect to its convergence properties and its response to singular functions of
  K", and "a quantitative method of choosing D to shape the response to singular functions of K is derived." (The
  abstract itself does not use the words "early stopping".)
- The link, as stated by Ali et al. (2019): early stopping's foundations date back "at least 40 years in applied
  mathematics, where the same idea (here known as early-stopped Landweber iterations) was found ill-posed linear
  inverse problems (Strand, 1974)." [Sic: a word is missing in the printed sentence, likely "useful for"; quote
  around it.]
- Confidence: high for records and Ali et al.'s sentence; medium for "Strand showed early stopping regularizes"
  (I read only his abstract).

**F4.5 Safe wording for "who was first".** No source I read names an inventor. Fair line: "Stopping an iterative
fit early to avoid fitting noise has roots in 1970s work on unstable 'inverse problems' (Strand 1974, building on
Landweber's 1951 iteration). In neural networks it was described at least as early as Morgan and Bourlard (1989),
who said they had found it necessary in their speech research." Avoid "invented by".

---

## 5. RBF networks (toy 6.1)

**F5.1 Broomhead & Lowe (1988): the paper.** D. S. Broomhead and David Lowe, "Multivariable Functional
Interpolation and Adaptive Networks", *Complex Systems* 2 (1988) 321–355; free from the publisher at
https://content.wolfram.com/sites/13/2018/02/02-3-5.pdf (abstract page https://www.complex-systems.com/abstracts/v02_i03_a05/).
OCR'd; every quote checked on the page image.
- Affiliation (p. 321): both at the Royal Signals and Radar Establishment, St. Andrews Road, Great Malvern, UK;
  Lowe in its "Speech Research Unit".
- Abstract: "The relationship between "learning" in adaptive layered networks and the fitting of data with high
  dimensional surfaces is discussed. This leads naturally to a picture of "generalization" in terms of
  interpolation between known data points and suggests a rational approach to the theory of such networks. A class
  of adaptive networks is identified which makes the interpolation scheme explicit. This class has the property
  that learning is equivalent to the solution of a set of linear equations. These networks thus represent nonlinear
  relationships while having a guaranteed learning rule."
- They borrowed RBFs from numerical analysis (p. 323): "This section introduces briefly the method of Radial Basis
  Functions, a technique for interpolating in a high dimensional space which has recently seen important
  developments. Further details may be obtained from the review article of Powell [7] and the important
  contribution of Micchelli [8]."
- The network picture (§3, p. 327): "the mapping produced by the radial basis function expression equation (2.6),
  has the form of a weighted sum over nonlinear functions. There is thus a natural correspondence with the following
  general three-layer network system, in which the layers are fully interconnected with adjacent layers, but there
  are no interconnections within the layers (see figure 1)." Fig. 1: "A schematic diagram of the feed-forward
  layered network model represented by the radial basis function expansion." The hidden layer "consists of a set of
  n₀ nodes, one for each radial basis function center."
- Their choice of φ (p. 329): "we have chosen to employ either a Gaussian form (φ(r) ≈ exp[−r²]) or a multiquadric
  (φ(r) ≈ √(c² + r²))." Centres (p. 329): "In the absence of any a priori knowledge, the centers, {yⱼ} are either
  distributed uniformly within the region of ℝⁿ for which there is data, or they are chosen to be a subset of the
  training points by analogy with strict interpolation."
- Only the output weights are fitted (p. 329): "However, only the latter are included in the least squares analysis
  in this paper in order to preserve the linearity of the learning procedure."
- Confidence: high.

**F5.2 They do treat XOR.** §4, "Specific example (i): the exclusive-OR problem and an exact solution" (pp.
329–335), and §5, "An analytic solution to a non-exact problem: the exclusive-OR problem with two centers".
- p. 330: "This is a classic example of a logic function that cannot be represented by a linear perceptron." With
  one centre per input pattern: "we initially take one radial basis function center determined by each piece of
  input data, so that both yⱼ, xᵢ are selections of the four ordered input patterns of table 1."
- p. 336: "We repeat the analysis of the exclusive-OR problem considered in the previous section, but using just two
  radial basis function centers." They place them "on opposing vertices at (0,0) and (1,1)".
- Confidence: high.

**F5.3 They say exact interpolation is not the goal with noisy data, and use fewer centres.**
- The problem (p. 324): "In the situation where the number of data points far exceeds the number of degrees of
  freedom there will be redundancy since we are constrained to use as many radial basis functions as data points.
  In this case the strict interpolation conditions generally result in this redundancy being used to fit misleading
  variations due to imprecise, or noisy data."
- Their fix (pp. 324–325): "It is possible to avoid this difficulty by weakening the interpolation conditions. We
  suggest the following generalizations to the conventional radial basis function approach. First, it may be
  necessary to distinguish between the data points, (xᵢ, i = 1, 2, ..., m) and the radial basis function centers,
  (yⱼ, j = 1, 2, ..., n₀ n₀ < m)." ... "we shall adopt a minimum norm least squares method by introducing the
  Moore-Penrose pseudo-inverse, A⁺ of matrix A."
- p. 336: "This is clearly an advantageous strategy when the input data is corrupted in some fashion by external
  sources and it would not be desirable to try and fit the noise added onto the (presumably) structured data. In
  addition, where the true data actually represents a smooth map, it allows the use of far fewer hidden units than
  data points."
- **The best single quote** (p. 346): "This is not true for the training points themselves, since it is possible by
  strict interpolation to produce a mapping surface which exactly passes through all the points. However, all that
  this accomplishes is a fit to the noise on the training points which may oscillate wildly between the
  constraining "knots." It was for this very reason that we introduced the least squares solution of the radial
  basis function construction in section 2."
- On solving it (footnote 2, p. 326): "As a technical numerical point, the solution will not generally be obtained
  from the normal equations (which may be ill-conditioned), but would be obtained via the efficient procedure of
  singular valued decomposition."
- Confidence: high.

**F5.4 The RSRE memorandum.** Same authors, "Radial Basis Functions, Multi-Variable Functional Interpolation and
Adaptive Networks", RSRE Memorandum 4148 (Royal Signals and Radar Establishment, 1988); a copy is listed at DTIC,
https://apps.dtic.mil/sti/pdfs/ADA196234.pdf. Confidence: medium (record seen through search results only; PDF not
opened).

**F5.5 Moody & Darken (1989): "locally-tuned processing units".** John Moody and Christian J. Darken, "Fast
Learning in Networks of Locally-Tuned Processing Units", *Neural Computation* 1(2):281–294 (June 1989), DOI
[10.1162/neco.1989.1.2.281](https://doi.org/10.1162/neco.1989.1.2.281). Abstract from the publisher's Crossref
deposit:
- "We propose a network architecture which uses a single internal layer of locally-tuned processing units to learn
  both classification tasks and real-valued function approximations (Moody and Darken 1988). We consider training
  such networks in a completely supervised manner, but abandon this approach in favor of a more computationally
  efficient hybrid learning method which combines self-organized and supervised learning. Our networks learn faster
  than backpropagation for two reasons: the local representations ensure that only a few units respond to any given
  input, thus reducing computational overhead, and the hybrid learning rules are linear rather than nonlinear, thus
  leading to faster convergence."
- Confidence: high for the abstract. The body (that the "self-organized" step is k-means, how widths are set, and
  any receptive-field or biology claim) is **not read**; see Low / unverified.

**F5.6 Powell's review (citation).** M. J. D. Powell, "Radial basis functions for multivariable interpolation: a
review", in J. C. Mason and M. G. Cox (eds.), *Algorithms for Approximation*, pp. 143–167, Oxford (Clarendon
Press) 1987. Citation as given in Bishop's PRML references (F5.8); Broomhead & Lowe cite the same talk as "IMA
conference on "Algorithms for the Approximation of Functions and Data", RMCS Shrivenham (1985)" (their ref. [7],
p. 354). Confidence: medium (two consistent secondary citations; book not seen).

**F5.7 Park & Sandberg (1991): universal approximation.** J. Park and I. W. Sandberg, "Universal Approximation
Using Radial-Basis-Function Networks", *Neural Computation* 3(2):246–257 (June 1991), DOI
[10.1162/neco.1991.3.2.246](https://doi.org/10.1162/neco.1991.3.2.246); both at the Department of Electrical and
Computer Engineering, University of Texas at Austin. Abstract (Crossref): "it is proved that RBF networks having one
hidden layer are capable of universal approximation. Here the emphasis is on the case of typical RBF networks, and
the results show that a certain class of RBF networks with the same smoothing factor in each kernel node is broad
enough for universal approximation."
- Plain words: with enough bumps (all of one width is enough), a one-hidden-layer RBF network can get as close as you
  like to any function in the class they consider. It says nothing about how many bumps, or about learning from
  finite noisy data.
- Confidence: high for the abstract; the exact conditions on the kernel and the sense of "close" are **not read**.

**F5.8 A standard textbook's account (history, centres, noise).** Christopher M. Bishop, *Pattern Recognition and
Machine Learning* (Springer 2006), §6.3 "Radial Basis Function Networks", pp. 299–301; free PDF from Microsoft
Research (copy read from that PDF; born-digital text).
- p. 299: "Historically, radial basis functions were introduced for the purpose of exact function interpolation
  (Powell, 1987)." ... "The values of the coefficients {wₙ} are found by least squares, and because there are the
  same number of coefficients as there are constraints, the result is a function that fits every target value
  exactly. In pattern recognition applications, however, the target values are generally noisy, and exact
  interpolation is undesirable because this corresponds to an over-fitted solution."
- p. 300: "Models have therefore been proposed (Broomhead and Lowe, 1988; Moody and Darken, 1989; Poggio and
  Girosi, 1990), which retain the expansion in radial basis functions but where the number M of basis functions is
  smaller than the number N of data points. Typically, the number of basis functions, and the locations μᵢ of their
  centres, are determined based on the input data {xₙ} alone. The basis functions are then kept fixed and the
  coefficients {wᵢ} are determined by least squares".
- Centres (p. 301): "One of the simplest ways of choosing basis function centres is to use a randomly chosen subset
  of the data points. A more systematic approach is called orthogonal least squares (Chen et al., 1991)." ...
  "Clustering algorithms such as K-means have also been used, which give a set of basis function centres that no
  longer coincide with training data points."
- Regularization (p. 300): with a regularizer, "the solution no longer interpolates the training data exactly."
- Confidence: high.

---

## 6. Cover's theorem (toy 6.1)

**F6.1 The paper and its definitions.** Thomas M. Cover, "Geometrical and Statistical Properties of Systems of
Linear Inequalities with Applications in Pattern Recognition", *IEEE Transactions on Electronic Computers* EC-14(3):
326–334 (June 1965), DOI [10.1109/PGEC.1965.264137](https://doi.org/10.1109/PGEC.1965.264137). Read in the copy
Stanford hosts, https://isl.stanford.edu/~cover/papers/paper2.pdf (OCR'd scan; every quote checked on page
images). Footnote: work done at the Stanford Research Institute and Stanford University; "a condensation of
portions of the author's Ph.D. dissertation".
- Abstract: "It is shown that a family of surfaces having d degrees of freedom has a natural separating capacity of
  2d pattern vectors, thus extending and unifying results of Winder and others on the pattern-separating capacity
  of hyperplanes." And: "the probability of ambiguous generalization is large unless the number of training
  patterns exceeds the capacity of the set of separating surfaces."
- Homogeneous separation (p. 326): a dichotomy {X⁺, X⁻} "is said to be *homogeneously linearly separable* if it is
  linearly separable with t = 0", i.e. by a hyperplane through the origin: w·x > 0 for x ∈ X⁺, w·x < 0 for x ∈ X⁻.
- General position (p. 326): "a set of N vectors is in *general position* in d-space if every subset of d or fewer
  vectors is linearly independent."
- Confidence: high.

**F6.2 The function-counting theorem, exactly (and it is not Cover's discovery).** p. 326:
- "*Theorem 1 (Function-Counting Theorem)*: There are C(N, d) homogeneously linearly separable dichotomies of N
  points in general position in Euclidean d-space, where C(N, d) = 2 Σₖ₌₀^{d−1} (N−1 choose k). (5)"
- Credit, in Cover's own words (pp. 326–327): "This interesting theorem has been independently proved in different
  forms by many authors [1]–[6], but Winder [1], [2], Cameron [3], Joseph [4], and Whitmore and Willis [5] have
  emphasized the application of Theorem 1 to counting the number of linearly separable dichotomies of a set." And:
  "These authors [1]–[5] have all used a variant of a proof, which seems to have first appeared in Schläfli [6], of
  Theorem 2 or its dual statement Theorem 2'." Theorem 2: "N hyperplanes in general position passing through the
  origin of d-space divide the space into C(N, d) regions."
- So: Cover did not originate the counting formula. His paper extends it to separating **surfaces** (φ-separability,
  F6.3), adds the capacity result (F6.4) and the generalization result (§VI).
- Confidence: high.

**F6.3 φ-separability: curved boundaries as straight ones in feature space.** pp. 327, 330.
- Setup (p. 327): "On each pattern x ∈ X, a set of real-valued *measurement functions* φ₁, φ₂, ..., φ_d comprises
  the vector of measurements φ: X → E^d (7)". "A dichotomy (binary partition) {X⁺, X⁻} of X is φ-*separable* if
  there exists a vector w such that w·φ(x) > 0, x ∈ X⁺; w·φ(x) < 0, x ∈ X⁻. (8)" "Observe that the separating
  surface in the measurement space is the hyperplane w·φ = 0. The inverse image of this hyperplane is the separating
  surface {x: w·φ(x) = 0} in the pattern space."
- The counting result for φ (p. 330): with patterns "in φ-general position with probability 1", and "the class of
  φ-surfaces has d degrees of freedom. Then with probability 1 there are C(N, d) φ-separable dichotomies, and
  P(N, d) = (½)ᴺ C(N, d) = (½)ᴺ⁻¹ Σₖ₌₀^{d−1} (N−1 choose k), (20) which is just the cumulative binomial distribution
  corresponding to the probability that N−1 flips of a fair coin result in d−1 or fewer heads." Here P(N, d) is
  the probability that a dichotomy "chosen at random with equal probability from the 2ᴺ equiprobable possible
  dichotomies" is φ-separable.
- **Table I (p. 330), the row that is toy 6.1:** "φ(x) = (1, x, ‖x‖²)", separating surface "hypersphere", degrees of
  freedom "m + 2", general position "no m + 2 points on any hypersphere", separating capacity "2(m + 2)". Other rows:
  φ(x) = x (hyperplane through origin, m, capacity 2m); φ(x) = (1, x) (hyperplane, m + 1, capacity 2(m + 1)); "all
  r-wise products of components of x" (rational rth-order variety).
- Confidence: high.

**F6.4 Capacity: half the labelings at N = 2d.** p. 331, §V "Separating Capacity of a Surface".
- "It will be shown that the expected maximum number of randomly assigned vectors that are linearly separable in d
  dimensions is equal to 2d."
- E(N) = 2d, Median(N) = 2d (eq. 22); and (eq. 25) lim_{d→∞} P(2d(1 + ε), d) = 0, **P(2d, d) = ½**, lim_{d→∞}
  P(2d(1 − ε), d) = 1.
- "Thus the probability of separability shows a pronounced threshold effect when the number of patterns is equal to
  twice the number of dimensions. These results [21] confirm Koford's conjecture and suggest that 2d is a natural
  definition of the *separating capacity* of a family of decision surfaces having d degrees of freedom."
- **Cover's own "more dimensions" statement** (p. 331): "If the number of patterns is fixed at N and the
  dimensionality of the space in which the patterns lie is allowed to increase, it follows that the probability that
  the dimension d* at which the set of patterns first becomes separable is given by Pr{d* = d} = P(N, d) − P(N, d −
  1) = (½)ᴺ⁻¹ (N−1 choose d−1), d = 1, 2, ..., N. (26) Thus d* is binomially distributed ... and E(d*) = (N + 1)/2."
- Confidence: high.

**F6.5 "Cover's theorem on the separability of patterns": Haykin's paraphrase.** Simon Haykin's textbooks title a
section "Cover's Theorem on the Separability of Patterns" and state it in words. The wording reproduced by Wikipedia
("Cover's theorem", which cites Haykin, *Neural Networks and Learning Machines*, 3rd ed., Pearson 2009, pp.
232–236): "A complex pattern-classification problem, cast in a high-dimensional space nonlinearly, is more likely
to be linearly separable than in a low-dimensional space, provided that the space is not densely populated."
- Label it as **Haykin's paraphrase**, not Cover's sentence. Cover's paper contains no such sentence; his
  statements are F6.2–F6.4.
- Confidence: **medium** (via Wikipedia, 3rd ed.). The 2nd ed. (*Neural Networks: A Comprehensive Foundation*,
  1999) §5.2 wording is unverified.

**F6.6 Computed: what the numbers say, for the pages.** (Python, exact binomial sums.)
- P(2d, d) = 0.500 for every d (d = 2, 3, 5, 10 checked). P(3d, d) = 0.1875, 0.1445, 0.0898, 0.0307 for d = 2, 3,
  5, 10; P(4d, d) = 0.0625, 0.0327, 0.0096, 0.00053. So well past N = 2d, random labelings are almost never
  separable.
- C(N, d) = 2ᴺ whenever N ≤ d (checked for d = 5): every labeling of up to d points in general position is
  separable by a hyperplane through the origin.
- **XOR as a count:** straight lines in the plane are the Table I row φ(x) = (1, x) with d = m + 1 = 3. For 4 points
  with no three on a line, C(4, 3) = 2(1 + 3 + 3) = 14 of the 2⁴ = 16 labelings are separable (P = 0.875). The 2
  that are not are the XOR pair (diagonals labelled alike) for a square layout.
- **The disk and ring:** a disk of one class inside a ring of the other is separable by a circle, which is the Table
  I hypersphere row: add the feature ‖x‖² and a straight cut does it. One Gaussian bump centred on the disk's centre
  does the same job, since exp(−‖x − c‖²/(2σ²)) falls steadily as ‖x − c‖ grows: a single threshold on that one
  "closeness" number splits inside from outside (if every ring point is farther from c than every disk point). With
  circles in the plane (d = 4), P(8, 4) = 0.5.
- Toy note: the disk-and-ring data are **not** random labels; they are separable in bump space because of the bumps
  chosen, not because of Cover's probability. Cover's theorem is about random labelings of points in general
  position.

---

## 7. Interpolation and conditioning (toy 6.2)

**F7.1 Micchelli (1986): what it proved.** Charles A. Micchelli, "Interpolation of scattered data: Distance
matrices and conditionally positive definite functions", *Constructive Approximation* 2:11–22 (1986), DOI
[10.1007/BF01893414](https://doi.org/10.1007/BF01893414). Read pp. 11–12 in Springer's free first-pages preview,
https://page-one.springer.com/pdf/preview/10.1007/BF01893414.
- Abstract: "Among other things, we prove that multiquadric surface interpolation is always solvable, thereby
  settling a conjecture of R. Franke."
- p. 11: Franke "proposed (based on extensive numerical experience)" the conjecture; and "Apparently, when this
  conjecture was made it was not even known that interpolation by MQS is always possible according to Wahba [29]."
- p. 12, on his debts: "we can draw upon ideas from the theory of positive definite functions by Stewart [28] and
  distance matrices by Blumenthal [6]. Therefore it is possible that some of what we say here may already be
  accessible in the literature."
- **The Gaussian case is older.** B. J. C. Baxter, *The Interpolation Theory of Radial Basis Functions* (PhD
  dissertation, Cambridge 1992; arXiv:1006.2443): "Moreover the Gaussian interpolation matrix (1.10) is positive
  definite if the centres are distinct". On history: "in Schoenberg (1938) it was shown that the Euclidean distance
  matrix, which is the case φ(r) = r, is invertible if n ≥ 2 and the points (xⱼ) are distinct. Further, extensions
  of this work by Micchelli (1986) proved that the distance matrix is invertible for several classes of functions,
  including the Hardy multiquadric". Schoenberg's paper: I. J. Schoenberg, "Metric Spaces and Completely Monotone
  Functions", *Annals of Mathematics* 39(4):811–841 (Oct 1938), DOI
  [10.2307/1968466](https://doi.org/10.2307/1968466) (Crossref; not read).
- Broomhead & Lowe's summary of Micchelli (p. 324): "the results of Micchelli prove that for all positive integers
  m, n and for a large class of functions φ, the matrix A is non-singular if the data points are all distinct."
- Safe wording for toy 6.2: "With distinct points, the Gaussian bump-on-every-point system always has exactly one
  solution (the matrix is positive definite, a classical result in the theory of positive definite functions).
  Micchelli's 1986 paper proved the same kind of guarantee for Hardy's multiquadrics." Do not say "Micchelli proved
  it for Gaussians".
- Confidence: high for Micchelli's abstract and Baxter's sentences; medium for "classical, via Schoenberg/Bochner"
  (Baxter does not name the original Gaussian proof; Schoenberg 1938 and Bochner not read).

**F7.2 Hardy (1971): RBFs began with maps of the ground.** Rolland L. Hardy, "Multiquadric equations of topography
and other irregular surfaces", *Journal of Geophysical Research* 76(8):1905–1915 (10 Mar 1971), DOI
[10.1029/JB076i008p01905](https://doi.org/10.1029/JB076i008p01905). The publisher page returned 403 to my fetcher;
abstract as indexed by OpenAlex from the publisher record:
- "A new analytical method of representing irregular surfaces that involves the summation of equations of quadric
  surfaces having unknown coefficients is described. The quadric surfaces are located at significant points
  throughout the region to be mapped. Procedures are given for solving multiquadric equations of topography that are
  based on coordinate data. Contoured multiquadric surfaces are compared with topography and other irregular
  surfaces from which the multiquadric equation was derived."
- Franke (1979, F7.3) on Hardy's use: "This method has been used extensively by Hardy and his coworkers [22-28], in
  geographic and related applications." Franke's list of Hardy titles includes "Research results in the application
  of multiquadric equations to surveying and mapping problems" and "Geodetic applications of multiquadric equations".
- Hardy's own 20-year retrospective exists: R. L. Hardy, "Theory and applications of the multiquadric-biharmonic
  method: 20 years of discovery 1968–1988", *Computers & Mathematics with Applications* 19(8–9):163–208 (1990), DOI
  [10.1016/0898-1221(90)90272-L](https://doi.org/10.1016/0898-1221(90)90272-L) (Crossref; publisher page 403; not
  read). Its title dates the start to 1968.
- Affiliation: Iowa State University, Ames. Franke's reference list (1979 report, ref. [25]) includes Hardy,
  "Geodetic applications of multiquadric equations," "Iowa State Univ. TR# 76245 (NTIS PB 255296) 1976"; search
  excerpts of his 1972 *Photogrammetric Engineering* paper also give Iowa State (the ASPRS PDF link returned 404).
  The 1971 paper's own byline is not seen.
- Confidence: medium (abstract via an index, not the publisher page; affiliation unconfirmed).

**F7.3 Franke's bake-off: 29 methods, multiquadrics on top.** Richard Franke, *A Critical Comparison of Some Methods
for Interpolation of Scattered Data*, Naval Postgraduate School report NPS-53-79-003 (March 1979), free at NPS
Calhoun, https://hdl.handle.net/10945/35052 (OCR'd scan; quotes checked on page images). Its condensed journal
version is R. Franke, "Scattered data interpolation: tests of some methods", *Mathematics of Computation* 38(157):
181–200 (1982), DOI [10.1090/S0025-5718-1982-0637296-4](https://doi.org/10.1090/S0025-5718-1982-0637296-4) (AMS
blocked my fetcher; abstract from Crossref).
- Report abstract (Calhoun record): "A comparison of 29 methods for solution of this problem has been made." ...
  "Comparisons of timing, storage, accuracy, visual pleasantness of the surface, and ease of implementation are
  made. A large number (over 200) of pages of perspective plots of surfaces are given."
- Verdict (report p. 81, §4.2 "Global Methods"): "The most impressive method in these tests is the multiquadric
  method of Hardy. It is consistently best or near best in terms of accuracy, and always results in visually
  pleasant surfaces. Nonetheless, a certain skepticism persists because the method has no apparent mathematical
  basis to explain its efficacy."
- p. 82: "Perhaps there is an equally elegant (but unknown) theory to explain the abilities of the multiquadric
  method. On the basis of our tests we can recommend the use of either the multiquadric method or the thin plane
  [sic] splines as the best of the global basis function methods, and perhaps the best of all global methods
  considered."
- **An early sighting of toy 6.2's trade-off** (p. 57, on the multiquadric width r): "We observe better results are
  generally obtained with larger r, but this also leads to poorer conditioning of the coefficient matrix (Gᵢ(xⱼ,
  yⱼ)), and we have compromised on the above value which corresponds to approximately 1.6d."
- 1982 paper abstract (Crossref): "The process involves evaluation of the methods in terms of timing, storage,
  accuracy, visual pleasantness of the surface, and ease of implementation."
- History-drawer chain (all sourced above): Hardy fits hills with sums of bumps (1971) → Franke tests 29 methods and
  finds Hardy's the most accurate, but with "no apparent mathematical basis" (1979/1982) and conjectures it is always
  solvable → Micchelli proves it (1986) → Broomhead & Lowe turn it into a network (1988).
- Confidence: high for the 1979 report; the "29" and the quotes are from the report, not the 1982 paper (whose
  body I could not open).

**F7.4 Schaback (1995): the "uncertainty relation".** Robert Schaback, "Error estimates and condition numbers for
radial basis function interpolation", *Advances in Computational Mathematics* 3:251–264 (1995), DOI
[10.1007/BF02432002](https://doi.org/10.1007/BF02432002). Read in the author's revised preprint ("Revised for
Advances in Computational Mathematics, October 6, 1994"),
https://num.math.uni-goettingen.de/schaback/research/papers/EEaCNfRBFI.pdf (checked as images).
- Abstract: "For interpolation of scattered multivariate data by radial basis functions, an "uncertainty relation"
  between the attainable error and the condition of the interpolation matrices is proven. It states that the error
  and the condition number cannot both be kept small."
- p. 2: "In particular, there is no case known where the error *and* the sensitivity are both reasonably small.
  There is a dichotomy: Either one goes for a small error and gets a bad sensitivity, or one wants a stable algorithm
  and has to take a comparably large error. This effect is reminiscent the [sic] *Uncertainty Principle* in quantum
  mechanics, and here it will take the very simple form P²(x)·λ⁻¹(x) ≥ 1 (1.6)".
- Scope note: this is about the standard ("direct") basis and its matrix; F7.6–F7.7 show the bad conditioning can
  be sidestepped by changing basis, which Schaback's 1994 preprint predates.
- Confidence: high (preprint; published wording may differ slightly).

**F7.5 Driscoll & Fornberg (2002): very wide bumps tend to a polynomial.** Tobin A. Driscoll and Bengt Fornberg,
"Interpolation in the limit of increasingly flat radial basis functions", *Computers & Mathematics with
Applications* 43(3–5):413–422 (2002), DOI [10.1016/S0898-1221(01)00295-4](https://doi.org/10.1016/S0898-1221(01)00295-4).
Read in the copy hosted by CU Boulder Applied Mathematics,
https://www.colorado.edu/amath/sites/default/files/attached-files/rbflimit.pdf (checked as images).
- Abstract: "In the limit where the basis functions become increasingly flat, the linear system to solve becomes
  highly ill-conditioned, and the expansion coefficients diverge. Nevertheless, we find in this study that limiting
  interpolants often exist and take the form of polynomials. In the 1-D case, we prove that with simple conditions
  on the basis function, the interpolants converge to the Lagrange interpolating polynomial."
- Their convention (p. 1): Gaussians "φ(r) = e^{−(εr)²}"; flat means ε → 0.
- Both ends (p. 2): "Large values of ε lead to well-conditioned linear systems, but the resulting approximations
  tend to be inaccurate and useless. For example, they resemble uncoupled spikes in the case of Gaussians". "In the
  limit ε → 0, the condition number of the system (1.2) grows rapidly and without bound (equivalently, the expansion
  coefficients diverge)".
- **Weights blow up, the curve does not** (p. 2): "Our main point is that, although the coefficient vector λ
  diverges as ε → 0, the RBF interpolant itself (usually) converges to a finite limit." ... "it is perhaps not so
  surprising that numerical cancellation occurs in s to compensate for the divergence of λ. One point of view is that
  transforming f to s(x, ε) is a well-conditioned process, but computing λ is an ill-conditioned intermediate step
  in one particular implementation."
- **Exact conditions** (Theorem 3.1): N distinct nodes in 1-D; φ(r) = a₀ + ε²a₁r² + ε⁴a₂r⁴ + ⋯ "such that the RBF
  system (1.2) has a solution for all ε > 0"; two matrices G_{N−1} and G_N built from the Taylor coefficients aₖ
  (eqs. 3.3–3.4). "If G_{N−1} and G_N are nonsingular, then the the [sic] RBF interpolant s(x, ε) defined by (1.1)
  satisfies lim_{ε→0} s(x, ε) = L_N(x), where L_N(x) is the Lagrange interpolating polynomial for f on the nodes."
- **For the Gaussian, they observed but did not prove the condition** (p. 5): "Our numerical tests suggests that all
  the G-matrices are nonsingular for all standard choices of φ(r). However, we have not been able to find proofs our
  observations, including: With φ(r) = e^{−r²}, we get aₖ = (−1)ᵏ/k! and det(G₁) = 1, det(G₂) = −2. Subsequent
  determinants in the sequence satisfy det(G_{k+1}) = ((−2)ᵏ/k!) det(G_{k−1})."
- Toy note: the flat limit is the single polynomial through all the points, which on equally spaced points can swing
  near the ends (Runge; toy 5.1 packet F7.2). So "wider is smoother" stops being true at the extreme.
- Confidence: high.

**F7.6 Fornberg & Wright (2004): the flat limit computed stably.** Bengt Fornberg and Grady Wright, "Stable
computation of multiquadric interpolants for all values of the shape parameter", *Computers & Mathematics with
Applications* 48(5–6):853–867 (Sept 2004), DOI [10.1016/j.camwa.2003.08.010](https://doi.org/10.1016/j.camwa.2003.08.010).
Read in the published PDF hosted at https://www.colorado.edu/amath/sites/default/files/attached-files/contour_pade.pdf
(scan; checked as image).
- Abstract: "The limit of c → ∞ (increasingly flat basis functions) has not received much attention because it leads
  to a severely ill-conditioned problem. We present here an algorithm which avoids this difficulty, and which allows
  numerically stable computations of MQ RBF interpolants for all parameter values. We then find that the accuracy of
  the resulting approximations, in some cases, becomes orders of magnitude higher than was the case within the
  previously available parameter range." And: "The method is in no way specific to MQ basis functions".
  (This is the "Contour-Padé" method; MQ φ(r) = √(1 + (εr)²) "with ε = 1/c".)
- Confidence: high.

**F7.7 Fornberg, Larsson & Flyer (2011): the ill-conditioning is in the method, not the curve.** Bengt Fornberg,
Elisabeth Larsson and Natasha Flyer, "Stable Computations with Gaussian Radial Basis Functions", *SIAM J. Sci.
Comput.* 33(2):869–892 (2011), DOI [10.1137/09076756X](https://doi.org/10.1137/09076756X). Read in the manuscript
hosted at https://www.colorado.edu/amath/sites/default/files/attached-files/siscmanuscript.pdf (born-digital).
- **The quote** (§1): "When using RBFs (radial basis functions), the best accuracy is often achieved when their
  shape parameter ε is small, meaning that the basis functions are relatively flat. It was for a number of years
  mistakenly believed by many RBF practitioners that this computational regime inevitably was associated with
  numerical ill-conditioning when, in fact, the only thing that was ill-conditioned was the most immediate numerical
  algorithm (denoted RBF-Direct in some of the current literature)."
- **Huge, cancelling weights** (§2): "When the basis functions are made increasingly flat, the A-matrix becomes very
  ill-conditioned. As a result, the λₖ-values become extremely large in magnitude (some positive and others
  negative), and a vast amount of numerical cancellation then occurs when the O(1)-sized quantity s(x, ε) is
  obtained in (2.1) through combination of these large quantities." The interpolant itself "we know in general
  depends in a well-conditioned way on the data {xₖ, fₖ}".
- The usual workaround, and their point (§1): "Making the basis functions less flat is frequently used to address
  (i), then trading conditioning against accuracy. The present algorithm resolves the ill-conditioning issue without
  any such trade-offs."
- The fix in one line (§3): multiplying the basis by a nonsingular matrix gives "new basis functions, but do not
  change the space that is spanned by them. We want to utilize this observation to create a well conditioned basis
  in exactly the same space."
- **Eigenvalue pattern** (Table 2.2): for Gaussians (and MQ, IMQ, IQ) in the 1-D non-periodic case, the matrix has
  one eigenvalue each of size O(1), O(ε²), O(ε⁴), O(ε⁶), ...; in 2-D, 1, 2, 3, 4, ... of each size. Table 2.1
  defines the Gaussian as φ(r) = e^{−(εr)²}.
- **Computed from Table 2.2:** with N points in 1-D the smallest eigenvalue is O(ε^{2(N−1)}), so the condition number
  grows like ε^{−2(N−1)} as the bumps flatten: each extra point costs another factor ε⁻².
- Confidence: high (manuscript; published typesetting not compared).

**F7.8 Width conventions (Computed).** Aggarwal writes exp(−r²/(2σ²)) (F1.3); Fornberg and coauthors write
exp(−(εr)²) (F7.5, F7.7); scikit-learn writes exp(−γ‖x − y‖²) (F9.3). They match when ε² = γ = 1/(2σ²), i.e.
ε = 1/(σ√2). So "small ε" (Fornberg's "flat") = "large σ" (Aggarwal's "wide"). Broomhead & Lowe write exp[−r²]
with no width at all (F5.1). The toy should pick σ and say so.

**F7.9 Computed: how fast the weights blow up in a toy-sized case.** 8 points at x = 0, 1, ..., 7 (spacing 1),
heights y = sin(0.8x), one Gaussian exp(−(x − xⱼ)²/(2σ²)) on every point, solved exactly (numpy, double precision):

| σ (in units of the spacing) | condition number of the matrix | largest weight |w| | sum of |w| |
|---|---|---|---|
| 0.3 | 1.01 | 0.99 | 4.8 |
| 0.5 | 1.68 | 0.84 | 4.2 |
| 1.0 | 39 | 0.80 | 3.5 |
| 1.5 | 2.0 × 10³ | 5.7 | 31 |
| 2.0 | 7.6 × 10⁴ | 52 | 248 |
| 3.0 | 2.1 × 10⁷ | 1.4 × 10³ | 5.4 × 10³ |

The data never exceed 1 in size, yet at σ = 3 the weights reach about 1,400, with opposite signs that cancel. Narrow
bumps (σ = 0.3) are perfectly conditioned but give "uncoupled spikes" between points (F7.5). Numbers depend on the
data and spacing; re-run for the toy's own data.

---

## 8. Smoothing instead of interpolating (toy 6.2)

**F8.1 Exact interpolation of noisy data overfits.** Bishop, PRML §6.3, p. 299 (F5.8): "In pattern recognition
applications, however, the target values are generally noisy, and exact interpolation is undesirable because this
corresponds to an over-fitted solution." Two cures in the same section: fewer basis functions than points, fitted by
least squares (p. 300), or a regularizer, after which "the solution no longer interpolates the training data
exactly" (p. 300). Confidence: high.

**F8.2 Broomhead & Lowe said it first in network form.** p. 346 (F5.3): strict interpolation "accomplishes ... a
fit to the noise on the training points which may oscillate wildly between the constraining "knots."" Their cure was
fewer centres plus least squares (pp. 324–325, 336). Confidence: high.

**F8.3 Poggio & Girosi (1990): regularization networks.** T. Poggio and F. Girosi, "Networks for approximation and
learning", *Proceedings of the IEEE* 78(9):1481–1497 (1990), DOI [10.1109/5.58326](https://doi.org/10.1109/5.58326);
both at the MIT Artificial Intelligence Laboratory and Center for Biological Information Processing. Abstract (as
indexed by OpenAlex; IEEE page not opened): "Regularization theory and a theoretical framework for approximation
(based on regularization techniques) that leads to a class of three-layer networks called regularization networks
are discussed. Regularization networks are mathematically related to the radial basis functions, mainly used for
strict interpolation tasks." Confidence: medium (abstract via an index; body not read).

**F8.4 The weight penalty is ridge again.** Adding λ‖w‖² to the squared error and solving gives w = (A + λI)⁻¹y
for the bump-on-every-point system (A symmetric). This is the Hoerl–Kennard ridge estimator / Tikhonov
regularization of toy 5.4 (packet toy-5.1-5.2-5.4-facts.md, F5.1, F5.4). **Computed note:** adding λ to every
eigenvalue of a positive definite A raises the smallest one from near 0 to at least λ, so the condition number falls
from λ_max/λ_min to at most (λ_max + λ)/λ, and the curve no longer passes through every point. (Standard linear
algebra; my derivation.)

---

## 9. The kernel connection (brief)

**F9.1 Where Aggarwal puts it.** 2nd ed. §6.4 "Relationship with Kernel Methods" (p. 227), §6.4.1 "Kernel
Regression Is a Special Case of RBF Networks" (227), §6.4.2 "Kernel SVM Is a Special Case of RBF Networks" (228)
(F1.1). His p. 216 sentence: the extreme case with as many hidden units as training points "can be shown to be
roughly equivalent to kernel learners. Examples of such models include kernel regression and kernel support vector
machines." (F1.3). Slides: "Set the prototypes to all data points" with hinge loss "for SVM" (F1.4). Confidence: high
for titles and those sentences; the proofs are not read.

**F9.2 Gaussian-kernel SVMs compared with classic RBF networks.** Bernhard Schölkopf, Kah-Kay Sung, Chris J. C.
Burges, Federico Girosi, Partha Niyogi, Tomaso Poggio and Vladimir Vapnik, "Comparing support vector machines with
Gaussian kernels to radial basis function classifiers", *IEEE Transactions on Signal Processing* 45(11):2758–2765
(1997), DOI [10.1109/78.650102](https://doi.org/10.1109/78.650102). Abstract (as indexed by OpenAlex): "In the RBF
case, the SV algorithm automatically determines centers, weights, and threshold that minimize an upper bound on the
expected test error. The present study is devoted to an experimental comparison of these machines with a classical
approach, where the centers are determined by X-means [evidently "k-means"; the index's text] clustering, and the
weights are computed using error backpropagation." Result on USPS digits: "the SV machine achieves the highest
recognition accuracy, followed by the hybrid system." Confidence: medium (abstract via an index; "X-means" looks
like a transcription error, so do not quote that phrase).

**F9.3 In software today.** scikit-learn 1.10 docs. `sklearn.metrics.pairwise.rbf_kernel`: "Compute the rbf
(gaussian) kernel between X and Y. K(x, y) = exp(-gamma ||x-y||^2)". `sklearn.svm.SVC`: kernel "default='rbf'".
Confidence: high.

---

## 10. Commonly misstated (collected for the pages)

**Early stopping (toy 5.7)**
- **"Validation error always makes a U."** Common, not a law. Prechelt: real curves "almost always have more than
  one local minimum" (16 in his example, F2.6). Nakkiran et al.: large models with label noise can fall, rise and
  fall again with training time (F3.3). Goodfellow's "occurs reliably" is about the setting he describes (large
  models able to overfit, F2.1).
- **"Stop the first time the check error goes up."** That is Prechelt's idealized step 3, which his own Fig. 2
  undercuts (F2.6). Patience exists because of the wiggles.
- **"Patience counts how many times the error went up."** In Goodfellow's Algorithm 7.1 and in Keras it counts
  checks with **no new best** (F2.2, F2.5). Prechelt's UP rule is a different thing: increases versus the previous
  strip (F2.7).
- **"Early stopping keeps the final weights" / "always rolls back."** Rolling back is a separate choice. Goodfellow and
  Prechelt return the best weights (F2.2, F2.7); Keras keeps the last weights unless `restore_best_weights=True`
  (default False, F2.5).
- **"The best check score is how good the model is."** It was used to pick the step, so it flatters that step; judge
  on an untouched test set (F2.9; toy 5.2's ESL and Cawley & Talbot). Note the period's vocabulary swap: Morgan &
  Bourlard's "test" set was our validation set (F4.1).
- **"Early stopping is the same as L2."** Only for a simple linear model with quadratic error and plain gradient
  descent, "at least under the quadratic approximation", with matched ε, τ, α (F2.4); and early stopping also uses
  the validation set to pick the point, which L2 does not (F2.4).
- **"Early stopping is the most popular regularizer."** Goodfellow says "probably" (F2.1).
- **"X invented early stopping."** No source names an inventor. Morgan & Bourlard (1989) is an early neural-network
  description, and they say they'd been doing it in speech work; stopping iterations early in inverse problems goes
  back at least to Strand (1974) on Landweber's iteration (F4.1, F4.4, F4.5).
- **"Networks always learn the smooth part first."** Rahaman et al. show it for ReLU networks via Fourier analysis,
  and note the data's shape can make high frequencies easier (F3.1).
- **"Slow stopping rules are much better."** Prechelt: about 4% better on average for about 4 times the training
  time; differences between rule families "only small" (F2.8).

**RBF networks and Cover (toy 6.1)**
- **"Broomhead and Lowe invented radial basis functions."** RBF interpolation came first (Hardy 1971; Powell's
  review; Micchelli 1986, all cited by B&L). B&L proposed using it as a layered, trainable network (F5.1, F7.2).
- **"Cover's theorem says more dimensions always make data separable."** Cover's results are about **random**
  labelings of points in **general position**, count the degrees of freedom d of the feature map, and give a sharp
  threshold at N = 2d (P(2d, d) = ½) (F6.3, F6.4). The "more likely to be linearly separable" sentence is Haykin's
  paraphrase (with "provided that the space is not densely populated"), not Cover's (F6.5). Aggarwal's slides call
  it "Cover's principle"; his 2nd-ed text "Cover's theorem" (F1.3, F1.4).
- **"Cover discovered the counting formula."** Cover says Theorem 1 "has been independently proved in different forms
  by many authors", the proof idea going back to Schläfli (F6.2).
- **"Any d + 1 points can always be split."** For Cover's homogeneous case (through the origin) it is N ≤ d; with a
  bias term in m input dimensions, d = m + 1 (Table I) (F6.3, F6.6).
- **"The disk-and-ring toy works because of Cover's theorem."** It works because a circle (or one bump at the centre)
  separates it; Cover's Table I hypersphere row is the right citation, not the probability result (F6.6).
- **"An RBF network needs one bump per data point."** Only exact interpolation does; B&L, Moody & Darken, Poggio &
  Girosi use fewer (F5.3, F5.8). Aggarwal: the hidden layer is "always less than or equal to the number of training
  points" (F1.3).
- **"Moody and Darken's units copy brain receptive fields."** Their published abstract says "locally-tuned processing
  units"; I could not read any biology claim (F5.5; Low list).

**Interpolation and conditioning (toy 6.2)**
- **"Micchelli proved Gaussian interpolation always works."** His headline result is multiquadrics (settling Franke's
  conjecture); the Gaussian matrix being positive definite is classical (F7.1).
- **"Hardy invented RBFs for machine learning."** Hardy was mapping topography (geodesy, surveying) (F7.2).
- **"Franke found multiquadrics were the best method."** His words: "consistently best or near best in terms of
  accuracy", and he recommended "either the multiquadric method or the thin plane splines as the best of the global
  basis function methods, and perhaps the best of all global methods considered" (F7.3).
- **"Wide bumps make the curve unstable."** The weights blow up and cancel; the curve itself "depends in a
  well-conditioned way on the data", and better algorithms compute it stably (F7.5, F7.7). In plain double-precision
  arithmetic with the direct solve, though, digits really are lost (F7.9). Say: "the weights go wild and cancel; the
  computer loses digits doing it."
- **"Wider bumps are always smoother and better."** Accuracy often improves as bumps flatten (Franke's larger r,
  F7.3; FLF, F7.7), but the extreme flat limit is the single polynomial through all points (F7.5), and Schaback's
  uncertainty relation bites for the direct method (F7.4).
- **"σ, ε and γ are the same knob."** Same knob, different scales: ε² = γ = 1/(2σ²); small ε = wide bump (F7.8).
- **"Exact interpolation is the goal."** Not with noisy data: Bishop "undesirable", B&L "a fit to the noise" (F8.1,
  F8.2).

---

## 11. Low / unverified (a page will not state these)

1. **Aggarwal's 2nd-ed wording for §5.6 and §5.6.1** (early stopping, "variance perspective"). Paywalled; his slide
   decks (1st ed.) have no early-stopping slides, and Google Books returned nothing. Only the titles and pages
   (F1.1) are verified. Prechelt §4 (F3.4) is the nearest verified bias–variance account.
2. **Aggarwal's §6.2–6.4 wording beyond pp. 215–216**: how he trains the output layer (least squares /
   pseudo-inverse, perceptron criterion, hinge loss), what §6.3.3's example is, what §6.3.4 says about
   interpolation, whether he cites Micchelli, and the identity of his ref. [87] (presumably Cover 1965). The 1st-ed
   slides cover centres, widths and kernels only (F1.4).
3. **Haykin's exact wording and section number in the 2nd ed.** (*Neural Networks: A Comprehensive Foundation*,
   1999, §5.2). Only the 3rd-ed wording via Wikipedia was seen (F6.5).
4. **Moody & Darken 1989 body**: that the self-organized step is k-means, the width heuristic, and any biological
   receptive-field claim. Their 1990 Connectionists mailing-list post ("locality, RBF's, receptive fields, and all
   that") was unreachable (CMU server timed out).
5. **Park & Sandberg's exact conditions** on the kernel and the sense of approximation (abstract only, F5.7).
6. **Sjöberg & Ljung 1995** text (record only; content via Goodfellow, F4.3).
7. **Landweber 1951** text (record only) and **Strand 1974** body (abstract only) (F4.4).
8. **Yao, Rosasco & Caponnetto 2007** (cited via Ali et al., F3.2; not read).
9. **Micchelli 1986** beyond pp. 11–12; who first proved the Gaussian matrix positive definite (Schoenberg 1938 and
   Bochner not read) (F7.1).
10. **Hardy 1971 body and affiliation**; Hardy 1990 retrospective (publisher 403) (F7.2).
11. **Franke 1982 *Math. Comp.* body** (AMS bot check). The "29 methods" and the quotes are from the 1979 NPS report
   (F7.3).
12. **Poggio & Girosi 1990 body** (abstract via OpenAlex only) (F8.3). **Bishop 1995**, *Neural Networks for Pattern
   Recognition*, ch. 5: not read; PRML 2006 was used instead (F5.8, F8.1).
13. **Schölkopf et al. 1997** beyond the indexed abstract (F9.2).
14. **Powell 1987** book chapter: citation via PRML and Broomhead & Lowe only (F5.6).
15. **RSRE Memorandum 4148**: DTIC listing seen only through search results (F5.4).
16. **Nakkiran et al.**: arXiv v1 read; the ICLR 2020 camera-ready (and the 2021 *J. Stat. Mech.* version) not
   compared (F3.3).
17. **Prechelt's printed chapter** (LNCS 1524 pp. 55–69) and the 2012 reprint: records only; read in the author's
   preprint (F2.6).
18. **Who first used early stopping in neural networks**, before Morgan & Bourlard: not established. Broomhead &
   Lowe cite Plaut, Nowlan & Hinton, CMU-CS-86-126 (1986), on back-propagation experiments; whether it describes
   early stopping is not checked.
