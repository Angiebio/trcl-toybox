# Toy 4.1 facts packet: "Why Go Deep?"

*v1.0 · 24 Dec 2026 · fact desk (Flame).*

This file holds sources, not page copy. Every fact below was checked against the source named, on 24 Dec 2026,
unless its confidence line says otherwise. Quotes are exact as read. Where I read a PDF text layer that dropped
math glyphs (Θ, Ω, σ, superscripts), I restored them from the rendered page image and say so. Ligatures are
written out as plain letters. Arithmetic marked "my arithmetic" is mine, not the source's.

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (or only as OCR).
**Low / unverified**: widely repeated, but I could not check it. Those are collected at the end.

**Which part of the toy uses what.** Book pointer: section 1. The sawtooth centerpiece: sections 2 and 3
(F2.4 to F2.6 carry the exact counts). Honest limits on the page: section 4. Rummage drawers: section 5
(circuits) and section 6 (paper folding). More-to-try (edges to shapes): section 7. Tent map pedigree:
section 8.

**The five things most likely to trip the copy** (details in "Commonly misstated"):
(1) Composing the tent k times gives **2^(k−1) teeth and 2^k straight pieces** on [0, 1]; "2^k teeth" is
off by a factor of two. (2) Telgarsky's own tent has an outer ReLU (2 nodes in each of 2 layers per tent);
the "2 ReLUs per layer" version is equally valid on [0, 1] because the final combination folds into the next
layer's weights (Montúfar et al. say exactly this). (3) Every depth result here is about **what weights
exist**, not what training finds; Hanin & Rolnick show trained and random nets sit far below the maximum.
(4) One hidden layer **can** make the sawtooth, exactly, with 2^k − 1 ReLUs; it is just expensive.
(5) The 2nd-edition pointer is **§4.2 "Why Is Depth Beneficial?" (p. 120)**; the 1st-edition title the
registry remembers ("The Secrets to the Power of Function Composition") was §1.5 of the 1st edition, not §4.2.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

Bibliographic record as in `toy-01-facts.md` F1.1 (Springer Cham 2023, DOI
[10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0)).

**F1.1 Chapter 4 contents, 2nd edition.** From Springer's free front-matter PDF, which prints the full
contents: https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (downloaded 24 Dec 2026, 20 pages).
Chapter 4 is "Deep Learning: Principles and Training Algorithms", starting p. 119
([DOI …_4](https://doi.org/10.1007/978-3-031-29642-0_4)); Chapter 5 ("Teaching Deep Learners to Generalize")
starts p. 165 in the same contents, so Ch. 4 runs pp. 119–163 (p. 164 presumably blank).

| Section | Title as printed | Starts p. |
|---|---|---|
| 4.1 | Introduction | 119 |
| **4.2** | **Why Is Depth Beneficial?** | **120** |
| 4.2.1 | Hierarchical Feature Engineering: How Depth Reveals Rich Structure | 120 |
| 4.3 | Why Is Training Deep Networks Hard? | 122 |
| 4.3.1 | Geometric Understanding of the Effect of Gradient Ratios | 122 |
| 4.3.2 | The Vanishing and Exploding Gradient Problems | 124 |
| 4.3.3 | Cliffs and Valleys | 126 |
| 4.3.4 | Convergence Problems with Depth | 127 |
| 4.3.5 | Local Minima | 127 |
| 4.4 | Depth-Friendly Neural Architectures | 129 |
| 4.4.1 | Activation Function Choice | 129 |
| 4.4.2 | Dying Neurons and "Brain Damage" | 130 |
| 4.4.2.1 | Leaky ReLU | 130 |
| 4.4.2.2 | Maxout Networks | 131 |
| 4.4.3 | Using Skip Connections | 131 |
| 4.5 | Depth-Friendly Gradient-Descent Strategies | 132 |
| 4.5.1 | Importance of Preprocessing and Initialization | 132 |
| 4.5.2 | Momentum-Based Learning | 133 |
| 4.5.3 | Nesterov Momentum | 134 |
| 4.5.4 | Parameter-Specific Learning Rates | 135 |
| 4.5.4.1 | AdaGrad | 136 |
| 4.5.4.2 | RMSProp | 136 |
| 4.5.4.3 | AdaDelta | 137 |
| 4.5.5 | Combining Parameter-Specific Learning and Momentum | 138 |
| 4.5.5.1 | RMSProp with Nesterov Momentum | 138 |
| 4.5.5.2 | Adam | 138 |
| 4.5.6 | Gradient Clipping | 139 |
| 4.5.7 | Polyak Averaging | 139 |
| 4.6 | Second-Order Derivatives: The Newton Method | 140 |
| 4.6.1 | Example: Newton Method in the Quadratic Bowl | 142 |
| 4.6.2 | Example: Newton Method in a Non-Quadratic Function | 142 |
| 4.6.3 | The Saddle-Point Problem with Second-Order Methods | 143 |
| 4.7 | Fast Approximations of Newton Method | 145 |
| 4.7.1 | Conjugate Gradient Method | 145 |
| 4.7.2 | Quasi-Newton Methods and BFGS | 148 |
| 4.8 | Batch Normalization | 150 |
| 4.9 | Practical Tricks for Acceleration and Compression | 153 |
| 4.9.1 | GPU Acceleration | 154 |
| 4.9.2 | Parallel and Distributed Implementations | 156 |
| 4.9.3 | Algorithmic Tricks for Model Compression | 157 |
| 4.10 | Summary | 160 |
| 4.11 | Bibliographic Notes and Software Resources | 160 |
| 4.12 | Exercises | 162 |

- Confidence: high for numbers, titles, pages (read from the PDF text layer; the 4.7.2 line wraps in the PDF,
  title confirmed). I read the contents, not the chapter bodies beyond the free preview (F1.3).

**F1.2 Verdict on the registry's §4.2.** The registry is **right**. §4.2 "Why Is Depth Beneficial?" (p. 120)
is the 2nd edition's home for this toy. It has exactly one subsection, 4.2.1 "Hierarchical Feature
Engineering: How Depth Reveals Rich Structure", which starts on the same page, and the whole of §4.2 runs only
pp. 120–121 (§4.3 starts p. 122). Point to **§4.2 (p. 120)**: it covers both halves of the toy (composition of
nonlinear functions, which is the sawtooth's idea, and hierarchical features, which is the More-to-try).
4.2.1 alone is the narrower pointer if the page wants only the edges-to-shapes half.
- Confidence: high.

**F1.3 What §4.2 actually says (Springer's free two-page preview, pp. 119–120,
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_4 ).**
- Chapter organization (p. 120): "The next section discusses the benefits of increased depth."
- §4.2 opening (p. 120): "As discussed in Chapter 1, the key to the benefits of depth lie in the use of
  nonlinear activation functions. In fact, the repeated composition of a linear function yields another linear
  function (cf. section 1.5); therefore, it does not increase the power of the learning algorithm. However,
  composing nonlinear functions repeatedly leads to inherently more powerful models. In general, each layer of
  the network constructs successively more complex features that are relevant to the predictive problem at
  hand. This principle is referred to as that of hierarchical feature engineering." ["lie" sic]
- §4.2.1 (p. 120): "One can view this process as a kind of hierarchical feature engineering in which the
  features in earlier layers represent primitive characteristics of the data, whereas those in later layers
  represent complex characteristics with semantic significance to the class labels."
- §4.2.1 (p. 120): "The idea behind deeper architectures is that they can better leverage repeated regularities
  in the data patterns in order to reduce the number of computational units and therefore generalize the
  learning even to areas of the data space where one does not have examples."
- The preview ends mid-sentence: "Although a detailed proof [351] of this fact is beyond". Reference [351] in
  the book's bibliography is "G. Montufar. Universal approximation depth and errors of narrow belief networks
  with discrete units. Neural Computation, 26(7), pp. 1386–1407, 2014." That is a paper on deep belief
  networks, **not** the Montúfar–Pascanu–Cho–Bengio linear-regions paper of section 3.
- Confidence: high for the quoted text. What p. 121 says is unread (paywalled).

**F1.4 The book's bibliography does not cite this toy's main sources.** I searched the back-matter PDF
(https://link.springer.com/content/pdf/bbm:978-3-031-29642-0/1 ; 673 references). It cites Hornik, Stinchcombe
& White 1989 ([218], Neural Networks 2(5), 359–366), Zeiler & Fergus ([581], dated "ECCV, Springer,
pp. 818–833, 2013"), and Hubel & Wiesel ([223]). It does **not** cite Telgarsky, Montúfar et al. 2014,
Pascanu et al. 2013, Eldan & Shamir, Cybenko, Leshno et al., Hanin & Rolnick, or Håstad.
- So: the book states the principle; the sawtooth and the folding picture come from outside it. The page can
  say "the book's §4.2 states the idea; this toy shows one proof of it" without implying Aggarwal uses the
  sawtooth.
- Confidence: high (text search of the PDF text layer; a reference with an OCR-mangled author name could hide
  from search, but I also searched titles).

**F1.5 Other useful pointers (same front-matter PDF).**

| Toy idea | Section (title as printed) | Starts p. |
|---|---|---|
| Linear ∘ linear is still linear | 1.5 The Importance of Nonlinearity; 1.5.1 Nonlinear Activations in Action | 17; 18 |
| Universal approximation (index entry "Universal Function Approximators, 16, 18") | inside 1.4.1 and 1.5.1 | 16, 18 |
| Depth in autoencoders | 3.4.2 Nonlinear Activation Functions and Depth | 92 |
| Edges to shapes in CNNs | 9.2.7 Hierarchical Feature Engineering | 320 |
| ZFNet (Zeiler & Fergus's model) | 9.4.2 ZFNet | 329 |
| Depth in CNN practice | 9.4.7 The Effects of Depth | 339 |

- The earlier packet's "9.2.7 Hierarchical Feature Engineering, p. 320" is re-confirmed (also the index entry
  "Hierarchical Feature Engineering, 320"). 9.4.7 "The Effects of Depth" (p. 339) exists.
- Confidence: high.

**F1.6 1st edition, for anyone reading older notes.** From the 1st edition's front matter
(https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1):
1.5 "The Secrets to the Power of Function Composition" (p. 30); 1.5.1 "The Importance of Nonlinear Activation"
(p. 32); 1.5.2 "Reducing Parameter Requirements with Depth" (p. 34); 1.5.3 "Unconventional Neural
Architectures" (p. 35). The 1st edition's §4.2 is "The Bias-Variance Trade-Off" (p. 174). Hierarchical features
were 8.2.9 (p. 331); "The Effects of Depth" was 8.4.6 (p. 350).
- So the registry's memory of the 1st edition is off on both chapter and title: the composition material was
  Chapter 1, §1.5, and the title began "The Secrets to…". Irrelevant for the page (use 2nd-ed numbers only).
- Confidence: high.

---

## 2. Telgarsky's sawtooth

**F2.1 Citations.**
- Matus Telgarsky, "Benefits of depth in neural networks", *29th Annual Conference on Learning Theory*
  (COLT 2016), PMLR 49:1517–1539, published 6 June 2016. https://proceedings.mlr.press/v49/telgarsky16.html .
  arXiv [1602.04485](https://arxiv.org/abs/1602.04485) (v1 14 Feb 2016; v2 27 May 2016). arXiv comment: "To
  appear, COLT 2016. For a simplified version, see http://arxiv.org/abs/1509.08101". PMLR prints the title in
  lower case ("benefits of depth in neural networks").
- Matus Telgarsky, "Representation Benefits of Deep Feedforward Networks", arXiv
  [1509.08101](https://arxiv.org/abs/1509.08101) (v1 27 Sep 2015; v2 29 Sep 2015). A preprint note; I found no
  journal-ref. The 2016 paper calls it "a vastly simplified account".
- Confidence: high (PMLR metadata, arXiv abstract pages, both PDFs read).

**F2.2 The main theorem, in words.** For every k, there is a ReLU network with about k³ layers and only a
constant number of nodes per layer that no network with about k layers can approximate unless it has
exponentially many (about 2^k) nodes.
- Abstract (2016): "For any positive integer k, there exist neural networks with Θ(k³) layers, Θ(1) nodes per
  layer, and Θ(1) distinct parameters which can not be approximated by networks with 𝒪(k) layers unless they
  are exponentially large — they must possess Ω(2^k) nodes."
- Theorem 1.1 (p. 2), precise form: f is "computed by a neural network with standard ReLU gates in 2k³ + 8
  layers, 3k³ + 12 total nodes, and 4 + d distinct parameters" such that its L¹ distance on [0, 1]^d from every
  function in the competing class is at least 1/64. The competing class includes "Functions computed by
  networks of (t, α, β)-semi-algebraic gates in ≤ k layers and ≤ 2^k/(tαβ) nodes" (ReLU and max gates are
  examples) and boosted decision trees.
- Key idea, his words (p. 2): "The key idea is that just a few function compositions (layers) suffice to
  construct a highly oscillatory function, whereas function addition (adding nodes but keeping depth fixed)
  gives a function with few oscillations."
- Note the shape of the gap: Θ(k³) layers vs O(k) layers, not k vs k + 1.
- Confidence: high (abstract from the arXiv page; Theorem 1.1 read on the rendered p. 2 image, since the text
  layer drops the exponents).

**F2.3 The 2015 note's version (the one closest to the toy).**
- Abstract: "This note provides a family of classification problems, indexed by a positive integer k, where all
  shallow networks with fewer than exponentially (in k) many nodes exhibit error at least 1/6, whereas a deep
  network with 2 nodes in each of 2k layers achieves zero error, as does a recurrent network with 3 distinct
  nodes iterated k times."
- The worked example (p. 1, after Theorem 1.1): "For example, approaching the error of the 2k-layer network
  (which has 𝒪(k) nodes and weights) with 2 layers requires at least 2^((k−3)/2−1) nodes, and with √(k−3) layers
  needs at least 2^(√(k−3)−1) nodes."
- The task is n = 2^k evenly spaced points with alternating labels ("n-ap"). His one-line intuition (p. 2):
  "adding a constant number of nodes in a flat network only corrects predictions on a constant number of points,
  whereas adding a constant number of nodes in a deep network can correct predictions on a constant fraction of
  the points."
- Confidence: high (rendered pages 1–2 checked for the exponents).

**F2.4 The tent ("mirror map") and how many ReLUs it takes.**
- Definition (2015 note, p. 3): "Consider the mirror map f_m : ℝ → ℝ, … defined as f_m(x) := 2x when
  0 ≤ x ≤ 1/2, 2(1 − x) when 1/2 < x ≤ 1, 0 otherwise. Note that f_m ∈ 𝔑(σ_R; 2, 2); for instance,
  f_m(x) = σ_R(2σ_R(x) − 4σ_R(x − 1/2))." Here σ_R(z) = max{0, z}, and 𝔑(σ; m, l) is "l layers each with at
  most m nodes".
- The folding picture is already his (p. 3): "Visually, this has the effect of reflecting (or folding) the graph
  of g around the horizontal line through 1/2 and then rescaling by 2." He also notes the compositions "have the
  form of a piecewise affine approximations to sinusoids". [sic, "a … approximations"]
- 2016 paper, Lemma 3.10 (p. 9) gives the same tent, f(z) := σ_R(2σ_R(z) − 4σ_R(z − 1/2)), plus two
  alternatives: min{σ_R(2z), σ_R(2 − 2z)} and h(z) := 4z(1 − z) ("Cf. Schmitt (2000)").
- **On "2 ReLUs per layer":** Telgarsky's tent is two hidden ReLUs, σ_R(x) and σ_R(x − 1/2), then an outer ReLU,
  so his count is "2 nodes in each of 2k layers" (2015) or "2k³ + 8 layers, 3k³ + 12 total nodes" (2016). On
  inputs in [0, 1], 2σ_R(x) − 4σ_R(x − 1/2) already lies in [0, 1], so the outer ReLU changes nothing there and
  the linear combination can be folded into the next layer's weights (my algebra). Montúfar et al. state that
  move in general (F3.5): "This linear function can be effectively absorbed in the pre-activation function of
  the next layer." Hanin & Rolnick's Figure 3 draws the sawtooth net exactly this way (two units per stage,
  biases 0 and −0.5, outgoing weights 2 and −4) and count "3n + 4 neurons" for 2^n teeth.
- So the toy's "2 ReLUs per layer, k layers" is correct on [0, 1]; just don't attribute that exact count to
  Telgarsky.
- Confidence: high for the quotes; the [0, 1] simplification is my algebra, also checked numerically.

**F2.5 The exact counts after k compositions.**
- Lemma 3.11 (2016, p. 9; same as Lemma 2.4 in 2015): choose "the unique nonnegative integer
  i_k ∈ {0, …, 2^(k−1)} and real z_k ∈ [0, 1) so that z = (i_k + z_k)2^(1−k). Then f^k(z) = 2z_k when
  0 ≤ z_k ≤ 1/2, 2(1 − z_k) when 1/2 < z_k < 1." That is: 2^(k−1) copies of the tent, each squeezed into width
  2^(1−k).
- In words (2016, p. 8): "Iterating this argument implies f^k is a function with 2^(k−1) peaks"; (p. 9): "This
  process repeats, meaning f^k has 2^(k−1) copies of f".
- Pieces: his Definition 3.7 calls f a "(t, [a, b])-triangle" when [a, b] "may be divided into 2t intervals"
  of alternating increase and decrease; Corollary 3.9 says f^k is a (2^(k−1)t^k, [0, 1])-triangle with
  "Cr(f^k) = (2t)^k + 1". With t = 1: **2^k straight pieces, 2^(k−1) teeth (peaks), and a crossing number of
  2^k + 1** (crossing number = number of pieces of the thresholded function).
- Steepness: (2015, p. 5) "f_m^k has an exponentially large Lipschitz constant (exactly 2^k)".
- My check: iterating 2σ(x) − 4σ(x − 1/2) on a fine grid gives pieces/teeth (2,1), (4,2), (8,4), (16,8),
  (32,16), (64,32) for k = 1…6.
- Confidence: high (rendered pp. 8–9 of the 2016 paper and p. 3 of the 2015 note checked).

**F2.6 How many pieces a network can make (the counting lemmas).**
- Adding vs composing (2015, Lemma 2.3, p. 3): "Let f : ℝ → ℝ and g : ℝ → ℝ be respectively k- and
  l-sawtooth. Then f + g is (k + l)-sawtooth, and f ∘ g is kl-sawtooth." ("t-sawtooth" = piecewise affine with
  t pieces.) His gloss (p. 2): "adding together sawtooth functions grows the number of regions very slowly,
  whereas composition grows the number very quickly, an early sign of the benefits of depth."
- Network bound (2015, Lemma 2.1, p. 2): "If σ is t-sawtooth, then every f ∈ 𝔑(σ; m, l) with f : ℝ → ℝ is
  (tm)^l-sawtooth." For ReLU, t = 2, so at most (2m)^l pieces.
- The general form (2016, Lemma 3.2, p. 7): Cr(f ∘ h) ≤ 2(2tmα/l)^l β^(l²), with the gloss "Lemma 3.2 shows the
  key tradeoff: the number of layers is in the exponent, while the number of nodes is in the base."
- **The one-hidden-layer, 1D count the toy uses (m ReLUs → at most m + 1 pieces)** is sharper than Lemma 2.1
  (which gives 2m). Two primary sources give it: Montúfar et al.'s shallow formula with one input (F3.3), and
  Arora et al. 2018 (F4.4), who also show it is tight: any piecewise linear ℝ → ℝ function with p pieces can be
  built with at most p hidden ReLUs, and needs at least p − 1.
- Worked numbers (my arithmetic): 10 compositions give 1,024 pieces. Deep: 10 layers × 2 = 20 ReLUs. One hidden
  layer: at least 1,023 ReLUs.
- Confidence: high.

**F2.7 Representation, not training.** Telgarsky's results say such weights **exist**; they say nothing about
gradient descent finding them.
- Keywords (2016): "Neural networks, representation, approximation, depth hierarchy."
- Purpose (2016, p. 1): "The purpose of the present work is to show that standard types of networks always gain
  in representation power with the addition of layers."
- Theorem 1.1 is an existence statement ("There exists f …"), and his companion section opens (p. 2): "Theorem
  1.1 only provides the existence of one network (for each k) which can not be approximated by a network with
  many fewer layers."
- Learning appears only as future work (2016, §5): "Arguably, this direction could have value in machine
  learning, as discovery of such underlying structure could lead to algorithms to recover it."
- Confidence: high that neither paper contains a training result (both read in full as text; no optimization
  section).

**F2.8 Whom he credits.**
- 2016 §5: "The triangle wave target functions considered here (e.g., cf. Lemma 3.10) have appeared in various
  forms throughout the literature. General properties of piecewise affine highly oscillating functions were
  investigated by Szymanski and McCane (2014) and Montúfar et al. (2014). Also, Schmitt (2000) investigated the
  map z ↦ 4z(1 − z) (as in Lemma 3.10) to show that sigmoidal networks can not approximate high degree
  polynomials via an analysis similar to the one here".
- 2015 note, p. 3: "it was suggested before, by Bengio and LeCun (2007), that Fourier transforms are efficiently
  represented with deep networks."
- He frames the result against circuit complexity (Håstad 1986) and Eldan & Shamir (F5.4, F4.7).
- So he does not claim to have invented the triangle wave; his contribution is the separation theorem built on
  it. Montúfar et al. (Feb 2014) had already used the same two-ReLU fold of the real line (F3.5).
- Confidence: high.

---

## 3. Linear regions and folding

**F3.1 Citation.** Guido Montúfar, Razvan Pascanu, Kyunghyun Cho, Yoshua Bengio, "On the Number of Linear
Regions of Deep Neural Networks", *Advances in Neural Information Processing Systems 27* (NIPS 2014),
pp. 2924–2932. arXiv [1402.1869](https://arxiv.org/abs/1402.1869) (v1 8 Feb 2014; v2 7 Jun 2014). I read
arXiv v2.
- Confidence: high for authors, title, arXiv. Medium for the page range: the NeurIPS proceedings site returned
  404 to me; "pages 2924–2932, 2014" is as cited in Malach & Shalev-Shwartz's reference list (arXiv 1903.03488)
  and in search-result metadata.

**F3.2 The folding intuition, their words (§2.4 "Identification of Inputs as Space Foldings", p. 5).**
- "A map F that identifies two subsets S and S′ can be considered as an operator that folds its domain in such a
  way that the two subsets S and S′ coincide and are mapped to the same output. For instance, the absolute value
  function g: ℝ² → ℝ² from Eq. (2) folds its domain twice (once along each coordinate axis), as illustrated in
  Fig. 2 (a)."
- "Each hidden layer of a deep neural network can be associated with a folding operator. Each hidden layer folds
  the space of activations of the previous layer. In turn, a deep neural network effectively folds its
  input-space recursively, starting with the first layer. The consequence of this recursive folding is that any
  function computed on the final folded space will apply to all the collapsed subsets identified by the map
  corresponding to the succession of foldings."
- Abstract: "Deep networks are able to sequentially map portions of each layer's input-space to the same output.
  … The compositional structure of these functions enables them to re-use pieces of computation exponentially
  often in terms of the network's depth."
- Definition 1 (p. 4): "A map F identifies two neighborhoods S and T of its input domain if it maps them to a
  common subset F(S) = F(T) of its output domain."
- Their Fig. 2(a) is literally paper: "1. Fold along the vertical axis", "2. Fold along the horizontal axis".
- Confidence: high (rendered p. 5 checked).

**F3.3 The shallow count (p. 4).** "An arrangement of n₁ hyperplanes in ℝ^n₀ has at most Σ_{j=0}^{n₀} (n₁ choose j)
regions. … This implies that the maximal number of linear regions of functions computed by a shallow rectifier
network with n₀ inputs and n₁ hidden units is Σ_{j=0}^{n₀} (n₁ choose j) (see Pascanu et al. 2013;
Proposition 5)." (Result credited to Zaslavsky 1975.)
- With one input (n₀ = 1) this is 1 + n₁: **m ReLUs in one hidden layer give at most m + 1 pieces** (my
  arithmetic from their formula).
- Confidence: high (rendered p. 4).

**F3.4 The deep counts.**
- Upper bound, Proposition 3 (p. 6): "The maximal number of linear regions of the functions computed by any
  rectifier network with a total of N hidden units is bounded from above by 2^N."
- Lower bound by construction, Theorem 4 (p. 7): with n₀ inputs and L hidden layers of widths n_i ≥ n₀, the
  maximal number of linear regions "is lower bounded by (Π_{i=1}^{L−1} ⌊n_i/n₀⌋^{n₀}) Σ_{j=0}^{n₀} (n_L choose j)."
- Corollary 5: width n, L layers "can compute functions that have Ω((n/n₀)^{(L−1)n₀} n^{n₀}) linear regions." Their
  gloss: "the number of linear regions of deep models grows exponentially in L and polynomially in n, which is
  much faster than that of shallow models with nL hidden units."
- 1D check (my arithmetic): n₀ = 1, every layer width 2 gives 2^(L−1) × 3 regions from Theorem 4.
- Confidence: high (formulas read on the rendered p. 7; text layer garbles them).

**F3.5 Their 1D construction is the two-ReLU tent (p. 7, eq. 4 and Fig. 4 "Folding of the real line into
equal-length segments by a sum of rectifiers").** Units h₁(x) = max{0, wx}, h₂(x) = max{0, 2wx − 1}, …,
h_p(x) = max{0, 2wx − (p − 1)}, combined with alternating signs. "Now, note that h̃ arises from h by composition
with a linear function (alternating sums). This linear function can be effectively absorbed in the
pre-activation function of the next layer. Hence we can treat h̃ as being the function computed by the current
layer." With p = 2 this is a tent on [0, 1] of height 1/2 (my arithmetic).
- Confidence: high.

**F3.6 A caution they add themselves (§2.5, pp. 5–6).** "Our bounds on the complexity attainable by deep models
(Secs. 3 and 4) are based on suitable choices of the network weights." They argue the counts survive tiny
perturbations ("there is an ε > 0 such that for each ε-perturbation of the parameter θ, the resulting function
F_{θ+ε} has at least as many linear regions as F_θ") but concede the probability of landing there at random
"is nonzero, even though it may be very small."
- Read with Hanin & Rolnick (F4.5): no contradiction; ε can be very small, and their Gaussian noise of SD 0.1
  wipes out the sawtooth.
- Confidence: high (rendered p. 6).

**F3.7 The earlier paper.** Razvan Pascanu, Guido Montúfar, Yoshua Bengio, "On the number of response regions of
deep feed forward networks with piece-wise linear activations", arXiv [1312.6098](https://arxiv.org/abs/1312.6098)
(v1 20 Dec 2013; v5 14 Feb 2014). The PDF's own title spells "feedforward" and "piecewise".
- Abstract: "In the asymptotic regime, when the number of inputs stays constant, if the shallow model has kn
  hidden units and n₀ inputs, then the number of linear regions is O(k^{n₀}n^{n₀}). For a k layer model with n
  hidden units on each layer it is Ω(⌊n/n₀⌋^{k−1}n^{n₀})." (Montúfar et al. 2014 improve this.)
- Intuition (p. 2): "By using the rectifier nonlinearity, we identify multiple regions of the input space which
  are mapped by a given layer into an equivalent set of activations and represent thus equivalent inputs for the
  next layers. That is, a hidden layer can perform a kind of or operation by reacting similarly to several
  different inputs. Any subsequent computation made on these activations is replicated on all equivalent inputs."
- Confidence: high for text. Medium for venue: the acknowledgments thank "anonymous ICLR reviewers" (it is
  usually cited as ICLR 2014); I did not check OpenReview.

---

## 4. Counterweights (keep the claims honest)

**F4.1 Cybenko 1989: one hidden layer suffices, in principle.** G. Cybenko, "Approximation by superpositions of
a sigmoidal function", *Mathematics of Control, Signals, and Systems* 2(4), 303–314 (1989). DOI
[10.1007/BF02551274](https://doi.org/10.1007/BF02551274). Read in a full scan
(https://documents.epfl.ch/groups/i/ip/ipg/www/2015-2016/Reading%20Group%20on%20Deep%20Neural%20Nets/Cybenko_MCSS.pdf).
- Theorem 2 (p. 308): "Let σ be any continuous sigmoidal function. Then finite sums of the form
  G(x) = Σ_{j=1}^N α_j σ(y_j^T x + θ_j) are dense in C(I_n). In other words, given any f ∈ C(I_n) and ε > 0,
  there is a sum, G(x), of the above form, for which |G(x) − f(x)| < ε for all x ∈ I_n."
- The fine print (p. 308): networks with one internal layer "can approximate continuous functions wtih
  arbitrary precision providing that no constraints are placed on the number of nodes or the size of the
  weights." [sic, "wtih"]
- The best line for the page (p. 313): "While the approximating properties we have described are quite
  powerful, we have focused only on existence. The important questions that remain to be answered deal with
  feasibility, namely how many terms in the summation (or equivalently, how many neural nodes) are required to
  yield an approximation of a given quality? … At this point, we can only say that we suspect quite strongly
  that the overwhelming majority of approximation problems will require astronomical numbers of terms."
- Scope: continuous sigmoidal σ. It does not literally cover ReLU (see F4.3).
- Confidence: high (quotes checked on the rendered page images, pp. 308 and 313).

**F4.2 Hornik 1991.** Kurt Hornik, "Approximation capabilities of multilayer feedforward networks", *Neural
Networks* 4(2), 251–257 (1991). DOI [10.1016/0893-6080(91)90009-T](https://doi.org/10.1016/0893-6080(91)90009-T).
Read in a scan (https://web.njit.edu/%7Eusman/courses/cs677_spring21/hornik-nn-1991.pdf).
- Abstract (p. 251): "We show that standard multilayer feedforward networks with as few as a single hidden layer
  and arbitrary bounded and nonconstant activation function are universal approximators with respect to L^p(μ)
  performance criteria, for arbitrary finite input environment measures μ, provided only that sufficiently many
  hidden units are available. If the activation function is continuous, bounded and nonconstant, then
  continuous mappings can be learned uniformly over compact input sets."
- (p. 252): "Hence, we conclude that it is not the specific choice of the activation function, but rather the
  multilayer feedforward architecture itself which gives neural networks the potential of being universal
  learning machines."
- Two cautions: "bounded" excludes ReLU; and "learned" here means approximated, not trained.
- Aggarwal's bibliography cites the 1989 paper instead: Hornik, Stinchcombe & White, "Multilayer feedforward
  networks are universal approximators", *Neural Networks* 2(5), 359–366, DOI
  [10.1016/0893-6080(89)90020-8](https://doi.org/10.1016/0893-6080(89)90020-8) (Crossref-confirmed; not read).
- Confidence: high for the abstract and the p. 252 line (page images checked).

**F4.3 Leshno, Lin, Pinkus & Schocken 1993: the version that covers ReLU.** "Multilayer Feedforward Networks
With a Nonpolynomial Activation Function Can Approximate Any Function", *Neural Networks* 6(6), 861–867 (1993).
DOI [10.1016/S0893-6080(05)80131-5](https://doi.org/10.1016/S0893-6080(05)80131-5). Read in a scan of the
published article on coauthor Pinkus's site (https://pinkus.net.technion.ac.il/files/2021/02/neural.pdf).
- Abstract (p. 861): "A standard multilayer feedforward network with a locally bounded piecewise continuous
  activation function can approximate any continuous function to any degree of accuracy if and only if the
  network's activation function is not a polynomial. We also emphasize the important role of the threshold,
  asserting that without it the last theorem does not hold."
- (p. 861): "This paper, however, does not concern learning."
- (p. 862): "since our findings require only a single hidden layer, we will assume hereafter that the network
  consists of three layers only: input, hidden, and output."
- ReLU is piecewise continuous, locally bounded and not a polynomial, so it qualifies (my reading).
- Confidence: high (rendered p. 861 checked).

**F4.4 One hidden layer makes any 1D zigzag exactly, at a price.** Raman Arora, Amitabh Basu, Poorya Mianjy,
Anirbit Mukherjee, "Understanding Deep Neural Networks with Rectified Linear Units", ICLR 2018 (PDF header:
"Published as a conference paper at ICLR 2018"). arXiv [1611.01491](https://arxiv.org/abs/1611.01491) (v6,
28 Feb 2018).
- Theorem 2.2: "Given any piecewise linear function ℝ → ℝ with p pieces there exists a 2-layer DNN with at most
  p nodes that can represent f. Moreover, any 2-layer DNN that represents f has size at least p − 1."
- Their convention (Definition 1): a network with k hidden layers "is called a (k + 1)-layer ReLU DNN", so
  "2-layer" means **one hidden layer**.
- For the toy: the 2^k-piece sawtooth needs between 2^k − 1 and 2^k ReLUs in one hidden layer.
- Confidence: high.

**F4.5 Hanin & Rolnick, ICML 2019: real networks sit far below the maximum.** Boris Hanin, David Rolnick,
"Complexity of Linear Regions in Deep Networks", *Proceedings of the 36th ICML*, PMLR 97:2596–2604 (2019).
https://proceedings.mlr.press/v97/hanin19a.html ; arXiv [1901.09021](https://arxiv.org/abs/1901.09021).
- The sawtooth itself (p. 2): "An example of Telgarsky (2015) shows that a sawtooth function with 2^n teeth can
  be expressed exactly using only 3n + 4 neurons, as shown in Figure 3. However, even slightly perturbing this
  network (by adding noise to the weights and biases) ruins this beautiful structure and severely reduces the
  number of linear pieces". Figure 3 caption: "slight perturbation of the weights and biases of the network (by
  Gaussian noise with standard deviation 0.1) greatly simplifies the linear regions captured by the network."
- Abstract: "we prove that for networks at initialization, the average number of regions along any
  one-dimensional subspace grows linearly in the total number of neurons, far below the exponential upper bound.
  … Our theory suggests that, even after training, the number of linear regions is far below exponential, an
  intuition that matches our empirical observations."
- The doubling myth (p. 3): "Theorem 1 defies the common intuition that, on average, each layer in N multiplies
  the number of regions formed up to the previous layer by a constant larger than one."
- On learnability (p. 1): "It has, however, also been noted that many expressible functions are not efficiently
  learnable, at least by gradient descent (Shalev-Shwartz et al., 2018)."
- Confidence: high (rendered pp. 1–2 checked).

**F4.6 Hanin & Rolnick, NeurIPS 2019.** "Deep ReLU Networks Have Surprisingly Few Activation Patterns", arXiv
[1906.00904](https://arxiv.org/abs/1906.00904) (journal-ref "NeurIPS 2019").
- Abstract: "recent work has showed that the practical expressivity of deep networks - the functions they can
  learn rather than express - is often far from the theoretical maximum. In this paper, we show that the average
  number of activation patterns for ReLU networks at initialization is bounded by the total number of neurons
  raised to the input dimension. We show empirically that this bound, which is independent of the depth, is
  tight both at initialization and during training, even on memorization tasks that should maximize the number
  of activation patterns."
- Conclusion: "they present the practical takeaway that the utility of depth may lie more in its effect on
  optimization than on expressivity."
- Confidence: high for the arXiv text; medium for the proceedings details (NeurIPS site did not load for me).

**F4.7 Eldan & Shamir 2016 (one line).** Ronen Eldan, Ohad Shamir, "The Power of Depth for Feedforward Neural
Networks", COLT 2016, PMLR 49:907–940 (https://proceedings.mlr.press/v49/eldan16.html ; arXiv
[1512.03965](https://arxiv.org/abs/1512.03965)). Abstract: "We show that there is a simple (approximately radial)
function on ℝ^d, expressible by a small 3-layer feedforward neural networks, which cannot be approximated by any
2-layer network, to more than a certain constant accuracy, unless its width is exponential in the dimension."
["networks" sic] Their "3-layer" means two hidden layers.
- Confidence: high.

**F4.8 Expressing is not learning.** Eran Malach, Shai Shalev-Shwartz, "Is Deeper Better only when Shallow is
Good?", arXiv [1903.03488](https://arxiv.org/abs/1903.03488) (2019). Abstract: "While current works account for
the importance of depth for the expressive power of neural-networks, it remains an open question whether these
benefits are exploited during a gradient-based optimization process. … We prove that when the distribution is
concentrated on the fine details, gradient-based algorithms are likely to fail. Using this result we prove that,
at least in some distributions, the success of learning deep networks depends on whether the distribution can be
well approximated by shallower networks, and we conjecture that this property holds in general."
- Also: Shalev-Shwartz, Shamir & Shammah, "Failures of Gradient-Based Deep Learning", arXiv
  [1703.07950](https://arxiv.org/abs/1703.07950) ("We describe four types of simple problems, for which the
  gradient-based algorithms commonly used in deep learning either fail or suffer from significant difficulties").
- Confidence: high for the abstracts; venue of Malach & Shalev-Shwartz not checked.

---

## 5. Circuits history (Rummage drawer candidate 1)

**F5.1 Håstad 1986.** Johan Håstad, "Almost optimal lower bounds for small depth circuits", *Proceedings of the
18th Annual ACM Symposium on Theory of Computing* (STOC '86), pp. 6–20. DOI
[10.1145/12130.12132](https://doi.org/10.1145/12130.12132) (Crossref-confirmed). ACM's page blocked me; I read
the author's copy at https://people.kth.se/~johanh/largesmalldepth.pdf , which carries the note "Essentially this
paper has been published in Advances for Computing" (i.e., the later journal-style version, not the STOC text).
- Abstract: "We give improved lower bounds for the size of small depth circuits computing several functions. In
  particular we prove almost optimal lower bounds for the size of parity circuits. Further we show that there are
  functions computable in polynomial size and depth k but requires exponential size when the depth is restricted
  to k − 1." [sic, "requires"]
- Theorem 1 (p. 10): "There are no depth k parity circuits of size 2^((1/10)^(k/(k−1)) n^(1/(k−1))) for n > n₀^k
  for some absolute constant n₀." Remark 6: "this is quite close to optimal since it is known that parity can be
  computed by depth k circuits of size n2^(n^(1/(k−1)))."
- His history (p. 2): "The first superpolynomial lower bounds for the circuits computing parity was obtained by
  Furst, Saxe and Sipser [FSS]. Ajtai [Aj] independently gave slightly stronger bounds and Yao [Y] proved the
  first exponential lower bounds."
- Plain version: parity (is the number of 1s odd?) is easy for deep circuits and needs exponentially many gates
  if the depth is held to a constant. Same shape as the sawtooth result, in Boolean logic.
- Confidence: high for the KTH text (rendered pp. 2 and 10); medium that the wording matches the STOC '86 print.

**F5.2 Yao 1985.** Andrew Chi-Chih Yao, "Separating the polynomial-time hierarchy by oracles", *26th Annual
Symposium on Foundations of Computer Science* (FOCS 1985), pp. 1–10. DOI
[10.1109/SFCS.1985.49](https://doi.org/10.1109/SFCS.1985.49) (Crossref-confirmed). Håstad gives Yao's bound as
"Ω(2^(n^(1/(4k))))" (Remark 6).
- Confidence: high for the record; medium for content (paper not read, paywalled).

**F5.3 The first superpolynomial bounds.** Furst, Saxe & Sipser, "Parity, circuits, and the polynomial-time
hierarchy", *Mathematical Systems Theory* 17(1), 13–27 (1984), DOI
[10.1007/BF01744431](https://doi.org/10.1007/BF01744431); Ajtai, "Σ¹₁-formulae on finite structures", *Annals of
Pure and Applied Logic* 24(1), 1–48 (1983), DOI [10.1016/0168-0072(83)90038-6](https://doi.org/10.1016/0168-0072(83)90038-6).
- Confidence: high for records (Crossref); not read.

**F5.4 Telgarsky draws the analogy himself.**
- 2016, p. 2: "Analogs to Theorem 1.1 for boolean circuits — which have boolean inputs routed through {and, or,
  not} gates — have been studied extensively by the circuit complexity community, where they are called depth
  hierarchy theorems. The seminal result, due to Håstad (1986), establishes the inapproximability of the parity
  function by shallow circuits (unless their size is exponential)."
- 2015 note, §3: "An early result showing the benefits of depth is due to Håstad (1986), who established, via an
  incredible proof, that boolean circuits consisting only of and gates and or gates require exponential size in
  order to approximate the parity function well." He adds that the parity function "is the Fourier basis over the
  boolean domain" and his tent compositions are "a piecewise affine approximation of a Fourier basis".
- Note: in the 2015 note the Håstad reference is his 1986 MIT PhD thesis, "Computational Limitations of Small
  Depth Circuits"; the 2016 paper cites "Håstad (1986)".
- Confidence: high.

---

## 6. Paper-folding history (Rummage drawer candidate 2)

**F6.1 The Historical Society of Pomona Valley page (her own society; archived).** "Fold in half 12 Times",
pomonahistorical.org/12times.htm, Wayback capture of 26 Apr 2005:
http://web.archive.org/web/20050426093144/http://pomonahistorical.org:80/12times.htm (the live URL now 404s).
- "Britney Gallivan, one of our members, has solved the Paper Folding Problem. The problem is a well known
  challenge: to fold paper in half more than seven times, using paper of any size or shape. Many references say it
  is impossible to fold paper more than seven or eight times."
- "Britney was given the believed to be an impossible challenge of folding anything half 12 times as extra credit
  in a math class. After extensive experimentation she folded a piece of gold 12 times breaking the record. This
  was using alternate directions of folding. But, the challenge was then said to be for folding paper."
- "Britney derived folding limits in December of 2001 and folded paper in half 12 times in January of 2002, while
  a junior in High School. She now attends U. C. Berkeley"
- "In one day she was the first person to set the world record for folding paper in half 9, 10, 11 or 12 times."
- Her counting rule: "For a sheet to be considered folded n times it must be be convincingly documented and
  independently verified that (2^n) unique layers lie in at least one straight line." [sic, "be be"]
- **The formulas** (shown as images on the page; I read the archived image files): single direction,
  **L = (π·t/6)(2^n + 4)(2^n − 1)**, "where L in minimum possible length of the material, t is material thickness,
  and n is the number of folds possible in one direction" [sic, "in"]; alternate directions,
  **W = π t 2^(3(n−1)/2)**, the width of a square sheet, described as "a bound that can not be exceeded".
- The booklet: "How to Fold Paper in Half Twelve Times - An "Impossible Challenge" solved and explained", "over 40
  pages", sold by the Society for $6.00.
- Sanity check (my arithmetic): n = 12 and L = 4,000 ft (1,219 m) imply t ≈ 0.14 mm, a plausible thickness for
  thin tissue.
- Confidence: high for what the page says (it is the closest thing to primary I found online). The page does not
  name the paper type or length.

**F6.2 Guinness World Records entry.** "Most times to fold a piece of paper",
https://www.guinnessworldrecords.com/world-records/494571-most-times-to-fold-a-piece-of-paper .
- "Who Britney Gallivan What 12 total number Where United States (Ponoma) When 27 January 2002" [sic, "Ponoma"]
- "It was an accepted belief that folding a piece of paper in half more than 8 times was impossible. On 27 January
  2002, high school student, Britney Gallivan, of Pomona, California, USA, folded a single piece of paper in half
  12 times and was the first person to fold a single piece paper in half 9, 10, 11, and 12 times. The tissue paper
  used was 4,000 ft (1,219 m; 0.75 miles) long."
- Confidence: high for what GWR says; GWR is the record-keeper, not an eyewitness.

**F6.3 Her own account (GWR feature, 22 Oct 2025, by Vicki Newman, quoting her video).**
https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth
- "Back in 2001, my honours pre-calculus instructor challenged anyone in the class to fold anything in half 12
  times." (GWR's spelling.)
- The gold: "a piece of gold foil that's 4 in x 4 in (10.16 cm x 10.16 cm) and is 11 millionth of an inch thin".
  "My teacher stated that he had misspoken and that the challenge was actually to fold any piece of paper in half
  12 times."
- Why it gets hard: "As your number of folds increases, you need four times the length to achieve the next fold."
- Setting: GWR writes that she "found a building with a long enough corridor to lay the paper out"; she says
  "After eight hours of crawling on the floor, I was able to successfully fold the paper in half 12 times."
- Confidence: medium-high (her words as quoted by GWR; I did not watch the video).

**F6.4 Later records, for context.**
- NPR, Mark Memmott, "Record Folders: 54,000 Feet Of Paper; 13 Folds; One New Standard", 5 Dec 2011 (read via
  the KBIA mirror, https://www.kbia.org/post/record-folders-54000-feet-paper-13-folds-one-new-standard ; npr.org
  refused me): students from St. Mark's School (Massachusetts) folded "54,000 feet of toilet paper" 13 times in
  MIT's "Infinite Corridor"; "We knew we were going to have to tape strips of paper together to get one great big
  long strip."
- The same NPR piece on MythBusters: "where the crew took a football field-sized piece of paper and were able to
  fold it over 11 times."
- Confidence: medium (one news report, read through a mirror). The MythBusters episode (usually given as
  "Underwater Car") and its air date are unverified; Discovery's page refused me.

---

## 7. Edges to shapes (the More-to-try)

**F7.1 Zeiler & Fergus.** Matthew D. Zeiler, Rob Fergus, "Visualizing and Understanding Convolutional Networks",
*Computer Vision – ECCV 2014*, Lecture Notes in Computer Science, pp. 818–833. DOI
[10.1007/978-3-319-10590-1_53](https://doi.org/10.1007/978-3-319-10590-1_53) (Crossref). Read as arXiv
[1311.2901](https://arxiv.org/abs/1311.2901) v3 (28 Nov 2013); the ECCV chapter's wording may differ slightly.
- The layer-by-layer description (§4): "The projections from each layer show the hierarchical nature of the
  features in the network. Layer 2 responds to corners and other edge/color conjunctions. Layer 3 has more
  complex invariances, capturing similar textures (e.g. mesh patterns (Row 1, Col 1); text (R2,C4)). Layer 4
  shows significant variation, but is more class-specific: dog faces (R1,C1); bird's legs (R4,C2). Layer 5 shows
  entire objects with significant pose variation, e.g. keyboards (R1,C11) and dogs (R4)."
- Conclusion: the features show "many intuitively desirable properties such as compositionality, increasing
  invariance and class discrimination as we ascend the layers."
- Their text does not call layer 1 "edges"; it shows layer 1 filters as images, and calls Krizhevsky et al.'s
  first-layer filters "a mix of extremely high and low frequency information".
- Their visualizations are "the top 9 activations in a random subset of feature maps", i.e., hand-picked
  examples of one trained network, not a census.
- Aggarwal's bibliography dates the paper "ECCV, Springer, pp. 818–833, 2013"; the conference was 2014.
- Confidence: high for the arXiv text.

**F7.2 Olah et al., "Zoom In".** Chris Olah, Nick Cammarata, Ludwig Schubert, Gabriel Goh, Michael Petrov, Shan
Carter, "Zoom In: An Introduction to Circuits", *Distill* 5(3), published 10 March 2020. DOI
[10.23915/distill.00024.001](https://doi.org/10.23915/distill.00024.001). https://distill.pub/2020/circuits/zoom-in/
- Framing: "Three Speculative Claims about Neural Networks"; "These claims are deliberately speculative."
- "Early layers contain features like edge or curve detectors, while later layers have features like floppy ear
  detectors or wheel detectors. The community is divided on whether this is true."
- Assembly: "Curve detectors are primarily implemented from earlier, less sophisticated curve detectors and line
  detectors. These curve detectors are used in the next layer to create 3D geometry and complex shape detectors."
- "You can watch a circle detector be assembled from curves. You can see a dog head be assembled from eyes,
  snout, fur and tongue. You can observe how a car is composed from wheels and windows."
- Where: "We'll focus on curve detectors in layer mixed3b, an early layer of InceptionV1." (Not "layer 2".)
- The catch: "Neural networks often contain "polysemantic neurons" that respond to multiple unrelated inputs. For
  example, InceptionV1 contains one neuron that responds to cat faces, fronts of cars, and cat legs."
- Confidence: high.

**F7.3 Hubel & Wiesel's hierarchy proposal (verified elsewhere).** Cite `research/toy-9.1-9.2-9.3-facts.md`
F-A2: Hubel & Wiesel 1962, *J. Physiol.* 160(1), 106–154, DOI
[10.1113/jphysiol.1962.sp006837](https://doi.org/10.1113/jphysiol.1962.sp006837), p. 143: "cells with complex
fields are of higher order, having cells with simple fields as their afferents", and their own caveat, p. 144:
"Proposals such as those of Text-figs. 19 and 20 are obviously tentative and should not be interpreted
literally."
- Confidence: high (verified in that packet, page images checked there).

**F7.4 Simplification note.** "Layer 1 = edges, layer 2 = shapes, layer 3 = whiskers" is a teaching cartoon.
What the sources support: early layers of trained vision nets often contain edge-, line- and curve-like
detectors; later layers respond to larger, more class-specific patterns (Zeiler & Fergus, F7.1); some circuits
can be traced from simpler to more complex detectors (Olah et al., F7.2). They also say the layer numbers vary by
network (curves at mixed3b of InceptionV1), Olah et al. call the claims "speculative", and single units can be
polysemantic. A hand-built edge-then-corner detector in the toy is a fair illustration if the page calls it a
hand-built example.
- Confidence: high (synthesis of quotes above).

---

## 8. The tent map itself (low priority)

**F8.1** The tent is the classic tent map of one-dimensional dynamics. Yuri Kuznetsov's lecture chapter
"Symbolic dynamics and global bifurcations" (Utrecht course notes,
https://webspace.science.uu.nl/~kouzn101/NLDV/Lect13.pdf ), Example 7.10: "the tent map: y ↦ T(y) = 1 − |1 − 2y|,
y ∈ I" with I = [0, 1], paired with "the logistic map … F(x) = 4x(1 − x)"; it then shows the two are conjugate
("all topological properties of F and T are the same").
- 1 − |1 − 2y| equals 2y on [0, 1/2] and 2 − 2y on [1/2, 1], which is Telgarsky's mirror map on [0, 1] (my
  algebra). Telgarsky's Lemma 3.10 lists 4z(1 − z) as an alternative triangle function, the same pairing.
- Composing T k times gives 2^(k−1) teeth (F2.5 for the proof in Telgarsky's notation; my numerical check).
- Confidence: medium (lecture notes, not a published textbook; attribution to Kuznetsov is from the URL path).
  A standard textbook reference (Alligood, Sauer & Yorke; Devaney; Strogatz) was not checked.

---

## Commonly misstated, in one place

1. **"Deep always beats shallow."** The theorems say some functions are far cheaper for deep nets to
   *represent* (Telgarsky F2.2; Eldan & Shamir F4.7). They say nothing about every task. Hanin & Rolnick find
   typical deep nets, random or trained, have region counts like shallow nets with the same neuron count (F4.5,
   F4.6).
2. **"One hidden layer can't approximate X."** It can approximate any continuous function on a bounded box,
   given enough units (Cybenko F4.1; Hornik F4.2; Leshno et al. F4.3, which covers ReLU). In 1D it can build the
   sawtooth exactly, with 2^k − 1 ReLUs for 2^k pieces (Arora et al. F4.4). The cost is the point, not
   impossibility. Cybenko himself guessed "astronomical numbers of terms" for most problems.
3. **"Telgarsky proved gradient descent finds the sawtooth."** No. Both papers are representation results
   ("There exists f …"; keywords "representation, approximation"), F2.7. Hanin & Rolnick show small weight noise
   wipes out the sawtooth's pieces (F4.5); Malach & Shalev-Shwartz show depth separations can be hard to learn
   (F4.8).
4. **"Every layer doubles the regions of any network."** Only for special, hand-set weights (Montúfar et al.,
   F3.4–F3.6). Hanin & Rolnick: "Theorem 1 defies the common intuition that, on average, each layer in N
   multiplies the number of regions formed up to the previous layer by a constant larger than one."
5. **"Layer 1 sees edges, layer 2 shapes, layer 3 whiskers" as a law.** A cartoon (F7.4). Zeiler & Fergus name
   corners at layer 2 in one network; Olah et al. find curves at mixed3b of InceptionV1 and call their claims
   "speculative"; neurons can be polysemantic.
6. **Teeth vs pieces vs peaks.** k compositions give 2^(k−1) teeth (peaks), 2^k straight pieces, crossing number
   2^k + 1 (F2.5). "2^k teeth" is wrong by a factor of two. Hanin & Rolnick's "2^n teeth with 3n + 4 neurons" uses
   their own n.
7. **"Telgarsky's tent is exactly 2 ReLUs."** His is σ_R(2σ_R(x) − 4σ_R(x − 1/2)): two hidden ReLUs plus an outer
   one ("2 nodes in each of 2k layers"; "3k³ + 12 total nodes"). Two per layer is right on [0, 1] once the
   combination is folded into the next layer (F2.4, F3.5).
8. **"Telgarsky invented the sawtooth."** The tent map is classic dynamics (F8.1); Montúfar et al. folded the
   line with two ReLUs in Feb 2014 (F3.5); Telgarsky credits them, Szymanski & McCane, and Schmitt (F2.8). His
   contribution is the separation theorem.
9. **"Telgarsky separates k from k + 1 layers."** His gap is Θ(k³) layers vs O(k) layers (F2.2). Eldan & Shamir
   separate 3-layer from 2-layer nets in high dimension (F4.7). Telgarsky notes a k vs k + 1 strengthening is
   "natural to suppose" but open in his paper.
10. **"Universal approximation covers ReLU" (citing Cybenko or Hornik 1991).** Cybenko needs a continuous sigmoidal
    σ; Hornik 1991 needs a bounded one. Leshno et al. 1993 is the ReLU-inclusive result, and they stress the bias
    ("threshold") is needed (F4.1–F4.3).
11. **"Universal approximation means the network will learn it."** Leshno et al.: "This paper, however, does not
    concern learning." Hornik's "can be learned" means "can be approximated" (F4.2, F4.3).
12. **Book pointers.** The 2nd edition's §4.2 is "Why Is Depth Beneficial?" (p. 120). "The (Secrets to the) Power
    of Function Composition" was the 1st edition's §1.5, not §4.2 (F1.6). The §4.2.1 proof pointer [351] is a
    Montúfar paper on deep belief networks, not the linear-regions paper (F1.3).
13. **"Zeiler & Fergus, ECCV 2013."** Aggarwal's bibliography says 2013; the ECCV paper is 2014 (arXiv Nov 2013).
14. **Paper folding.** "Seven folds is the limit": sources disagree on the old belief (the Society's page: "seven
    or eight"; GWR: "more than 8 times"). "She folded toilet paper": GWR says "tissue paper". "She was in junior
    high": she was a junior in high school. "The 2011 St. Mark's 13 folds broke her record": that strip was taped
    together, so it is a different kind of record (F6.4). "MythBusters showed 7 is the limit": NPR reports they
    reached 11 with a football-field-sized sheet. Gold came first: she folded gold foil 12 times before the
    challenge was restated as paper (F6.1, F6.3).
15. **"Montúfar et al.'s counts happen by chance in real nets."** They argue only that a small enough
    neighborhood keeps the count, with a probability that "may be very small" (F3.6).

---

## Could not verify

- **Gallivan's exact age** (often given as 16 or 17): no primary statement found; the Society's page says "a
  junior in High School". The **booklet itself** was not read; "over 40 pages" (Society) vs a 48-page listing
  seen only in a search summary of Google Books. **Paper type**: GWR says "tissue paper"; many secondary sources
  say toilet paper; the Society's page does not say. **Venue**: GWR 2025 says "a building with a long enough
  corridor"; claims that it was a shopping mall are unverified.
- **MythBusters**: episode title ("Underwater Car"), season and air date, and the equipment (steamroller, hangar)
  are unverified; only the 11-fold figure is from a news report (NPR, F6.4).
- **Montúfar et al. NIPS 2014 page range** (2924–2932) seen only in a citing paper and search metadata; NeurIPS
  proceedings pages refused me. Same for Hanin & Rolnick's NeurIPS 2019 proceedings record and the venue of
  Malach & Shalev-Shwartz.
- **Håstad's STOC '86 wording**: I read the author's later version (KTH copy). **Yao 1985**, **Furst–Saxe–Sipser**,
  **Ajtai**: records only, texts not read.
- **Aggarwal p. 121** (the rest of §4.2) is paywalled; whether it mentions anything like the sawtooth is unknown.
  The bibliography's silence on Telgarsky and Montúfar et al. suggests it does not.
- **Hornik 1991 Theorem 1** wording: the scan was ambiguous at the resolution I used, so I quote only the abstract
  and the p. 252 line.
- **Pascanu et al. 2013 venue** (ICLR 2014) inferred from their acknowledgments, not checked on OpenReview.
- **A textbook definition of the tent map** (Alligood–Sauer–Yorke, Devaney, Strogatz) was not checked; F8.1 rests
  on lecture notes.

---

*Reading copies used (all fetched 24 Dec 2026): Aggarwal front matter, back matter and Ch. 4 preview from
link.springer.com / page-one.springer.com · Telgarsky arXiv 1602.04485v2 and 1509.08101v2 · Montúfar et al.
arXiv 1402.1869v2 · Pascanu et al. arXiv 1312.6098v5 · Eldan & Shamir arXiv 1512.03965 · Hanin & Rolnick arXiv
1901.09021v2 and 1906.00904v2 · Arora et al. arXiv 1611.01491v6 · Malach & Shalev-Shwartz arXiv 1903.03488 ·
Zeiler & Fergus arXiv 1311.2901v3 · Cybenko scan (EPFL) · Hornik 1991 scan (NJIT) · Leshno et al. scan (Pinkus) ·
Håstad (KTH) · Olah et al. distill.pub · Pomona Historical Society page via Wayback (2005) · GWR record and
2025 feature · NPR via KBIA · Kuznetsov lecture notes (Utrecht).*

---

## Spot checks by the toy's builder (24 Dec 2026)

- Telgarsky 2015 abstract (arXiv 1509.08101, abstract page): "a deep network with 2 nodes in each of 2k
  layers achieves zero error" and "error at least 1/6": match F2.3.
- Hanin & Rolnick 2019 abstract (arXiv 1901.09021): "the average number of regions along any
  one-dimensional subspace grows linearly in the total number of neurons": matches F4.5.
- The toy's own counts (pieces 2^k, teeth 2^(k−1), corners at j/2^k) are computed exactly by
  `site/src/toys/depth/pieces.js` and tested for k = 0…10 in `site/tests/depth.test.js`, matching F2.5.
- The jiggle uses Hanin & Rolnick's spread (SD 0.1); the toy's own counts over jiggles 1–101 are its own
  measurements, not theirs, and the page says so.
