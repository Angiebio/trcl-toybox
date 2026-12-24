# Toys 1.4, 1.5 and 1.6 facts packet: softmax and temperature, scoring a guess (losses), more activations

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy.*

Every fact below was checked against the source named, on 23 Dec 2026, unless its confidence line says
otherwise. Companion packet: `toy-01-facts.md` (sigmoid/Verhulst F4.x, tanh F5.1, ReLU history F5.2 with
Fukushima, Nair & Hinton, Glorot; Mark I binary R-units F3.6). Those facts are not repeated here.

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
widely repeated, but I could not check it. Those are collected at the end.

**Link note for the toys.** Michael Nielsen's free book *Neural Networks and Deep Learning*
(neuralnetworksanddeeplearning.com) is **offline**. Every chapter URL now shows "This book has been taken
down", and the author's note (signed "Michael Nielsen, November 2026") says: "I don't wish to help (even in a
very small way) train people to contribute to this work, and so I've taken the book down." Don't link it
or cite it as a reader resource. For the cross-entropy gradient, use Bishop 2006 or Goodfellow et al. (F6.6).

---

## 1. The companion textbook: section map (Aggarwal, 2nd ed.)

**F1.1 Sections for these three toys (2nd-ed numbering).** Titles and start pages copied from Springer's free
front-matter PDF (20 pages, Contents pp. XIII ff.): https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(Book record and DOI are in toy-01-facts F1.1.)

| Section | Title as printed | Starts p. |
|---|---|---|
| 1.3 | The Base Components of Neural Architectures | 10 |
| 1.3.1 | Choice of Activation Function | 10 |
| 1.3.2 | Softmax Activation Function | 12 |
| 1.3.3 | Common Loss Functions | 13 |
| 2.4.1 | Some Useful Derivatives of Activation Functions | 46 |
| 3.2 | Neural Architectures for Binary Classification Models | 75 |
| 3.2.1 | Revisiting the Perceptron | 75 |
| 3.2.2 | Least-Squares Regression | 76 |
| 3.2.2.1 | Widrow-Hoff Learning | 78 |
| 3.2.2.2 | Closed Form Solutions | 79 |
| 3.2.3 | Support Vector Machines | 79 |
| 3.2.4 | Logistic Regression | 81 |
| 3.2.5 | Comparison of Different Models | 82 |
| 3.3 | Neural Architectures for Multiclass Models | 84 |
| 3.3.1 | Multiclass Perceptron | 84 |
| 3.3.2 | Weston-Watkins SVM | 85 |
| 3.3.3 | Multinomial Logistic Regression (Softmax Classifier) | 86 |
| 4.4 | Depth-Friendly Neural Architectures | 129 |
| 4.4.1 | Activation Function Choice | 129 |
| 4.4.2 | Dying Neurons and "Brain Damage" | 130 |
| 4.4.2.1 | Leaky ReLU | 130 |
| 4.4.2.2 | Maxout Networks | 131 |

- No subsections deeper than 1.3.3 are listed under 1.3. Section 1.4 also starts on p. 13, so 1.3.3 is
  under a page long.
- Two more places the contents names these topics: **6.3.2 "Classification with Hinge Loss"**, p. 224 (in
  the RBF-network chapter). **3.7.3 "Multinomial Model"**, p. 112, is about graph embeddings, not the
  softmax classifier. Don't send readers there for softmax.
- **No list of figures.** The front matter has a preface, acknowledgments, contents and author bio only, so I
  couldn't find which figure number shows the activation functions.
- Chapter bodies are paywalled. I read titles and page numbers only, not what each section says.
- Confidence: high (titles and pages).

---

## 2. Softmax: who named it, and what came before

**F2.1 Bridle named it, in two 1990 publications.**
- (a) Bridle, J. S. (1990). Probabilistic interpretation of feedforward classification network outputs, with
  relationships to statistical pattern recognition. In F. Fogelman Soulié & J. Hérault (eds.),
  *Neurocomputing*, NATO ASI Series F vol. 68, pp. 227–236. Springer, Berlin, Heidelberg.
  DOI [10.1007/978-3-642-76153-9_28](https://doi.org/10.1007/978-3-642-76153-9_28). I read the abstract only
  (the chapter is paywalled). Abstract quote: "We explain two modifications: probability scoring, which is an
  alternative to squared error minimisation, and a normalised exponential ( softmax ) multi-input
  generalisation of the logistic non-linearity. The two modifications together result in quite simple
  arithmetic, and hardware implementation is not difficult either."
- (b) Bridle, J. S. (1990). Training stochastic model recognition algorithms as networks can lead to maximum
  mutual information estimation of parameters. *Advances in Neural Information Processing Systems 2* (NIPS
  1989), pp. 211–217 (pages as printed on the PDF). Royal Signals and Radar Establishment, Great Malvern, UK.
  Page: https://proceedings.neurips.cc/paper/1989/hash/0336dcbab05b9d5ad24f4333c7658a0e-Abstract.html
  PDF: https://proceedings.neurips.cc/paper_files/paper/1989/file/0336dcbab05b9d5ad24f4333c7658a0e-Paper.pdf
- The naming sentence, from (b) p. 213, read on the PDF: "Given a set of unconstrained values, V_j(x), we
  can ensure both conditions by using a Normalised Exponential transformation: Q_j(x) = e^{V_j(x)} /
  Σ_k e^{V_k(x)}. This transformation can be considered a multi-input generalisation of the logistic,
  operating on the whole output layer. It preserves the rank order of its input values, and is a
  differentiable generalisation of the 'winner-take-all' operation of picking the maximum value. For this
  reason we like to refer to it as soft max. Like the logistic, it has a simple implementation in
  transistor circuits [6]." (The "two conditions" are that outputs are positive and sum to one.) He writes
  "soft max" as two words here. Later in the same paper it's "softmax".
- Same paper, on why it matters for training (p. 215): "We see that the derivative before the output
  nonlinearity is the difference between the corresponding output and a one-from-N target. We conclude that
  softmax output stages and 1-from-N RE scoring are natural partners." (The text layer reads "I-from-N",
  an OCR slip for 1.) The abstract also says he "replaced the usual squared error criterion with a
  probability-based score".
- Which came first: (b) cites (a) as its reference [6] ("Springer-Verlag, 1989"), so (a) was written first.
  Both appeared in print in 1990.
- A line the drawer might enjoy, (b) p. 212: "(The resulting 'network' may be rather odd, and not very
  'neural', but this is engineering, not biology.)"
- Confidence: high for (b), read in full. Medium for (a): abstract and metadata only.
- **Commonly misstated:** "Bridle invented softmax." He **named** it and brought it into neural networks as an
  output layer, calling it a generalisation of the logistic. The normalised exponential itself is much
  older (F2.2–F2.4). Safe copy: "named 'softmax' by John Bridle in 1989–90".

**F2.2 Gibbs 1902: the same shape in statistical mechanics, with a divisor that acts like temperature.**
Gibbs, J. W. (1902). *Elementary Principles in Statistical Mechanics*. New York: Charles Scribner's Sons.
Public domain. Project Gutenberg #50992: https://www.gutenberg.org/ebooks/50992 (PDF transcription, read).
- Ch. IV, eqs. (90)–(91), p. 37 of the Gutenberg PDF: "The distribution represented by η = log P = (ψ − ε)/Θ,
  (90) or P = e^{(ψ−ε)/Θ}, (91) where Θ and ψ are constants, and Θ positive, seems to represent the most
  simple case conceivable".
- p. 38: "When an ensemble of systems is distributed in phase in the manner described, i.e., when the index
  of probability is a linear function of the energy, we shall say that the ensemble is canonically
  distributed, and shall call the divisor of the energy (Θ) the modulus of distribution."
- Eq. (92) fixes ψ by requiring the probabilities to total 1: e^{−ψ/Θ} = ∫…∫ e^{−ε/Θ} dp₁…dqₙ. So
  P = e^{−ε/Θ} / ∫ e^{−ε/Θ}, a continuous version of "exponentiate, then divide by the total".
- Preface: "This distribution, on account of its unique importance in the theory of statistical
  equilibrium, I have ventured to call canonical, and the divisor of the energy, the modulus of
  distribution. The moduli of ensembles have properties analogous to temperature, in that equality of the
  moduli is a condition of equilibrium with respect to exchange of energy, when such exchange is made
  possible."
- Page numbers are from the Gutenberg PDF and I didn't check them against the 1902 printing. The equation
  numbers are stable.
- Confidence: high.

**F2.3 Boltzmann 1868: where the exponential-in-energy weighting starts (secondary only).**
Boltzmann, L. (1868). Studien über das Gleichgewicht der lebendigen Kraft zwischen bewegten materiellen
Punkten. *Wiener Berichte* 58, 517–560 (reprinted in his *Wissenschaftliche Abhandlungen* I, paper 5).
- Source: Uffink, J., "Boltzmann's Work in Statistical Physics," *Stanford Encyclopedia of Philosophy*,
  https://plato.stanford.edu/entries/statphys-Boltzmann/ (bibliography as above). It says he "extended
  Maxwell's discussion to cases where the gas is subject to a static external force", and that the paper's
  last section turns to a general Hamiltonian system.
- I didn't read the German original. The SEP entry doesn't print the formula Boltzmann wrote.
- **Boltzmann never wrote exp(−E/kT).** The constant k was introduced by Planck. Planck's Nobel Lecture
  (1918 prize), https://www.nobelprize.org/prizes/physics/1918/planck/lecture/: "This constant is often
  referred to as Boltzmann's constant, although, to my knowledge, Boltzmann himself never introduced it".
  Confidence: high for Planck's quote (read).
- Confidence for the 1868 content: medium.
- **Commonly misstated:** "Boltzmann wrote the softmax / the Boltzmann factor e^(−E/kT) in 1868." Safe copy:
  "Boltzmann's work from 1868 onward weighted states by an exponential of their energy; Gibbs (1902) wrote
  the normalised form, and the k in kT is Planck's."

**F2.4 Luce 1959: the same ratio rule for choices.**
Luce, R. D. (1959). *Individual Choice Behavior: A Theoretical Analysis*. New York: Wiley. (Book not read.)
- Secondary: Train, K. E. (2009). *Discrete Choice Methods with Simulation*, 2nd ed., Cambridge University
  Press, ch. 3 "Logit", §3.1 (free PDF from the author: https://eml.berkeley.edu/books/choice2nd/Ch03_p34-75.pdf).
  Quote: "Originally, the logit formula was derived by Luce (1959) from assumptions about the
  characteristics of choice probabilities, namely the independence from irrelevant alternatives (IIA)
  property". Train's logit formula (3.6) is P_ni = e^{V_ni} / Σ_j e^{V_nj}, the same arithmetic as softmax.
  Also: "McFadden (1974) completed the analysis by showing the converse".
- Confidence: medium (reliable secondary; Luce's own wording unread).
- Safe copy: "Psychologists and economists use the same formula for how people choose among options (Luce
  1959; the 'logit' model)."

**F2.5 Textbook naming, useful for copy.**
- Bishop (2006, §4.2, eq. 4.62): "which is known as the normalized exponential and can be regarded as a
  multiclass generalization of the logistic sigmoid." "The normalized exponential is also known as the
  softmax function, as it represents a smoothed version of the 'max' function".
- Goodfellow, Bengio & Courville (2016), *Deep Learning*, MIT Press, §6.2.2.3
  (https://www.deeplearningbook.org/contents/mlp.html): "The name 'softmax' can be somewhat confusing. The
  function is more closely related to the arg max function than the max function." "It would perhaps be
  better to call the softmax function 'softargmax,' but the current name is an entrenched convention."
- Confidence: high.
- **Copy steer:** "a soft way of *picking* the biggest" (soft arg max) is more accurate than "a soft maximum
  value". Bridle's own phrase, a differentiable "winner-take-all", supports the same framing.

**F2.6 "Softmax shares are probabilities."** Softmax outputs are positive and sum to 1, so they *have the form*
of a probability distribution (Bridle's point). Whether they match real-world frequencies is a separate
question, called calibration (section 4). Safe copy: "shares that add up to 100%", not "the chance that".

---

## 3. "Temperature"

**F3.1 Where the word comes from.** The exponential weighting in F2.2 divides energy by a quantity that acts
like temperature: Gibbs's Θ, whose "moduli of ensembles have properties analogous to temperature" (F2.2).
In modern notation that divisor is kT, with Planck's k (F2.3). Raise the temperature and high-energy states
gain share. Lower it and the lowest-energy state takes nearly everything.
- Confidence: high for Gibbs and Planck as quoted. The "modern notation" sentence is standard physics, not
  a quote.

**F3.2 Simulated annealing (1983).** Kirkpatrick, S., Gelatt, C. D., & Vecchi, M. P. (1983). Optimization by
simulated annealing. *Science* 220(4598), 671–680. DOI [10.1126/science.220.4598.671](https://doi.org/10.1126/science.220.4598.671).
PMID 17813860. Abstract (via PubMed): "There is a deep and useful connection between statistical mechanics
(the behavior of systems with many degrees of freedom in thermal equilibrium at a finite temperature) and
multivariate or combinatorial optimization (finding the minimum of a given function depending on many
parameters). A detailed analogy with annealing in solids provides a framework for optimization of the
properties of very large and complex systems."
- Confidence: high (abstract; body paywalled).

**F3.3 Temperature in a neural network, 1985: a sigmoid with a T in it.** Ackley, D. H., Hinton, G. E., &
Sejnowski, T. J. (1985). A learning algorithm for Boltzmann machines. *Cognitive Science* 9(1), 147–169.
DOI [10.1207/s15516709cog0901_7](https://doi.org/10.1207/s15516709cog0901_7). Author PDF:
https://www.cs.toronto.edu/~hinton/absps/cogscibm.pdf (read; formulas checked on the page image).
- p. 151: "If the energy gap between the on and off states of the kth unit is ΔE_k then regardless of the
  previous state set s_k = 1 with probability p_k = 1/(1 + e^{−ΔE_k/T}) (5) where T is a parameter that acts
  like temperature (see Figure 1)." **Figure 1 plots eq. (5) at T = 1.0, 4.0 and 0.25**: the same S-curve
  flattening (hot) and sharpening toward a step (cold). A ready-made picture for the toy.
- p. 152, eq. (6): P_α / P_β = e^{−(E_α − E_β)/T}, "the Boltzman distribution" [sic, one n in that line].
- p. 152: "At low temperatures there is a strong bias in favor of states with low energy, but the time
  required to reach equilibrium may be long. At higher temperatures the bias is not so favorable but
  equilibrium is reached faster. A good way to beat this trade-off is to start at a high temperature and
  gradually reduce it. This corresponds to annealing a physical system (Kirkpatrick, Gelatt, & Vecchi, 1983)."
- Confidence: high.

**F3.4 Temperature on a softmax, 2015.** Hinton, G., Vinyals, O., & Dean, J. (2015). Distilling the knowledge
in a neural network. arXiv:1503.02531, https://arxiv.org/abs/1503.02531 (v1 read).
- §2, eq. (1): q_i = exp(z_i/T) / Σ_j exp(z_j/T), "where T is a temperature that is normally set to 1. Using
  a higher value for T produces a softer probability distribution over classes."
- §1: "Our more general solution, called 'distillation', is to raise the temperature of the final softmax
  until the cumbersome model produces a suitably soft set of targets."
- Their MNIST runs used T = 20 for the main result, and with tiny students "temperatures in the range 2.5 to
  4 worked significantly better than higher or lower temperatures." Confidence: high.

**F3.5 Temperature doesn't change the top pick.** Dividing every score by the same positive T keeps their
order, so the largest score stays largest. Guo et al. 2017 (F4.1): "Because the parameter T does not change
the maximum of the softmax function, the class prediction ŷ_i remains unchanged. In other words, temperature
scaling does not affect the model's accuracy." The same paper: "As T → ∞, the probability q̂_i approaches
1/K, which represents maximum uncertainty. With T = 1, we recover the original probability p̂_i. As T → 0,
the probability collapses to a point mass".
- Confidence: high.
- **Commonly misstated:** "Turning the temperature up or down makes the model more or less accurate." It
  changes how spread out the shares are (how confident the model sounds), not which option comes first. In
  text generation, temperature changes *sampling*, which changes outputs, but the ranking it samples from
  is unchanged.

---

## 4. Calibration: softmax shares are not automatically chances

**F4.1 Modern networks are overconfident.** Guo, C., Pleiss, G., Sun, Y., & Weinberger, K. Q. (2017). On
calibration of modern neural networks. *ICML*, PMLR 70:1321–1330. https://proceedings.mlr.press/v70/guo17a.html
(PDF read).
- Abstract: "Confidence calibration – the problem of predicting probability estimates representative of the
  true correctness likelihood – is important for classification models in many applications. We discover
  that modern neural networks, unlike those from a decade ago, are poorly calibrated."
- Definition, §2: "For example, given 100 predictions, each with confidence of 0.8, we expect that 80 should
  be correctly classified."
- Their Figure 1 example: a 5-layer LeNet (1998) on CIFAR-100 is well calibrated, while a 110-layer ResNet
  (2016) is more accurate but "the average confidence of the ResNet is substantially higher than its
  accuracy." Results: "the uncalibrated ResNet tends to be overconfident in its predictions."
- The fix: "temperature scaling – a single-parameter variant of Platt Scaling – is surprisingly effective at
  calibrating predictions." Temperature scaling leaves accuracy unchanged (F3.5).
- Confidence: high.

**F4.2 What "calibrated" means, from the forecasting literature.** Dawid, A. P. (1982). The well-calibrated
Bayesian. *Journal of the American Statistical Association* 77(379), 605–610.
DOI [10.1080/01621459.1982.10477856](https://doi.org/10.1080/01621459.1982.10477856). Read on an open copy:
https://kylewoodward.com/blog-data/pdfs/references/dawid-journal-of-the-american-statistical-association-1982A.pdf
- Abstract: "Suppose that a forecaster sequentially assigns probabilities to events. He is well calibrated
  if, for example, of those events to which he assigns a probability 30 percent, the long-run proportion
  that actually occurs turns out to be 30 percent."
- He grounds it in weather forecasts: forecasters "routinely make predictions such as 'the precipitation
  probability for Denver today is 30 percent'".
- Confidence: high.
- **Commonly misstated:** "The softmax output is the probability the answer is right." Only if the model is
  calibrated, which modern deep nets often are not (F4.1). Being calibrated is also not the same as being
  accurate. A forecaster who always says the long-run rain rate is calibrated but not very useful (see
  Brier, F6.1, on forecasting "climatological probabilities").

---

## 5. Hinge loss and support vector machines

**F5.1 What Cortes & Vapnik (1995) actually wrote.** Cortes, C., & Vapnik, V. (1995). Support-vector networks.
*Machine Learning* 20(3), 273–297. DOI [10.1007/BF00994018](https://doi.org/10.1007/BF00994018). Free
PDF from Springer (read; formulas checked on page images).
- §3 "The Soft Margin Hyperplane", p. 280: "Consider the case where the training data cannot be separated
  without error. In this case one may want to separate the training set with a minimal number of errors. To
  express this formally let us introduce some non-negative variables ξ_i ≥ 0, i = 1, …, ℓ." Constraints:
  "y_i(w · x_i + b) ≥ 1 − ξ_i, i = 1, …, ℓ, (22) ξ_i ≥ 0, i = 1, …, ℓ. (23)"
- p. 281, the objective: "minimize the functional ½w² + C F(Σ_{i=1}^{ℓ} ξ_i^σ) (24) subject to constraints (22)
  and (23), where F(u) is a monotonic convex function and C is a constant." Then, choosing σ = 1: "In this
  case the functional (24) describes (for sufficiently large C) the problem of constructing a separating
  hyperplane which minimizes *the sum of deviations*, ξ, of training errors and maximizes the margin for the
  correctly classified vectors." "Let us call this solution *the soft margin hyperplane*."
- Then: "To simplify the formulas we only describe the case of F(u) = u² in this section." So the worked-out
  version in §3 squares the *sum* of slacks. Today's standard "½‖w‖² + C Σ ξ_i" is the F(u) = u case of their
  general form.
- **"Hinge" doesn't appear** anywhere in the text layer I searched (an OCR'd scan, so treat that as very
  likely rather than certain).
- Confidence: high.

**F5.2 Slack = hinge (the equivalence).** At the optimum each slack is as small as the constraints allow: ξ_i
= max(0, 1 − y_i f(x_i)) with f(x) = w·x + b. So minimizing ½‖w‖² + C Σ ξ_i is the same as minimizing
Σ max(0, 1 − y_i f(x_i)) + λ‖w‖².
- Source: Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer. §7.1.2 "Relation to
  logistic regression", eqs. (7.44)–(7.45). Free PDF from Microsoft Research:
  https://www.microsoft.com/en-us/research/uploads/prod/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf
  (read). Quote: "the objective function (7.21) can be written (up to an overall multiplicative constant) in
  the form Σ_n E_SV(y_n t_n) + λ‖w‖² (7.44) where λ = (2C)^−1, and E_SV(·) is the hinge error function
  defined by E_SV(y_n t_n) = [1 − y_n t_n]_+ (7.45) where [·]_+ denotes the positive part. The hinge error
  function, so-called because of its shape, is plotted in Figure 7.5."
- Bishop on why it's like logistic loss: "Both the logistic error and the hinge loss can be viewed as
  continuous approximations to the misclassification error." "The key difference is that the flat region
  in E_SV(yt) leads to sparse solutions."
- Confidence: high.

**F5.3 Where the name "hinge loss" shows up.** The earliest use I found: Gentile, C., & Warmuth, M. K.
(1998). Linear hinge loss and average margin. *Advances in Neural Information Processing Systems 11*, pp.
225–231. https://proceedings.neurips.cc/paper_files/paper/1998/file/a14ac55a4f27472c5d894ec1c3c743d2-Paper.pdf (read).
- Abstract: "We introduce a continuous loss function, called the 'linear hinge loss', that can be employed to
  derive the updates of the algorithms." p. 227: "We call this loss the (linear) hinge loss (HL) and we
  believe this is the key tool for understanding linear threshold algorithms such as the Perceptron and
  Winnow."
- **Their hinge has its corner at the decision threshold, not at margin 1.** Their definition, HL_r(a, â) =
  DL(y, ŷ)·|â − r|, is zero when the prediction is right and the distance past the threshold when it's wrong.
  That is the perceptron's loss, max(0, −y·â) (Bishop's "perceptron criterion", §4.1.7). The SVM hinge
  max(0, 1 − y·f) adds a safety margin of 1.
- Related uses of the word: Bishop (2006) "so-called because of its shape" (F5.2); Glorot et al. (2011) call
  max(0, x) "the rectifier (or hinge) activation function" (toy-01 F5.2).
- Confidence: high for what Gentile & Warmuth wrote. **Not established** that 1998 is the first use.
- **Commonly misstated:** "Cortes & Vapnik introduced the hinge loss." They introduced the soft-margin SVM with
  slack variables. The name came later (by 1998 at the latest). Also, "hinge loss" can mean the zero-margin
  (perceptron) version or the margin-1 (SVM) version, so say which one the toy shows.

---

## 6. Scoring a prediction: Brier, log loss, cross-entropy, and squared error for classification

**F6.1 Brier 1950: a squared-error score for rain forecasts, built to reward honesty.** Brier, G. W. (1950).
Verification of forecasts expressed in terms of probability. *Monthly Weather Review* 78(1), 1–3.
DOI [10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2](https://doi.org/10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2).
Author: U.S. Weather Bureau, Washington, D.C. PDF from AMS (read; formula checked on the page image).
- The score, eq. (2): "a vertification [sic] score P defined by P = (1/n) Σ_{j=1}^{r} Σ_{i=1}^{n} (f_ij − E_ij)²
  where E_ij takes the value 1 or 0 according to whether the event occurred in class j or not."
- What it was for: "Table 1 shows 10 actual forecasts (n=10) of rain or no-rain (r=2) in which a probability
  or confidence statement (f_ij) was made for each forecast." His example scores P = 0.19.
- Range: "the score P has a minimum value of zero for perfect forecasting and a maximum value of 2 for the
  worst possible forecasting."
- Why he wanted it: forecasters may be tempted toward "'hedging' or 'playing the system.'" With score P, "he
  is fooling nobody but himself if he thinks he can beat the verification system by putting down only zeros
  and unities when his forecasting skill does not justify such statements of extreme confidence."
- Confidence: high.
- **Commonly misstated:** Brier's original score runs **0 to 2**, because it sums over both outcomes (rain and
  no rain). The "Brier score" in most modern software, (p − y)² for the event only, runs 0 to 1 and is exactly
  half of Brier's for two outcomes. Say which one you mean.

**F6.2 Good 1952: the logarithmic score.** Good, I. J. (1952). Rational decisions. *Journal of the Royal
Statistical Society, Series B* 14(1), 107–114. DOI [10.1111/j.2517-6161.1952.tb00104.x](https://doi.org/10.1111/j.2517-6161.1952.tb00104.x).
Reprinted in Kotz & Johnson (eds.), *Breakthroughs in Statistics* vol. I, Springer 1992, pp. 365–377,
DOI [10.1007/978-1-4612-0919-5_24](https://doi.org/10.1007/978-1-4612-0919-5_24).
- What I read: the summary and first two pages (Springer preview). Summary: "A method is then suggested for
  encouraging people to make accurate probability estimates, a connection with the theory of information
  being mentioned." Footnote: based on a lecture to the Royal Statistical Society, 22 September 1951.
- The log score itself, from a reliable secondary source: Gneiting, T., & Raftery, A. E. (2007). Strictly
  proper scoring rules, prediction, and estimation. *JASA* 102(477), 359–378.
  DOI [10.1198/016214506000001437](https://doi.org/10.1198/016214506000001437) (author PDF read). Quotes:
  "Example 3 (Logarithmic score). Negative Shannon entropy … corresponds to the logarithmic score, S(p, i) =
  log p_i. … This scoring rule dates back at least to Good (1952)." And: "the general idea dates back at least
  to Brier (1950) and Good (1952, p. 112)." On Brier's score: "This well-known scoring rule was proposed by
  Brier (1950)."
- Confidence: high that Good 1952 is the standard citation (two independent statements, plus the summary).
  Medium for the exact form Good wrote (his p. 112 not read).

**F6.3 Where "entropy" and "cross-entropy" come from (only what I could source).**
- Shannon, C. E. (1948). A mathematical theory of communication. *Bell System Technical Journal* 27,
  379–423 and 623–656. DOI [10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x).
  Read in the reprint "with corrections" (https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf),
  §6: "Quantities of the form H = −Σ p_i log p_i (the constant K merely amounts to a choice of a unit of
  measure) play a central role in information theory as measures of information, choice and uncertainty.
  The form of H will be recognized as that of entropy as defined in certain formulations of statistical
  mechanics". "We shall call H = −Σ p_i log p_i the entropy of the set of probabilities p_1, …, p_n."
  Confidence: high.
- Kullback, S., & Leibler, R. A. (1951). On information and sufficiency. *Annals of Mathematical
  Statistics* 22(1), 79–86. DOI [10.1214/aoms/1177729694](https://doi.org/10.1214/aoms/1177729694).
  Metadata only (Crossref); text not read. Confidence: medium.
- Bridle (1990, NIPS 2, p. 214) lists **"cross entropy" as another name for relative entropy (the KL
  divergence)**: "… information, cross entropy, asymmetric divergence, directed divergence, I-divergence, and
  Kullback-Leibler number." The start of that sentence is missing from the printed proceedings page itself
  (the page layout is scrambled in the original), so quote only the list.
- The first use of the term "cross-entropy" is **not pinned down** (see Could not verify).
- The link that matters for the toys: in today's ML usage, cross-entropy H(p, q) = −Σ p_i log q_i. When the
  target p puts all its weight on the true class (a one-hot label), this is just −log q_true, which is the
  log loss and also equals the KL divergence (because H(p) = 0). Bishop (2006) calls the binary negative
  log-likelihood "the cross-entropy error function" (eq. 4.90). Standard algebra, checked against Bishop.

**F6.4 The identity for the toys: logistic loss = −log σ = cross-entropy of the sigmoid's share.** With labels
y ∈ {−1, +1} and score ŷ: log(1 + e^{−yŷ}) = −log σ(yŷ).
- Bishop (2006, §7.1.2, eqs. 7.46–7.48): "we note that p(t = 1|y) = σ(y) … It follows that p(t = −1|y) = 1 −
  σ(y) = σ(−y) … and so we can write p(t|y) = σ(yt). (7.46) From this we can construct an error function by
  taking the negative logarithm of the likelihood function … E_LR(yt) = ln(1 + exp(−yt)). (7.48)"
- Goodfellow et al. (2016, §6.2.2.2, eqs. 6.24–6.26), with y ∈ {0, 1}: "J(θ) = −log P(y | x) (6.24) = −log
  σ((2y − 1)z) (6.25) = ζ((1 − 2y)z)", where ζ is softplus, ζ(x) = log(1 + e^x). Setting s = 2y − 1 ∈ {−1, +1}
  gives log(1 + e^{−sz}), the same identity.
- Bishop's Figure 7.5 rescales the logistic error "by a factor of 1/ln(2) so that it passes through the point
  (0, 1)". This confirms E_LR(0) = ln 2 ≈ 0.693: a score of 0, which is a 50/50 share, costs ln 2.
- Confidence: high. **Commonly misstated:** "log loss and (binary) cross-entropy are different losses."
  For two classes they are the same number, whether written with 0/1 labels (Bishop 4.90) or ±1 labels
  (Bishop 7.48). Only the label coding and the log base (ln vs log₂) differ.

**F6.5 Squared error for classification punishes being "too correct".**
- Bishop (2006, §4.1.3 "Least squares for classification", pp. 185–186): "The sum-of-squares error function
  penalizes predictions that are 'too correct' in that they lie a long way on the correct side of the
  decision boundary. In Section 7.1.2, we shall consider several alternative error functions for
  classification and we shall see that they do not suffer from this difficulty."
- Bishop (2006, §7.1.2, p. 338), on squared error in Figure 7.5: "It has the property, however, of placing
  increasing emphasis on data points that are correctly classified but that are a long way from the decision
  boundary on the correct side. Such points will be strongly weighted at the expense of misclassified
  points, and so if the objective is to minimize the misclassification rate, then a monotonically decreasing
  error function would be a better choice."
- Bishop (2006, §4.1.3): "least-squares solutions lack robustness to outliers, and this applies equally to
  the classification application, as illustrated in Figure 4.4."
- Confidence: high.

**F6.6 With a sigmoid (or softmax) and cross-entropy, the gradient is (share − label), so it doesn't stall when
confidently wrong.**
- Bishop (2006, §4.3.2, eqs. 4.90–4.91): "∇E(w) = Σ_n (y_n − t_n)φ_n (4.91) … We see that the factor
  involving the derivative of the logistic sigmoid has cancelled, leading to a simplified form for the
  gradient of the log likelihood. In particular, the contribution to the gradient from data point n is given
  by the 'error' y_n − t_n between the target value and the prediction of the model, times the basis
  function vector φ_n."
- Bridle (1990) has the same result for softmax: the derivative "is the difference between the corresponding
  output and a one-from-N target" (F2.1).
- Goodfellow et al. (2016, §6.2.2.2): with cross-entropy the loss "saturates only when (1−2y)z is very
  negative. Saturation thus occurs only when the model already has the right answer". "in the limit of
  extremely incorrect z, the softplus function does not shrink the gradient at all. This property is useful
  because it means that gradient-based learning can act to quickly correct a mistaken z. When we use other
  loss functions, such as mean squared error, the loss can saturate anytime σ(z) saturates. … The gradient
  can shrink too small to be useful for learning when this happens, whether the model has the correct answer
  or the incorrect answer."
- Goodfellow et al. (§6.2.2.3), citing Bridle: "squared error is a poor loss function for softmax units and
  can fail to train the model to change its output, even when the model makes highly confident incorrect
  predictions (Bridle, 1990)."
- Confidence: high.

---

## 7. Least squares, briefly

**F7.1 Legendre 1805 published it and named it.** Legendre, A.-M. (1805). *Nouvelles méthodes pour la
détermination des orbites des comètes*. Paris: Courcier. Appendix "Sur la Méthode des moindres quarrés",
pp. 72–75 (as printed). Scan: https://archive.org/details/bub_gb_FRcOAAAAQAAJ (page images read).
- Quote (pp. 72–73): "De tous les principes qu'on peut proposer pour cet objet, je pense qu'il n'en est pas
  de plus général, de plus exact, ni d'une application plus facile que celui dont nous avons fait usage dans
  les recherches précédentes, et qui consiste à rendre *minimum* la somme des quarrés des erreurs. Par ce
  moyen, il s'établit entre les erreurs une sorte d'équilibre qui empêchant les extrêmes de prévaloir, est
  très-propre à faire connoître l'état du système le plus proche de la vérité."
  ("Of all the principles that could be proposed for this purpose, I think there is none more general, more
  exact, or easier to apply than the one we used in the preceding research, which consists of making the
  sum of the squares of the errors a *minimum*. This sets up a kind of balance among the errors which, by
  keeping the extremes from dominating, is well suited to revealing the state of the system closest to the
  truth.") My translation.
- Confidence: high. (The end page of the appendix is my reading of the scan, not checked closely.)
- Nice for copy: "a kind of balance (*équilibre*) among the errors… keeping the extremes from dominating."
  That is also why squared error is pulled around by outliers (F6.5): one big error, squared, dominates.

**F7.2 Gauss 1809 and the priority dispute.** Gauss published the method in *Theoria motus corporum
coelestium* (1809) and claimed he had used it earlier. Stigler, S. M. (1981). Gauss and the invention of least
squares. *Annals of Statistics* 9(3), 465–474. DOI [10.1214/aos/1176345451](https://doi.org/10.1214/aos/1176345451).
Abstract (via Crossref): "The most famous priority dispute in the history of statistics is that between
Gauss and Legendre, over the discovery of the method of least squares. … It is argued (though not
conclusively) that Gauss probably possessed the method well before Legendre, but that he was unsuccessful in
communicating it to his contemporaries."
- Confidence: medium (Gauss not read; Stigler abstract only). Safe copy: "Legendre published least squares
  in 1805; Gauss published it in 1809 and said he had used it since the 1790s."

---

## 8. Leaky ReLU, PReLU and dying ReLUs

**F8.1 Maas, Hannun & Ng (2013): the leaky ReLU, slope 0.01.** Maas, A. L., Hannun, A. Y., & Ng, A. Y. (2013).
Rectifier nonlinearities improve neural network acoustic models. PDF:
https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf (read). Stanford Computer Science.
- Venue: the PDF carries the header "Proceedings of the 30th International Conference on Machine Learning,
  Atlanta, Georgia, USA, 2013. JMLR: W&CP volume 28", but it's widely cited as the ICML 2013 Workshop on Deep
  Learning for Audio, Speech and Language Processing. I didn't confirm which (see Could not verify).
- The problem they wanted to head off (§2): "However, ReL units are at a potential disadvantage during
  optimization because the gradient is 0 whenever the unit is not active. This could lead to cases where a
  unit never activates as a gradient-based optimization algorithm will not adjust the weights of a unit that
  never activates initially. Further, like the vanishing gradients problem, we might expect learning to be
  slow when training ReL networks with constant 0 gradients."
- The definition: "To alleviate potential problems caused by the hard 0 activation of ReL units, we
  additionally evaluate leaky rectified linear (LReL) hidden units. The leaky rectifier allows for a small,
  non-zero gradient when the unit is saturated and not active", eq. (3): h = w^T x if w^T x > 0, else
  0.01 w^T x. (The printed left-hand side of eq. 3 repeats "max(w^T x, 0)" from eq. 2, a typo. The cases
  make the meaning clear.) "The LReL sacrifices hard-zero sparsity for a gradient which is potentially more
  robust during optimization."
- **What they found:** "The choice of rectifier function used in the DNN appears unimportant for both
  frame-wise and WER metrics. Both the leaky and standard ReL networks perform similarly, suggesting the
  leaky rectifiers' non-zero gradient does not substantially impact training optimization. During training
  we observed leaky rectifier DNNs converge slightly faster". Their Table 1 word error rates: 4-layer ReLU
  23.6% vs 4-layer leaky 23.7% (full Eval2000 set); tanh 25.9%.
- Confidence: high.

**F8.2 He, Zhang, Ren & Sun (2015): PReLU, a learned slope.** He, K., Zhang, X., Ren, S., & Sun, J. (2015).
Delving deep into rectifiers: Surpassing human-level performance on ImageNet classification. *ICCV 2015*,
pp. 1026–1034. DOI [10.1109/ICCV.2015.123](https://doi.org/10.1109/ICCV.2015.123); arXiv:1502.01852 (v1 read).
- "ai is a coefficient controlling the slope of the negative part. … When ai = 0, it becomes ReLU; when ai is
  a learnable parameter, we refer to Eqn.(1) as Parametric ReLU (PReLU). … Eqn.(1) is equivalent to f(yi) =
  max(0, yi) + ai min(0, yi)."
- On leaky ReLU: "If ai is a small and fixed value, PReLU becomes the Leaky ReLU (LReLU) in [20] (ai = 0.01).
  The motivation of LReLU is to avoid zero gradients. Experiments in [20] show that LReLU has negligible
  impact on accuracy compared with ReLU."
- "We use ai = 0.25 as the initialization throughout this paper." "the learned coefficients rarely have a
  magnitude larger than 1 in our experiments."
- Confidence: high.

**F8.3 Dying ReLUs.**
- Aggarwal's §4.4.2 title: "Dying Neurons and 'Brain Damage'" (F1.1), with 4.4.2.1 "Leaky ReLU" as its first
  remedy and 4.4.2.2 "Maxout Networks" as its second.
- Maas 2013 (F8.1) gives the mechanism: a unit that never activates gets zero gradient, so its weights are
  never adjusted. Note his words are "could lead to" and "we might expect": a worry, not a measurement.
- Lu, L., Shin, Y., Su, Y., & Karniadakis, G. E. (2020). Dying ReLU and initialization: Theory and numerical
  examples. *Communications in Computational Physics* 28(5), 1671–1706.
  DOI [10.4208/cicp.OA-2020-0165](https://doi.org/10.4208/cicp.OA-2020-0165); arXiv:1903.06733 (v3 read in
  part). Abstract: "The dying ReLU refers to the problem when ReLU neurons become inactive and only output 0
  for any input." "we rigorously prove that a deep ReLU network will eventually die in probability as the
  depth goes to infinite." Their worked example: a 10-layer, width-2 ReLU net trained to fit |x| collapsed to
  a constant function in "more than 90%" of 1,000 runs.
- Goodfellow et al. (2016, §6.3.1): "One drawback to rectified linear units is that they cannot learn via
  gradient-based methods on examples for which their activation is zero."
- Confidence: high.

**F8.4 The leak isn't always 0.01.**
- Maas 2013 used 0.01 (F8.1). He et al. 2015 initialized the learned slope at 0.25 (F8.2). Goodfellow et al.
  (§6.3.1): "A leaky ReLU (Maas et al., 2013) fixes αi to a small value like 0.01".
- Library defaults (checked 23 Dec 2026): PyTorch `torch.nn.LeakyReLU(negative_slope=0.01, inplace=False)`
  (docs.pytorch.org, v2.16 page); Keras `keras.layers.LeakyReLU(negative_slope=0.3, **kwargs)`
  (keras.io); TensorFlow `tf.nn.leaky_relu(features, alpha=0.2, name=None)` (tensorflow.org).
- Confidence: high. **Commonly misstated:** "leaky ReLU uses a slope of 0.01." That's the original paper and
  PyTorch's default. Keras defaults to 0.3 and `tf.nn` to 0.2. Safe copy: "a small slope, often 0.01".
- **Commonly misstated:** "leaky ReLU fixes dying ReLUs and trains better." The paper that introduced it found
  it performed about the same as ReLU (F8.1), and He et al. summarize it as "negligible impact on accuracy".
  Safe copy: "keeps a trickle of gradient flowing, so a unit that's switched off can still learn its way back".

---

## 9. Hard tanh and sign

**F9.1 Hard tanh.** HardTanh(x) = −1 if x < −1; x if −1 ≤ x ≤ 1; 1 if x > 1.
- Collobert, R., Weston, J., Bottou, L., Karlen, M., Kavukcuoglu, K., & Kuksa, P. (2011). Natural language
  processing (almost) from scratch. *JMLR* 12, 2493–2537. https://jmlr.org/papers/v12/collobert11a.html (PDF
  read). pp. 2502–2503, eq. (5): "We chose a 'hard' version of the hyperbolic tangent as non-linearity. It
  has the advantage of being slightly cheaper to compute (compared to the exact hyperbolic tangent), while
  leaving the generalization performance unchanged (Collobert, 2004)."
- Goodfellow et al. (2016, §6.3.3): "Hard tanh. This is shaped similarly to the tanh and the rectifier, but
  unlike the latter, it is bounded, g(a) = max(−1, min(1, a)). It was introduced by Collobert (2004)."
- Collobert, R. (2004). *Large Scale Machine Learning*. PhD thesis, Université Paris VI (not read).
- Confidence: high for the 2011 definition and stated reason. Medium for "introduced in 2004" (two
  secondary statements, thesis unread).

**F9.2 Sign / step in the perceptron.**
- Bishop (2006, §4.1.7): the perceptron of Rosenblatt uses y(x) = f(wᵀφ(x)) "where the nonlinear activation
  function f(·) is given by a step function of the form f(a) = +1, a ≥ 0; −1, a < 0. (4.53)"
- Gentile & Warmuth (1998, §1): the perceptron's linear activation "is passed through a threshold function …
  which is −1 on arguments less than the threshold r and +1 otherwise. Thus the prediction of the algorithm is
  binary and −1, +1 denote the two classes."
- Rosenblatt's Mark I had 8 binary response units (toy-01-facts F3.6).
- Aggarwal's perceptron uses sign (per the brief). I couldn't confirm from the paywalled body, but §1.2 and
  §3.2.1 are the places (F1.1).
- Its slope is 0 everywhere except at the jump, where it's undefined, so gradient descent can't use it
  directly. That's why the perceptron has its own update rule and why smooth stand-ins (sigmoid, tanh, hard
  tanh) exist. Bishop (§4.1.7) makes the zero-gradient point for the perceptron's error count.
- Confidence: high (Bishop, Gentile & Warmuth).

---

## 10. Numbers worth getting right (J)

- **ln 2 ≈ 0.693 is the log loss of a 50/50 guess.** Correct (natural log). In bits (log₂) it's exactly 1. Bishop
  rescales the logistic loss by 1/ln 2 so it equals 1 at the boundary (F6.4).
- **Brier score range** is 0–2 in Brier's original, 0–1 in the common one-event form (F6.1).
- **Leaky slope**: 0.01 is the original, not a universal constant (F8.4).
- **PReLU starts at 0.25**, then learns (F8.2).
- **Temperature T = 1** is the plain softmax. T → ∞ gives equal shares 1/K. T → 0 gives all share to the top
  score (Guo et al., F3.5).
- **Hinge loss** is 1 at the boundary (score 0) and 0 once y·f ≥ 1. The zero-margin "linear hinge loss" of
  Gentile & Warmuth is 0 at the boundary (F5.3).
- **Distillation temperatures**: 20 for the main MNIST result, 2.5–4 best for very small students (F3.4).

---

## Commonly misstated, in one place (the copy avoids these)

1. "Bridle invented softmax." (He named it in 1989–90 and brought it into neural networks. The normalised
   exponential is older: Gibbs 1902, Luce 1959 / logit.)
2. "Softmax outputs are probabilities / chances." (They add up to 1. Whether they match real frequencies is
   calibration, and modern nets are often overconfident.)
3. "Softmax is a soft maximum." (It softens arg max, *which* is biggest. Goodfellow et al. suggest
   "softargmax".)
4. "Boltzmann wrote e^(−E/kT) in 1868." (k is Planck's. Gibbs wrote the normalised form with modulus Θ.)
5. "Temperature makes the model more or less accurate." (Same top pick at every T. It changes the spread.)
6. "Cortes & Vapnik introduced the hinge loss." (Soft margin and slack variables, yes. The word "hinge", no.
   Their worked case even squares the summed slack.)
7. "Hinge loss" without saying which: margin-1 (SVM) or zero-margin (perceptron, Gentile & Warmuth's
   "linear hinge loss").
8. "Log loss and binary cross-entropy are different." (Same quantity. Only label coding and log base differ.)
9. "Brier score runs from 0 to 1", stated as Brier's own. (His runs 0 to 2.)
10. "Leaky ReLU always uses 0.01." (Keras 0.3, tf.nn 0.2, PReLU learns it.)
11. "Leaky ReLU fixed dying ReLUs and beat ReLU." (Maas found them about the same.)
12. "Cross-entropy" in older papers (e.g. Bridle 1990) can mean KL divergence. With one-hot labels the two
    give the same number.

## Could not verify (do not publish without a further check)

- Aggarwal chapter bodies, including whether §1.3.3 derives the logistic/cross-entropy identity, and which
  figure shows the activation functions. The front matter has no list of figures.
- Boltzmann 1868 in the original German: the exact form of his exponential factor (secondary only).
- Luce 1959's own wording of the choice axiom (secondary only: Train 2009). The free AMS Bulletin review (1960)
  was blocked.
- Good 1952 p. 112, the log score in his own words (reprint preview covered pp. 365–366 only).
- Kullback & Leibler 1951 text (metadata only). **First use of the term "cross-entropy"**: not found. Candidates
  people cite (Good in the 1950s–60s, Kullback 1959, Shore & Johnson 1980's "minimum cross-entropy") are
  unchecked.
- First use of the name "hinge loss": Gentile & Warmuth 1998 is the earliest I found. Earlier "hinge"
  vocabulary exists (Breiman 1993 "hinging hyperplanes"; MARS "hinge functions") but I didn't check it.
- Maas et al. 2013 venue: main ICML proceedings (as the PDF header says) or the ICML 2013 Deep Learning for
  Audio, Speech and Language Processing workshop (as usually cited).
- Collobert 2004 thesis (hard tanh's origin), not read.
- Gauss 1809 *Theoria motus* text (Stigler abstract only).
- Which of Bridle's two 1990 pieces was presented first (the NATO ASI meeting date and place weren't checked).
- Gibbs page numbers against the 1902 printing (Gutenberg PDF pagination used; equation numbers are stable).
- Planck's lecture date (often given as 2 June 1920). I read the lecture text but not a dated header.
