# Toys 9.1-9.3 facts packet: "Sliding Filters", "Padding and Strides", "Pool It Down"

*v1.0 · 24 Dec 2026 · fact desk for toys 9.1-9.3 (Sliding Filters, Padding and Strides, Pool It Down)*

*This file holds sources, not copy. Every fact was checked against the source named on 24 Dec 2026 unless its
confidence line says otherwise. Quotes are copied from the source. Where I read a scan, I checked the quote
against the page image, not only the OCR.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source seen only in part. **Low / unverified**: widely
repeated, but not checked. Those are collected at the end.

**Verified elsewhere, not redone:** neocognitron rectifiers, AlexNet ReLU, Aggarwal record (`toy-01-facts.md`).

---

## 0. The companion textbook (Aggarwal, 2nd ed., Chapter 9)

**F0.1 Where the toys' ideas live (2nd-ed numbering).** From Springer's free front matter, which prints the
full contents: https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1. Chapter 9 "Convolutional Neural
Networks", pp. 305-360, DOI [10.1007/978-3-031-29642-0_9](https://doi.org/10.1007/978-3-031-29642-0_9).

| Toy idea | Section (title as printed) | Starts p. |
|---|---|---|
| History, cats, neocognitron | 9.1 Introduction; 9.1.1 Historical Perspective and Biological Inspiration | 305 |
| Sliding filter (9.1) | 9.2 The Basic Structure of a Convolutional Network | 307 |
| Padding; strides (9.2) | 9.2.1 Padding; 9.2.2 Strides | 312; 313 |
| ReLU; pooling (9.3) | 9.2.3 The ReLU Layer; 9.2.4 Pooling | 315; 315 |
| Stacking into features | 9.2.6 The Interleaving between Layers; 9.2.7 Hierarchical Feature Engineering | 317; 320 |
| Overlapping pooling | 9.4.1 AlexNet | 327 |

- Confidence: high for numbers, titles and pages.

**F0.2 What pp. 305-306 say.** Springer's free preview (https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_9)
shows the first two pages; the padding, stride and pooling sections are paywalled and were not read.
- "A convolution operation is a dot-product operation between a grid-structured set of weights and similar
  grid-structured inputs drawn from different spatial localities in the input volume."
- "The early motivation for convolutional neural networks was derived from experiments by Hubel and Wiesel on
  a cat's visual cortex [223]." "For example, vertical edges cause some neuronal cells to be excited, whereas
  horizontal edges cause other neuronal cells to be excited."
- "Based on these biological inspirations, the earliest neural model was the neocognitron [132]. Based on this
  architecture, one of the first convolutional architectures, referred to as LeNet-5 [285], was developed."
- Confidence: high. **Copy caution:** LeCun's 1989 zip-code network (F-B2) came before LeNet-5. Don't write
  "LeNet-5 was the first CNN".

---

## A. Hubel and Wiesel and the cat's visual cortex

**F-A1 The 1959 paper.** Hubel, D. H., & Wiesel, T. N. (1959). Receptive fields of single neurones in the
cat's striate cortex. *J. Physiol.* 148(3), 574-591. DOI [10.1113/jphysiol.1959.sp006308](https://doi.org/10.1113/jphysiol.1959.sp006308).
PMC1363130 is a scan. I read the full-text reprint the journal ran for the 50th anniversary, *J. Physiol.*
587(12), 2722-2732 (2009), https://pmc.ncbi.nlm.nih.gov/articles/PMC2718232/, which prints the summary as
its "Abstract". Wilmer Institute, Johns Hopkins, Baltimore.
- **What they did:** recorded single cells (tungsten microelectrodes, extracellular) in the striate (primary
  visual) cortex of anaesthetized, paralysed cats, and lit the retinas with spots and slits. 24 cats; 45 units.
- Abstract: "Recordings were made from single cells in the striate cortex of lightly anaesthetized cats. The
  retinas were stimulated separately or simultaneously with light spots of various sizes and shapes."
  "Restricted retinal areas which on illumination influenced the firing of single cortical units were called
  receptive fields. These fields were usually subdivided into mutually antagonistic excitatory and inhibitory
  regions." "Excitatory and inhibitory regions, as mapped by stationary stimuli, were arranged within a
  receptive field in a side-by-side fashion with a central area of one type flanked by antagonistic areas."
  "Receptive fields could be oriented in a vertical, horizontal or oblique manner. Effective driving of a unit
  required a stimulus specific in form, size, position and orientation, based on the arrangement of excitatory
  and inhibitory regions within receptive fields."
- Methods: "Animals were anaesthetized with intraperitoneal thiopental sodium (40 mg kg−1) and light
  anaesthesia was maintained throughout the experiment by additional intraperitoneal injections. The eyes were
  immobilized by continuous intravenous injection of succinylcholine".
- **Two ways of showing light.** (1) "A multibeam ophthalmoscope designed by Talbot & Kuffler (1952) was used
  for stimulation and viewing the retina of the left eye" (light shone straight onto the retina). (2) For the
  two-eye studies: "The animal faced a large screen covering most of the visual field. On this screen light
  spots of various sizes and shapes were projected."
- Edges, in their 1959 words: "Such a boundary between light and darkness, when properly positioned and
  oriented, was often an effective type of stimulus." Discussion: "The forms of stimulus used in these studies
  were usually simple, consisting of slit-shaped spots of light and boundaries between light and darkness.
  Position and orientation were critical".
- Confidence: high.

**F-A2 The 1962 paper: "simple" and "complex".** Hubel, D. H., & Wiesel, T. N. (1962). Receptive fields,
binocular interaction and functional architecture in the cat's visual cortex. *J. Physiol.* 160(1), 106-154.
DOI [10.1113/jphysiol.1962.sp006837](https://doi.org/10.1113/jphysiol.1962.sp006837). PMC1359523 (scan). Read
in a full scan, https://papers.baulab.info/papers/also/HubelWiesel-1962.pdf, quotes checked on the page images.
- Setup: "forty acutely prepared cats, anaesthetized with thiopental sodium"; "paralysed with succinylcholine
  to stabilize the eyes." "The animal faced a wide tangent screen at a distance of 1·5 m, and various patterns
  of white light were shone on the screen by a tungsten-filament projector." 303 cells; 233 simple.
- **Simple (p. 110):** "these fields were termed 'simple' because like retinal and geniculate fields (1) they
  were subdivided into distinct excitatory and inhibitory regions; (2) there was summation within the separate
  excitatory and inhibitory parts; (3) there was antagonism between excitatory and inhibitory regions; and (4)
  it was possible to predict responses to stationary or moving spots of various shapes from a map of the
  excitatory and inhibitory areas."
- **Complex (p. 113):** "Unlike cells with simple fields, these responded to variously-shaped stationary or
  moving forms in a way that could not be predicted from maps made with small circular spots."
- **Position tolerance, yes (Summary point 4, p. 151):** "Receptive fields were termed complex when the
  response to light could not be predicted from the arrangements of excitatory and inhibitory regions. … The
  stimuli that were most effective in activating cells with simple fields—slits, edges, and dark bars—were
  also the most effective for cells with complex fields. The orientation of a stimulus for optimum response was
  critical, just as with simple fields. Complex fields, however, differed from simple fields in that a stimulus
  was effective wherever it was placed in the field, provided that the orientation was appropriate." And
  (p. 117): "The variation is small (relative to the size of the receptive field) in the simple fields, large
  in the complex." Complex fields were larger on average (Summary point 5).
- **Hierarchy proposal (p. 143):** "the correspondence between simple and complex fields noted in Part I
  suggests that cells with complex fields are of higher order, having cells with simple fields as their
  afferents. These simple fields would all have identical axis orientation, but would differ from one another
  in their exact retinal positions." (Text-fig. 20: three staggered simple cells feeding one complex cell.)
  **Their caveat (p. 144):** "Proposals such as those of Text-figs. 19 and 20 are obviously tentative and
  should not be interpreted literally. It does, at least, seem probable that simple receptive fields represent
  an early stage in cortical integration, and the complex ones a later stage."
- Confidence: high. This is the biological ancestor of "filter, then pool": many same-angle detectors at
  shifted positions feeding one cell that stops caring exactly where the line is.

**F-A3 The glass-slide story, in Hubel's words.** Hubel, D. H. (8 Dec 1981). Evolution of ideas on the primary
visual cortex, 1955-1978: a biased historical account. Nobel lecture,
https://www.nobelprize.org/uploads/2018/06/hubel-lecture.pdf (pp. 26-28 of the printed lecture). A related
Hubel (1982), "Exploration of the primary visual cortex, 1955-78", *Nature* 299, 515-524, DOI
[10.1038/299515a0](https://doi.org/10.1038/299515a0), was checked for metadata only, not compared with the lecture.
- Apparatus (p. 26): "A piece of apparatus resembling a small cyclotron held the anesthetized and paralyzed cat
  with its head facing almost directly upwards. A modified ophthalmoscope projected a background light and a
  spot stimulus onto the retina." Spot plates slid into a slot "just as one puts a slide into a slide
  projector. To obtain a black spot on a light background one used a piece of glass like a microscope slide,
  onto which a black dot had been glued."
- The moment (pp. 27-28): "Our first real discovery came about as a surprise. We had been doing experiments for
  about a month. We were still using the Talbot-Kuffler ophthalmoscope and were not getting very far: the cells
  simply would not respond to our spots and annuli. … The cell in question lasted 9 hours, and by the end we
  had a very different feeling about what the cortex might be doing. For 3 or 4 hours we got absolutely
  nowhere. Then gradually we began to elicit some vague and inconsistent responses by stimulating somewhere in
  the midperiphery of the retina. We were inserting the glass slide with its black spot into the slot of the
  ophthalmoscope when suddenly over the audiomonitor the cell went off like a machine gun. After some fussing
  and fiddling we found out what was happening. The response had nothing to do with the black dot. As the glass
  slide was inserted its edge was casting onto the retina a faint but sharp shadow, a straight dark line on a
  light background. That was what the cell wanted, and it wanted it, moreover, in just one narrow range of
  orientations."
- After (p. 28): "It took us months to convince ourselves that we weren't at the mercy of some optical
  artifact". The cells they understood first, "we later called them "simple cells"".
- **Not in his words:** slides of pictures on a screen the cat watched; the cell firing "when they changed
  slides"; an awake cat; "the first cell"; "edge detector". In his telling: an ophthalmoscope lighting the
  retina of an anaesthetized cat, about a month in, and the shadow of the slide's edge at one orientation.
  "Slide projector" is only his analogy for how the plates slid in. He does not say which cell type it was.
- Confidence: high.

**F-A4 The 1981 Nobel Prize in Physiology or Medicine.** https://www.nobelprize.org/prizes/medicine/1981/summary/
(read via its HTML): "The Nobel Prize in Physiology or Medicine 1981 was divided, one half awarded to Roger W.
Sperry "for his discoveries concerning the functional specialization of the cerebral hemispheres", the other
half jointly to David H. Hubel and Torsten N. Wiesel "for their discoveries concerning information processing
in the visual system"". Prize share 1/4 each for Hubel and Wiesel. Confidence: high.

**F-A5 Their words: slits, edges, bars, orientation. Not "edge detector".**
- 1962 Summary point 3: the best stimuli "were long narrow rectangles of light (slits), straight-line borders
  between areas of different brightness (edges), and dark rectangular bars against a light background." Cells
  are described by their "receptive-field axis". "Edge" names a *stimulus*; the cells are never "detectors".
- The only "edge detector" in the 1962 paper is a frog result they did *not* find (p. 150): "We have not, for
  example, seen 'erasible' responses or found 'convex edge detectors'", citing Lettvin, Maturana, McCulloch &
  Pitts (1959), "What the frog's eye tells the frog's brain", *Proc. IRE* 47, 1940-1951 (not read). The same
  McCulloch and Pitts as toy 1.
- Later refinements, brief: Hubel (Nobel lecture, p. 34): "In the monkey a major difficulty with the
  hierarchical scheme as outlined here is the relative scarcity of simple cells". Goodfellow et al. §9.10
  (book in F-C1): "our cartoon picture of "simple cells" and "complex cells" might create a nonexistent
  distinction", and "Reverse correlation shows us that most V1 cells have weights that are described by Gabor
  functions." No primary spatial-frequency source checked.
- Confidence: high for wording; medium for the refinements.

**F-A6 Kitten caution.** Neither paper gives the cats' ages in the parts I read. Hubel and Wiesel's famous
*kitten* experiments (one eye closed early in life) are a separate, later line of work, not checked here. If
Siggy says "scientists learned this from cats", keep it to cats.

---

## B. Fukushima's neocognitron and LeCun's 1989 network

**F-B1 The neocognitron (1980).** Fukushima, K. (1980). Neocognitron: A self-organizing neural network model
for a mechanism of pattern recognition unaffected by shift in position. *Biological Cybernetics* 36(4), 193-202
(April 1980; received 28 October 1979). DOI [10.1007/BF00344251](https://doi.org/10.1007/BF00344251). NHK
Broadcasting Science Research Laboratories, Tokyo. Read: Springer page and the full paper (scan,
https://www.cs.princeton.edu/courses/archive/spring08/cos598B/Readings/Fukushima1980.pdf).
- **Abstract, as printed** (checked on the page image): "A neural network model for a mechanism of visual
  pattern recognition is proposed in this paper. The network is self-organized by "learning without a
  teacher", and acquires an ability to recognize stimulus patterns based on the geometrical similarity
  (Gestalt) of their shapes without affected by their positions. This network is given a nickname
  "neocognitron". After completion of self-organization, the network has a structure similar to the hierarchy
  model of the visual nervous system proposed by Hubel and Wiesel. The network consists of an input layer
  (photoreceptor array) followed by a cascade connection of a number of modular structures, each of which is
  composed of two layers of cells connected in a cascade. The first layer of each module consists of
  "S-cells", which show characteristics similar to simple cells or lower order hypercomplex cells, and the
  second layer consists of "C-cells" similar to complex cells or higher order hypercomplex cells. The afferent
  synapses to each S-cell have plasticity and are modifiable. The network has an ability of unsupervised
  learning: We do not need any "teacher" during the process of self-organization, and it is only needed to
  present a set of stimulus patterns repeatedly to the input layer of the network. The network has been
  simulated on a digital computer. After repetitive presentation of a set of stimulus patterns, each stimulus
  pattern has become to elicit an output only from one of the C-cells of the last layer, and conversely, this
  C-cell has become selectively responsive only to that stimulus pattern. That is, none of the C-cells of the
  last layer responds to more than one stimulus pattern. The response of the C-cells of the last layer is not
  affected by the pattern's position at all. Neither is it affected by a small change in shape nor in size of
  the stimulus pattern." (Springer's web abstract has two typos, "consits" and "one of the C-cell".)
- **It already shared weights across positions (p. 194):** "It is assumed that all the cells in a single
  cell-plane have input synapses of the same spatial distribution, and only the positions of the presynaptic
  cells are shifted in parallel from cell to cell. Hence, all the cells in a single cell-plane have receptive
  fields of the same function, but at different positions." One filter, slid across the image.
- **C-cells tolerate small shifts (p. 196):** S-to-C connections "are fixed and unmodifiable", set so "that the
  C-cell will respond strongly whenever at least one S-cell in its connecting area yields a large output.
  Hence, even if a stimulus pattern which has elicited a large response from a C-cell is shifted a little in
  position, the C-cell will keep responding as before". (A fixed weighted sum through a saturating function,
  not a max.)
- **How it learned: no teacher, no backpropagation.** Each time, "representative" S-cells (the strongest in a
  neighborhood, at most one per cell-plane) have their input synapses "reinforced", and their whole plane
  copies the change. Goodfellow et al. (§9.10, p. 361): it "incorporated most of the model architecture design
  elements of the modern convolutional network but relied on a layer-wise unsupervised clustering algorithm."
- **What it recognized:** 16×16 input; S-cells read 5×5 patches; 24 cell-planes per layer. "we have presented
  five stimulus patterns "0", "1", "2", "3", and "4" … repeatedly to the input layer U0. The positions of
  presentation of these stimulus patterns have been randomly shifted at every presentation." Each was shown 20
  times. Ten digits worked only with careful tuning; "a small deviation of the values of the parameters … has
  critically influenced upon the ability of the self-organized network", blamed on too few cell-planes and "the
  lack of memory capacity of our computer."
- **1979 versions (cited by the 1980 paper, footnote 1):** Fukushima (1979a), "Self-organization of a neural
  network which gives position-invariant response" (in Japanese), Pap. Tech. Group MBE 78-109, IECE Japan; and
  (1979b) the same title in English, *Proc. 6th IJCAI*, Tokyo, 20-23 Aug 1979, pp. 291-293
  (https://ijcai.org/proceedings/1979/66). A *Trans. IECE* J62-A(10), 658-665 (1979) paper listed on Wikipedia
  is **not verified**.
- Confidence: high.

**F-B2 LeCun et al. 1989: backpropagation through shared filters.** LeCun, Y., Boser, B., Denker, J. S.,
Henderson, D., Howard, R. E., Hubbard, W., & Jackel, L. D. (1989). Backpropagation applied to handwritten zip
code recognition. *Neural Computation* 1(4), 541-551. DOI [10.1162/neco.1989.1.4.541](https://doi.org/10.1162/neco.1989.1.4.541).
AT&T Bell Laboratories. Scan at http://yann.lecun.com/exdb/publis/pdf/lecun-89e.pdf; pp. 541-546 read on
the page images.
- Abstract: "A single network learns the entire recognition operation, going from the normalized image of the
  character to the final classification." 9298 digits from U.S. mail through the Buffalo, NY post office, 7291
  for training and 2007 for testing, each scaled to 16×16. "All of the connections in the network are adaptive,
  although heavily constrained, and are trained using backpropagation."
- **Shared weights, feature maps (p. 544):** "The detection of a particular feature at any location on the input
  can be easily done using the "weight sharing" technique. Weight sharing was described in Rumelhart et al.
  (1986) for the so-called T-C problem and consists in having several connections (links) controlled by a
  single parameter (weight)." "In our case, the first hidden layer is composed of several planes that we call
  feature maps. All units in a plane share the same set of weights, thereby detecting the same feature at
  different locations." "The function performed by a feature map can thus be interpreted as a nonlinear
  subsampled convolution with a 5 by 5 kernel."
- **Stride 2, no pooling layer (p. 544):** "For units in layer H1 that are one unit apart, their receptive
  fields (in the input layer) are two pixels apart. Thus, the input image is undersampled and some position
  information is eliminated." H1 is 12 feature maps of 8×8.
- **Padding with −1, not 0 (pp. 544-545):** "Connections extending past the boundaries of the input plane take
  their input from a virtual background plane whose state is equal to a constant, predetermined background
  level, in our case −1". (Images were scaled to −1…1, so −1 is blank background.) Padding width not stated;
  16 → 8 with a 5×5 filter at stride 2 works with 2 on each side (my arithmetic, F-C2).
- **It cites Fukushima (p. 544):** "approximate position information must be preserved, to allow the next
  levels to detect higher order, more complex features (Fukushima 1980; Mozer 1987)".
- Goodfellow §9.10: "LeCun et al. (1989) developed the modern convolutional network by applying the same
  training algorithm to 2-D convolution applied to images" (after Lang & Hinton's 1988 1-D networks). High.

**F-B3 Who invented the CNN, and who coined the name? Sources differ; the name is unsettled.**
- Schmidhuber (2015), *Neural Networks* 61, 85-117 (arXiv:1404.7828, §5.4): the neocognitron "introduced
  convolutional NNs (today often called CNNs or convnets)". Goodfellow says "most of the … design elements"
  with different training (F-B1).
- No reliable source I found settles who first wrote "convolutional neural network". The LeCun 1989 pages I read
  say "feature maps" and "subsampled convolution", not "convolutional network".
- Safe framing: Fukushima built the architecture (shared filters, then shift-tolerant layers, stacked); LeCun's
  group trained that kind of network end to end with backpropagation.
- Confidence: medium. **Caution:** Schmidhuber §5.8 says the 1989 work "introduced the MNIST data set"; the
  1989 paper used U.S. Postal Service zip codes. Don't import that line.

---

## C. The arithmetic (toys 9.1 and 9.2)

**F-C1 Deep learning's "convolution" is usually cross-correlation (no flip).** Goodfellow, I., Bengio, Y., &
Courville, A. (2016). *Deep Learning*. MIT Press. Ch. 9, https://www.deeplearningbook.org/contents/convnets.html
(the site's HTML; page numbers are the book's).
- §9.1, p. 329: "many neural network libraries implement a related function called the cross-correlation, which
  is the same as convolution but without flipping the kernel". "Many machine learning libraries implement
  cross-correlation but call it convolution." Why it rarely matters: "the learning algorithm will learn the
  appropriate values of the kernel in the appropriate place".
- Dumoulin & Visin (F-C2), footnote 2: "While there is a distinction between convolution and cross-correlation
  from a signal processing perspective, the two become interchangeable when the kernel is learned."
- Toy note: with a hand-set filter like Sobel (§E), flipping reverses the output's sign; with learned filters it
  doesn't matter. Confidence: high.

**F-C2 Output size: floor((n + 2p − k) / s) + 1.** Dumoulin, V., & Visin, F. (2016). A guide to convolution
arithmetic for deep learning. arXiv:1603.07285 (v2, 11 Jan 2018), https://arxiv.org/abs/1603.07285. They
write i input, k kernel, p zero padding, s stride, o output, per axis.
- "Relationship 1. For any i and k, and for s = 1 and p = 0, o = (i − k) + 1."
- "Relationship 2. For any i, k and p, and for s = 1, o = (i − k) + 2p + 1."
- "Relationship 5. For any i, k and s, and for p = 0, o = ⌊(i − k)/s⌋ + 1." "The floor function accounts for
  the fact that sometimes the last possible step does not coincide with the kernel reaching the end of the
  input, i.e., some input units are left out".
- "Relationship 6. For any i, k, p and s, o = ⌊(i + 2p − k)/s⌋ + 1." The toy's formula, with n = i.
- **Half (same):** Relationship 3, odd k = 2n + 1, s = 1, p = ⌊k/2⌋ = n gives o = i. "This is sometimes
  referred to as half (or same) padding." **Full:** Relationship 4, p = k − 1, s = 1 gives o = i + (k − 1).
  "This is sometimes referred to as full padding, because in this setting every possible partial or complete
  superimposition of the kernel on the input feature map is taken into account."
- **"Valid"** is MATLAB's name (D&V say "no zero padding"). Goodfellow §9.5, pp. 343-344: "In MATLAB
  terminology, this is called valid convolution", output "of width m − k + 1"; "MATLAB calls this same
  convolution"; "full convolution … resulting in an output image of width m + k − 1".
- Worked examples (computed, 24 Dec 2026):

| n | k | p | s | Output | Note |
|---|---|---|---|---|---|
| 5 | 3 | 0 | 1 | 3 | valid |
| 5 | 3 | 1 | 1 | 5 | same (half) |
| 5 | 3 | 2 | 1 | 7 | full |
| 7 | 3 | 0 | 2 | 3 | |
| 6 | 3 | 1 | 2 | 3 | D&V Fig. 2.7; n = 5 also gives 3 (the floor) |
| 16 | 5 | 2 | 2 | 8 | LeCun 1989 H1 (padding width inferred) |

- Confidence: high.

**F-C3 Why pad: the border gets fewer looks, and the picture shrinks.**
- Goodfellow §9.5, p. 343: "Without this feature, the width of the representation shrinks by one pixel less than
  the kernel width at each layer. Zero padding the input allows us to control the kernel width and the size of
  the output independently." P. 344, on same padding: "The input pixels near the border, however, influence
  fewer output pixels than the input pixels near the center. This can make the border pixels somewhat
  underrepresented in the model." Pp. 344-345: "Usually the optimal amount of zero padding (in terms of test set
  classification accuracy) lies somewhere between "valid" and "same" convolution."
- Coverage (computed; 5×5 input, 3×3 filter, stride 1): no padding, a corner pixel is inside **1** filter
  position and the centre pixel inside **9**; padding 1, corner 4 and centre 9; padding 2, all 9.
- Real example: VGG (Simonyan & Zisserman, ICLR 2015, arXiv:1409.1556): "the spatial padding of conv. layer input
  is such that the spatial resolution is preserved after convolution, i.e. the padding is 1 pixel for 3 × 3
  conv. layers." Zero is the usual pad, not the only one (LeCun 1989 used −1, F-B2). Confidence: high.

**F-C4 Stride: skipping positions.** Goodfellow §9.5, p. 343: "We refer to s as the stride of this downsampled
convolution." D&V §1.1: "moving the kernel by hops of two is equivalent to moving the kernel by hops of one but
retaining only odd output elements". Goodfellow adds (Fig. 9.12) that the compute-then-discard route "is
computationally wasteful". AlexNet's first layer: "96 kernels of size 11 × 11 × 3 with a stride of 4 pixels".
LeCun 1989 used stride 2 (F-B2). Confidence: high.

---

## D. Pooling (toy 9.3)

**F-D1 Max and average pooling.** Goodfellow §9.3, p. 335: "A pooling function replaces the output of the net at
a certain location with a summary statistic of the nearby outputs. For example, the max pooling (Zhou and
Chellappa, 1988) operation reports the maximum output within a rectangular neighborhood. Other popular pooling
functions include the average of a rectangular neighborhood". D&V §1.2: "Pooling operations reduce the size of
feature maps by using some function to summarize subregions, such as taking the average or the maximum value."
D&V's size rule: "Relationship 7. For any i, k and s, o = ⌊(i − k)/s⌋ + 1. This relationship holds for any type
of pooling" (they assume no padding for pooling).
- The common 2×2, stride 2: VGG: "Max-pooling is performed over a 2 × 2 pixel window, with stride 2." Computed:
  4×4 → 2×2, 6×6 → 3×3, 5×5 → 2×2 (the last row and column are never looked at). Confidence: high.

**F-D2 "Approximately invariant to small translations".** Goodfellow §9.3, p. 336: "In all cases, pooling helps
to make the representation approximately invariant to small translations of the input. Invariance to translation
means that if we translate the input by a small amount, the values of most of the pooled outputs do not change."
"Invariance to local translation can be a useful property if we care more about whether some feature is present
than exactly where it is." The limit: "In other contexts, it is more important to preserve the location of a
feature."
- Their Fig. 9.8 (max pool width 3, stride 1, input shifted one pixel): "Every value in the bottom row has
  changed, but only half of the values in the top row have changed". "Approximately", "small" and "most" all
  carry weight.
- §9.10 links it to the cat: complex cells "are invariant to small shifts in the position of the feature. This
  inspires the pooling units of convolutional networks." Confidence: high.

**F-D3 How much shift tolerance, really.** Azulay, A., & Weiss, Y. (2019). Why do deep convolutional networks
generalize so poorly to small image transformations? *JMLR* 20(184), 1-25. https://jmlr.org/papers/v20/19-519.html
- Abstract: "Convolutional Neural Networks (CNNs) are commonly assumed to be invariant to small image
  transformations: either because of the convolutional architecture or because they were trained using data
  augmentation. Recently, several authors have shown that this is not the case: small translations or
  rescalings of the input image can drastically change the network's prediction." "Specifically, we show that
  the convolutional architecture does not give invariance since architectures ignore the classical sampling
  theorem".
- P. 2: "We show that the chance that a CNN output on a randomly chosen image will change after translating
  downward by a single pixel can be as high as 30%." P. 7: "This intuition ignores the subsampling operation
  which is prevalent in modern CNNs, also known as "stride"." (InceptionResNetV2's "subsampling factor is 60".)
- Confidence: high. These are large ImageNet networks; the toy can show the effect in miniature (shift by 1 and
  some pooled values change; shift by the stride and the pooled map simply moves).

**F-D4 Max pooling and aliasing.** Zhang, R. (2019). Making convolutional networks shift-invariant again. *Proc.
36th ICML*, PMLR 97. arXiv:1904.11486. Abstract: "Modern convolutional networks are not shift-invariant, as small
input shifts or translations can cause drastic changes in the output. Commonly used downsampling methods, such
as max-pooling, strided-convolution, and average-pooling, ignore the sampling theorem." Intro: "Our simple
observation is that max-pooling is inherently composed of two operations: (1) evaluating the max operator
densely and (2) naive subsampling." His fix blurs between the two. Confidence: high.

**F-D5 Overlapping pooling in AlexNet: a small gain.** Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012).
ImageNet classification with deep convolutional neural networks. *NeurIPS* 25. §3.4: "If we set s = z, we obtain
traditional local pooling as commonly employed in CNNs. If we set s < z, we obtain overlapping pooling. This is
what we use throughout our network, with s = 2 and z = 3. This scheme reduces the top-1 and top-5 error rates by
0.4% and 0.3%, respectively, as compared with the non-overlapping scheme s = 2, z = 2, which produces output of
equivalent dimensions. We generally observe during training that models with overlapping pooling find it
slightly more difficult to overfit." (Check: a 55-wide map gives 27 either way.)
- Counterpoint: Scherer, D., Müller, A., & Behnke, S. (2010). Evaluation of pooling operations in convolutional
  architectures for object recognition. ICANN 2010, LNCS 6354, 92-101, DOI [10.1007/978-3-642-15825-4_10](https://doi.org/10.1007/978-3-642-15825-4_10):
  "Empirical results show that a maximum pooling operation significantly outperforms subsampling operations.
  Despite their shift-invariant properties, overlapping pooling windows are no significant improvement over
  non-overlapping pooling windows." (NORB data.) Confidence: high.

**F-D6 Where max pooling came from: sources disagree.** Keep the copy vague.
- Goodfellow (F-D1) cites Zhou & Chellappa (1988). Schmidhuber 2015 (§5.11, "1992: Max-Pooling (MP)") credits
  the Cresceptron (Weng, Ahuja & Huang, 1992): "the Cresceptron uses Max-Pooling (MP) layers". Neither original
  read.
- Riesenhuber, M., & Poggio, T. (1999). *Nat. Neurosci.* 2(11), 1019-1025, DOI [10.1038/14819](https://doi.org/10.1038/14819).
  Abstract (via PubMed): "The model is based on a MAX-like operation applied to inputs to certain cortical
  neurons that may have a general role in cortical function." It extends "the model of simple to complex cells
  of Hubel and Wiesel."
- Before max: Fukushima's fixed C-cell sums (F-B1; Schmidhuber calls it "Spatial Averaging"). Zhang (2019):
  "Early networks did employ a form of blurred-downsampling – average pooling (LeCun et al., 1990)" (secondhand).
- Confidence: high for what each source says; "who was first" is unsettled.

---

## E. Sobel and Prewitt (optional drawer)

**F-E1 Sobel.** One common form of the 3×3 kernel for left-right change: [[−1, 0, +1], [−2, 0, +2], [−1, 0, +1]];
its transpose finds up-down change (sign and orientation vary by source; flipping, F-C1, reverses the sign).
Irwin Sobel and Gary Feldman presented "An Isotropic 3×3 Image Gradient Operator" in a 1968 talk at the Stanford
Artificial Intelligence Project. Sobel's 2014 note (https://www.researchgate.net/publication/239398674_An_Isotropic_3_3_Image_Gradient_Operator)
reportedly says he never formally published it and it first appeared credited in a 1973 book's footnote. Note
not read. Confidence: medium. **F-E2 Prewitt.** J. M. S. Prewitt (1970), "Object enhancement and extraction",
in *Picture Processing and Psychopictorics*, Academic Press; kernel [[−1, 0, +1], [−1, 0, +1], [−1, 0, +1]]
(1-1-1 where Sobel uses 1-2-1). Editors and pages not confirmed. Confidence: medium/low.

---

## Commonly misstated (the copy avoids these)

1. **"Hubel and Wiesel discovered edge detectors, just like a CNN's filters."** They found cells tuned to the
   angle and position of slits, edges and dark bars. "Edge" is their word for a stimulus, never for the cells;
   the CNN link came later, and Goodfellow calls it a "cartoon" (F-A5).
2. **"An awake cat watching slides; a cell fired when they changed the slide; the first night."** An
   anaesthetized, paralysed cat, lit through an ophthalmoscope, about a month in; the trigger was the shadow of
   the glass slide's edge (F-A1, F-A3).
3. **"Complex cells respond to a line anywhere."** Anywhere within their larger receptive field, and only at the
   right angle (F-A2).
4. **"Hubel and Wiesel proved the simple → complex hierarchy."** They proposed it as "obviously tentative";
   Hubel later flagged problems in monkeys (F-A2, F-A5).
5. **"The neocognitron was trained by backpropagation."** It learned without a teacher, reinforcing winning
   S-cells; S-to-C connections were fixed (F-B1).
6. **"LeCun invented weight sharing."** Neocognitron cell-planes already shared weights, and LeCun 1989 credits
   weight sharing to Rumelhart et al. (1986). LeCun's step was training shared filters by backpropagation.
7. **"Fukushima (or LeCun) invented the CNN," flatly.** Sources split; who coined the name is unsettled (F-B3).
8. **"Pooling makes a CNN shift-invariant."** "Approximately invariant to small translations" (Goodfellow); a
   one-pixel shift can flip a modern network's answer up to 30% of the time (F-D2, F-D3).
9. **"Deep-learning convolution flips the filter."** Libraries mostly compute cross-correlation (F-C1).
10. **"Padding is always zeros" / "the 1989 network used max pooling."** LeCun 1989 padded with −1 and shrank
    by stride 2; max pooling's origin is disputed (F-B2, F-D6).
11. **"Overlapping pooling is better."** AlexNet saw 0.4/0.3 points; Scherer et al. saw no significant gain (F-D5).
12. **"Sobel published a paper on his operator in 1968."** It was a 1968 talk with Feldman (F-E1).

## Safe sentences (plain words, checked)

- In 1959 David Hubel and Torsten Wiesel recorded single brain cells in the visual cortex of anaesthetized cats
  and found cells that responded best to a line of light at one particular angle.
- Each cell "watches" only a small patch of what the eye sees, called its receptive field.
- In 1962 they sorted the cells into "simple" ones, which care exactly where the line is, and "complex" ones,
  which respond to the right angle anywhere inside a larger patch.
- They suggested a complex cell might listen to many simple cells with the same angle, lined up side by side.
  A sliding filter followed by pooling borrows that idea.
- Hubel remembered the first big clue as a surprise: the edge of a glass slide cast a faint line on the cat's
  retina, and a cell "went off like a machine gun."
- Hubel and Wiesel shared the 1981 Nobel Prize in Physiology or Medicine with Roger Sperry.
- In 1979-80 Kunihiko Fukushima built the neocognitron, a computer model with S-cells and C-cells modelled on
  simple and complex cells. Without a teacher, it learned to recognize the shapes 0 to 4 wherever they appeared.
- In 1989 Yann LeCun's team at Bell Labs trained a network of shared 5×5 filters with backpropagation to read
  handwritten zip-code digits.
- A sliding filter uses the same few weights at every position, so it finds the same pattern anywhere.
- Output size = floor((n + 2p − k) / s) + 1. A 5-wide picture and a 3-wide filter give 3 without padding, 5 with
  one ring of padding, 7 with two.
- Without padding, a 3×3 filter sees a corner pixel once and the centre pixel nine times.
- A stride of 2 makes the filter jump two pixels at a time, so the output is about half as wide.
- Max pooling keeps the biggest number in each window; average pooling keeps the average. A 2×2 window with
  stride 2 halves the width and the height.
- Pooling makes a network a little less fussy about small shifts. It does not make it shift-proof.

## Could not verify (check before publishing these)

- Aggarwal §§9.2.1-9.2.4 bodies (paywalled): his padding names, formulas and pooling defaults.
- Fukushima, *Trans. IECE* J62-A(10), 658-665 (1979).
- Zhou & Chellappa (1988), the Cresceptron (1992), LeCun et al. (1990) average pooling: not read.
- Who first wrote "convolutional neural network"; which cell type the glass-slide cell was; Lettvin et al.
  (1959) text; a primary Gabor/spatial-frequency source for V1; Sobel's 2014 note; Prewitt (1970) details.
- The 1959 paper's original page layout (read in the 2009 full-text reprint).

## Sources

Full citations with DOIs sit in each fact above. Reading copies used: Hubel & Wiesel 1959 reprint
https://pmc.ncbi.nlm.nih.gov/articles/PMC2718232/ · Hubel & Wiesel 1962 scan
https://papers.baulab.info/papers/also/HubelWiesel-1962.pdf · Hubel Nobel lecture
https://www.nobelprize.org/uploads/2018/06/hubel-lecture.pdf · Nobel 1981
https://www.nobelprize.org/prizes/medicine/1981/summary/ · Fukushima 1980 doi:10.1007/BF00344251 · LeCun 1989
http://yann.lecun.com/exdb/publis/pdf/lecun-89e.pdf · Goodfellow et al. ch. 9
https://www.deeplearningbook.org/contents/convnets.html · Dumoulin & Visin https://arxiv.org/abs/1603.07285 ·
Azulay & Weiss https://jmlr.org/papers/v20/19-519.html · Zhang https://arxiv.org/abs/1904.11486 · AlexNet
https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf · VGG
arXiv:1409.1556 · Scherer et al. doi:10.1007/978-3-642-15825-4_10 · Riesenhuber & Poggio doi:10.1038/14819 ·
Schmidhuber arXiv:1404.7828 · Aggarwal contents https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1
and preview https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_9 · Sobel
https://en.wikipedia.org/wiki/Sobel_operator

---

*Spot-checked by the builder, 24 Dec 2026: the H&W 1959 abstract sentences (PMC2718232), Hubel's glass-slide
passage (extracted from the Nobel lecture PDF, pp. 27-28), and Goodfellow et al.'s §9.3 invariance sentences and
§9.1 "call it convolution" sentence (deeplearningbook.org) match this packet word for word.*
