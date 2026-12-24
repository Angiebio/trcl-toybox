# Toys 4.8, 12.3 and 5.6 facts packet: batch normalization, picking the next word, bagging and ensembles

*v1.0 · 24 Dec 2026 · fact desk (Flame). This file holds sources, not copy.*

*Builder spot-check, 24 Dec 2026: re-read in the primary PDFs: Holtzman et al. abstract (the ICLR
v2 PDF; arXiv's listing page shows an older abstract, "bland and strangely repetitive"), Santurkar et al.
abstract, Breiman TR 421 ("acronym bagging", "with replacement", "love's labor lost", "Bagging stable
classifiers is not a good idea", the sow's ear), Ioffe & Szegedy (identity transform, recover the original
activations, population statistics, before the nonlinearity, saturated regime). All match.*

Every fact below was checked against the source named, on 24 Dec 2026, unless its confidence line says
otherwise. Toys: **4.8 "Keep It Steady"** (batch normalization), **12.3 "Next Word, Please"** (how a
language model picks the next word), **5.6 "Ask the Whole Litter"** (bagging and ensembles). Ackley, Hinton &
Sejnowski 1985 (temperature in Boltzmann machines) is in our other packet and isn't repeated here.

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
widely repeated, but I could not check it. Those are collected at the end.

**Reading note.** Quotes from arXiv PDFs were taken from the PDF text layer, with maths symbols checked
against a second extraction (PyMuPDF) because the first one drops Greek letters. Quotes from scanned pages
(Shannon 1948 BSTJ, Breiman's 1994 report, Hansen & Salamon 1990, Krogh & Vedelsby, Dietterich, both Galton
pieces) were read off the page images. Efron 1979 was read from an OCR'd JSTOR copy; I corrected obvious OCR
slips and say so where it matters.

---

## A. The companion textbook: section map (Aggarwal, 2nd ed.)

**A1.1 Sections for these three toys.** Titles and start pages copied from Springer's free front-matter
PDF (20 pages): https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 . Book: Aggarwal, C. C.
(2023). *Neural Networks and Deep Learning: A Textbook*, 2nd ed. Springer. doi:10.1007/978-3-031-29642-0.

| Section | Title as printed | Starts p. |
|---|---|---|
| 4.7.2 | Quasi-Newton Methods and BFGS | 148 |
| **4.8** | **Batch Normalization** | **150** |
| 4.9 | Practical Tricks for Acceleration and Compression | 153 |
| 5.2 | The Bias-Variance Trade-Off | 171 |
| **5.5** | **Ensemble Methods** | **182** |
| **5.5.1** | **Bagging and Subsampling** | **182** |
| **5.5.2** | **Parametric Model Selection and Averaging** | **184** |
| **5.5.3** | **Randomized Connection Dropping** | **184** |
| 5.5.4 | Dropout | 185 |
| 5.5.5 | Data Perturbation Ensembles | 187 |
| 5.6 | Early Stopping | 188 |
| 8.2.1 | Language Modeling Example of RNN | 270 |
| 8.3.1 | Layer Normalization | 281 |
| 12.2.5 | Transformer Networks | 446 |
| 12.2.5.5 | Multihead Attention | 450 |
| **12.2.6** | **Transformer-Based Pre-trained Language Models** | **451** |
| 12.2.6.1 | GPT-n | 452 |
| 12.2.6.2 | BERT | 454 |
| 12.2.6.3 | T5 | 455 |
| 12.2.7 | Vision Transformer (ViT) | 457 |
| 12.3 | Neural Turing Machines | 459 |

- §4.8 has no subsections in the contents and runs pp. 150–152 (4.9 starts on 153).
- **Numbering clash to watch.** The toy IDs 12.3 and 5.6 are our series numbers, not Aggarwal's. In the book,
  **§12.3 is "Neural Turing Machines" (p. 459)** and **§5.6 is "Early Stopping" (p. 188)**. Toy 4.8 does match
  the book's §4.8. A page that says "see §12.3" or "§5.6" would send readers to the wrong place; cite §12.2.6
  and §5.5.1–5.5.3 instead.
- Neighbours worth a "read more" link: §8.2.1 (an RNN language model predicting the next word, p. 270),
  §8.3.1 (layer normalization, p. 281), §5.2 (bias-variance, p. 171, the frame for why bagging helps), §5.5.4
  (dropout, which the book files under ensemble methods).
- The front matter lists no subsection on sampling, temperature, top-k or decoding. Chapter bodies are
  paywalled, so I couldn't check whether §12.2.6 discusses them in the text.
- Confidence: high (titles and pages). Unverified: what the sections say.

---

## B. Toy 4.8 "Keep It Steady": batch normalization

### B1. The original paper

**B1.1 Citation.** Ioffe, S., & Szegedy, C. (2015). Batch Normalization: Accelerating Deep Network Training
by Reducing Internal Covariate Shift. *Proceedings of the 32nd International Conference on Machine Learning*,
PMLR 37:448–456 (pages confirmed on https://proceedings.mlr.press/v37/ioffe15.html). Preprint
arXiv:1502.03167 (v3, 2 Mar 2015), read in full: https://arxiv.org/abs/1502.03167 . Both authors at Google.
Page numbers below are the arXiv PDF's.
- Confidence: high.

**B1.2 The abstract's problem statement and headline result.**
- "Training Deep Neural Networks is complicated by the fact that the distribution of each layer's inputs
  changes during training, as the parameters of the previous layers change. This slows down the training by
  requiring lower learning rates and careful parameter initialization, and makes it notoriously hard to train
  models with saturating nonlinearities. We refer to this phenomenon as internal covariate shift, and address
  the problem by normalizing layer inputs."
- "Batch Normalization allows us to use much higher learning rates and be less careful about initialization.
  It also acts as a regularizer, in some cases eliminating the need for Dropout. Applied to a
  state-of-the-art image classification model, Batch Normalization achieves the same accuracy with 14 times
  fewer training steps, and beats the original model by a significant margin."
- Also in the abstract: an ensemble of batch-normalized networks reached "4.9% top-5 validation error (and
  4.8% test error), exceeding the accuracy of human raters."
- Confidence: high.

**B1.3 Their definition of internal covariate shift (§2, p. 2).** "We define Internal Covariate Shift as the
change in the distribution of network activations due to the change in network parameters during training."
And §1, p. 2: "It accomplishes this via a normalization step that fixes the means and variances of layer
inputs." Note the word *means and variances*: BN pins two numbers per unit, not the whole shape.
- Confidence: high.

**B1.4 Per-feature, not full whitening (§3, p. 3).** "we will normalize each scalar feature independently,
by making it have the mean of zero and the variance of 1." They chose this because "full whitening of each
layer's inputs is costly and not everywhere differentiable".
- Confidence: high.

**B1.5 Algorithm 1, the transform (p. 3).** As printed:
> Input: Values of x over a mini-batch: B = {x1...m}; Parameters to be learned: γ, β
> Output: {yi = BNγ,β(xi)}
> μB ← (1/m) Σᵢ xi  // mini-batch mean
> σ²B ← (1/m) Σᵢ (xi − μB)²  // mini-batch variance
> x̂i ← (xi − μB) / √(σ²B + ε)  // normalize
> yi ← γx̂i + β ≡ BNγ,β(xi)  // scale and shift

- "In the algorithm, ε is a constant added to the mini-batch variance for numerical stability."
- The variance divides by **m** (the biased, batch-only estimate). The m/(m−1) correction appears only in
  the inference step (B1.8).
- Confidence: high.

**B1.6 γ and β are learned, and can undo the normalization (p. 3).** "Note that simply normalizing each input
of a layer may change what the layer can represent. For instance, normalizing the inputs of a sigmoid would
constrain them to the linear regime of the nonlinearity. To address this, we make sure that the
transformation inserted in the network can represent the identity transform. To accomplish this, we
introduce, for each activation x(k), a pair of parameters γ(k), β(k), which scale and shift the normalized
value: y(k) = γ(k)x̂(k) + β(k). These parameters are learned along with the original model parameters, and
restore the representation power of the network. Indeed, by setting γ(k) = √Var[x(k)] and β(k) = E[x(k)], we
could recover the original activations, if that were the optimal thing to do."
- Conclusion (p. 8): "Batch Normalization adds only two extra parameters per activation".
- Confidence: high.

**B1.7 A training example's output depends on its batch-mates (pp. 3–4, and §3.4 p. 5).**
- p. 3–4: "the BN transform does not independently process the activation in each training example. Rather,
  BNγ,β(x) depends both on the training example and the other examples in the mini-batch."
- §3.4 "Batch Normalization regularizes the model": "When training with Batch Normalization, a training
  example is seen in conjunction with other examples in the mini-batch, and the training network no longer
  producing deterministic values for a given training example. In our experiments, we found this effect to be
  advantageous to the generalization of the network. Whereas Dropout (Srivastava et al., 2014) is typically
  used to reduce overfitting, in a batch-normalized network we found that it can be either removed or reduced
  in strength." (The grammar slip "no longer producing" is theirs.)
- Confidence: high.

**B1.8 Inference uses population statistics, and Algorithm 2 (§3.1, p. 4).**
- "The normalization of activations that depends on the mini-batch allows efficient training, but is neither
  necessary nor desirable during inference; we want the output to depend only on the input,
  deterministically. For this, once the network has been trained, we use the normalization
  x̂ = (x − E[x]) / √(Var[x] + ε) using the population, rather than mini-batch, statistics."
- "We use the unbiased variance estimate Var[x] = m/(m−1) · E_B[σ²_B], where the expectation is over training
  mini-batches of size m and σ²_B are their sample variances. Using moving averages instead, we can track the
  accuracy of a model as it trains."
- Algorithm 2, step 10: "Process multiple training mini-batches B, each of size m, and average over them:
  E[x] ← E_B[μB], Var[x] ← m/(m−1) E_B[σ²_B]". Step 11 folds γ, β and the frozen statistics into one linear
  transform: "Since the means and variances are fixed during inference, the normalization is simply a linear
  transform applied to each activation."
- So the paper's own recipe is "average over many batches after training"; the moving average is mentioned
  in one sentence as an alternative for tracking accuracy during training. Frameworks use the moving average
  (B4).
- Confidence: high.

**B1.9 Placement: before the nonlinearity (§3.2, p. 5).** "We add the BN transform immediately before the
nonlinearity, by normalizing x = Wu + b. We could have also normalized the layer inputs u, but since u is
likely the output of another nonlinearity, the shape of its distribution is likely to change during training,
and constraining its first and second moments would not eliminate the covariate shift. In contrast, Wu + b is
more likely to have a symmetric, non-sparse distribution, that is "more Gaussian" (Hyvärinen & Oja, 2000);
normalizing it is likely to produce activations with a stable distribution."
- The "more Gaussian" remark is about the input *before* BN, not a claim that BN makes anything Gaussian.
- Their experiment names say the same: "BN-Baseline: Same as Inception with Batch Normalization before each
  nonlinearity." (§4.2.2, p. 7)
- Confidence: high.

**B1.10 Saturating nonlinearities, and the sigmoid result.**
- §1, p. 2: "Finally, Batch Normalization makes it possible to use saturating nonlinearities by preventing the
  network from getting stuck in the saturated modes."
- §4.2.2, p. 7: "BN-x5-Sigmoid achieves the accuracy of 69.8%. Without Batch Normalization, Inception with
  sigmoid never achieves better than 1/1000 accuracy."
- Confidence: high.

**B1.11 The "14 times" claim, precisely (§4.2.2, p. 7).** "BN-x5 needs 14 times fewer steps than Inception to
reach the 72.2% accuracy." BN-x5 is not plain BN: it also raised the learning rate fivefold and made the other
changes in their §4.2.1 (removing Dropout, cutting L2 weight decay by 5×, faster learning-rate decay, removing
Local Response Normalization, more thorough shuffling, fewer photometric distortions). Plain BN
("BN-Baseline") matched Inception "in less than half the number of training steps".
- Fun line, p. 7: "The same learning rate increase with original Inception caused the model parameters to
  reach machine infinity."
- Confidence: high.

**B1.12 Cross-toy link: the headline ensemble (§4.2.3, p. 7).** "For our ensemble, we used 6 networks."
"The ensemble prediction was based on the arithmetic average of class probabilities predicted by the
constituent networks." A clean bridge from 4.8 to 5.6.
- Confidence: high.

### B2. The challenge: is internal covariate shift the reason?

**B2.1 Santurkar et al. 2018.** Santurkar, S., Tsipras, D., Ilyas, A., & Madry, A. (2018). How Does Batch
Normalization Help Optimization? *NeurIPS 2018* (32nd Conference on Neural Information Processing Systems,
Montréal, per the PDF footer). arXiv:1805.11604 (v5, 15 Apr 2019), read in full:
https://arxiv.org/abs/1805.11604 . MIT.
- Abstract: "The popular belief is that this effectiveness stems from controlling the change of the layers'
  input distributions during training to reduce the so-called "internal covariate shift". In this work, we
  demonstrate that such distributional stability of layer inputs has little to do with the success of
  BatchNorm. Instead, we uncover a more fundamental impact of BatchNorm on the training process: it makes the
  optimization landscape significantly smoother. This smoothness induces a more predictive and stable
  behavior of the gradients, allowing for faster training."
- Confidence: high.

**B2.2 The "noisy BatchNorm" experiment (§2.1, pp. 3–4).**
- "We train networks with random noise injected after BatchNorm layers. Specifically, we perturb each
  activation for each sample in the batch using i.i.d. noise sampled from a non-zero mean and non-unit
  variance distribution. We emphasize that this noise distribution changes at each time step".
- "Observe that the performance difference between models with BatchNorm layers, and "noisy" BatchNorm layers
  is almost non-existent. Also, both these networks perform much better than standard networks. Moreover, the
  "noisy" BatchNorm network has qualitatively less stable distributions than even the standard, non-BatchNorm
  network, yet it still performs better in terms of training."
- "Moreover, adding the same amount of noise to the activations of the standard (non-BatchNorm) network
  prevents it from training entirely."
- "Clearly, these findings are hard to reconcile with the claim that the performance gain due to BatchNorm
  stems from increased stability of layer input distributions."
- Setup (Appendix A): a VGG-style network on CIFAR-10, batch size 128, learning rate 0.1, 15,000 steps, no
  data augmentation; plus a deep linear network.
- Confidence: high.

**B2.3 BN may not even reduce ICS (§2.2, p. 5).** "This evidence suggests that, from optimization point of
view BatchNorm might not even reduce the internal covariate shift." (This uses their own gradient-based
definition of ICS.)
- Confidence: high.

**B2.4 Smoother landscape, more predictive gradients (§3.1, and Conclusions).**
- Intro: "it makes the landscape of the corresponding optimization problem significantly more smooth. This
  ensures, in particular, that the gradients are more predictive and thus allows for use of larger range of
  learning rates and faster network convergence."
- p. 6: a "significant difference (close to two orders of magnitude) in such gradient predictiveness between
  the vanilla and BatchNorm networks, especially early in training."
- Not unique to BN: "this smoothing effect is not unique to BatchNorm. In fact, several other natural
  normalization strategies have similar impact and result in a comparable performance gain."
- Confidence: high.

**B2.5 Their own caveats and scope.**
- They soften rather than abolish the link: "there does not seem to be any link between the performance gain
  of BatchNorm and the reduction of internal covariate shift. Or that this link is tenuous, at best."
- "at least when viewed from the — generally adopted — distributional stability perspective" (Conclusions).
- Scope: training speed, not generalization: "our focus here was on the impact of BatchNorm on training but
  our findings might also shed some light on the BatchNorm's tendency to improve generalization." Flat-minima
  link offered only as a possibility for future work.
- Their theory holds "under natural conditions"; experiments are on a VGG-like net and deep linear networks
  ("Preliminary experiments on other architectures gave similar results").
- Safe copy: "the inventors' explanation (internal covariate shift) has been challenged; a 2018 study found
  BN still helps when the shift is put back in on purpose, and points to a smoother training landscape
  instead. Why it works is still debated."
- Confidence: high.

**B2.6 Ali Rahimi's NIPS 2017 Test-of-Time talk.** Primary text: Rahimi, A., & Recht, B. (5 Dec 2017).
"Reflections on Random Kitchen Sinks," *arg min blog*, https://archives.argmin.net/2017/12/05/kitchen-sinks/
(the old argmin.net URL now 404s). Editor's note: "Ali Rahimi and I won the test of time award at NIPS 2017
for our paper "Random Features for Large-scale Kernel Machines". This post is the text of the acceptance
speech we wrote." Video linked from the post: https://www.youtube.com/watch?v=Qi1Yry33TQE . Talk title in
the text: "Back When We Were Kids".
- Alchemy: "We say things like "machine learning is the new electricity". I'd like to offer an alternative
  metaphor: machine learning has become alchemy." … "Alchemy's ok. Alchemy's not bad. There's a place for
  alchemy. Alchemy worked." … "If you're building photo sharing services, alchemy is fine. But we're now
  building systems that govern health care and our participation in civil debate. I would like to live in a
  world whose systems are build on rigorous, reliable, verifiable knowledge, and not on alchemy." ("build" is
  their typo.)
- Batch norm, under the heading "Reducing internal covariate shift": "Batch Norm is a technique that speeds up
  gradient descent on deep nets. You sprinkle it between your layers and gradient descent goes faster. I think
  it's ok to use techniques we don't understand. I only vaguely understand how an airplane works, and I was
  fine taking one to this conference." … "But don't you want to understand why reducing internal covariate
  shift speeds up gradient descent? Don't you want to see evidence that Batch Norm reduces internal covariate
  shift? Don't you want to know what internal covariate shift is? Batch Norm has become a foundational
  operation for machine learning. It works amazingly well. But we know almost nothing about it."
- Link to B2.1: Santurkar et al. cite the talk as "[22] Ali Rahimi and Ben Recht. Back when we were kids.
  NIPS Test of Time Award, 2017", and thank "Ali Rahimi and Ben Recht for helpful comments on a preliminary
  version of this paper."
- Confidence: high for the posted text. It is the prepared speech; I didn't watch the video to check the
  delivered wording, so quote it as "from the published text of the talk".

### B3. Context: what came after

**B3.1 Layer normalization: BN depends on the batch.** Ba, J. L., Kiros, J. R., & Hinton, G. E. (2016).
Layer Normalization. arXiv:1607.06450, https://arxiv.org/abs/1607.06450 . Abstract: "However, the effect of
batch normalization is dependent on the mini-batch size and it is not obvious how to apply it to recurrent
neural networks. In this paper, we transpose batch normalization into layer normalization by computing the
mean and variance used for normalization from all of the summed inputs to the neurons in a layer on a single
training case." … "Unlike batch normalization, layer normalization performs exactly the same computation at
training and test times." (Aggarwal covers it at §8.3.1, p. 281.)
- Confidence: high (abstract).

**B3.2 Batch renormalization: small and non-i.i.d. batches.** Ioffe, S. (2017). Batch Renormalization:
Towards Reducing Minibatch Dependence in Batch-Normalized Models. NIPS 2017 (title confirmed on the NeurIPS
proceedings page). arXiv:1702.03275. Abstract: "its effectiveness diminishes when the training minibatches are
small, or do not consist of independent samples. We hypothesize that this is due to the dependence of model
layer inputs on all the examples in the minibatch, and different activations being produced between training
and inference."
- Confidence: high (abstract).

**B3.3 Bjorck et al.: larger learning rates.** Bjorck, J., Gomes, C., Selman, B., & Weinberger, K. Q. (2018).
Understanding Batch Normalization. NeurIPS 2018. arXiv:1806.02375. Abstract: "we take a step towards a better
understanding of BN, following an empirical approach. We conduct several experiments, and show that BN
primarily enables training with larger learning rates, which is the cause for faster convergence and better
generalization." Also: "despite its enormous success, there remains little consensus on the exact reason and
mechanism behind these improvements."
- Confidence: high (abstract).

### B4. Framework facts: training mode vs. inference mode

**B4.1 PyTorch `torch.nn.BatchNorm1d`** (docs, version 2.16, the page `stable` redirects to):
https://docs.pytorch.org/docs/2.16/generated/torch.nn.BatchNorm1d.html
- "By default, the elements of γ are set to 1 and the elements of β are set to 0."
- "At train time in the forward pass, the variance is calculated via the biased estimator, equivalent to
  torch.var(input, correction=0). However, the value stored in the moving average of the variance is
  calculated via the unbiased estimator, equivalent to torch.var(input, correction=1)."
- "Also by default, during training this layer keeps running estimates of its computed mean and variance,
  which are then used for normalization during evaluation. The running estimates are kept with a default
  momentum of 0.1."
- "This momentum argument is different from one used in optimizer classes and the conventional notion of
  momentum. Mathematically, the update rule for running statistics here is x̂_new = (1 − momentum) × x̂ +
  momentum × x_t, where x̂ is the estimated statistic and x_t is the new observed value."
- Parameters: "eps … Default: 1e-5"; "momentum … Can be set to None for cumulative moving average (i.e. simple
  average). Default: 0.1".
- "If track_running_stats is set to False, this layer then does not keep running estimates, and batch
  statistics are instead used during evaluation time as well."
- Running stats start at mean 0, variance 1 (source, `torch/nn/modules/batchnorm.py`, main branch, read
  24 Dec 2026): `self.running_mean.zero_()` and `self.running_var.fill_(1)` in `reset_running_stats`.
- Mode switch (same file): "Mini-batch stats are used in training mode, and in eval mode when buffers are
  None." `Module.eval()` docstring (`module.py`): "This has an effect only on certain modules. See the
  documentation of particular modules for details of their behaviors in training/evaluation mode, i.e.
  whether they are affected, e.g. :class:`Dropout`, :class:`BatchNorm`, etc."
- Confidence: high.

**B4.2 Keras `keras.layers.BatchNormalization`** (keras.io, read 24 Dec 2026):
https://keras.io/api/layers/normalization_layers/batch_normalization/
- Signature defaults: "momentum = 0.99 , epsilon = 0.001", "beta_initializer = "zeros" , gamma_initializer =
  "ones" , moving_mean_initializer = "zeros" , moving_variance_initializer = "ones"".
- "Importantly, batch normalization works differently during training and during inference."
- Training: "the layer normalizes its output using the mean and standard deviation of the current batch of
  inputs." "gamma is a learned scaling factor (initialized as 1)" and "beta is a learned offset factor
  (initialized as 0)".
- Inference: "During inference (i.e. when using evaluate() or predict() or when calling the layer/model with
  the argument training=False (which is the default), the layer normalizes its output using a moving average
  of the mean and standard deviation of the batches it has seen during training."
- Update rule: "moving_mean = moving_mean * momentum + mean(batch) * (1 - momentum)" and the same for
  moving_var.
- Warning in the docs: "the layer will only normalize its inputs during inference after having been trained
  on data that has similar statistics as the inference data."
- **The two libraries' "momentum" point in opposite directions.** Keras 0.99 keeps 99% of the old value;
  PyTorch 0.1 keeps 90%. Keras momentum m ≈ PyTorch momentum 1 − m. Default epsilons also differ (1e-3 vs 1e-5).
- Confidence: high.

---

## N. Toy 12.3 "Next Word, Please": how a language model picks the next word

### N1. Decoding papers

**N1.1 Holtzman et al. 2020.** Holtzman, A., Buys, J., Du, L., Forbes, M., & Choi, Y. (2020). The Curious Case
of Neural Text Degeneration. *ICLR 2020* ("Published as a conference paper at ICLR 2020" on the PDF).
arXiv:1904.09751 (v2, 14 Feb 2020), read in full: https://arxiv.org/abs/1904.09751 . University of Washington
and Allen Institute for AI (Buys also Cape Town). Experiments use GPT-2 Large.
- Abstract: "maximization-based decoding methods such as beam search lead to degeneration -- output text
  that is bland, incoherent, or gets stuck in repetitive loops. To address this we propose Nucleus Sampling,
  a simple but effective method to draw considerably higher quality text out of neural language models than
  previous decoding strategies. Our approach avoids text degeneration by truncating the unreliable tail of
  the probability distribution, sampling from the dynamic nucleus of tokens containing the vast majority of
  the probability mass."
- Abstract findings: "(1) maximization is an inappropriate decoding objective for open-ended text generation,
  (2) the probability distributions of the best current language models have an unreliable tail which needs
  to be truncated during generation and (3) Nucleus Sampling is currently the best available decoding strategy
  for generating long-form text that is both high-quality -- as measured by human evaluation -- and as diverse
  as human-written text." (The PDF prints "openended".)
- Confidence: high.

**N1.2 The unreliable tail (§1, p. 2).** "pure sampling -- sampling directly from the probabilities predicted
by the model -- results in text that is incoherent and almost unrelated to the context. Why is text produced
by pure sampling so degenerate? In this work we show that the "unreliable tail" is to blame. This unreliable
tail is composed of tens of thousands of candidate tokens with relatively low probability that are
over-represented in the aggregate."
- Confidence: high.

**N1.3 Nucleus (top-p) sampling, defined (§3.1, pp. 4–5).** "Given a distribution P(x|x1:i−1), we define its
top-p vocabulary V(p) ⊂ V as the smallest set such that Σ_{x∈V(p)} P(x|x1:i−1) ≥ p." Then, with
p′ = Σ_{x∈V(p)} P(x|x1:i−1), "The original distribution is re-scaled to a new distribution, from which the next
word is sampled: P′(x|x1:i−1) = P(x|x1:i−1)/p′ if x ∈ V(p), 0 otherwise."
- Plain-words version from the paper (p. 5): "In practice this means selecting the highest probability tokens
  whose cumulative probability mass exceeds the pre-chosen threshold p. The size of the sampling set will
  adjust dynamically based on the shape of the probability distribution at each time step."
- Small wrinkle: the formal definition says "≥ p"; the plain sentence says "exceeds". Use "reaches" or "adds
  up to at least p" in copy.
- Intro: the nucleus is "a small subset of the vocabulary that tends to range between one and a thousand
  candidates".
- Confidence: high.

**N1.4 Their critique of fixed top-k (§3.2, pp. 5–6).** "the use of a constant k is sub-optimal across varying
contexts. As illustrated on the left of Figure 5, in some contexts the head of the next word distribution can
be flat across tens or hundreds of reasonable options (e.g. nouns or verbs in generic contexts), while in
other contexts most of the probability mass is concentrated in one or a small number of tokens, as on the
right of the figure. Therefore if k is small, in some contexts there is a risk of generating bland or generic
text, while if k is large the top-k vocabulary will include inappropriate candidates which will have their
probability of being sampled increased by the renormalization."
- Figure 5 caption: "The presence of flat distributions makes the use of a small k in top-k sampling
  problematic, while the presence of peaked distributions makes large k's problematic."
- Confidence: high.

**N1.5 What they say about temperature (§3.3, p. 6).** Temperature is introduced as shaping the distribution
"through temperature (Ackley et al., 1985)". Eq. (4): p(x = V_l | x1:i−1) = exp(u_l/t) / Σ_l′ exp(u_l′/t).
- "Setting t ∈ [0, 1) skews the distribution towards high probability events, which implicitly lowers the mass
  in the tail distribution. Low temperature sampling has also been used to partially alleviate the issues of
  top-k sampling discussed above, by shaping the distribution before top-k sampling (Radford et al., 2018; Fan
  et al., 2018). However, recent analysis has shown that, while lowering the temperature improves generation
  quality, it comes at the cost of decreasing diversity (Caccia et al., 2018; Hashimoto et al., 2019)."
- §1: nucleus sampling is offered "Instead of relying on a fixed top-k, or using a temperature parameter to
  control the shape of the distribution without sufficiently suppressing the unreliable tail".
- Repetition (Fig. 9 caption): "Sampling with temperatures lower than 0.9 severely increase repetition."
- Confidence: high.

**N1.6 Fan, Lewis & Dauphin 2018: top-k with k = 10.** Fan, A., Lewis, M., & Dauphin, Y. (2018). Hierarchical
Neural Story Generation. *Proceedings of ACL 2018 (Vol. 1: Long Papers)*, pp. 889–898,
doi:10.18653/v1/P18-1082 (ACL Anthology record checked). arXiv:1805.04833. Facebook AI Research.
- §5.4 "Generation", p. 5: "We generate stories from our models using a top-k random sampling scheme. At each
  timestep, the model generates the probability of each word in the vocabulary being the likely next word. We
  randomly sample from the k = 10 most likely candidates from this distribution. Then, subsequent timesteps
  generate words based on the previously selected words. We find this sampling strategy substantially more
  effective than beam search, which tends to produce common phrases and repetitive text from the training
  set". Continues: "Completely random sampling can introduce very unlikely words, which can damage generation
  as the model has not seen such mistakes at training time. The restriction of sampling from the 10 most
  likely candidates reduces the risk of these low-probability samples."
- They also used temperature: "For each model, we tune a temperature parameter for the softmax at generation
  time."
- Not the first use of top-k: Holtzman cites "(Fan et al., 2018; Holtzman et al., 2018; Radford et al., 2019)"
  together. Say "an early, widely cited use".
- Confidence: high.

### N2. Temperature for sampling text: earliest sources I found

**N2.1 Graves 2013 calls it a "probability bias", for handwriting.** Graves, A. (2013). Generating Sequences
With Recurrent Neural Networks. arXiv:1308.0850 (read). §5.4 "Biased Sampling", p. 32: "a simple heuristic,
where the sampler is biased towards more probable predictions at each step independently, generally gives good
results. Define the probability bias b as a real number greater than or equal to zero." Mixture weights are
recomputed as exp(π̂ᵢ(1 + b)) / Σⱼ exp(π̂ⱼ(1 + b)) (eq. 62). "When b = 0 unbiased sampling is recovered, and as
b → ∞ the variance in the sampling disappears". Fig. 16: "As the bias increases the diversity decreases and the
samples tend towards a kind of `average handwriting'".
- It's applied to handwriting pen strokes (a mixture density output), not to text. For text sampling the paper
  uses plain sampling.
- My derivation, not Graves's words: multiplying logits by (1 + b) is the same as temperature T = 1/(1 + b).
- Confidence: high for the quotes; the equivalence is mine.

**N2.2 Karpathy 2015 blog: temperature in text sampling, with a loop example.** Karpathy, A. (21 May 2015).
"The Unreasonable Effectiveness of Recurrent Neural Networks." https://karpathy.github.io/2015/05/21/rnn-effectiveness/
(read). "Temperature. We can also play with the temperature of the Softmax during sampling. Decreasing the
temperature from 1 to some lower number (e.g. 0.5) makes the RNN more confident, but also more conservative in
its samples. Conversely, higher temperatures will give more diversity but at cost of more mistakes (e.g.
spelling mistakes, etc). In particular, setting temperature very near zero will give the most likely thing
that Paul Graham might say: "is that they were all the same thing that was a startup is that they were all the
same thing that was a startup is that they were all the same thing that was a startup is that they were all
the same" looks like we've reached an infinite loop about startups."
- A blog post, not peer reviewed, but the author's own primary account. A nice kid-friendly loop example.
- Confidence: high (it says what it says). I didn't find an earlier neural-text source that names the
  temperature knob; Holtzman cites Ficler & Goldberg 2017 among applications (not read).

### N3. History drawer: Shannon's 1948 word-by-word English

**N3.1 Citation.** Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical
Journal* 27(3): 379–423 (July) and 27(4): 623–656 (October). Part I doi:10.1002/j.1538-7305.1948.tb01338.x.
Read the original BSTJ scan at archive.org
(https://ia803209.us.archive.org/27/items/bstj27-3-379/bstj27-3-379_text.pdf), checked against the "Reprinted
with corrections" PDF at https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf
(pp. 6–7 there). Page numbers below are the BSTJ's.
- Confidence: high.

**N3.2 The series of approximations (§3, BSTJ p. 388).** "To give a visual idea of how this series of
processes approaches a language, typical sequences in the approximations to English have been constructed and
are given below. In all cases we have assumed a 27-symbol "alphabet," the 26 letters and a space."
- "5. First-Order Word Approximation. Rather than continue with tetragram, ···, n-gram structure it is easier
  and better to jump at this point to word units. Here words are chosen independently but with their
  appropriate frequencies.
  REPRESENTING AND SPEEDILY IS AN GOOD APT OR COME CAN DIFFERENT NATURAL HERE HE THE A IN CAME THE TO OF TO
  EXPERT GRAY COME TO FURNISHES THE LINE MESSAGE HAD BE THESE."
- "6. Second-Order Word Approximation. The word transition probabilities are correct but no further structure
  is included.
  THE HEAD AND IN FRONTAL ATTACK ON AN ENGLISH WRITER THAT THE CHARACTER OF THIS POINT IS THEREFORE ANOTHER
  METHOD FOR THE LETTERS THAT THE TIME OF WHO EVER TOLD THE PROBLEM FOR AN UNEXPECTED"
  (No final period on sample 6 in the original; the line breaks there hyphenate "FUR-NISHES".)
- Letter-level samples, same page, for completeness: "3. Second-order approximation (digram structure as in
  English). ON IE ANTSOUTINYS ARE T INCTORE ST BE S DEAMY ACHIN D ILONASIVE TUCOOWE AT TEASONARE FUSO TIZIN
  ANDY TOBE SEACE CTISBE" and "4. Third-order approximation (trigram structure as in English). IN NO IST LAT
  WHEY CRATICT FROURE BIRS GROCID PONDENOME OF DEMONSTURES OF THE REPTAGIN IS REGOACTIONA OF CRE".
- The two printings differ slightly: the original says "equi-probable", the reprint "equiprobable"; the
  zero-order sample reads "FFJEYVKCQSGXYD" in BSTJ and "FFJEYVKCQSGHYD" in the reprint. Quote BSTJ.
- Confidence: high (read off the page image at high resolution).

**N3.3 What he says about them (pp. 388–389).** "The resemblance to ordinary English text increases quite
noticeably at each of the above steps." … "In (6) sequences of four or more words can easily be placed in
sentences without unusual or strained constructions. The particular sequence of ten words "attack on an English
writer that the character of this" is not at all unreasonable. It appears then that a sufficiently complex
stochastic process will give a satisfactory representation of a discrete source."
- Confidence: high.

**N3.4 Generating text with a book (p. 389).** "The first two samples were constructed by the use of a book of
random numbers in conjunction with (for example 2) a table of letter frequencies. This method might have been
continued for (3), (4), and (5), since digram, trigram, and word frequency tables are available, but a simpler
equivalent method was used. To construct (3) for example, one opens a book at random and selects a letter at
random on the page. This letter is recorded. The book is then opened to another page and one reads until this
letter is encountered. The succeeding letter is then recorded. Turning to another page this second letter is
searched for and the succeeding letter recorded, etc. A similar process was used for (4), (5), and (6). It
would be interesting if further approximations could be constructed, but the labor involved becomes enormous
at the next stage."
- This is sampling the next symbol in proportion to how often it follows the current one: pure sampling,
  temperature 1, by hand.
- Confidence: high.

### N4. Is temperature 0 deterministic in practice?

**N4.1 Thinking Machines Lab, Sept 2025.** He, H., & Thinking Machines Lab (10 Sep 2025). "Defeating
Nondeterminism in LLM Inference." *Connectionism* blog.
https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ (read). Byline: "Horace He in
collaboration with others at Thinking Machines".
- Opening: "you might observe that asking ChatGPT the same question multiple times provides different
  results. This by itself is not surprising, since getting a result from a language model involves
  "sampling", a process that converts the language model's output into a probability distribution and
  probabilistically selects a token. What might be more surprising is that even when we adjust the
  temperature down to 0 (thus making the sampling theoretically deterministic), LLM APIs are still not
  deterministic in practice". Footnote at "0": "This means that the LLM always chooses the highest probability
  token, which is called greedy sampling." Also: "Even when running inference on your own hardware with an OSS
  inference library like vLLM or SGLang, sampling still isn't deterministic".
- The usual explanation, and their correction: "One common hypothesis is that some combination of
  floating-point non-associativity and concurrent execution leads to nondeterminism based on which concurrent
  core finishes first. We will call this the "concurrency + floating point" hypothesis". Their verdict: "While
  this hypothesis is not entirely wrong, it doesn't reveal the full picture."
- The cause they name: "our request's output does depend on the parallel user requests. Not because we're
  somehow leaking information across batches—instead, it's because our forward pass lacks "batch invariance",
  causing our request's output to depend on the batch size of our forward pass." And: "the primary reason
  nearly all LLM inference endpoints are nondeterministic is that the load (and thus batch-size)
  nondeterministically varies!"
- Experiment: "We use Qwen/Qwen3-235B-A22B-Instruct-2507 and sample 1000 completions at temperature 0 with the
  prompt "Tell me about Richard Feynman" (non-thinking mode), generating 1000 tokens each. Surprisingly, we
  generate 80 unique completions, with the most common of these occuring 78 times." The first split came at
  token 103: "992 of the completions go on to generate "Queens, New York" whereas 8 of the completions generate
  "New York City"." With their kernels: "when we enable our batch-invariant kernels, all of our 1000
  completions are identical."
- **Cross-toy gift:** their example of a request whose output depends on its neighbours is batch norm: "what if
  our request's output depended on the parallel user requests (e.g. batch-norm)?" Same idea as B1.7.
- Confidence: high (company blog, primary for their own experiment; not peer reviewed).

**N4.2 OpenAI API reference, Chat Completions `seed`** (read 24 Dec 2026):
https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create (the old
platform.openai.com URL redirects here). "seed : optional integer or null Deprecated. This feature is in Beta.
If specified, our system will make a best effort to sample deterministically, such that repeated requests with
the same seed and parameters should return the same result. Determinism is not guaranteed, and you should
refer to the system_fingerprint response parameter to monitor changes in the backend." `system_fingerprint` is
also marked "Deprecated".
- Same page, `temperature`: "What sampling temperature to use, between 0 and 2. Higher values like 0.8 will
  make the output more random, while lower values like 0.2 will make it more focused and deterministic. We
  generally recommend altering this or top_p but not both." Default 1.
- `top_p`: "An alternative to sampling with temperature, called nucleus sampling, where the model considers the
  results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10%
  probability mass are considered."
- Docs change; date any quote.
- Confidence: high.

**N4.3 Anthropic's API docs.** Widely quoted as saying, under `temperature`: "Note that even with temperature
of 0.0, the results will not be fully deterministic." I could not load that line from the official page
(platform.claude.com renders the parameter list client-side); I saw it only in secondary pages.
- Confidence: medium (secondary). Recheck before quoting.

**N4.4 Temperature 0 is a convention, not a division.** Hugging Face `TemperatureLogitsWarper`
(`src/transformers/generation/logits_process.py`, main, read 24 Dec 2026) refuses t = 0: "`temperature`
(={temperature}) has to be a strictly positive float, otherwise your next token scores will be invalid. If
you're looking for greedy decoding strategies, set `do_sample=False`." The warper computes
`scores / self.temperature`. APIs that accept 0 treat it as "pick the top token" (greedy).
- Confidence: high.

### N5. Order of operations in a common library

**N5.1 Hugging Face transformers: temperature first, then top-k, then top-p.**
`src/transformers/generation/utils.py`, `_get_logits_processor`, main branch at commit c23aa74 (read 24 Dec
2026). Inside `if generation_config.do_sample:` the processors are appended in this order:
`TemperatureLogitsWarper` (if temperature ≠ 1.0), `TopHLogitsWarper`, `TopKLogitsWarper` (if top_k ≠ 0),
`TopPLogitsWarper` (if top_p < 1.0), `MinPLogitsWarper` (comment: "Applied after temperature scaling"),
`TypicalLogitsWarper`, `EpsilonLogitsWarper`, `EtaLogitsWarper`. Section comment: "Processors previously known
as `LogitsWarpers`, only applied with sampling strategies".
- Consequence for the toy: in HF, temperature reshapes the scores *before* the top-p cut, so changing
  temperature changes how many words make it into the nucleus.
- Defaults (`generation/configuration_utils.py`): top_k "If it isn't set, the default value is 50"; top_p
  "only the smallest set of most probable tokens with probabilities that add up to `top_p` or higher are kept
  for generation … If it isn't set, the default value is 1.0"; temperature default 1.0; `do_sample` "Whether or
  not to use sampling ; use greedy decoding otherwise." So HF sampling quietly applies top-k = 50 unless a model
  config says otherwise.
- Other engines (vLLM, llama.cpp, hosted APIs) may order steps differently; I checked only HF.
- Confidence: high for HF at that commit.

### N6. Tokens, not words

**N6.1 Subword units (BPE) for neural models.** Sennrich, R., Haddow, B., & Birch, A. (2016). Neural Machine
Translation of Rare Words with Subword Units. *ACL 2016*. arXiv:1508.07909 (v5). Abstract: "we introduce a
simpler and more effective approach, making the NMT model capable of open-vocabulary translation by encoding
rare and unknown words as sequences of subword units." Contribution list: "We adapt byte pair encoding (BPE)
(Gage, 1994), a compression algorithm, to the task of word segmentation. BPE allows for the representation of
an open vocabulary through a fixed-size vocabulary of variable-length character sequences".
- Confidence: high (arXiv PDF). Venue from common citation; not checked on ACL Anthology.

**N6.2 OpenAI help article "Understanding and counting tokens"** (read 24 Dec 2026):
https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them . "Tokens are the units
that OpenAI models use to process text. A token can represent a character, part of a word, a whole word, or
punctuation." Rules of thumb for English: "1 token is approximately 4 characters. 1 token is approximately
three-quarters of a word. 100 tokens are approximately 75 words. These are estimates, not exact counts."
- Confidence: high.

### N7. What the probabilities are (and aren't)

**N7.1 Shares of "what usually comes next", not confidence in truth.** Fan et al. phrase it as "the
probability of each word in the vocabulary being the likely next word" (N1.6). On calibration: OpenAI (2023),
*GPT-4 Technical Report*, arXiv:2303.08774 (v6, read): "Interestingly, the pre-trained model is highly
calibrated (its predicted confidence in an answer generally matches the probability of being correct).
However, after the post-training process, the calibration is reduced (Figure 8)." Figure 8 caption: "The
post-training hurts calibration significantly." (Measured on a subset of MMLU multiple-choice questions.)
- So even where probabilities track correctness, it's on a narrow test, and chat tuning can break it.
- Confidence: high.

**N7.2 Is temperature "the creativity knob"? A direct test.** Peeperkorn, M., Kouwenhoven, T., Brown, D., &
Jordanous, A. (2024). Is Temperature the Creativity Parameter of Large Language Models? ICCC'24 (per the
arXiv comment). arXiv:2405.00492. Abstract: "We find that temperature is weakly correlated with novelty, and
unsurprisingly, moderately correlated with incoherence, but there is no relationship with either cohesion or
typicality. However, the influence of temperature on creativity is far more nuanced and weak than suggested by
the "creativity parameter" claim; overall results suggest that the LLM generates slightly more novel outputs as
temperatures get higher."
- Scope: one narrative task, one model, one prompt.
- Confidence: high (abstract only).

---

## E. Toy 5.6 "Ask the Whole Litter": bagging and ensembles

### E1. Breiman: bagging

**E1.1 Citation.** Breiman, L. (1996). Bagging Predictors. *Machine Learning* 24(2): 123–140,
doi:10.1007/BF00058655 (Springer record: published August 1996; received 19 September 1994; accepted 2 January
1995). Free version read in full: Technical Report No. 421, Department of Statistics, UC Berkeley, September
1994, https://www.stat.berkeley.edu/~breiman/bagging.pdf . Page numbers below are the report's.
- Confidence: high.

**E1.2 Abstract (identical on Springer's page and in the report).** "Bagging predictors is a method for
generating multiple versions of a predictor and using these to get an aggregated predictor. The aggregation
averages over the versions when predicting a numerical outcome and does a plurality vote when predicting a
class. The multiple versions are formed by making bootstrap replicates of the learning set and using these as
new learning sets. Tests on real and simulated data sets using classification and regression trees and subset
selection in linear regression show that bagging can give substantial gains in accuracy. The vital element is
the instability of the prediction method. If perturbing the learning set can cause significant changes in the
predictor constructed, then bagging can improve accuracy."
- Confidence: high.

**E1.3 Where the name comes from, and "with replacement" (p. 2).** "We call this procedure "bootstrap
aggregating" and use the acronym bagging." (Bold on the letters **b**, **agg**, **ing** in the print.) Next:
"The {L(B)} form replicate data sets, each consisting of N cases, drawn at random, but with replacement, from
L. Each (yn, xn) may appear repeated times or not at all in any particular L(B)." ("but with replacement" is in
italics.)
- Confidence: high.

**E1.4 Stable vs. unstable, and when bagging hurts.**
- p. 2: "A critical factor in whether bagging will improve accuracy is the stability of the procedure for
  constructing φ. If changes in L, i.e. a replicate L, produces small changes in φ, then φB will be close to φ.
  Improvement will occur for unstable procedures where a small change in L can result in large changes in φ.
  Unstability was studied in Breiman [1994] where it was pointed out that neural nets, classification and
  regression trees, and subset selection in linear regression were unstable, while k-nearest neighbor methods
  were stable."
- p. 2: "The evidence, both experimental and theoretical, is that bagging can push a good but unstable
  procedure a significant step towards optimality. On the other hand, it can slightly degrade the performance
  of stable procedures."
- p. 10: "There is a cross-over point between instability and stability at which φB stops improving on φ(x, L)
  and does worse."
- p. 11 (classification): "Aggregating can therefore transform good predictors into nearly optimal ones. On
  the other hand, unlike the numerical y situation, poor predictors can be transformed into worse ones. The
  same behavior regarding stability holds. Bagging unstable classifiers usually improves them. Bagging stable
  classifiers is not a good idea."
- Sizes of the gains (p. 2): misclassification reductions "from 20% to 47%" for classification trees, and
  mean-squared-error reductions "from 22% to 46%" for regression trees.
- Confidence: high.

**E1.5 Why averaging helps for numbers (p. 10).** For the ideal aggregate φA (averaging over many fresh
learning sets): "Thus, φA has lower mean-squared prediction error than φ. How much lower depends on how
unequal the two sides of [E_L φ(x, L)]² ≤ E_L φ²(x, L) are. The effect of instability is clear. If φ(x, L) does
not change too much with replicate L the two sides will be nearly equal, and aggregation will not help. The
more highly variable the φ(x, L) are, the more improvement aggregation may produce. But φA always improves on
φ." Then the catch: "Now, the bagged estimate is not φA(x, P), but rather φB(x) = φA(x, P_L)", the bootstrap
stand-in.
- Confidence: high.

**E1.6 Left out of each bootstrap sample: about 37% (p. 17).** In the nearest-neighbour section: "Given N
possible outcomes of a trial (the N cases (yn, xn) in the learning set) and N trials, the probability that the
nth outcome is selected 0, 1, 2, … times is approximately Poisson distributed with λ = 1 for large N. The
probability that the nth outcome will occur at least once is 1 − (1/e) ≃ .632."
- And the explicit 37%: Breiman, L. (1996). Out-of-Bag Estimation. Technical report, UC Berkeley,
  https://www.stat.berkeley.edu/~breiman/OOBestimation.pdf (read). Abstract: "Each bootstrap sample leaves out
  about 37% of the examples. These left-out examples can be used to form accurate estimates of important
  quantities." Intro: "Roughly 37% of the examples in the training set T do not appear in a particular
  bootstrap training set TB." Same paper: "it is known that neural nets are also unstable, as are other
  well-known prediction methods. Other methods such as nearest neighbors, are stable." (The PDF prints no date;
  1996 is from its own citations of 1996 work and common citation.)
- Confidence: high (quotes); medium for the OOB report's exact date.

**E1.7 How many copies (§6.2, p. 16).** "In our experiments, 50 bootstrap replicates was used for
classification and 25 for regression. This does not mean that 50 or 25 were necessary or sufficient, but simply
that they seemed reasonable. My sense of it is that fewer are required when y is numerical and more are
required with an increasing number of classes." On the waveform data: "we are getting most of the improvement
using only 10 bootstrap replicates. More than 25 bootstrap replicates is love's labor lost."
- Nearest neighbour (§6.3, p. 17): "Cycles did not have to be expended to find that bagging nearest neighbors
  does not change things."
- Closing line (p. 17): "Bagging goes a ways toward making a silk purse out of a sow's ear, especially if the
  sow's ear is twitchy." (Good for a kitten voice.)
- Confidence: high.

**E1.8 Bagging mainly cuts variance.** Breiman, L. (April 1996). Bias, Variance, and Arcing Classifiers.
Technical Report 460, UC Berkeley, https://www.stat.berkeley.edu/~breiman/arcall96.pdf (read; later published
in *Annals of Statistics* 1998 as "Arcing classifiers", not checked). Abstract: "Unstable classifiers can have
universally low bias. Their problem is high variance. Combining multiple versions is a variance reducing
device. One of the most effective is bagging". Intro: "The main effect of both bagging and arcing is to reduce
variance." Also: "Unstable classifiers such as trees characteristically have high variance and low bias. Stable
classifers like linear discriminant analysis have low variance, but can have high bias."
- Confidence: high.

### E2. Efron: the bootstrap

**E2.1 Citation.** Efron, B. (1979). Bootstrap Methods: Another Look at the Jackknife. *Annals of Statistics*
7(1): 1–26, doi:10.1214/aos/1176344552. "THE 1977 RIETZ LECTURE". Project Euclid blocked my fetch; I read an
OCR'd JSTOR copy hosted for a University of Washington course:
https://sites.stat.washington.edu/courses/stat527/s13/readings/ann_stat1979.pdf
- Confidence: high for the quotes below (I fixed OCR typos such as "gven", "satisfactonly").

**E2.2 What the bootstrap is.**
- Abstract: "We discuss the following problem: given a random sample X = (X1, X2, ..., Xn) from an unknown
  probability distribution F, estimate the sampling distribution of some prespecified random variable R(X, F),
  on the basis of the observed data x. … A general method, called the "bootstrap," is introduced, and shown to
  work satisfactorily on a variety of estimation problems. The jackknife is shown to be a linear approximation
  method for the bootstrap."
- §2, p. 3: "1. Construct the sample probability distribution F̂, putting mass 1/n at each point x1, x2, ...,
  xn. 2. With F̂ fixed, draw a random sample of size n from F̂ … Call this the bootstrap sample". Then: "Notice
  that we are not getting a permutation distribution since the values of X* are selected with replacement from
  the set {x1, x2, ..., xn}. As a point of comparison, the ordinary jackknife can be thought of as drawing
  samples of size n − 1 without replacement."
- Confidence: high.

**E2.3 Efron on the name.**
- §1, p. 1: "This article attempts to explain the jackknife in terms of a more primitive method, named the
  "bootstrap" for reasons which will become obvious."
- Acknowledgments, p. 25: "I also wish to thank the many friends who suggested names more colorful than
  Bootstrap, including Swiss Army Knife, Meat Axe, Swan-Dive, Jack-Rabbit, and my personal favorite, the
  Shotgun, which, to paraphrase Tukey, "can blow the head off any problem if the statistician can stand the
  resulting mess.""
- He never spells out the "pull yourself up by your bootstraps" image in this paper; "for reasons which will
  become obvious" is as far as he goes.
- Confidence: high.

### E3. Ensembles of neural networks

**E3.1 Hansen & Salamon 1990.** Hansen, L. K., & Salamon, P. (1990). Neural Network Ensembles. *IEEE
Transactions on Pattern Analysis and Machine Intelligence* 12(10): 993–1001, doi:10.1109/34.58871 (Crossref
metadata checked). Read from the author-archive scan at DTU Orbit:
https://backend.orbit.dtu.dk/ws/files/3933859/imm4833.pdf (pp. 993 and 995 read).
- Abstract: "We propose several means for improving the performance and training of neural networks for
  classification. We use crossvalidation as a tool for optimizing network parameters and architecture. We show
  further that the remaining residual "generalization" error can be reduced by invoking ensembles of similar
  networks."
- The idea, p. 993: "We run not a single network but an ensemble of networks, each of which have been trained
  on the same database. The basic idea is to classify a given input pattern by obtaining a classification from
  each copy of the network and then using a consensus scheme to decide the collective classification by vote."
  They borrow it "from fault tolerant computing" (index term: "N-version programming").
- Independent errors, §V.A, p. 995: "It can be shown by induction for odd N (or separately for even N) that
  provided p < 1/2, (3) is monotonically decreasing in N. In other words, if each network can get the right
  answer more than half the time, and if network responses are independent, the more networks used, the less
  the likelihood of an error by a majority decision rule. In the limit of infinite N, the ensemble error rate
  goes to zero. The conclusion is of course reversed for p > 1/2."
- Confidence: high for the abstract and §V.A. Other sections not read.

**E3.2 Krogh & Vedelsby 1995: the ambiguity decomposition.** Krogh, A., & Vedelsby, J. (1995). Neural Network
Ensembles, Cross Validation, and Active Learning. *Advances in Neural Information Processing Systems 7* (NIPS
1994), pp. 231–238. https://proceedings.neurips.cc/paper/1994/hash/b8c37e33defde51cf91e1e03e51657da-Abstract.html
(PDF read).
- Abstract: "The ambiguity is defined as the variation of the output of ensemble members averaged over
  unlabeled data, so it quantifies the disagreement among the networks."
- p. 232: "A combination of the output of several networks (or other predictors) is only useful if they
  disagree on some inputs. Clearly, there is no more information to be gained from a million identical networks
  than there is from just one of them".
- p. 233, eq. (10): "E = Ē − Ā." "The first term on the right is the weighted average of the generalization
  errors of the individual networks (Ē = Σ_α w_α E^α), and the second is the weighted average of the
  ambiguities (Ā = Σ_α w_α A^α), which we refer to as the ensemble ambiguity." The ambiguity of member α at x
  is (V^α(x) − V̄(x))², its squared distance from the ensemble average.
- p. 233: "From this equation one can immediately see that the generalization error of the ensemble is always
  smaller than the (weighted) average of the ensemble errors, E < Ē." (Strictly, ≤; equal when all members
  agree. Their eq. 11 uses ≤.)
- p. 233: "From (10) it is obvious that increasing the ambiguity (while not increasing individual
  generalization errors) will improve the overall generalization. We want the networks to disagree!"
- Scope: squared error, regression (real-valued outputs). Not a statement about voting classifiers.
- Confidence: high.

**E3.3 Dietterich 2000: accurate and diverse.** Dietterich, T. G. (2000). Ensemble Methods in Machine
Learning. In *Multiple Classifier Systems (MCS 2000)*, LNCS 1857, pp. 1–15 (pages from common citation, not
checked), doi:10.1007/3-540-45014-9_1. Read the author's preprint:
https://web.engr.oregonstate.edu/~tgd/publications/mcs-ensembles.pdf
- "A necessary and sufficient condition for an ensemble of classifiers to be more accurate than any of its
  individual members is if the classifiers are accurate and diverse (Hansen & Salamon, 1990). An accurate
  classifier is one that has an error rate of better than random guessing on new x values. Two classifiers are
  diverse if they make different errors on new data points."
- Worked example: 21 hypotheses, each with error rate 0.3 and independent errors; "The area under the curve
  for 11 or more hypotheses being simultaneously wrong is 0.026, which is much less than the error rate of the
  individual hypotheses."
- "Of course, if the individual hypotheses make uncorrelated errors at rates exceeding 0.5, then the error rate
  of the voted ensemble will increase as a result of the voting. Hence, one key to successful ensemble methods
  is to construct individual classifiers with error rates below 0.5 whose errors are at least somewhat
  uncorrelated."
- "necessary and sufficient" is his phrasing in an informal intro; treat it as a rule of thumb, not a theorem.
- Confidence: high (preprint; I didn't compare with the LNCS print).

### E4. Galton's ox (history drawer)

**E4.1 Citation and setting.** Galton, F. (1907). Vox Populi. *Nature* 75(1949): 450–451, 7 March 1907,
doi:10.1038/075450a0. Read from the page scans at https://galton.org/essays/1900-1911/galton-1907-vox-populi.pdf
- "A weight-judging competition was carried on at the annual show of the West of England Fat Stock and Poultry
  Exhibition recently held at Plymouth. A fat ox having been selected, competitors bought stamped and numbered
  cards, for 6d. each, on which to inscribe their respective names, addresses, and estimates of what the ox
  would weigh after it had been slaughtered and "dressed." Those who guessed most successfully received
  prizes. About 800 tickets were issued, which were kindly lent me for examination after they had fulfilled
  their immediate purpose."
- "The judgments were unbiassed by passion and uninfluenced by oratory and the like. The sixpenny fee deterred
  practical joking, and the hope of a prize and the joy of competition prompted each competitor to do his
  best. The competitors included butchers and farmers, some of whom were highly expert in judging the weight of
  cattle; others were probably guided by such information as they might pick up, and by their own fancies."
- "After weeding thirteen cards out of the collection, as being defective or illegible, there remained 787 for
  discussion."
- Confidence: high.

**E4.2 The result he reported was the median.** "According to the democratic principle of "one vote one
value," the middlemost estimate expresses the vox populi, every other estimate being condemned as too low or
too high by a majority of the voters (for fuller explanation see "One Vote, One Value," NATURE, February 28,
p. 414). Now the middlemost estimate is 1207 lb., and the weight of the dressed ox proved to be 1198 lb.; so
the vox populi was in this case 9 lb., or 0·8 per cent. of the whole weight too high."
- Table caption: "Distribution of the estimates of the dressed weight of a particular living ox, made by 787
  different persons." Footnote: "m, the median or middlemost value, stands at 50°. The dressed weight proved to
  be 1198 lbs."
- His conclusion (p. 451): "It appears then, in this particular instance, that the vox populi is correct to
  within 1 per cent. of the real value". "This result is, I think, more creditable to the trustworthiness of a
  democratic judgment than might have been expected."
- Confidence: high.

**E4.3 Where the mean (1197 lb) comes from.** Galton, F. (1907). [Reply in] "The Ballot-Box," Letters to the
Editor, *Nature* 75(1952): 509–510, 28 March 1907. Read from https://galton.org/essays/1900-1911/galton-1907-ballot-box.pdf
- Galton replying to Hooker: "Secondly, Mr. Hooker's approximate calculation from my scanty list of figures, of
  what the mean would be of all the figures, proves to be singularly correct; he makes it 1196 lb. (which is the
  mean of the deviates at 5°, 15°, … 95°), whereas it should have been 1197 lb."
- So: R. H. Hooker estimated the mean as 1196 lb from Galton's percentile table, in "Mean or median," *Nature*
  75: 487–488 (21 March 1907) (citation and his quote via Wallis 2014; I didn't read Hooker's letter). Galton
  himself gave the full-data mean, **1197 lb**, a week later. Karl Pearson later recomputed "mean 1197" (1924,
  per Wallis).
- Same letters page, a reader pushes back on "vox populi": F. H. Perry-Coste (Polperro, Cornwall, 21 March)
  argues that "the great majority, I should suspect—are butchers, farmers, or men otherwise occupied with
  cattle" and that "we have to deal with, not a vox populi, but a vox expertorum." Galton replies that he
  "inferred that many non-experts were among the competitors" because "they were too numerous (about 800) to be
  mostly experts", and "I have no facts whereby to test the truth of my inference."
- Confidence: high for Galton's and Perry-Coste's words; medium for Hooker's (secondary).

**E4.4 A later recheck changes the numbers again.** Wallis, K. F. (2014). Revisiting Francis Galton's
Forecasting Competition. *Statistical Science* 29(3): 420–424, doi:10.1214/14-STS468. arXiv:1410.3989 (read).
From Galton's papers at UCL: "with respect to the median entry, among 787 observations this is the 394th in the
ranked list, which is 1208 pounds. Second, the outcome, that is, the dressed weight of the ox, was reported in
a letter from the organiser of the competition as 10 cwt, 2 qt and 21 lbs, that is, 1197 pounds". Abstract:
"forecast combination, with the mean forecast here exactly coinciding with the outcome". On the popular
retelling: "Surowiecki focusses on this mean estimate, reported in Galton's reply, as representative of "the
collective wisdom of the Plymouth crowd" (Surowiecki, 2004, page xiii)."
- So by the archive, the median was 11 lb high and the mean was dead on; by what Galton printed, the median was
  9 lb high and the mean 1 lb low.
- Confidence: high (Wallis read; I didn't see the UCL archive).

### E5. Condorcet's jury theorem

**E5.1 Statement with its assumptions.** Dietrich, F., & Spiekermann, K. (2021). Jury Theorems. *Stanford
Encyclopedia of Philosophy*, first published 17 Nov 2021. https://plato.stanford.edu/entries/jury-theorems/
(read). §2.1: "Condorcet's theorem assumes that correctness is independent across individuals and has (the
same) probability greater [than] ½ for each individual." Formally: "Unconditional Independence (UI). The
individual correctness events R1, R2, … are (unconditionally) independent. Unconditional Competence (UC). The
(unconditional) individual correctness probability P(Ri)—the general competence—exceeds ½ and is the same for
all individuals i. Condorcet's Jury Theorem: Assuming UI and UC, the probability of majority correctness,
P(Maj_n), increases in (odd) group size n and converges to 1." ("greater ½" is a typo on the page.)
- The intuition they give: "UI and UC imply that the individual judgments behave like independent tosses of
  the same coin biased towards the truth."
- The trap (§2.2): "A tempting mistake is to believe that votes are probabilistically independent as soon as
  they are causally independent, i.e., do not affect one another." Shared evidence and shared causes break
  independence even with secret ballots.
- Source work: Condorcet (1785), *Essai sur l'application de l'analyse à la probabilité des décisions rendues à
  la pluralité des voix*. Not read.
- Confidence: high (SEP); the 1785 original unread.

---

## Commonly misstated

### Toy 4.8 (batch normalization)

1. **"BN works by reducing internal covariate shift."** That was the inventors' motivation (B1.2–B1.3), not a
   settled mechanism. Santurkar et al. put shift back in on purpose and BN still worked (B2.2), and found BN
   may not reduce ICS at all by one measure (B2.3). Bjorck et al. credit larger learning rates (B3.3). Rahimi's
   talk asked for the evidence (B2.6). Say "originally explained as…; still debated".
2. **"BN makes activations Gaussian / normal."** It sets each unit's mean to 0 and variance to 1 over the batch,
   then rescales with γ, β (B1.3–B1.6). The shape is untouched. The paper's "more Gaussian" phrase describes
   the input before BN (B1.9).
3. **"γ and β are fixed constants" or "BN always forces mean 0, variance 1."** They're learned per unit and
   can undo the normalization entirely (B1.6). Defaults start at γ = 1, β = 0 (B4.1, B4.2).
4. **"BN uses the batch at test time."** In eval/inference mode it uses stored population or running
   statistics (B1.8, B4.1, B4.2). Exceptions: PyTorch with `track_running_stats=False`, or forgetting
   `model.eval()`, which is a classic bug (B4.1).
5. **"BN goes after the activation" (or "before", stated as a rule).** The paper put it before the nonlinearity
   and explained why (B1.9). Practice varies; I found no primary source that settles which is better in
   general (see Low list).
6. **"BN gave 14× faster training."** 14× fewer steps was BN-x5, which bundled BN with a 5× learning rate and
   six other changes; BN alone was a bit over 2× (B1.11).
7. **"The variance uses n − 1."** During training, the batch variance divides by m (B1.5); the m/(m−1)
   correction is for the stored inference estimate (B1.8, B4.1).
8. **"Momentum 0.99 vs 0.1 means Keras updates faster."** Opposite conventions: Keras momentum is the share
   kept, PyTorch momentum is the share replaced (B4.2).

### Toy 12.3 (next word)

1. **"Temperature makes the model more creative / smarter."** Temperature only reshapes the same
   probabilities. Lower is more repetitive and focused; higher is more varied and more error-prone (N1.5,
   N2.2). A direct test found only a weak link to novelty and a moderate link to incoherence (N7.2). It adds
   no knowledge.
2. **"Temperature 0 is always deterministic."** In theory greedy decoding is deterministic; in practice hosted
   and self-hosted LLMs vary run to run, mainly because server batch size changes the arithmetic (N4.1).
   OpenAI: "Determinism is not guaranteed" (N4.2). Also, t = 0 is a convention meaning greedy, since you can't
   divide by zero (N4.4).
3. **"Top-p keeps the top p% of words."** It keeps the smallest set of top words whose probabilities add up to
   at least p (N1.3). That might be 1 word or 1,000 (N1.3). OpenAI's own wording is "top 10% probability mass",
   not 10% of words (N4.2).
4. **"The probabilities are the model's confidence that the word is correct."** They're the model's shares for
   what tends to come next in text like its training data (N7.1). Calibration to correctness holds only in
   narrow tests and can be damaged by chat tuning (N7.1).
5. **"The model predicts the next word."** It predicts the next token, often a piece of a word (N6.1–N6.2).
   "Word" is a fine simplification for a toy if we say so once.
6. **"Top-k sampling was invented by Fan et al. 2018" / "nucleus sampling is top-k with a big k."** Fan et al.
   is an early, widely cited use with k = 10 (N1.6). Nucleus differs in kind: the cut moves with the shape of
   the distribution (N1.3–N1.4).
7. **"Temperature is applied after top-p."** In Hugging Face it's applied first, so temperature changes the
   nucleus (N5.1). Other engines may differ.
8. **"Picking the most likely word every time gives the best text."** Holtzman et al.: maximization leads to
   "bland, incoherent, or … repetitive loops" (N1.1). Karpathy's near-zero-temperature loop shows it (N2.2).

### Toy 5.6 (bagging and ensembles)

1. **"Ensembles always help."** Bagging helps unstable, high-variance learners (trees, neural nets) and can
   slightly hurt stable ones such as k-nearest neighbours (E1.4, E1.6). For voting, members worse than chance
   make the ensemble worse (E3.1, E3.3; Breiman: "poor predictors can be transformed into worse ones", E1.4).
2. **"Bagging reduces bias."** Its main effect is reducing variance (E1.5, E1.8).
3. **"Bootstrap = sampling without replacement."** Bootstrap draws with replacement, same size as the original
   (E1.3, E2.2). Drawing smaller samples without replacement is subsampling (Aggarwal's §5.5.1 title pairs the
   two, A1.1); Efron contrasts the jackknife as "without replacement" (E2.2).
4. **"Each model sees a random two-thirds of the data."** Each sees N draws covering about 63.2% of distinct
   cases, some repeated; about 37% are left out (E1.6). "Two-thirds" is a rough rounding.
5. **"The crowd is always wise."** Needs better-than-chance members and errors that aren't all the same:
   Condorcet's two assumptions (E5.1), Hansen & Salamon's p < ½ and independence (E3.1), Dietterich's
   "accurate and diverse" (E3.3), Krogh & Vedelsby's "We want the networks to disagree!" (E3.2). Copies of one
   model add nothing (E3.2).
6. **"Galton's crowd averaged 1197 lb, almost exactly the true weight, and Galton celebrated the average."**
   Galton reported the median (1207 lb vs 1198 lb, 9 lb high) as the vox populi (E4.2). The mean came out only
   after R. H. Hooker estimated 1196 lb; Galton then gave 1197 lb in a letter, without remarking that it beat
   the median (E4.3, E4.4). By the archive, the true weight was 1197 lb and the median 1208 lb (E4.4).
7. **"Galton's guessers were ordinary people."** Galton's own text says the crowd "included butchers and
   farmers, some of whom were highly expert", and a reader called it "vox expertorum" (E4.1, E4.3).
8. **"About 800 people guessed."** About 800 tickets were sold; 787 were usable (E4.1).
9. **"Bagging uses hundreds of models."** Breiman used 50 (classification) and 25 (regression), and found most
   of the gain by 10 (E1.7).

---

## Could not verify (low / unverified)

- **Aggarwal's chapter text.** Only titles and pages (A1.1). Whether §4.8, §5.5.1–5.5.3 or §12.2.6 discuss
  internal covariate shift, temperature, top-k/top-p or the 37% figure is unread.
- **Rahimi's talk as delivered.** I quote the published prepared text (B2.6), not the video.
- **BN placement in current practice.** No primary source found that settles before- vs after-activation in
  general; the original paper's choice is the only firm fact (B1.9).
- **Anthropic docs' "not be fully deterministic" line.** Seen only in secondary quotes (N4.3).
- **Earliest neural-text use of "temperature".** Not found. Graves 2013 used an equivalent "probability bias"
  for handwriting (N2.1); Karpathy 2015 is the earliest text example I read (N2.2); Holtzman cites Ficler &
  Goldberg 2017 among applications (unread).
- **Other inference engines' order of temperature vs top-k/top-p** (vLLM, llama.cpp, hosted APIs). Only Hugging
  Face checked (N5.1).
- **Hooker's letter** (*Nature* 75: 487–488, 21 March 1907) and **Pearson's 1924 recomputation**: via Wallis
  2014 only (E4.3).
- **Galton's UCL archive** (1208 lb median, 1197 lb true weight): via Wallis only (E4.4).
- **Surowiecki's wording** ("the crowd's judgment was essentially perfect"): via Wallis only.
- **Condorcet 1785 original:** not read; SEP statement used (E5.1).
- **Efron 1979 on Project Euclid:** blocked; OCR'd JSTOR copy used (E2.1).
- **Hansen & Salamon** beyond pp. 993 and 995; **Dietterich** LNCS print vs preprint.
- **Breiman OOB report date** (1996): not printed on the PDF (E1.6).
- **Sennrich et al. venue** (ACL 2016): from common citation (N6.1).
