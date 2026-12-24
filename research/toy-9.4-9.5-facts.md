# Toys 9.4-9.5 facts packet: "Same Cat, New Angle" and "What the Filters Saw"

*v1.0 · 24 Dec 2026 · fact desk for toys 9.4 (Same Cat, New Angle, slug `augment`) and 9.5 (What the Filters
Saw, slug `feature-maps`)*

*This file holds sources, not copy. Every fact was checked against the source named on 24 Dec 2026 unless its
confidence line says otherwise. Quotes are copied from the source text (arXiv or proceedings PDFs run through
pdftotext, the Distill pages' HTML, Springer's free front matter). One scanned paper (Yaeger et al. 1996) was
checked against the page image, not only the OCR. Typographic quotes and ligatures (fi, ff) are normalized;
words are not changed.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source seen only in part. **Low / unverified**: widely
repeated, but not checked. Those are collected at the end.

**Verified elsewhere, not redone:** the UCI optdigits data (`toy-1.9-facts.md` F6.1-F6.2: 8×8 integers 0-16,
each the count of a 4×4 block of a 32×32 bitmap; CC BY 4.0); Goodfellow et al. §9.3 "approximately invariant
to small translations", Azulay & Weiss's 30% figure, Zhang's max-pooling-and-aliasing claim, AlexNet's
overlapping pooling (`toy-9.1-9.2-9.3-facts.md` F-D2 to F-D5). New quotes from Azulay & Weiss and Zhang below
add what those entries didn't cover.

> **Book-section verdict.** Data augmentation **is** §9.3.4 (p. 326): the registry is correct. Visualizing a
> trained network is §9.5 "Visualization and Unsupervised Learning" (p. 341), and more exactly **§9.5.1
> "Visualizing the Features of a Trained Network", pp. 341-347**. The registry's "§9.5" is not wrong, but
> §9.5.1 is the precise home; I suggest the registry say §9.5.1. Two related sections: §9.4.1 AlexNet (p. 327)
> and §9.4.2 ZFNet (p. 329), the network Zeiler and Fergus built with the visualization method (F-C1).

---

## 0. The companion textbook (Aggarwal, 2nd ed., Chapter 9)

**F0.1 Chapter 9, complete contents (2nd ed.).** Aggarwal, C. C. (2023). *Neural Networks and Deep Learning: A
Textbook* (2nd ed.). Springer Cham. Chapter 9 "Convolutional Neural Networks", pp. 305-360, DOI
[10.1007/978-3-031-29642-0_9](https://doi.org/10.1007/978-3-031-29642-0_9). Read in Springer's free front
matter, which prints the full contents: https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
(Chapter 10 "Graph Neural Networks" begins p. 361).

| Section (title as printed) | Starts p. |
|---|---|
| 9 Convolutional Neural Networks | 305 |
| 9.1 Introduction | 305 |
| 9.1.1 Historical Perspective and Biological Inspiration | 305 |
| 9.1.2 Broader Observations about Convolutional Neural Networks | 306 |
| 9.2 The Basic Structure of a Convolutional Network | 307 |
| 9.2.1 Padding | 312 |
| 9.2.2 Strides | 313 |
| 9.2.3 The ReLU Layer | 315 |
| 9.2.4 Pooling | 315 |
| 9.2.5 Fully Connected Layers | 317 |
| 9.2.6 The Interleaving between Layers | 317 |
| 9.2.7 Hierarchical Feature Engineering | 320 |
| 9.3 Training a Convolutional Network | 321 |
| 9.3.1 Backpropagating Through Convolutions | 321 |
| 9.3.2 Backpropagation as Convolution with Inverted/Transposed Filter | 322 |
| 9.3.3 Convolution/Backpropagation as Matrix Multiplications | 324 |
| **9.3.4 Data Augmentation** (toy 9.4) | **326** |
| 9.4 Case Studies of Convolutional Architectures | 326 |
| 9.4.1 AlexNet | 327 |
| 9.4.2 ZFNet | 329 |
| 9.4.3 VGG | 330 |
| 9.4.4 GoogLeNet | 333 |
| 9.4.5 ResNet | 335 |
| 9.4.6 Squeeze-and-Excitation Networks (SENets) | 338 |
| 9.4.7 The Effects of Depth | 339 |
| 9.4.8 Pretrained Models | 340 |
| **9.5 Visualization and Unsupervised Learning** | **341** |
| **9.5.1 Visualizing the Features of a Trained Network** (toy 9.5) | **341** |
| 9.5.2 Convolutional Autoencoders | 347 |
| 9.6 Applications of Convolutional Networks | 351 |
| 9.6.1 Content-Based Image Retrieval | 352 |
| 9.6.2 Object Localization | 352 |
| 9.6.3 Object Detection | 354 |
| 9.6.4 Natural Language and Sequence Learning with TextCNN | 355 |
| 9.6.5 Video Classification | 355 |
| 9.7 Summary | 356 |
| 9.8 Bibliographic Notes and Software Resources | 356 |
| 9.9 Exercises | 359 |

- Note: §9.3.4 and §9.4 both start on p. 326, so the book's augmentation section is under a page long.
  §9.5.1 runs about six pages (341-347).
- Confidence: high for numbers, titles and pages.

**F0.2 What the free pages and the preface add.**
- Springer's preview (https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_9) shows pp. 305-306
  only: nothing on augmentation or visualization specifically. One sentence bears on toy 9.5 (p. 305): "One
  advantage of image data is that the effects of specific inputs on the feature representations can often be
  described in an intuitive way." (The toy's caution is that "intuitive" is not the same as "correct", F-C7.)
- The 2nd-edition preface (front matter, acknowledgments): "Andrew Zisserman provided Figures 9.13 and 9.17 in
  the section on convolutional visualizations. Another visualization of the feature maps in the convolution
  network (cf. Figure 9.16) was provided by Matthew Zeiler." So §9.5.1 uses figures from Zisserman's group
  (Simonyan et al., F-C2) and from Zeiler (F-C1). I did not see the figures themselves.
- Confidence: high for what the pages say; the bodies of §9.3.4 and §9.5.1 are paywalled and were **not read**.

---

## A. Data augmentation (toy 9.4)

**F-A1 LeCun et al. 1998: distorted MNIST digits.** LeCun, Y., Bottou, L., Bengio, Y., & Haffner, P. (1998).
Gradient-based learning applied to document recognition. *Proc. IEEE* 86(11), 2278-2324. DOI
[10.1109/5.726791](https://doi.org/10.1109/5.726791). Read in the authors' 46-page copy,
http://vision.stanford.edu/cs598_spring07/papers/Lecun98.pdf (yann.lecun.com's lecun-01a.pdf does not yield
text). Page numbers below are that copy's.
- §III.B "Results" (copy pp. 10-11): "To verify this hypothesis, we artificially generated more training
  examples by randomly distorting the original training images. The increased training set was composed of the
  60,000 original patterns plus 540,000 instances of distorted patterns with randomly picked distortion
  parameters. The distortions were combinations of the following planar affine transformations: horizontal and
  vertical translations, scaling, squeezing (simultaneous horizontal compression and vertical elongation, or
  the reverse), and horizontal shearing."
- The effect: "When distorted data was used for training, the test error rate dropped to 0.8% (from 0.95%
  without deformation). The same training parameters were used as without deformations. The total length of
  the training session was left unchanged (20 passes of 60,000 patterns each). It is interesting to note that
  the network effectively sees each individual sample only twice over the course of these 20 passes."
- The "hypothesis" was the training-set-size result just before: "It is clear that, even with specialized
  architectures such as LeNet-5, more training data would improve the accuracy."
- It did not help everything (§III.C.5, copy p. 13, a fully connected one-hidden-layer net): "Using artificial
  distortions to generate more training data brought only marginal improvement: 3.6% for 300 hidden units, and
  3.8% for 1000 hidden units" (from 4.7% and 4.5%).
- Boosting used them too (§III.C.9): "Because the error rate of LeNet-4 is very low, it was necessary to use
  the artificially distorted images (as with LeNet-5) in order to get enough samples to train the second and
  third nets." Boosted LeNet-4 reached 0.7%.
- Their summary (§III.D "Discussion", copy p. 15): "Also, distortion models can be used to increase the
  effective size of a data set without actually requiring to collect more data."
- The paper doesn't state how many pixels the translations moved. No flips or rotations were used.
- Confidence: high.

**F-A2 Simard, Steinkraus & Platt 2003: affine and elastic distortions.** Simard, P. Y., Steinkraus, D., &
Platt, J. C. (2003). Best practices for convolutional neural networks applied to visual document analysis.
*Proc. 7th ICDAR*, pp. 958-963 (Crossref), DOI [10.1109/ICDAR.2003.1227801](https://doi.org/10.1109/ICDAR.2003.1227801).
Read at https://www.microsoft.com/en-us/research/wp-content/uploads/2003/08/icdar03.pdf.
- Abstract: "The most important practice is getting a training set as large as possible: we expand the
  training set by adding a new form of distorted data."
- §2 "Expanding Data Sets through Elastic Distortions": "Synthesizing plausible transformations of data is
  simple, but the "inverse" problem – transformation invariance – can be arbitrarily complicated. Fortunately,
  learning algorithms are very good at learning inverse problems. Given a classification task, one may apply
  transformations to generate additional data and let the learning algorithm infer the transformation
  invariance. This invariance is embedded in the parameters, so it is in some sense free, since the
  computation at recognition time is unchanged. If the data is scarce and if the distribution to be learned has
  transformation-invariance properties, generating additional data using transformations may even improve
  performance [6]." ([6] is Yaeger et al. 1996, F-A8.)
- Why elastic: "we postulate that the distribution has some invariance with respect to not only affine
  transformations, but also elastic deformations corresponding to uncontrolled oscillations of the hand
  muscles, dampened by inertia." Method: random displacement fields "convolved with a Gaussian of standard
  deviation σ"; "We use σ=8 in our experiments."
- Table 1 (MNIST test error, their runs): 2-layer MLP (cross-entropy) none 1.6%, affine 1.1%, elastic 0.7%;
  simple convolutional net affine 0.6%, elastic 0.4%. (Table 1 has no row for the convolutional net trained
  without distortions.)
- §5: "As far as we know, 0.4% error is best result to date on the MNIST database. This implies that the MNIST
  database is too small for most algorithms to infer generalization properly, and that elastic deformations
  provide additional and relevant a-priori knowledge."
- Confidence: high.

**F-A3 AlexNet 2012: crops, mirror images, and color shifts.** Krizhevsky, A., Sutskever, I., & Hinton, G. E.
(2012). ImageNet classification with deep convolutional neural networks. *NeurIPS* 25.
https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf (journal
version: *Commun. ACM* 60(6), 84-90, 2017, DOI [10.1145/3065386](https://doi.org/10.1145/3065386), not compared).
§4.1 "Data Augmentation":
- "The easiest and most common method to reduce overfitting on image data is to artificially enlarge the
  dataset using label-preserving transformations (e.g., [25, 4, 5])." ([25] is Simard et al. 2003; [4], [5]
  are Cireşan et al.) "So these data augmentation schemes are, in effect, computationally free."
- "The first form of data augmentation consists of generating image translations and horizontal reflections.
  We do this by extracting random 224 × 224 patches (and their horizontal reflections) from the 256×256 images
  and training our network on these extracted patches. This increases the size of our training set by a
  factor of 2048, though the resulting training examples are, of course, highly interdependent. Without this
  scheme, our network suffers from substantial overfitting, which would have forced us to use much smaller
  networks." (The PDF breaks "inter-/dependent" across a line; the hyphen may or may not be part of the word.)
- Test time: "extracting five 224 × 224 patches (the four corner patches and the center patch) as well as
  their horizontal reflections (hence ten patches in all), and averaging the predictions".
- Color (PCA): "we perform PCA on the set of RGB pixel values throughout the ImageNet training set. To each
  training image, we add multiples of the found principal components, with magnitudes proportional to the
  corresponding eigenvalues times a random variable drawn from a Gaussian with mean zero and standard
  deviation 0.1." "This scheme approximately captures an important property of natural images, namely, that
  object identity is invariant to changes in the intensity and color of the illumination. This scheme reduces
  the top-1 error rate by over 1%."
- The paper gives no number for what the crops and flips did to error, only that without them the network
  "suffers from substantial overfitting". The arithmetic behind 2048 is not shown; 32 × 32 offsets × 2
  (mirror or not) = 2048 is the fact desk's reading.
- Confidence: high.

**F-A4 Goodfellow, Bengio & Courville 2016: "6" and "9", "b" and "d".** *Deep Learning*, MIT Press, §7.4
"Dataset Augmentation", https://www.deeplearningbook.org/contents/regularization.html (pp. 236-238, page numbers
read from the HTML's page footers).
- "The best way to make a machine learning model generalize better is to train it on more data. Of course, in
  practice, the amount of data we have is limited. One way to get around this problem is to create fake data
  and add it to the training set."
- "Operations like translating the training images a few pixels in each direction can often greatly improve
  generalization, even if the model has already been designed to be partially translation invariant by using
  the convolution and pooling techniques described in chapter 9."
- **The label rule:** "One must be careful not to apply transformations that would change the correct class.
  For example, optical character recognition tasks require recognizing the difference between "b" and "d" and
  the difference between "6" and "9," so horizontal flips and 180° rotations are not appropriate ways of
  augmenting datasets for these tasks."
- On fair comparisons: "Often, hand-designed dataset augmentation schemes can dramatically reduce the
  generalization error of a machine learning technique."
- Note the pairing: b/d is a horizontal flip; 6/9 is a **180° rotation**, not a flip (see Commonly misstated 4).
- Confidence: high (text); medium for the page numbers.

**F-A5 Shorten & Khoshgoftaar 2019: "safety" means keeping the label.** Shorten, C., & Khoshgoftaar, T. M.
(2019). A survey on Image Data Augmentation for Deep Learning. *J. Big Data* 6, 60. DOI
[10.1186/s40537-019-0197-0](https://doi.org/10.1186/s40537-019-0197-0) (open access; read in the publisher's PDF).
- p. 7 (under "Geometric transformations"): "We will also describe the different geometric augmentations in
  the context of their 'safety' of application. The safety of a Data Augmentation method refers to its
  likelihood of preserving the label post-transformation. For example, rotations and flips are generally safe
  on ImageNet challenges such as cat versus dog, but not safe for digit recognition tasks such as 6 versus 9."
- p. 7: "This is somewhat domain dependent, providing a challenge for developing generalizable augmentation
  policies". "There is no image processing function that cannot result in a label changing transformation at
  some distortion magnitude."
- p. 7, "Flipping": "On datasets involving text recognition such as MNIST or SVHN, this is not a
  label-preserving transformation."
- p. 8, "Rotation": "Slight rotations such as between 1 and 20 or -1 to -20 could be useful on digit
  recognition tasks such as MNIST, but as the rotation degree increases, the label of the data is no longer
  preserved post-transformation."
- p. 16, "Random erasing" (also useful for toy 9.5's occlusion, F-C12): "A disadvantage to random erasing is
  that it will not always be a label-preserving transformation. In handwritten digit recognition, if the top
  part of an '8' is randomly cropped out, it is not any different from a '6'."
- pp. 43-44, "Conclusion": "Data Augmentation cannot overcome all biases present in a small dataset. For
  example, in a dog breed classification task, if there are only bulldogs and no instances of golden
  retrievers, no augmentation method discussed, from SamplePairing to AutoAugment to GANs, will create a golden
  retriever."
- Confidence: high.

**F-A6 AutoAugment: the best changes depend on the dataset.** Cubuk, E. D., Zoph, B., Mané, D., Vasudevan, V.,
& Le, Q. V. (2019). AutoAugment: Learning augmentation strategies from data. *Proc. IEEE/CVF CVPR*, pp. 113-123,
DOI [10.1109/CVPR.2019.00020](https://doi.org/10.1109/CVPR.2019.00020). Read as arXiv:1805.09501v3.
- §1: "Intuitively, data augmentation is used to teach a model about invariances in the data domain:
  classifying an object is often insensitive to horizontal flips or translation." "For example, horizontal
  flipping of images during training is an effective data augmentation method on CIFAR-10, but not on MNIST,
  due to the different symmetries present in these datasets."
- §2: "Common data augmentation methods for image recognition have been designed manually and the best
  augmentation strategies are dataset-specific. For example, on MNIST, most top-ranked models use elastic
  distortions, scale, translation, and rotation".
- §4.1 (house numbers): "the transformation Invert is almost never used on CIFAR10, yet it is very common in
  successful SVHN policies. Intuitively, this makes sense since the specific color of numbers is not as
  important as the relative color of the number and its background." Not every learned change helps
  everywhere: Cutout on reduced SVHN "lowers the accuracy significantly".
- A caution about their own wording: §1 also says "convolutional networks bake in translation invariance",
  the loose phrasing F-B1 to F-B3 correct. Quote this paper for flips, not for shifts.
- Confidence: high.

**F-A7 Chen, Dobriban & Lee 2020: why a true invariance helps, and when it doesn't.** Chen, S., Dobriban, E.,
& Lee, J. H. (2020). A group-theoretic framework for data augmentation. *JMLR* 21(245), 1-71.
https://jmlr.org/papers/v21/20-163.html (read as arXiv:1907.10905v4).
- Abstract: "We show data augmentation is equivalent to an averaging operation over the orbits of a certain
  group that keeps the data distribution approximately invariant. We prove that it leads to variance
  reduction."
- §1: "For instance, image identity is roughly invariant to translations and rotations: so a slightly
  translated cat is still a cat." "Standard architectures are invariant to some, but not all transforms. For
  instance, CNNs induce an approximate equivariance to translations, but not to rotations."
- Contribution 6: "while the orbit averaging operation reduces variance, a certain level of bias is created
  because of the non-exact-invariance. This tradeoff suggests that in practice where exact invariance does not
  hold, data augmentation may not always be beneficial".
- Plain reading for the toy: augmentation helps to the degree the change truly leaves the answer alone;
  "flip everything" on digits breaks that condition.
- Confidence: high.

**F-A8 Before 1998: augmentation is older than MNIST.**
- Yaeger, L. S., Lyon, R. F., & Webb, B. J. (1997). Effective training of a neural network character
  classifier for word recognition. *Advances in NIPS* 9 (NIPS 1996), pp. 807-816.
  https://proceedings.nips.cc/paper_files/paper/1996/file/81e5f81db77c596492e6f1a5a792ed53-Paper.pdf (a scan;
  quotes checked on the page image, p. 811). Apple Computer; the recognizer for "new models of Apple Computer's
  Newton MessagePad" (abstract).
- §3.5 "Stroke Warping": "During training (but not during recognition), we produce random variations in
  stroke data, consisting of small changes in skew, rotation, and x and y linear and quadratic scalings. This
  produces alternate character forms that are consistent with stylistic variations within and between
  writers, and induces an explicit aspect ratio and rotation invariance within the framework of standard
  back-propagation. The amounts of each distortion to apply were chosen through cross-validation experiments,
  as just the amount needed to yield optimum generalization. We also examined a number of such samples by eye
  to verify that they represent a natural range of variation." (Figure 4: "A Few Random Stroke Warpings of the
  Same Original "m" Data.")
- They name relatives: Tangent Distance and Tangent Prop (Simard et al. 1992, 1993), "in terms of the use of
  predetermined families of transformations", and "The voice transformation scheme of Chang and Lippmann
  (1995) is also related, but they use a static replication of the training set through a small number of
  transformations, rather than dynamic random transformations of infinite variety."
- Also earlier, not read: Baird, H. S. (1990), "Document image defect models", Proc. IAPR Workshop on Syntactic
  and Structural Pattern Recognition, Murray Hill NJ (metadata only, from a search; reprinted 1992).
- Confidence: high for Yaeger; medium for Chang & Lippmann (only via Yaeger); low for Baird's content.

**F-A9 Is augmentation "free data"? Not quite: it is a prior, written as examples.** The sources agree that the
copies are cheap to make but are not new observations of the world. What they add is the designer's knowledge
of which changes don't matter.
- Correlated, not independent: AlexNet, "of course, highly interdependent" (F-A3).
- Prior knowledge: Simard, "elastic deformations provide additional and relevant a-priori knowledge" (F-A2).
- Can't invent what's missing: Shorten, no augmentation "will create a golden retriever" (F-A5).
- Only near what was seen: Azulay & Weiss, "data augmentation does not give invariance because the CNNs learn
  to be invariant to transformations only for images that are very similar to typical images from the
  training set" (F-B2).
- Only if the invariance is true: Chen et al., "data augmentation may not always be beneficial" (F-A7).
- A fair counterpoint: Yaeger et al. (§4 "Discussion and Future Directions", p. 812) say stroke warping reduces bias "towards those writing
  styles found in the training data, although these techniques provide wholly new information to the system
  as well." Read with Simard: the new information is about plausible variation, supplied by the designer.
- Goodfellow's "create fake data" (F-A4) is the textbook's casual phrase; the copy can use it, with "fake"
  meaning "made by changing real examples".
- Confidence: high for each quote; the framing sentence is the fact desk's synthesis.

**F-A10 Applying it to the toy's digits (computed and reasoned, not sourced claims).**
- Geometry (from `toy-1.9-facts.md`): each optdigits cell sums a 4×4 block of a 32×32 bitmap, so "shift one
  square" moves the digit 4 original pixels, 1/8 of the frame. That is a far bigger relative shift than the
  one-pixel shifts in Azulay & Weiss (1/224 of an ImageNet crop); don't compare the toy's numbers with their 30%.
- The digits come from "normalized bitmaps" (optdigits.names, `toy-1.9-facts.md` F6.2). A digit shifted a
  square may lose ink off one edge; the copy should say "shifted copy" and show it, not call it "the same
  picture".
- Label safety for 0-9 (fact-desk reasoning; check against the toy's actual data before the copy relies on
  any single digit): a 180° rotation turns 6 into 9 and 9 into 6, and leaves 0 and 8 roughly themselves. A
  left-right mirror leaves 0, 1 and 8 roughly themselves and turns most others (2, 3, 4, 5, 6, 7, 9) into
  shapes that are no digit. Small shifts and small rotations keep every label (Shorten's 1° to 20°, F-A5).
- If the 9.4 model is fully connected rather than convolutional, it has no built-in idea of "nearby pixels":
  Simard, §3.1: "if a standard neural network is retrained and retested on a data set where all input pixels
  undergo a fixed permutation, the results would be identical." (LeCun 1998 says the same of the SVM.)
  So poor results on shifted digits are expected, and training on shifted copies is how it learns them.
- Confidence: computed/reasoned (not a published claim) except the quotes.

---

## B. CNNs and shifts: equivariance, not immunity

**F-B1 LeCun 1998 claimed "some degree" of invariance, and described equivariance.** Same paper as F-A1.
- §II.A "Convolutional Networks" (copy p. 6): "Convolutional Networks combine three architectural ideas to
  ensure some degree of shift, scale, and distortion invariance: local receptive fields, shared weights (or
  weight replication), and spatial or temporal sub-sampling."
- Same section: "An interesting property of convolutional layers is that if the input image is shifted, the
  feature map output will be shifted by the same amount, but will be left unchanged otherwise. This property is
  at the basis of the robustness of convolutional networks to shifts and distortions of the input." (This is
  what is now called shift-equivariance, F-B3.)
- §III.E "Invariance and Noise Resistance" (copy p. 16), on LeNet-5 and their data: "It is estimated that
  accurate recognition occurs for scale variations up to about a factor of 2, vertical shift variations of plus
  or minus about half the height of the character, and rotations up to plus or minus 30 degrees. While fully
  invariant recognition of complex shapes is still an elusive goal, it seems that Convolutional Networks offer
  a partial answer to the problem of invariance or robustness with respect to geometrical distortions."
- Confidence: high.

**F-B2 Azulay & Weiss 2019: neither the architecture nor augmentation is enough.** Azulay, A., & Weiss, Y.
(2019). Why do deep convolutional networks generalize so poorly to small image transformations? *JMLR*
20(184), 1-25. https://jmlr.org/papers/v20/19-519.html (read as arXiv:1805.12177v4). Adds to
`toy-9.1-9.2-9.3-facts.md` F-D3.
- Abstract: "In this paper, we quantify this phenomena and ask why neither the convolutional architecture nor
  data augmentation are sufficient to achieve the desired invariance. Specifically, we show that the
  convolutional architecture does not give invariance since architectures ignore the classical sampling
  theorem, and data augmentation does not give invariance because the CNNs learn to be invariant to
  transformations only for images that are very similar to typical images from the training set." "Taken
  together, our results indicate that the problem of insuring invariance to small image transformations in
  neural networks while preserving high accuracy remains unsolved."
- §2 (two kinds of "invariant"): "A partially translation invariant recognition system will give the same
  output to a pattern and a translated version of that pattern, provided that pattern appeared in the training
  set (or was similar to a training pattern). An example of such a classifier is an SVM that is trained with
  data augmentation: by construction it is invariant to translations of the training patterns, but not to
  translations of different patterns."
- §4 is titled "Why don't modern CNNs learn to be invariant from data augmentation?" and points to
  "Photographer's biases in the ImageNet dataset" (Fig. 5): objects tend to sit at typical positions and scales.
- Confidence: high. Scope: large ImageNet networks.

**F-B3 Zhang 2019: the words, defined.** Zhang, R. (2019). Making convolutional networks shift-invariant again.
*Proc. 36th ICML*, PMLR 97. arXiv:1904.11486. Adds to `toy-9.1-9.2-9.3-facts.md` F-D4.
- §3.1: "A function F is shift-equivariant if shifting the input equally shifts the output, meaning shifting
  and feature extraction are commutable." "A representation is shift-invariant if shifting the input results
  in an identical representation."
- "Periodic-N shift-equivariance/invariance In some cases, the definitions in Eqns. 1, 2 may hold only when
  shifts (h, w) are integer multiples of N." "For example, periodic-2 shift-invariance means that even-pixel
  shifts produce an identical output, but odd-pixel shifts may not." (Relevant if the toy pools 2×2: a
  two-square shift and a one-square shift can behave differently.)
- Confidence: high.

**F-B4 How the claim is worded in careful sources.** Goodfellow: "partially translation invariant" (F-A4) and
"approximately invariant to small translations" (`toy-9.1-9.2-9.3-facts.md` F-D2). Chen et al.: "an approximate
equivariance to translations, but not to rotations" (F-A7). LeCun 1998: "some degree" and "a partial answer"
(F-B1). AutoAugment's "bake in translation invariance" (F-A6) shows the loose version appears even in strong
papers. Confidence: high.

---

## C. Visualizing and probing trained CNNs (toy 9.5)

**F-C1 Zeiler & Fergus 2014: deconvnet pictures, a fixed AlexNet, and the occlusion test.** Zeiler, M. D., &
Fergus, R. (2014). Visualizing and understanding convolutional networks. *ECCV 2014*, LNCS 8689, pp. 818-833.
DOI [10.1007/978-3-319-10590-1_53](https://doi.org/10.1007/978-3-319-10590-1_53). Read as arXiv:1311.2901v3 (28
Nov 2013) and checked against the authors' ECCV copy, https://cs.nyu.edu/~fergus/papers/zeilerECCV2014.pdf.
Section numbers match in both; figure numbers differ by one (arXiv Fig. 7 = ECCV Fig. 6). NYU, Courant Institute.
- What they claim as new (abstract): "We introduce a novel visualization technique that gives insight into the
  function of intermediate feature layers and the operation of the classifier." The occlusion test is not
  called novel; §1 says only: "We also perform a sensitivity analysis of the classifier output by occluding
  portions of the input image, revealing which parts of the scene are important for classification."
- The deconvnet: "uses a multi-layered Deconvolutional Network (deconvnet), as proposed by (Zeiler et al.,
  2011), to project the feature activations back to the input pixel space." Fig. 2 caption: "Our
  reconstructions are not samples from the model: they are reconstructed patterns from the validation set that
  cause high activations in a given feature map."
- Prior work they name (§1.1): "(Erhan et al., 2009) find the optimal stimulus for each unit by performing
  gradient descent in image space to maximize the unit's activation. This requires a careful initialization and
  does not give any information about the unit's invariances."
- **§4.1 "Architecture Selection":** "By visualizing the first and second layers of Krizhevsky et al. 's
  architecture (Fig. 6(b) & (d)), various problems are apparent. The first layer filters are a mix of extremely
  high and low frequency information, with little coverage of the mid frequencies. Additionally, the 2nd layer
  visualization shows aliasing artifacts caused by the large stride 4 used in the 1st layer convolutions. To
  remedy these problems, we (i) reduced the 1st layer filter size from 11x11 to 7x7 and (ii) made the stride of
  the convolution 2, rather than 4. This new architecture retains much more information in the 1st and 2nd
  layer features, as shown in Fig. 6(c) & (e). More importantly, it also improves the classification
  performance as shown in Section 5.1." (ECCV copy cites Fig. 5.)
- §5.1: the new model beat "their single model result by 1.7% (test top-5)"; combined models: "a test error of
  14.8%". (The arXiv text adds "the best published performance on this dataset"; the ECCV text instead says
  "an improvement of 1.6%" and notes Howard's data-augmentation results were close.)
- **§4.2 "Occlusion Sensitivity":** "With image classification approaches, a natural question is if the model
  is truly identifying the location of the object in the image, or just using the surrounding context. Fig. 7
  attempts to answer this question by systematically occluding different portions of the input image with a
  grey square, and monitoring the output of the classifier. The examples clearly show the model is localizing
  the objects within the scene, as the probability of the correct class drops significantly when the object is
  occluded."
- Fig. 7 caption (same in ECCV Fig. 6): "(d): a map of correct class probability, as a function of the
  position of the gray square. E.g. when the dog's face is obscured, the probability for "pomeranian" drops
  significantly. (e): the most probable label as a function of occluder position. E.g. in the 1st row, for
  most locations it is "pomeranian", but if the dog's face is obscured but not the ball, then it predicts
  "tennis ball". In the 2nd example, text on the car is the strongest feature in layer 5, but the classifier is
  most sensitive to the wheel. The 3rd example contains multiple objects. The strongest feature in layer 5
  picks out the faces, but the classifier is sensitive to the dog (blue region in (d)), since it uses multiple
  feature maps."
- The car example is the toy's honest point in their own figure: the strongest single feature map and the
  part the decision depends on can differ.
- Confidence: high.

**F-C2 Simonyan, Vedaldi & Zisserman 2013: gradient saliency maps.** Simonyan, K., Vedaldi, A., & Zisserman, A.
(2013). Deep inside convolutional networks: Visualising image classification models and saliency maps.
arXiv:1312.6034 (v2, 19 Apr 2014; ICLR 2014 workshop). Oxford, Visual Geometry Group.
- Abstract: "We consider two visualisation techniques, based on computing the gradient of the class score with
  respect to the input image. The first one generates an image, which maximises the class score [5], thus
  visualising the notion of the class, captured by a ConvNet. The second technique computes a class saliency
  map, specific to a given image and class." "Finally, we establish the connection between the gradient-based
  ConvNet visualisation methods and deconvolutional networks [13]." ([5] is Erhan et al. 2009; [13] is Zeiler &
  Fergus.)
- §3: "we would like to rank the pixels of I0 based on their influence on the score Sc(I0)." §3.1: "The
  computation of the image-specific saliency map for a single class is extremely quick, since it only requires
  a single back-propagation pass."
- Difference from the toy: a saliency map reads the gradient (a slope at one point); occlusion changes the
  picture and re-runs the network. The toy uses occlusion.
- Confidence: high.

**F-C3 Erhan et al. 2009 (activation maximization).** Erhan, D., Bengio, Y., Courville, A., & Vincent, P. (2009).
Visualizing higher-layer features of a deep network. Technical Report 1341, Université de Montréal. **Not read**
(no readable copy found). Described in Zeiler & Fergus §1.1 (F-C1) and Simonyan et al. §1: "Erhan et al. [5]
visualised deep models by finding an input image which maximises the neuron activity of interest by carrying out
an optimisation using gradient ascent in the image space." Confidence: medium (secondhand).

**F-C4 Olah, Mordvintsev & Schubert 2017, "Feature Visualization".** *Distill* 2(11), published 7 Nov 2017.
DOI [10.23915/distill.00007](https://doi.org/10.23915/distill.00007), https://distill.pub/2017/feature-visualization/
- What it is: "Feature visualization answers questions about what a network — or parts of a network — are
  looking for by generating examples." "Starting from random noise, we optimize an image to activate a
  particular neuron (layer mixed4a, unit 11)."
- Dataset examples vs optimization: "It turns out that optimization approach can be a powerful way to
  understand what a model is really looking for, because it separates the things causing behavior from things
  that merely correlate with the causes." But: "It's entirely possible for genuine examples to still mislead us
  by only showing us one "facet" of what a feature represents. Dataset examples have a big advantage here."
  "In contrast, optimization generally gives us just one extremely positive example".
- **Mixtures:** "Diversity also starts to brush on a more fundamental issue: while the examples above
  represent a mostly coherent idea, there are also neurons that represent strange mixtures of ideas. Below, a
  neuron responds to two types of animal faces, and also to car bodies." (Caption: "Optimization with
  diversity show cats, foxes, but also cars. Layer mixed4e, Unit 55".) "Examples like these suggest that
  neurons are not necessarily the right semantic units for understanding neural nets."
- The noise problem ("The Enemy of Feature Visualization"): "Instead, you end up with a kind of neural network
  optical illusion — an image full of noise and nonsensical high-frequency patterns that the network responds
  strongly to." "These patterns seem to be closely related to the phenomenon of adversarial examples."
- Conclusion: "By itself, feature visualization will never give a completely satisfactory understanding. We
  see it as one of the fundamental building blocks that, combined with additional tools, will empower humans
  to understand these systems."
- The 2017 article does not use the word "polysemantic" (searched); that word is from F-C5.
- Confidence: high.

**F-C5 Olah et al. 2020, "Zoom In": polysemantic neurons.** Olah, C., Cammarata, N., Schubert, L., Goh, G.,
Petrov, M., & Carter, S. (2020). Zoom In: An introduction to circuits. *Distill* 5(3), published 10 Mar 2020.
DOI [10.23915/distill.00024.001](https://doi.org/10.23915/distill.00024.001), https://distill.pub/2020/circuits/zoom-in/
- "This essay may be giving you an overly rosy picture: perhaps every neuron yields a nice,
  human-understandable concept if one seriously investigates it? Alas, this is not the case. Neural networks
  often contain "polysemantic neurons" that respond to multiple unrelated inputs. For example, InceptionV1
  contains one neuron that responds to cat faces, fronts of cars, and cat legs."
- "To be clear, this neuron isn't responding to some commonality of cars and cat faces. Feature visualization
  shows us that it's looking for the eyes and whiskers of a cat, for furry legs, and for shiny fronts of cars —
  not some subtle shared feature."
- "Despite this, polysemantic neurons are a major challenge for the circuits agenda, significantly limiting
  our ability to reason about neural networks." They attribute it to "superposition", "where a circuit spreads
  a feature across many neurons".
- Confidence: high. Scope: a large ImageNet network (InceptionV1); a 3×3 filter on 8×8 digits is far simpler,
  but the lesson (a unit's job is not guaranteed to match one word) carries.

**F-C6 Units vs. random directions: a mixed record.**
- Szegedy, C., Zaremba, W., Sutskever, I., Bruna, J., Erhan, D., Goodfellow, I., & Fergus, R. (2014). Intriguing
  properties of neural networks. ICLR 2014, arXiv:1312.6199. Abstract: "First, we find that there is no
  distinction between individual high level units and random linear combinations of high level units,
  according to various methods of unit analysis. It suggests that it is the space, rather than the individual
  units, that contains the semantic information in the high layers of neural networks."
- Bau, D., Zhou, B., Khosla, A., Oliva, A., & Torralba, A. (2017). Network Dissection: Quantifying
  interpretability of deep visual representations. *Proc. IEEE CVPR*, pp. 3319-3327, DOI
  [10.1109/CVPR.2017.354](https://doi.org/10.1109/CVPR.2017.354) (read as arXiv:1704.05796): "we use random
  unitary rotations of a learned representation to test whether interpretability of CNNs is an axis-independent
  property; we find that it is not".
- Olah 2017 reports both and says: "Our experience is broadly consistent with both results; we find that
  random directions often seem interpretable, but at a lower rate than basis directions."
- Plain reading: some filters line up with something we have a word for more often than chance would give;
  many don't, and the labels are ours. Confidence: high.

**F-C7 Adebayo et al. 2018: some saliency maps look right on a scrambled model.** Adebayo, J., Gilmer, J.,
Muelly, M., Goodfellow, I., Hardt, M., & Kim, B. (2018). Sanity checks for saliency maps. *NeurIPS* 31.
arXiv:1810.03292 (v3). Google Brain.
- Abstract: "We find that reliance, solely, on visual assessment can be misleading. Through extensive
  experiments we show that some existing saliency methods are independent both of the model and of the data
  generating process."
- **Model parameter randomization test** (§1): "compares the output of a saliency method on a trained model
  with the output of the saliency method on a randomly initialized untrained network of the same
  architecture." **Data randomization test:** "compares a given saliency method applied to a model trained on
  a labeled data set with the method applied to the same model architecture but trained on a copy of the data
  set in which we randomly permuted all labels."
- **The edge detector** (§1): "The edge detector does not depend on model or training data, and yet produces
  results that bear visual similarity with saliency maps. This goes to show that visual inspection is a poor
  guide in judging whether an explanation is sensitive to the underlying model and data."
- Which passed (contribution 3): "Of the methods tested, Gradients & GradCAM pass the sanity checks, while
  Guided BackProp & Guided GradCAM are invariant to higher layer parameters; hence, fail."
- §5.4: "the human observer is at risk of confirmation bias when interpreting the highlighted edges as an
  explanation of the class prediction."
- Digits are in it: Fig. 6 compares masks "for digit 0 from the MNIST test set for a CNN" trained on true vs
  random labels; §4: "The effect observed is particularly prominent for sparse inputs like MNIST where most of
  the input is zero".
- Scope: occlusion was **not** among the methods tested. Guided BackProp "builds on the "DeConvNet"
  explanation method [10]" (Zeiler & Fergus), and Adebayo report that Nie et al. found Guided BackProp and
  DeconvNet "seem to be performing partial input recovery" (Nie et al. not read).
- Confidence: high (Nie et al. medium, secondhand).

**F-C8 Hooker et al. 2019: covering pixels makes a picture the model never saw.** Hooker, S., Erhan, D.,
Kindermans, P.-J., & Kim, B. (2019). A benchmark for interpretability methods in deep neural networks. *NeurIPS*
32. arXiv:1806.10758 (v3).
- §1: "A commonly used strategy is to remove the supposedly informative features from the input and look at how
  the classifier degrades [30]. This method is cheap to evaluate but comes at a significant drawback. Samples
  where a subset of the features are removed come from a different distribution (as can be seen in Fig. 1).
  Therefore, this approach clearly violates one of the key assumptions in machine learning: the training and
  evaluation data come from the same distribution."
- §3: "The replacement value c can only be considered uninformative if the model is trained to learn it as
  such. Without retraining, it is unclear whether degradation in performance is due to the introduction of
  artifacts outside of the original training distribution or because we actually removed information."
- Their remedy is ROAR, "RemOve And Retrain"; their finding: "many popular interpretability methods produce
  estimates of feature importance that are not better than a random designation of feature importance."
  Removing is hard to do honestly: "With 90% of the inputs removed the network still achieves 63.53% accuracy
  compared to 76.68% on clean data" (ResNet-50, retrained).
- Confidence: high. This is the main source for the toy's occlusion caution.

**F-C9 Fong & Vedaldi 2017: what "cover it up" means changes the answer.** Fong, R. C., & Vedaldi, A. (2017).
Interpretable explanations of black boxes by meaningful perturbation. *Proc. IEEE ICCV*, pp. 3449-3457, DOI
[10.1109/ICCV.2017.371](https://doi.org/10.1109/ICCV.2017.371). Read as arXiv:1704.03296v4. Oxford.
- Abstract: "a number of image saliency methods have been developed to summarize where highly complex neural
  networks "look" in an image for evidence for their predictions." (Their scare quotes on "look".)
- They credit occlusion to Zeiler & Fergus: "visualizing the classification score drop when an image is
  occluded at fixed regions [19]" ([19] = Zeiler & Fergus 2014), and also cite "greedily graying out segments
  of an image until it is misclassified [21]" (Zhou et al. 2014).
- §4.1 "Meaningful image perturbations": "we are generally interested in simulating naturalistic or plausible imaging effect, leading to more
  meaningful perturbations and hence explanations. Since we do not have access to the image generation process,
  we consider three obvious proxies: replacing the region R with a constant value, injecting noise, and
  blurring the image".
- §4.3 "Dealing with artifacts": "This is not entirely surprising since neural networks are trained
  discriminatively on natural image statistics. While not all artifacts look "unnatural", nevertheless they form
  a subset of images that is sampled with negligible probability when the network is operated normally." And:
  "As noted before, the meaning of an explanation depends on the meaning of the changes applied to the input x".
- For the toy: the fill value is a choice. On optdigits a 0-filled square looks like erased ink (background);
  a mid-value square looks like a smudge of new ink. Those are different questions (fact-desk reasoning).
- Confidence: high.

**F-C10 Rudin 2019: "where" is not "what".** Rudin, C. (2019). Stop explaining black box machine learning models
for high stakes decisions and use interpretable models instead. *Nat. Mach. Intell.* 1, 206-215. DOI
[10.1038/s42256-019-0048-x](https://doi.org/10.1038/s42256-019-0048-x). Read as arXiv:1811.10154v3.
- §2: "Saliency maps are often considered to be explanatory. Saliency maps can be useful to determine what part
  of the image is being omitted by the classifier, but this leaves out all information about how relevant
  information is being used. Knowing where the network is looking within the image does not tell the user what
  it is doing with that part of the image". Fig. 2 caption: "Saliency does not explain anything except where
  the network is looking."
- "Demonstrating a method using explanations only for the correct class is misleading."
- Useful for the audience (nursing, pharmacy, law): the paper's subject is high-stakes decisions. Note Rudin
  herself uses "where the network is looking" as shorthand; the copy can too, if it adds that "where" isn't
  "why". Confidence: high.

**F-C11 What first-layer filters on digits looked like, in a primary source.** Simard et al. 2003 (F-A2), §3.1:
"The first feature layer extracts very simple features, which after training look like edge, ink, or
intersection detectors. We found that using fewer than 5 different features decreased performance, while using
more than 5 did not improve it." (5×5 kernels on 29×29 MNIST.) Note the hedge "look like". Zeiler & Fergus,
§4, on layer 2 of an ImageNet net: "Layer 2 responds to corners and other edge/color conjunctions." Confidence:
high.

**F-C12 Covering part of a digit can change its true label.** Shorten & Khoshgoftaar (F-A5, p. 16): "if the top
part of an '8' is randomly cropped out, it is not any different from a '6'." So in the occlusion toy, a score
drop for "8" when the top loop is covered can be the right answer for the new picture, not proof the network
"looked there". Combined with Hooker (F-C8), a score change mixes three things: the covered part mattered, the
picture is now unlike training data, or the picture now honestly shows a different digit. Confidence: high for
the quotes; the three-way split is the fact desk's synthesis.

---

## D. History drawer stories (Rummage's sidebar)

**D1 for toy 9.4: the Newton's warped letters (recommended).** In 1996, the team behind the handwriting
recognizer for Apple's Newton MessagePad trained their network on "random variations in stroke data" (small
changes in skew, rotation and stretch) during training only. They picked how much to warp "through
cross-validation experiments, as just the amount needed to yield optimum generalization", and then "examined a
number of such samples by eye to verify that they represent a natural range of variation." The figure shows one
handwritten "m" warped seven ways. Source: Yaeger, Lyon & Webb, NIPS 9, §3.5, p. 811 (F-A8). A salvage gremlin
and an old Newton: a natural pair. The checkable, true point: people looked at the copies to make sure each was
still the same letter, which is the toy's label rule done by hand.
- Backup A: AlexNet's random crops and mirror images, in the authors' words, "increases the size of our
  training set by a factor of 2048, though the resulting training examples are, of course, highly
  interdependent" (F-A3).
- Backup B: LeCun's team added 540,000 distorted digits to MNIST's 60,000 and test error fell from 0.95% to 0.8%,
  in the same number of training passes (F-A1).

**D2 for toy 9.5: looking at the filters fixed the network (recommended).** In 2013 Matthew Zeiler and Rob
Fergus looked at the first-layer filters of AlexNet, the 2012 ImageNet winner, and saw "a mix of extremely high
and low frequency information, with little coverage of the mid frequencies", plus "aliasing artifacts caused by
the large stride 4". They shrank the first filters from 11×11 to 7×7 and the stride from 4 to 2; the new network
beat AlexNet's single-model result by 1.7 points (top-5) (F-C1, §4.1 and §5.1). In the 2013 ImageNet challenge,
"The winner of the classification task was Clarifai", whose "network architectures were chosen using the
visualization technique of (Zeiler and Fergus, 2013)" (Russakovsky, O., et al. (2015). ImageNet Large Scale
Visual Recognition Challenge. *IJCV* 115, 211-252, DOI [10.1007/s11263-015-0816-y](https://doi.org/10.1007/s11263-015-0816-y),
read as arXiv:1409.0575, §5.1; its Table 6 lists Matthew Zeiler as the Clarifai entrant and 11.7% top-5 error).
Aggarwal's §9.4.2 "ZFNet" (p. 329) covers this network.
- Backup: the pomeranian. When Zeiler and Fergus slid a gray square over a photo of a Pomeranian with a ball,
  covering the dog's face (but not the ball) changed the answer to "tennis ball" (F-C1, Fig. 7 caption). Good
  for the occlusion toy, and honest: the same figure shows a car whose strongest feature map fired on text,
  while the decision hung on the wheel.

---

## Commonly misstated (the copy avoids these)

1. **"Data augmentation creates new data" / "free data."** It makes correlated copies ("highly
   interdependent", AlexNet) that carry the designer's belief about which changes don't matter ("a-priori
   knowledge", Simard). It can't add what's missing ("will create a golden retriever", Shorten) and helps only
   if the change truly keeps the answer (Chen et al.) (F-A3, F-A2, F-A5, F-A7, F-A9). Fine to say "cheap
   copies" or "made by changing real examples".
2. **"CNNs are translation invariant" / "convolution makes a network immune to shifts."** A convolution layer
   is (roughly) shift-equivariant: shift the input, the map shifts (LeCun 1998; Zhang's definitions). Stride
   and pooling break even that; a one-pixel shift can change a big network's answer up to 30% of the time
   (Azulay & Weiss). LeCun claimed "some degree" of invariance and "a partial answer" (F-B1 to F-B4).
3. **"Horizontal flips are always safe."** Safe for cats vs dogs, not for text or digits (Shorten, Goodfellow);
   helpful on CIFAR-10, not on MNIST (AutoAugment) (F-A4 to F-A6).
4. **"Flip a 6 and you get a 9."** It's a **180° rotation** (turning it upside down) that makes a 6 look like a
   9 (Goodfellow: "horizontal flips and 180° rotations", with b/d for flips and 6/9 for rotations). A top-bottom
   mirror of a 6 gives a backward 9 (F-A4, F-A10). The toy's own phrase "a 6 turned upside down" is right.
5. **"Each filter detects one concept" / "this filter is the loop detector."** Units can respond to "strange
   mixtures of ideas" (Olah 2017) or "multiple unrelated inputs" (Zoom In); earlier work found single units no
   more meaningful than random mixes (Szegedy), later work found them somewhat more meaningful (Bau). Primary
   sources hedge: filters "look like edge, ink, or intersection detectors" (Simard) (F-C4 to F-C6, F-C11).
6. **"A saliency map shows what the model is thinking" / "what it's looking at, so we know why."** Some popular
   maps look the same on a scrambled model and resemble a plain edge detector (Adebayo); "where" isn't "what
   it is doing with that part" (Rudin); Fong & Vedaldi put "look" in quotation marks (F-C7, F-C9, F-C10).
7. **"If covering a spot lowers the score, the model used that spot."** Covering makes an image unlike the
   training data (Hooker), the fill value changes the question (Fong & Vedaldi), and covering can truly change
   the digit, an 8 with its top gone is a 6 (Shorten) (F-C8, F-C9, F-C12).
8. **"Zeiler & Fergus invented occlusion testing" / "the deconvnet pictures show what a filter sees."** They
   claimed the deconvnet visualization as "novel" and called occlusion "a sensitivity analysis"; later papers
   cite them as the source (Fong & Vedaldi). Their reconstructions "are not samples from the model" but patterns
   from real images that excite a map, and later work questions how much of the deconvnet family reflects the
   model (F-C1, F-C7). Who first occluded inputs to probe a network is unverified.
9. **"LeCun's 1998 paper invented data augmentation."** Apple's Newton team published "stroke warping" in 1996
   and named earlier relatives (Chang & Lippmann's 1995 voice transformations; Simard's tangent methods); Baird's
   1990 defect models are older still (not read) (F-A8). LeCun 1998 is a famous early digits example, not the
   first.
10. **"Sanity Checks showed saliency maps don't work."** In that paper "Gradients & GradCAM pass the sanity
    checks"; Guided BackProp and Guided GradCAM fail. Occlusion wasn't tested (F-C7).
11. **"Olah et al. (2017) named polysemantic neurons."** The 2017 article says "strange mixtures of ideas"; the
    term appears in Zoom In (2020) (F-C4, F-C5).
12. **"Augmentation always helps."** Distortions "brought only marginal improvement" for LeCun's fully connected
    net; Cutout "lowers the accuracy significantly" on reduced SVHN (AutoAugment); under approximate invariance
    it "may not always be beneficial" (Chen et al.) (F-A1, F-A6, F-A7).
13. **"AlexNet trained on 2048 times more images."** The 2048 copies per image are "highly interdependent", and
    the paper gives no error figure for crops and flips, only "substantial overfitting" without them; the color
    trick gave "over 1%" top-1 (F-A3).
14. **"Train with shifted copies and the model is shift-proof."** Augmentation gives invariance "only for images
    that are very similar to typical images from the training set" (Azulay & Weiss); a partially invariant
    system is invariant for training patterns, not new ones (F-B2).

## Safe sentences (plain words, checked)

- Data augmentation means training on changed copies of your examples (shifted, slightly turned, stretched)
  that keep the same right answer.
- A change is safe only if it keeps the label true. Turn a 6 upside down and it reads as a 9; mirror a 2 and it
  is no longer a 2.
- Which changes are safe depends on the data: mirror images help with photos of animals and hurt with digits.
- The copies are cheap, but they aren't new observations. They teach the model what you already believe:
  "these changes don't matter."
- In 1998, LeCun's team added 540,000 distorted copies to MNIST's 60,000 digits; test error fell from 0.95% to
  0.8%.
- In 1996, Apple's Newton handwriting team warped letters at random during training and checked samples by eye
  to make sure they still looked like real handwriting.
- A convolution layer uses the same filter everywhere, so a shifted digit gives a shifted map. Pooling and
  strides blur that, and whole networks can still change their answer after a tiny shift.
- A feature map shows where one filter responded strongly. It does not tell you what the filter "means".
- Some filters respond to a mix of unrelated things; the name we give a filter is our guess.
- In an occlusion test you cover part of the picture and watch the answer change. A drop can mean the covered
  part mattered, or that the picture is now strange to the model, or that it now really is a different digit.
- In 2013 Zeiler and Fergus looked at AlexNet's first-layer filters, saw a problem, changed the filter size and
  stride, and got a better network.

## Could not verify (check before publishing these)

- Aggarwal §9.3.4 and §9.5.1 bodies (paywalled): his examples, wording, and which visualization methods he
  covers. Whether the preface's figure numbers (9.13, 9.16, 9.17) match the 2nd-edition body.
- Baird (1990) defect models (metadata only); Chang & Lippmann (1995) and Drucker et al.'s boosting with
  distortions (seen only as cited by Yaeger and LeCun).
- Erhan et al. (2009) technical report; Nie et al. (2018) on DeconvNet and Guided BackProp (seen only as cited).
- Who first occluded inputs to probe a trained network; Zeiler & Fergus are the standard citation.
- Whether Clarifai was Zeiler's company in 2013 (the ILSVRC paper lists him as the entrant; company status not
  checked here). The copy can say "an entry by Matthew Zeiler called Clarifai".
- Page numbers: Goodfellow §7.4 (read from HTML footers); LeCun 1998 (pages of the authors' 46-page copy, not
  the journal's); Zeiler & Fergus (arXiv v3 and the authors' 15-page ECCV copy, not the LNCS pagination).
- The AlexNet "interdependent" hyphen (line break in the PDF).

## Sources

Full citations with DOIs sit in each fact above. Reading copies used: Aggarwal contents
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 and preview
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_9 · LeCun et al. 1998
http://vision.stanford.edu/cs598_spring07/papers/Lecun98.pdf · Simard et al. 2003
https://www.microsoft.com/en-us/research/wp-content/uploads/2003/08/icdar03.pdf · AlexNet
https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf ·
Goodfellow et al. §7.4 https://www.deeplearningbook.org/contents/regularization.html · Shorten & Khoshgoftaar
https://journalofbigdata.springeropen.com/counter/pdf/10.1186/s40537-019-0197-0.pdf · AutoAugment
arXiv:1805.09501 · Chen et al. arXiv:1907.10905 · Yaeger et al.
https://proceedings.nips.cc/paper_files/paper/1996/file/81e5f81db77c596492e6f1a5a792ed53-Paper.pdf · Azulay &
Weiss arXiv:1805.12177 · Zhang arXiv:1904.11486 · Zeiler & Fergus arXiv:1311.2901 and
https://cs.nyu.edu/~fergus/papers/zeilerECCV2014.pdf · Russakovsky et al. arXiv:1409.0575 · Simonyan et al.
arXiv:1312.6034 · Olah et al. 2017 https://distill.pub/2017/feature-visualization/ · Olah et al. 2020
https://distill.pub/2020/circuits/zoom-in/ · Szegedy et al. arXiv:1312.6199 · Bau et al. arXiv:1704.05796 ·
Adebayo et al. arXiv:1810.03292 · Hooker et al. arXiv:1806.10758 · Fong & Vedaldi arXiv:1704.03296 · Rudin
arXiv:1811.10154. DOIs and page ranges for LeCun, Simard, Zeiler & Fergus, Russakovsky, AutoAugment, AlexNet
(CACM), Shorten, both Distill articles, Fong & Vedaldi, Bau and Rudin were checked against Crossref; Chen et al.
against the JMLR page.

---

## Quote verification (fact desk, 24 Dec 2026)

Every quote above was copied from the source's own text and re-checked against it, by searching the extracted
text for the passage:
- **PDF text (pdftotext / PyMuPDF), direct:** Springer front matter and preview (Aggarwal); LeCun et al. 1998
  (Stanford copy; the yann.lecun.com copy has no usable text layer); Simard et al. 2003; AlexNet; Shorten &
  Khoshgoftaar (page numbers confirmed per page); AutoAugment; Chen et al.; Azulay & Weiss; Zhang; Zeiler &
  Fergus (arXiv v3, and the §4.1, §4.2, Fig. 6/7 caption and §5.1 passages re-checked in the ECCV copy);
  Russakovsky et al.; Simonyan et al.; Szegedy et al.; Bau et al.; Adebayo et al.; Hooker et al.; Fong &
  Vedaldi; Rudin.
- **Page image, direct:** Yaeger et al. 1996 §3.5 (p. 811), because the PDF is a scan with OCR errors
  ("alipect" for "aspect"); the quote follows the printed page.
- **HTML text, direct:** Olah et al. 2017 and Olah et al. 2020 (distill.pub); Goodfellow et al. §7.4
  (deeplearningbook.org).
- **Not quoted from the original:** Erhan et al. 2009, Nie et al. 2018, Chang & Lippmann 1995, Drucker et al.,
  Baird 1990 (each marked secondhand or metadata-only above).

## Builder's spot-check (cnn2 builder, 24 Dec 2026)

Re-read against the sources' own text, independently of the fact desk: Goodfellow et al. §7.4, both the
"translating the training images a few pixels" sentence and the "One must be careful … "6" and "9," so
horizontal flips and 180◦ rotations are not appropriate" sentence (deeplearningbook.org HTML); AlexNet §4.1,
"label-preserving transformations" and "a factor of 2048, though the resulting training examples are, of course,
highly inter- dependent" (NeurIPS PDF; the hyphen falls at a line break); Zeiler & Fergus §4.2 "Occlusion
Sensitivity" (the grey-square sentence), the Fig. 7 caption ("pomeranian" → "tennis ball") and §4.1's
"little coverage of the mid frequencies" (arXiv 1311.2901v3). All matched word for word.
