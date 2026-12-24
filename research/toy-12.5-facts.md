# Toy 12.5 facts packet: "Forger and Detective" (generative adversarial networks)

*v1.0 · 24 Dec 2026 · fact desk (Flame's research agent)*

This file holds sources, not copy. Every fact below was checked against the source named on 24 Dec 2026,
unless its confidence line says otherwise.

**Confidence key.** **High**: I read the primary source (or the publisher's or author's own copy) and quote it.
**Medium**: a reliable secondary source, a primary source I saw only in part, a machine-made transcript, or my
own reading of a source that does not say it in one sentence. **Low / unverified**: widely repeated, but I could
not check it. Those are collected at the end. **Computed**: arithmetic I did myself (shown, so anyone can redo
it); it is not a citation.

Notes on reading: the PDFs (Springer front matter and chapter preview, Goodfellow et al. 2014 in both its arXiv
and NeurIPS versions, the 2016 tutorial, Metz, Salimans, Heusel, Mescheder, Arjovsky, Lin et al., Carlini et al.,
Schmidhuber 2020, Aggarwal's slides) were downloaded and their text layers read in full where cited; Figure 1
and Proposition 2 of the 2014 paper were also checked against rendered page images. Text layers drop ligatures
("fi", "fl"), which I restored. Formulas are rewritten in plain Unicode (p_data, p_g, D*_G). Curly quotes and
apostrophes in web interviews are normalized to straight ones. Square brackets inside quotes are mine. Where a
source has a typo, it is kept and marked [sic].

**What the toy shows, mapped to the sources.** A 1-D GAN (the 2014 paper's Figure 1 is also 1-D: F2.7); real
data with two humps (the 2014 figure has one hump; the 2016 tutorial's Figure 14 uses a 1-D two-Gaussian
mixture, but to explain KL directions, not GAN training: F3.8); the discriminator's score curve (D*, F2.8;
"probability" caveats, F3.3, §8); both losses (they need not track quality, F4.6); mode collapse counted across
seeds (no agreed definition, F4.7; partial collapse common, F3.10; seed sensitivity, F4.8); learning rates and
discriminator steps per round (k, F2.5; Goodfellow's later advice, F3.4; TTUR, F4.3; Dirac-GAN, F4.5); and
oscillation (F3.9, F3.11, F4.1, F4.5).

---

## 1. The companion textbook (Aggarwal)

**F1.1 Where toy 12.5 lives in the book (2nd-ed numbering): §12.5 is right.** Titles and start pages exactly as
printed in the contents of Springer's free front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(downloaded 24 Dec 2026; Chapter 12 is on contents pp. XX–XXI). Book: Charu C. Aggarwal, *Neural Networks and Deep
Learning: A Textbook*, 2nd ed., Springer Cham 2023, DOI [10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0).

Chapter 12 "Advanced Topics in Deep Learning", pp. 435–485 (Crossref), DOI
[10.1007/978-3-031-29642-0_12](https://doi.org/10.1007/978-3-031-29642-0_12):

| Section (title as printed) | Starts p. | Toy |
|---|---|---|
| 12.1 Introduction | 435 | |
| 12.2 Attention Mechanisms | 436 | (toys 12.1, 12.2) |
| 12.2.1 Recurrent Models of Visual Attention | 437 | |
| 12.2.2 Attention Mechanisms for Image Captioning | 439 | |
| 12.2.3 Soft Image Attention with Spatial Transformer | 440 | |
| 12.2.4 Attention Mechanisms for Machine Translation | 442 | |
| 12.2.5 Transformer Networks | 446 | |
| 12.2.5.1 How Self Attention Helps | 446 | |
| 12.2.5.2 The Self-Attention Module | 447 | |
| 12.2.5.3 Incorporating Positional Information | 449 | |
| 12.2.5.4 The Sequence-to-Sequence Transformer | 450 | |
| 12.2.5.5 Multihead Attention | 450 | |
| 12.2.6 Transformer-Based Pre-trained Language Models | 451 | |
| 12.2.6.1 GPT-n · 12.2.6.2 BERT · 12.2.6.3 T5 | 452 · 454 · 455 | |
| 12.2.7 Vision Transformer (ViT) | 457 | |
| 12.2.8 Attention Mechanisms in Graphs | 458 | |
| 12.3 Neural Turing Machines | 459 | (toy 12.3) |
| 12.4 Adversarial Deep Learning | 463 | not this toy (adversarial examples; see §8) |
| **12.5 Generative Adversarial Networks (GANs)** | **467** | **12.5** |
| 12.5.1 Training a Generative Adversarial Network | 468 | 12.5 |
| 12.5.2 Comparison with Variational Autoencoder | 470 | |
| 12.5.3 Using GANs for Generating Image Data | 470 | |
| 12.5.4 Conditional Generative Adversarial Networks | 471 | |
| 12.6 Competitive Learning | 476 | |
| 12.6.1 Vector Quantization · 12.6.2 Kohonen Self-Organizing Map | 477 · 478 | |
| 12.7 Limitations of Neural Networks | 480 | |
| 12.7.1 An Aspirational Goal: Few Shot Learning · 12.7.2 An Aspirational Goal: Energy-Efficient Learning | 481 · 482 | |
| 12.8 Summary · 12.9 Bibliographic Notes and Software Resources · 12.10 Exercises | 483 · 483 · 485 | |

- So §12.5 runs pp. 467–475 (about nine pages), with the training subsection §12.5.1 at pp. 468–469. There is
  no separate printed subsection on mode collapse or convergence in the contents.
- Related, elsewhere in the 2nd ed.: §5.10.4.3 "Relationship with Generative Adversarial Networks" (p. 208),
  inside the variational-autoencoder section of Chapter 5.
- The Preface (p. VIII) says: "Several advanced topics like deep reinforcement learning, attention mechanisms,
  neural Turing mechanisms, and generative adversarial networks are discussed in Chapters 11 and 12." And (p.
  VIII, "What Is New in The Second Edition"): "Chapter 12 contains expanded discussions on attention mechanisms
  for graphs and computer vision, transformers, pre-trained language models, and adversarial learning."
- Confidence: high for numbers, titles and pages. Chapter bodies past p. 436 are paywalled (see F1.3 and the
  Low list).

**F1.2 1st-edition numbering (do not mix).** From Springer's 1st-ed front matter,
https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1 (Springer 2018, DOI
[10.1007/978-3-319-94463-0](https://doi.org/10.1007/978-3-319-94463-0)); page range from Crossref.
- **Chapter 10** "Advanced Topics in Deep Learning" (pp. 419–458), DOI
  [10.1007/978-3-319-94463-0_10](https://doi.org/10.1007/978-3-319-94463-0_10): **10.4** Generative Adversarial
  Networks (GANs) (p. 438); 10.4.1 Training a Generative Adversarial Network (439); 10.4.2 Comparison with
  Variational Autoencoder (442); 10.4.3 Using GANs for Generating Image Data (442); 10.4.4 Conditional Generative
  Adversarial Networks (444); next, 10.5 Competitive Learning (449).
- Also in the 1st ed.: **1.7.3** Generative Adversarial Networks (p. 45), a preview in Chapter 1 that the 2nd-ed
  Chapter 1 contents no longer list; **4.10.4.3** Relationship with Generative Adversarial Networks (p. 213).
- The 1st ed. has **no** "Adversarial Deep Learning" section; the 2nd ed. added §12.4.
- So: 1st-ed 10.4 = 2nd-ed 12.5 (same four subsection titles); 1st-ed 4.10.4.3 = 2nd-ed 5.10.4.3.
- Confidence: high.

**F1.3 Aggarwal's own 2nd-ed words (pp. 435–436).** Read in Springer's free preview of the chapter's first two
pages, https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_12. (Cite, never copy at length.)
- Chapter epigraph (p. 435) is about attention, not GANs: ""One of the greatest gifts you can give to anyone is
  the gift of attention." – Jim Rohn".
- His one-paragraph definition (p. 435, item 3 of the chapter's topic list): "Generative adversarial networks:
  Generative adversarial networks are generative models of data, which create realistic samples from training
  data by using two adversarial networks. The generator network creates synthetic samples, and the discriminator
  network is a classifier that distinguishes between real and synthetic samples. The two networks are
  simultaneously trained as adversaries, until the discriminator is no longer able to distinguish between real
  and synthetic samples."
- Chapter organization (p. 436): "Adversarial learning is presented in section 12.4. Generative adversarial
  networks are discussed in section 12.5."
- Note for the page: his last sentence describes the intended end point. Whether training gets there is exactly
  what the toy probes (F3.9, F4.5). This is my reading, not a claim he makes.
- Confidence: high (publisher's own preview). The Springer chapter page's free abstract is only the first
  sentence of §12.1.

**F1.4 Aggarwal's 1st-edition slides on GANs (not the 2nd-ed text).** His site,
http://www.charuaggarwal.net/neural.htm, says the slides "are currently only for the first edition in large part."
Deck: http://www.charuaggarwal.net/Chap10slides.pdf (53 slides; GAN slides 21–40, headed "Neural Networks and
Deep Learning, Springer, 2018 Chapter 10.4").
- Slide 22: "Generative adversarial network creates an unsupervised generative model of the data." "Unlike the
  variational autoencoder, the generative portion does not directly see the training data." "Indirectly receives
  feedback from a discriminator as to whether or not its generated samples are realistic."
- Slide 23 ("Adversarial Training"): "Simultaneous training of generators and discriminators with opposite
  objectives." "Helpful to think of generator as counterfeiter and discriminator as police."
- Slide 26: "D(X): Discriminator output probability that sample X is real." Objective:
  Maximize_D J_D = Σ_{X∈R_m} log D(X) + Σ_{X∈S_m} log(1 − D(X)), "maximized when real examples are correctly
  classified to 1 and synthetic examples are correctly classified to 0."
- Slide 29 ("How to Solve?"): "Alternately perform updates with respect to generator and discriminator
  parameters." "Common to use k steps of the discriminator for each step of the generator (backprop)."
- Slide 30 (the non-saturating trick): "Maximize log D(X) for each X ∈ S_m instead of minimizing log(1 − D(X))."
  "This alternative objective function sometimes works better during the early iterations of optimization." "–
  Faster learning."
- Slide 25 (architecture diagram label): "BACKPROPAGATE ALL THE WAY FROM OUTPUT TO GENERATOR TO COMPUTE GRADIENTS
  (BUT UPDATE ONLY GENERATOR)".
- **Not on the slides:** mode collapse, oscillation, non-convergence. Whether the 2nd-ed §12.5 text discusses
  them is unverified (Low list).
- Confidence: high that these are his slide words; medium as a guide to the 2nd-ed text.

**F1.5 A figure credit.** 2nd-ed acknowledgments (p. XI, in the part headed "Acknowledgements for the First
Edition"): "Alec Radford provided Figure 12.11, which appears in Chapter 12." The 1st-ed front matter says "Alec
Radford provided Figure 10.8, which appears in Chapter 10." Radford is first author of the DCGAN paper (Radford,
Metz, Chintala, arXiv [1511.06434](https://arxiv.org/abs/1511.06434), 19 Nov 2015), and Aggarwal's slides 31–34
show DCGAN images credited "[Radford, Metz, Chintala]". That Figure 12.11 is a DCGAN image is my inference.
Confidence: high for the sentences; medium for what the figure shows.

---

## 2. Goodfellow et al. 2014, "Generative Adversarial Nets"

**F2.1 The paper, its two versions, its authors.**
- Authors, in order: **Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil
  Ozair, Aaron Courville, Yoshua Bengio**; "Département d'informatique et de recherche opérationnelle, Université
  de Montréal". Footnotes: Pouget-Abadie visiting from École Polytechnique, Ozair from Indian Institute of
  Technology Delhi; "Yoshua Bengio is a CIFAR Senior Fellow." Code: "All code and hyperparameters available at
  http://www.github.com/goodfeli/adversarial".
- **arXiv:** [1406.2661](https://arxiv.org/abs/1406.2661), v1 submitted "Tue, 10 Jun 2014 18:58:17 UTC"; v1 is
  the only version. Oddity: the arXiv listing title is **"Generative Adversarial Networks"**, while the PDF's own
  title is **"Generative Adversarial Nets"**.
- **NeurIPS:** *Advances in Neural Information Processing Systems 27* (NIPS 2014), pp. 2672–2680,
  https://proceedings.neurips.cc/paper_files/paper/2014/hash/5ca3e9b122f61f8f06494c97b1afccf3-Abstract.html
  (PDF: https://papers.nips.cc/paper/5423-generative-adversarial-nets.pdf). The conference: "NIPS 2014 The
  Twenty-Eighth Annual Conference on Neural Information Processing Systems Mon Dec 8th through Sat the 13th Palais
  des Congrès de Montréal" (nips.cc/Conferences/2014). The nips.cc listing calls it a "2014 Poster". (Proceedings
  volume 27, the 28th conference: both are right.)
- **The versions differ.** The NeurIPS camera-ready (PDF metadata modified 2 Dec 2014) has a rewritten related
  work section that adds a VAE comparison, the predictability-minimization paragraph (F6.2) and the
  adversarial-examples paragraph (F8); drops the SML/PCD analogy after the k-steps passage; and changes the remark
  after Proposition 2 (F2.10). Neither version uses the words "mode collapse" (F2.11).
- Page references below: arXiv v1 page, and NeurIPS PDF page (proceedings page = 2671 + PDF page, computed from
  the 2672–2680 range).
- Confidence: high.

**F2.2 Abstract (both versions, wording nearly identical; arXiv shown).** "We propose a new framework for
estimating generative models via an adversarial process, in which we simultaneously train two models: a generative
model G that captures the data distribution, and a discriminative model D that estimates the probability that a
sample came from the training data rather than G. The training procedure for G is to maximize the probability of D
making a mistake. This framework corresponds to a minimax two-player game. In the space of arbitrary functions G
and D, a unique solution exists, with G recovering the training data distribution and D equal to 1/2 everywhere.
In the case where G and D are defined by multilayer perceptrons, the entire system can be trained with
backpropagation." (The NeurIPS PDF's abstract has the same wording; the proceedings web page's abstract says
"via adversarial nets" instead of "via an adversarial process". Quote the PDF.) Confidence: high.

**F2.3 The counterfeiters and the police (arXiv p. 1; NeurIPS PDF p. 1 = proc. p. 2672).** "In the proposed
adversarial nets framework, the generative model is pitted against an adversary: a discriminative model that learns
to determine whether a sample is from the model distribution or the data distribution. The generative model can be
thought of as analogous to a team of counterfeiters, trying to produce fake currency and use it without detection,
while the discriminative model is analogous to the police, trying to detect the counterfeit currency. Competition
in this game drives both teams to improve their methods until the counterfeits are indistiguishable [sic] from the
genuine articles." Confidence: high (identical in both versions, typo included).

**F2.4 The setup and the value function (arXiv p. 2–3; NeurIPS PDF p. 3).**
- "To learn the generator's distribution p_g over data x, we define a prior on input noise variables p_z(z), then
  represent a mapping to data space as G(z; θ_g), where G is a differentiable function represented by a multilayer
  perceptron with parameters θ_g. We also define a second multilayer perceptron D(x; θ_d) that outputs a single
  scalar. D(x) represents the probability that x came from the data rather than p_g."
- "In other words, D and G play the following two-player minimax game with value function V(G, D):
  min_G max_D V(D, G) = E_{x∼p_data(x)}[log D(x)] + E_{z∼p_z(z)}[log(1 − D(G(z)))]. (1)" (The paper writes
  V(G, D) in the sentence and V(D, G) in the equation; that inconsistency is the paper's.)
- On the theory's scope: "the training criterion allows one to recover the data generating distribution as G and D
  are given enough capacity, i.e., in the non-parametric limit. See Figure 1 for a less formal, more pedagogical
  explanation of the approach."
- Confidence: high.

**F2.5 k discriminator steps per generator step; k = 1 in the experiments (arXiv pp. 3–4; NeurIPS PDF pp. 3–4).**
- "In practice, we must implement the game using an iterative, numerical approach. Optimizing D to completion in
  the inner loop of training is computationally prohibitive, and on finite datasets would result in overfitting.
  Instead, we alternate between k steps of optimizing D and one step of optimizing G. This results in D being
  maintained near its optimal solution, so long as G changes slowly enough."
- Algorithm 1 caption: "Minibatch stochastic gradient descent training of generative adversarial nets. The number
  of steps to apply to the discriminator, k, is a hyperparameter. We used k = 1, the least expensive option, in our
  experiments." After the algorithm: "The gradient-based updates can use any standard gradient-based learning rule.
  We used momentum in our experiments."
- Algorithm 1 updates: discriminator by "ascending its stochastic gradient" ∇_θd (1/m) Σᵢ [log D(x⁽ⁱ⁾) + log(1 −
  D(G(z⁽ⁱ⁾)))]; generator by "descending its stochastic gradient" ∇_θg (1/m) Σᵢ log(1 − D(G(z⁽ⁱ⁾))).
- Typo in both versions: Algorithm 1 says to sample noise "from noise prior p_g(z)" [sic]; it means p_z(z).
- This is **alternating** updates. The 2016 tutorial describes **simultaneous** updates instead (F3.4). The toy's
  "discriminator steps per round" is the paper's k.
- Confidence: high.

**F2.6 Saturation and the non-saturating trick (arXiv p. 3; NeurIPS PDF p. 3 = proc. p. 2674).** "In practice,
equation 1 may not provide sufficient gradient for G to learn well. Early in learning, when G is poor, D can reject
samples with high confidence because they are clearly different from the training data. In this case, log(1 −
D(G(z))) saturates. Rather than training G to minimize log(1 − D(G(z))) we can train G to maximize log D(G(z)).
This objective function results in the same fixed point of the dynamics of G and D but provides much stronger
gradients early in learning." Confidence: high (identical in both versions).

**F2.7 Figure 1 and its caption: a 1-D picture, the one our toy mirrors (arXiv p. 3; NeurIPS PDF p. 4 = proc. p.
2675).** The figure has four panels (a)–(d), each with a lower line labeled z, an upper line labeled x, upward
arrows from z to x, and above x three curves. The data curve is **a single bump** (one hump), not two. Caption,
complete, checked against the rendered page (the paper bolds the "d" of "discriminative" and the "g" of
"generative"):

> "Figure 1: Generative adversarial nets are trained by simultaneously updating the discriminative distribution (D,
> blue, dashed line) so that it discriminates between samples from the data generating distribution (black, dotted
> line) p_x from those of the generative distribution p_g (G) (green, solid line). The lower horizontal line is the
> domain from which z is sampled, in this case uniformly. The horizontal line above is part of the domain of x. The
> upward arrows show how the mapping x = G(z) imposes the non-uniform distribution p_g on transformed samples. G
> contracts in regions of high density and expands in regions of low density of p_g. (a) Consider an adversarial
> pair near convergence: p_g is similar to p_data and D is a partially accurate classifier. (b) In the inner loop of
> the algorithm D is trained to discriminate samples from data, converging to D*(x) =
> p_data(x)/(p_data(x)+p_g(x)). (c) After an update to G, gradient of D has guided G(z) to flow to regions that are
> more likely to be classified as data. (d) After several steps of training, if G and D have enough capacity, they
> will reach a point at which both cannot improve because p_g = p_data. The discriminator is unable to differentiate
> between the two distributions, i.e. D(x) = 1/2."

- Panel (a) starts "near convergence"; the figure illustrates the ideal path, with the conditions "if G and D have
  enough capacity" written into (d).
- Confidence: high (identical caption in both versions).

**F2.8 The optimal discriminator (arXiv p. 4; NeurIPS PDF p. 4).** "Proposition 1. For G fixed, the optimal
discriminator D is D*_G(x) = p_data(x) / (p_data(x) + p_g(x)) (2)". The proof notes the function y ↦ a log(y) + b
log(1 − y) "achieves its maximum in [0, 1] at a/(a+b)" and "The discriminator does not need to be defined outside
of Supp(p_data) ∪ Supp(p_g)". Then: "Note that the training objective for D can be interpreted as maximizing the
log-likelihood for estimating the conditional probability P(Y = y|x), where Y indicates whether x comes from p_data
(with y = 1) or from p_g (with y = 0)." Confidence: high.

**F2.9 The global optimum: p_g = p_data, D = 1/2, C(G) = −log 4 (arXiv p. 5; NeurIPS PDF p. 5 = proc. p. 2676).**
"Theorem 1. The global minimum of the virtual training criterion C(G) is achieved if and only if p_g = p_data. At
that point, C(G) achieves the value − log 4." Proof: "For p_g = p_data, D*_G(x) = 1/2 ... we find C(G) = log 1/2 +
log 1/2 = − log 4", and C(G) = − log(4) + 2 · JSD(p_data ‖ p_g) (6). The arXiv text ends: "the only solution is
p_g = p_data, i.e., the generative model perfectly replicating the data generating process." Confidence: high.

**F2.10 The convergence proposition, its assumptions, and the paper's own caveat (arXiv p. 5; NeurIPS PDF p. 5).**
- Section 4 opening: "The results of this section are done in a nonparametric setting, e.g. we represent a model
  with infinite capacity by studying convergence in the space of probability density functions."
- "Proposition 2. If G and D have enough capacity, and at each step of Algorithm 1, the discriminator is allowed to
  reach its optimum given G, and p_g is updated so as to improve the criterion E_{x∼p_data}[log D*_G(x)] +
  E_{x∼p_g}[log(1 − D*_G(x))] then p_g converges to p_data". The proof relies on convexity: "U(p_g, D) is convex in
  p_g" and "with sufficiently small updates of p_g, p_g converges to p_x".
- So the assumptions are: (1) enough capacity; (2) D reaches its optimum at every step; (3) the update is made to
  p_g itself (function space), in small enough steps.
- The caveat, **arXiv v1**: "In practice, adversarial nets represent a limited family of p_g distributions via the
  function G(z; θ_g), and we optimize θ_g rather than p_g itself. Using a multilayer perceptron to define G
  introduces multiple critical points in parameter space. However, the excellent performance of multilayer
  perceptrons in practice suggests that they are a reasonable model to use despite their lack of theoretical
  guarantees."
- The caveat, **NeurIPS**: "... and we optimize θ_g rather than p_g itself, so the proofs do not apply. However, the
  excellent performance of multilayer perceptrons in practice suggests that they are a reasonable model to use
  despite their lack of theoretical guarantees."
- Confidence: high (Proposition 2 checked against the rendered arXiv page).

**F2.11 "The Helvetica scenario" (arXiv p. 7; NeurIPS PDF p. 6 = proc. p. 2677).** "The disadvantages are
primarily that there is no explicit representation of p_g(x), and that D must be synchronized well with G during
training (in particular, G must not be trained too much without updating D, in order to avoid "the Helvetica
scenario" in which G collapses too many values of z to the same value of x to have enough diversity to model
p_data), much as the negative chains of a Boltzmann machine must be kept up to date between learning steps." Table
2's "Adversarial models / Training" cell reads: "Synchronizing the discriminator with the generator. Helvetica."
Neither version contains the phrase "mode collapse" (text search of both). Why "Helvetica": not explained in the
paper (Low list). Confidence: high.

**F2.12 The generator never sees the data directly (arXiv p. 7; NeurIPS PDF p. 6).** "The aforementioned
advantages are primarily computational. Adversarial models may also gain some statistical advantage from the
generator network not being updated directly with data examples, but only with gradients flowing through the
discriminator. This means that components of the input are not copied directly into the generator's parameters."
This is the exact sentence the brief asked about; it exists, identical in both versions. Also Figure 2's caption:
"Rightmost column shows the nearest training example of the neighboring sample, in order to demonstrate that the
model has not memorized the training set. Samples are fair random draws, not cherry-picked." Confidence: high.

**F2.13 What the experiments claimed, modestly (arXiv pp. 5–6).** Datasets "MNIST[23], the Toronto Face Database
(TFD) [28], and CIFAR-10 [21]". On their Parzen-window likelihood numbers: "This method of estimating the likelihood
has somewhat high variance and does not perform well in high dimensional spaces but it is the best method available
to our knowledge." On samples: "While we make no claim that these samples are better than samples generated by
existing methods, we believe that these samples are at least competitive with the better generative models in the
literature and highlight the potential of the adversarial framework." Confidence: high.

**F2.14 The bar in the acknowledgments (arXiv p. 8; NeurIPS PDF p. 8 = proc. p. 2679).** Both versions end their
acknowledgments: "Finally, we would like to thank Les Trois Brasseurs for stimulating our creativity." The paper
does not say the idea was born there; MIT Technology Review names "Les 3 Brasseurs" as the bar of the origin story
(F5.1). Confidence: high for the sentence; the link between the two is a reasonable reading, not a statement in
either source.

---

## 3. Goodfellow's NIPS 2016 tutorial

**F3.1 The source.** Ian Goodfellow, "NIPS 2016 Tutorial: Generative Adversarial Networks", arXiv
[1701.00160](https://arxiv.org/abs/1701.00160) (v1 31 Dec 2016; v4 3 Apr 2017, read here; 57 pp.). Affiliation on
the paper: "OpenAI". It says: "This tutorial is not intended to be a comprehensive review of the field of GANs".
Confidence: high.

**F3.2 A game, not an optimization; a Nash equilibrium (pp. 17–18).**
- p. 17: "At the same time, GANs have taken on a new disadvantage: training them requires finding the Nash
  equilibrium of a game, which is a more difficult problem than optimizing an objective function."
- p. 18: "Because each player's cost depends on the other player's parameters, but each player cannot control the
  other player's parameters, this scenario is most straightforward to describe as a game rather than as an
  optimization problem. The solution to an optimization problem is a (local) minimum, a point in parameter space
  where all neighboring points have greater or equal cost. The solution to a game is a Nash equilibrium. Here, we
  use the terminology of local differential Nash equilibria (Ratliff et al., 2013). In this context, a Nash
  equilibrium is a tuple (θ⁽ᴰ⁾, θ⁽ᴳ⁾) that is a local minimum of J⁽ᴰ⁾ with respect to θ⁽ᴰ⁾ and a local minimum of
  J⁽ᴳ⁾ with respect to θ⁽ᴳ⁾."
- Confidence: high.

**F3.3 Counterfeiter and police again; what "probability" means for D (pp. 18–19).**
- p. 18: "We can think of the generator as being like a counterfeiter, trying to make fake money, and the
  discriminator as being like police, trying to allow legitimate money and catch counterfeit money."
- Figure 12 caption (p. 19): "The goal of the discriminator is to output the probability that its input is real
  rather than fake, under the assumption that half of the inputs it is ever shown are real and half are fake." And:
  "If both models have sufficient capacity, then the Nash equilibrium of this game corresponds to the G(z) being
  drawn from the same distribution as the training data, and D(x) = 1/2 for all x."
- Confidence: high.

**F3.4 How many discriminator steps? His late-2016 advice (pp. 20, 33).**
- p. 20: "The training process consists of simultaneous SGD. ... Then two gradient steps are made simultaneously:
  one updating θ⁽ᴰ⁾ to reduce J⁽ᴰ⁾ and one updating θ⁽ᴳ⁾ to reduce J⁽ᴳ⁾. ... Adam (Kingma and Ba, 2014) is usually
  a good choice. Many authors recommend running more steps of one player than the other, but as of late 2016, the
  author's opinion is that the protocol that works the best in practice is simultaneous gradient descent, with one
  step for each player."
- §4.4 "Can one balance G and D?" (p. 33): "Many people have an intuition that it is necessary to somehow balance
  the two players to prevent one from overpowering the other. If such balance is desirable and feasible, it has not
  yet been demonstrated in any compelling fashion." "This ratio is estimated correctly only when the discriminator is
  optimal, so it is fine for the discriminator to overpower the generator." "The idea that the discriminator should
  always be optimal in order to best estimate the ratio would suggest training the discriminator for k > 1 steps
  every time the generator is trained for one step. In practice, this does not usually result in a clear
  improvement."
- Confidence: high. (This is one expert's opinion as of 2016; the toy's own seeded counts are evidence for the
  toy's setup only.)

**F3.5 The discriminator estimates a ratio; the "cooperative" view (p. 21).** "We see that by training the
discriminator, we are able to obtain an estimate of the ratio p_data(x)/p_model(x) (9) at every point x." "The GAN
approximation is subject to the failures of supervised learning: overfitting and underfitting." "Because the GAN
framework can naturally be analyzed with the tools of game theory, we call GANs "adversarial." But we can also think
of them as cooperative, in the sense that the discriminator estimates this ratio of densities and then freely
shares this information with the generator. From this point of view, the discriminator is more like a teacher
instructing the generator in how to improve than an adversary." Confidence: high.

**F3.6 Minimax theory is in function space; the non-saturating game is a heuristic (pp. 22–23).**
- p. 22: Goodfellow et al. (2014b) showed "that the game converges to its equilibrium if both players' policies can
  be updated directly in function space. In practice, the players are represented with deep neural nets and updates
  are made in parameter space, so these results, which depend on convexity, do not apply."
- p. 22: "In the minimax game, the discriminator minimizes a cross-entropy, but the generator maximizes the same
  cross-entropy. This is unfortunate for the generator, because when the discriminator successfully rejects
  generator samples with high confidence, the generator's gradient vanishes." Non-saturating cost: J⁽ᴳ⁾ =
  −½ E_z log D(G(z)) (13).
- p. 23: "This version of the game is heuristically motivated, rather than being motivated by a theoretical concern.
  The sole motivation for this version of the game is to ensure that each player has a strong gradient when that
  player is "losing" the game. In this version of the game, the game is no longer zero-sum, and cannot be described
  with a single value function."
- Discriminator cost (p. 21, eq. 8): J⁽ᴰ⁾ = −½ E_{x∼p_data} log D(x) − ½ E_z log(1 − D(G(z))), "just the standard
  cross-entropy cost that is minimized when training a standard binary classifier with a sigmoid output."
- Confidence: high.

**F3.7 The generator gets no data, only the discriminator's gradient (p. 25).** "We can think of the generator
network as learning by a strange kind of reinforcement learning. Rather than being told a specific output x it
should associate with each z, the generator takes actions and receives rewards for them. In particular, note that
J⁽ᴳ⁾ does not make reference to the training data directly at all; all information about the training data comes
only through what the discriminator has learned. (Incidentally, this makes GANs resistant to overfitting, because
the generator has no opportunity in practice to directly copy training examples)". Also: "The generator is able to
observe not just the output of the reward function but also its gradients." "The reward function is non-stationary;
the reward is based on the discriminator which learns in response to changes in the generator's policy."
Confidence: high. (For the memorization caveat see F8.)

**F3.8 A 1-D two-hump picture in the tutorial, and why collapse isn't the divergence's fault (pp. 23–25).**
- Figure 14 caption (p. 24): "Here we show an example of a distribution over one-dimensional data x. In this
  example, we use a mixture of two Gaussians as the data distribution, and a single Gaussian as the model family.
  ... On the left, we use the maximum likelihood criterion. The model chooses to average out the two modes, so that
  it places high probability on both of them. On the right, we use the reverse order of the arguments to the KL
  divergence, and the model chooses to capture only one of the two modes. It could also have chosen the other mode;
  the two are both local minima of the reverse KL divergence."
- But (p. 24): "GANs often choose to generate from very few modes; fewer than the limitation imposed by the model
  capacity. ... This suggests that the mode collapse is driven by a factor other than the choice of divergence."
  And (p. 25): "Altogether, this suggests that GANs choose to generate a small number of modes due to a defect in
  the training procedure, rather than due to the divergence they aim to minimize."
- Note: Figure 14 is about a model family too small for two humps. Our toy's generator can, in principle, make two
  humps; when it covers one, that is the training dynamics, which is the tutorial's point.
- Confidence: high.

**F3.9 Non-convergence and oscillation (§5.1, p. 34).** "The largest problem facing GANs that researchers should
try to resolve is the issue of non-convergence." "GANs require finding the equilibrium to a game with two players.
Even if each player successfully moves downhill on that player's update, the same update might move the other
player uphill. Sometimes the two players eventually reach an equilibrium, but in other scenarios they repeatedly
undo each others' progress without arriving anywhere useful." "Simultaneous gradient descent converges for some
games but not all of them." "Currently, there is neither a theoretical argument that GAN games should converge when
the updates are made to parameters of deep neural networks, nor a theoretical argument that the games should not
converge." "In practice, GANs often seem to oscillate, somewhat like what happens in the toy example in section 8.2,
meaning that they progress from generating one kind of sample to generating another kind of sample without
eventually reaching an equilibrium." "Probably the most common form of harmful non-convergence encountered in the
GAN game is mode collapse." Confidence: high.

**F3.10 Mode collapse defined; partial is common (§5.1.1, pp. 34–36).**
- p. 34: "Mode collapse, also known as the Helvetica scenario, is a problem that occurs when the generator learns to
  map several different input z values to the same output point. In practice, complete mode collapse is rare, but
  partial mode collapse is common. Partial mode collapse refers to scenarios in which the generator makes multiple
  images that contain the same color or texture themes, or multiple images containing different views of the same
  dog."
- Figure 22 caption (p. 35), on Metz et al.'s 2-D mixture of Gaussians: "Rather than converging to a distribution
  containing all of the modes in the training set, the generator only ever produces a single mode at a time, cycling
  between different modes as the discriminator learns to reject each one."
- p. 35, why: "Mode collapse may arise because the maximin solution to the GAN game is different from the minimax
  solution." With max_D min_G, "The generator is thus asked to map every z value to the single x coordinate that the
  discriminator believes is most likely to be real rather than fake. Simultaneous gradient descent does not clearly
  privilege min max over max min or vice versa. We use it in the hope that it will behave like min max but it often
  behaves like max min." (Note: "may arise" is his hedge.)
- p. 35: "It is commonly asserted that mode collapse is caused by the use of Jensen-Shannon divergence, but this
  does not seem to be the case".
- p. 36: "The mode collapse problem is probably the most important issue with GANs that researchers should attempt
  to address."
- Confidence: high.

**F3.11 The xy game: gradient descent can circle forever (exercise §7.2, solution §8.2, pp. 46, 49–50).** Value
function V(x, y) = xy, x minimizing, y maximizing. Solution (p. 49): "These dynamics form a circular orbit, as shown
in figure 37. In other words, simultaneous gradient descent with an infinitesimal learning rate will orbit the
equilibrium forever, at the same radius that it was initialized. With a larger learning rate, it is possible for
simultaneous gradient descent to spiral outward forever. Simultaneous gradient descent will never approach the
equilibrium. For some games, simultaneous gradient descent does converge, and for others, such as the one in this
exercise, it does not. For GANs, there is no theoretical prediction as to whether simultaneous gradient descent
should converge or not." Confidence: high.

---

## 4. Mode collapse and non-convergence literature

**F4.1 Metz, Poole, Pfau, Sohl-Dickstein, "Unrolled Generative Adversarial Networks".** arXiv
[1611.02163](https://arxiv.org/abs/1611.02163) (v1 7 Nov 2016; v4 12 May 2017 read); "Published as a conference
paper at ICLR 2017".
- The failure modes (p. 2): "One common failure mode involves the generator collapsing to produce only a single
  sample or a small family of very similar samples. Another involves the generator and discriminator oscillating
  during training, rather than converging to a fixed point. In addition, if one agent becomes much more powerful
  than the other, the learning signal to the other agent becomes useless, and the system does not learn." Also: "In
  fact, the mode dropping problem generally helps visual sample quality as the model can choose to focus on only the
  most common modes."
- The mixture-of-Gaussians demo (§3.1, p. 5): "we train a simple GAN architecture on a 2D mixture of 8 Gaussians
  arranged in a circle. ... Without unrolling the generator rotates around the valid modes of the data distribution
  but is never able to spread out mass." Figure 2 caption (p. 6): "The bottom row shows standard GAN training. The
  generator rotates through the modes of the data distribution. It never converges to a fixed distribution, and only
  ever assigns significant probability mass to a single data mode at once." Appendix A (p. 15): "a mixture of 8
  Gaussians of standard deviation 0.02. The means are equally spaced around a circle of radius 2."
- Confidence: high. (Their demo is 2-D with eight modes; ours is 1-D with two.)

**F4.2 Salimans, Goodfellow, Zaremba, Cheung, Radford, Chen, "Improved Techniques for Training GANs".** arXiv
[1606.03498](https://arxiv.org/abs/1606.03498) (10 Jun 2016); NIPS 2016 (*Advances in NeurIPS 29*).
- p. 1: "training GANs requires finding a Nash equilibrium of a non-convex game with continuous, high-dimensional
  parameters. GANs are typically trained using gradient descent techniques that are designed to find a low value of
  a cost function, rather than to find the Nash equilibrium of a game. When used to seek for a Nash equilibrium,
  these algorithms may fail to converge [4]."
- p. 2: "Gradient descent thus fails to converge for many games. For example, when one player minimizes xy with
  respect to x and another player minimizes −xy with respect to y, gradient descent enters a stable orbit, rather
  than converging to x = y = 0, the desired equilibrium point [15]."
- Collapse (§3.2, p. 3): "One of the main failure modes for GAN is for the generator to collapse to a parameter
  setting where it always emits the same point. ... Instead, all outputs race toward a single point that the
  discriminator currently believes is highly realistic. After collapse has occurred, the discriminator learns that
  this single point comes from the generator, but gradient descent is unable to separate the identical outputs. The
  gradients of the discriminator then push the single point produced by the generator around space forever".
- Confidence: high.

**F4.3 Heusel, Ramsauer, Unterthiner, Nessler, Hochreiter, "GANs Trained by a Two Time-Scale Update Rule Converge
to a Local Nash Equilibrium" (TTUR).** arXiv [1706.08500](https://arxiv.org/abs/1706.08500) (v6 12 Jan 2018 read);
*Advances in NeurIPS 30* (NIPS 2017). Also the paper that introduced FID.
- Abstract: "However, the convergence of GAN training has still not been proved. We propose a two time-scale update
  rule (TTUR) for training GANs with stochastic gradient descent on arbitrary GAN loss functions. TTUR has an
  individual learning rate for both the discriminator and the generator. Using the theory of stochastic
  approximation, we prove that the TTUR converges under mild assumptions to a stationary local Nash equilibrium."
- The assumptions (p. 3), in their words: "(A1) The gradients h and g are Lipschitz. ◀Consequently, networks with
  Lipschitz smooth activation functions like ELUs (α = 1) [13] fulfill the assumption but not ReLU networks." (A2)
  Σₙ a(n) = ∞, Σₙ a²(n) < ∞, Σₙ b(n) = ∞, Σₙ b²(n) < ∞, a(n) = o(b(n)) (with b(n) the discriminator's and a(n) the
  generator's learning rates: step sizes that shrink over time, the generator's faster). (A3) the stochastic
  gradient errors are martingale differences with bounded variance, "fulfilled in the Robbins-Monro setting, where
  mini-batches are randomly sampled and the gradients are bounded". (A4) locally asymptotically stable attractors:
  "The discriminator must converge to a minimum for fixed generator parameters and the generator, in turn, must
  converge to a minimum for this fixed discriminator minimum." (A5) bounded parameters.
- The result is local: "Only local Nash equilibria are found, because gradient descent is a local optimization
  method" (p. 1). On equal rates (p. 4): "For equal time-scales it can only be proven that the updates revisit an
  environment of the solution infinitely often, which, however, can be very large". On practice (p. 4): "Typically,
  the slow update is the generator and the fast update the discriminator." And: "However, even a larger learning
  rate for the generator than for the discriminator may ensure that the discriminator has low perturbations."
- Note (my reading, medium): the theorem's (A2) needs decaying step sizes and (A1) excludes ReLU; a toy with fixed
  learning rates or ReLU units is outside its letter. Mescheder et al. add that their Dirac-GAN violates an
  assumption of Heusel et al. and that "two-time scale updates ... do not help convergence" there (F4.5).
- Confidence: high for quotes.

**F4.4 Nagarajan & Kolter, "Gradient descent GAN optimization is locally stable".** arXiv
[1706.04156](https://arxiv.org/abs/1706.04156) (13 Jun 2017); NIPS 2017. Abstract: "We show that even though GAN
optimization does not correspond to a convex-concave game (even for simple parameterizations), under proper
conditions, equilibrium points of this optimization procedure are still locally asymptotically stable for the
traditional GAN formulation. On the other hand, we show that the recently proposed Wasserstein GAN can have
non-convergent limit cycles near equilibrium." Mescheder et al. summarize it as having "proved local convergence for
absolutely continuous generator and data distributions under certain regularity assumptions", "for step sizes h that
go to 0". Confidence: high for the abstract (body not read).

**F4.5 Mescheder, Geiger, Nowozin, "Which Training Methods for GANs do actually Converge?" (the Dirac-GAN).**
arXiv [1801.04406](https://arxiv.org/abs/1801.04406) (v4 31 Jul 2018 read); "Proceedings of the 35th International
Conference on Machine Learning" (ICML 2018).
- Abstract: "Recent work has shown local convergence of GAN training for absolutely continuous data and generator
  distributions. In this paper, we show that the requirement of absolute continuity is necessary: we describe a
  simple yet prototypical counterexample showing that in the more realistic case of distributions that are not
  absolutely continuous, unregularized GAN training is not always convergent." Also: "Wasserstein-GANs and WGAN-GP
  with a finite number of discriminator updates per generator update do not always converge to the equilibrium
  point."
- §2.2 (p. 3): "we describe a simple yet prototypical counterexample which shows that in the general case
  unregularized GAN training is neither locally nor globally convergent. Definition 2.1. The Dirac-GAN consists of a
  (univariate) generator distribution p_θ = δ_θ and a linear discriminator D_ψ(x) = ψ · x. The true data
  distribution p_D is given by a Dirac-distribution concentrated at 0." "Note that for the Dirac-GAN, both the
  generator and the discriminator have exactly one parameter." "We show that the training dynamics of GANs do not
  converge in this simple setup." Lemma 2.3: every integral curve "satisfies θ(t)² + ψ(t)² = const".
- Simultaneous updates (Lemma 2.4, p. 4): "Independently of the learning rate, simultaneous gradient descent is
  therefore not stable near the equilibrium. Even stronger, for every initial condition and learning rate h > 0, the
  norm of the iterates (θ_k, ψ_k) obtained by simultaneous gradient descent is monotonically increasing."
- Alternating updates (Lemma 2.5 and text, p. 4), with n_g generator and n_d discriminator updates and α :=
  √(n_g n_d) h f′(0): "For α ≤ 2, all eigenvalues are hence on the unit circle. Moreover for α > 2, there are
  eigenvalues outside the unit circle." "Indeed, we empirically found that alternating gradient descent oscillates
  in stable cycles around the equilibrium and shows no sign of convergence (Figure 2b)."
- The intuition (§2.3, p. 4): "when the generator reaches the target distribution (Figure 1b), the slope of the
  discriminator is largest, pushing the generator away from the target distribution. ... This process repeats
  indefinitely and does not converge."
- On TTUR (p. 4): "Indeed, we found that two-time scale updates as suggested by Heusel et al. (2017) do not help
  convergence towards the Nash-equilibrium (see Figure 22 in the supplementary material)."
- Scope note, theirs (p. 4): "Note that these instabilities can only arise if the true data distribution is
  concentrated on a lower dimensional manifold." Our toy's two humps are smooth (absolutely continuous), so the
  Dirac-GAN is a picture of the mechanism, not a proof that our toy must oscillate (my reading; medium). Their p. 5
  adds that even absolutely continuous data "concentrated along some lower dimensional manifold" gives Jacobian
  eigenvalues "very close to the imaginary axis, resulting in a highly ill-conditioned problem".
- Confidence: high for quotes.

**F4.6 Arjovsky, Chintala, Bottou, "Wasserstein GAN".** arXiv [1701.07875](https://arxiv.org/abs/1701.07875)
(v3 6 Dec 2017 read); published as "Wasserstein Generative Adversarial Networks", ICML 2017, PMLR 70:214–223.
- One line (conclusion, p. 16): "In this new model, we showed that we can improve the stability of learning, get rid
  of problems like mode collapse, and provide meaningful learning curves useful for debugging and hyperparameter
  searches." (Mescheder et al. 2018 later showed WGAN with finitely many critic steps need not converge, F4.5.)
- On loss curves of the standard GAN (p. 11), relevant to the toy's loss plot: the discriminator's quantity "is a
  lower bound of the JS distance. This quantity clearly correlates poorly the sample quality [sic]." Figure 4
  caption: "pointing towards no significant correlation between sample quality and loss."
- Confidence: high.

**F4.7 Is there a precise, accepted definition of mode collapse? No.** Lin, Khetan, Fanti, Oh, "PacGAN: The power
of two samples in generative adversarial networks", arXiv [1712.04086](https://arxiv.org/abs/1712.04086) (v3 2 Nov
2018); NeurIPS 2018. §4.1 (p. 17): "Although no formal and agreed-upon definition of mode collapse exists in the GAN
literature, mode collapse is declared for a multimodal target distribution P if the generator Q assigns a
significantly smaller probability density in the regions surrounding a particular subset of modes." They then
propose one: "A target distribution P and a generator Q exhibit (ε, δ)-mode collapse for some 0 ≤ ε < δ ≤ 1 if
there exists a set S ⊆ X such that P(S) ≥ δ and Q(S) ≤ ε." Terms in use: "the Helvetica scenario" (2014, F2.11),
"mode collapse", complete vs "partial mode collapse" (F3.10), "mode dropping" (Metz, F4.1), collapse "to a single
mode" (Salimans, F4.2). Each paper uses its own operational test. Confidence: high for the quote; "no accepted
definition" is their statement, consistent with what I read elsewhere.
- For the toy: "covers one hump only" fits PacGAN's informal description (and is (ε, δ)-collapse with S = the
  missing hump, δ ≈ ½). The toy's own threshold for "covers" is a design choice to state on the page.

**F4.8 Seeds and restarts matter.** Lucic, Kurach, Michalski, Gelly, Bousquet, "Are GANs Created Equal? A
Large-Scale Study", arXiv [1711.10337](https://arxiv.org/abs/1711.10337); NeurIPS 2018 (arXiv comment "NIPS'18").
Abstract: "We find that most models can reach similar scores with enough hyperparameter optimization and random
restarts." And: "we did not find evidence that any of the tested algorithms consistently outperforms the
non-saturating GAN introduced in [Goodfellow et al. 2014]". Confidence: high for the abstract.

---

## 5. The "argument in a bar" origin story (interview recollections)

Everything in this section is Goodfellow's memory or a journalist's narration of it, years later. No
contemporaneous record of the night was found, apart from the paper's thanks to Les Trois Brasseurs (F2.14).

**F5.1 MIT Technology Review, "The GANfather: The man who's given machines the gift of imagination", by Martin
Giles, 21 Feb 2018,** https://www.technologyreview.com/2018/02/21/145289/the-ganfather-the-man-whos-given-machines-the-gift-of-imagination/
(journalist's narration; no direct Goodfellow quote about the night):
"One night in 2014, Ian Goodfellow went drinking to celebrate with a fellow doctoral student who had just graduated.
At Les 3 Brasseurs (The Three Brewers), a favorite Montreal watering hole, some friends asked for his help with a
thorny project they were working on: a computer that could create photos by itself." "This would have required a
massive amount of number-crunching, and Goodfellow told them it simply wasn't going to work. But as he pondered the
problem over his beer, he hit on an idea. What if you pitted two neural networks against each other? His friends
were skeptical, so once he got home, where his girlfriend was already fast asleep, he decided to give it a try.
Goodfellow coded into the early hours and then tested his software. It worked the first time."
- This is the **only** source I found that names the bar. Confidence: high that the article says this.

**F5.2 "Heroes of Deep Learning: Andrew Ng interviews Ian Goodfellow" (deeplearning.ai/Coursera video, 2017).**
Read only in a third-party transcript mirror (https://damodev.csdn.net/6a4378e510ee7a33f284d437.html); the
insideHPC post (Aug 2017) would not load. In his words: "And then finally, when I was arguing about generative
models with my friends in a bar, something clicked into place, and I started telling them, You need to do, this,
this, and this and I swear it will work. And my friends didn't believe me that it would work. I was supposed to be
writing the deep learning textbook at the time, I see. But I believed strongly enough that it would work that I went
home and coded it up the same night and it worked." Ng: "So it take you one evening to implement the first version
of GANs?" Goodfellow: "I implemented it around midnight after going home from the bar where my friend had his
going-away party." "And the first version of it worked, which is very, very fortunate. I didn't have to search for
hyperparameters or anything." Confidence: medium (mirror transcript; I did not check it against the video).

**F5.3 Lex Fridman Podcast #19, "Ian Goodfellow: Generative Adversarial Networks (GANs)", 18 Apr 2019,**
https://lexfridman.com/ian-goodfellow/ (chapter "GANs at a bar", 26:40). Read in two machine-made transcripts
(lawwu.github.io and the "lexicap" Whisper transcript) that agree on these lines. **The summary of the night is
Fridman's, not Goodfellow's**: "you talked about the story of you coming up with the idea of GANs at a bar with
some friends. You were arguing that this, you know, GANs would work ... and the others didn't think so. Then you
went home at midnight, coded it up, and it worked." Goodfellow: "I don't wanna be someone who goes around promoting
alcohol for the purposes of science, but in this case, I do actually think that drinking helped a little bit." "That
was basically my friend's objection, was that trying to train two neural nets at the same time would be too hard."
"So when I had the idea for GANs, a lot of people thought that the discriminator would have more or less the same
problem as the negative phase in the Boltzmann machine. That trying to train the discriminator in the inner loop,
you just couldn't get it to keep up with the generator in the outer loop. And that would prevent it from converging
to anything useful." Later: "GANs were probably a little bit of an outlier on the whole like one hour time scale."
Confidence: medium (machine transcripts). Note how the friends' worry is the toy's subject: keeping two learners in
step.

**F5.4 The Batch (deeplearning.ai), "Ian Goodfellow: A Man, A Plan, A GAN", 30 Sep 2020,**
https://www.deeplearning.ai/the-batch/ian-goodfellow-a-man-a-plan-a-gan (Q&A in his words): "Some of my friends
wanted to train a generator network using a technique that would have taken gigabytes of data per image, even for
the tiny images we studied with generative models in 2014. We were discussing the problem one night at a bar, and
they asked me how to write a program that efficiently manages gigabytes of data per image on a GPU that, back then,
had about 1.5GB RAM. I said, that's not a programming problem. It's an algorithm design problem. Then I realized that
a discriminator network could help a generator produce images if it were part of the learning process. I went home
that night and started coding the first GAN." On timing: "By copying and pasting bits and pieces of earlier papers,
I got the first GAN to produce MNIST images in only an hour of work or so. ... I think it trained for tens of
minutes before it could produce recognizable handwritten digits." On CIFAR-10 samples: "They looked like crap. But
we had been looking at crap from generative models for years, and we could tell that this was an exciting, new kind
of crap." He credits "My colleague Bing Xu" with the face model. Confidence: high (publisher's page).

**F5.5 Le Random, "Ian Goodfellow on Inventing GANs", interview by Peter Bauman, 4 Nov 2025,**
https://www.lerandom.art/editorial/ian-goodfellow-on-inventing-gans (written form of a recorded conversation).
- Date: Bauman: "starting with a grad student send-off night out in Montreal on May 26th, 2014, which was only a few
  days before the NIPS 2014 deadline". Goodfellow: "That date sounds correct to me. It was about two weeks before the
  deadline for NIPS. I had not been planning to write a paper for it that year; I was working on writing the Deep
  Learning textbook instead."
- Occasion: "This party was a going-away party, both for me and for my colleague, Razvan Pascanu, who was going off
  to DeepMind."
- The friends' plan and his counter (the generator plus "a discriminator network keep looking at the photos"), and
  their objection: "It's hard enough to train one neural network; you can't train a second neural network in the
  inner loop of training the outer neural net," "which is a fair objection."
- On speed: "When people hear that I wrote this really, really fast, it's not that I wrote it from scratch. It's
  that I had a really good code base already set up". On luck: "The other thing that was important was I got
  incredibly lucky that the first time I ran it, it worked." "This just went ahead and spat out MNIST digits in two
  minutes."
- On GANs today: "That's a lot of why GANs are not the state of the art in generative modeling today. This GAN idea
  worked well enough that it got the ball rolling on image generation, but it did eventually get superseded by ideas
  that didn't involve this layer of complexity."
- Confidence: high that he said these things in this interview.

**F5.6 Where the retellings disagree (keep the page hedged).**
- Whose party: "a fellow doctoral student who had just graduated" (Tech Review 2018); "my friend had his going-away
  party" (Ng 2017); a going-away party "both for me and for my colleague, Razvan Pascanu" (Le Random 2025).
- How fast: "an hour of work or so" and "tens of minutes" of training (Batch 2020); "one hour time scale" (Lex
  2019); "MNIST digits in two minutes" (Le Random 2025).
- The bar's name appears only in Tech Review ("Les 3 Brasseurs"); the paper thanks "Les Trois Brasseurs". Which
  location is not stated anywhere I read.
- The date (26 May 2014) is the interviewer's, accepted by Goodfellow in 2025.
- "It worked the first time" is in all of Tech Review (narration), Ng 2017 and Le Random 2025 (his own words). It is
  a consistent recollection, not an independently documented fact.
- The girlfriend-asleep detail is only in Tech Review.
- Confidence: high for what each source says.

---

## 6. Precedents and credit (facts and quotes, no verdicts)

**F6.1 Predictability minimization (Schmidhuber 1992).** Jürgen Schmidhuber, "Learning Factorial Codes by
Predictability Minimization", *Neural Computation* 4(6):863–879 (Nov 1992), DOI
[10.1162/neco.1992.4.6.863](https://doi.org/10.1162/neco.1992.4.6.863). Abstract (publisher's, via the OpenAlex
index): "I propose a novel general principle for unsupervised learning of distributed nonredundant internal
representations of input patterns. The principle is based on two opposing forces. For each representational unit
there is an adaptive predictor, which tries to predict the unit from the remaining units. In turn, each unit tries
to react to the environment such that it minimizes its predictability." Confidence: medium (abstract only; body not
read).

**F6.2 What the 2014 NeurIPS paper says about predictability minimization (NeurIPS PDF p. 2 = proc. p. 2673; not
in arXiv v1).** "Some previous work has used the general concept of having two neural networks compete. The most
relevant work is predictability minimization [26]. In predictability minimization, each hidden unit in a neural
network is trained to be different from the output of a second network, which predicts the value of that hidden unit
given the value of all of the other hidden units. This work differs from predictability minimization in three
important ways: 1) in this work, the competition between the networks is the sole training criterion, and is
sufficient on its own to train the network. Predictability minimization is only a regularizer that encourages the
hidden units of a neural network to be statistically independent while they accomplish some other task; it is not a
primary training criterion. 2) The nature of the competition is different. ... 3) The specification of the learning
process is different. Predictability minimization is described as an optimization problem with an objective function
to be minimized, and learning approaches the minimum of the objective function. GANs are based on a minimax game
rather than an optimization problem, and have a value function that one agent seeks to maximize and the other seeks
to minimize." Ref. [26] is Schmidhuber 1992 (F6.1). Confidence: high.

**F6.3 Schmidhuber's later priority claims (2020).** "Generative Adversarial Networks are special cases of
Artificial Curiosity (1990) and also closely related to Predictability Minimization (1991)", *Neural Networks*
127:58–66 (Jul 2020), DOI [10.1016/j.neunet.2020.04.008](https://doi.org/10.1016/j.neunet.2020.04.008); preprint
arXiv [1906.04493](https://arxiv.org/abs/1906.04493) (v1 11 Jun 2019; v3 22 Apr 2020 read).
- Abstract: "(i) Artificial Curiosity (AC, 1990) is based on two such networks. One network learns to generate a
  probability distribution over outputs, the other learns to predict effects of the outputs. Each network minimizes
  the objective function maximized by the other. (ii) Generative Adversarial Networks (GANs, 2010-2014) are an
  application of AC where the effect of an output is 1 if the output is in a given set, and 0 otherwise. (iii)
  Predictability Minimization (PM, 1990s) models data distributions through a neural encoder that maximizes the
  objective function minimized by a neural predictor of the code components. I correct a previously published claim
  that PM is not based on a minimax game."
- §6.1 (p. 7), replying to F6.2's third point: "But this claim is incorrect, since PM is indeed a pure minimax game,
  too, e.g., [82], Equation 2. There is no "other task.""
- His "2010" date for GANs rests on a 2010 blog post he cites as [50]: O. Niemitalo, "A method for training
  artificial neural networks to generate missing data within a variable context" (Internet Archive copy); §3.2 (p.
  4) calls it "the GAN of 2010 [50] (now known as a conditional GAN or cGAN [45])". I could not read the blog post
  (Low list).
- Confidence: high for what Schmidhuber writes.

**F6.4 Noise-contrastive estimation, as the 2014 paper discusses it.** Michael Gutmann and Aapo Hyvärinen,
"Noise-contrastive estimation: A new estimation principle for unnormalized statistical models", AISTATS 2010, PMLR
9:297–304, https://proceedings.mlr.press/v9/gutmann10a.html. Abstract: "The idea is to perform nonlinear logistic
regression to discriminate between the observed data and some artificially generated noise, using the model
log-density function in the regression nonlinearity."
- arXiv v1 (p. 2): "In NCE, as in this work, a discriminative training criterion is employed to fit a generative
  model. However, rather than fitting a separate discriminative model, the generative model itself is used to
  discriminate generated data from samples a [sic] fixed noise distribution. Because NCE uses a fixed noise
  distribution, learning slows dramatically after the model has learned even an approximately correct distribution
  over a small subset of the observed variables."
- NeurIPS (PDF p. 2): "Using a previously trained model as the noise distribution allows training a sequence of
  models of increasing quality. This can be seen as an informal competition mechanism similar in spirit to the formal
  competition used in the adversarial networks game. The key limitation of NCE is that its "discriminator" is defined
  by the ratio of the probability densities of the noise distribution and the model distribution, and thus requires
  the ability to evaluate and backpropagate through both densities." The same version also cites Tu (2007),
  "Learning generative models via discriminative approaches" (CVPR 2007), as earlier work "using a discriminative
  criterion to train a generative model [29, 13]".
- Confidence: high.

---

## 7. Famous quotes people attach to GANs

**F7.1 Yann LeCun, Quora Session, 28 Jul 2016**, answer to "What are some recent and potentially upcoming
breakthroughs in deep learning?" Wording as excerpted by KDnuggets (Matthew Mayo, 1 Aug 2016,
https://www.kdnuggets.com/2016/08/yann-lecun-quora-session.html): "The most important one, in my opinion, is
adversarial training (also called GAN for Generative Adversarial Networks). This is an idea that was originally
proposed by Ian Goodfellow when he was a student with Yoshua Bengio at the University of Montreal (he since moved to
Google Brain and recently to OpenAI). This, and the variations that are now being proposed is the most interesting
idea in the last 10 years in ML, in my opinion." Note "adversarial training" here means GANs, not training on
adversarial examples (§8). Confidence: medium (contemporaneous secondary excerpt; Quora returned 403 and the
Internet Archive was offline, so I could not read the original).

**F7.2 A different LeCun line, via MIT Technology Review (21 Feb 2018, F5.1):** "Yann LeCun, Facebook's chief AI
scientist, has called GANs "the coolest idea in deep learning in the last 20 years."" No date or venue is given for
that remark. Same article: Andrew Ng "says GANs represent "a significant and fundamental advance"". Confidence:
medium (secondary; original not traced). **These are two different quotes** (10 years / ML / "most interesting"
versus 20 years / deep learning / "coolest"); do not blend them.

---

## 8. Computed (arithmetic for the toy's readouts; natural logs)

**C1. Reference values at the theoretical equilibrium (D = ½ everywhere).** Value function (1): log ½ + log ½ =
−log 4 ≈ −1.386 (F2.9). Discriminator cross-entropy as in the tutorial's eq. 8, J⁽ᴰ⁾ = −½E log D − ½E log(1 − D):
−½ log ½ − ½ log ½ = log 2 ≈ 0.693. If the toy instead sums the two terms (no ½), it is 2 log 2 ≈ 1.386.
Non-saturating generator loss: with the tutorial's ½ (eq. 13), ½ log 2 ≈ 0.347; without it, log 2 ≈ 0.693. So
"D loss ≈ 0.69 and G loss ≈ 0.69" is what a mean-BCE readout shows at the ideal end state, but a value near there
does not prove p_g = p_data: a discriminator that has learned nothing also outputs about ½ (logic, not a citation;
compare the tutorial, F3.4: the ratio "is estimated correctly only when the discriminator is optimal").

**C2. The ideal score curve when the generator covers only one hump.** Let p_data = ½A + ½B (two well-separated
humps) and p_g = A. By Proposition 1 (F2.8), on hump A: D* = (½A)/(½A + A) = 1/3. On hump B (p_g ≈ 0): D* = (½B)/
(½B + 0) = 1. So the ideal detective scores the covered hump as "probably fake" (1/3) and the missing hump as
"surely real" (1). Where neither has mass, D* is undefined (the paper: D "does not need to be defined outside of
Supp(p_data) ∪ Supp(p_g)").

**C3. Collapse onto one hump is not the theoretical optimum.** Same setup, disjoint humps. M = ½(p_data + p_g) =
¾A + ¼B. KL(p_data ‖ M) = ½ log(½ ÷ ¾) + ½ log(½ ÷ ¼) = ½ log(4/3). KL(p_g ‖ M) = log(1 ÷ ¾) = log(4/3). JSD = ½(½
log(4/3) + log(4/3)) = ¾ log(4/3) ≈ 0.216 (the maximum possible is log 2 ≈ 0.693). By (6), C(G) = −log 4 + 2 × 0.216
≈ −0.955, versus −1.386 at p_g = p_data. The theory prefers both humps; a run that ends on one hump is a dynamics
outcome, which matches the tutorial's "defect in the training procedure" (F3.8).

---

## 9. Commonly misstated (collected for the page)

- **"Both networks keep getting better until they converge" / "GANs converge."** Not guaranteed. The 2014
  convergence result is in function space, with D optimal at every step and enough capacity (F2.10); the NeurIPS
  text itself says that with parameters "the proofs do not apply". Goodfellow 2016: the players can "repeatedly undo
  each others' progress" and GANs "often seem to oscillate" (F3.9); simultaneous gradient descent can orbit or
  spiral out (F3.11, F4.2); the Dirac-GAN never converges under plain simultaneous or alternating gradient descent
  (F4.5). Local convergence results exist only under conditions (F4.3, F4.4). Aggarwal's "until the discriminator is
  no longer able to distinguish" (F1.3) describes the goal.
- **"Counterfeiters and police both improve"** is the 2014 paper's own analogy (F2.3), so quoting it is fine;
  presenting it as what always happens is not (above).
- **"The discriminator outputs a probability."** It outputs a score in [0, 1]. The paper says D(x) "represents the
  probability" (F2.4); the tutorial adds "under the assumption that half of the inputs it is ever shown are real and
  half are fake" (F3.3). It equals p_data/(p_data + p_g) only for the optimal D of a fixed G (F2.8), and the ratio
  "is estimated correctly only when the discriminator is optimal" (F3.4). Aggarwal's slides also call it a
  probability (F1.4); the page can say "a realness score, which would be a probability if the detective were
  perfect".
- **"D = ½ means the forger won."** ½ everywhere is the theoretical end point (F2.7, F2.9). An untrained or weak
  detective also says about ½ (C1).
- **"Falling losses mean better fakes."** For the standard GAN the discriminator's loss "correlates poorly" with
  sample quality (F4.6); it is a game, not one objective going downhill (F3.2).
- **"Mode collapse means the generator outputs one single value."** That is complete collapse, which is "rare";
  "partial mode collapse is common" (F3.10). Covering one of two humps is partial collapse, also called mode
  dropping (F4.1). There is no agreed formal definition (F4.7).
- **"Mode collapse is caused by the Jensen–Shannon divergence."** Goodfellow 2016: "this does not seem to be the
  case" (F3.10, F3.8); C3 shows the JS-based criterion prefers covering both humps.
- **"More discriminator steps (or a bigger discriminator) always fixes it" / "you must keep the two balanced."** The
  2014 experiments used k = 1 (F2.5). Goodfellow 2016: balance "has not yet been demonstrated in any compelling
  fashion", it is "fine for the discriminator to overpower the generator", and k > 1 "does not usually result in a
  clear improvement" (F3.4). TTUR's convergence proof needs shrinking step sizes and other conditions (F4.3). What
  the toy's seeded counts show holds for the toy.
- **"The theory proves the trick everyone uses."** The theory (F2.9, F2.10) is for the minimax loss. The
  non-saturating loss "results in the same fixed point" (F2.6) but is "heuristically motivated, rather than being
  motivated by a theoretical concern" and is no longer a single-value-function game (F3.6).
- **"The generator copies or memorizes the training images."** In the standard setup it never sees them: it is
  "not updated directly with data examples, but only with gradients flowing through the discriminator" (F2.12; also
  F3.7; Aggarwal slide 22, F1.4). That does not rule out memorization. Carlini et al., "Extracting Training Data from
  Diffusion Models", USENIX Security 2023, arXiv [2301.13188](https://arxiv.org/abs/2301.13188), §6 "Comparing Diffusion Models to GANs" (pp. 12–13): GAN generators
  "never receive training data as input", yet their Table 1 extracts training images from GANs trained on CIFAR-10
  (e.g., 150 from StyleGAN-ADA out of 1 million generations), while finding "that diffusion models memorize more data
  than GANs". Arora & Zhang, arXiv [1706.08224](https://arxiv.org/abs/1706.08224) (26 Jun 2017), abstract: "well-known
  GANs approaches do learn distributions of fairly low support". Say "doesn't copy directly; can still end up
  reproducing some training examples".
- **"GANs and adversarial examples are the same thing" / "adversarial training means GANs."** The 2014 NeurIPS
  paper: "Generative adversarial networks has been sometimes confused with the related concept of "adversarial
  examples" ... This is different from the present work because adversarial examples are not a mechanism for
  training a generative model." Aggarwal keeps them apart: §12.4 Adversarial Deep Learning vs §12.5 GANs (F1.1,
  F1.3). The phrase "adversarial training" is used both ways: LeCun 2016 for GANs (F7.1); Goodfellow, Shlens,
  Szegedy, "Explaining and Harnessing Adversarial Examples", arXiv [1412.6572](https://arxiv.org/abs/1412.6572) (20
  Dec 2014), for training on adversarial examples ("Using this approach to provide examples for adversarial
  training"). Goodfellow coauthored both lines of work, including Szegedy et al., "Intriguing properties of neural
  networks", arXiv [1312.6199](https://arxiv.org/abs/1312.6199) (21 Dec 2013).
- **"Goodfellow invented adversarial learning out of nothing" / "alone".** Eight authors (F2.1); Bing Xu built the
  face model (F5.4); the NeurIPS paper itself discusses predictability minimization and NCE as related (F6.2, F6.4);
  Schmidhuber disputes the framing (F6.3). Goodfellow 2025: "We all had ideas floating around in our heads that
  clicked in place on this night. It's not that they came out of nowhere." (Le Random, F5.5.)
- **"The 2014 paper discussed predictability minimization"** is true only of the NeurIPS camera-ready; arXiv v1
  does not mention it (F2.1, F6.2).
- **"It worked the first time"** stated as documented fact. It is Goodfellow's recollection (2017, 2025) and Tech
  Review's narration (F5.1, F5.2, F5.5); the timing details vary (F5.6). Write: "he recalls it worked on the first
  try".
- **"A graduation party" vs "a going-away party"; "at Les 3 Brasseurs".** Sources differ on the occasion; only Tech
  Review names the bar (F5.6).
- **Date and title slips.** arXiv v1 is 10 June 2014 and is the only arXiv version; NIPS 2014 ran 8–13 Dec 2014 in
  Montréal; proceedings *NIPS 27*, pp. 2672–2680 (F2.1). The paper's title is "Generative Adversarial **Nets**";
  arXiv lists it as "Generative Adversarial **Networks**". Schmidhuber writes "GANs, 2010-2014" (F6.3); most
  sources say 2014. The bar night was about two weeks before the NIPS deadline, per Goodfellow (F5.5).
- **"LeCun called GANs the most interesting idea in the last 10 years in machine learning"** is close to the 2016
  Quora wording ("... in ML, in my opinion"); "the coolest idea in deep learning in the last 20 years" is a
  different remark (F7.1, F7.2).
- **"The paper's Figure 1 has two humps."** It has one; our two-hump data is the toy's own choice (F2.7). The
  tutorial's two-Gaussian 1-D picture (Figure 14) is about maximum likelihood vs reverse KL with a too-small model
  (F3.8).
- **"§12.5" vs "§10.4".** 2nd ed. §12.5 (p. 467); 1st ed. §10.4 (p. 438) (F1.1, F1.2).
- **"GANs are today's state of the art for images."** Goodfellow 2025 says they "did eventually get superseded"
  (F5.5); Carlini et al. describe GANs as "an approach that has held the state-of-the-art results for image
  generation for nearly a decade".
- **"Mode collapse" in the 2014 paper.** The 2014 paper says "the Helvetica scenario"; the phrase "mode collapse"
  does not appear (F2.11). Who first used "mode collapse" for GANs is not established here (Low list).

---

## 10. Low / unverified (a page will not state these)

1. **Aggarwal's §12.5 body text (pp. 467–475)**: his notation, whether he discusses mode collapse, non-convergence,
   k steps or the non-saturating trick in the 2nd ed. (his 1st-ed slides cover k steps and the trick, not collapse:
   F1.4). Paywalled; only pp. 435–436 read (F1.3).
2. **What 2nd-ed Figure 12.11 shows** (presumably a DCGAN image; F1.5).
3. **Why "Helvetica"**: the paper does not say. A link to the BBC parody *Look Around You* is repeated online
   (e.g., a Data Science Stack Exchange question); no statement by Goodfellow found.
4. **LeCun's original Quora answer**: page returned 403 and the Internet Archive was offline; wording via KDnuggets
   only (F7.1). The source and date of the "coolest idea ... 20 years" line (F7.2) are not traced.
5. **The 2017 Ng interview transcript**: read only on a third-party mirror; not checked against the video (F5.2).
6. **Lex Fridman #19 wording**: machine-made transcripts only (F5.3).
7. **Niemitalo's 2010 blog post** (Schmidhuber's basis for "GANs, 2010"): not read (Internet Archive offline)
   (F6.3).
8. **Schmidhuber 1992 body text**: abstract only, via OpenAlex (F6.1).
9. **The exchange between Schmidhuber and Goodfellow at the NIPS 2016 tutorial**: widely reported; not checked.
10. **The 26 May 2014 date**: the interviewer's date, which Goodfellow accepted in 2025 (F5.5); no contemporaneous
    record seen. Which Les 3 Brasseurs location: not stated anywhere I read.
11. **Who coined "mode collapse"** for GANs: not established.
12. **Bodies of Nagarajan & Kolter 2017, Lucic et al. 2018, Arora & Zhang 2017**: abstracts only (F4.4, F4.8, §9).
13. **The NeurIPS 2016 version of Salimans et al. and the ICLR 2017 version of Metz et al.**: arXiv copies read; the
    proceedings PDFs not compared.
14. **Whether our toy's oscillation or collapse rates follow from any theorem**: no source covers a 1-D, two-hump,
    smooth-data toy with fixed learning rates; the cited theory (F4.3–F4.5) is about other settings. The toy's
    counts are its own evidence.
