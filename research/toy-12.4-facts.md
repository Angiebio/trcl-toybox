# Toy 12.4 facts packet: "Fool the Reader"

*v1.0 · 24 Dec 2026 · Flame Johnson (fact desk). This file holds sources, not copy. Every fact below was
checked against the source named, on 24 Dec 2026, unless its confidence line says otherwise.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
collected at the end; not for the pages.

**Reading notes.** arXiv PDFs were downloaded and read as text (pdftotext). Where the text layer drops
symbols (ε, η, ∇, τ, θ, ∞) or jumbles tables, I checked the rendered page image: Szegedy et al. Tables 1, 2
and 4 and Figure 7 (pp. 7–8); Goodfellow et al. Figure 1 and the FGSM formula (p. 3); Papernot et al.
Fig. 11 and §V-C (pp. 10, 13); Biggio & Roli p. 8 (Figure 7 and the "parallel discovery" passage). Formulas
below are typed from the page image. "[sic]" marks typos that are in the source. Line-break hyphens in
the PDFs are dropped silently.

**Already verified, not redone (cite these packets).** `toy-1.9-facts.md` header: UCI optdigits is 32×32
bitmaps counted in 4×4 blocks into an **8×8 grid of integers 0..16**; 3,823 training and 1,797 test images.
`toy-1.4-1.5-1.6-facts.md` F4: softmax outputs are shares that add to 1, not calibrated chances; modern
networks are overconfident (Guo et al. 2017).

**Corrections to the brief (details in the facts cited).**
1. The registry is **right**: §12.4 is "Adversarial Deep Learning" (p. 463), and §12.5 is "Generative
   Adversarial Networks (GANs)" (p. 467). Chapter 12's own text says "Adversarial learning is presented in
   section 12.4." (A1, A2.)
2. Biggio et al. 2013's MNIST demo attacked a **linear-kernel SVM** (a "3" pushed toward "7"), not a
   neural network. Their neural network (an MLP) was attacked in the PDF-malware experiment, where it was
   the *hardest* model to evade with plain gradient descent. Biggio & Roli's 2018 retelling says the 2013
   paper showed "the first 'adversarial examples' on MNIST handwritten digit data against nonlinear
   learning algorithms", which does not match the 2013 text as posted (H4, H5).
3. Szegedy et al.'s **abstract** says "hardly perceptible", not "imperceptible". "Imperceptible" is in
   their introduction (S2).
4. In the panda figure, the middle (noise) image is labeled **"nematode", 8.2%**. The noise alone is not
   called a gibbon (G3).
5. FGSM is an **L∞ (max-norm) attack**: it nudges *every* input by ±ε. The toy's own game ("as few squares
   as possible") is an **L0** game. The gradient-guided few-pixel method is Papernot et al.'s saliency-map
   attack (G2, P1, P4, T3).
6. Su et al.'s ImageNet figure is **16.04% of 105 images**, one model (AlexNet), non-targeted, at 22.91%
   average confidence (P3).
7. Eykholt et al.'s 100% / 84.8% were against **road-sign classifiers the authors trained themselves**, in
   a white-box setting, with images cropped by hand; not against any car's system (W2).

---

## 1. The textbook pointer (Aggarwal, 2nd ed.)

**A1. Chapter 12 contents, every section, titles as printed, start pages.** Source: Springer's free
front-matter PDF, https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (read 24 Dec 2026).
Chapter 12, "Advanced Topics in Deep Learning", pp. 435–485, DOI
[10.1007/978-3-031-29642-0_12](https://doi.org/10.1007/978-3-031-29642-0_12).

| Section | Title as printed | Starts p. |
|---|---|---|
| 12.1 | Introduction | 435 |
| 12.2 | Attention Mechanisms | 436 |
| 12.2.1 | Recurrent Models of Visual Attention | 437 |
| 12.2.2 | Attention Mechanisms for Image Captioning | 439 |
| 12.2.3 | Soft Image Attention with Spatial Transformer | 440 |
| 12.2.4 | Attention Mechanisms for Machine Translation | 442 |
| 12.2.5 | Transformer Networks | 446 |
| 12.2.5.1 | How Self Attention Helps | 446 |
| 12.2.5.2 | The Self-Attention Module | 447 |
| 12.2.5.3 | Incorporating Positional Information | 449 |
| 12.2.5.4 | The Sequence-to-Sequence Transformer | 450 |
| 12.2.5.5 | Multihead Attention | 450 |
| 12.2.6 | Transformer-Based Pre-trained Language Models | 451 |
| 12.2.6.1 | GPT-n | 452 |
| 12.2.6.2 | BERT | 454 |
| 12.2.6.3 | T5 | 455 |
| 12.2.7 | Vision Transformer (ViT) | 457 |
| 12.2.8 | Attention Mechanisms in Graphs | 458 |
| 12.3 | Neural Turing Machines | 459 |
| **12.4** | **Adversarial Deep Learning** | **463** |
| **12.5** | **Generative Adversarial Networks (GANs)** | **467** |
| 12.5.1 | Training a Generative Adversarial Network | 468 |
| 12.5.2 | Comparison with Variational Autoencoder | 470 |
| 12.5.3 | Using GANs for Generating Image Data | 470 |
| 12.5.4 | Conditional Generative Adversarial Networks | 471 |
| 12.6 | Competitive Learning | 476 |
| 12.6.1 | Vector Quantization | 477 |
| 12.6.2 | Kohonen Self-Organizing Map | 478 |
| 12.7 | Limitations of Neural Networks | 480 |
| 12.7.1 | An Aspirational Goal: Few Shot Learning | 481 |
| 12.7.2 | An Aspirational Goal: Energy-Efficient Learning | 482 |
| 12.8 | Summary | 483 |
| 12.9 | Bibliographic Notes and Software Resources | 483 |
| 12.10 | Exercises | 485 |

- §12.4 has **no subsections** and runs pp. 463–466 (§12.5 starts on 467).
- Nowhere else in the 2nd-ed contents does "adversarial" appear except GANs: §5.10.4.3 "Relationship
  with Generative Adversarial Networks" (p. 208). No Ch. 4 or Ch. 5 section is about adversarial examples.
- **Verdict:** registry §12.4 → "Adversarial Deep Learning", p. 463, is correct. Registry §12.5 (GAN toy)
  → p. 467, correct. Adversarial examples are *not* a subsection of the GAN section.
- Confidence: high for titles and pages. I read the contents, not the body of §12.4 (paywalled), so what
  §12.4 covers (FGSM? the panda? defenses?) is unchecked. Point to the section; don't claim its contents.

**A2. The chapter's own words** (Springer's free chapter preview,
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_12, pp. 435–436):
- "Chapter Organization … Neural Turing machines are introduced in section 12.3. Adversarial learning is
  presented in section 12.4. Generative adversarial networks are discussed in section 12.5."
- The preface (front matter): "Chapter 12 contains expanded discussions on attention mechanisms for graphs
  and computer vision, transformers, pre-trained language models, and adversarial learning."
- Curiosity: the chapter introduction's numbered list of topics (attention, memory networks, GANs) does
  not list adversarial examples; only the "Chapter Organization" paragraph points to §12.4.
- Confidence: high.

**A3. New in the 2nd edition.** The 1st edition's contents (2018, front matter
https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1) have Chapter 10 "Advanced Topics in Deep
Learning" with "10.4 Generative Adversarial Networks (GANs)" (p. 438) and **no** "Adversarial Deep
Learning" section. Anyone citing a 1st-ed copy won't find §12.4. Confidence: high (contents only; the
1st-ed body may mention adversarial examples somewhere, unchecked).

---

## 2. Szegedy et al. 2014, "Intriguing properties of neural networks"

**S1. Citation and the name.** Szegedy, C., Zaremba, W., Sutskever, I., Bruna, J., Erhan, D., Goodfellow,
I., & Fergus, R. (2014). Intriguing properties of neural networks. *ICLR 2014*. arXiv
[1312.6199](https://arxiv.org/abs/1312.6199) (v1 21 Dec 2013; v4 19 Feb 2014, quoted here). Venue as cited
by Goodfellow et al. 2015: "ICLR, abs/1312.6199, 2014b."
- They coined the term: "These perturbations are found by optimizing the input to maximize the prediction
  error. We term the so perturbed examples "adversarial examples"." (p. 2)
- Confidence: high.

**S2. The abstract's sentence (exact).** "We can cause the network to misclassify an image by applying a
certain hardly perceptible perturbation, which is found by maximizing the network's prediction error. In
addition, the specific nature of these perturbations is not a random artifact of learning: the same
perturbation can cause a different network, that was trained on a different subset of the dataset, to
misclassify the same input."
- Introduction (p. 2): "we find that applying an imperceptible non-random perturbation to a test image, it
  is possible to arbitrarily change the network's prediction (see figure 5)."
- Confidence: high.

**S3. Transfer across models and training sets.**
- Intro (p. 2): "if we use one neural net to generate a set of adversarial examples, we find that these
  examples are still statistically hard for another neural network even when it was trained with different
  hyperparameters or, most surprisingly, when it was trained on a different set of examples."
- After the disjoint-training-set experiment (MNIST split into two halves of 30,000, p. 8): "The intriguing
  conclusion is that the adversarial examples remain hard for models trained even on a disjoint training
  set, although their effectiveness decreases considerably."
- The numbers behind "decreases considerably" (Table 4, checked on the page image): examples made for one
  100-100-10 net fooled the same net 100%, a different-size net trained on the same half 26.2%, and the
  same architecture trained on the *other* half 5.9% (Gaussian noise of the same size: 2.2–2.6%). Magnified
  to stddev 0.1, those became 100%, 98% and 43%.
- Confidence: high.

**S4. What they ran on MNIST, and how big the changes were.** Method: box-constrained L-BFGS searching for
the smallest change (L2) that gives a chosen wrong label: "Informally, x + r is the closest image to x
classified as l by f." (§4.1). MNIST models were **non-convolutional**: "For MNIST, we do not have results
for convolutional models yet" (p. 6).
- Size measure (p. 6–7): "The last column measures the minimum average pixel level distortion necessary to
  reach 0% accuracy on the training set. The distortion is measure by [√(Σ(x′ᵢ − xᵢ)²/n)] between the
  original x and distorted x′ images, where n = 784 is the number of image pixels. The pixel intensities
  are scaled to be in the range [0, 1]." [sic, "measure by"]
- Table 1 (page image): average minimum distortion 0.058 to 0.14 across six MNIST models (e.g., 200-200-10
  sigmoid net 0.065; linear softmax with λ = 10⁻⁴: 0.062).
- For comparison, AlexNet on ImageNet (Figure 5 caption): "Average distortion based on 64 examples is
  0.006508." (Roughly ten times smaller than on MNIST; the caption does not restate the formula, so treat
  the comparison as indicative.)
- How the MNIST ones looked, in their words: "for each sample, we have always managed to generate very
  close, visually hard to distinguish, adversarial examples" (property 1, §4.2). Figure 7 caption: "Note
  that while the randomly distorted examples are hardly readable, still they are classified correctly in
  half of the cases, while the adversarial examples are never classified correctly."
- Confidence: high.

**S5. Linear models were in the study.** "The first three models are linear classifiers that work on the
pixel level with various weight decay parameters λ." One was trained with λ = 1 "in order to test whether
it is still possible to generate adversarial examples in this extreme setting as well." (p. 6) All six
MNIST models reached 0% accuracy on their own adversarial examples. Confidence: high.

---

## 3. Goodfellow, Shlens & Szegedy 2015, "Explaining and Harnessing Adversarial Examples"

**G1. Citation.** Goodfellow, I. J., Shlens, J., & Szegedy, C. (2015). Explaining and harnessing
adversarial examples. *ICLR 2015*. arXiv [1412.6572](https://arxiv.org/abs/1412.6572) (v1 20 Dec 2014;
v3 20 Mar 2015, "Published as a conference paper at ICLR 2015", quoted here).
- Abstract: "Several machine learning models, including neural networks, consistently misclassify
  adversarial examples—inputs formed by applying small but intentionally worst-case perturbations to
  examples from the dataset, such that the perturbed input results in the model outputting an incorrect
  answer with high confidence."
- Confidence: high.

**G2. The fast gradient sign method (formula from the page image, p. 3).** "We can linearize the cost
function around the current value of θ, obtaining an optimal max-norm constrained pertubation of
η = ε sign(∇ₓJ(θ, x, y)). We refer to this as the "fast gradient sign method" of generating adversarial
examples. Note that the required gradient can be computed efficiently using backpropagation." [sic,
"pertubation"]
- It is **one step and a linear approximation**, not a search for the smallest change. It is exact only for
  logistic regression: "Perhaps the simplest possible model we can consider is logistic regression. In this
  case, the fast gradient sign method is exact." Figure 2 caption: "(where it is not an approximation, but
  truly the most damaging adversarial example in the max norm box)".
- Madry et al. 2018 (D1) describe it the same way: "One can interpret this attack as a simple one-step
  scheme for maximizing the inner part of the saddle point formulation."
- It bounds the *largest* change to any one input (max-norm, L∞), so it moves every input whose gradient
  isn't zero. Contrast Szegedy et al.'s L-BFGS, which seeks the closest misclassified image (S4).
- Confidence: high.

**G3. The panda (exact numbers, checked on the page image).** Figure 1: x, "panda", **57.7% confidence**;
plus **.007** × sign(∇ₓJ(θ, x, y)), labeled **"nematode", 8.2% confidence**; equals x + ε sign(∇ₓJ(θ, x, y)),
**"gibbon", 99.3 % confidence**. Caption: "A demonstration of fast adversarial example generation applied
to GoogLeNet (Szegedy et al., 2014a) on ImageNet. By adding an imperceptibly small vector whose elements are
equal to the sign of the elements of the gradient of the cost function with respect to the input, we can
change GoogLeNet's classification of the image. Here our ε of .007 corresponds to the magnitude of the
smallest bit of an 8 bit image encoding after GoogLeNet's conversion to real numbers."
- Note the clean panda was only 57.7%, so the model was far from sure even before the attack.
- Confidence: high.

**G4. The linearity explanation.**
- Abstract: "We argue instead that the primary cause of neural networks' vulnerability to adversarial
  perturbation is their linear nature."
- §3: "If w has n dimensions and the average magnitude of an element of the weight vector is m, then the
  activation will grow by εmn. Since ||η||∞ does not grow with the dimensionality of the problem but the
  change in activation caused by perturbation by η can grow linearly with n, then for high dimensional
  problems, we can make many infinitesimal changes to the input that add up to one large change to the
  output." And: "This explanation shows that a simple linear model can have adversarial examples if its
  input has sufficient dimensionality."
- §4: "LSTMs …, ReLUs …, and maxout networks … are all intentionally designed to behave in very linear ways,
  so that they are easier to optimize."
- Summary (§10): "Models that are easy to optimize are easy to perturb."
- Confidence: high. (Later work disputes linearity as the *whole* story; e.g., Su et al. P3 and Ilyas et
  al. D4. Present it as Goodfellow et al.'s explanation, not settled fact.)

**G5. Their MNIST results (exact).** "We find that using ε = .25, we cause a shallow softmax classifier to
have an error rate of 99.9% with an average confidence of 79.3% on the MNIST (?) test set¹. In the same
setting, a maxout network misclassifies 89.4% of our adversarial examples with an average confidence of
97.6%."
- The "(?)" is a broken citation in arXiv v3 (visible on the page image). Don't copy it.
- Footnote 1 (why ε = .25 is fair on MNIST): "This is using MNIST pixel values in the interval [0, 1]. MNIST
  data does contain values other than 0 or 1, but the images are essentially binary. Each pixel roughly
  encodes "ink" or "no ink". This justifies expecting the classifier to be able to handle perturbations
  within a range of width 0.5, and indeed human observers can read such images without difficulty."
- Logistic regression, 3 vs 7 (Fig. 2): 1.6% error clean; "The logistic regression model has an error rate
  of 99% on these examples" at ε = .25.
- Adversarial training of the maxout net: "With adversarial training, the error rate fell to 17.9%."
- Confidence: high.

**G6. High confidence on wrong answers, and a model that isn't fooled confidently.**
- "RBF networks are naturally immune to adversarial examples, in the sense that they have low confidence
  when they are fooled. A shallow RBF network with no hidden layers gets an error rate of 55.4% on MNIST
  using adversarial examples generated with the fast gradient sign method and ε = .25. However, its
  confidence on mistaken examples is only 1.2%."
- Closing paragraph: "their linear responses are overly confident at points that do not occur in the data
  distribution, and these confident predictions are often highly incorrect."
- Confidence: high.

---

## 4. Few-pixel attacks and how "small" is measured

**P1. Papernot et al. 2016, the saliency-map attack (JSMA).** Papernot, N., McDaniel, P., Jha, S.,
Fredrikson, M., Celik, Z. B., & Swami, A. (2016). The limitations of deep learning in adversarial settings.
*IEEE EuroS&P 2016*, pp. 372–387. DOI [10.1109/EuroSP.2016.36](https://doi.org/10.1109/EuroSP.2016.36);
arXiv [1511.07528](https://arxiv.org/abs/1511.07528) (v1).
- Abstract: "we show that our algorithms can reliably produce samples correctly classified by human subjects
  but misclassified in specific targets by a DNN with a 97% adversarial success rate while only modifying on
  average 4.02% of the input features per sample."
- §V (symbols checked on the page image): "On average, the success rate is τ = 97.10%, the average
  distortion of all adversarial samples is 4.44%, and the average distortion of successful adversarial
  samples is ε = 4.02%. This means that the average number of pixels modified to craft a successful
  adversarial sample is 32 out of 784 pixels."
- Setup: LeNet-style convnet on MNIST (28×28), 270,000 targeted attempts (every digit to each of the 9
  other digits), max distortion 14.5%. The attack picks **pairs** of pixels from a saliency map built from
  the network's derivatives and sets them to full ink: "because features are normalized between 0 and 1, if
  we introduce a variation of θ = +1, we always set pixels to their maximum value 1."
- Fewer pixels, not invisible ones: the changed pixels go fully white. Their human study (P2) is what backs
  "still readable".
- Confidence: high.

**P2. Papernot et al.'s human study (Mechanical Turk, 349 participants; page image p. 13).** "The
experiments showed that below a threshold (ε = 14.29% distortion), participants were able to identify
samples as digits (95%) and correctly classify them (90%) only slightly less accurately than the unaltered
samples. The classification rate dropped dramatically (71%) at distortion rates above the threshold."
Baseline on unaltered digits: 97.4% identified as digits, 95.3% classified correctly. Confidence: high.

**P3. Su, Vargas & Sakurai 2019, the one-pixel attack.** Su, J., Vargas, D. V., & Sakurai, K. (2019).
One pixel attack for fooling deep neural networks. *IEEE Transactions on Evolutionary Computation* 23(5),
828–841. DOI [10.1109/TEVC.2019.2890858](https://doi.org/10.1109/TEVC.2019.2890858); arXiv
[1710.08864](https://arxiv.org/abs/1710.08864) (v7, quoted).
- Abstract: "The results show that 67.97% of the natural images in Kaggle CIFAR-10 test dataset and 16.04%
  of the ImageNet (ILSVRC 2012) test images can be perturbed to at least one target class by modifying just
  one pixel with 74.03% and 22.91% confidence on average."
- Datasets and scope: CIFAR-10 images are 32×32; 500 random images per network (AllConv, NiN, VGG16). The
  ImageNet test was "over the BVLC AlexNet using 105 images from ILSVRC 2012 test set selected randomly",
  non-targeted, resized to 227×227. Black-box: differential evolution uses only the output probabilities.
- On the **original** CIFAR-10 test set (cleaner images, only correctly classified ones used), non-targeted
  success fell to "22.60%, 35.20% and 31.40%" for the three networks.
- They note the ImageNet confidence is low: "the confidence of 22.91% is relatively low but tell us that the
  other remaining 999 classes are even lower to an almost uniform soft label distribution." [sic, "tell"]
- Confidence: high for the arXiv v7 numbers. The arXiv page says the official version is the IEEE TEC one;
  I did not read the IEEE copy (paywalled), so wording there may differ.

**P4. Carlini & Wagner 2017, the three distances.** Carlini, N., & Wagner, D. (2017). Towards evaluating the
robustness of neural networks. *IEEE S&P 2017*, pp. 39–57. DOI
[10.1109/SP.2017.49](https://doi.org/10.1109/SP.2017.49); arXiv [1608.04644](https://arxiv.org/abs/1608.04644).
- One line each (§II-D): "L0 distance measures the number of coordinates i such that xᵢ ≠ x′ᵢ. Thus, the L0
  distance corresponds to the number of pixels that have been altered in an image." "L2 distance measures the
  standard Euclidean (root-mean-square) distance between x and x′. The L2 distance can remain small when there
  are many small changes to many pixels." "L∞ distance measures the maximum change to any of the
  coordinates." And: "No distance metric is a perfect measure of human perceptual similarity".
- Map to the toy: the learner plays **L0** (count of squares changed); FGSM is **L∞**; Szegedy's L-BFGS is
  **L2**.
- Confidence: high.

---

## 5. Earlier history (Rummage drawer candidates)

**H1. Dalvi et al. 2004, "Adversarial Classification."** Dalvi, N., Domingos, P., Mausam, Sanghai, S., &
Verma, D. (2004). *KDD '04*, pp. 99–108. DOI [10.1145/1014052.1014066](https://doi.org/10.1145/1014052.1014066).
Read from the author-hosted copy, https://homes.cs.washington.edu/~pedrod/papers/kdd04.pdf.
- Intro: "spammers soon learned to fool them by inserting "non-spam" words into emails, breaking up "spam"
  ones with spurious punctuation, etc. Once spam filters were modified to detect these tricks, spammers
  started using new ones".
- What they did: treat classification "as a game between the classifier and the adversary" against a
  **naive Bayes** spam filter (Ling-Spam and Email-Data corpora); the adversary was allowed 20 word
  additions or synonym swaps. Synonym scenario: "a spammer attempting to sell a product would like to send
  emails claiming it to be cheap, but without the use of words like "free," "sale", etc."
- Confidence: high.

**H2. Lowd & Meek 2005, "Adversarial Learning."** *KDD '05*, pp. 641–647. DOI
[10.1145/1081870.1081950](https://doi.org/10.1145/1081870.1081950). Author copy
https://ix.cs.uoregon.edu/~lowd/kdd05lowd.pdf. Abstract: "we introduce the adversarial classifier reverse
engineering (ACRE) learning problem, the task of learning sufficient information about a classifier to
construct adversarial attacks. We present efficient algorithms for reverse engineering linear classifiers
with either continuous or Boolean features". (Note it says Dalvi et al. assumed the attacker has "perfect
knowledge of the classifier"; ACRE drops that.) Confidence: high.

**H3. Lowd & Meek 2005, "Good Word Attacks on Statistical Spam Filters"** (*CEAS 2005*, 2nd Conference on
Email and Anti-Spam; no DOI). Author copy https://ix.cs.uoregon.edu/~lowd/ceas05lowd.pdf.
- **The concrete spam example, primary-sourced:** "For example, as statistical spam filters began to learn
  that words like "Viagra" mostly occurr in spam, spammers began to obfuscate them with spaces and
  punctuation, such as "vi@gra." Analogously, as spam filters learned which words occur mostly in legitimate
  email, spammers learned to add those words to their messages." [sic, "occurr"]
- Abstract numbers: "We find that in passive attacks without any filter feedback, an attacker can get 50% of
  currently blocked spam past either filter by adding 150 words or fewer. In active attacks allowing test
  queries to the target filter, 30 words will get half of blocked spam past either filter." (Filters: naive
  Bayes and maximum entropy.)
- Confidence: high.

**H4. Biggio et al. 2013, "Evasion Attacks against Machine Learning at Test Time."** Biggio, B., Corona, I.,
Maiorca, D., Nelson, B., Šrndić, N., Laskov, P., Giacinto, G., & Roli, F. (2013). *ECML PKDD 2013*, Part
III, LNCS 8190, pp. 387–402. DOI [10.1007/978-3-642-40994-3_25](https://doi.org/10.1007/978-3-642-40994-3_25);
posted to arXiv [1708.06131](https://arxiv.org/abs/1708.06131) on 21 Aug 2017 (read there).
- Abstract: "we present a simple but effective gradient-based approach that can be exploited to
  systematically assess the security of several, widely-used classification algorithms against evasion
  attacks." Keywords include "support vector machines, neural networks".
- **MNIST demo was a linear SVM:** "The targeted classifier was an SVM with the linear kernel and C = 1." A
  "3" pushed toward "7" with pixel changes capped by an L1 budget. Without the mimicry term, "the attack
  images exhibit only a weak resemblance to the target class "7" but are, nevertheless, reliably
  misclassified." The changes are visible, not hidden.
- **Nonlinear models (RBF SVM, one-hidden-layer MLP) were attacked on PDF malware** (keyword counts). Linear
  SVM "is almost always evaded with as few as 5 to 10 modifications". The neural nets "seem to be much more
  robust against the proposed evasion attack" with plain gradient descent, because of "flat regions"; adding
  the mimicry term fixed that.
- Their own claim (arXiv comment field, 2017): "In this paper, in 2013, we were the first to introduce the
  notion of evasion attacks (adversarial examples) created with high confidence (instead of minimum-distance
  misclassifications), and the notion of surrogate learners (substitute models)."
- Timing: published 2013 (Crossref); Szegedy et al.'s arXiv v1 is 21 Dec 2013.
- Confidence: high for the arXiv text. Medium that it matches the ECML proceedings text word for word
  (proceedings copy paywalled).

**H5. Biggio & Roli 2018, "Wild Patterns."** *Pattern Recognition* 84, 317–331. DOI
[10.1016/j.patcog.2018.07.023](https://doi.org/10.1016/j.patcog.2018.07.023); arXiv
[1712.03141](https://arxiv.org/abs/1712.03141) (v2).
- "The primary misconception is about the start date of the field of adversarial machine learning, which is
  not 2014."
- "To the best of our knowledge, the very first, seminal work in the area of adversarial machine learning
  dates back to 2004. At that time, Dalvi et al. [19], and immediately later Lowd and Meek [20, 21] studied
  the problem in the context of spam filtering, showing that linear classifiers could be easily tricked by
  few carefully-crafted changes in the content of spam emails, without significantly affecting the
  readability of the spam message. These were indeed the first adversarial examples against linear
  classifiers for spam filtering."
- The spam arms race: "by misspelling bad words (i.e., words likely to appear in spam but not in legitimate
  emails), and adding good words (i.e., words typically occurring in legitimate emails, randomly guessed from
  a reference vocabulary)". Image spam came next (2005), then spammers added noise to images.
- On Szegedy vs Biggio (p. 8): "Interestingly, the parallel discovery of such gradient-based adversarial
  perturbations by Szegedy et al. [2] and Biggio et al. [38] started from different premises".
- Their timeline (Fig. 8) labels Szegedy 2014 "Independent discovery of (gradient-based) minimum-distance
  adversarial examples against deep nets".
- Discrepancy: p. 8 says the 2013 paper "reported the first "adversarial examples" on MNIST handwritten digit
  data against nonlinear learning algorithms". The 2013 text's MNIST demo used a linear SVM (H4).
- Even earlier, per them: Matsumoto et al.'s fake "gummy" fingers against fingerprint systems (2002; I did
  not read it, see the last section).
- Confidence: high (their claims, quoted). These are the authors' own history, with a stake in it.

**H6. A one-line history from medicine** (Finlayson et al. 2019, W3): "Adversarial inputs were first formally
described in 2004, when researchers studied the techniques used by spammers to circumvent spam filters (6)."
And: "In the case of text data like spam, such alterations may take the form of adding innocent text or
substituting synonyms for words that are common in malignant messages." Confidence: high.

**So, who was first for what (safe copy):**
- First formal treatment of an adversary fooling a learned classifier: Dalvi et al. 2004, spam vs. naive
  Bayes (H1, H5, H6).
- First gradient-based evasion of SVMs and neural nets, published: Biggio et al. 2013 (H4).
- First to name "adversarial examples", show *hardly perceptible* changes fooling deep image classifiers,
  and show transfer across models and training sets: Szegedy et al. 2014 (S1–S3).
- First fast one-step method (FGSM) and the linearity explanation: Goodfellow et al. 2015 (G2, G4).

---

## 6. Physical world and stakes

**W1. Kurakin, Goodfellow & Bengio, "Adversarial examples in the physical world."** arXiv
[1607.02533](https://arxiv.org/abs/1607.02533) (v4, "Workshop track - ICLR 2017").
- Abstract: "We demonstrate this by feeding adversarial images obtained from a cell-phone camera to an
  ImageNet Inception classifier and measuring the classification accuracy of the system. We find that a
  large fraction of adversarial examples are classified incorrectly even when perceived through the camera."
- Method: printed on an office printer at 600 dpi, photographed with a Nexus 5x, cropped automatically.
  "We simply make the scientific observation that very many adversarial examples do survive this process
  without any intervention." And: ""fast" adversarial images are more robust to photo transformation
  compared to iterative methods."
- Figure 1: a washing machine image; a black-box demo with the TensorFlow Camera Demo app: "A clean image (b)
  is recognized correctly as a "washer" when perceived through the camera, while adversarial images (c) and
  (d) are misclassified."
- Confidence: high for quotes. I did not extract per-ε table rows (the text layer jumbles them).

**W2. Eykholt et al. 2018, stop-sign stickers.** Eykholt, K., Evtimov, I., Fernandes, E., Li, B., Rahmati, A.,
Xiao, C., Prakash, A., Kohno, T., & Song, D. (2018). Robust physical-world attacks on deep learning visual
classification. *CVPR 2018*, pp. 1625–1634. DOI
[10.1109/CVPR.2018.00175](https://doi.org/10.1109/CVPR.2018.00175); arXiv
[1707.08945](https://arxiv.org/abs/1707.08945) (v5).
- Abstract: "With a perturbation in the form of only black and white stickers, we attack a real stop sign,
  causing targeted misclassification in 100% of the images obtained in lab settings, and in 84.8% of the
  captured video frames obtained on a moving vehicle (field test) for the target classifier."
- Target: Stop → "Speed Limit 45". Classifier: "LISA-CNN" that the authors built (91% test accuracy, 17
  U.S. sign classes). Second classifier GTSRB-CNN: Stop → Speed Limit 80 in "80% of the stationary testing
  conditions" and "87.5% of the time" in the drive-by test.
- The 100% lab figure is the "camouflage art" sticker attack; the "graffiti" sticker version got 66.67% in
  the lab. Field test: "a smartphone camera mounted on a car".
- Conditions to keep: white-box ("We focus on the white-box setting as well"); "Evaluating RP2 in a
  black-box setting is an open question"; crops were manual ("we manually controlled the cropping of each
  image every time before classification"), and with pseudo-random crops targeted success fell to 70%
  (LISA-CNN) and 60% (GTSRB-CNN).
- Visible on purpose: "RP2 creates a visible, but inconspicuous perturbation"; "We design our perturbations
  to mimic graffiti, and thus "hide in the human psyche.""
- Confidence: high.

**W3. Finlayson et al. 2019, medicine.** Finlayson, S. G., Bowers, J. D., Ito, J., Zittrain, J. L., Beam,
A. L., & Kohane, I. S. (2019). Adversarial attacks on medical machine learning. *Science* 363(6433),
1287–1289. DOI [10.1126/science.aaw4399](https://doi.org/10.1126/science.aaw4399). Read as the PMC author
manuscript, PMC7657648 (via PubMed).
- The point: "These vulnerabilities allow a small, carefully designed change in how inputs are presented to
  a system to completely alter its output, causing it to confidently arrive at manifestly wrong conclusions."
- Mole example: a benign mole "correctly flagged as benign with a confidence of >99%" is, after optimized
  noise, classified "as malignant with 100% confidence."
- Not just pixels: "minimal, but precise, adjustments such as rotating images to a specific angle", and "In
  natural-language processing, substitution of carefully selected synonyms can be sufficient to fool
  algorithms such as the hypothetical opioid risk algorithm".
- For nursing and pharmacy readers, the opioid scenario (their hypothetical): "What if a physician, certain
  that she had a patient who desperately needed oxycontin but would nonetheless run afoul of the
  prescription authorization algorithm, could type a special pattern of algorithmically selected billing
  codes or specific phrases into the record to guarantee approval?"
- Status at the time: "Cutting-edge adversarial attacks have yet to be found in the health care context,
  though less formalized adversarial practice is extremely common."
- A defense they propose: a "fingerprint" hash of clinical data "extracted and stored at the moment of
  capture".
- Confidence: high for the author manuscript. The printed *Science* wording may differ slightly; check the
  print copy before quoting on a page.

---

## 7. Defenses and caveats

**D1. Madry et al. 2018, adversarial training.** "Towards Deep Learning Models Resistant to Adversarial
Attacks," *ICLR 2018* (arXiv comment "ICLR'18"), arXiv [1706.06083](https://arxiv.org/abs/1706.06083).
One line: train on the worst case found by multi-step projected gradient descent (a min-max, "saddle point"
problem); "Our best MNIST model achieves an accuracy of more than 89% against the strongest adversaries in
our test suite." Confidence: high.

**D2. Athalye, Carlini & Wagner 2018.** "Obfuscated Gradients Give a False Sense of Security: Circumventing
Defenses to Adversarial Examples," *ICML 2018*, PMLR 80. arXiv [1802.00420](https://arxiv.org/abs/1802.00420).
One line: "examining non-certified white-box-secure defenses at ICLR 2018, we find obfuscated gradients are a
common occurrence, with 7 of 9 defenses relying on obfuscated gradients. Our new attacks successfully
circumvent 6 completely, and 1 partially". Confidence: high.

**D3. Tsipras et al. 2019, "Robustness May Be at Odds with Accuracy,"** *ICLR 2019* (arXiv comment
"ICLR'19"), arXiv [1805.12152](https://arxiv.org/abs/1805.12152).
- Tradeoff: "training robust models may not only be more resource-consuming, but also lead to a reduction of
  standard accuracy."
- Robust models' attacks look like the target: "Surprisingly, we can observe that adversarial perturbations
  for robust models tend to produce salient characteristics of another class. In fact, the corresponding
  adversarial examples for robust models can often be perceived as samples from that class. This behavior is
  in stark contrast to standard models, for which adversarial examples appear to humans as noisy variants of
  the input image."
- Confidence: high.

**D4. Ilyas et al. 2019, "Adversarial Examples Are Not Bugs, They Are Features,"** *NeurIPS 2019*
(Advances in Neural Information Processing Systems 32; proceedings page
https://proceedings.neurips.cc/paper/2019/hash/e2c420d928d4bf8ce0ff2ec19b371514-Abstract.html), arXiv
[1905.02175](https://arxiv.org/abs/1905.02175). One line: "Adversarial vulnerability is a direct result of our
models' sensitivity to well-generalizing features in the data." Contested (Distill published a discussion
with responses, 2019). Confidence: high.

**D5. Elsayed et al. 2018, "Adversarial Examples that Fool both Computer Vision and Time-Limited Humans,"**
*NeurIPS 2018* (proceedings page
https://proceedings.neurips.cc/paper/2018/hash/8562ae5e286544710b2e7ebe9858833b-Abstract.html), arXiv
[1802.08195](https://arxiv.org/abs/1802.08195). One line: "We find that adversarial examples that strongly
transfer across computer vision models influence the classifications made by time-limited human observers."
Conditions: images flashed for "63 ms (71 ms for some sessions)", two-choice task, and a perturbation size
"large enough to be noticeable by humans on the computer screen" (ε = 32). Confidence: high.

---

## 8. Is it only deep nets? No.

- **L1. Goodfellow et al. 2015:** "This explanation shows that a simple linear model can have adversarial
  examples if its input has sufficient dimensionality." Related-work bullet: "Shallow softmax regression
  models are also vulnerable to adversarial examples." Summary: "Linear models lack the capacity to resist
  adversarial perturbation". FGSM on logistic regression (3 vs 7): 99% error at ε = .25 (G5).
- **L2. Szegedy et al. 2014:** three of their six MNIST models were "linear classifiers that work on the
  pixel level" (S5).
- **L3. Biggio et al. 2013:** linear SVM on MNIST, and linear SVMs on PDF malware "almost always evaded with
  as few as 5 to 10 modifications" (H4).
- **L4. Dalvi et al. 2004 and Lowd & Meek 2005:** naive Bayes and maximum-entropy spam filters (H1, H3).
- **L5. Finlayson et al. 2019:** "adversarial attacks have been demonstrated for virtually every class of
  machine-learning algorithms ever studied, from simple and readily interpretable methods such as logistic
  regression to more complicated methods such as deep neural networks (1)".
- Not every model is equally easy: Goodfellow's RBF network is fooled 55.4% of the time but with 1.2%
  confidence (G6); Biggio's MLP resisted plain gradient descent on PDF features (H4).
- Confidence: high.

---

## 9. What transfers to an 8×8 digit reader, and what doesn't (for the builder)

Sourced points first; my arithmetic and inferences are labeled.

- **T1. Visibility depends on image size and the budget (sourced).** Goodfellow et al.'s related-work bullet
  is scoped to some datasets: "On some datasets, such as ImageNet (Deng et al., 2009), the adversarial
  examples were so close to the original examples that the differences were indistinguishable to the human
  eye." Biggio & Roli, Fig. 7 caption: "The manipulations are only barely visible for perturbation values
  higher than 150-200 (recall however that these values depend on the image size, as the ℓ2 distance)."
  Szegedy's MNIST distortions (~0.06) were about ten times AlexNet's (0.0065) (S4). On MNIST, Goodfellow's
  ε = .25 is visible, but "human observers can read such images without difficulty" (G5).
- **T2. The dimension argument (sourced, then inference).** Goodfellow et al.: the push on a linear unit
  grows as εmn with the number of inputs n (G4). *Inference:* optdigits has n = 64 inputs, against 784 for
  MNIST and 150,528 for a 224×224×3 photo (my arithmetic), so a coarse picture has far fewer places to hide
  many tiny nudges, and each change must be bigger. That is consistent with the toy's changes being visible.
  It is a reasoned expectation, not a measured result for our model.
- **T3. Different games (sourced definitions).** The learner minimizes squares changed (L0, P4). FGSM caps the
  largest change and moves everything (L∞, G2). JSMA is the gradient-guided way to change few pixels
  (P1). If the page says the gradient attack "does it faster", it should also say it plays by a different
  rule.
- **T4. Units (from toy-1.9 facts plus arithmetic).** optdigits values are integers 0..16, not 0..1.
  Goodfellow's MNIST ε = .25 of the [0, 1] range corresponds to 4 of 16 levels (arithmetic). Szegedy kept
  pixels in range with a box constraint (x + r ∈ [0, 1]ᵐ, S4); the toy's attack should likewise clip and,
  if it shows whole squares, round to valid levels.
- **T5. What does transfer (sourced).** Confident wrong answers (G5, G6, W3); transfer across models and
  training sets, weaker on a disjoint training set (S3); vulnerability of linear and shallow models too
  (section 8); human-readable but machine-misread digits (P2, H4).
- **T6. Reference points for few-change attacks on digits (sourced; not predictions for our model).**
  JSMA on MNIST: 97.10% success changing about 32 of 784 pixels on average (P1). One pixel on 32×32
  CIFAR-10: 67.97% (Kaggle set) or 22.60–35.20% (original set) (P3). *Arithmetic only:* 4.02% of 64
  squares is about 2.6 squares. The toy should report what our own model needs, measured.

---

## Commonly misstated, in one place

I did not survey how often each of these appears; each line says what the primary source supports.

1. **"Szegedy et al. discovered adversarial examples."** They named them and showed hardly perceptible
   changes fooling deep image classifiers, with transfer (S1–S3). Fooling learned classifiers on purpose goes
   back to spam filters in 2004 (Dalvi et al., H1), with good-word and misspelling attacks by 2005 (H3), and
   gradient-based evasion of SVMs and a neural net was published in 2013 (Biggio et al., H4). Biggio & Roli
   call 2013–14 a "parallel discovery" (H5).
2. **"Adversarial changes are always invisible."** Depends on image size and budget (T1). Szegedy's abstract
   itself says "hardly perceptible" (S2); Papernot's few-pixel changes set pixels to full ink (P1); Biggio's
   MNIST attack images visibly shifted toward a "7" (H4); Eykholt's stickers are "visible, but inconspicuous"
   (W2); Elsayed et al. chose noise "large enough to be noticeable" (D5).
3. **"FGSM finds the smallest change."** It's one linearized step under a max-norm cap, exact only for
   logistic regression (G2). It changes nearly every input. Smallest-change searches are Szegedy's L-BFGS
   (L2) and few-pixel searches like JSMA (L0) (S4, P1, P4).
4. **"The model's softmax score is its probability of being right."** Goodfellow's maxout net was wrong on
   89.4% of attacked digits at 97.6% average confidence (G5); the mole was "malignant with 100% confidence"
   (W3); see also `toy-1.4-1.5-1.6-facts.md` F4. An RBF network, by contrast, was fooled at 1.2% confidence
   (G6).
5. **"Only deep networks are fooled."** Linear softmax, logistic regression, linear SVMs and naive Bayes are
   all fooled (section 8).
6. **Panda numbers.** Panda 57.7%; the noise image "nematode" 8.2%; result "gibbon" 99.3%; ε = .007 (one
   8-bit step after GoogLeNet's scaling); model GoogLeNet (G3). Watch for: ε written as 0.07; the noise alone
   called "gibbon"; the panda called a confident starting point (it was 57.7%).
7. **"The one-pixel attack works on any image or network."** 67.97% of Kaggle CIFAR-10 images (32×32), lower
   (22.60–35.20%) on the original CIFAR-10 test set, and 16.04% of 105 ImageNet images on AlexNet at 22.91%
   average confidence (P3).
8. **"The stop-sign stickers fool self-driving cars."** They fooled the authors' own classifiers, white-box,
   with hand-cropped frames (W2). The paper does not test a car's system.
9. **"Biggio 2013 attacked a neural network on MNIST."** The MNIST demo was a linear SVM; the neural network
   was attacked on PDF malware (H4).
10. **"Adversarial training fixes it."** It helps (D1) and can cost clean accuracy (D3); many published
    defenses were broken soon after (D2).

---

## Could not verify

- **The body of Aggarwal §12.4** (pp. 463–466, paywalled): whether it covers FGSM, the panda, L-BFGS or
  defenses. Only its title, start page and the chapter's pointer sentence are checked (A1, A2).
- **Biggio et al. 2013, proceedings text.** I read the 2017 arXiv posting; whether the ECML PKDD copy is
  identical is unchecked. The ECML PKDD 2013 conference dates (I believe September 2013, Prague) are not
  checked from a primary source; Crossref gives only "2013".
- **Su et al., IEEE TEC wording** (paywalled); numbers quoted from arXiv v7.
- **Finlayson et al., print wording**: quoted from the PMC author manuscript.
- **Matsumoto et al. 2002, gummy fingers** (cited by Biggio & Roli as earlier than 2004): not read.
- **Kurakin et al. per-ε accuracy rows**: the text layer scrambles Tables 1–3; I quote only their prose.
- **How our toy's model behaves**: every number above is from other models and datasets. Section 9's n = 64
  reasoning is an expectation to test, not a result.
- **Prevalence of the misstatements** in the list above: not surveyed.

---

## Spot checks by the toy's builder (24 Dec 2026)

- Goodfellow et al. 2015 abstract (arXiv 1412.6572): "Several machine learning models, including neural
  networks, consistently misclassify adversarial examples" and "the primary cause of neural networks'
  vulnerability ... is their linear nature": match G1, G4.
- Szegedy et al. 2014, PDF v4 abstract: "a certain hardly perceptible perturbation" (matches S2). Note: the
  arXiv abstract *page* (metadata) reads "a certain imperceptible perturbation"; the paper's own abstract
  says "hardly perceptible". The page quotes the paper.
- Lowd & Meek 2005 (author PDF): "spammers began to obfuscate them with spaces and punctuation, such as
  'vi@gra.'" and "an attacker can get 50% of currently blocked spam past either filter by adding 150 words
  or fewer ... 30 words will get half of blocked spam past either filter": match H3.
- Everything the page says about *this* toy's reader (records, pushes) is measured by
  `site/src/toys/adversarial/search.js` and `fool.js` and tested in `site/tests/adversarial.test.js`, not
  taken from the papers.
