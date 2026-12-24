# Toys 2.3, 2.4 and 2.6 facts packet: "Downhill in the Fog", "A Few at a Time", "Squash the Valley"

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy. Every fact below was checked
against the source named, on 23 Dec 2026, unless its confidence line says otherwise.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, a primary source I saw only in part, or a number I read off a
published chart. **Low / unverified**: widely repeated, but I could not check it. Those are collected at
the end. **Computed**: arithmetic I did myself (shown, so anyone can redo it); it is not a citation.

Notes on reading: older PDFs (LeCun 1998, Robbins & Monro 1951, Widrow & Hoff 1960) extract badly. Where
a quote has Greek letters or equations, I checked it against a rendered image of the page, not the text
layer. Square brackets inside quotes are mine.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

**F1.1 Where these toys live in the book (2nd-ed numbering).** Titles and start pages exactly as printed in
the contents of Springer's free front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(downloaded and read 23 Dec 2026). Book: Charu C. Aggarwal, *Neural Networks and Deep Learning: A Textbook*,
2nd ed., Springer Cham 2023, DOI [10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0)
(full record in toy-01-facts.md F1.1).

Chapter 2 "The Backpropagation Algorithm" (pp. 29–71), DOI [10.1007/978-3-031-29642-0_2](https://doi.org/10.1007/978-3-031-29642-0_2):

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 2.6 The Not-So-Unimportant Details | 58 | 2.3 |
| 2.6.1 Mini-Batch Stochastic Gradient Descent | 58 | 2.4 |
| 2.6.2 Learning Rate Decay | 60 | 2.4 |
| 2.6.3 Checking the Correctness of Gradient Computation | 60 | |
| 2.6.4 Regularization | 61 | |
| 2.6.5 Loss Functions on Hidden Nodes | 61 | |
| 2.6.6 Backpropagation Tricks for Handling Shared Weights | 62 | |
| 2.7 Tuning and Preprocessing | 62 | 2.6 |
| 2.7.1 Tuning Hyperparameters | 63 | |
| 2.7.2 Feature Preprocessing | 64 | 2.6 |
| 2.7.3 Initialization | 66 | |
| 2.8 Backpropagation Is Interpretable | 67 | |

2.7.2 has **no sub-subsections** in the 2nd-ed contents.

Related sections elsewhere (same contents pages):

| Section (title as printed) | Starts p. | Why it matters here |
|---|---|---|
| 3.2.2 Least-Squares Regression | 76 | the kitten line is least squares |
| 3.2.2.1 Widrow-Hoff Learning | 78 | history drawer (section 5 below) |
| 3.2.2.2 Closed Form Solutions | 79 | the "best line" can be computed directly |
| 4.3.1 Geometric Understanding of the Effect of Gradient Ratios | 122 | long thin valleys |
| 4.3.3 Cliffs and Valleys | 126 | |
| 4.3.5 Local Minima | 127 | |
| 4.5 Depth-Friendly Gradient-Descent Strategies | 132 | the optimizer section |
| 4.5.1 Importance of Preprocessing and Initialization | 132 | toy 2.6 again |
| 4.5.2 Momentum-Based Learning | 133 | |
| 4.5.3 Nesterov Momentum | 134 | |
| 4.5.4 Parameter-Specific Learning Rates | 135 | |
| 4.5.4.1 AdaGrad · 4.5.4.2 RMSProp · 4.5.4.3 AdaDelta | 136 · 136 · 137 | |
| 4.5.5 Combining Parameter-Specific Learning and Momentum | 138 | |
| 4.5.5.1 RMSProp with Nesterov Momentum · 4.5.5.2 Adam | 138 · 138 | |
| 4.5.6 Gradient Clipping | 139 | |
| 4.5.7 Polyak Averaging | 139 | |
| 4.6 Second-Order Derivatives: The Newton Method | 140 | |
| 4.6.1 Example: Newton Method in the Quadratic Bowl | 142 | |
| 4.6.2 Example: Newton Method in a Non-Quadratic Function | 142 | |
| 4.6.3 The Saddle-Point Problem with Second-Order Methods | 143 | |
| 4.7 Fast Approximations of Newton Method; 4.7.1 Conjugate Gradient Method; 4.7.2 Quasi-Newton Methods and BFGS | 145; 145; 148 | |
| 4.8 Batch Normalization | 150 | |

Chapter 4 is "Deep Learning: Principles and Training Algorithms" (pp. 119–163), DOI
[10.1007/978-3-031-29642-0_4](https://doi.org/10.1007/978-3-031-29642-0_4).

- Confidence: high for numbers, titles and pages.
- Learning-rate decay lives in **2.6.2** (Ch. 2), not in Ch. 4. The Ch. 4 contents list no separate
  learning-rate-decay section. Saddle points appear in the contents only as 4.6.3 (with second-order
  methods).
- **Commonly misstated:** the 1st edition (2018) numbers these differently. In the 1st ed. this material
  sat in Chapter 3, "Training Deep Neural Networks" (Aggarwal's own 1st-ed slides are labelled "Chapter 3,
  Section 3.3" for mini-batching and preprocessing). Use only the 2nd-ed numbers above.

**F1.2 Aggarwal's own wording (from his 1st-edition teaching slides, not the 2nd-ed text).** His chapters
are paywalled and I did not read the 2nd-ed §2.6.1, §2.6.2 or §2.7.2 text. His website posts his own
slides, which he says are "currently only for the first edition in large part"
(http://www.charuaggarwal.net/neural.htm). Slide deck: http://www.charuaggarwal.net/Chap3slides.pdf, titled
"Neural Network Training [Initialization, Preprocessing, Mini-Batching, Tuning, and Other Black Art] ...
Springer, 2018 Chapter 3, Section 3.3".
- SGD vs mini-batch: "Stochastic Gradient Descent ... We have always worked with point-wise loss functions
  so far. Corresponds to stochastic gradient descent. In practice, stochastic gradient descent is only a
  randomized approximation of the true loss function. ... Computing gradient over a single point is like
  sampled gradient estimate." Then: "Mini-batch Stochastic Gradient Descent ... One can improve accuracy of
  gradient computation by using a batch of instances. ... Typical sizes are powers of 2 like 32, 64, 128, 256".
- Why mini-batching works: "At early learning stages, the weight vectors are very poor. Training data is
  highly redundant in terms of important patterns. Small batch sizes gives the correct direction of
  gradient. At later learning stages, the gradient direction becomes less accurate."
- Feature normalization: "Standardization: Normalize to zero mean and unit variance. Whitening: Transform
  the data to a de-correlated axis system with principal component analysis (mean-centered SVD)." And later:
  "When features have very different magnitudes, gradient ratios of different weights are likely very
  different. Feature normalization helps even out gradient ratios to some extent."
- Bowls: his figures contrast "Loss function is circular bowl L = x2 + y2" with "elliptical bowl L = x2 + 4y2"
  [i.e. x² + y² vs x² + 4y²]. A natural match for toy 2.6's before/after picture.
- Learning-rate decay: "Initial learning rates should be high but reduce over time. The two most common
  decay functions are exponential decay and inverse decay." Formulas on the slide: α_t = α_0 exp(−k·t)
  [Exponential Decay] and α_t = α_0 / (1 + k·t) [Inverse Decay], "The parameter k controls the rate of the
  decay." (Symbols restored from the slide; the text layer drops the Greek letters.)
- Confidence: high that these are his slide words; medium as a guide to the 2nd-ed text (likely carried
  over, not checked). So: Aggarwal uses "stochastic gradient descent" for the one-point version and
  "mini-batch stochastic gradient descent" for batches, matching his 2nd-ed §2.6.1 title.

---

## 2. Gradient descent and the quadratic bowl (toy 2.3, and the maths under 2.6)

**F2.1 The negative gradient points downhill fastest.** Goodfellow, Bengio & Courville, *Deep Learning*
(MIT Press 2016), §4.3 "Gradient-Based Optimization", p. 83. Free at https://www.deeplearningbook.org/contents/numerical.html
- Quote: "In other words, the gradient points directly uphill, and the negative gradient points directly
  downhill. We can decrease f by moving in the direction of the negative gradient. This is known as the
  method of steepest descent, or gradient descent. Steepest descent proposes a new point x′ = x − ε∇ₓf(x)
  (4.5) where ε is the learning rate, a positive scalar determining the size of the step."
- Same page, on choosing the step: "A popular approach is to set ε to a small constant. Sometimes, we can
  solve for the step size that makes the directional derivative vanish. Another approach is to evaluate
  f(x − ε∇ₓf(x)) for several values of ε and choose the one that results in the smallest objective function
  value. This last strategy is called a line search."
- Confidence: high (ε restored; the HTML text layer drops it).

**F2.2 Step size in one dimension: too small crawls, between 1× and 2× the ideal zigzags but settles, above 2×
diverges.** LeCun, Bottou, Orr & Müller, "Efficient BackProp", in *Neural Networks: Tricks of the Trade*,
LNCS 1524 (Springer 1998), pp. 9–50, DOI [10.1007/3-540-49430-8_2](https://doi.org/10.1007/3-540-49430-8_2)
(Crossref confirms title, authors, pages). Open preprint: http://yann.lecun.com/exdb/publis/pdf/lecun-98b.pdf,
§5.1 "A Little Theory" and Fig. 6 (checked against the rendered page).
- Quote: "In one dimension, it is easy to define the optimal learning rate, η_opt, as being the learning rate
  that will move the weight to the minimum, W_min, in precisely one step (see Figure 6(i)b). If η is smaller
  than η_opt then the stepsize will be smaller and convergence will take multiple timesteps. If η is between
  η_opt and 2η_opt then the weight will oscillate around W_min but will eventually converge (Figure 6(i)c). If
  η is more than twice the size of η_opt (Figure 6(i)d) then the stepsize is so large that the weight ends up
  farther from W_min than before. Divergence results."
- For a quadratic, η_opt = (d²E/dW²)⁻¹ (their eq. 24), and "the largest learning rate that can be used
  without causing divergence is ... η_max = 2η_opt" (eq. 26). In words: ideal step = 1/curvature; the
  danger line = 2/curvature.
- Confidence: high. Fig. 6 is a ready model for the toy's four panels (η < η_opt, = η_opt, > η_opt, > 2η_opt).

**F2.3 Many directions: the steepest direction sets the speed limit.** LeCun et al. 1998, §5.1, eqs. 37–39
(rendered page checked).
- Quote: "Note that I − ηΛ is diagonal with diagonal components 1 − ηλᵢ. This equation will converge if
  |1 − ηλᵢ| < 1, i.e. η < 2/λᵢ for all i. If constrained to have a single scalar learning rate for all weights
  then we must require η < 2/λ_max (38) in order to avoid divergence, where λ_max is the largest eigenvalue of
  H. For fastest convergence we have η_opt = 1/λ_max. (39) If λ_min is a lot smaller than λ_max then
  convergence will be very slow along the λ_min direction. In fact, convergence time is proportional to the
  condition number λ_max/λ_min so that it is desirable to have as small an eigenvalue spread as possible."
- What the eigenvalues mean, same section: "In two dimensions, the lines of constant E for a quadratic cost
  are oval in shape ... The eigenvectors of H point in the directions of the major and minor axes. The
  eigenvalues measure the steepness of E along the corresponding eigendirection." And for a linear
  least-squares unit (LMS), "The Hessian in this case turns out the be the same as the covariance matrix of
  the inputs" [sic, "the be"].
- Their worked example: eigenvalues 0.84 and 0.036, so "the learning rate (see Eq. 38) η_max = 2/λ_max =
  2/.84 = 2.38 will cause divergences as is evident for η = 2.5."
- Confidence: high.

**F2.4 The best single step for a perfect bowl, and how fast it can go.** Gabriel Goh, "Why Momentum Really
Works", *Distill* 2(4), 4 April 2017, DOI [10.23915/distill.00006](https://doi.org/10.23915/distill.00006)
(Crossref confirmed), https://distill.pub/2017/momentum/ (free, CC-BY 2.0). Goh numbers eigenvalues from
smallest λ₁ to largest λₙ.
- Quote (convergence range): "In order to converge, each |1−αλᵢ| must be strictly less than 1. All workable
  step-sizes, therefore, fall in the interval 0 < αλᵢ < 2."
- Quote (optimum): "This overall rate is minimized when the rates for λ₁ and λₙ are the same ... optimal α =
  argmin_α rate(α) = 2/(λ₁+λₙ); optimal rate = min_α rate(α) = (λₙ/λ₁ − 1)/(λₙ/λ₁ + 1)". Then: "this ratio
  appears often enough that we give it a name, and a symbol — the condition number. condition number := κ :=
  λₙ/λ₁ ... A ratio of κ = 1 is ideal, giving convergence in one step ... the larger the ratio, the slower
  gradient descent will be."
- So: gradient descent on a quadratic bowl converges iff 0 < η < 2/λ_max; the best fixed step is
  2/(λ_min + λ_max); the error shrinks by a factor (κ − 1)/(κ + 1) per step at that step.
- Confidence: high (Goh is a peer-reviewed Distill article; the result is textbook-standard).
- **Note on two "optimal" rates.** LeCun's η_opt = 1/λ_max (F2.3) and Goh's 2/(λ_min+λ_max) are different
  things. 1/λ_max kills the steepest direction in one step and is a safe rule of thumb; 2/(λ_min+λ_max) is the
  single step that makes the slowest direction as fast as possible, so it wins over many steps. For κ = 1 they
  coincide. A page should not call either "the" optimal rate without saying which sense. (My analysis of the
  two quoted results.)

**F2.5 Ill-conditioning in words (for toy 2.6's "long thin valley").** Goodfellow et al. 2016, §4.3.1, p. 87.
- Quote: "The condition number of the Hessian at this point measures how much the second derivatives differ
  from each other. When the Hessian has a poor condition number, gradient descent performs poorly. This is
  because in one direction, the derivative increases rapidly, while in another direction, it increases
  slowly. ... Poor condition number also makes choosing a good step size difficult. The step size must be
  small enough to avoid overshooting the minimum and going uphill in directions with strong positive
  curvature. This usually means that the step size is too small to make significant progress in other
  directions with less curvature."
- Also p. 86: "In the worst case, when g aligns with the eigenvector of H corresponding to the maximal
  eigenvalue λ_max, then this optimal step size is given by 1/λ_max. To the extent that the function we
  minimize can be approximated well by a quadratic function, the eigenvalues of the Hessian thus determine
  the scale of the learning rate."
- §8.2.1 "Ill-Conditioning", p. 279: "Some challenges arise even when optimizing convex functions. Of these,
  the most prominent is ill-conditioning of the Hessian matrix H."
- Confidence: high.

**F2.6 Gradient descent finds the best answer only when the landscape is a single bowl.** Goodfellow et al.
2016, §4.3, p. 82.
- Quote: "It is also possible for there to be local minima that are not globally optimal. In the context of
  deep learning, we optimize functions that may have many local minima that are not optimal and many saddle
  points surrounded by very flat regions. ... We therefore usually settle for finding a value of f that is very
  low but not necessarily minimal in any formal sense."
- LeCun et al. 1998, §4 (opening): "There is no formula to guarantee that (1) the network will converge to a
  good solution, (2) convergence is swift, or (3) convergence even occurs at all."
- For our toys this is the good case: a straight-line least-squares fit has a quadratic loss, one bowl, one
  bottom. Widrow (2005, see F5.3) describes exactly this: "the mean squared error was a quadratic function of
  the weights ... The optimal operating point was at the bottom of the paraboloidal bowl."
- Confidence: high.

---

## 3. Cauchy 1847: where gradient descent starts

**F3.1 Citation and where to read it.** Augustin Cauchy, "Méthode générale pour la résolution des systèmes
d'équations simultanées", *Comptes rendus hebdomadaires des séances de l'Académie des sciences* 25 (1847,
2nd semester, No. 16): 536–538. Session of 18 October 1847 (per Lemaréchal 2012). Reprinted in Cauchy,
*Œuvres complètes*, série 1, tome 10, pp. 399–402 (per the Pulskamp translation header "OC I, 10 (383),
399–402").
- Read in: Internet Archive scan of CR vol. 25 (July–Dec 1847), https://archive.org/details/comptesrendusheb25acad
  (metadata: "date: 1847 (July - Dec.)", "volume: 25"); I read the OCR full text
  (https://archive.org/download/comptesrendusheb25acad/comptesrendusheb25acad_djvu.txt), where the note runs
  from printed page 536 to 538 with the footer "C. R., 1847, 2me Semestre. (T. XXV, N° 16.)".
- English translation: Richard J. Pulskamp (Xavier University), 19 May 2021,
  https://gtfp.cs.rhul.ac.uk/pulskamp/Cauchy/Orbits/1847%20CR%20536%28383%29.pdf (read in full).
- **Gallica (BnF):** I could not reach Gallica (Cloudflare block for automated clients, and 403 to the fetch
  tool). A Gallica ark I recalled for this volume is **not verified** and must not be printed. Use the
  Internet Archive link, or have a human look up CR t. 25 on Gallica.
- Confidence: high for the citation and text; Gallica URL unverified.

**F3.2 What he proposed.** Minimize a never-negative function u by stepping against its partial derivatives.
French from the CR scan (obvious OCR slips corrected, e.g. "m" for u), my translation:
- « Pour trouver les valeurs de x, y, z, ..., qui vérifieront l'équation u = 0, il suffira de faire décroître
  indéfiniment la fonction u, jusqu'à ce qu'elle s'évanouisse. » — "To find the values of x, y, z, ... that
  satisfy the equation u = 0, it will suffice to make the function u decrease indefinitely, until it vanishes."
- « Concevons maintenant que, θ étant une quantité positive, on prenne α = −θX, β = −θY, γ = −θZ, ... » —
  "Now suppose that, θ being a positive quantity, we take α = −θX, β = −θY, γ = −θZ, ..." where X, Y, Z are the
  partial derivatives of u (« les valeurs correspondantes de D_x u, D_y u, D_z u ») and α, β, γ are the small
  changes to x, y, z. That is the gradient step, with θ playing the part of the learning rate.
- For several equations u = 0, v = 0, w = 0, ... he minimizes their sum of squares: « il suffira de substituer
  au système (7) l'équation unique u² + v² + w² + ... = 0 ». Lemaréchal: "Here we have an additional proposal:
  least squares".
- Confidence: high.

**F3.3 How he chose the step size θ.** Not a fixed learning rate. He gave three options:
- (a) go to the lowest point along the line, or (b) just take θ small enough: « Il suffira donc, ou de résoudre
  cette dernière équation [D_θ Θ = 0], ou du moins d'attribuer à θ une valeur suffisamment petite, pour obtenir
  une nouvelle valeur de u inférieure à u. » — "It will therefore suffice either to solve this last equation,
  or at least to give θ a sufficiently small value, to obtain a new value of u smaller than u."
- (c) when u is already very small, set θ = u / (X² + Y² + Z² + ...) (his eq. 6), from setting the linear
  prediction u − θ(X² + Y² + ...) to zero.
- Lemaréchal's reading: "One iteration of the gradient method is thus stated, with two variants: (2)
  (Armijo-type line-search) or (3) (steepest descent). A third variant, valid when u is already small, is
  defined by equating (1) to 0".
- And once close, switch methods: « obtenir de nouvelles approximations très-rapides à l'aide de la méthode
  linéaire ou newtonienne » — "obtain new, very rapid approximations by the linear or Newtonian method".
- Confidence: high.

**F3.4 What it was for: orbits of heavenly bodies.** Last paragraph of the note:
- « On peut tirer des principes ici exposés un parti très-avantageux pour la détermination de l'orbite d'un
  astre, en les appliquant non plus aux équations différentielles, mais aux équations finies qui représentent
  le mouvement de cet astre, et en prenant pour inconnues les éléments mêmes de l'orbite. Alors les inconnues
  sont au nombre de six. » — "The principles set out here can be put to very advantageous use in determining
  the orbit of a heavenly body, by applying them no longer to the differential equations but to the finite
  equations that represent its motion, taking as unknowns the elements of the orbit themselves. The unknowns
  are then six in number." He adds that the number of equations grows with the number of observations, and
  that observed longitudes and latitudes « sont toujours plus exactes que leurs dérivées relatives au temps ».
- Lemaréchal 2012: "Cauchy is motivated by astronomic calculations which, as everybody knows, are normally
  very voluminous. To compute the orbit of a heavenly body, he wants to solve not the differential equations,
  but the [algebraic] equations representing the motion of this body, taking as unknowns the elements of the
  orbit themselves."
- Also the stated reason a general method is needed: elimination (reducing many equations to one) often
  « ne peut s'effectuer en aucune manière » (cannot be done at all), and the resulting equation is « généralement
  très-compliquée ».
- Confidence: high. Note « astre » means any celestial body (Lemaréchal: "heavenly body"); Pulskamp renders
  it "star". The CR volume's neighbouring Cauchy notes are on planets and comets. Safe copy: "the orbit of a
  planet or comet" is a reasonable gloss; "heavenly body" is the safest.

**F3.5 What he did not do.** Claude Lemaréchal, "Cauchy and the Gradient Method", *Documenta Mathematica*,
Extra Volume ISMP "Optimization Stories" (2012) 251–254, DOI [10.4171/dms/6/27](https://doi.org/10.4171/dms/6/27)
(Crossref confirmed). Free PDF via EMS Press: https://ems.press/content/book-chapter-files/27368?nt=1 (read in full).
- No proof of convergence: "Convergence is just sloppily mentioned". Cauchy wrote only that one would find
  « des valeurs de u de plus en plus petites, qui convergeront vers une valeur minimum de u ».
- Lemaréchal: "According to his last words, Cauchy does not seem to believe that the method always finds a
  solution; yet, he also seems to hope it ... Anyway a simple picture reveals that the least-squares function
  in (4) may display positive local minima, playing the role of 'parasitic' solutions."
- The promised follow-up never came: "However, the 'paper to follow' does not seem to exist. Let us bet that
  he has underestimated the difficulty and eventually not been able to crack this tough nut. In fact, we are
  now aware that some form of uniformity is required from the objective's continuity — not mentioning the
  choice of a 'small enough' θ, which is also delicate."
- Also: "Observe also that Cauchy cares about continuity but not differentiability".
- Confidence: high.

**F3.6 Hadamard and Curry.**
- **Lemaréchal 2012 does not mention Hadamard.** The claim that Jacques Hadamard independently proposed a
  similar method in his 1908 memoir on clamped elastic plates (Mémoires présentés par divers savants étrangers
  à l'Académie des sciences 33, no. 4) is repeated online (e.g. Wikipedia) but I did not read the memoir or a
  scholarly source that confirms it. Unverified; do not print.
- Name clash to avoid: "Hadamard's method of descent" is a technique for partial differential equations, not
  an optimization method.
- Haskell B. Curry, "The method of steepest descent for non-linear minimization problems", *Quarterly of
  Applied Mathematics* 2(3): 258–261, October 1944, DOI [10.1090/qam/10667](https://doi.org/10.1090/qam/10667).
  Bibliographic record confirmed via Crossref; the AMS site blocked automated access and I did not read the
  paper. What it proved is unverified.

---

## 4. Robbins & Monro 1951: the noisy-step idea (toy 2.4)

**F4.1 Citation.** Herbert Robbins and Sutton Monro, "A Stochastic Approximation Method", *The Annals of
Mathematical Statistics* 22(3): 400–407, September 1951, DOI [10.1214/aoms/1177729586](https://doi.org/10.1214/aoms/1177729586)
(Crossref confirmed). Project Euclid blocked automated download; I read a JSTOR scan hosted at
https://www.columbia.edu/~ww2040/8100F16/RM51.pdf (pp. 400–405 read as page images). Byline: "University of
North Carolina"; footnote: "This work was supported in part by the Office of Naval Research."
- Confidence: high.

**F4.2 The problem they solved: find a setting from noisy measurements.** Summary, p. 400.
- Quote: "Let M(x) denote the expected value at level x of the response to a certain experiment. M(x) is
  assumed to be a monotone function of x but is unknown to the experimenter, and it is desired to find the
  solution x = θ of the equation M(x) = α, where α is a given constant. We give a method for making successive
  experiments at levels x₁, x₂, ··· in such a way that xₙ will tend to θ in probability."
- The update, p. 401, eq. (7): xₙ₊₁ − xₙ = aₙ(α − yₙ), where yₙ is the noisy response observed at xₙ.
- Their motivating example (§4, p. 405): estimating a quantile from yes/no data, "as sometimes happens in
  practice (bioassay, sensitivity data), we are not allowed to know the values of zₙ themselves", only
  "response" or "nonresponse". (A bridge for pharmacy and nursing students: dose-finding from yes/no outcomes.)
- Modesty clause, p. 401: "No claim is made that the procedure to be described has any optimum properties
  (i.e. that it is 'efficient') but the results indicate at least that the subject of stochastic approximation
  is likely to be useful and is worthy of further study."
- Confidence: high.

**F4.3 The step-size conditions, as they actually wrote them.**
- p. 401, eq. (6): "Let {aₙ} be a fixed sequence of positive constants such that 0 < Σ aₙ² = A < ∞."
- p. 403, eq. (26): Σ_{n=2}^∞ aₙ / (a₁ + ··· + aₙ₋₁) = ∞, and "It follows from (26) that (27) Σ aₙ = ∞".
- p. 404: "The hypotheses (6) and (26) concerning {aₙ} are satisfied by the sequence aₙ = 1/n, since
  Σ 1/n² = π²/6" ... "We shall call any sequence {aₙ} which satisfies (6) and (26), whether or not it is of the
  form (30), a sequence of type 1/n." Form (30) is c′/n ≤ aₙ ≤ c″/n.
- What they proved: the mean squared error bₙ = E(xₙ − θ)² goes to 0 (Theorems 1 and 2), which implies
  convergence in probability.
- Confidence: high.
- **Commonly misstated:** (1) "Robbins and Monro invented SGD for neural networks." Their paper is about
  root-finding for an unknown regression function from noisy experiments. There is no loss function, no neural
  network, and the word "gradient" does not appear (OCR search of the scan, plus reading pp. 400–405). SGD
  inherits their idea when the noisy quantity is a gradient. (2) The tidy pair "Σaₙ = ∞, Σaₙ² < ∞" is how later
  texts state it (Goodfellow eqs. 8.12–8.13 call it "A sufficient condition to guarantee convergence of SGD");
  in the 1951 paper Σaₙ = ∞ is derived from their condition (26).

---

## 5. Widrow & Hoff: LMS and the ADALINE (history drawer)

**F5.1 The 1960 paper.** Bernard Widrow and Marcian E. Hoff, "Adaptive switching circuits", *IRE WESCON
Convention Record*, Part 4, 1960, pp. 96–104. Scan from Widrow's Stanford page:
https://isl.stanford.edu/~widrow/papers/c1960adaptiveswitching.pdf (pp. 96–99 read as page images). No DOI
found (conference record). Footnotes: Widrow, "Department of Electrical Engineering, Stanford University";
Hoff, "Doctoral student in the Department of Electrical Engineering, Stanford University."
- The machine, p. 97: "An adaptive pattern classification machine (called 'Adaline', for adaptive linear) has
  been constructed for the purpose of illustrating adaptive behavior and artificial learning. A photograph of
  this machine, which is about the size of a lunch pail, is shown in Fig. 2." Patterns are set "by setting the
  toggle switches in the 4x4 input switch array".
- Steepest descent and one example at a time, p. 99: "The method of searching that has proven most useful is
  the method of steepest descent. Vector adjustment changes are made in the direction of the gradient." And:
  "The method of adaption that has been used requires an extremely small sample size per iteration cycle,
  namely one pattern. One-pattern-at-a-time adaption has the advantages that derivatives are very easy to
  measure and that no storage is required within the adaptive machinery except for the gain values (which
  contain the past experience of the neuron)."
- The trick, p. 99: the derivatives of the single-pattern squared error "are simply related to the measured
  error, and suggest that the derivatives could be measured without squaring and averaging and without actual
  differentiation." Their eq. (13): ∂ε²(k)/∂a_j = −2 s_j(k) ε(k) [error times input].
- Not the perceptron rule, p. 98: "The error signal measured and used in adaption of the neuron of Fig. 1 is
  the difference between the desired output and the sum before quantization."
- Step size and noise in 1960, p. 98: for the parabola y = a(x − b)² + c, "The iterative process is stable when
  −1/a<k<0, and transients decay completely in one step when k = −1/2a." Since the curvature is 2a, that is the
  same rule as F2.2: one-step at 1/curvature, unstable beyond 2/curvature. Also: "'Noise' in the measurements
  of the mean square error surface due to small sample size causes noisy derivative measurements."
- Confidence: high. (Do not quote the p. 99 sentence "stable when the proportionality constant k ... is less
  than the reciprocal of the second partial derivative": its reference quantity is ambiguous next to eq. 5.)

**F5.2 Widrow's own retelling.** Bernard Widrow, "Thinking about thinking: the discovery of the LMS
algorithm", *IEEE Signal Processing Magazine* 22(1): 100–102, 106, January 2005 (DSP History column),
DOI [10.1109/MSP.2005.1407720](https://doi.org/10.1109/MSP.2005.1407720) (Crossref confirmed: vol. 22,
issue 1, pp. 100–106). Read in full from https://isl.stanford.edu/~widrow/papers/j2005thinkingabout.pdf.
Story details, each with his words (all first-person recollection, 45+ years later):
- Dartmouth, 1956: "It was the summer of 1956. I was at the Massachusetts Institute of Technology (MIT) and
  had just finished my doctoral thesis on the theory of quantization noise". A colleague, Ken Shoulders, told
  him about "an ongoing seminar that summer at Dartmouth College on the subject of artificial intelligence
  (AI)". "We joined the seminar for one week". Then: "I spent the next six months thinking about thinking."
- The bowl: "I was able to analyze the linear combiner and to show that the mean squared error was a quadratic
  function of the weights. If there were only two weights, w1 and w2, the mean squared error could be pictured
  as a paraboloid. ... The optimal operating point was at the bottom of the paraboloidal bowl, and this was the
  Wiener solution." "To find the bottom of the bowl, I used the method of steepest descent (i.e., following the
  gradient with a series of steps)." Worked out "and verified by simulation in 1957–1958."
- Who Hoff was: in autumn 1959 John Linvill called "about one of his student advisees, Marcian E. ('Ted'')
  Hoff, Jr. Ted was a very bright fellow who was looking for a subject for Ph.D. research."
- When and where: "I met Ted for the first time on a Friday afternoon in the fall of 1959. I was at my office
  blackboard explaining adaptive filters and the trainable neural element."
- The idea: "a new idea 'popped up'' about differentiating the expression for the error to find the gradient.
  ... The new idea used the square of a single value of error in place of the mean squared error."
- How long it took: "Prof. Gene Franklin had an analog computer that occupied a rather large room directly
  across the hall from my office. Ted was able to program its plugboard to implement the algorithm. Within a
  half hour after the discovery of LMS, it was up and running and we had an adaptive neuron being trained to do
  simple pattern classification tasks."
- The weekend build: "It was late Friday afternoon, and the Electronics Research Lab stockroom was already
  closed for the weekend." "The next day, we went to Zack Electronics in downtown Palo Alto and bought the
  parts. By late Sunday afternoon, the single neuron was fabricated and working." "We gave it the name ADALINE
  for 'adaptive linear neuron.'" "The input signals were obtained from a set of switches mounted in a 4 × 4
  array. Each input pixel was +1 or −1." Training: "Within two or three iterations through those training
  patterns, the correct responses were learned."
- The name LMS came later: "A year or so later, another one of my Ph.D. students, James S. Koford, gave it the
  name LMS algorithm for 'least mean square,' and the name stuck."
- His 2005 verdict (quote as his view): "Today, 45 years after its discovery, the LMS algorithm is still the
  world's simplest and most widely used learning algorithm."
- Confidence: high that he wrote these; they are memoir, so present as "Widrow later recalled".
- Small differences between the two accounts: the 1960 paper glosses Adaline as "adaptive linear"; the 2005
  piece says "adaptive linear neuron". The 1960 experiments used letters T, G and F (Figs. 4–5); the 2005
  story mentions X, T, C and J patterns. Quote each from its own source.

**F5.3 Hoff afterwards (for a one-line "where are they now").** Computer History Museum Fellow page,
https://www.computerhistory.org/fellowawards/hall/marcian-hoff/: 2009 Fellow "for his work as part of the team
that developed the Intel 4004, the world's first commercial microprocessor"; "an MS (1959) and PhD (1962) from
Stanford University"; "Hoff joined Intel in 1968"; with Stan Mazor he "defined the instruction set and
architectural specifications of the new chip".
- Confidence: high (museum's own page, read via fetch tool). Say "part of the team" or "architect", not "the
  inventor of the microprocessor".

---

## 6. Mini-batches, noise and learning-rate decay (toy 2.4)

**F6.1 A random mini-batch gives an unbiased estimate of the full gradient.** Goodfellow et al. 2016, §8.3.1,
p. 290: "it is possible to obtain an unbiased estimate of the gradient by taking the average gradient on a
minibatch of m examples drawn i.i.d from the data-generating distribution." And §8.1.3, p. 277: "It is also
crucial that the minibatches be selected randomly. Computing an unbiased estimate of the expected gradient
from a set of samples requires that those samples be independent." Free: https://www.deeplearningbook.org/contents/optimization.html
- Confidence: high.

**F6.2 The noise falls like 1/√B, so bigger batches have diminishing returns.** Goodfellow et al. 2016,
§8.1.3, p. 275.
- Quote: "Recall that the standard error of the mean (equation 5.46) estimated from n samples is given by
  σ/√n, where σ is the true standard deviation of the value of the samples. The denominator of √n shows that
  there are less than linear returns to using more examples to estimate the gradient. Compare two hypothetical
  estimates of the gradient, one based on 100 examples and another based on 10,000 examples. The latter
  requires 100 times more computation than the former but reduces the standard error of the mean only by a
  factor of 10."
- Same section, p. 276: "Small batches can offer a regularizing effect (Wilson and Martinez, 2003), perhaps due
  to the noise they add to the learning process. ... Training with such a small batch size might require a small
  learning rate to maintain stability because of the high variance in the estimate of the gradient."
- Confidence: high.
- **Toy note (my note, standard sampling theory, not from Goodfellow):** σ/√B is for independent draws. In a
  toy that draws B kittens *without replacement* from a litter of N, the noise shrinks faster than 1/√B near
  B = N and is exactly zero at B = N (the full batch). The slider's last notch should show a perfectly smooth
  walk.

**F6.3 Terminology: "batch", "stochastic", "mini-batch".** Goodfellow et al. 2016, §8.1.3, pp. 275–276.
- Quote: "Optimization algorithms that use the entire training set are called batch or deterministic gradient
  methods ... This terminology can be somewhat confusing because the word 'batch' is also often used to describe
  the minibatch used by minibatch stochastic gradient descent. Typically the term 'batch gradient descent'
  implies the use of the full training set, while the use of the term 'batch' to describe a group of examples
  does not. For example, it is common to use the term 'batch size' to describe the size of a minibatch.
  Optimization algorithms that use only a single example at a time are sometimes called stochastic and
  sometimes online methods. ... Most algorithms used for deep learning fall somewhere in between, using more
  than one but fewer than all the training examples. These were traditionally called minibatch or minibatch
  stochastic methods, and it is now common to call them simply stochastic methods."
- Aggarwal's split (F1.2, his slides): SGD = one point; mini-batch SGD = a batch of instances.
- Confidence: high.

**F6.4 Why the rate must come down with noisy steps, and why full-batch descent does not need it.** Goodfellow
et al. 2016, §8.3.1, pp. 290–291.
- Quote: "In practice, it is necessary to gradually decrease the learning rate over time ... This is because the
  SGD gradient estimator introduces a source of noise (the random sampling of m training examples) that does not
  vanish even when we arrive at a minimum. By comparison, the true gradient of the total cost function becomes
  small and then 0 when we approach and reach a minimum using batch gradient descent, so batch gradient descent
  can use a fixed learning rate. A sufficient condition to guarantee convergence of SGD is that Σ_{k=1}^∞ ε_k = ∞,
  and (8.12) Σ_{k=1}^∞ ε_k² < ∞. (8.13)"
- A practical schedule from the same page: "it is common to decay the learning rate linearly until iteration
  τ: ε_k = (1 − α)ε₀ + αε_τ (8.14) with α = k/τ. After iteration τ, it is common to leave ε constant." And:
  "This is more of an art than a science, and most guidance on this subject should be regarded with some
  skepticism."
- Confidence: high.

**F6.5 LeCun on the same trade-off (with the jitter-size claim).** LeCun et al. 1998, §4.1 "Stochastic versus
Batch learning" (rendered page checked).
- Quote: "This noise, which is so critical for finding better local minima also prevents full convergence to
  the minimum. Instead of converging to the exact minimum, the convergence stalls out due to the weight
  fluctuations. The size of the fluctuations depend on the degree of noise of the stochastic updates. The
  variance of the fluctuations around the local minimum is proportional to the learning rate η [28, 27, 6]. So in
  order to reduce the fluctuations we can either decrease (anneal) the learning rate or have an adaptive batch
  size. In theory [13, 30, 36, 35] it is shown that the optimal annealing schedule of the learning rate is of the
  form η ∼ c/t, (12) where t is the number of patterns presented and c is a constant. In practice, this may be
  too fast".
- Why one-at-a-time can be faster: "Consider the simple case where a training set of size 1000 is
  inadvertently composed of 10 identical copies of a set with 100 samples. Averaging the gradient over all 1000
  patterns gives the exact same result as computing the gradient based on just the first 100. Thus, batch
  gradient descent is wasteful because it recomputes the same quantity 10 times before one parameter update."
- Also: "Another method to remove noise is to use 'mini-batches', that is, start with a small batch size and
  increase the size as training proceeds."
- Confidence: high. (Note LeCun's "mini-batches" here means growing the batch, a 1998 usage.)

---

## 7. Feature preprocessing squashes the valley (toy 2.6)

**F7.1 The advice: centre, scale, decorrelate.** LeCun et al. 1998, §4.3 "Normalizing the Inputs".
- Quote: "Convergence is usually faster if the average of each input variable over the training set is close
  to zero. To see this, consider the extreme case where all the inputs are positive. ... When all of the
  components of an input vector are positive, all of the updates of weights that feed into a node will be the
  same sign ... As a result, these weights can only all decrease or all increase together for a given input
  pattern. Thus, if a weight vector must change direction it can only do so by zigzagging which is inefficient
  and thus very slow."
- "Convergence is faster not only if the inputs are shifted as described above but also if they are scaled so
  that all have about the same covariance". The boxed rule: "1. The average of each input variable over the
  training set should be close to zero. 2. Scale input variables so that their covariances are about the same.
  3. Input variables should be uncorrelated if possible."
- Confidence: high. Directly relevant: kitten ages 4–12 weeks are all positive, the exact case LeCun describes.

**F7.2 The explanation: a long thin valley is a big eigenvalue spread.** LeCun et al. 1998, §5.3 "Input
Transformations and Error Surface Transformations".
- Quote: "Subtract the means from the input variables. The reason for the above trick is that a nonzero mean in
  the input variables creates a very large eigenvalue. This means the condition number will be large, i.e. the
  cost surface will be steep in some directions and shallow in others so that convergence will be very slow.
  The solution is to simply preprocess the inputs by subtracting their means."
- "Normalize the variances of the input variables. If the input variables are correlated, this will not make the
  error surface spherical, but it will possibly reduce its eccentricity."
- "Decorrelate the input variables. Now suppose that the input variables of a neuron have been decorrelated,
  the Hessian for this neuron is then diagonal and its eigenvalues point along the coordinate axes."
- Confidence: high.

**F7.3 Scaling changes the walk, not the best line (unregularized least squares with an intercept).**
James, Witten, Hastie & Tibshirani, *An Introduction to Statistical Learning* (Springer 2013, corrected 8th
printing 2017), §6.2.1, p. 217, DOI [10.1007/978-1-4614-7138-7](https://doi.org/10.1007/978-1-4614-7138-7);
free PDF from statlearning.com (read the 1st-ed PDF).
- Quote: "The standard least squares coefficient estimates discussed in Chapter 3 are scale equivariant:
  multiplying Xⱼ by a constant c simply leads to a scaling of the least squares coefficient estimates by a factor
  of 1/c. In other words, regardless of how the jth predictor is scaled, Xⱼβ̂ⱼ will remain the same. In contrast,
  the ridge regression coefficient estimates can change substantially when multiplying a given predictor by a
  constant."
- Centering, by algebra (computed): if age′ = (age − m)/s and the fitted line is weight = a′ + b′·age′, then
  weight = (a′ − b′m/s) + (b′/s)·age, the same line on the original axes. I checked numerically on a synthetic
  litter: identical predictions before and after standardizing.
- Confidence: high for the quote; the centering step is algebra.
- Caveat for copy: this holds for plain least squares *with* an intercept. With a penalty (ridge, weight
  decay) or with no intercept, centering and scaling can change the answer.

**F7.4 The kitten toy's own valley, in numbers (computed).** Features [1, age] with weekly weigh-ins at ages
4, 5, ..., 12 weeks (9 points), mean-squared-error loss. The Hessian is proportional to XᵀX/n (the target,
grams or kilograms, does not enter).
- Raw age: H ∝ [[1, 8], [8, 70.67]], eigenvalues ≈ 0.093 and 71.57, **κ ≈ 768**.
- Centred age (age − 8): H ∝ [[1, 0], [0, 6.67]], **κ ≈ 6.7**.
- Standardized age ((age − 8)/2.58): H ∝ identity, **κ = 1** (a perfectly round bowl).
- At the best fixed step (F2.4), error shrinks per step by (κ−1)/(κ+1): 0.9974 raw, 0.739 centred, 0 when
  standardized. To cut the distance to the bottom by 100×: about 1,770 steps raw, about 15 centred, 1 step
  standardized.
- Confidence: computed (numpy, 23 Dec 2026). If the toy uses different ages or adds noise, recompute.
  Centring alone does most of the squashing here because the intercept column and centred age become
  uncorrelated, which is LeCun's "decorrelate" step for free.

---

## 8. Kitten growth: grounding the synthetic litter

**F8.1 Merck Veterinary Manual (professional version).** Sherry Lynn Sanderson, "Feeding Practices in Small
Animals", Merck Veterinary Manual, published (full review) 1 Nov 2023, modified 15 Oct 2024 (page metadata),
https://www.merckvetmanual.com/management-and-nutrition/nutrition-small-animals/feeding-practices-in-small-animals
- Quote: "Normal birth weight of kittens is 90–100 g. The growth rate is exceptionally rapid for the first 3–4
  months, and kittens gain 50–100 g/week. The growth rate begins to plateau at 150–160 days old, and growth is
  usually completed within 200–220 days."
- Also: "The average mature ideal body weight of domestic cats is 3.2 kg (7 lb) for toms and 2.8 kg (6 lb) for
  queens."
- Confidence: high (verbatim, checked in the page HTML).

**F8.2 JFMS review on orphaned kittens.** Susan Little, "Playing Mum: Successful management of orphaned
kittens", *Journal of Feline Medicine and Surgery* 15(3): 201–210 (2013), DOI
[10.1177/1098612X13477542](https://doi.org/10.1177/1098612X13477542), PMC11383068.
- Quote: "The normal birth weight for kittens averages 100 g, but there is considerable variation among pedigree
  breeds (eg, 73 g [Korat] to 116 g or more [Maine Coon])." Table 2: "Birth weight Domestic shorthair/longhair:
  90–110 g".
- Gain before weaning: "The amount of milk replacer fed should be adjusted to achieve normal weight gain (10–15
  g/day). Typically, faster growth rates are seen in kittens fed commercial milk replacer compared with kittens
  receiving queen's milk."
- After weaning: "Post-weaning, kittens should continue to gain about 100 g/week until 5 months of age, although
  male kittens will start to be larger than female kittens."
- Confidence: high (verbatim, checked in the page HTML). Its evidence base, by its own abstract, is "a
  combination of published literature, the author's personal experience and the experience of colleagues."

**F8.3 Growth standard charts (Salt, German and colleagues).** Carina Salt, Alexander J. German, Kristin S.
Henzel & Richard F. Butterwick, "Growth standard charts for monitoring bodyweight in intact domestic shorthair
kittens from the USA", *PLoS ONE* 17(11): e0277531 (2022), DOI
[10.1371/journal.pone.0277531](https://doi.org/10.1371/journal.pone.0277531), PMC9678321 (open access).
- Scope, from the abstract: centile curves "covering the age range 8 to 78 weeks", built from BANFIELD Pet
  Hospital records of healthy client-owned DSH kittens; the first weeks were left out because "data were too
  sparse to model reliably" (Methods). **It does not cover 4–7 weeks.** It gives no table of numbers.
- Medians read off Fig. 1 by pixel measurement (medium confidence, about ±0.1 kg): male ≈ 0.96 kg at 8.5 weeks,
  1.5 kg at 12 weeks; female ≈ 0.95 kg at 8.5 weeks, 1.4 kg at 12 weeks. Implied median gain 8.5→12 weeks ≈ 155
  g/week (male) and 125 g/week (female), slowing after about 16–20 weeks.
- Limits the authors name: owner-supplied birth dates, one US hospital network, intact cats only.
- Confidence: high for the citation and scope; medium for the read-off numbers.

**F8.4 Is growth from 4 to 12 weeks roughly a straight line?** Reasonably, yes, for a teaching model.
- Merck gives a single weekly-gain range for "the first 3–4 months" (F8.1). Little gives 10–15 g/day before
  weaning (= 70–105 g/week, computed) and "about 100 g/week" after (F8.2). Those are near-constant gains, which
  is what a straight line means.
- The Salt chart's median curves are close to straight from 8 to about 16 weeks and bend toward a plateau
  after about 20 weeks (F8.3).
- Confidence: medium (no source states "linear" outright; this is the reading of their numbers).

**F8.5 What the numbers say for our synthetic litter (recommendation, computed from F8.1–F8.3).**
- Line value at age 0 ("birth weight" stand-in): 90–110 g (Merck 90–100 g; Little 90–110 g for DSH).
- Weekly gain: 50–100 g/week (Merck); about 70–105 g/week (Little). The US growth-standard medians run higher
  (about 125–155 g/week from 8 to 12 weeks).
- With 100 g + 80 g/week: about 420 g at 4 weeks, 740 g at 8 weeks, 1.06 kg at 12 weeks. That sits inside the
  Merck-derived range (Merck: 290–500 g at 4 weeks, 490–900 g at 8, 690–1,300 g at 12, computed) and a little
  under the Salt medians at 12 weeks.
- Suggested grounding sentence: "The numbers are made up, but shaped by veterinary references: newborn kittens
  weigh about 90–110 g and gain roughly 50–100 g a week over their first three months."
- **Commonly misstated (intercept):** a line fitted only to weeks 4–12 has an age-0 value, but that is a
  projection, not a measured birth weight. Real kittens do not grow on a straight line through the first
  days. Call it "the line's starting value" or "birth-weight stand-in".

---

## 9. Commonly misstated (collected for the pages)

- **"Gradient descent always finds the best answer."** Only when the landscape has a single bowl (convex), such
  as least squares for a straight line. Deep networks have local minima and saddle points (F2.6).
- **"A bigger learning rate is always faster."** Past 2/λ_max it diverges; between 1/λ_max and 2/λ_max it
  zigzags (F2.2, F2.3). LeCun's "optimal" 1/λ_max and the best fixed step 2/(λ_min+λ_max) are different
  notions of best (F2.4 note).
- **"Feature scaling changes the fitted model."** Not for plain least squares with an intercept: it changes the
  walk, not the best line (F7.3). It can change ridge/weight-decay fits.
- **"Feature scaling always makes the bowl round."** Only if the inputs are also uncorrelated; otherwise it
  reduces the stretch (LeCun: "will not make the error surface spherical, but it will possibly reduce its
  eccentricity", F7.2). With one input plus an intercept, centring and scaling do give a round bowl (F7.4).
- **"SGD means one example at a time."** Historically yes; today "SGD" usually means mini-batch SGD (Goodfellow,
  F6.3). Aggarwal keeps the two names apart (F1.2). Say which one the toy shows.
- **"Learning-rate decay is always needed."** Not for full-batch gradient descent on a smooth bowl with a small
  enough fixed step: "batch gradient descent can use a fixed learning rate" (F6.4). It is needed to make noisy
  (mini-batch) steps settle.
- **"Bigger batches remove the noise proportionally."** Noise falls like 1/√B, so 100× the batch buys only 10×
  less noise (F6.2); sampling without replacement reaches zero noise at the full batch (F6.2 toy note).
- **"Cauchy invented the learning rate / proved gradient descent converges."** He chose the step by line search,
  "small enough", or a Newton-like formula, and he did not prove convergence (F3.3, F3.5). It was for solving
  equations in orbit computations, not for learning (F3.4).
- **"Hadamard's method of descent" = gradient descent.** Different thing (PDEs). The Hadamard 1908
  rediscovery claim is unverified (F3.6).
- **"Robbins and Monro invented SGD for neural networks."** Root-finding from noisy experiments, 1951, no
  gradient, no networks (F4.3). Their literal step conditions differ from the tidy textbook pair (F4.3).
- **"LMS is the perceptron rule."** LMS uses the error before the output is thresholded ("the sum before
  quantization", F5.1); the perceptron uses the thresholded output.
- **"Ted Hoff invented the microprocessor (alone)."** He was part of the Intel 4004 team (CHM, F5.3).
- **The blindfolded hiker in fog.** I found no originator. Goh (2017) calls the picture common: "It is common to
  think of gradient descent as a man walking down a hill". Use it as our own image, unattributed.
- **Kitten "birth weight" from the fitted line** is a projection (F8.5).

---

## 10. Unverified or low-confidence (a page will not state these)

1. **Gallica URL for CR t. 25 (1847).** Gallica blocked automated access. Use the Internet Archive item
   (comptesrendusheb25acad) or have a human fetch the Gallica ark.
2. **Hadamard (1907/1908) as an independent rediscoverer of the gradient method.** Not in Lemaréchal 2012; the
   1908 memoir not read; only Wikipedia-level sources found.
3. **What Curry (1944) proved.** Record verified; paper not read (AMS bot check).
4. **The 2nd-ed wording of Aggarwal §2.6.1, §2.6.2, §2.7.2.** Paywalled. His 1st-ed slides are quoted instead
   (F1.2); assume close, not identical.
5. **Exact page numbers of LeCun et al. inside LNCS 1524.** I read the open preprint; I cite sections (§4.1,
   §4.3, §5.1, §5.3) and equation numbers, not published pages.
6. **Salt et al. median weights** are read off a chart (±0.1 kg), not tabulated by the authors (F8.3).
7. **"Linear growth 4–12 weeks"** is my reading of near-constant weekly-gain figures, not a sentence in any
   source (F8.4). Weaning age was not checked.
8. **Kiefer & Wolfowitz (1952)**, the stochastic version for finding a *maximum* (closer to optimization than
   Robbins–Monro), not checked. A lead for a future history drawer.
9. **ADALINE as "ADAptive LInear Element"** (a later expansion often seen): not checked; the two Widrow sources
   I read say "adaptive linear" (1960) and "adaptive linear neuron" (2005).
10. **Origin of the "hiker in the fog" metaphor.** No source found; do not attribute.
11. **Hoff details beyond the CHM page** (birthplace, RPI, later career) were seen only in search snippets,
    except the degrees and Intel 4004 role quoted in F5.3.
