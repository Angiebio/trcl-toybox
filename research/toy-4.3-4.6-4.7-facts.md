# Toys 4.3, 4.6 and 4.7 facts packet: "Cliffs and Valleys", "The Optimizer Race", "Newton's Shortcut"

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy. Every fact below was checked
against the source named, on 23 Dec 2026, unless its confidence line says otherwise.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, a primary source I saw only in part, or a number I read off a
published chart. **Low / unverified**: widely repeated, but I could not check it. Those are collected at
the end. **Computed**: arithmetic I did myself (shown, so anyone can redo it); it is not a citation.

Notes on reading. The deeplearningbook.org HTML drops the Greek letter ε (learning rate) and some symbols
from its text layer; where a Goodfellow quote contains ε I restored it and say so. Polyak 1964 and
Nesterov 1983 are Russian scans: I read them as rendered page images and give my translations, with the
Russian for the key phrases. Ypma 1995 is a JSTOR scan whose text layer has no spaces; every Ypma quote
was checked against the rendered page. Pascanu et al.'s Algorithm 1, Kingma & Ba's Algorithm 1, Reddi et
al.'s theorems, Sutskever et al.'s equations and Hinton's RMSProp slide were all checked against rendered
images because their text layers garble the maths. Square brackets inside quotes are mine.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

**F1.1 Where these toys live in the book (2nd-ed numbering).** From the contents of Springer's free
front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (downloaded and read 23 Dec
2026; it prints "Second Edition", ISBN 978-3-031-29642-0 (eBook), "© Springer Nature Switzerland AG 2018,
2023, corrected publication 2023"). Chapter 4 "Deep Learning: Principles and Training Algorithms", pp.
119–163, DOI [10.1007/978-3-031-29642-0_4](https://doi.org/10.1007/978-3-031-29642-0_4) (Crossref confirms
title and pages 119–163).

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 4.3 Why Is Training Deep Networks Hard? | 122 | 4.3 |
| 4.3.1 Geometric Understanding of the Effect of Gradient Ratios | 122 | |
| 4.3.2 The Vanishing and Exploding Gradient Problems | 124 | 4.3 (background) |
| **4.3.3 Cliffs and Valleys** | **126** | **4.3** |
| 4.3.4 Convergence Problems with Depth | 127 | |
| 4.3.5 Local Minima | 127 | |
| 4.4 Depth-Friendly Neural Architectures (4.4.1 Activation Function Choice 129; 4.4.2 Dying Neurons and "Brain Damage" 130, with 4.4.2.1 Leaky ReLU 130, 4.4.2.2 Maxout Networks 131; 4.4.3 Using Skip Connections 131) | 129 | |
| 4.5 Depth-Friendly Gradient-Descent Strategies | 132 | 4.6 |
| 4.5.1 Importance of Preprocessing and Initialization | 132 | |
| 4.5.2 Momentum-Based Learning | 133 | 4.6 |
| 4.5.3 Nesterov Momentum | 134 | 4.6 |
| 4.5.4 Parameter-Specific Learning Rates | 135 | 4.6 |
| 4.5.4.1 AdaGrad · 4.5.4.2 RMSProp · 4.5.4.3 AdaDelta | 136 · 136 · 137 | 4.6 |
| 4.5.5 Combining Parameter-Specific Learning and Momentum | 138 | 4.6 |
| 4.5.5.1 RMSProp with Nesterov Momentum · 4.5.5.2 Adam | 138 · 138 | 4.6 |
| **4.5.6 Gradient Clipping** | **139** | **4.3** |
| 4.5.7 Polyak Averaging | 139 | |
| 4.6 Second-Order Derivatives: The Newton Method | 140 | 4.7 |
| 4.6.1 Example: Newton Method in the Quadratic Bowl | 142 | 4.7 |
| 4.6.2 Example: Newton Method in a Non-Quadratic Function | 142 | 4.7 |
| 4.6.3 The Saddle-Point Problem with Second-Order Methods | 143 | 4.7 |
| 4.7 Fast Approximations of Newton Method | 145 | 4.7 |
| 4.7.1 Conjugate Gradient Method | 145 | |
| 4.7.2 Quasi-Newton Methods and BFGS | 148 | |
| 4.8 Batch Normalization | 150 | |

- **"Cliffs and Valleys" is 4.3.3 (p. 126). 4.3.2 is "The Vanishing and Exploding Gradient Problems" (p.
  124).** Gradient clipping has its own subsection, 4.5.6 (p. 139), not inside 4.3.3. 4.7 has only 4.7.1 and
  4.7.2 in the contents.
- Confidence: high for numbers, titles and pages. The same table appears in toy-2.3-2.4-2.6-facts.md F1.1.
- **Commonly misstated:** the 1st edition (2018) put this material in Chapter 3 ("Training Deep Neural
  Networks", §§3.4–3.5). Use only 2nd-ed numbers on pages.

**F1.2 Aggarwal's own wording (1st-edition slides, not the 2nd-ed text).** I could not read the paywalled
2nd-ed §4.3.3, §4.5 or §4.6, and found no free preview that reaches them (a Springer chapter preview normally
shows only the opening pages, here pp. 119–120; not checked). His site says the slides "are currently only
for the first edition in large part" (http://www.charuaggarwal.net/neural.htm). Read in his full deck
http://www.charuaggarwal.net/AllSlides.pdf (535 pages; deck "Gradient Ratios, Vanishing and Exploding
Gradient Problems ... Springer, 2018 Chapter 3, Section 3.4", deck "First-Order Gradient Descent Methods ...
Chapter 3, Section 3.5", deck "Second-Order Gradient Descent Methods ... Chapter 3, Section 3.5.5"):
- Cliffs (slide "Cliffs", deck p. 182): a 3-D loss surface with a plateau that drops off a cliff, annotated
  "GENTLE GRADIENT BEFORE CLIFF OVERSHOOTS", bullet: "Often occurs with the exploding gradient problem."
  (His picture shows the approach *from above*: a small gradient on the plateau sends the step off the
  edge. Pascanu's picture, §2 below, shows a step *on the wall* being thrown far.)
- Exploding gradients (p. 181): "Small finite change changes loss negligibly, but a slightly larger value
  might change loss drastically."
- Clipping (p. 186, "Gradient Clipping for Exploding Gradients"): "Value-based clipping: All partial
  derivatives outside ranges are set to range boundaries. – Norm-based clipping: The entire gradient vector
  is normalized by the L2-norm of the entire vector." and "Prevents an anomalous gradient explosion during the
  course of training."
- Momentum (p. 191, "Momentum Methods: Marble Rolling Down Hill"): "Use a friction parameter β ∈ (0, 1) to
  gain speed in direction of movement. V ⇐ βV − α ∂L/∂W; W ⇐ W + V".
- Nesterov (p. 193): "the gradients are computed at a point that would be reached after executing a
  β-discounted version of the previous step again" and "Put on the brakes as the marble reaches near bottom
  of hill."
- AdaGrad/RMSProp (pp. 194–196): AdaGrad "Absolute movements tend to slow down prematurely"; RMSProp
  "Absolute magnitudes of scaling factors do not grow with time." Adam (p. 198): "Adam is extremely popular
  method."
- Newton (p. 205): "Can solve quadratic approximation in one step from initial point W0", update
  "W* ⇐ W0 − H⁻¹[∇L(W0)]", and "Step-size not needed!" (p. 207): "Even computing the Hessian is difficult! –
  Inverting it is even more difficult". Saddle (p. 213): panels "f(x) = x³" (degenerate) and "f(x) = x² − y²"
  (saddle point), "Whether it is maximum or minimum depends on which direction we approach it from."
- Confidence: high that these are his slide words; medium as a guide to the 2nd-ed text. His slides use "α"
  for the learning rate and "β" for momentum; Goodfellow uses ε and α. A page should pick one and say so.

---

## 2. Cliffs and gradient clipping (toy 4.3)

**F2.1 Pascanu, Mikolov & Bengio 2013: citation and scope.** Razvan Pascanu, Tomas Mikolov, Yoshua Bengio,
"On the difficulty of training recurrent neural networks", *Proceedings of the 30th ICML*, PMLR 28(3):
1310–1318 (2013), https://proceedings.mlr.press/v28/pascanu13.html (PMLR page confirms "PMLR
28(3):1310-1318"); arXiv:1211.5063 (I read v2, "16 Feb 2013"). Both read in full for §§2–3.
- Abstract (both versions): "We propose a gradient norm clipping strategy to deal with exploding gradients
  and a soft constraint for the vanishing gradients problem."
- **Scope: recurrent networks only.** The title, the analysis (unrolled RNNs, dynamical systems) and every
  experiment (temporal order, addition and other pathological tasks; polyphonic music; character-level Penn
  Treebank) are RNNs. The paper makes no claim about feedforward networks.
- Confidence: high.

**F2.2 The cliff figure.** It is **Figure 6 in both the PMLR and the arXiv v2 version**, with the same
caption (PMLR PDF p. 4; arXiv PDF p. 5; the PMLR PDF prints no page numbers, so p. 4 corresponds to
proceedings p. 1313 if pagination runs straight through). Caption, verbatim from the rendered PMLR page:
"*Figure 6.* We plot the error surface of a single hidden unit recurrent network, highlighting the existence
of high curvature walls. The solid lines depicts standard trajectories that gradient descent might follow.
Using dashed arrow the diagram shows what would happen if the gradients is rescaled to a fixed size when its
norm is above a threshold." [sic, "depicts", "gradients is"]
- The model behind it (§2.3): "a simple one hidden unit model (eq. (8)) where we provide an initial state x₀
  and train the model to have a specific target value after 50 steps. Note that for simplicity we assume no
  input. x_t = wσ(x_{t−1}) + b (8). Fig. 6 shows the error surface E₅₀ = (σ(x₅₀) − 0.7)², where x₀ = .5 and σ
  to be the sigmoid function."
- Axes as plotted: "value of w" about 4.6 to 5.4, "value of b" about −2.8 to −2.0, error 0 to about 0.35
  (read off the figure; medium). **A toy could rebuild this exact surface** from eq. (8).
- Confidence: high (caption and equations checked against the rendered page).

**F2.3 What makes the wall, and why a step on it flies off.** §2.3, PMLR p. 4–5 (verbatim).
- Linear case: "with b = 0, i.e. x_t = x₀wᵗ. We have that ∂x_t/∂w = t x₀ w^{t−1} and ∂²x_t/∂w² = t(t−1) x₀
  w^{t−2}, implying that when the first derivative explodes, so does the second derivative."
- The hypothesis (their word): "If this bound is tight, we hypothesize that when gradients explode so does
  the curvature along v, leading to a wall in the error surface, like the one seen in Fig. 6."
- The fling: "This means that when stochastic gradient descent (SGD) reaches the wall and does a gradient
  descent step, it will be forced to jump across the valley moving perpendicular to the steep walls, possibly
  leaving the valley and disrupting the learning process."
- The fix, in pictures: "The dashed arrows in Fig. 6 correspond to ignoring the norm of this large step,
  ensuring that the model stays close to the wall. ... At the wall, a bounded norm step in the direction of
  the gradient therefore merely pushes us back inside the smoother low-curvature region besides the wall,
  whereas a regular gradient step would bring us very far, thus slowing or preventing further training."
- Their key assumption: "we assume that the valley is wide, as we have a large region around the wall where
  if we land we can rely on first order methods to move towards a local minima. The effectiveness of clipping
  provides indirect evidence".
- The dynamical-systems view (§2.2): the state space "is divided into basins of attraction"; Doya (1993)
  "hypothesizes that such bifurcation crossings could cause the gradients to explode"; Pascanu et al. argue
  instead that "This crossing of boundaries between basins of attraction is a local event and it is
  sufficient for the gradients to explode." Their Fig. 3 reuses Doya's one-unit example ("fixed recurrent
  weight of 5.0 and adjustable bias b").
- Conclusion (§5): "We put forward a hypothesis stating that when gradients explode we have a cliff-like
  structure in the error surface ... The effectiveness of our proposed solutions provides some indirect
  empirical evidence towards the validity of our hypothesis, though further investigations are required."
- Confidence: high. Note the words "wall" (body) and "cliff-like structure" (conclusion); the paper calls
  it a hypothesis with indirect evidence.

**F2.4 The clipping rule (Algorithm 1), and it keeps the direction.** §3.2, PMLR PDF p. 6, checked against
the rendered page: "As suggested in section 2.3, one mechanism to deal with the exploding gradient problem is
to rescale their norm whenever it goes over a threshold:"

    Algorithm 1 Pseudo-code for norm clipping
      ĝ ← ∂E/∂θ
      if ‖ĝ‖ ≥ threshold then
          ĝ ← (threshold / ‖ĝ‖) ĝ
      end if

- Direction: rescaling by the positive number threshold/‖ĝ‖ keeps the direction (my note, elementary).
  Their own words: "a bounded norm step in the direction of the gradient" (§2.3) and "we also move in a
  descent direction for the current mini-batch" (§3.2). Goodfellow states it outright (F2.10).
- arXiv v2 caption differs slightly: "Algorithm 1 Pseudo-code for norm clipping the gradients whenever they
  explode". Same rule.
- Confidence: high.

**F2.5 Choosing the threshold: the two versions say different things.**
- PMLR (§3.2): "The proposed clipping is simple and computationally efficient, but it does however introduce
  an additional hyper-parameter, namely the threshold. One good heuristic for setting this threshold is to
  look at statistics on the average norm over a sufficiently large number of updates. In our experience
  values from half to ten times this average can still yield convergence, though convergence speed can be
  affected."
- arXiv v2 (§3.2): same first two sentences, then: "In our experiments we have noticed that for a given task
  and model size, training is not very sensitive to this hyperparameter and the algorithm behaves well even
  for rather small thresholds." arXiv v2 also adds: "The algorithm can also be thought of as adapting the
  learning rate based on the norm of the gradient."
- What they used (PMLR §4.1.1): "When clipping the gradients, we used a threshold of 1." (with "a constant
  learning rate of 0.01 with no momentum", "minibatches of 20 examples", a 50-unit RNN).
- Confidence: high. Quote the PMLR version (the published one) and name it.

**F2.6 How Pascanu et al. credit Mikolov.** PMLR §3.1: "We would make a final note about the approach
proposed by Tomas Mikolov in his PhD thesis (Mikolov, 2012)(and implicitly used in the state of the art
results on language modelling (Mikolov et al., 2011)). It involves clipping the gradient's temporal
components element-wise (clipping an entry when it exceeds in absolute value a fixed threshold)." §3.2: "This
algorithm is similar to the one proposed by Tomas Mikolov and we only diverged from the original proposal in
an attempt to provide a better theoretical justification ... We regard this work as an investigation of why
clipping works. In practice both variants behave similarly." arXiv v2 adds after the first passage: "Clipping
has been shown to do well in practice and it forms the backbone of our approach."
- Confidence: high.

**F2.7 Mikolov's own words (the thesis).** Tomáš Mikolov, *Statistical Language Models Based on Neural
Networks*, PhD thesis, Brno University of Technology, 2012, http://www.fit.vutbr.cz/~imikolov/rnnlm/thesis.pdf,
§3.3.2 "Practical Advices for the Training", p. 37 (PDF p. 41).
- Quote: "the gradients propagated by BPTT can in some rare cases explode, that is, increase during
  backpropagation through the recurrent connections to such large values that the weights of the network get
  rewritten with meaningless values, causing the training to fail. ... A simple solution to the exploding
  gradient problem is to truncate values of the gradients. In my experiments, I did limit maximum size of
  gradients of errors that get accumulated in the hidden neurons to be in a range < −15; 15 >. This greatly
  increases stability of the training, and otherwise it would not be possible to train RNN LMs successfully on
  large data sets."
- So Mikolov clipped values (element-wise, to [−15, 15]) of the error gradients in the hidden neurons; he
  called it truncating. Goodfellow describes Mikolov's variant as clipping "the parameter gradient from a
  minibatch element-wise" (F2.10). The thesis wording points to the backpropagated errors at hidden units,
  which is closer to what Goodfellow attributes to Graves (2013). My reading; a page can say "element-wise
  clipping (Mikolov 2012)" safely.
- Confidence: high for the quote.

**F2.8 Goodfellow et al. §8.2.4 "Cliffs and Exploding Gradients".** Goodfellow, Bengio & Courville, *Deep
Learning* (MIT Press 2016), pp. 285–286, https://www.deeplearningbook.org/contents/optimization.html
- Quote: "Neural networks with many layers often have extremely steep regions resembling cliffs, as
  illustrated in figure 8.3. These result from the multiplication of several large weights together. On the
  face of an extremely steep cliff structure, the gradient update step can move the parameters extremely far,
  usually jumping off the cliff structure altogether. The cliff can be dangerous whether we approach it from
  above or from below, but fortunately its most serious consequences can be avoided using the gradient
  clipping heuristic described in section 10.11.1. The basic idea is to recall that the gradient specifies
  not the optimal step size, but only the optimal direction within an infinitesimal region. When the
  traditional gradient descent algorithm proposes making a very large step, the gradient clipping heuristic
  intervenes to reduce the step size, making it less likely to go outside the region where the gradient
  indicates the direction of approximately steepest descent. Cliff structures are most common in the cost
  functions for recurrent neural networks, because such models involve a multiplication of many factors, with
  one factor for each time step."
- Figure 8.3 caption (p. 285): "The objective function for highly nonlinear deep neural networks or for
  recurrent neural networks often contains sharp nonlinearities in parameter space resulting from the
  multiplication of several parameters. These nonlinearities give rise to very high derivatives in some
  places. When the parameters get close to such a cliff region, a gradient descent update can catapult the
  parameters very far, possibly losing most of the optimization work that has been done. Figure adapted with
  permission from Pascanu et al. (2013)."
- §8.2.5, p. 287: "Recurrent networks use the same matrix W at each time step, but feedforward networks do
  not, so even very deep feedforward networks can largely avoid the vanishing and exploding gradient problem
  (Sussillo, 2014)."
- Confidence: high.

**F2.9 Goodfellow et al. §10.11.1 "Clipping Gradients" (pp. 409–411)** and Figure 10.17,
https://www.deeplearningbook.org/contents/rnn.html
- Figure 10.17 caption (p. 409): "Example of the effect of gradient clipping in a recurrent network with two
  parameters w and b. Gradient clipping can make gradient descent perform more reasonably in the vicinity of
  extremely steep cliffs. These steep cliffs commonly occur in recurrent networks near where a recurrent
  network behaves approximately linearly. The cliff is exponentially steep in the number of time steps because
  the weight matrix is multiplied by itself once for each time step. (Left) Gradient descent without gradient
  clipping overshoots the bottom of this small ravine, then receives a very large gradient from the cliff
  face. The large gradient catastrophically propels the parameters outside the axes of the plot. (Right)
  Gradient descent with gradient clipping has a more moderate reaction to the cliff. While it does ascend the
  cliff face, the step size is restricted so that it cannot be propelled away from the steep region near the
  solution. Figure adapted with permission from Pascanu et al. (2013)." **This is toy 4.3's storyboard.**
- "A simple type of solution has been in use by practitioners for many years: clipping the gradient. There
  are different instances of this idea (Mikolov, 2012; Pascanu et al., 2013). One option is to clip the
  parameter gradient from a minibatch element-wise (Mikolov, 2012), just before the parameter update. Another
  is to clip the norm ||g|| of the gradient g (Pascanu et al., 2013) just before the parameter update: if
  ||g|| > v (10.48), g ← gv/||g|| (10.49), where v is the norm threshold".
- Direction (p. 410): "Because the gradient of all the parameters (including different groups of parameters,
  such as weights and biases) is renormalized jointly with a single scaling factor, the latter method has the
  advantage of guaranteeing that each step is still in the gradient direction, but experiments suggest that
  both forms work similarly." And: "With element-wise clipping, the direction of the update is not aligned
  with the true gradient or the minibatch gradient, but it is still a descent direction."
- Surprising line (p. 410): "In fact, even simply taking a random step when the gradient magnitude is above a
  threshold tends to work almost as well."
- The "heuristic" wording (p. 410): "traditional stochastic gradient descent uses an unbiased estimate of the
  gradient, while gradient descent with norm clipping introduces a heuristic bias that we know empirically to
  be useful."
- Confidence: high.

**F2.10 Clipping in large-model training (one example).** Brown et al., "Language Models are Few-Shot
Learners", NeurIPS 2020, arXiv:2005.14165, Appendix B "Details of Model Training": "To train all versions of
GPT-3, we use Adam with β1 = 0.9, β2 = 0.95, and ε = 10⁻⁸, we clip the global norm of the gradient at 1.0,
and we use cosine decay for learning rate".
- Note β2 = 0.95, not Adam's suggested 0.999 (F5.6): defaults get changed in practice.
- Confidence: high.

**F2.11 A theory for why clipping helps (one line).** Zhang, He, Sra & Jadbabaie, "Why Gradient Clipping
Accelerates Training: A Theoretical Justification for Adaptivity", ICLR 2020, arXiv:1905.11881 (v2 states
"Published as a conference paper at ICLR 2020"). Abstract: smoothness "can grow with the norm of the
gradient", and "Under the new condition, we prove that two popular methods, namely, gradient clipping and
normalized gradient, converge arbitrarily faster than gradient descent with fixed stepsize."
- Confidence: high for the abstract wording; the result holds under their relaxed smoothness condition.

---

## 3. Momentum: the heavy ball (toy 4.6)

**F3.1 Polyak 1964: citation.** Б. Т. Поляк, «О некоторых способах ускорения сходимости итерационных
методов», *Журнал вычислительной математики и математической физики* 4(5): 791–803 (1964), received
26.11.1962. English: B. T. Polyak, "Some methods of speeding up the convergence of iteration methods", *USSR
Computational Mathematics and Mathematical Physics* 4(5): 1–17 (1964), DOI
[10.1016/0041-5553(64)90137-5](https://doi.org/10.1016/0041-5553(64)90137-5) (Crossref confirms). Russian
full text free from Math-Net.Ru, https://www.mathnet.ru/eng/zvmmf7713 (read as page images). The English
translation is paywalled; not read.
- Confidence: high.

**F3.2 What Polyak proposed, and where.** The setting is iterative methods for a functional equation P(x) = 0
in a Banach space, not neural networks. p. 791: «Следует отметить, что все приводимые ниже методы применимы
и для задачи минимизации дифференцируемого функционала f(x) в гильбертовом пространстве, поскольку эта
задача сводится к решению уравнения grad f(x) = 0.» — "It should be noted that all the methods given below
also apply to minimizing a differentiable functional f(x) in Hilbert space, since that problem reduces to
solving the equation grad f(x) = 0."
- The method, p. 799 (rendered page): xⁿ⁺¹ = xⁿ − αP(xⁿ) + β(xⁿ − xⁿ⁻¹) (9), "and its continuous analogue"
  d²x/dt² = α₁ dx/dt + α₂P(x) (10). For a gradient P this is the momentum update: a gradient step plus β
  times the last step.
- Speed-up, p. 802: the gradient method converges like a geometric progression with ratio q₁ = (M − m)/(M + m),
  the two-step method (9) with q₂ = (√M − √m)/(√M + √m), where m and M bound the curvature; "Для больших p
  будет n₁ ≫ n₂, так что ускорение в этом случае весьма эффективно" — "For large p [= M/m] we get n₁ ≫ n₂
  [iterations needed], so the acceleration is very effective in this case."
- Confidence: high (translation mine).

**F3.3 Polyak named it the "heavy ball method" himself, in 1964.** p. 802 (rendered page): «Заметим, что
метод (10) описывается таким же уравнением, что и движение тела в потенциальном поле (так что метод (9) —
дискретный аналог (10) — можно назвать «методом тяжелого шарика»). Движение происходит не по направлению
силы (т. е. антиградиента) вследствие наличия инерции. Член β(xⁿ − xⁿ⁻¹), придающий инерционность движению,
будет приводить к движению по «существенным» направлениям — по «дну оврага» [11].» — "Note that method (10)
is described by the same equation as the motion of a body in a potential field (so method (9), the discrete
analogue of (10), can be called the 'heavy ball method'). The motion does not follow the direction of the
force (i.e. the antigradient) because of inertia. The term β(xⁿ − xⁿ⁻¹), which gives the motion inertia,
will lead to motion along the 'essential' directions, along the 'bottom of the ravine' [11]."
- Whether the English translation keeps "heavy ball": not checked.
- Confidence: high.

**F3.4 Polyak's practical notes (history-drawer gold).** pp. 802–803, rendered pages, my translations.
- Tuning: «Обычно β = 0.8 ÷ 0.99» — "Usually β = 0.8 to 0.99." Start with β = 0, "when convergence slows,
  add the β term. The slower the convergence, the closer to one β should be taken."
- Not always downhill: f(xⁿ) "does not necessarily change monotonically from iteration to iteration".
- Rolling past small dips: «Он будет «проскакивать» благодаря инерции небольшие минимумы» — "Thanks to
  inertia, it will 'skip over' small minima." He adds that a method close to (9) had been used "precisely for
  this purpose (and not for accelerating convergence)" in his ref. [12]: "Inomata, Cumada. On the golf method.
  ... Bull. Electrotechn. Lab., 1961, 25, № 7, 495–512" (as printed).
- Testing: «Проверка показала, что он действительно дает в большинстве случаев заметное ускорение (до
  10-кратного) по сравнению с градиентным методом» — "Testing showed that in most cases it does give a
  noticeable speed-up (up to tenfold) compared with the gradient method." And sometimes it is still too slow
  and one must use "more powerful (but, of course, more laborious)" methods, "for example Newton's method".
- **Polyak's own credit to an earlier source**, p. 800: «Метод (9) с постоянными α и β для задач линейной
  алгебры предложен Франкелем ([8] ...)» — "Method (9) with constant α and β for problems of linear algebra
  was proposed by Frankel ([8] ...)", where [8] is "S. Frankel. Convergence rates of iterative treatments of
  partial differential equations. Math. Tables and Other Aids Comput., 1950, 4, 65–75." He also says methods
  of type (9) with variable α, β (conjugate gradients among them) were "widely used in linear algebra".
- Confidence: high for what Polyak wrote. Frankel 1950 itself not read.

**F3.5 Momentum enters neural-network training: Rumelhart, Hinton & Williams 1986 (Nature).** "Learning
representations by back-propagating errors", *Nature* 323: 533–536 (9 Oct 1986), DOI
[10.1038/323533a0](https://doi.org/10.1038/323533a0) (Crossref confirms). Scan read at
https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf (rendered pages). p. 535:
- Quote: "The simplest version of gradient descent is to change each weight by an amount proportional to the
  accumulated ∂E/∂w, Δw = −ε∂E/∂w (8). This method does not converge as rapidly as methods which make use of
  the second derivatives, but it is much simpler and can easily be implemented by local computations in
  parallel hardware. It can be significantly improved, without sacrificing the simplicity and locality, by
  using an acceleration method in which the current gradient is used to modify the velocity of the point in
  weight space instead of its position Δw(t) = −ε∂E/∂w(t) + αΔw(t − 1) (9) where t is incremented by 1 for
  each sweep through the whole set of input-output cases, and α is an exponential decay factor between 0 and 1
  that determines the relative contribution of the current gradient and earlier gradients to the weight
  change."
- Values used: Fig. 1 caption (p. 534), "The values of the parameters in equation (9) were ε = 0.1 and
  α = 0.9" (the mirror-symmetry net, "1,425 sweeps"); Fig. 4 caption, "ε = 0.005 and α = 0.5 for the first 20
  sweeps and ε = 0.01 and α = 0.9 for the remaining sweeps".
- The Nature letter's four references do not include Polyak; the passage calls it "an acceleration method",
  not "momentum".
- Confidence: high.

**F3.6 The name "momentum term" (PDP chapter, same year).** Rumelhart, Hinton & Williams, "Learning internal
representations by error propagation", in Rumelhart & McClelland (eds.), *Parallel Distributed Processing*,
Vol. 1 (MIT Press 1986), pp. 318–362 (pages as given in the Nature letter's ref. 4). Scan at
https://web.stanford.edu/class/psych209a/ReadingsByDate/02_06/PDPVolIChapter8.pdf, p. 330 (rendered).
- Quote: "One way to increase the learning rate without leading to oscillation is to modify the generalized
  delta rule to include a *momentum* term. ... Δw_ji(n+1) = η(δ_pj o_pi) + αΔw_ji(n) (16) where the subscript n
  indexes the presentation number, η is the learning rate, and α is a constant which determines the effect of
  past weight changes on the current direction of movement in weight space. This provides a kind of momentum in
  weight space that effectively filters out high-frequency variations of the error-surface in the weight
  space. This is useful in spaces containing long ravines that are characterized by sharp curvature across the
  ravine and a gently sloping floor. ... In most of our simulations α was about 0.9."
- No Polyak citation (OCR search of the chapter found none).
- Confidence: high.

**F3.7 Modern textbook form.** Goodfellow et al. §8.3.2 "Momentum", pp. 292–295.
- "The method of momentum (Polyak, 1964) is designed to accelerate learning, especially in the face of high
  curvature, small but consistent gradients, or noisy gradients. The momentum algorithm accumulates an
  exponentially decaying moving average of past gradients and continues to move in their direction."
- Update (8.15–8.16), ε restored: v ← αv − ε∇_θ((1/m) Σᵢ L(f(x⁽ⁱ⁾; θ), y⁽ⁱ⁾)), θ ← θ + v.
- Top speed (p. 294), ε restored: "If the momentum algorithm always observes gradient g, then it will
  accelerate in the direction of −g, until reaching a terminal velocity where the size of each step is
  ε||g||/(1 − α). ... For example, α = 0.9 corresponds to multiplying the maximum speed by 10 relative to the
  gradient descent algorithm. Common values of α used in practice include 0.5, 0.9, and 0.99."
- Picture (p. 295): "We can think of the particle as being like a hockey puck sliding down an icy surface."
  Friction: "we add one other force, proportional to −v(t). In physics terminology, this force corresponds to
  viscous drag, as if the particle must push through a resistant medium such as syrup."
- Figure 8.5 caption (p. 293): "a poorly conditioned quadratic objective looks like a long, narrow valley or
  canyon with steep sides. Momentum correctly traverses the canyon lengthwise, while gradient steps waste time
  moving back and forth across the narrow axis of the canyon."
- Confidence: high. Hinton's 2012 slide uses a ball: "Imagine a ball on the error surface" (F5.4 source,
  slide p. 17); Aggarwal uses a marble (F1.2). Goodfellow does not say "heavy ball".

---

## 4. Nesterov momentum (toy 4.6)

**F4.1 Nesterov 1983: what the paper is.** Ю. Е. Нестеров, «Метод решения задачи выпуклого программирования
со скоростью сходимости O(1/k²)», *Доклады АН СССР* 269(3): 543–547 (1983), presented by L. V. Kantorovich
9 VII 1982, received 19.07.1982 (Math-Net.Ru record https://www.mathnet.ru/rus/dan46009; full text read as
page images). The English translation (commonly cited as *Soviet Mathematics Doklady* 27: 372–376) was not
checked.
- Aim, §1 (my translation): "The paper proposes a method for solving the convex programming problem in a
  Hilbert space E. Unlike most convex programming methods proposed before, this method builds a minimizing
  sequence of points {x_k} that is not relaxational [i.e. f need not decrease every step]. This feature makes it
  possible to minimize the computational cost of each step. At the same time, for this method one can obtain a
  rate-of-convergence estimate that cannot be improved on the class of problems considered".
- Assumption: f is convex with a Lipschitz gradient, ‖f′(x) − f′(y)‖ ≤ L‖x − y‖ (class C^{1,1}).
- The method (5), rendered page: α_k = 2^{−i}α_{k−1} (a step-halving search, (4)), x_k = y_k − α_k f′(y_k),
  a_{k+1} = (1 + √(4a_k² + 1))/2, y_{k+1} = x_k + (a_k − 1)(x_k − x_{k−1})/a_{k+1}. He calls the y-update a
  «"овражный" шаг» ("ravine" step) and notes the method "does not guarantee monotone decrease of f(x)".
- Theorem 1 (p. 544): f(x_k) − f* ≤ C/(k + 2)², C = 4L‖y₀ − x*‖².
- In words: a gradient step taken from an extrapolated point, for smooth convex functions, with an
  O(1/k²) guarantee. No neural networks, no "momentum" wording, no stochastic gradients.
- Confidence: high.

**F4.2 The deep-learning form is Sutskever et al.'s rewriting (2013).** Sutskever, Martens, Dahl & Hinton,
"On the importance of initialization and momentum in deep learning", ICML 2013, PMLR 28(3): 1139–1147
(PMLR page confirms), https://proceedings.mlr.press/v28/sutskever13.html, §2, pp. 2–3 of the PDF (rendered).
- Classical momentum: "The momentum method (Polyak, 1964), which we refer to as classical momentum (CM) ...
  v_{t+1} = μv_t − ε∇f(θ_t) (1), θ_{t+1} = θ_t + v_{t+1} (2)".
- Polyak's speed-up as they state it: "Polyak (1964) showed that CM can considerably accelerate convergence
  to a local minimum, requiring √R times fewer iterations than steepest descent to reach the same level of
  accuracy, where R is the condition number of the curvature at the minimum and μ is set to
  (√R − 1)/(√R + 1)."
- Nesterov: "for general smooth (non-strongly) convex functions and a deterministic gradient, NAG achieves a
  global convergence rate of O(1/T²) (versus the O(1/T) of gradient descent) ... While NAG is not typically
  thought of as a type of momentum, it indeed turns out to be closely related to classical momentum, differing
  only in the precise update of the velocity vector v ... Specifically, as shown in the appendix, the NAG update
  may be rewritten as: v_{t+1} = μv_t − ε∇f(θ_t + μv_t) (3), θ_{t+1} = θ_t + v_{t+1} (4)".
- The look-ahead, §2.1: "while CM computes the gradient update from the current position θ_t, NAG first
  performs a partial update to θ_t, computing θ_t + μv_t, which is similar to θ_{t+1}, but missing the as yet
  unknown correction. This benign-looking difference seems to allow NAG to change v in a quicker and more
  responsive way, letting it behave more stably than CM in many situations, especially for higher values of
  μ."
- Noise caveat, same page: "the theory predicts that any advantages in terms of asymptotic local rate of
  convergence will be lost" with stochastic gradients, but the "transient phase" matters more for deep nets.
- Confidence: high.

**F4.3 Who suggested it for neural nets.** Hinton's Coursera Lecture 6c slide "A better type of momentum
(Nesterov 1983)" (deck in F5.4, slide p. 20): "Ilya Sutskever (2012 unpublished) suggested a new form of
momentum that often works better. – Inspired by the Nesterov method for optimizing convex functions. • First
make a big jump in the direction of the previous accumulated gradient. • Then measure the gradient where you
end up and make a correction. – Its better to correct a mistake after you have made it!" [sic, "Its"]
- Goodfellow §8.3.3, p. 296: "Sutskever et al. (2013) introduced a variant of the momentum algorithm that was
  inspired by Nesterov's accelerated gradient method (Nesterov, 1983, 2004). ... With Nesterov momentum, the
  gradient is evaluated after the current velocity is applied. ... In the convex batch gradient case, Nesterov
  momentum brings the rate of convergence of the excess error from O(1/k) (after k steps) to O(1/k²) as shown
  by Nesterov (1983). Unfortunately, in the stochastic gradient case, Nesterov momentum does not improve the
  rate of convergence."
- Confidence: high.

---

## 5. Per-parameter step sizes: AdaGrad, RMSProp, Adam (toy 4.6)

**F5.1 AdaGrad.** Duchi, Hazan & Singer, "Adaptive Subgradient Methods for Online Learning and Stochastic
Optimization", *JMLR* 12: 2121–2159 (2011; "Submitted 3/10; Revised 3/11; Published 7/11"),
https://jmlr.org/papers/v12/duchi11a.html. Footnote: "A preliminary version of this work was published in
COLT 2010."
- Motivation (abstract): "Metaphorically, the adaptation allows us to find needles in haystacks in the form
  of very predictive but rarely seen features." Introduction: "It is often the case, however, that
  infrequently occurring features are highly informative and discriminative. ... Informally, our procedures
  give frequently occurring features very low learning rates and infrequent features high learning rates,
  where the intuition is that each time an infrequent feature is seen, the learner should 'take notice.'"
- The diagonal update, §1.1, eq. (1): x_{t+1} = Π_X^{diag(G_t)^{1/2}} (x_t − η diag(G_t)^{−1/2} g_t), with
  G_t = Σ_{τ=1}^t g_τ g_τᵀ. "Both the inverse and root of diag(G_t) can be computed in linear time." Per
  coordinate (my restatement, since diag(G_t)ᵢᵢ = Σ_τ g²_{τ,i}): each parameter's step is η times its gradient
  divided by the square root of the running sum of its own squared gradients.
- Setting: online learning and stochastic **convex** optimization, with regret bounds. Not neural networks.
- Confidence: high.

**F5.2 Concurrent work.** McMahan & Streeter, "Adaptive Bound Optimization for Online Convex Optimization",
COLT 2010, arXiv:1002.4908 (abstract read). Duchi et al. §1.2: "in a independent work, performed
concurrently to the research presented in this paper, McMahan and Streeter (2010) study competitive ratios"
[sic, "a independent"], and §1.4 "Related Work": "In concurrent work, McMahan and Streeter (2010) propose and analyze an
algorithm which is very similar to some of the algorithms presented in this paper."
- Confidence: high for the quotes; COLT venue as commonly cited (arXiv record does not print it; medium).

**F5.3 AdaGrad's steps only shrink.**
- Zeiler, "ADADELTA: An Adaptive Learning Rate Method", arXiv:1212.5701 (22 Dec 2012), §3: "In the ADAGRAD
  method the denominator accumulates the squared gradients from each iteration starting at the beginning of
  training. Since each term is positive, this accumulated sum continues to grow throughout training,
  effectively shrinking the learning rate on each dimension. After many iterations, this learning rate will
  become infinitesimally small." §2.2.2: "eventually decreasing to zero and stopping training completely."
- Goodfellow §8.5.1, p. 303: "Empirically, however, for training deep neural network models, the
  accumulation of squared gradients from the beginning of training can result in a premature and excessive
  decrease in the effective learning rate. AdaGrad performs well for some but not all deep learning models."
- Confidence: high.

**F5.4 RMSProp, from the lecture slides.** Geoffrey Hinton with Nitish Srivastava and Kevin Swersky, *Neural
Networks for Machine Learning* (Coursera), Lecture 6 slides, https://www.cs.toronto.edu/~hinton/coursera/lecture6/lec6.pdf
(byte-identical to the copy at https://www.cs.toronto.edu/~tijmen/csc321/slides/lecture_slides_lec6.pdf; I
compared the files). Slide page numbers are positions in that 31-page PDF.
- Lecture 6e title slide (p. 26): "rmsprop: Divide the gradient by a running average of its recent magnitude".
- Overview slide "Four ways to speed up mini-batch learning" (p. 15): "rmsprop: Divide the learning rate for a
  weight by a running average of the magnitudes of recent gradients for that weight. – This is the mini-batch
  version of just using the sign of the gradient."
- Slide "rmsprop: A mini-batch version of rprop" (p. 29), verbatim from the rendered slide: "rprop is
  equivalent to using the gradient but also dividing by the size of the gradient. – The problem with
  mini-batch rprop is that we divide by a different number for each mini-batch. So why not force the number
  we divide by to be very similar for adjacent mini-batches? • rmsprop: Keep a moving average of the squared
  gradient for each weight MeanSquare(w, t) = 0.9 MeanSquare(w, t−1) + 0.1 (∂E/∂w (t))² • Dividing the
  gradient by √MeanSquare(w, t) makes the learning work much better (Tijmen Tieleman, unpublished)."
- Further developments (p. 30): "Combining rmsprop with standard momentum – Momentum does not help as much as
  it normally does. Needs more investigation."
- Lineage: the lecture presents rmsprop as a mini-batch fix for **rprop** (slides pp. 27–29). AdaGrad is not
  mentioned anywhere in the deck (text search). Goodfellow instead frames RMSProp as modifying AdaGrad
  (F5.5).
- Confidence: high.

**F5.5 How RMSProp is cited, and its status.** Kingma & Ba cite it as "Tieleman, T. and Hinton, G. Lecture
6.5 - RMSProp, COURSERA: Neural Networks for Machine Learning. Technical report, 2012." Goodfellow §8.5.2,
p. 303: "The RMSProp algorithm (Hinton, 2012) modifies AdaGrad to perform better in the nonconvex setting by
changing the gradient accumulation into an exponentially weighted moving average", with bibliography entry
"Hinton, G. (2012). Neural networks for machine learning. Coursera, video lectures." Goodfellow p. 305:
"Empirically, RMSProp has been shown to be an effective and practical optimization algorithm for deep neural
networks. It is currently one of the go-to optimization methods".
- "Lecture 6e" (slides) = "Lecture 6.5" (citations): the fifth part of lecture 6.
- I found no peer-reviewed paper introducing RMSProp; every source I read cites the lecture. The year 2012
  comes from these citations (the slides are undated).
- Confidence: high for the citation forms; medium for "never published as a paper" (an absence).

**F5.6 Adam: Algorithm 1 and defaults.** Kingma & Ba, "Adam: A Method for Stochastic Optimization", ICLR
2015, arXiv:1412.6980 (read v9, 30 Jan 2017, "Published as a conference paper at ICLR 2015"), p. 2,
rendered.
- Caption: "Algorithm 1: Adam, our proposed algorithm for stochastic optimization. ... Good default settings
  for the tested machine learning problems are α = 0.001, β₁ = 0.9, β₂ = 0.999 and ε = 10⁻⁸. All operations
  on vectors are element-wise."
- Loop body: "t ← t + 1; g_t ← ∇_θ f_t(θ_{t−1}) (Get gradients w.r.t. stochastic objective at timestep t);
  m_t ← β₁·m_{t−1} + (1 − β₁)·g_t (Update biased first moment estimate); v_t ← β₂·v_{t−1} + (1 − β₂)·g_t²
  (Update biased second raw moment estimate); m̂_t ← m_t/(1 − β₁ᵗ) (Compute bias-corrected first moment
  estimate); v̂_t ← v_t/(1 − β₂ᵗ) (Compute bias-corrected second raw moment estimate); θ_t ← θ_{t−1} − α·m̂_t/
  (√v̂_t + ε) (Update parameters)", with m₀ = 0, v₀ = 0.
- Name: "the name Adam is derived from adaptive moment estimation." It aims to "combine the advantages of two
  recently popular methods: AdaGrad (Duchi et al., 2011), which works well with sparse gradients, and RMSProp
  (Tieleman & Hinton, 2012), which works well in on-line and non-stationary settings".
- Confidence: high.

**F5.7 Adam: bias correction and the step-size bound.**
- Why correct (p. 2): "these moving averages are initialized as (vectors of) 0's, leading to moment estimates
  that are biased towards zero, especially during the initial timesteps, and especially when the decay rates
  are small (i.e. the βs are close to 1). The good news is that this initialization bias can be easily
  counteracted". §3 shows E[v_t] = E[g_t²]·(1 − β₂ᵗ) + ζ and: "What is left is the term (1 − β₂ᵗ) which is
  caused by initializing the running average with zeros. In algorithm 1 we therefore divide by this term to
  correct the initialization bias."
- Step bound (§2.1, pp. 2–3, rendered): "Assuming ε = 0, the effective step taken in parameter space at
  timestep t is Δ_t = α·m̂_t/√v̂_t. The effective stepsize has two upper bounds: |Δ_t| ≤ α·(1 − β₁)/√(1 − β₂)
  in the case (1 − β₁) > √(1 − β₂), and |Δ_t| ≤ α otherwise. ... The effective magnitude of the steps taken in
  parameter space at each timestep are approximately bounded by the stepsize setting α, i.e., |Δ_t| ⪅ α. This
  can be understood as establishing a *trust region* around the current parameter value". Also: "rescaling the
  gradients g with factor c will scale m̂_t with a factor c and v̂_t with a factor c², which cancel out".
- Toy relevance (my note): because each step is roughly α long whatever the slope, Adam does not get flung
  off a cliff the way plain gradient descent does. That is the "approximately bounded" claim, not a guarantee
  for every step: with the defaults (1 − β₁ = 0.1 > √(1 − β₂) ≈ 0.0316) the worst-case bound is
  α·0.1/0.0316 ≈ 3.16α (computed).
- Confidence: high for quotes; the 3.16 figure is computed.

**F5.8 Adam can fail to converge: Reddi, Kale & Kumar 2018.** "On the Convergence of Adam and Beyond", ICLR
2018; read as arXiv:1904.09237 (posted 19 Apr 2019, header "Published as a conference paper at ICLR 2018").
OpenReview forum id ryQu7f-RZ as commonly cited; the OpenReview page blocked my fetch (unverified id).
- Abstract: "We provide an explicit example of a simple convex optimization setting where ADAM does not
  converge to the optimal solution, and describe the precise problems with the previous analysis of ADAM
  algorithm."
- The example (§3): "Consider the following simple sequence of linear functions for F = [−1, 1]: f_t(x) = Cx
  for t mod 3 = 1, −x otherwise, where C > 2. For this function sequence, it is easy to see that the point
  x = −1 provides the minimum regret. Suppose β₁ = 0 and β₂ = 1/(1 + C²). We show that ADAM converges to a
  highly suboptimal solution of x = +1 for this setting. ... The algorithm obtains the large gradient C once
  every 3 steps, and while the other 2 steps it observes the gradient −1, which moves the algorithm in the wrong
  direction." And: "These examples of non-convergence contradict the claim of convergence in (Kingma & Ba,
  2015)".
- Not just odd settings (rendered p. 4–5): "Theorem 2. For any constant β₁, β₂ ∈ [0, 1) such that β₁ < √β₂,
  there is an online convex optimization problem where ADAM has non-zero average regret". "Theorem 3. For any
  constant β₁, β₂ ∈ [0, 1) such that β₁ < √β₂, there is a stochastic convex optimization problem for which
  ADAM does not converge to the optimal solution." They note "the condition β₁ < √β₂ is benign and is typically
  satisfied in the parameter settings used in practice." (The defaults satisfy it: 0.9 < √0.999 ≈ 0.9995,
  computed.)
- The proof error: "we point out a problem with the proof of convergence of the ADAM algorithm given by Kingma
  & Ba (2015)"; the quantity Γ_{t+1} (change in inverse learning rate) is ⪰ 0 for SGD and AdaGrad but "can
  potentially be indefinite" for ADAM and RMSPROP. Their fix: AMSGrad (Algorithm 2), which keeps the maximum
  of past v_t.
- Their own caveat: "while the example of non-convergence is carefully constructed to demonstrate the
  problems in ADAM, it is not unrealistic to imagine scenarios where such an issue can at the very least slow
  down convergence."
- Confidence: high.

---

## 6. "No optimizer always wins" (toy 4.6's challenge)

**F6.1 The textbook statement.** Goodfellow §8.5.4 "Choosing the Right Optimization Algorithm", pp. 306–307:
"At this point, a natural question is: which algorithm should one choose? Unfortunately, there is currently no
consensus on this point. Schaul et al. (2014) presented a valuable comparison of a large number of
optimization algorithms across a wide range of learning tasks. While the results suggest that the family of
algorithms with adaptive learning rates (represented by RMSProp and AdaDelta) performed fairly robustly, no
single best algorithm has emerged. Currently, the most popular optimization algorithms actively in use include
SGD, SGD with momentum, RMSProp, RMSProp with momentum, AdaDelta, and Adam. The choice of which algorithm to
use, at this point, seems to depend largely on the user's familiarity with the algorithm (for ease of
hyperparameter tuning)." Schaul, Antonoglou & Silver (2014), "Unit tests for stochastic optimization", ICLR
(per Goodfellow's bibliography; not read).
- Confidence: high.

**F6.2 The large benchmark.** Schmidt, Schneider & Hennig, "Descending through a Crowded Valley —
Benchmarking Deep Learning Optimizers", ICML 2021, PMLR 139: 9367–9376 (PMLR page confirms),
https://proceedings.mlr.press/v139/schmidt21a.html. ("fi" ligatures restored; the text layer drops them.)
- Abstract: "Analyzing more than 50,000 individual runs, we contribute the following three points: (i)
  Optimizer performance varies greatly across tasks. (ii) We observe that evaluating multiple optimizers with
  default parameters works approximately as well as tuning the hyperparameters of a single, fixed optimizer.
  (iii) While we cannot discern an optimization method clearly dominating across all tested tasks, we identify
  a significantly reduced subset of specific optimizers and parameter choices that generally lead to
  competitive results in our experiments: ADAM remains a strong contender, with newer methods failing to
  significantly and consistently outperform it."
- Scope: "We evaluate fifteen optimizers on eight deep learning problems using four different schedules";
  "our main benchmark consists of 53,760 unique training curves". Results: "There is no single optimizer
  that dominates its competitors across all tasks."
- Confidence: high. Scope inside the claim: fifteen optimizers, eight problems (DeepOBS).

**F6.3 The method can change the answer, not just the speed.** Wilson, Roelofs, Stern, Srebro & Recht, "The
Marginal Value of Adaptive Gradient Methods in Machine Learning", NeurIPS (NIPS) 2017,
https://proceedings.neurips.cc/paper/2017/hash/81b3833e2504647f9d794f7d7b9bf341-Abstract.html (PDF read).
- Abstract: "We construct an illustrative binary classification problem where the data is linearly
  separable, GD and SGD achieve zero test error, and AdaGrad, Adam, and RMSProp attain test errors arbitrarily
  close to half. ... We observe that the solutions found by adaptive methods generalize worse (often
  significantly worse) than SGD, even when these solutions have better training performance."
- Findings (§4): "(iii) Adaptive methods often display faster initial progress on the training set, but
  their performance quickly plateaus on the development set. (iv) Though conventional wisdom suggests that Adam
  does not require tuning, we find that tuning the initial learning rate and decay scheme for Adam yields
  significant improvements over its default settings in all cases."
- Confidence: high. This is about generalization on their tasks, a different axis from the toy's race to
  the bottom. Schmidt et al. 2021 (F6.2) found Adam competitive; the two papers measure different things.

**F6.4 Hinton's 2012 summary slide.** Lecture 6 deck (F5.4), last slide, "Summary of learning methods for
neural networks": "Why there is no simple recipe: Neural nets differ a lot: – Very deep nets (especially ones
with narrow bottlenecks). – Recurrent nets. – Wide shallow nets. Tasks differ a lot: – Some require very
accurate weights, some don't. – Some have many very rare cases (e.g. words)."
- Confidence: high.

**F6.5 The No Free Lunch theorem, and why a page should not lean on it.** Wolpert & Macready, "No Free Lunch
Theorems for Optimization", *IEEE Transactions on Evolutionary Computation* 1(1): 67–82 (April 1997), DOI
[10.1109/4235.585893](https://doi.org/10.1109/4235.585893) (Crossref confirms); PDF read (UBC course copy).
- Abstract: "A number of 'no free lunch' (NFL) theorems are presented which establish that for any
  algorithm, any elevated performance over one class of problems is offset by performance over another
  class."
- p. 69–70: "This theorem explicitly demonstrates that what an algorithm gains in performance on one class of
  problems is necessarily offset by its performance on the remaining problems; that is the only way that all
  algorithms can have the same [f]-averaged performance."
- Its assumptions (§II): "We restrict attention to combinatorial optimization in which the search space ...
  is finite. We further assume that the space of possible 'cost' values is also finite." The result is an
  average over **all** cost functions on that space, for black-box search.
- My analysis (not a quote): real training losses are a tiny, highly structured slice of "all functions", so
  NFL says nothing about which optimizer wins on the problems we meet, and gradient methods use derivative
  information the black-box framing leaves out. The toy's honest claim is empirical: on *these* hills the
  winner changes (F6.1–F6.2), not "a theorem forbids a universal winner".
- Confidence: high for quotes; the misapplication point is my reading.

---

## 7. Newton's method (toy 4.7)

**F7.1 History: Newton, Raphson, Simpson (Ypma 1995).** Tjalling J. Ypma, "Historical Development of the
Newton–Raphson Method", *SIAM Review* 37(4): 531–551 (Dec 1995), DOI
[10.1137/1037125](https://doi.org/10.1137/1037125) (Crossref confirms). Read in full (JSTOR scan); quotes
checked on rendered pages.
- Abstract (p. 531): "It is shown how Newton's formulation differed from the iterative process of Raphson,
  and that Simpson was the first to give a general formulation, in terms of fluxional calculus, applicable to
  nonpolynomial equations. Simpson's extension of the method to systems of equations is exhibited."
- **Newton** (§4, p. 537): "Newton's tract *De analysi per aequationes numero terminorum infinitas* ...,
  probably dating from mid 1669, ... is the first recorded discussion by Newton of what we may recognize as an
  instance of the Newton–Raphson method (1.1), although the formulation differs considerably from the now
  conventional form, the computations are much more tedious than in the current formulation, and the method is
  given only in the context of solving a polynomial equation. No calculus is used in the presentation". p. 538:
  "De analysi was not published until 1711"; "The earliest printed account of Newton's method ... is in
  chapter 94 of John Wallis' *A Treatise of Algebra both Historical and Practical*, London, 1685." Newton's
  worked example is x³ − 2x − 5 = 0 (Ypma p. 547: "The equation x³ − 2x − 5 = 0 was previously discussed in
  §4").
- **Raphson** (§7, pp. 546–547): "In 1690 Joseph Raphson (1648–1712?) published a tract *Analysis aequationum
  universalis* in which he presented a new method for solving polynomial equations." "The two methods are
  mathematically equivalent; the distinction between Raphson's computations and those of Newton is that
  Raphson uses (7.1) repeatedly, applied to successively more accurate estimates g of the solution and without
  the need to generate intermediate polynomials as Newton did." "Thus Raphson essentially used (1.1), but as in
  Newton's presentation, Raphson proceeded purely algebraically rather than using the rules of calculus".
- **Simpson** (§8, pp. 548–549): in his *Essays* (London, 1740), "This is the first formulation of the iterative
  method for general nonlinear equations, based on the use of fluxional calculus." Simpson's CASE II, "When
  there are two Equations given, and as many Quantities (x and y) to be determined", is "the technique now
  generally referred to as 'Newton's Method' for systems of nonlinear equations, restricted to the case of two
  such equations."
- **Optimization: Simpson 1737, not 1740** (p. 550): "In *A New Treatise of Fluxions*, published in 1737, he
  gives what may be the first example of maximizing a function of several variables, obtaining the maximum by
  essentially setting the gradient of the function equal to zero." And: "The idea of setting the gradient equal
  to zero, combined with the use of 'Newton's Method' to solve the resulting system of nonlinear equations, is a
  key ingredient of many techniques for solving unconstrained optimization problems."
- The modern formula (p. 549): "The formulation of the method using the now familiar f′(x) calculus notation
  of (1.1) was published by Lagrange in 1798 ... In Fourier's 1831 *Analyse des Équations Déterminées* the
  method is described as 'le méthode newtonienne,' and no mention is made of the contributions of either
  Raphson or Simpson. This attribution in the influential book by Fourier is probably a major source of the
  subsequent lack of recognition".
- Conclusion (p. 550): "In the light of this historical development it would seem that the
  Newton–Raphson–Simpson method is a designation more nearly representing the facts of history in reference to
  this method which 'lurks inside millions of modern computer programs, and is printed with Newton's name
  attached in so many textbooks' [17]."
- Confidence: high. (The brief's "Simpson 1740 ... and optimization" needs splitting: equations and systems
  1740; the max/min example 1737.)

**F7.2 Corroboration.** Peter Deuflhard, "A Short History of Newton's Method", *Documenta Mathematica*, Extra
Volume ISMP "Optimization Stories" (2012) 25–30, DOI [10.4171/dms/6/7](https://doi.org/10.4171/dms/6/7)
(Crossref confirms); free at https://ems.press/content/book-chapter-files/27348?nt=1. "In 1740, Thomas Simpson
(1710–1761) actually introduced derivatives ('fluxiones') ... He wrote down the true iteration for one
(nonpolynomial) equation and for a system of two equations in two unknowns thus making the correct extension to
systems for the first time." His suggested names: "For scalar equations, one might speak of the Newton–Raphson
method. • For more general equations, the name Newton–Simpson method would be more appropriate." Epigraph:
"If an algorithm converges unreasonably fast, it must be Newton's method. John Dennis (private communication)".
- Confidence: high.

**F7.3 Newton for minimizing: one step to the bottom of a bowl.** Goodfellow et al.
- §4.3.1, p. 90, https://www.deeplearningbook.org/contents/numerical.html: "If we then solve for the
  critical point of this function, we obtain x* = x⁽⁰⁾ − H(f)(x⁽⁰⁾)⁻¹∇ₓf(x⁽⁰⁾). (4.12) When f is a positive
  definite quadratic function, Newton's method consists of applying equation 4.12 once to jump to the minimum of
  the function directly. When f is not truly quadratic but can be locally approximated as a positive definite
  quadratic, Newton's method consists of applying equation 4.12 multiple times."
- §4.5 example, p. 94: "because the true function is quadratic, the quadratic approximation employed by
  Newton's method is exact, and the algorithm converges to the global minimum in a single step."
- §8.6.1, pp. 307–308: θ* = θ₀ − H⁻¹∇_θJ(θ₀) (8.27). "Thus for a locally quadratic function (with positive
  definite H), by rescaling the gradient by H⁻¹, Newton's method jumps directly to the minimum."
- Confidence: high. Nocedal & Wright not read (not needed).

**F7.4 Toy check (computed).** Bowl f(x) = ½xᵀAx − bᵀx with A = [[3, 1], [1, 2]] (positive definite),
b = (1, −1). From x₀ = (4, −3): gradient g₀ = Ax₀ − b, Newton step x₁ = x₀ − A⁻¹g₀ = (0.6, −0.8), which equals
the true minimizer A⁻¹b = (0.6, −0.8). Any start gives the same one-step landing (algebra: x₀ − A⁻¹(Ax₀ − b) =
A⁻¹b). numpy, 23 Dec 2026.

**F7.5 At a saddle, Newton heads for the saddle.** Goodfellow et al.
- §4.3.1, p. 90: "Iteratively updating the approximation and jumping to the minimum of the approximation can
  reach the critical point much faster than gradient descent would. This is a useful property near a local
  minimum, but it can be a harmful property near a saddle point. As discussed in section 8.2.3, Newton's method
  is only appropriate when the nearby critical point is a minimum (all the eigenvalues of the Hessian are
  positive), whereas gradient descent is not attracted to saddle points unless the gradient points toward them."
- §8.2.3, p. 284: "For Newton's method, saddle points clearly constitute a problem. Gradient descent is
  designed to move 'downhill' and is not explicitly designed to seek a critical point. Newton's method,
  however, is designed to solve for a point where the gradient is zero. Without appropriate modification, it
  can jump to a saddle point." p. 285: "Maxima are much like saddle points from the perspective of optimization—
  many algorithms are not attracted to them, but unmodified Newton's method is."
- §8.6.1, p. 308: "If the eigenvalues of the Hessian are not all positive, for example, near a saddle point,
  then Newton's method can actually cause updates to move in the wrong direction. This situation can be avoided
  by regularizing the Hessian. Common regularization strategies include adding a constant, α, along the
  diagonal of the Hessian." θ* = θ₀ − [H(f(θ₀)) + αI]⁻¹∇_θf(θ₀) (8.28), used in "the Levenberg-Marquardt
  algorithm (Levenberg, 1944; Marquardt, 1963)". Then p. 309: "When strong negative curvature is present, α may
  need to be so large that Newton's method would make smaller steps than gradient descent with a properly chosen
  learning rate."
- Saddle picture, Figure 4.5 caption (p. 88): "A saddle point containing both positive and negative curvature.
  The function in this example is f(x) = x₁² − x₂²."
- Confidence: high.

**F7.6 Toy check at the saddle (computed).** f(x, y) = x² − y² (Goodfellow Fig. 4.5, Aggarwal slide p. 213).
Gradient (2x, −2y); Hessian diag(2, −2). Newton step: (x, y) − H⁻¹(2x, −2y) = (x, y) − (x, y) = (0, 0): it
lands exactly on the saddle in one step from any start, e.g. (0.7, 0.4) → (0, 0). One gradient step with
η = 0.1 from (0.7, 0.4) goes to (0.56, 0.48): closer in x, farther in y, i.e. sliding off the saddle downhill.
numpy, 23 Dec 2026. Dauphin et al.'s Fig. 2 uses the same idea with "classical saddle structure 5x²−y²".

---

## 8. Saddle points in high dimensions (toy 4.7)

**F8.1 Dauphin et al. 2014: citation and headline.** Dauphin, Pascanu, Gulcehre, Cho, Ganguli & Bengio,
"Identifying and attacking the saddle point problem in high-dimensional non-convex optimization", NeurIPS
(NIPS) 2014, https://proceedings.neurips.cc/paper/2014/hash/04192426585542c54b96ba14445be996-Abstract.html
(proceedings PDF read); arXiv:1406.2572.
- Abstract: "Here we argue, based on results from statistical physics, random matrix theory, neural network
  theory, and empirical evidence, that a deeper and more profound difficulty originates from the proliferation
  of saddle points, not local minima, especially in high dimensional problems of practical interest. Such
  saddle points are surrounded by high error plateaus that can dramatically slow down learning, and give the
  illusory impression of the existence of a local minimum."
- Confidence: high. Note the verb: "argue".

**F8.2 The evidence, and its scale.**
- Theory (§2): Bray and Dean (2007) studied "critical points of random Gaussian error functions on high
  dimensional continuous domains"; critical points "concentrate on a monotonically increasing curve" of error
  against index α ("the fraction of negative eigenvalues of the Hessian at the critical point"). "This implies
  that critical points with error much larger than that of the global minimum, are exponentially likely to be
  saddle points". Random matrices: "As N grows it becomes exponentially unlikely to randomly pick all
  eigenvalues to be positive or negative, and therefore most critical points are saddle points." Plus neural
  network theory: Baldi & Hornik (1989) on linear hidden layers, Saxe et al., Saad & Solla.
- Their own measurement (§3): "To our knowledge, this is the first attempt to measure the relevant statistical
  properties of neural network error surfaces ... We used a small MLP trained on a down-sampled version of MNIST
  and CIFAR-10. Newton method was used to identify critical points of the error function." §7.1: "Both MNIST
  and CIFAR-10 were downsampled to be of size 10×10." Result: "This empirical test confirms that the
  observations by Bray and Dean (2007) qualitatively hold for neural networks. Critical points concentrate along
  a monotonically increasing curve in the ε–α plane." (ε = error; the symbol is dropped by the text layer.)
  Figure 1: (a), (c) critical points in the error–index plane; (b), (d) Hessian eigenvalue distributions.
- Larger tests (§7.2–7.3): a deep autoencoder "having seven hidden layers" on full MNIST, using a Krylov
  subspace "with 500 subspace vectors", where saddle-free Newton took SGD's stalled MSE of 1.0 to "the
  state-of-the-art MSE of 0.57 compared to the previous best error of 0.69 achieved by the Hessian-Free method
  (Martens, 2010)"; and "a small recurrent neural network having 120 hidden units for the task of
  character-level language modeling on Penn Treebank corpus".
- Confidence: high.

**F8.3 Newton is attracted to saddles (their wording).** §1: "However, the Newton method does not treat
saddle points appropriately; as argued below, saddle-points instead become attractive under the Newton
dynamics." §4: "The Newton method solves the slowness problem by rescaling the gradients in each direction
with the inverse of the corresponding eigenvalue, yielding the step −Δvᵢ. However, this approach can result in
moving toward the saddle point. Specifically, if an eigenvalue is negative, the Newton step moves along the
eigenvector in a direction opposite to the gradient descent step, and thus moves in the direction of θ*. θ*
becomes an attractor for the Newton method (see Fig. 2), which can get stuck in this saddle point and not
converge to a local minima." Gradient descent by contrast: "A step of the gradient descent method always
points away from the saddle point close to it ... The drawback of the gradient descent method is not the
direction, but the size of the step along each eigenvector."
- Confidence: high.

**F8.4 Saddle-free Newton and its cost.** §6: "rescale the gradient along each eigen-direction eᵢ by 1/|λᵢ|.
This achieves the same optimal rescaling as the Newton method, while preserving the sign of the gradient,
thereby turning saddle points into repellers, not attractors, of the learning dynamics." Step Δθ = −∇f|H|⁻¹
(5). "It is identical to the Newton method when the Hessian is positive definite, but unlike the Newton method,
it can escape saddle points." Cost: "The exact implementation of this algorithm is intractable in a high
dimensional problem, because it requires the exact computation of the Hessian. Instead we use an approach
similar to Krylov subspace descent (Vinyals and Povey, 2012). ... The k Krylov subspace vectors V are found
through Lanczos iteration of the Hessian." They note the |H| idea "was suggested before" (Nocedal & Wright ch.
3.4; Murray 2010) but call it previously "heuristic and theoretically unjustified".
- Confidence: high.

**F8.5 What is argued vs. shown.** Argued from theory for random Gaussian functions: saddles outnumber minima
exponentially and high-error minima are rare. Shown: in small networks on 10×10 images, measured critical
points follow the predicted error–index curve "qualitatively"; saddle-free Newton helped in their autoencoder
and small RNN runs, where SGD stalled "possibly around a saddle point" (their hedge). Conclusion: "local
minima with high error are exponentially rare in high dimensions" is stated as the theory's prediction, with
"the first experimental tests of these theories".
- Goodfellow's summary (§8.2.3, p. 283): "Dauphin et al. (2014) showed experimentally that real neural
  networks also have loss functions that contain very many high-cost saddle points." And on first-order
  methods: "the situation is unclear. The gradient can often become very small near a saddle point. On the
  other hand, gradient descent empirically seems able to escape saddle points in many cases." p. 284: "The
  proliferation of saddle points in high-dimensional spaces presumably explains why second-order methods have
  not succeeded in replacing gradient descent for neural network training."
- Confidence: high (characterization is mine, built from the quotes).

**F8.6 Choromanska et al. 2015 (one line).** "The Loss Surfaces of Multilayer Networks", AISTATS 2015, PMLR
38: 192–204: they relate a simplified network's loss to a spherical spin-glass "under the assumptions of: i)
variable independence, ii) redundancy in network parametrization, and iii) uniformity", and "conjecture that
both simulated annealing and SGD converge to the band of low critical points". Confidence: high (abstract).

**F8.7 A practitioner's view of local minima (one line).** Martens 2010 (F9.4), §1: "while bad local optima do
exist in deep-networks (as they do with shallow ones) in practice they do not seem to pose a significant
threat, at least not to strong optimizers like ours." Confidence: high.

---

## 9. The cost of curvature (toy 4.7)

**F9.1 The textbook sentence.** Goodfellow §8.6.1, p. 309: "Beyond the challenges created by certain features
of the objective function, such as saddle points, the application of Newton's method for training large neural
networks is limited by the significant computational burden it imposes. The number of elements in the Hessian
is squared in the number of parameters, so with k parameters (and for even very small neural networks, the
number of parameters k can be in the millions), Newton's method would require the inversion of a k × k
matrix—with computational complexity of O(k³). Also, since the parameters will change with every update, the
inverse Hessian has to be computed at every training iteration. As a consequence, only networks with a very
small number of parameters can be practically trained via Newton's method."
- Confidence: high (exact wording verified).

**F9.2 The numbers (computed).** A model with d parameters has a d × d Hessian: d² numbers, of which d(d+1)/2
are distinct (it is symmetric). Solving with it costs on the order of d³ arithmetic operations (Cholesky is about
d³/3). Storage at 4 bytes per number (32-bit floats); "TB" = 10¹² bytes.

| d (parameters) | Gradient | Hessian entries d² | Hessian storage (4 B each) | Distinct entries d(d+1)/2 | ~d³ operations per solve |
|---|---|---|---|---|---|
| 2 (our toy) | 2 numbers | 4 | 16 bytes | 3 | 8 |
| 1,000,000 | 4 MB | 10¹² | 4 × 10¹² B = **4 TB** (≈ 3.64 TiB) | 5 × 10¹¹ (2 TB) | 10¹⁸ |
| 1,000,000,000 | 4 GB | 10¹⁸ | 4 × 10¹⁸ B = **4 exabytes** (4 million TB) | 5 × 10¹⁷ | 10²⁷ |

- For scale only (an assumed machine, not a benchmark): at 10¹⁵ operations per second, 10¹⁸ operations take
  1,000 s (about 17 minutes) per step for d = 10⁶, and 10²⁷ take 10¹² s, about 31,700 years, per step for
  d = 10⁹. For d = 10⁶ the storage (4 TB, every step) is the sharper wall.
- Confidence: computed (Python, 23 Dec 2026).

**F9.3 Curvature without the matrix: Hessian-vector products cost about one gradient.** Barak A. Pearlmutter,
"Fast Exact Multiplication by the Hessian", *Neural Computation* 6(1): 147–160 (1994), DOI
[10.1162/neco.1994.6.1.147](https://doi.org/10.1162/neco.1994.6.1.147) (Crossref confirms). Read the author's
preprint (dated "June 9, 1993 To appear in Neural Computation"), http://www.bcl.hamilton.ie/~barak/papers/nc-hessian.pdf.
Abstract (symbols garbled in the text layer; [H] and [Hv] restored): "Just storing the Hessian [H] (the matrix
of second derivatives ∂²E/∂wᵢ∂wⱼ of the error E with respect to each pair of weights) of a large neural network
is difficult. Since a common use of a large matrix like [H] is to compute its product with various vectors, we
derive a technique that directly calculates [Hv], where v is an arbitrary vector. ... The result is an exact and
numerically stable procedure for computing [Hv], which takes about as much computation, and is about as local,
as a gradient evaluation. ... this technique can be used at the heart of many iterative techniques for computing
various properties of [H], obviating any need to calculate the full Hessian."
- Confidence: high for the preprint wording; the published abstract may differ slightly (not compared).

**F9.4 Hessian-free / truncated Newton (Martens 2010).** James Martens, "Deep learning via Hessian-free
optimization", ICML 2010 (header: "Appearing in Proceedings of the 27th International Conference on Machine
Learning, Haifa"), author copy https://www.cs.toronto.edu/~jmartens/docs/Deep_HessianFree.pdf.
- §2: "While Newton's method itself is impractical on large models due to the quadratic relationship between the
  size of the Hessian and the number of parameters in the model, studying it nevertheless informs us about how
  its more practical derivatives (i.e. quasi-Newton methods) might behave."
- §3: "In the standard Newton's method, q_θ(p) is optimized by computing the N×N matrix B and then solving the
  system Bp = −∇f(θ). This is prohibitively expensive when N is large, as it is with even modestly sized neural
  networks. Instead, HF optimizes q_θ(p) by exploiting two simple ideas. The first is that for an N-dimensional
  vector d, Hd can be easily computed using finite differences at the cost of a single extra gradient evaluation
  ... The second is that there is a very effective algorithm for optimizing quadratic objectives ... which
  requires only matrix-vector products with B: the linear conjugate gradient algorithm (CG)."
- Confidence: high.

**F9.5 Quasi-Newton and memory.** Goodfellow §8.6.3, p. 313: "the BFGS algorithm must store the inverse
Hessian matrix, M, that requires O(n²) memory, making BFGS impractical for most modern deep learning models that
typically have millions of parameters." L-BFGS avoids "storing the complete inverse Hessian approximation M".
Aggarwal 2nd ed. §4.7.1 Conjugate Gradient (p. 145), §4.7.2 Quasi-Newton Methods and BFGS (p. 148) (F1.1); his
1st-ed slide p. 212: "Commonly-used update is BFGS, which stands for the Broyden–Fletcher–Goldfarb–Shanno
algorithm and its limited memory variant L-BFGS."
- Confidence: high.

**F9.6 K-FAC (one line).** Martens & Grosse, "Optimizing Neural Networks with Kronecker-factored Approximate
Curvature", ICML 2015, PMLR 37: 2408–2417: approximates "various large blocks of the Fisher (corresponding to
entire layers) as being the Kronecker product of two much smaller matrices", and is "only several times more
expensive to compute than the plain stochastic gradient". (It approximates the Fisher matrix for natural
gradient, not the Hessian itself.) Confidence: high (abstract).

**F9.7 The noise problem.** Goodfellow §8.1.3, p. 276: "Methods that compute updates based only on the
gradient g are usually relatively robust and can handle smaller batch sizes, like 100. Second-order methods,
which also use the Hessian matrix H and compute updates such as H⁻¹g, typically require much larger batch
sizes, like 10,000. These large batch sizes are required to minimize fluctuations in the estimates of H⁻¹g.
Suppose that H is estimated perfectly but has a poor condition number. Multiplication by H or its inverse
amplifies pre-existing errors, in this case, estimation errors in g." Martens 2010 §4.3 adds that CG "is not
robust to changes in the B matrix while it is running", so the mini-batch must stay fixed during a CG run.
- Confidence: high.

**F9.8 GPT-3's size, for the dial (added by the builder, 23 Dec 2026).** Brown et al. 2020 (F2.10),
abstract, checked on the arXiv page (https://arxiv.org/abs/2005.14165): "we train GPT-3, an autoregressive
language model with 175 billion parameters, 10x more than any previous non-sparse language model".
- Computed: a 175-billion-parameter Hessian would have (1.75 × 10¹¹)² = 3.06 × 10²² entries, 1.225 × 10²³
  bytes at 4 bytes each (about 123 zettabytes, or about 123 billion one-terabyte drives), and a solve would
  take on the order of (1.75 × 10¹¹)³ ≈ 5.4 × 10³³ operations.
- Confidence: high for the quote; the rest is arithmetic. GPT-3 is a Transformer, not a recurrent network,
  and it was trained with Adam (F2.10).

---

## 10. History drawer: stories that hold up

Solid (primary source read):
1. **Polyak names the heavy ball (1964).** He wrote that his two-step method "can be called the 'heavy ball
   method'", that inertia carries it along "the bottom of the ravine", that it "skips over" small minima, that
   tests showed up to tenfold speed-ups, and that β is usually 0.8 to 0.99. He credited Frankel (1950) for the
   constant-coefficient version in linear algebra. (F3.2–F3.4)
2. **Momentum in the 1986 backprop paper.** Rumelhart, Hinton & Williams called it "an acceleration method"
   that changes "the velocity of the point in weight space instead of its position", and used α = 0.9; the PDP
   chapter the same year named it a "momentum term" for "long ravines". (F3.5–F3.6)
3. **Nesterov's 1983 note.** Four pages in *Doklady*, presented by Kantorovich, a "ravine step" and an
   unimprovable O(1/k²) rate for smooth convex problems. The look-ahead version deep learning uses came from
   Sutskever's 2012 suggestion (credited "unpublished" on Hinton's slide) and the 2013 ICML paper. (F4.1–F4.3)
4. **RMSProp was born in a MOOC.** It appears on a 2012 Coursera lecture slide as "a mini-batch version of
   rprop", with the formula's 0.9 and 0.1 and the credit "(Tijmen Tieleman, unpublished)". Papers still cite
   the lecture. (F5.4–F5.5)
5. **AdaGrad's needles in haystacks.** "very predictive but rarely seen features". (F5.1)
6. **Adam's name** is "adaptive moment estimation". (F5.6)
7. **Mikolov's [−15, 15].** His thesis limited the error gradients in hidden neurons to that range, without
   which "it would not be possible to train RNN LMs successfully on large data sets"; Pascanu et al. then
   explained why clipping works and switched to clipping the norm. (F2.6–F2.7)
8. **Newton–Raphson–Simpson.** Newton (1669, polynomial, printed in Wallis 1685, published 1711), Raphson (1690,
   iterative, still algebraic), Simpson (1740, calculus, general equations and two-equation systems; 1737,
   max/min by zero gradient), Lagrange (1798, the f′ notation), Fourier (1831, "la méthode newtonienne").
   (F7.1)

Good but handle with care: Inomata & Cumada's 1961 "golf method" (known only through Polyak's reference;
not read). Polyak's English-translation wording (not read).

---

## 11. Commonly misstated (collected for the pages)

- **"Cliffs and Valleys is §4.3.2."** It is §4.3.3 (p. 126); §4.3.2 is "The Vanishing and Exploding Gradient
  Problems" (p. 124). Gradient clipping is §4.5.6 (F1.1).
- **"Pascanu et al. invented gradient clipping."** They credit Mikolov's thesis (element-wise) and present their
  norm version as "an investigation of why clipping works"; Goodfellow: "in use by practitioners for many
  years" (F2.6, F2.9).
- **"Pascanu et al. proved cliffs cause exploding gradients."** It is a hypothesis with "indirect empirical
  evidence", in RNNs (F2.3). Don't extend their claims to feedforward nets; Goodfellow does extend cliffs to deep
  nets in general, so cite Goodfellow for that (F2.8).
- **"Clipping changes the gradient's direction."** Norm clipping keeps it (one scale factor for the whole
  vector); element-wise clipping does change it, though it stays a descent direction (F2.9).
- **"Clipping is unbiased."** Per-mini-batch norm clipping "introduces a heuristic bias" (F2.9).
- **"The threshold must be tuned precisely."** Pascanu PMLR: half to ten times the average norm "can still yield
  convergence"; arXiv v2: "not very sensitive" (F2.5). Quote the version you name.
- **"Rumelhart, Hinton & Williams invented momentum."** Polyak 1964 published the heavy-ball method (and
  credited Frankel 1950 for linear algebra); the 1986 papers brought it to neural-net training without citing
  Polyak (F3.1–F3.6).
- **"'Heavy ball' is a later nickname."** Polyak used «метод тяжелого шарика» in the 1964 paper itself (F3.3).
- **"Nesterov invented look-ahead momentum for deep learning in 1983."** Nesterov 1983 is a convex-optimization
  method with an O(1/k²) guarantee; the momentum-with-look-ahead form is Sutskever et al.'s rewriting (F4.1–F4.2).
- **"Nesterov momentum is always faster."** In the stochastic case it "does not improve the rate of convergence"
  (Goodfellow, F4.3).
- **"RMSProp was published in a paper / was designed to fix AdaGrad."** It was a lecture slide; Hinton framed it
  as a mini-batch rprop, Goodfellow frames it as a modified AdaGrad. Say whose framing (F5.4–F5.5).
- **"Adam always converges / is always best."** Reddi et al. give convex problems where it does not converge,
  for any β₁ < √β₂ (which includes the defaults), and found a flaw in the original proof (F5.8). Wilson et al.
  found worse generalization on their tasks (F6.3); Schmidt et al. found Adam "a strong contender" but no method
  dominating (F6.2).
- **"Adam's step is at most α."** "Approximately bounded"; the stated worst-case bound with the defaults is
  about 3.16α (F5.7).
- **"No Free Lunch proves no optimizer can win in deep learning."** NFL averages over all cost functions on finite
  spaces; it says nothing about the structured losses we train on. Use the benchmarks instead (F6.5).
- **"Newton invented Newton's method as we use it."** Newton's 1669 version was algebraic and for polynomials;
  Raphson made it iterative (1690); Simpson gave the calculus form for general equations and systems (1740);
  Lagrange gave the f′ notation (1798) (F7.1).
- **"Simpson's optimization use came in 1740."** Ypma dates the zero-gradient max/min example to *A New Treatise
  of Fluxions*, 1737 (F7.1).
- **"Newton's method always goes downhill."** It solves for zero gradient, so it heads for saddles and maxima too
  (F7.5–F7.6, F8.3).
- **"Dauphin et al. proved there are no bad local minima."** They argue from random-function theory and test on
  small networks; "qualitatively hold" is their phrase (F8.2, F8.5). Choromanska et al.'s result rests on strong
  stated assumptions (F8.6).
- **"Big networks can't use curvature at all."** They can't afford the full Hessian (d² storage, ~d³ solve), but
  Hessian-vector products cost about one gradient, which powers Hessian-free, K-FAC and similar methods
  (F9.1–F9.6).

---

## 12. Unverified or low-confidence (a page will not state these)

1. **Aggarwal 2nd-ed wording of §4.3.3, §4.5.x, §4.6.x.** Paywalled; no free preview reaching those pages was
   found (Springer's chapter preview and Google Books not checked in detail). His 1st-ed slides are quoted instead
   (F1.2).
2. **Nesterov 1983 English translation** (*Soviet Mathematics Doklady* 27: 372–376, as commonly cited): not
   checked; Math-Net.Ru lists no English version.
3. **Polyak 1964 English translation wording** (including whether it keeps "heavy ball"): paywalled, not read.
4. **Frankel 1950** and **Inomata & Cumada 1961 ("golf method")**: known only through Polyak's references.
5. **Schaul et al. 2014** (the comparison Goodfellow cites): not read.
6. **Reddi et al. OpenReview id ryQu7f-RZ**: the OpenReview page blocked automated access; I read the arXiv copy.
7. **Year 2012 for the RMSProp lecture** comes from citing sources (Goodfellow, Kingma & Ba); the slides are
   undated. "Never published as a paper" is an absence, not a citation.
8. **McMahan & Streeter venue (COLT 2010)**: as commonly cited; the arXiv record does not print it.
9. **Proceedings page numbers** for Dauphin et al. 2014, Wilson et al. 2017 and Martens 2010: not verified (dblp
   unavailable to me); cite by proceedings URL.
10. **Pearlmutter's published (1994) abstract** may differ slightly from the 1993 preprint I read.
11. **Nocedal & Wright, *Numerical Optimization***: not read; Goodfellow and Dauphin cover the Newton/saddle facts.
12. **Figure 6 axis ranges** (w ≈ 4.6–5.4, b ≈ −2.8 to −2.0) are read off the plot (F2.2).
13. **Mikolov's clipping target**: the thesis says "gradients of errors that get accumulated in the hidden
    neurons"; whether that equals Goodfellow's "parameter gradient ... element-wise" description is my reading
    of a possible mismatch, not a settled fact (F2.7).
