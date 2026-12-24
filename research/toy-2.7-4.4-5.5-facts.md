# Toys 2.7, 4.4 and 5.5 facts packet: initialization and symmetry, dying ReLUs, dropout

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy.*

Every fact below was checked against the source named, on 23 Dec 2026, unless its confidence line says
otherwise. Companion packets: `toy-01-facts.md` (book record F1.1), `toy-1.4-1.5-1.6-facts.md` (section 8,
"Leaky ReLU, PReLU and dying ReLUs": Maas 2013 F8.1, He 2015 PReLU F8.2, Lu et al. 2020 and Goodfellow
§6.3.1 F8.3, library leak defaults F8.4), `toy-1.7-2.1-2.2-facts.md` (the 1986 PDP chapter, F2.7). Those
facts are not repeated here. They're cited as "see toy-1.4-1.5-1.6-facts F8.x".

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
widely repeated, but I could not check it. Those are collected at the end.

**How the quotes were read.** I downloaded each PDF and extracted its text layer. Where the text layer
garbled an equation, a scan or a ligature, I read the rendered page image and quote what is printed. The
confidence line says when. Page numbers are the printed (journal or book) ones unless marked "PDF p.".
For Goodfellow et al. the page numbers come from the page markers in the free web edition
(deeplearningbook.org). Cite the section if the page matters.

---

## A. The companion textbook (Aggarwal, 2nd ed.)

**A1.1 Section map for these three toys (2nd-ed numbering).** Titles and start pages copied from
Springer's free front-matter PDF (Contents, pp. XIII–XVII):
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 . Chapter page ranges from the Crossref
records of the chapter DOIs. (Book record and DOI: toy-01-facts F1.1.)

| Toy | Section | Title as printed | Starts p. |
|---|---|---|---|
| | Ch. 2 | The Backpropagation Algorithm (pp. 29–71, [DOI …_2](https://doi.org/10.1007/978-3-031-29642-0_2)) | 29 |
| 2.7 | 2.7 | Tuning and Preprocessing | 62 |
| 2.7 | 2.7.1 | Tuning Hyperparameters | 63 |
| 2.7 | 2.7.2 | Feature Preprocessing | 64 |
| **2.7** | **2.7.3** | **Initialization** | **66** |
| | Ch. 4 | Deep Learning: Principles and Training Algorithms (pp. 119–163, [DOI …_4](https://doi.org/10.1007/978-3-031-29642-0_4)) | 119 |
| 2.7, 4.4 | 4.3 | Why Is Training Deep Networks Hard? | 122 |
| | 4.3.1 | Geometric Understanding of the Effect of Gradient Ratios | 122 |
| 2.7, 4.4 | 4.3.2 | The Vanishing and Exploding Gradient Problems | 124 |
| | 4.3.3 | Cliffs and Valleys | 126 |
| | 4.3.4 | Convergence Problems with Depth | 127 |
| | 4.3.5 | Local Minima | 127 |
| 4.4 | 4.4 | Depth-Friendly Neural Architectures | 129 |
| 4.4 | 4.4.1 | Activation Function Choice | 129 |
| **4.4** | **4.4.2** | **Dying Neurons and "Brain Damage"** | **130** |
| 4.4 | 4.4.2.1 | Leaky ReLU | 130 |
| 4.4 | 4.4.2.2 | Maxout Networks | 131 |
| | 4.4.3 | Using Skip Connections | 131 |
| 2.7 | 4.5.1 | Importance of Preprocessing and Initialization | 132 |
| | Ch. 5 | Teaching Deep Learners to Generalize (pp. 165–213, [DOI …_5](https://doi.org/10.1007/978-3-031-29642-0_5)) | 165 |
| 5.5 | 5.1 | Introduction | 165 |
| | 5.1.1 | Example: Linear Regression | 166 |
| | 5.1.2 | Example: Polynomial Regression | 167 |
| 5.5 | 5.5 | Ensemble Methods | 182 |
| | 5.5.1 | Bagging and Subsampling | 182 |
| | 5.5.2 | Parametric Model Selection and Averaging | 184 |
| 5.5 | 5.5.3 | Randomized Connection Dropping | 184 |
| **5.5** | **5.5.4** | **Dropout** | **185** |
| | 5.5.5 | Data Perturbation Ensembles | 187 |
| 5.5 | 5.6 | Early Stopping | 188 |
| | 5.6.1 | Understanding Early Stopping from the Variance Perspective | 189 |

- 2.7 has only the three subsections. Section 2.8 starts on p. 67, so 2.7.3 runs about pp. 66–67.
  5.5.4 runs pp. 185–187.
- In the whole contents, "Initialization" names only 2.7.3 and 4.5.1, "Dropout" only 5.5.4, and "Dying"
  only 4.4.2 (I searched the contents text).
- 5.5.3 "Randomized Connection Dropping" sits just before Dropout. It's the book's likely home for dropping
  connections rather than units (compare DropConnect, D6). I have the title only.
- Confidence: high for titles and pages.

**A1.2 The chapter bodies are paywalled.** I read titles and page numbers only. Nothing here says what
2.7.3, 4.4.2 or 5.5.4 argue, which initialization formula 2.7.3 gives, or whether 5.5.4 defines its p as
the keep or the drop probability. Don't guess. Confidence: high (that they're paywalled).

**A1.3 Aggarwal's own lecture slides cover all three topics. They're for the 1st edition (2018).** His book
page, http://www.charuaggarwal.net/neural.htm , says: "These slides are currently only for the first
edition in large part. I will update them over time." I read Chap3slides.pdf and Chap4slides.pdf. Formulas
were read from the rendered slides because the text layer drops the square roots. The section labels on the
slides are **1st-edition numbers**. Don't mix them with A1.1.
- Initialization, slide header "Chapter 3, Section 3.3" (http://www.charuaggarwal.net/Chap3slides.pdf ,
  PDF pp. 40–41): "Symmetry Breaking • Bad idea to initialize weights to the same value. – Results in weights
  being updated in lockstep. – Creates redundant features. • Initializing weights to random values breaks
  symmetry. • Average magnitude of the random variables is important for stability." Next slide: "Each
  weight is initialized from Gaussian distribution with standard deviation √(1/r) (√(2/r) for ReLU)."
  "More sophisticated: Use standard deviation of √(2/(r_in + r_out))." (r is the number of inputs.)
- Dying neurons, slide header "Chapter 3, Section 3.4" (same PDF, p. 56): "A Partial Fix to Vanishing
  Gradients • The ReLU has linear activation for nonnegative values and otherwise sets outputs to 0. • The
  ReLU has a partial derivative of 1 for nonnegative inputs. • However, it can have a partial derivative of
  0 in some cases and never get updated. – Neuron is permanently dead!" On the leaky ReLU slide: "The gains
  with the leaky ReLU are not guaranteed."
- Dropout, slide header "Chapter 4, Section 4.5" (http://www.charuaggarwal.net/Chap4slides.pdf , around
  PDF pp. 31–35): "Basic Dropout Training Procedure • For each training instance do: – Sample each node in
  the network in each layer (except output layer) with probability p. – Keep only edges for which both ends
  are included in network. – Perform forward propagation and backpropagation only on sampled network. • Note
  that weights are shared between different sampled networks." "Second procedure with weight scaling
  inference rule (more common): – Multiply weight of each outgoing edge of a sampled node i with its sampling
  probability pi. – Perform single inference on full network with down-scaled weights." "Typical dropout
  rate (i.e., probability of exclusion) is somewhere between 20% to 50%." "Better to use a larger network
  with Dropout to enable learning of independent representations."
- On these slides, p is an **inclusion** probability while "dropout rate" is the **exclusion** probability.
  That's the same two-way naming as D8 #1.
- Confidence: high that the 1st-ed slides say this. Whether the 2nd-ed text keeps the wording (for example
  "permanently dead") is unverified.

---

## B. Toy 2.7 "Don't Start as Twins": initialization and symmetry

**B1 Rumelhart, Hinton & Williams (1986), PDP chapter 8, p. 330: the symmetry-breaking passage.**
Citation in toy-1.7-2.1-2.2-facts F2.7 (pp. 318–362). Read in the scan
https://cs.uwaterloo.ca/~y328yu/classics/bp.pdf . PDF p. 7 is a two-page spread (pp. 330–331), and the
passage is on the left page under the running head "330 BASIC MECHANISMS". I read the page image, not only
the OCR. Exact text (italics as printed):
> "*Symmetry breaking.* Our learning procedure has one more problem that can be readily overcome and this
> is the problem of symmetry breaking. If all weights start out with equal values and if the solution
> requires that unequal weights be developed, the system can never learn. This is because error is
> propagated back through the weights in proportion to the values of the weights. This means that all
> hidden units connected directly to the output inputs will get identical error signals, and, since the
> weight changes depend on the error signals, the weights from those units to the output units must always
> be the same. The system is starting out at a kind of *local maximum*, which keeps the weights equal, but
> it is a maximum of the error function, so once it escapes it will never return. We counteract this
> problem by starting the system with small random weights. Under these conditions symmetry problems of
> this kind do not arise."
- **Confirmed** word for word: "If all weights start out with equal values and if the solution requires
  that unequal weights be developed, the system can never learn."
- **Corrected:** the chapter does **not** say "unstable equilibrium". Its words are "a kind of *local
  maximum*", "a maximum of the error function, so once it escapes it will never return". Attribute only
  that wording to RHW. (A modern reader might call the point a saddle. That's our gloss, not theirs.)
- "output inputs" is in the printed text (sic). Quote it as is, or cut around it.
- The claim is conditional ("if the solution requires that unequal weights be developed"), and the argument
  as written is about hidden units that feed the same output units.
- Their remedy, in their words: "starting the system with small random weights."
- Confidence: high (page image read).

**B2 Goodfellow, Bengio & Courville (2016), *Deep Learning*, §8.4 "Parameter Initialization Strategies".**
https://www.deeplearningbook.org/contents/optimization.html . §8.4 starts on p. 296.
- Breaking symmetry (pp. 297–298): "Perhaps the only property known with complete certainty is that the
  initial parameters need to “break symmetry” between different units. If two hidden units with the same
  activation function are connected to the same inputs, then these units must have different initial
  parameters. If they have the same initial parameters, then a deterministic learning algorithm applied to
  a deterministic cost and model will constantly update both of these units in the same way. Even if the
  model or training algorithm is capable of using stochasticity to compute different updates for different
  units (for example, if one trains with dropout), it is usually best to initialize each unit to compute a
  different function from all the other units." And: "The goal of having each unit compute a different
  function motivates random initialization of the parameters."
- Random weights, constant biases (p. 298): "Typically, we set the biases for each unit to heuristically
  chosen constants, and initialize only the weights randomly." "We almost always initialize all the weights
  in the model to values drawn randomly from a Gaussian or uniform distribution. The choice of Gaussian or
  uniform distribution does not seem to matter much but has not been exhaustively studied. The scale of the
  initial distribution, however, does have a large effect on both the outcome of the optimization procedure
  and the ability of the network to generalize."
- Scale cuts both ways (p. 298): "Larger initial weights will yield a stronger symmetry-breaking effect,
  helping to avoid redundant units." "Initial weights that are too large may, however, result in exploding
  values during forward propagation or back-propagation." "Large weights may also result in extreme values
  that cause the activation function to saturate, causing complete loss of gradient through saturated
  units."
- Glorot's rule as they state it (p. 299): "One heuristic is to initialize the weights of a fully connected
  layer with m inputs and n outputs by sampling each weight from U(−1/√m, 1/√m), while Glorot and Bengio
  (2010) suggest using the normalized initialization W_{i,j} ∼ U(−√(6/(m+n)), √(6/(m+n))). (8.23) This
  latter heuristic is designed to compromise between the goal of initializing all layers to have the same
  activation variance and the goal of initializing all layers to have the same gradient variance. The
  formula is derived using the assumption that the network consists only of a chain of matrix
  multiplications, with no nonlinearities. Real neural networks obviously violate this assumption, but many
  strategies designed for the linear model perform reasonably well on its nonlinear counterparts."
- Honest limits (p. 300): "Unfortunately, these optimal criteria for initial weights often do not lead to
  optimal performance." "In practice, we usually need to treat the scale of the weights as a hyperparameter
  whose optimal value lies somewhere roughly near but not exactly equal to the theoretical predictions."
- Biases (p. 301): "Setting the biases to zero is compatible with most weight initialization schemes." The
  ReLU exception (pp. 301–302): "For example, we may set the bias of a ReLU hidden unit to 0.1 rather than 0
  to avoid saturating the ReLU at initialization. This approach is not compatible with weight initialization
  schemes that do not expect strong input from the biases though."
- Same book, earlier. §6.2: "For feedforward neural networks, it is important to initialize all weights to
  small random values. The biases may be initialized to zero or to small positive values." §6.3.1: "When
  initializing the parameters of the affine transformation, it can be a good practice to set all elements
  of b to a small positive value, such as 0.1. Doing so makes it very likely that the rectified linear units
  will be initially active for most inputs in the training set and allow the derivatives to pass through."
- Confidence: high for the wording. Medium for the typography of eq. 8.23: the HTML text layer drops the
  radical signs, and the form above is restored. It matches Glorot's eq. 16 (B3).

**B3 Glorot & Bengio (2010).** Glorot, X., & Bengio, Y. (2010). Understanding the difficulty of training
deep feedforward neural networks. *Proceedings of the Thirteenth International Conference on Artificial
Intelligence and Statistics* (AISTATS 2010), PMLR 9:249–256. https://proceedings.mlr.press/v9/glorot10a.html
(record and PDF read; equations read from the rendered pages).
- **Author line:** "Xavier Glorot Yoshua Bengio DIRO, Université de Montréal, Montréal, Québec, Canada".
  So yes, Xavier is his first name. He et al. (B4) trace the label to Caffe: 'This is called "Xavier"
  initialization in [14]', where [14] is Jia et al., "Caffe: Convolutional architecture for fast feature
  embedding", arXiv:1408.5093.
- Activations studied (§2.3, p. 251): "We varied the type of non-linear activation function in the hidden
  layers: the sigmoid 1/(1 + e^−x), the hyperbolic tangent tanh(x), and a newly proposed activation function
  (Bergstra et al., 2009) called the softsign, x/(1 + |x|)." The paper never mentions rectifiers or ReLU (0
  hits for "rectif" or "ReLU" in its text).
- The "commonly used heuristic", eq. (1) (§2.3, p. 251): "We initialized the biases to be 0 and the weights
  W_ij at each layer with the following commonly used heuristic: W_ij ∼ U[−1/√n, 1/√n], (1) where U[−a, a]
  is the uniform distribution in the interval (−a, a) and n is the size of the previous layer (the number of
  columns of W)."
- Sigmoid saturation (§3.1, p. 251). Fig. 2 caption: "The top hidden layer quickly saturates at 0 (slowing
  down all learning), but then slowly desaturates around epoch 100." Text: "We see that very quickly at the
  beginning, all the sigmoid activation values of the last hidden layer are pushed to their lower saturation
  value of 0." "the depth-five model never escaped this regime during training." "We hypothesize that this
  behavior is due to the combination of random initialization and the fact that an hidden unit output of 0
  corresponds to a saturated sigmoid." Abstract: "We find that the logistic sigmoid activation is unsuited
  for deep networks with random initialization because of its mean value, which can drive especially the
  top hidden layer into saturation. Surprisingly, we find that saturated units can move out of saturation by
  themselves, albeit slowly".
- Assumptions (§4.2.1, pp. 252–253): "We will also start by studying the linear regime." "For a dense
  artificial neural network using symmetric activation function f with unit derivative at 0 (i.e. f′(0) =
  1)". "Consider the hypothesis that we are in a linear regime at the initialization, that the weights are
  initialized independently and that the inputs features variances are the same (= Var[x])."
- The two goals and the compromise (p. 253): eq. (10) ∀i, n_i Var[W^i] = 1 (forward); eq. (11) ∀i,
  n_{i+1} Var[W^i] = 1 (backward). "As a compromise between these two constraints, we might want to have
  ∀i, Var[W^i] = 2/(n_i + n_{i+1}) (12)".
- What the old heuristic gives (p. 253): "The standard initialization that we have used (eq.1) gives rise
  to variance with the following property: nVar[W] = 1/3 (15) where n is the layer size (assuming all
  layers of the same size). This will cause the variance of the back-propagated gradient to be dependent on
  the layer (and decreasing)."
- The normalized initialization, eq. (16) (p. 253): "We call it the normalized initialization: W ∼
  U[−√6/√(n_j + n_{j+1}), √6/√(n_j + n_{j+1})] (16)".
- **Corrected:** the variance 2/(n + n′) is printed as **eq. (12)** (with n_i, n_{i+1}). Eq. (16) is the
  uniform distribution that has that variance. A uniform U[−a, a] has variance a²/3, and a² = 6/(n_j +
  n_{j+1}) gives 2/(n_j + n_{j+1}). That last step is arithmetic, not a quote.
- What they found (§5, p. 255): "The more classical neural networks with sigmoid or hyperbolic tangent
  units and standard initialization fare rather poorly, converging more slowly and apparently towards
  ultimately poorer local minima." "The softsign networks seem to be more robust to the initialization
  procedure than the tanh networks, presumably because of their gentler non-linearity." "For tanh networks,
  the proposed normalized initialization can be quite helpful, presumably because the layer-to-layer
  transformations maintain magnitudes of activations (flowing upward) and gradients (flowing backward)."
- Confidence: high.

**B4 He, Zhang, Ren & Sun (2015): the ReLU initialization.** Citation in toy-1.4-1.5-1.6-facts F8.2 (ICCV
2015, pp. 1026–1034, DOI [10.1109/ICCV.2015.123](https://doi.org/10.1109/ICCV.2015.123); Crossref confirms
the pages). I read arXiv:1502.01852 v1 from the rendered pages. Sections and pages below are the arXiv v1's.
- Why Xavier doesn't fit ReLU (§2.2 "Initialization of Filter Weights for Rectifiers", p. 3): "Glorot and
  Bengio [7] proposed to adopt a properly scaled uniform distribution for initialization. This is called
  "Xavier" initialization in [14]. Its derivation is based on the assumption that the activations are
  linear. This assumption is invalid for ReLU and PReLU."
- Where the 1/2 comes from ("Forward Propagation Case", p. 4): "If we let w_{l−1} have a symmetric
  distribution around zero and b_{l−1} = 0, then y_{l−1} has zero mean and has a symmetric distribution
  around zero. This leads to E[x_l²] = ½Var[y_{l−1}] when f is ReLU." That gives eq. (8): Var[y_l] = ½ n_l
  Var[w_l] Var[y_{l−1}].
- The condition and the rule (p. 4): "A sufficient condition is: ½ n_l Var[w_l] = 1, ∀l. (10) This leads to
  a zero-mean Gaussian distribution whose standard deviation (std) is √(2/n_l). This is our way of
  initialization. We also initialize b = 0." Here n_l = k²c, the number of connections into one response
  (the fan-in).
- First layer (p. 4): "For the first layer (l = 1), we should have n_1Var[w_1] = 1 because there is no ReLU
  applied on the input signal. But the factor 1/2 does not matter if it just exists on one layer."
- Backward case (p. 4): eq. (14), ½ n̂_l Var[w_l] = 1, with n̂_l = k²d (the fan-out). "We note that it is
  sufficient to use either Eqn.(14) or Eqn.(10) alone."
- What goes wrong at the wrong scale ("Discussions", p. 5): "When L is large, if β > 1, this leads to
  extremely amplified signals and an algorithm output of infinity; if β < 1, this leads to diminishing
  signals. In either case, the algorithm does not converge - it diverges in the former case, and stalls in
  the latter." "Our derivation also explains why the constant standard deviation of 0.01 makes some deeper
  networks stall [25]."
- **The 30-layer comparison** (Fig. 3 caption, p. 5): "The convergence of a 30-layer small model (see the
  main text). We use ReLU as the activation for both cases. Our initialization (red) is able to make it
  converge. But "Xavier" (blue) [7] completely stalls - we also verify that its gradients are all
  diminishing. It does not converge even given more epochs." Main text (pp. 5–6): "we compare the two
  methods on extremely deep models with up to 30 layers (27 conv and 3 fc)." "Our initialization is able
  to make the extremely deep model converge. On the contrary, the "Xavier" method completely stalls the
  learning, and the gradients are diminishing as monitored in the experiments."
- The 22-layer comparison (Fig. 2 caption, p. 5): "Both our initialization (red) and "Xavier" (blue) [7]
  lead to convergence, but ours starts reducing error earlier." On accuracy (p. 5): "the "Xavier"
  initialization method leads to 33.90/13.44 top-1/top-5 error, and ours leads to 33.82/13.34. We have not
  observed clear superiority of one to the other on accuracy."
- Their own limit (p. 6): "the aforementioned 30-layer model has 38.56/16.59 top-1/top-5 error, which is
  clearly worse than the error of the 14-layer model in Table 2 (33.82/13.34)." "Though our attempts of
  extremely deep models have not shown benefits, our initialization method paves a foundation for further
  study on increasing depth."
- Which "Xavier" they compared against (p. 5): "The derivation in [7] only considers the linear case, and
  its result is given by n_l Var[w_l] = 1 (the forward case), which can be implemented as a zero-mean
  Gaussian distribution whose std is √(1/n_l)." Footnote 3: "In [7], the derived variance is adopted for
  uniform distributions, and the forward and backward cases are averaged." So their "Xavier" baseline is
  the fan-in Gaussian, not Glorot's eq. (16) as printed.
- PReLU version (p. 5): eq. (15), ½(1 + a²) n_l Var[w_l] = 1.
- Confidence: high.

**B5 LeCun, Bottou, Orr & Müller (1998), "Efficient BackProp".** In G. B. Orr & K.-R. Müller (Eds.),
*Neural Networks: Tricks of the Trade* (LNCS 1524), pp. 9–50. Springer. DOI
[10.1007/3-540-49430-8_2](https://doi.org/10.1007/3-540-49430-8_2) (Springer page and Crossref give pp.
9–50). Read in the author PDF http://yann.lecun.com/exdb/publis/pdf/lecun-98b.pdf from rendered pages. It
has no printed page numbers, so PDF pages are given.
- §4.6 "Initializing the weights" (PDF p. 13): "The starting values of the weights can have a significant
  effect on the training process. Weights should be chosen randomly but in such a way that the sigmoid is
  primarily activated in its linear region. If weights are all very large then the sigmoid will saturate
  resulting in small gradients that make learning slow. If weights are very small then gradients will also
  be very small. Intermediate weights that range over the sigmoid's linear region have the advantage that
  (1) the gradients are large enough that learning can proceed and (2) the network will learn the linear
  part of the mapping before the more difficult nonlinear part."
- The rule (PDF p. 13): "Thus, to insure that the σ_yi are approximately 1 the weights should be randomly
  drawn from a distribution with mean zero and a standard deviation given by σ_w = m^(−1/2) (15) where m is
  the number of inputs to the unit." The boxed version: "Assuming that: 1. the training set has been
  normalized, and 2. the sigmoid from Figure 4b has been used then weights should be randomly drawn from a
  distribution (e.g. uniform) with mean zero and standard deviation σ_w = m^(−1/2) (16) where m is the
  fan-in (the number of connections feeding *into* the node)."
- Their sigmoid (Fig. 4, PDF p. 11): "(a) Not recommended: the standard logistic function, f(x) = 1/(1 +
  e^−x). (b) Hyperbolic tangent, f(x) = 1.7159 tanh(2/3 x)."
- Too small is bad too, from §4.4 "The Sigmoid" (PDF p. 12): "One of the potential problems with using
  symmetric sigmoids is that the error surface can be *very* flat near the origin. For this reason it is
  good to avoid initializing with very small weights. Because of the saturation of the sigmoids, the error
  surface is also flat far from the origin."
- m^(−1/2) is a **standard deviation** (variance 1/m), and it's tied to normalized inputs and their scaled
  tanh.
- Confidence: high.

**B6 Stanford CS231n notes, "Neural Networks Part 2", "Weight Initialization".**
https://cs231n.github.io/neural-networks-2/ (read 23 Dec 2026). A reliable teaching source, not a research
paper.
- "Pitfall: all zero initialization. … This turns out to be a mistake, because if every neuron in the
  network computes the same output, then they will also all compute the same gradients during
  backpropagation and undergo the exact same parameter updates. In other words, there is no source of
  asymmetry between neurons if their weights are initialized to be the same."
- "it is common to initialize the weights of the neurons to small numbers and refer to doing so as
  *symmetry breaking*."
- "Warning: It's not necessarily the case that smaller numbers will work strictly better. For example, a
  Neural Network layer that has very small weights will during backpropagation compute very small gradients
  on its data (since this gradient is proportional to the value of the weights)."
- "Initializing the biases. It is possible and common to initialize the biases to be zero, since the
  asymmetry breaking is provided by the small random numbers in the weights. For ReLU non-linearities, some
  people like to use small constant value such as 0.01 for all biases because this ensures that all ReLU
  units fire in the beginning and therefore obtain and propagate some gradient. However, it is not clear if
  this provides a consistent improvement (in fact some results seem to indicate that this performs worse)
  and it is more common to simply use 0 bias initialization."
- Glorot and He as the notes put them: Glorot et al. "end up recommending an initialization of the form
  Var(w) = 2/(n_in + n_out)". He et al. are described as "reaching the conclusion that the variance of
  neurons in the network should be 2.0/n. This gives the initialization w = np.random.randn(n) *
  sqrt(2.0/n)".
- Confidence: high that the notes say this. Medium as an authority.

**B7 Does the argument need exact equality? Does it survive mini-batches? Must biases be random?**
- **Exact equality.** The argument is about exactly equal parameters ("the same initial parameters" in
  Goodfellow; "equal values" in RHW). Any difference breaks the exact tie in principle. How fast twins drift
  apart depends on the size of the difference. Goodfellow: "Larger initial weights will yield a stronger
  symmetry-breaking effect, helping to avoid redundant units." RHW: once the system escapes the
  equal-weights point "it will never return."
- **Mini-batches (our inference; no source says it in these words).** Goodfellow's condition is "a
  deterministic learning algorithm applied to a deterministic cost and model". Mini-batch SGD picks its
  examples at random, but two twin units in one layer see the *same* mini-batch, so they still get
  identical gradients and identical updates. Batch sampling doesn't break the tie. Randomness that differs
  from unit to unit does, and that's exactly Goodfellow's example: "for example, if one trains with
  dropout". Dropout masks are drawn per unit and per example (Srivastava §5.1, p. 1934: "for each training
  case in a mini-batch, we sample a thinned network by dropping out units."). **To verify by test:** twin
  units under mini-batch SGD should stay equal to floating-point precision; the same twins under dropout
  should split.
- **Random biases aren't needed.** CS231n: "since the asymmetry breaking is provided by the small random
  numbers in the weights." Goodfellow: "we set the biases for each unit to heuristically chosen constants,
  and initialize only the weights randomly." Glorot & Bengio (B3) and He et al. (B4) both start biases at
  0.
- **Zero versus other constants (our derivation; to verify by test).** RHW's statement covers any equal
  starting value, not only zero. CS231n states its pitfall for zero. With every weight and bias at zero, a
  tanh hidden layer outputs 0, and so does a ReLU layer (whose derivative at 0 is taken as 0 in PyTorch).
  Then only the output bias gets a gradient. With sigmoid hidden units (which output 0.5), the
  hidden-to-output weights move too, but all together, so the network acts like one hidden unit copied
  many times. Either way the output layer can still learn something. What can't happen is the hidden units
  becoming different from one another.
- Confidence: high for the quotes. The mini-batch and zero-versus-constant points are ours (flagged).

**B8 Commonly misstated (initialization).**
1. "Glorot and Bengio invented random initialization." RHW 1986 already started from "small random
   weights" (B1). Glorot & Bengio call U[−1/√n, 1/√n] "the following commonly used heuristic" (B3). LeCun
   et al. 1998 recommended std m^(−1/2) (B5). Glorot & Bengio's contribution is the normalized *scale*,
   derived from a variance argument.
2. "Xavier initialization is designed for ReLU." They studied sigmoid, tanh and softsign, under a
   linear-regime assumption with f′(0) = 1 (B3). He et al.: "This assumption is invalid for ReLU and
   PReLU." (B4)
3. "Xavier init is one formula." Glorot's eq. (16) is uniform and averages fan-in and fan-out. The "Xavier"
   baseline in He et al. is a fan-in Gaussian with std √(1/n_l) (B4). Libraries ship several variants, so
   say which one.
4. "Zero initialization can never learn anything." RHW's claim is conditional ("if the solution requires
   that unequal weights be developed"), and the output layer can still learn (B7, ours). Safe copy: "twins
   stay twins: the hidden units can never become different from each other."
5. "He init fixes deep nets / removes the need for anything else." Their 30-layer net converged but did
   worse than their 14-layer net (38.56 vs 33.82 top-1 error). Goodfellow: "these optimal criteria for
   initial weights often do not lead to optimal performance" (B2).
6. "RHW called the equal-weights start an unstable equilibrium." Their words: "a kind of local maximum …
   a maximum of the error function" (B1).
7. "Mini-batch randomness breaks the symmetry." It doesn't, because both twins see the same batch (ours,
   B7). Per-unit randomness such as dropout can.
8. "Smaller initial weights are always safer." LeCun et al.: "avoid initializing with very small weights"
   (B5). CS231n's warning (B6). Goodfellow: larger weights break symmetry more strongly (B2).
9. "The biases must be random too." Random weights are enough (B7).
10. "LeCun init has variance m^(−1/2)." m^(−1/2) is the standard deviation, so the variance is 1/m (B5).

---

## C. Toy 4.4: dying ReLUs (beyond F8.1–F8.4)

Already sourced elsewhere, so not repeated here: Maas 2013 on the mechanism ("could lead to cases where a
unit never activates", see toy-1.4-1.5-1.6-facts F8.1); PReLU (F8.2); Lu et al. 2020's definition and the
more-than-90% collapse example, and Goodfellow §6.3.1's "cannot learn via gradient-based methods on
examples for which their activation is zero" (F8.3); leak defaults (F8.4). Aggarwal's 1st-ed slide "Neuron
is permanently dead!" is at A1.3.

**C1 Glorot, Bordes & Bengio (2011): does the hard zero hurt?** Glorot, X., Bordes, A., & Bengio, Y. (2011).
Deep sparse rectifier neural networks. *Proceedings of the Fourteenth International Conference on
Artificial Intelligence and Statistics* (AISTATS 2011), PMLR 15:315–323.
https://proceedings.mlr.press/v15/glorot11a.html (record and PDF read).
- The worry and what they found (§3.1, "Potential Problems", p. 318): "One may hypothesize that the hard
  saturation at 0 may hurt optimization by blocking gradient back-propagation. To evaluate the potential
  impact of this effect we also investigate the softplus activation: softplus(x) = log(1+e^x) (Dugas et
  al., 2001), a smooth version of the rectifying non-linearity. We lose the exact sparsity, but may hope to
  gain easier training. However, experimental results (see Section 4.1) tend to contradict that hypothesis,
  suggesting that hard zeros can actually help supervised training. We hypothesize that the hard
  non-linearities do not hurt so long as the gradient can propagate along some paths, i.e., that some of
  the hidden units in each layer are non-zero. With the credit and blame assigned to these ON units rather
  than distributed more evenly, we hypothesize that optimization is easier."
- The result (§4.1, p. 320): "Despite the hard threshold at 0, networks trained with the rectifier
  activation function can find local minima of greater or equal quality than those obtained with its
  smooth counterpart, the softplus." On NORB, sliding from softplus to rectifier, the test errors went
  "1/17.68%, 1.3/17.53%, 2/16.9%, 3/16.66%, 6/16.54%, ∞/16.40%. There is no trade-off between those
  activation functions."
- Zeros are normal (§3.1, "Advantages", p. 318): "For example, after uniform initialization of the weights,
  around 50% of hidden units continuous output values are real zeros, and this fraction can easily increase
  with sparsity-inducing regularization."
- Their hypothesis is about the network as a whole (hard zeros don't hurt while *some* units in each layer
  are on). It doesn't claim individual units never die.
- Confidence: high.

**C2 Stanford CS231n notes, "Neural Networks Part 1", "Commonly used activation functions", ReLU cons.**
https://cs231n.github.io/neural-networks-1/ (read 23 Dec 2026). Exact text:
> "(-) Unfortunately, ReLU units can be fragile during training and can “die”. For example, a large gradient
> flowing through a ReLU neuron could cause the weights to update in such a way that the neuron will never
> activate on any datapoint again. If this happens, then the gradient flowing through the unit will forever
> be zero from that point on. That is, the ReLU units can irreversibly die during training since they can
> get knocked off the data manifold. For example, you may find that as much as 40% of your network can be
> “dead” (i.e. neurons that never activate across the entire training dataset) if the learning rate is set
> too high. With a proper setting of the learning rate this is less frequently an issue."
- The words the brief asked about are all there: "die" (in quotation marks), "forever be zero",
  "irreversibly die", "as much as 40%", "if the learning rate is set too high".
- The 40% is framed as "you may find", with no experiment or citation attached. Treat it as an
  illustration, not a measurement.
- **Our framing, not the notes':** "forever" holds only while nothing changes the unit's inputs. The notes
  don't add that condition. A preprint states it (C4a).
- Confidence: high (that the notes say this).

**C3 Karpathy (2016), "Yes you should understand backprop".** Medium, 19 Dec 2016,
https://karpathy.medium.com/yes-you-should-understand-backprop-e2f06eab496b (read). A blog, so a secondary
source, though a well-known one.
- "if a neuron gets clamped to zero in the forward pass (i.e. z=0, it doesn’t “fire”), then its weights will
  get zero gradient. This can lead to what is called the “dead ReLU” problem, where if a ReLU neuron is
  unfortunately initialized such that it never fires, or if a neuron’s weights ever get knocked off with a
  large update during training into this regime, then this neuron will remain permanently dead. It’s like
  permanent, irrecoverable brain damage. Sometimes you can forward the entire training set through a trained
  network and find that a large fraction (e.g. 40%) of your neurons were zero the entire time."
- "Neurons can also die during training, usually as a symptom of aggressive learning rates."
- Confidence: high that he wrote it. Medium as evidence.

**C4 Can a dead unit come back? What the sources say.**
- **(a) Arnekvist, Carvalho, Kragic & Stork (2020), "The effect of Target Normalization and Momentum on
  Dying ReLU".** arXiv:2005.06195 v1 (read; marked "Preprint. Under review."). I found no journal or
  conference version. p. 2: "Once dead, gradients are zero making recovery possible only if inputs change
  distribution." §6, p. 9: "In the multi-layer perceptron case, if one layer has only dead ReLUs, then
  gradients are zero for all parameters except the last biases, no matter which layer “died”." Abstract:
  "We find empirically that unit variance targets are well motivated and that ReLUs die more easily, when
  target variance approaches zero." It also analyses "how parameters evolve into these regions when
  momentum is used". This is the clearest statement of the condition behind the toy's "forever"
  (C2). Confidence: high that the preprint says it; medium as evidence (not peer reviewed, as far as I
  found).
- **(b) Lyle, Zheng, Khetarpal, Martens, van Hasselt, Pascanu & Dabney (2024), "Normalization and effective
  learning rates in reinforcement learning".** NeurIPS 2024 (Crossref: *Advances in Neural Information
  Processing Systems 37*, pp. 106440–106473, DOI 10.52202/079017-3378). I read arXiv:2407.01800 v1. §3.1,
  p. 4: "In other words, normalization effectively gives dead ReLU units a second chance at life – rather
  than immediately decaying to zero, the gradients flowing through a dead ReLU unit will instead take
  small, non-zero values, which depends on the gradients of the mean and variance of that particular layer.
  These gradients will be much smaller than those that would typically backpropagate to the unit, but if an
  optimizer such as Adam or RMSProp is used to correct for the gradient norm, then the unit may still be
  able to take nontrivial steps, which have a chance at propelling it back into the activated regime." The
  mechanism is normalization before the ReLU plus an adaptive optimizer, not a plain MLP trained with SGD.
  Confidence: high for the arXiv v1 wording; the NeurIPS text wasn't compared.
- **(c) Sokar, Agarwal, Castro & Evci (2023), "The Dormant Neuron Phenomenon in Deep Reinforcement
  Learning".** ICML 2023, PMLR 202:32145–32168 (arXiv:2302.12902 v2 read). §3: "Dormant neurons remain
  dormant. To investigate whether dormant neurons “reactivate” as training progresses, we track the overlap
  in the set of dormant neurons. … The increase shown in the figure strongly suggests that once a neuron
  becomes dormant, it remains that way for the rest of training." Their "τ-dormant" means a low normalized
  average activation (Definition 3.1), not exactly zero, and it was measured in the penultimate layer of RL
  agents. That's evidence that units usually stay off in that setting, not proof that they can't come back.
  Confidence: high.
- **(d) Lu et al. (2020)** (citation in F8.3; arXiv:1903.06733 v3 read), on a whole dead layer. Theorem 3.4
  (arXiv p. 6): "For any N^L, suppose θ_{N^L} is initialized to be in J_{N^L} defined in (3.1). Then, for
  any loss function L, and for any gradient based method, the ReLU network is optimized to be a constant
  function, which minimizes the loss." From its proof (Appendix D, arXiv p. 24): "Then the gradients of the
  loss function with respect to the weights and biases in the 1,···,ℓ-th layers vanish. Hence, the weights
  and biases in layers 1,...,ℓ will not change when a gradient based optimizer is employed." So when a
  whole layer is dead, nothing below it can change, and the death is permanent. A lone dead unit with live
  neighbours in its layer is in a different position, because the layers below keep training (our
  reading). Confidence: high for the quotes.
- **(e) Douglas & Yu (2018), "Why ReLU units sometimes die: analysis of single-unit error backpropagation in
  neural networks".** arXiv:1812.05981 v1 (read). I found it on arXiv only. They treat "dying" as a low
  activation probability, not as permanent death. Abstract: "Training these structures sometimes results in
  “dying ReLU units” with near-zero outputs." "Our analysis describes the potentially-slower convergence
  speeds of dying ReLU units, and this issue can occur regardless of how the weights are initialized." §1:
  "Thus, units that are “dying” appear to be slower to converge." No revival wording. Confidence: high for
  the quotes; medium as evidence.
- **What I did not find:** a peer-reviewed paper that measures individual dead units in a plain
  feed-forward net coming back to life because earlier layers kept changing. Lu et al. 2020 (F8.3) has no
  revival wording beyond the whole-network result above. If the toy shows a unit reviving, present it as a
  demonstration we built, with Arnekvist's condition as the cited principle.

**C5 Causes, as the sources name them.**
- **Too-high learning rate, or one large update:** CS231n ("a large gradient flowing through a ReLU
  neuron", "if the learning rate is set too high", C2). Karpathy ("knocked off with a large update",
  "usually as a symptom of aggressive learning rates", C3).
- **Initialization and depth:** Karpathy ("unfortunately initialized such that it never fires"). Arnekvist:
  "ReLUs can be initialized dead [13] or die during optimization" ([13] = Lu et al.). Lu et al. prove that
  deep enough nets are "born dead" in probability under symmetric initialization (F8.3). Arnekvist Fig. 6:
  "dead ReLU is aggravated by deeper architectures, even for residual networks with batch normalization
  before the ReLU activation."
- **Momentum and small target variance:** Arnekvist (C4a).
- **Negative bias.** No source I read names "a large negative bias" as a cause in those words. What they do
  say: a small *positive* bias is used to keep ReLUs on at the start (Goodfellow §6.3.1 and §8.4: 0.1, B2;
  CS231n: 0.01, with the caveat that "some results seem to indicate that this performs worse", B6). Lu et
  al.'s Theorem 3.1 condition (arXiv p. 5) is P(W_j ∈ ℝ_−^{N_{ℓ−1}}, b_j < 0) ≥ p > 0: a unit whose weights
  are all negative and whose bias is negative, fed by non-negative ReLU outputs, is off for every input.
  The general mechanism (a bias so negative that w·x + b < 0 for every training input) follows from the
  definition. That's ours.
- Confidence: high for the quotes; the negative-bias mechanism is ours.

**C6 What "dead" means. Say which one.**
- Dead = zero output on every training input. CS231n: "neurons that never activate across the entire
  training dataset". Karpathy: "neurons that never turn on for any example in your entire training set".
  Lu et al.: "only output 0 for any input".
- Being zero on *some* inputs is normal and by design. Glorot et al. 2011 report about 50% zeros right after
  initialization (C1).
- Softer uses exist. Douglas & Yu: the condition y < 0 "is highly likely for almost all training patterns".
  Sokar et al.: "τ-dormant", a threshold on average activation.

**C7 Commonly misstated (dying ReLUs).**
1. "A dead ReLU can never come back." That's true while its inputs don't change, and it's proved for a
   whole dead layer (Lu, C4d). For a single unit, recovery is possible in principle if its inputs change
   (Arnekvist, C4a) and with normalization (Lyle, C4b). Empirically, dormant units often stay dormant
   (Sokar, C4c, in deep RL). CS231n's "irreversibly" and Aggarwal's 1st-ed "permanently dead" leave out the
   condition.
2. "Up to 40% of a network dies," cited as a measured statistic. It's CS231n's "you may find" illustration
   (C2), echoed by Karpathy (C3), with no experiment cited.
3. "ReLU's hard zero hurts training." Glorot et al. 2011 found rectifiers as good as or better than softplus
   (C1). Leaky ReLU performed about the same as ReLU (see toy-1.4-1.5-1.6-facts F8.1).
4. "A ReLU that outputs zero is dead." Zero on one input is normal. Dead means zero on all training inputs
   (C6).
5. "Dying ReLUs are caused by negative biases," as the cause. The sourced causes are large updates and high
   learning rates, initialization, depth, momentum and small target variance (C5).
6. "Aggarwal's textbook says neurons die permanently." That's the 1st-edition slide. The 2nd-edition text is
   unread (A1.2, A1.3).

---

## D. Toy 5.5 "Practice with Missing Whiskers": dropout

**D1 Hinton, Srivastava, Krizhevsky, Sutskever & Salakhutdinov (2012).** Improving neural networks by
preventing co-adaptation of feature detectors. arXiv:1207.0580 (v1, "3 Jul 2012", read).
https://arxiv.org/abs/1207.0580 . Pages are the arXiv v1's printed pages.
- Abstract (p. 1): "When a large feedforward neural network is trained on a small training set, it
  typically performs poorly on held-out test data. This “overfitting” is greatly reduced by randomly
  omitting half of the feature detectors on each training case. This prevents complex co-adaptations in
  which a feature detector is only helpful in the context of several other specific feature detectors.
  Instead, each neuron learns to detect a feature that is generally helpful for producing the correct answer
  given the combinatorially large variety of internal contexts in which it must operate."
- **Confirmed** (p. 1): "On each presentation of each training case, each hidden unit is randomly omitted
  from the network with a probability of 0.5, so a hidden unit cannot rely on other hidden units being
  present."
- The mean network (p. 2): "At test time, we use the “mean network” that contains all of the hidden units
  but with their outgoing weights halved to compensate for the fact that twice as many of them are active.
  In practice, this gives very similar performance to averaging over a large number of dropout networks."
- The exact case (p. 2): "In networks with a single hidden layer of N units and a “softmax” output layer for
  computing the probabilities of the class labels, using the mean network is exactly equivalent to taking
  the geometric mean of the probability distributions over labels predicted by all 2^N possible networks."
  (The text layer prints "2N". It's 2 to the power N.) **Corrected:** the sentence says "geometric mean",
  without "normalized". The renormalization step is spelled out in Goodfellow §7.12 (D4).
- Two guarantees (p. 2): "Assuming the dropout networks do not all make identical predictions, the
  prediction of the mean network is guaranteed to assign a higher log probability to the correct answer
  than the mean of the log probabilities assigned by the individual dropout networks (2). Similarly, for
  regression with linear output units, the squared error of the mean network is always better than the
  average of the squared errors of the dropout networks."
- MNIST (p. 2): "the best published result for a standard feedforward neural network is 160 errors on the
  test set. This can be reduced to about 130 errors by using 50% dropout with separate L2 constraints on the
  incoming weights of each hidden unit and further reduced to about 110 errors by also dropping out a
  random 20% of the pixels".
- Weight cap (p. 2): "we set an upper bound on the L2 norm of the incoming weight vector for each individual
  hidden unit."
- Biology (p. 6): "Finally, there is an intriguing similarity between dropout and a recent theory of the
  role of sex in evolution (17)."
- Confidence: high.

**D2 Srivastava, Hinton, Krizhevsky, Sutskever & Salakhutdinov (2014).** Dropout: a simple way to prevent
neural networks from overfitting. *Journal of Machine Learning Research* 15, 1929–1958 ("Submitted 11/13;
Published 6/14"; editor Yoshua Bengio). https://jmlr.org/papers/v15/srivastava14a.html (PDF read).
- **p is the retention probability** (§1, p. 1930): "In the simplest case, each unit is retained with a
  fixed probability p independent of other units, where p can be chosen using a validation set or can
  simply be set at 0.5, which seems to be close to optimal for a wide range of networks and tasks. For the
  input units, however, the optimal probability of retention is usually closer to 1 than to 0.5." §4 (p.
  1933) writes the mask as r_j^(l) ∼ Bernoulli(p). Appendix A.4 (p. 1953): "p = 1, implies no dropout and
  low values of p mean more dropout."
- Thinned networks (§1, p. 1931): "A neural net with n units, can be seen as a collection of 2^n possible
  thinned neural networks. These networks all share weights so that the total number of parameters is still
  O(n²), or less. For each presentation of each training case, a new thinned network is sampled and trained.
  So training a neural network with dropout can be seen as training a collection of 2^n thinned networks
  with extensive weight sharing, where each thinned network gets trained very rarely, if at all." (The text
  layer drops the superscripts.)
- Test-time scaling (§1, p. 1931): "However, a very simple approximate averaging method works well in
  practice." "If a unit is retained with probability p during training, the outgoing weights of that unit
  are multiplied by p at test time as shown in Figure 2. This ensures that for any hidden unit the expected
  output (under the distribution used to drop units at training time) is the same as the actual output at
  test time." Fig. 2 caption: "At test time, the unit is always present and the weights are multiplied by
  p. The output at test time is same as the expected output at training time."
- Motivation (§2, p. 1932): "A motivation for dropout comes from a theory of the role of sex in evolution
  (Livnat et al., 2010)." "Similarly, each hidden unit in a neural network trained with dropout must learn
  to work with a randomly chosen sample of other units. This should make each hidden unit more robust and
  drive it towards creating useful features on its own without relying on other hidden units to correct
  its mistakes." "One might imagine that the net would become robust against dropout by making many copies
  of each hidden unit, but this is a poor solution for exactly the same reason as replica codes are a poor
  way to deal with a noisy channel." And: "A closely related, but slightly different motivation for dropout
  comes from thinking about successful conspiracies. Ten conspiracies each involving five people is
  probably a better way to create havoc than one big conspiracy that requires fifty people to all play
  their parts correctly."
- Co-adaptation (§7.1, p. 1943): "In a standard neural network, the derivative received by each parameter
  tells it how it should change so the final loss function is reduced, given what all other units are
  doing. Therefore, units may change in a way that they fix up the mistakes of the other units. This may
  lead to complex co-adaptations. … We hypothesize that for each hidden unit, dropout prevents co-adaptation
  by making the presence of other hidden units unreliable."
- Typical p: §6.1.1 (p. 1937): "All dropout nets use p = 0.5 for hidden units and p = 0.8 for input units."
  A.4 (p. 1953): "Typical values of p for hidden units are in the range 0.5 to 0.8. For input layers, the
  choice depends on the kind of input. For real-valued inputs (image patches or speech frames), a typical
  value is 0.8." §7.3 (p. 1945), MNIST test error: "It becomes flat when 0.4 ≤ p ≤ 0.8 and then increases as
  p becomes close to 1."
- Bigger network (A.1, p. 1952): "if an n-sized layer is optimal for a standard neural net on any given
  task, a good dropout net should have at least n/p units."
- **Honest limits they state:**
  - Tiny data (§7.4 "Effect of Data Set Size", p. 1946): "It can be observed that for extremely small data
    sets (100, 500) dropout does not give any improvements. The model has enough parameters that it can
    overfit on the training data, even with all the noise coming from dropout. As the size of the data set
    is increased, the gain from doing dropout increases up to a point and then declines." (MNIST,
    784-1024-1024-2048-10, p = 0.5 hidden, 0.8 input.)
  - Training time (§11 Conclusion, p. 1952): "One of the drawbacks of dropout is that it increases training
    time. A dropout network typically takes 2-3 times longer to train than a standard neural network of the
    same architecture. A major cause of this increase is that the parameter updates are very noisy."
  - Bayesian nets do better on small data (§6.4, p. 1942): "As expected, we found that Bayesian neural nets
    perform better than dropout. However, we see that dropout improves significantly upon the performance
    of standard neural nets and outperforms all other methods." Table 8, Alternative Splicing, Code Quality
    in bits (higher is better): neural net with early stopping 440, with dropout 567, Bayesian neural net
    623.
  - Text (§6.3, p. 1941): 31.05% → 29.62% error. "We found that the improvement was much smaller compared to
    that for the vision and speech data sets."
- Monte Carlo versus weight scaling (§7.5, pp. 1946–1947, MNIST): "around k = 50, the Monte-Carlo method
  becomes as good as the approximate method. Thereafter, the Monte-Carlo method is slightly better than the
  approximate method but well within one standard deviation of it. This suggests that the weight scaling
  method is a fairly good approximation of the true model average."
- Linear regression (§9.1, p. 1950): "Therefore, dropout with linear regression is equivalent, in
  expectation, to ridge regression with a particular form for Γ."
- Confidence: high.

**D3 Inverted dropout, and what "p" means in the libraries (checked 23 Dec 2026).**
- **CS231n, "Neural Networks Part 2", "Dropout"** (https://cs231n.github.io/neural-networks-2/): "While
  training, dropout is implemented by only keeping a neuron active with some probability p (a
  hyperparameter), or setting it to zero otherwise." Code comment: "p = 0.5 # probability of keeping a unit
  active. higher = less dropout". "During testing there is no dropout applied, with the interpretation of
  evaluating an averaged prediction across the exponentially-sized ensemble of all sub-networks". On
  test-time scaling: "Crucially, note that in the predict function we are not dropping anymore, but we are
  performing a scaling of both hidden layer outputs by p." "Since test-time performance is so critical, it
  is always preferable to use *inverted dropout*, which performs the scaling at train time, leaving the
  forward pass at test time untouched." Code: "U1 = (np.random.rand(*H1.shape) < p) / p # first dropout
  mask. Notice /p!" Also: "It can also be shown that performing this attenuation at test time can be related
  to the process of iterating over all the possible binary masks (and therefore all the exponentially many
  sub-networks) and computing their ensemble prediction."
- **PyTorch** `torch.nn.Dropout(p=0.5, inplace=False)` (https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html ,
  which redirected to the 2.16 page): "During training, randomly zeroes some of the elements of the input
  tensor with probability p." "Furthermore, the outputs are scaled by a factor of 1/(1−p) during training.
  This means that during evaluation the module simply computes an identity function." Parameter: "p (float)
  – probability of an element to be zeroed. Default: 0.5". The page cites the 2012 paper for "preventing
  the co-adaptation of neurons".
- **Keras** `keras.layers.Dropout(rate, noise_shape=None, seed=None, **kwargs)`
  (https://keras.io/api/layers/regularization_layers/dropout/): "The Dropout layer randomly sets input units
  to 0 with a frequency of rate at each step during training time, which helps prevent overfitting. Inputs
  not set to 0 are scaled up by 1 / (1 - rate) such that the sum over all inputs is unchanged." "Note that
  the Dropout layer only applies when training is set to True in call(), such that no values are dropped
  during inference." Argument: "rate: Float between 0 and 1. Fraction of the input units to drop." (No
  default.)
- Keras's "the sum over all inputs is unchanged" holds **in expectation**, not on each step. That's
  arithmetic (ours).
- Confidence: high (pages read on the date given).

**D4 Goodfellow, Bengio & Courville (2016), §7.12 "Dropout".**
https://www.deeplearningbook.org/contents/regularization.html . §7.12 runs pp. 255–265.
- Masks (p. 257): "Each time we load an example into a minibatch, we randomly sample a different binary mask
  to apply to all the input and hidden units in the network." "Typically, an input unit is included with
  probability 0.8, and a hidden unit is included with probability 0.5." Shared weights (p. 257): "Instead,
  a tiny fraction of the possible subnetworks are each trained for a single step, and the parameter sharing
  causes the remaining subnetworks to arrive at good settings of the parameters."
- Sampling at test time and renormalizing (p. 259): "Even 10–20 masks are often sufficient to obtain good
  performance." "To guarantee that the result is a probability distribution, we impose the requirement that
  none of the submodels assigns probability 0 to any event, and we renormalize the resulting distribution."
- The weight scaling inference rule (p. 260): "A key insight (Hinton et al., 2012c) involved in dropout is
  that we can approximate p_ensemble by evaluating p(y | x) in one model: the model with all units, but with
  the weights going out of unit i multiplied by the probability of including unit i. The motivation for this
  modification is to capture the right expected value of the output from that unit. We call this approach
  the weight scaling inference rule. There is not yet any theoretical argument for the accuracy of this
  approximate inference rule in deep nonlinear networks, but empirically it performs very well."
- When it's exact (p. 260): "For many classes of models that do not have nonlinear hidden units, the weight
  scaling inference rule is exact." They prove it for softmax regression with dropped inputs (eqs.
  7.56–7.66). p. 261: "The weight scaling rule is also exact in other settings, including regression networks
  with conditionally normal outputs as well as deep networks that have hidden layers without
  nonlinearities. However, the weight scaling rule is only an approximation for deep models that have
  nonlinearities."
- Costs and limits (p. 262): "Because dropout is a regularization technique, it reduces the effective
  capacity of a model. To offset this effect, we must increase the size of the model. Typically the optimal
  validation set error is much lower when using dropout, but this comes at the cost of a much larger model
  and many more iterations of the training algorithm. For very large datasets, regularization confers
  little reduction in generalization error." "When extremely few labeled training examples are available,
  dropout is less effective. Bayesian neural networks (Neal, 1996) outperform dropout on the Alternative
  Splicing Dataset (Xiong et al., 2011), where fewer than 5,000 examples are available (Srivastava et al.,
  2014)."
- DropConnect (p. 263): "DropConnect is a special case of dropout where each product between a single
  scalar weight and a single hidden unit state is considered a unit that can be dropped (Wan et al.,
  2013)."
- Biology (p. 264): "Hinton et al. (2012c) were inspired by an idea from biology: sexual reproduction, which
  involves swapping genes between two different organisms, creates evolutionary pressure for genes to become
  not just good but readily swapped between different organisms."
- **A ready-made "missing whiskers" example** (p. 264): "For example, if the model learns a hidden unit h_i
  that detects a face by finding the nose, then dropping h_i corresponds to erasing the information that
  there is a nose in the image. The model must learn another h_i, that either redundantly encodes the
  presence of a nose or detects the face by another feature, such as the mouth."
- Confidence: high.

**D5 Hinton's bank-teller story: the source is the Google Brain team AMA, August 2016 (not the November 2014
AMA).** Reddit r/MachineLearning, "AMA: We are the Google Brain team. We'd love to answer your questions
about machine learning." (submitted 4 Aug 2016; answers on 11 Aug 2016, per the subreddit's AMA list).
Comment by **u/geoffhinton** (flair "Google Brain") replying to u/figplucker's question "How was 'Dropout'
conceived? Was there an 'aha' moment?". Permalink:
https://www.reddit.com/r/MachineLearning/comments/4w6tsv/ama_we_are_the_google_brain_team_wed_love_to/d6dgyse
. Reddit blocks automated fetches, so I read two Wayback Machine copies, and they match word for word: the
thread as captured on 5 Sep 2016 (`web.archive.org/web/20160905152436/…/4w6tsv/…`) and the permalink as
captured on 9 May 2022 (`web.archive.org/web/20220509070849/…/d6dgyse`). Exact text:
> "There were actually three aha moments. One was in about 2004 when Radford Neal suggested to me that the
> brain might be big because it was learning a large ensemble of models. I thought this would be a very
> inefficient use of hardware since the same features would need to be invented separately by different
> models. Then I realized that the "models" could just be the subset of active neurons. This would allow
> combinatorially many models and might explain why randomness in spiking was helpful. Soon after that I
> went to my bank. The tellers kept changing and I asked one of them why. He said he didn't know but they
> got moved around a lot. I figured it must be because it would require cooperation between employees to
> successfully defraud the bank. This made me realize that randomly removing a different subset of neurons
> on each example would prevent conspiracies and thus reduce overfitting. I tried this out rather sloppily
> (I didn't have an adviser) in 2004 and it didn't seem to work any better than keeping the squared weights
> small so I forgot about it. Then in 2011, Christos Papadimitriou gave a talk at Toronto in which he said
> that the whole point of sexual reproduction was to break up complex co-adaptations. He may not have said
> it quite like that, but that's what I heard. It was clearly the same abstract idea as randomly removing
> subsets of the neurons. So I went back and tried harder and in collaboration with my grad students we
> showed that it worked really well."
- **Corrected:** the brief placed this in the Nov 2014 AMA. It's from the 2016 team AMA. I searched three
  archived copies of the 2014 thread, plus the archived single-comment permalinks the Wayback index lists
  for that thread (16 tried, 10 had snapshots), and none mentions tellers or a bank.
- The story has three sparks (Neal's ensemble idea, the bank, Papadimitriou on sex). It also carries an
  honest beat: the 2004 attempt "didn't seem to work any better than keeping the squared weights small."
- The Nov 2014 AMA (https://www.reddit.com/r/MachineLearning/comments/2lmo0l/ama_geoffrey_hinton/ , u/geoffhinton,
  read in the Wayback copy of 27 Nov 2014) has a different dropout motive: "Roughly speaking, spikes are
  noisy samples from an underlying Poisson rate. Over the short time periods involved in perception, this
  is an incredibly noisy code. One of the motivations for the idea of dropout was that very noisy spikes
  are a good way to get a very strong regularizer that can help the brain deal with the fact that it has
  thousands of times more parameters than experiences."
- Confidence: high for the wording and author (archived copies of the primary post, two dates agreeing).
  The live Reddit page itself wasn't reachable.

**D6 Credit and history.**
- **Srivastava's MSc thesis exists.** Title page (PDF read, https://www.cs.toronto.edu/~nitish/msc_thesis.pdf):
  "Improving Neural Networks with Dropout by Nitish Srivastava A thesis submitted in conformity with the
  requirements for the degree of Master of Science Graduate Department of Computer Science University of
  Toronto © Copyright 2013 by Nitish Srivastava". The JMLR paper's reference list: "N. Srivastava.
  Improving Neural Networks with Dropout. Master’s thesis, University of Toronto, January 2013." JMLR §9 (p.
  1949): "The marginalization of dropout noise in the context of linear regression was discussed in
  Srivastava (2013)." Confidence: high.
- **Timeline:** Hinton's account of a first, unsuccessful try in 2004 (D5) → arXiv, 3 July 2012 (D1) → MSc
  thesis, January 2013 → JMLR, submitted 11/13 and published 6/14 (D2).
- **DropConnect:** Wan, L., Zeiler, M., Zhang, S., Le Cun, Y., & Fergus, R. (2013). Regularization of neural
  networks using DropConnect. *ICML 2013*, PMLR 28(3):1058–1066 (PMLR record and PDF read). Abstract: "We
  introduce DropConnect, a generalization of Dropout (Hinton et al., 2012), for regularizing large
  fully-connected layers within neural networks. When training with Dropout, a randomly selected subset of
  activations are set to zero within each layer. DropConnect instead sets a randomly selected subset of
  weights within the network to zero. Each unit thus receives input from a random subset of units in the
  previous layer." Wan et al. call it "a generalization of Dropout". Goodfellow calls it "a special case of
  dropout" (D4), viewing each weight-times-input product as a unit. Both are fair. Confidence: high.
- **MC dropout is a separate idea:** Gal, Y., & Ghahramani, Z. (2016). Dropout as a Bayesian
  approximation: representing model uncertainty in deep learning. *ICML 2016*, PMLR 48:1050–1059 (PDF read).
  p. 1053: "We refer to this Monte Carlo estimate as MC dropout. In practice this is equivalent to performing
  T stochastic forward passes through the network and averaging the results. This result has been presented
  in the literature before as model averaging." Abstract: "casting dropout training in deep neural networks
  (NNs) as approximate Bayesian inference in deep Gaussian processes." Confidence: high.
- **Theory of the averaging:** Baldi, P., & Sadowski, P. (2014). The dropout learning algorithm. *Artificial
  Intelligence* 210, 78–122. DOI [10.1016/j.artint.2014.02.004](https://doi.org/10.1016/j.artint.2014.02.004)
  (Crossref confirms; read in PMC, https://pmc.ncbi.nlm.nih.gov/articles/PMC3996711/). Used in D7.

**D7 The arithmetic-mean case: one dropout layer feeding a linear output unit.**
- **Stated by a source.** Baldi & Sadowski (2014), §3 "Dropout for Deep Linear Networks", eq. (24): "When
  dropout is applied to the units, assuming that the dropout process is independent of the unit activities
  or the weights, we get: E(S_i^h) = Σ_{l<h} Σ_j w_ij^{hl} p_j^l E(S_j^l) for h > 0 (24)". On linear output
  units (§6, read in PMC): "Similarly, in the case of a regression problem, if the output units are linear
  then the expectations can be computed exactly at the level of the output layer using the results above on
  linear networks". And: "If the network contains linear units, then Equation 52 is not necessary for those
  units and their average can be computed exactly."
- Related statements: Srivastava's per-unit "expected output … is the same as the actual output at test
  time" (D2). Goodfellow: exact for "regression networks with conditionally normal outputs as well as deep
  networks that have hidden layers without nonlinearities" (D4). Hinton 2012: for linear outputs the mean
  network's squared error "is always better than the average of the squared errors of the dropout networks"
  (D1).
- **Conditions for the toy (ours, from the algebra; verify by enumerating masks for small n).** Take output
  y = b + Σ_j w_j m_j h_j, where the h_j are the hidden values (any activation) and m_j ∈ {0, 1} is drawn
  with keep-probability p. If dropout is applied only to the units feeding the linear output, the h_j don't
  depend on the mask, so the mask-weighted average of y is b + Σ_j p w_j h_j. That's exactly the
  weight-scaled network (and, under inverted dropout, exactly the plain network). Caveats:
  - "Average over all masks" means weighting each mask by its probability. Only at p = 0.5 are all 2^n masks
    equally likely, so a plain unweighted average over all 2^n masks equals the expectation only when p =
    0.5.
  - If inputs or earlier layers are also dropped, the hidden values vary with the mask through a
    nonlinearity, and exactness is lost (Goodfellow: "only an approximation for deep models that have
    nonlinearities").
  - The exact match is for the *mean*. Individual masked outputs scatter around it.
- Confidence: high for the Baldi & Sadowski quotes. The toy-specific conditions are ours, pending a test.

**D8 Commonly misstated (dropout).**
1. "p is the drop probability." It depends on the source. Keep: Srivastava 2014 (p = retained), CS231n
   (keep), Aggarwal 1st-ed slides (p = sampling/inclusion). Drop: Hinton 2012 ("omitted with a probability
   of 0.5"), PyTorch (p = zeroed), Keras (rate = drop), Aggarwal slides' "dropout rate" (exclusion). Safe
   copy names it: "keep probability" or "drop rate".
2. "Test-time scaling exactly averages all 2^n networks." It's exact only in special cases: an arithmetic
   mean for a linear output fed by the one dropout layer (D7); a renormalized geometric mean for one hidden
   layer plus softmax (D1, D4); models without nonlinear hidden units (D4). Otherwise it's an approximation:
   "There is not yet any theoretical argument for the accuracy of this approximate inference rule in deep
   nonlinear networks, but empirically it performs very well." (D4)
3. "Dropout always helps." No gain on extremely small data (100 and 500 MNIST examples). Bayesian nets beat
   it on a small genetics set. Little benefit on very large datasets (Goodfellow). Smaller gains on text.
   Costs 2–3× the training time and a bigger network (D2, D4). Hinton's own 2004 try didn't beat weight
   decay (D5).
4. "Dropout is used at prediction time." Normally it's off: PyTorch "simply computes an identity function"
   in evaluation, Keras drops "no values … during inference", and CS231n says "During testing there is no
   dropout applied" (D3). MC dropout keeps it on deliberately, to sample (Gal & Ghahramani 2016, D6).
5. "Inverted dropout (or Keras) keeps the sum unchanged." Only in expectation (D3).
6. "The bank-teller story is from Hinton's 2014 Reddit AMA." It's from the Google Brain team AMA, August
   2016 (D5).
7. "Dropout was introduced in 2014." The first public version was arXiv in July 2012 (D1). Hinton dates a
   first try to 2004 (D5).
8. "DropConnect is just dropout." It drops weights, not units (D6).
9. "Dropout makes the network keep copies of each unit." Srivastava: copies are "a poor solution" (D2).
10. "Hinton 2012 says the mean network equals the *normalized* geometric mean." The sentence says "geometric
    mean". The renormalization is Goodfellow's spelled-out step (D1, D4). Safe copy: "a renormalized
    geometric mean".

---

## Numbers worth getting right

- **RHW symmetry passage:** PDP vol. 1, ch. 8, **p. 330** (B1).
- **Glorot eq. (1):** U[−1/√n, 1/√n], so nVar[W] = 1/3 (eq. 15). **Eq. (12):** Var = 2/(n_i + n_{i+1}).
  **Eq. (16):** U[−√6/√(n_j + n_{j+1}), +√6/√(n_j + n_{j+1})] (B3).
- **He:** std √(2/n_l), b = 0. 30 layers: Xavier stalls, theirs converges. 22 layers: both converge;
  33.90/13.44 vs 33.82/13.34 top-1/top-5. Their 30-layer net (38.56/16.59) was worse than their 14-layer one
  (33.82/13.34) (B4).
- **LeCun:** σ_w = m^(−1/2) (a standard deviation), paired with f(x) = 1.7159 tanh(2x/3) (B5).
- **Bias starts:** 0 (Glorot, He, CS231n). Goodfellow suggests 0.1 for ReLU. CS231n mentions 0.01, with the
  caveat that it may perform worse (B2, B6).
- **CS231n:** "as much as 40%" dead, as an illustration (C2). **Glorot 2011:** about 50% zeros after uniform
  init (C1).
- **Hinton 2012:** omit with probability 0.5; 2^N networks; MNIST 160 → about 130 → about 110 errors (D1).
- **Srivastava 2014:** p = keep; 0.5 hidden and 0.8 input; error flat for 0.4 ≤ p ≤ 0.8; 2–3× training
  time; Monte Carlo matches weight scaling at about k = 50 samples; at least n/p units; no gain at 100 or
  500 examples (D2).
- **Goodfellow:** "Even 10–20 masks are often sufficient" (D4).
- **PyTorch** p = 0.5 default, the probability of zeroing; train-time scale 1/(1−p). **Keras** rate has no
  default; scale 1/(1 − rate) (D3).
- **Bank-teller story:** Aug 2016 team AMA; first try 2004; Papadimitriou's talk 2011 (D5).

---

## Commonly misstated, in one place (the copy avoids these)

1. "Glorot invented random initialization." (B8 #1)
2. "Xavier init is for ReLU." (B8 #2)
3. "Xavier init is one formula." (B8 #3)
4. "Zero init can never learn anything." The hidden units can't differentiate, but the output layer can
   still learn. (B8 #4)
5. "He init removes the need for anything else." (B8 #5)
6. "RHW called it an unstable equilibrium." Their words: "a kind of local maximum". (B8 #6)
7. "Mini-batch randomness breaks symmetry." (B8 #7, ours)
8. "Smaller initial weights are always safer." (B8 #8)
9. "LeCun init has variance m^(−1/2)." It's the standard deviation. (B8 #10)
10. "A dead ReLU can never come back," with no condition attached. (C7 #1)
11. "40% of networks die," as a measured statistic. (C7 #2)
12. "The hard zero hurts training." (C7 #3)
13. "A zero output means dead." (C7 #4)
14. "p is the drop probability," with no source named. (D8 #1)
15. "Test-time scaling exactly averages all subnetworks." (D8 #2)
16. "Dropout always helps." (D8 #3)
17. "Dropout runs at prediction time." (D8 #4)
18. "The bank-teller story is from the 2014 AMA." (D8 #6)
19. "Dropout dates from 2014." (D8 #7)
20. Aggarwal's 1st-edition slide wording ("permanently dead") presented as the 2nd-edition textbook's.
    (A1.3)

## Could not verify (do not publish without a further check)

- **Aggarwal 2nd-ed chapter bodies** (2.7.3, 4.4.2, 5.5.4): their content, formulas, and which way 5.5.4
  defines p. Also whether "Brain Damage" in 4.4.2's title alludes to LeCun, Denker & Solla's 1990 "Optimal
  Brain Damage" (plausible, unchecked), and whether the 2nd-ed text keeps the slides' "permanently dead".
- **A peer-reviewed measurement of single dead ReLUs reviving** because upstream layers changed, in a plain
  feed-forward net. None found. Arnekvist et al. (preprint) state the condition. Lyle et al. show revival
  through normalization. Sokar et al. find dormant units mostly stay dormant (RL).
- **Peer-review status** of Arnekvist et al. 2020 and Douglas & Yu 2018 (I found arXiv only).
- **Lyle et al. 2024:** I read arXiv v1 ("Under review"). The NeurIPS 2024 text wasn't compared.
- **The basis of CS231n's 40% figure.** No experiment is cited in the notes.
- **Origins of the terms** "dying ReLU", "inverted dropout" and "Xavier initialization". He et al. attribute
  "Xavier" to Caffe [14]; I didn't check Caffe's own docs.
- **Papadimitriou's 2011 Toronto talk** and Livnat et al. 2010 (the evolution theory behind D1/D2) weren't
  read.
- **Baldi & Sadowski 2013**, "Understanding dropout" (NIPS 26:2814–2822, from their reference list), not
  read.
- **Page numbers:** Goodfellow pages come from the web edition's page markers (print not checked). He et al.
  pages and sections are arXiv v1's (the ICCV version wasn't compared). Lu et al. pages are arXiv v3's (the
  journal's pagination differs). LeCun et al. are PDF pages of the author copy (the Springer chapter runs
  pp. 9–50).
- **The live Reddit pages** (blocked to automated fetching). D5 rests on Wayback copies from 2016 and 2022
  that agree word for word.
- **The 1985 UCSD tech-report version** of the RHW chapter (ICS Report 8506): I didn't check whether the
  symmetry passage reads the same there.
- **Mini-batch symmetry, zero-versus-constant init, the negative-bias mechanism and the D7 conditions** are
  our derivations. Each is marked "ours" above, to be confirmed by the toys' own tests.
