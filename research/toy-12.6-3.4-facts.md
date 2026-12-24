# Facts packet: Toys 12.6 and 3.4 ("A Map That Sorts Itself", "Recommend Me a Toy")

*v1.0 · 24 Dec 2026 · Flame Johnson (SOM and recommender fact desk). This file holds sources, not copy.
Every fact below was checked against the source named, on 24 Dec 2026, unless its confidence line says
otherwise. Slugs: `som` (Toy 12.6), `recommend` (Toy 3.4).*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

**Reading notes.** PDFs were downloaded and read as text (pdftotext). Three sources are scans:
Kohonen 1982 (an OCR layer; every quote below was checked against the rendered page image), Kohonen
1990 (no text layer at all; read from rendered page images, quotes transcribed from them) and the FTC's
2010 closing letter (read from page images). Formulas whose text layer dropped Greek letters (KBV 2009,
Kohonen 2013) were checked on the page image. Page numbers are the printed numbers of the version named.
Copies read that are not the publisher's own are named in each fact. Metadata (volume, issue, pages,
dates) comes from Crossref and the publisher's article pages unless stated.

**Corrections to the brief (details in the facts cited).**
1. **Cold start in Schein et al. 2002 means new *items*, not new users.** Their abstract: "the
   cold-start problem, where we wish to recommend items that no one in the community has yet rated"
   (R8). For the toy's new-*user* case, cite Koren, Bell & Volinsky 2009, who name both "new products
   and users" (M7), and Netflix's own framing of Prize 2 (N10).
2. **KBV's "serious vs escapist / geared toward females vs males" plot is Figure 2, a "simplified
   illustration" on "two hypothetical dimensions" with "a few fictitious users".** The plot from real
   Netflix data is Figure 3, whose axes the authors interpret after the fact (lowbrow/male-adolescent vs
   serious/female-lead; quirky-independent vs mainstream). The same article says some factors are
   "completely uninterpretable dimensions" (M6).
3. **The date range of the Netflix ratings has two versions.** Netflix (rules; Bennett & Lanning 2007):
   collected "between October, 1998 and December, 2005". Koren 2009 and Narayanan & Shmatikov: "between
   Dec 31, 1999 and Dec 31, 2005" / "between December 1999 and December 2005" (N2). Copy that needs a
   range should say "through 2005" or attribute "1998–2005" to Netflix.
4. **The finish: "about 20 minutes" is right for the gap between the two teams (19 min 54 s:
   18:18:28 vs 18:38:22 UTC on 26 July 2009).** Netflix's own "24 minutes" is the time between the
   winning submission and the *close of the contest*, not the gap to The Ensemble (N6). The tie is a tie
   at the four decimals the rules used; to six decimals BPC's test RMSE was lower (0.856704 vs 0.856714,
   Feuerverger et al. 2012, Medium).
5. **The "8.43%" 2007 Progress Prize figure is the quiz-set number.** The leaderboard lists KorBell's
   Progress Prize at test RMSE 0.8723; the 2008 prize (BellKor in BigChaos) at test RMSE 0.8627. Netflix
   and KBV quote quiz-based percentages (8.43%, 9.46%) (N5).
6. **Kohonen's own words on defects are "if the neighborhood is too small to start with", not "shrinks
   too fast".** His result is "mosaic-like parcellations of the map ... between which the ordering
   direction changes discontinuously" (K6). "Too fast" is a fair reading (the radius gets small before
   global order forms), but it isn't his phrase. The closest peer-reviewed formal result I could read
   (abstract only) is Erwin, Obermayer & Schulten's *companion* paper on metastable states,
   Biol. Cybern. 67:35–45, not the 67:47–55 paper the brief names (D3, D4).
7. **KBV 2009's page range.** IEEE's own metadata (Crossref) gives *Computer* 42(8): **30–37**; the
   widely circulated PDF carries folios 42–49. Cite 30–37 and quote by section heading (M1).
8. **The SOM was first published in 1981, at a conference; the 1982 *Biological Cybernetics* paper is
   the journal version.** Kohonen 1982 opens by citing "a recent discovery by the author (Kohonen,
   1981)"; Kohonen 2013 says "Around 1981–82"; the Research Council of Finland says "developed ... in
   1981" (K1, K2, B1). "Kohonen (1982)" is still the right citation for the algorithm's first journal
   description.
9. **Narayanan & Shmatikov's attack was posted 16 days after the contest opened** (arXiv v1, 18 Oct
   2006); the peer-reviewed version appeared at IEEE S&P in May 2008, pp. 111–125. The FTC's 2010 letter
   says the paper came "Following the conclusion of Prize 1", which is inaccurate (N11, N10).
10. **KBV credit Simon Funk with having "popularized" SGD for matrix factorization, not invented it** (M4,
    M8).
11. Everything else in the brief checked out: Kohonen 1982 is *Biol. Cybern.* 43(1):59–69, DOI
    10.1007/BF00337288, received 25 July 1981, issue date January 1982; Kohonen 1990 is *Proc. IEEE*
    78(9):1464–1480, DOI 10.1109/5.58325; Kiviluoto 1996 is ICNN'96 vol. 1 pp. 294–299, DOI
    10.1109/ICNN.1996.548907; KBV DOI 10.1109/MC.2009.263; Goldberg et al. DOI 10.1145/138859.138867,
    *CACM* 35(12):61–70; Schein et al. DOI 10.1145/564376.564421 (pp. 253–260); Narayanan & Shmatikov
    DOI 10.1109/SP.2008.33; Netflix Prize opened 2 Oct 2006, closed 26 July 2009, awarded 21 Sep 2009;
    the sequel was announced 6 Aug 2009 and dropped 12 Mar 2010; Funk's post is dated Monday,
    December 11, 2006; Kohonen was born 1934 and died 2021. Registry sections §3.5 and §12.6 are right
    (A1).

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**A1. Section numbers, titles and start pages** (Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1, Contents pp. XIV–XV and XX–XXI, read 24
Dec 2026). Chapter 3 is "Machine Learning with Shallow Neural Networks", pp. 73–117; Chapter 12 is
"Advanced Topics in Deep Learning", pp. 435–485 (chapter pages
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_3 and `..._12`, `citation_firstpage` /
`citation_lastpage` metadata).

Chapter 3, complete list as printed:

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 3.1 | Introduction | 73 | |
| 3.2 | Neural Architectures for Binary Classification Models | 75 | |
| 3.2.1 | Revisiting the Perceptron | 75 | |
| 3.2.2 | Least-Squares Regression | 76 | |
| 3.2.2.1 | Widrow-Hoff Learning | 78 | |
| 3.2.2.2 | Closed Form Solutions | 79 | |
| 3.2.3 | Support Vector Machines | 79 | |
| 3.2.4 | Logistic Regression | 81 | |
| 3.2.5 | Comparison of Different Models | 82 | |
| 3.3 | Neural Architectures for Multiclass Models | 84 | |
| 3.3.1 | Multiclass Perceptron | 84 | |
| 3.3.2 | Weston-Watkins SVM | 85 | |
| 3.3.3 | Multinomial Logistic Regression (Softmax Classifier) | 86 | |
| 3.4 | Unsupervised Learning with Autoencoders | 88 | |
| 3.4.1 | Linear Autoencoder with a Single Hidden Layer | 89 | |
| 3.4.1.1 | Connections with Singular Value Decomposition | 91 | 3.4 (related) |
| 3.4.1.2 | Sharing Weights in the Encoder and Decoder | 91 | |
| 3.4.2 | Nonlinear Activation Functions and Depth | 92 | |
| 3.4.3 | Application to Visualization | 93 | |
| 3.4.4 | Application to Outlier Detection | 95 | |
| 3.4.5 | Application to Multimodal Embeddings | 95 | |
| 3.4.6 | Benefits of Autoencoders | 96 | |
| **3.5** | **Recommender Systems** (no subsections listed) | **96** | **3.4** |
| 3.6 | Text Embedding with Word2vec | 99 | |
| 3.6.1 | Neural Embedding with Continuous Bag of Words | 100 | |
| 3.6.2 | Neural Embedding with Skip-Gram Model | 103 | |
| 3.6.3 | Word2vec (SGNS) is Logistic Matrix Factorization | 107 | 3.4 (related) |
| 3.7 | Simple Neural Architectures for Graph Embeddings | 110 | |
| 3.7.1 | Handling Arbitrary Edge Counts | 111 | |
| 3.7.2 | Beyond One-Hop Structural Models | 112 | |
| 3.7.3 | Multinomial Model | 112 | |
| 3.8 | Summary | 113 | |
| 3.9 | Bibliographic Notes and Software Resources | 113 | |
| 3.10 | Exercises | 114 | |

Chapter 12, complete list as printed:

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 12.1 | Introduction | 435 | |
| 12.2 | Attention Mechanisms | 436 | |
| 12.2.1 | Recurrent Models of Visual Attention | 437 | |
| 12.2.2 | Attention Mechanisms for Image Captioning | 439 | |
| 12.2.3 | Soft Image Attention with Spatial Transformer | 440 | |
| 12.2.4 | Attention Mechanisms for Machine Translation | 442 | |
| 12.2.5 | Transformer Networks | 446 | |
| 12.2.5.1 | How Self Attention Helps | 446 | |
| 12.2.5.2 | The Self-Attention Module | 447 | |
| 12.2.5.3 | Incorporating Positional Information | 449 | |
| 12.2.5.4 | The Sequence-to-Sequence Transformer | 450 | |
| 12.2.5.5 | Multihead Attention | 450 | |
| 12.2.6 | Transformer-Based Pre-trained Language Models | 451 | |
| 12.2.6.1 / .2 / .3 | GPT-n / BERT / T5 | 452 / 454 / 455 | |
| 12.2.7 | Vision Transformer (ViT) | 457 | |
| 12.2.8 | Attention Mechanisms in Graphs | 458 | |
| 12.3 | Neural Turing Machines | 459 | |
| 12.4 | Adversarial Deep Learning | 463 | |
| 12.5 | Generative Adversarial Networks (GANs) | 467 | |
| 12.5.1 | Training a Generative Adversarial Network | 468 | |
| 12.5.2 | Comparison with Variational Autoencoder | 470 | |
| 12.5.3 | Using GANs for Generating Image Data | 470 | |
| 12.5.4 | Conditional Generative Adversarial Networks | 471 | |
| **12.6** | **Competitive Learning** | **476** | **12.6** |
| 12.6.1 | Vector Quantization | 477 | 12.6 (context) |
| **12.6.2** | **Kohonen Self-Organizing Map** | **478** | **12.6** |
| 12.7 | Limitations of Neural Networks | 480 | |
| 12.7.1 | An Aspirational Goal: Few Shot Learning | 481 | |
| 12.7.2 | An Aspirational Goal: Energy-Efficient Learning | 482 | |
| 12.8 | Summary | 483 | |
| 12.9 | Bibliographic Notes and Software Resources | 483 | |
| 12.10 | Exercises | 485 | |

- **Check result.** Toy 3.4 `recommend` → **§3.5 "Recommender Systems" (p. 96) is right**; the contents
  list no subsections under it. Toy 12.6 `som` → **§12.6 "Competitive Learning" (p. 476) is right**;
  the finest fit is **§12.6.2 "Kohonen Self-Organizing Map" (p. 478)**, with §12.6.1 "Vector
  Quantization" (p. 477) as the step before it.
- Connecting sections for Toy 3.4: §3.6.3 "Word2vec (SGNS) is Logistic Matrix Factorization" (p. 107)
  and §3.4.1.1 "Connections with Singular Value Decomposition" (p. 91). The titles alone support "the
  book links word2vec and autoencoders to matrix factorization"; they don't support any claim about
  how §3.5 itself sets up the problem.
- Note the toy number is not the section number: Toy 3.4 points at §3.5.
- Confidence: high for titles and pages. I read the contents, not the chapter bodies (paywalled). The
  pages may point to sections; they shouldn't claim what notation, figures or examples Aggarwal uses
  inside them.

**A2. Recommender material elsewhere in the 2nd edition** (same contents list): §7.2.2 "Building a Toy
Recommender and Its Limitations" (p. 236, inside §7.2 "Hopfield Networks", Chapter 7 "Restricted
Boltzmann Machines"); §7.5.2 "RBMs for Collaborative Filtering" (p. 249); §8.7.7 "Temporal Recommender
Systems" (p. 299). The RBM section is worth a pointer because RBMs were one of the two Progress Prize
algorithms Netflix put into production (N9). Confidence: high (titles and pages only).

**A3. What the front matter says that bears on these toys** (Preface and Author Biography, same PDF):
- Preface, p. VIII: "We have included some "forgotten" architectures like RBF networks and Kohonen
  self-organizing maps because of their potential in many applications."
- Author biography: "He is the author or editor of 20 books, including textbooks on data mining,
  recommender systems, and outlier analysis." (The recommender textbook is Aggarwal, *Recommender
  Systems: The Textbook*, Springer 2016, DOI 10.1007/978-3-319-29659-3, Crossref; not read.)
- Chapter 3's abstract (free on the chapter page): "Conventional machine learning often uses
  optimization and gradient-descent methods for learning parameterized models. Neural networks are also
  parameterized models that are learned with continuous optimization methods." Chapter 12's abstract:
  "This chapter covers several advanced topics in deep learning, which either do not naturally fit
  within the focus of the previous chapters, or because their level of complexity requires separate
  treatment."
- Confidence: high.

**A4. First-edition numbering differs (a trap for anyone citing from an older copy).** Springer front
matter for the 1st ed. (2018), https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1:
- Recommenders: **§2.5.7 "Recommender Systems: Row Index to Row Value Prediction" (p. 83)**, inside §2.5
  "Matrix Factorization with Autoencoders" (p. 70), in Chapter 2 "Machine Learning with Shallow Neural
  Networks" (starts p. 53). Also 2.6.3 "Word2vec (SGNS) Is Logistic Matrix Factorization" (p. 95);
  6.2.3 "Building a Toy Recommender and Its Limitations" (p. 241); 6.5.2 "RBMs for Collaborative
  Filtering" (p. 254); 7.7.6 "Temporal Recommender Systems" (p. 307).
- SOM: **§10.5 "Competitive Learning" (p. 449)**, 10.5.1 "Vector Quantization" (p. 450), **10.5.2
  "Kohonen Self-Organizing Map" (p. 450)**, in Chapter 10 "Advanced Topics in Deep Learning" (starts
  p. 419).
- The 1st-ed preface has the same point in slightly different words: "We have taken care to include
  some of the "forgotten" architectures like RBF networks and Kohonen self-organizing maps because of
  their potential in many applications."
- Confidence: high (contents only). The pages should cite the 2nd-ed numbers in A1.

---

## 2. The self-organizing map: where and when (Toy 12.6)

**K1. Kohonen (1982), "Self-Organized Formation of Topologically Correct Feature Maps."**
*Biological Cybernetics* 43(1): 59–69. DOI 10.1007/BF00337288. Springer's publication history: Received
25 July 1981; Issue date January 1982 (https://link.springer.com/article/10.1007/BF00337288). Author:
Teuvo Kohonen, Department of Technical Physics, Helsinki University of Technology, Espoo, Finland. Text
read from a scan with OCR hosted for a CMU journal club,
https://www.cnbc.cmu.edu/%7Etai/nc19journalclubs/Kohonen1982_Article_Self-organizedFormationOfTopol.pdf
(quotes checked on the page images).
- What it proposed, abstract (p. 59; identical on the Springer page): "This work contains a theoretical
  study and computer simulations of a new self-organizing process. The principal discovery is that in a
  simple network of adaptive physical elements which receives signals from a primary event space, the
  signal representations are automatically mapped onto a set of output responses in such a way that the
  responses acquire the same topological order as that of the primary events."
- The abstract's last line: "Several types of computer simulations are used to demonstrate the
  ordering process as well as the conditions under which it fails."
- The four ingredients, §2, p. 60: "1. An array of processing units which receive coherent inputs from
  an event space and form simple discriminant functions of their input signals. 2. A mechanism which
  compares the discriminant functions and selects the unit with the greatest function value. 3. Some
  kind of local interaction which simultaneously activates the selected unit and its nearest
  neighbours. 4. An adaptive process which makes the parameters of the activated units increase their
  discriminant function values relating to the present input."
- How the 1982 version differs from the toy: the winner is the unit with the largest inner product
  mᵢᵀx (Eq. 1–2), and the update (Eq. 3) adds αx and re-normalizes the weight vector. The Euclidean
  "closest unit" form the toy uses is the one in Kohonen 1990 (K4). In Simulations 1–2 the
  neighborhood was fixed ("For unit k and all the eight of its nearest neighbours", p. 61); Simulation
  3 added the next ring of 16 units at quarter gain (p. 62). A text search of the OCR layer found no
  explicit shrinking-radius schedule in this paper; the start-wide-then-shrink advice I quote is from
  1990 (K5).
- The step size already shrinks, p. 61: "The gain parameter α was made a function of the iteration
  step, e.g., proportional to 1/t. (A decreasing sequence was necessary for stabilization, and this
  choice complies with that frequently used in mathematical models of learning systems.)"
- Confidence: high.

**K2. The 1981 precursor.** Kohonen 1982 begins (p. 59): "The present work has evolved from a recent
discovery by the author (Kohonen, 1981), i.e. that topologically correct maps of structured
distributions of signals can be formed in, say, a one- or two-dimensional array of processing units
which did not have this structure initially." The reference list gives it as "Kohonen, T.: Automatic
formation of topological maps of patterns in a self-organizing system. In: Proc. 2nd Scand. Conf. on
Image Analysis, pp. 214–220, Oja, E., Simula, O. (eds.). Espoo: Suomen Hahmontunnistustutkimuksen Seura
1981". Kohonen 1990, p. 1466: "The present author, in early 1981, was experimenting with various
architectures and system equations, and found a process description [34]–[36] that seemed generally to
produce globally well-organized maps." Kohonen 2013, p. 53: "Around 1981–82 this author introduced a new
nonlinearly projecting mapping, called the self-organizing map (SOM)". Confidence: high (the 1981
proceedings themselves not seen).

**K3. The motivation: maps in the brain.** Kohonen 1982, p. 59: "There are indeed many kinds of maps or
images of sensory experiences in the brain; the most familiar ones are the retinotopic, somatotopic, and
tonotopic projections in the primary sensory areas, as well as the somatotopic order of cells in the
motor cortex."
- His own caution, same page: "The present work is related to an idealized neural structure. However,
  the intention is by no means to assert that self-organization is mainly of neural origin; on the
  contrary, there are good reasons to assume that the basic state of readiness is often determined
  genetically."
- His frequency-map simulation (p. 63): "Although this model system was a completely fictive one, a
  striking resemblance to the tonotopic maps formed in the auditory cortices of mammals (e.g., Reale and
  Imig, 1980) can be discerned".
- Kohonen 1990, p. 1464: "The Self-Organizing Map was intended as a viable alternative to more
  traditional neural network architectures. ... Its analytical description has already been developed
  further in the technical than in the biological direction."
- Confidence: high.

## 3. The algorithm as Kohonen states it (Toy 12.6)

**K4. Kohonen (1990), "The Self-Organizing Map."** *Proceedings of the IEEE* 78(9): 1464–1480,
September 1990, "Invited Paper". DOI 10.1109/5.58325 (Crossref). "Manuscript received August 18, 1989;
revised March 15, 1990." Read from a scanned copy (no text layer) at
https://sci2s.ugr.es/keel/pdf/algorithm/articulo/1990-Kohonen-PIEEE.pdf, page images.
- Abstract, p. 1464: "Among the architectures and algorithms suggested for artificial neural networks,
  the Self-Organizing Map has the special property of effectively creating spatially organized
  "internal representations" of various features of input signals and their abstractions."
- Best-matching unit, §II-B, p. 1467, Eq. (2′): ‖x − m_c‖ = min_i {‖x − m_i‖}. "This neighborhood is
  centered around that cell for which the best match with input x is found". (§II-A is titled
  "Selection of the Best-Matching Cell", p. 1466.)
- Update, p. 1467, Eq. (6): m_i(t+1) = m_i(t) + α(t)[x(t) − m_i(t)] if i ∈ N_c(t); m_i(t+1) = m_i(t)
  otherwise, "where α(t) is a scalar-valued "adaptation gain" 0 < α(t) < 1. It is related to a similar
  gain used in the stochastic approximation processes [49], [92], and as in these methods, α(t) should
  decrease with time."
- Neighborhood kernel, p. 1467, Eq. (7)–(8): m_i(t+1) = m_i(t) + h_ci(t)[x(t) − m_i(t)], with the
  Gaussian form h_ci = h₀ exp(−‖r_i − r_c‖²/σ²), "with h₀ = h₀(t) and σ = σ(t) as suitable decreasing
  functions of time." (r_c, r_i are the cells' grid coordinates.)
- Figures (p. 1468): Fig. 3 shows a square array's weight vectors after 0, 20, 100, 1000, 5000 and
  100 000 steps; Fig. 4 a linear chain inside a triangle after 0 to 25 000 steps.
- Confidence: high.

**K5. Start wide, then shrink: Kohonen's reason** (1990, §II-B, p. 1467): "The width or radius of N_c can
be time-variable; in fact, for good global ordering, it has experimentally turned out to be
advantageous to let N_c be very wide in the beginning and shrink monotonically with time (Fig. 2). The
explanation for this may be that a wide initial N_c, corresponding to a coarse spatial resolution in the
learning process, first induces a rough global order in the m_i values, after which narrowing the N_c
improves the spatial resolution of the map; the acquired global order, however, is not destroyed later
on." And: "It is even possible to end the process with N_c = {c}, that is, finally updating the
best-matching unit ("winner") only, in which case the process is reduced to simple competitive
learning. Before this, however, the "topological order" of the map would have to be formed."
Confidence: high.

**K6. His practical numbers: an ordering phase, then fine-tuning** (1990, §II-D "Some Practical Hints for
the Application of the Algorithm", p. 1469):
- Steps: "A "rule of thumb" is that, for good statistical accuracy, the number of steps must be at least
  500 times the number of network units." ... "Typically we have used up to 100 000 steps in our
  simulations, but for "fast learning," e.g., in speech recognition, 10 000 steps and even less may
  sometimes be enough."
- Gain: "For approximately the first 1000 steps, α(t) should start with a value that is close to unity,
  thereafter decreasing monotonically. An accurate rule is not important: α = α(t) can be linear,
  exponential, or inversely proportional to t. For instance, α(t) = 0.9(1 − t/1000) may be a reasonable
  choice. The ordering of the m_i occurs during this initial period, while the remaining steps are only
  needed for the fine adjustment of the map. After the ordering phase, α = α(t) should attain small
  values (e.g., of the order of or less than .01) over a long period."
- Radius, and what goes wrong: "Special caution is required in the choice of N_c = N_c(t). If the
  neighborhood is too small to start with, the map will not be ordered globally. Instead various kinds
  of mosaic-like parcellations of the map are seen, between which the ordering direction changes
  discontinuously. This phenomenon can be avoided by starting with a fairly wide N_c = N_c(0) and letting
  it shrink with time. The initial radius of N_c can even be more than half the diameter of the network!
  During the first 1000 steps or so, when the proper ordering takes place, and α = α(t) is fairly large,
  the radius of N_c can shrink linearly to, say, one unit; during the fine-adjustment phase, N_c can
  still contain the nearest neighbors of cell c."
- Confidence: high. This is the primary source for the toy's "twists": a neighborhood that is small
  before global order forms leaves patches ordered in different directions.

**K7. The same advice 23 years later.** Kohonen (2013), "Essentials of the self-organizing map,"
*Neural Networks* 37: 52–65, DOI 10.1016/j.neunet.2012.09.018 (Crossref). Read from a course-hosted copy,
https://hasler.ece.gatech.edu/Courses/MachineLearning/FoundationalPapers/KohonenSOM2013.pdf (symbols
checked on the page image).
- Neighborhood function, Eq. (5), p. 56: h_ci(t) = α(t) exp[−sqdist(c, i)/2σ²(t)], "where α(t) is a
  monotonically (e.g., hyperbolically, exponentially, or piecewise linearly) decreasing scalar function
  of t, sqdist(c, i) is the square of the geometric distance between the nodes c and i in the grid, and
  σ(t) is another monotonically decreasing function of t, respectively."
- pp. 56–57: "The true mathematical form of σ(t) is not crucial, as long as its value is fairly large in
  the beginning of the process, say, on the order of half of the diameter of the grid, whereafter it is
  gradually reduced to a fraction of it in about 1000 steps. The topological order is developed during
  this period. On the other hand, after this initial phase of rough ordering, the final convergence to
  nearly optimal values of the models takes, say, an order of magnitude more steps."
- A warning in italics, p. 57: "However, we must give a warning: the final value of σ shall not go to
  zero, because otherwise the process loses its ordering power. It should always remain, say, above
  half of the grid spacing."
- Note: 2013 writes 2σ² in the exponent; 1990 writes σ². Either is "a Gaussian neighborhood".
- Confidence: high.

**K8. No single right map: mirror images and rotations are equally good.**
- Kohonen 1982, p. 62 ("Comments" after Simulations 1–3, square array): "There are eight equally
  probable symmetrical alternatives in which the map may be realized in the ordering process. One way
  to break the symmetry and to define a particular orientation for the map is to define "seeds", i.e.
  units with fixed, predetermined input weights. Another possibility is to use nonsymmetrical
  distributions and arrays which might have the same effect." (Eight = the four rotations and four
  reflections of a square; my gloss, not his.)
- Kohonen 1990, p. 1468: "Since no factor present defines a particular orientation in the output map,
  the latter can be realized in the process in any mirror or point-symmetric inversion, mainly depending
  on the initial values m_i(0). If a particular orientation is to be favored, the easiest way to achieve
  this result is by asymmetric choice of the initial values m_i(0)."
- Random starts are fine, 1990, p. 1468: "The process may be started by choosing arbitrary, even random,
  initial values for the m_i(0), the only restriction being that they should be different."
- Kohonen 2013, p. 57: random initial vectors work, "whereas much faster ordering and convergence follow
  if the initial values are selected as a regular, two-dimensional sequence of vectors taken along a
  hyperplane spanned by the two largest principal components of x ... This method is called linear
  initialization." And: "The initialization of the models as random vectors was originally used only to
  demonstrate the capability of the SOM to become ordered, starting from an arbitrary initial state."
- Confidence: high. (Neither source discusses layouts that differ by more than a symmetry; the toy's
  "different seeds give different layouts" is the toy's own observation, consistent with these.)

**K9. The book.** Kohonen, *Self-Organizing Maps*, Springer Series in Information Sciences vol. 30. 1st
ed. 1995 (DOI 10.1007/978-3-642-97610-0); 2nd ed. 1997 (DOI 10.1007/978-3-642-97966-8); 3rd ed. 2001
(DOI 10.1007/978-3-642-56927-2). Years and DOIs from Crossref; series volume and "Edition number : 3"
from Springer's page for the 3rd ed. Its preface (free on that page): "Since the second edition of this
book came out in early 1997, the number of scientific papers published on the Self-Organizing Map (SOM)
has increased from about 1500 to some 4000." Confidence: high for the record; the book body not read.

## 4. Predecessors: competitive learning and topographic maps before 1981 (Toy 12.6)

**P1. von der Malsburg (1973), "Self-organization of orientation sensitive cells in the striate
cortex."** *Kybernetik* 14(2): 85–100, DOI 10.1007/BF00288907. Received 10 June 1973; issue date June
1973 (Springer page). Abstract (Springer): "A nerve net model for the visual cortex of higher
vertebrates is presented. A simple learning procedure is shown to be sufficient for the organization of
some essential functional properties of single units." ... "After twenty presentations of all the
stimuli individual cortical neurones became sensitive to only one orientation. Neurones with the same
or similar orientation sensitivity tended to appear in clusters, which are analogous to cortical
columns." Confidence: high (abstract).

**P2. Willshaw & von der Malsburg (1976), "How patterned neural connections can be set up by
self-organization."** *Proc. R. Soc. Lond. B* 194(1117): 431–445, DOI 10.1098/rspb.1976.0087
(Crossref; issued 12 Nov 1976). Abstract (OpenAlex record of the publisher's abstract): "Topographically
ordered mappings, found widely in nervous systems, are those in which neighbouring elements in one sheet
of cells project to neighbouring elements in a second sheet." ... "The pattern of connections develops
in a step-by-step and orderly fashion, the orientation of the mappings being laid down in the earliest
stages of development." Kohonen 1982 cites it directly (K2). Confidence: high for the record, medium for
the abstract wording (via OpenAlex).

**P3. Amari (1980), "Topographic organization of nerve fields."** *Bulletin of Mathematical Biology*
42(3): 339–364 (Crossref; two DOIs exist for the same article, 10.1016/S0092-8240(80)80055-3 and
10.1007/BF02460791). Cited by Kohonen 1982. Confidence: high for the record; text not read.

**P4. How Kohonen himself places the SOM.**
- 1990, §I-C is titled "Early Work on Competitive Learning" (p. 1465) and treats vector quantization as
  "a classical method" (p. 1465). On the history, p. 1466: "In fact, in 1973, v.d. Malsburg [59] had
  already published a computer simulation in which he demonstrated local ordering of feature-sensitive
  cells, such that in small subsets of cells roughly corresponding to the so-called columns of the
  cortex, the cells were tuned more closely than were more remote cells. Later, Amari [1] formulated and
  analyzed the corresponding system of differential equations, relating them to spatially continuous
  two-dimensional media. Such continuous layers interacted in the lateral direction; the arrangement was
  called a nerve field." He adds that their ordering power "was, however, still weak" and that "ordering
  was either restricted to a one-dimensional case, or confined to small parcelled areas of the network"
  (p. 1466).
- 2013, p. 52: "already Malsburg (1973), and later Amari (1980) demonstrated that their topographic order
  may also ensue from the input data. The above modeling approaches deserve to be mentioned among the
  first successful theoretical proofs of input-driven self organization. In them, the emergence of
  feature-sensitive cells was implemented by the so-called competitively learning neural networks."
  Also there: "Among some theoretical biologists in the 1970s, e.g. Grossberg (1976), Nass and Cooper
  (1975), and Perez, Glass, and Shlaer (1975), the question arose whether feature-sensitive cells could
  be formed also in artificial systems automatically".
- 2013, p. 52, on what was missing before: "One of their inherent handicaps was that the resulting maps
  were partitioned. They were made up of small patches, between which the ordering jumped
  discontinuously and at random, and thus no global order over the whole map array was achieved."
- So: competitive learning and topographic self-organization predate the SOM; what Kohonen claims is a
  simple, robust process that produces *globally* ordered maps. Aggarwal's own contents put §12.6.2 SOM
  under §12.6 "Competitive Learning" after §12.6.1 "Vector Quantization" (A1).
- Confidence: high.

## 5. Twists, failures, and the missing energy function (Toy 12.6)

**D1. Twists (Kohonen's own description).** See K6: a starting neighborhood that is too small gives
"mosaic-like parcellations of the map ... between which the ordering direction changes
discontinuously" (1990, p. 1469). Kohonen 2013 (p. 57) warns that σ must not go to zero or "the
process loses its ordering power". Confidence: high.

**D2. Other failure modes in 1982** (§§4.3–4.5, p. 68; checked on the page image): the "pinch"
phenomenon ("the distribution of the memory vectors does not spread out into a planar configuration, but
is instead concentrated onto a ring"; "A typical condition ... is poor selectivity in the discrimination
process, especially when the range of lateral interaction is too short"); "collapse" ("all weight
vectors tend to attain the same value", observed "when the range of lateral interaction was too long");
and "focusing" (a few units "take over"). His summary: "although the type of self-organization reported
in this paper is not particularly "brittle" with respect to parameters, conditions in which this process
fails do exist." Confidence: high.

**D3. Metastable (disordered) states depend on the neighborhood width.** Erwin, Obermayer & Schulten
(1992a), "Self-organizing maps: stationary states, metastability and convergence rate," *Biological
Cybernetics* 67(1): 35–45, DOI 10.1007/BF00201800. Received 22 July 1991; accepted 18 December 1991;
issue date May 1992. Abstract (Springer page), one-dimensional chain mapping the unit interval: "We will
prove that for neighborhood functions which are convex on an interval given by the length of the
Kohonen chain there exist no metastable states. For all other neighborhood functions, metastable states
are present and may trap the algorithm during the learning process. For the widely-used Gaussian
function there exists a threshold for the width above which metastable states cannot exist." Also: "the
time necessary to form a topographic representation of the unit interval [0, 1] may vary over several
orders of magnitude depending on the range and also the shape of the neighborhood function".
Confidence: high for the abstract; full text not read (so I don't quote their word for the defects).

**D4. The basic SOM is not gradient descent on one energy function.** Erwin, Obermayer & Schulten
(1992b), "Self-organizing maps: ordering, convergence properties and energy functions," *Biological
Cybernetics* 67(1): 47–55, DOI 10.1007/BF00201801. Same dates as D3. Abstract (Springer page): "We
investigate the convergence properties of the self-organizing feature map algorithm for a simple, but
very instructive case: the formation of a topographic representation of the unit interval [0,1] by a
linear chain of neurons." ... "We prove that the learning dynamics cannot be described by a gradient
descent on a single energy function, but may be described using a set of potential functions, one for
each neuron, which are independently minimized following a stochastic gradient descent." Scope: their
proof is for that one-dimensional case with a continuous input distribution.
- Kohonen 2013, p. 56: "It must be emphasized, however, that this version of the algorithm was
  introduced heuristically ... This basic form has not yet been shown to be derivable from any energy
  function." And: "successful derivations of the convergence of slightly modified SOM algorithms, based
  on correspondingly modified objective functions, have been presented by Heskes and Kappen (1993), as
  well as Kohonen (1991) and Luttrell (1992)." (Heskes & Kappen 1993, "Error potential for
  self-organization", Proc. ICNN'93 vol. III, pp. 1219–1223, as cited by Kohonen 2013; also Heskes 1999,
  "Energy functions for self-organizing maps", in *Kohonen Maps*, pp. 303–315, DOI
  10.1016/B978-044450270-4/50024-3, Crossref; neither read.)
- Confidence: high for Erwin et al.'s abstract and Kohonen 2013; the Heskes papers are records only.

## 6. Measuring a map: topographic and quantization error (Toy 12.6)

**Q1. Kiviluoto (1996), "Topology preservation in self-organizing maps."** *Proceedings of International
Conference on Neural Networks (ICNN'96)*, vol. 1, pp. 294–299, IEEE, DOI 10.1109/ICNN.1996.548907
(Crossref). An IEEE catalogue record (via search, not opened by me) gives Washington, DC, June 3–6, 1996,
and the author's affiliation as Neural Networks Research Centre, Helsinki University of Technology.
Abstract (OpenAlex record): "This paper concentrates on the following issues: (1) discussion on what
kind of mapping is produced by the SOM algorithm; (2) introduction of a quantitative measure of
continuity for the mapping produced by SOM; (3) introduction of a variant of SOM, called the AdSOM, with
locally adapting neighborhood radii." Confidence: high for the record; **the paper's own definition was
not read** (paywalled; no open copy found).

**Q2. The definition as implemented by Kohonen's lab.** SOM Toolbox for Matlab (Helsinki University of
Technology; "Copyright (c) 1997-2000 by the SOM toolbox programming team"), `som_quality.m`, official
repository https://github.com/ilarinieminen/SOM-Toolbox (file `som/som_quality.m`):
- "te : Topographic error, the proportion of all data vectors for which first and second BMUs are not
  adjacent units. Measures topology preservation." It cites "Kiviluoto, K., "Topology Preservation in
  Self-Organizing Maps", in the proceeding of International Conference on Neural Networks (ICNN), 1996,
  pp. 294-299."
- **What "adjacent" means there.** The code counts an error when the two BMUs are not in each other's
  1-neighborhood (`Ne(bmus(i,1),bmus(i,2)) ~= 1`); `som_unit_neighs.m` defines that as "those units the
  distance of which is equal to 1" (`Ud(i,:)<1.01 & Ud(i,:)>0`), with distances measured on the grid by
  `som_unit_dists.m`. Its own example for a rectangular lattice: "the distance from unit '1' is 1 to
  units '9','2','4' and '5', and sqrt(2) to units 'C','A','8' and '6'." So on a **rectangular grid only
  the 4 edge-sharing neighbors count as adjacent; diagonal units do not.** On a hexagonal grid all 6
  neighbors are at distance 1.
- What Kiviluoto himself used (4- vs 8-neighbor, or a hexagonal grid) I couldn't verify. The toy should
  state its own choice; 4-neighbor matches the reference implementation.
- The toolbox's caution, same file: "Please note that you should _not_ trust the measures blindly.
  Generally, both measures give the best results when the map has overfitted the data. This may happen
  when the number of map units is as large or larger than the number of training samples."
- Confidence: high for the toolbox (read the source); medium as a stand-in for Kiviluoto's wording.

**Q3. Quantization error**, same file: "qe : Average distance between each data vector and its BMU.
Measures map resolution." (Euclidean distance in the code's note.) The toolbox cites Kohonen's book for
it ("Kohonen, T., "Self-Organizing Map", 2nd ed., Springer-Verlag, Berlin, 1995, pp. 113." — note the
toolbox's own citation mixes editions: the 2nd ed. is 1997, K9). Confidence: high (implementation).

**Q4. Topographic product (optional).** Bauer & Pawelzik (1992), "Quantifying the neighborhood
preservation of self-organizing feature maps," *IEEE Transactions on Neural Networks* 3(4): 570–579, DOI
10.1109/72.143371 (Crossref, July 1992). Confidence: high for the record; text not read.

## 7. The color-sorting demo (Toy 12.6)

**C-demo.** I found no sourced origin. Neither Kohonen 1982, 1990 nor 2013 uses an RGB color example
(text search of 1982 and 2013; page images of 1990's simulations). The earliest datable instance I saw
is a Perl demo, `AI::NeuralNet::Kohonen::Demo::RGB`, whose readme says "classify RGB colours" and
"This implimentation Copyright (C) Lee Goddard, 2003"
(https://mirrors.edge.kernel.org/CPAN/modules/by-module/AI/AI-NeuralNet-Kohonen-Demo-RGB-0.123.readme).
Several tutorials credit an ai-junkie.com page I didn't open. Safe framing: a common teaching demo with
no clear single origin. Confidence: medium (absence of evidence, plus one dated instance).

## 8. Teuvo Kohonen (Toy 12.6 history drawer)

**B1. Dates, place, honors.**
- Obituary by Erkki Oja and Riitta Hari, *Academia Scientiarum Fennica* yearbook 2021, pp. 126–129,
  https://acadsci.fi/wp-content/uploads/2022/09/o_kohonen.pdf: "Teuvo Kohonen * 11.7.1934 †
  13.12.2021"; "Academician of Science Teuvo Kalevi Kohonen died on December 13th, 2021, at the Jorvi
  Hospital in Espoo due to post-operative complications. He was 87 years old, born in Lauritsala on July
  11th, 1934. He served as a professor of technical physics (electronics) at the Helsinki University of
  Technology from 1965 onwards, and from 1993 until his retirement in 1999, he acted as a permanent
  Academy Professor."
- Same obituary: "Although inspired by sensory maps of animal brains, SOM's most significant impact has
  been as a practical data processing technique." Honors: "the 1991 Neural Networks Pioneer Award from
  the IEEE ... Kohonen was the first researcher in the world to receive this award. Other notable awards
  include the 1992 INNS Lifetime Achievement Award, the 1996 IAPR King-Sun Fu Prize, the 1998 SEFI
  Leonardo da Vinci Medal, the 2000 IEEE 3rd Millennium Medal and the 2008 IEEE Frank Rosenblatt Award."
  Also: "the first president of the European Neural Network Society in 1991".
- Research Council of Finland press release, 16 Dec 2021,
  https://www.aka.fi/en/about-the-rcf/whats-new/press-releases/2021/teuvo-kohonen-academician-of-science-dies-at-87/:
  "Academician of Science Teuvo Kohonen (b. 1934) has died at the age of 87." ... "The self-organizing
  map (SOM) method developed by Teuvo Kohonen in 1981 is one of the most famous neurocomputing
  algorithms." ... "Kohonen worked at Helsinki University of Technology (TKK) in research and teaching
  from the 1950s to 1993." ... "In 2000, Kohonen received the honorary title of Academician of Science,
  the highest honour that can be bestowed on any individual scientist in Finland."
- Helsinki University of Technology is now part of Aalto University (Aalto's own in-memoriam page
  returned HTTP 406 to my fetch; not read). Kohonen 2013 lists his affiliation as "Aalto University,
  School of Science".
- Confidence: high.

---

## 9. The Netflix Prize (Toy 3.4)

**N1. Launch, prize money and rules.** Netflix Prize Rules (netflixprize.com/rules, Wayback capture of
6 Jan 2010, http://web.archive.org/web/20100106185508/http://www.netflixprize.com//rules):
- "Contest begins October 2, 2006 and continues through at least October 2, 2011." The entry period
  "commences on October 2, 2006 (00:00:00 UTC) and continues until the Grand Prize is awarded".
- "To qualify for the $1,000,000 Grand Prize, the accuracy of your submitted predictions on the
  qualifying set must be at least 10% better than the accuracy Cinematch can achieve on the same
  training data set at the start of the Contest."
- "we're also offering a $50,000 Progress Prize each year the contest runs." Progress Prize bar: "the
  RMSE of your submitted predictions on the test subset must be less than or equal to 99% the RMSE of
  the last Progress Prize winner" (first year: "0.9430, 99% of Cinematch's current accuracy on the test
  subset").
- Winners must share: "you must share your method with (and non-exclusively license it to) Netflix, and
  you must describe to the world how you did it and why it works."
- RMSE is computed "in the subset, rounded to the nearest .0001."
- **Tie-break:** "In the case of tied RMSE values on the test subsets, the submission received earliest
  by the Site will be judged first."
- Confidence: high.

**N2. The dataset.**
- Bennett & Lanning (2007), "The Netflix Prize," *Proceedings of KDD Cup and Workshop 2007* (KDDCup'07,
  August 12, 2007, San Jose), pp. 3–6 (printed folios),
  https://www.cs.uic.edu/~liub/KDD-cup-2007/proceedings/The-Netflix-Prize-Bennett.pdf (authors at
  Netflix): "Netflix provided over 100 million ratings (and their dates) from over 480 thousand
  randomly-chosen, anonymous subscribers on nearly 18 thousand movie titles. The data were collected
  between October, 1998 and December, 2005 and reflect the distribution of all ratings received by
  Netflix during this period. The ratings are on a scale from 1 to 5 (integral) stars. It withheld over
  3 million most-recent ratings from those same subscribers over the same set of movies as a competition
  qualifying set."
- Exact counts: Koren (2009, N7): "This dataset gives ratings about m = 480,189 users and n = 17,770
  movies". Narayanan & Shmatikov (arXiv v2, N11): "a dataset containing 100,480,507 movie ratings,
  created by 480,189 Netflix subscribers between December 1999 and December 2005." Feuerverger, He &
  Khatri (2012), *Statistical Science* 27(2): 202–231, DOI 10.1214/11-STS368: "out of a possible
  480,189 × 17,770 = 8,532,958,530 entries, only 100,480,507 ratings are actually available"; qualifying
  set "2,817,131 user–movie pairs", quiz 1,408,342, test 1,408,789.
- Perturbation (rules): "some of the rating data for some customers in the training and qualifying sets
  have been deliberately perturbed in one or more of the following ways: deleting ratings; inserting
  alternative ratings and dates; and modifying rating dates."
- Confidence: high (Netflix and Koren); 100,480,507 high via N&S (who analyzed the file), corroborated by
  Feuerverger et al.

**N3. Cinematch and the bar.** Rules: "As of the start of the Contest, the RMSE of Cinematch on the quiz
subset ... was 0.9514. The RMSE of Cinematch on the test subset ... was 0.9525." "To qualify for the
Grand Prize the RMSE of a Participant's submitted predictions on the test subset must be less than or
equal to 90% of 0.9525, or 0.8572 (the "qualifying RMSE")." Bennett & Lanning: 0.9514 on quiz is "a 9.6%
improvement over simply predicting individual movie averages." How Cinematch worked (B&L): "a variant of
Pearson's correlation with all other movies to determine a list of "similar" movies", then "a
multivariate regression based on these correlations". Confidence: high.

**N4. Quiz vs test (why the leaderboard and the winner can disagree).** Bennett & Lanning: "The RMSE is
computed immediately and automatically for a fixed but unknown half of the qualifying set (the "quiz"
subset). This value is reported to the contestant and posted to the leader board, if appropriate. The
RMSE for the other half of the qualifying set (the "test" subset) is not reported and is used by Netflix
to identify potential winners of a Prize." Koren 2009: the split "precludes clever systems which might
"game" the competition by learning about the Quiz set through repeated submissions." Confidence: high.

**N5. Progress Prizes.** Final leaderboard (test scores; Wayback capture 5 Oct 2009,
http://web.archive.org/web/20091005060841/http://www.netflixprize.com:80/leaderboard): "Progress Prize
2007 - RMSE = 0.8723 - Winning Team: KorBell"; "Progress Prize 2008 - RMSE = 0.8627 - Winning Team:
BellKor in BigChaos"; "Cinematch score - RMSE = 0.9525". Netflix's 2012 blog (N9): "the Korbell team won
the first Progress Prize with an 8.43% improvement. They reported more than 2000 hours of work in order
to come up with the final combination of 107 algorithms". KBV 2009 (M1): BellKor "won the 2007 Progress
Prize with the best score at the time: 8.43 percent better than Netflix. Later, we aligned with team Big
Chaos to win the 2008 Progress Prize with a score of 9.46 percent." (8.43% matches the quiz figures
0.8712 vs 0.9514 in Feuerverger et al.'s table; on the test set 0.8723 vs 0.9525 is about 8.4%.)
Confidence: high for the leaderboard rows; the percentages differ by which subset is used.

**N6. The finish.**
- "Last call": BPC's quiz score crossed 10% on 26 June 2009, opening a 30-day last-call period. (The
  notice's exact wording, "until July 26, 2009 18:42:37 UTC", I saw only quoted in secondary sources;
  medium. It agrees with Netflix's "24 minutes" below: 18:42:37 − 18:18:28 = 24 min 9 s.)
- Test leaderboard (N5 capture): "Grand Prize - RMSE = 0.8567 - Winning Team: BellKor's Pragmatic Chaos";
  rank 1 BellKor's Pragmatic Chaos, 0.8567, 10.06%, best submit time 2009-07-26 18:18:28; rank 2 The
  Ensemble, 0.8567, 10.06%, 2009-07-26 18:38:22. Gap: 19 min 54 s.
- Quiz leaderboard (Wayback capture 15 May 2016 of `leaderboard?showtest=f`, and a 27 Jul 2009 capture):
  rank 1 The Ensemble 0.8553 (10.10%), rank 2 BPC 0.8554 (10.09%). So the public board showed The
  Ensemble ahead; the prize went on the hidden test set, where they tied.
- Netflix forum announcement by "prizemaster" (Wayback capture 5 Oct 2009,
  http://web.archive.org/web/20091005061113/http://www.netflixprize.com:80/community/viewtopic.php?id=1537;
  post header dated 2009-09-18, though it describes the 21 Sep ceremony in the past tense): "team
  BellKor's Pragmatic Chaos for their verified submission on July 26, 2009 at 18:18:28 UTC, achieving the
  winning RMSE of 0.8567 on the test subset. This represents a 10.06% improvement over Cinematch's score
  on the test subset at the start of the contest." And: "Team BellKor's Pragmatic Chaos edged out team The
  Ensemble with the winning submission coming just 24 minutes before the conclusion of the nearly
  three-year-long contest."
- Six decimals (Feuerverger et al. 2012, p. 203 in the arXiv copy): "the RMSE values attained on the
  test set were 0.856704 by the winners, and 0.856714 by the runners up. Since the contest rules were
  based on test set RMSE, and also were limited to four decimal places, these two submissions were in
  fact a tie. It is therefore the order in which these submissions were received that determined the
  winner". Medium (peer-reviewed secondary; their source for six decimals not given in what I read).
- Pragmatic Theory's paper confirms the quiz score: "the winning July 26th 2009 submission which yielded
  a 0.8554 quiz set RMSE".
- Confidence: high except where marked.

**N7. The award and the winners' papers.** Netflix press release, "Netflix Awards $1 Million Netflix
Prize and Announces Second $1 Million Challenge," NEW YORK, Sept. 21, 2009 (PRNewswire; copy of the
netflix.mediaroom.com page captured 9/21/2009, hosted at
https://www.asc.ohio-state.edu/statistics/statgen/joul_aut2009/NetflixAwardsOneMillionPrize2009.pdf):
- "After almost three years and submissions by more than 40,000 teams from 186 countries, Netflix ...
  today awarded the $1 million Netflix Prize".
- "The team "BellKor's Pragmatic Chaos," the merging of three teams that had previously competed against
  one another in the contest". Members: "Bob Bell, Martin Chabbert, Michael Jahrer, Yehuda Koren, Martin
  Piotte, Andreas Toscher and Chris Volinsky"; "It was the first time all seven had met one another in
  person." Judges: Charles Elkan, Padhraic Smyth (external), Stanley Lanning, Jon Sanders (internal).
- "the contest closed on July 26."
- Netflix's claim then about privacy: "All personal information identifying individual Netflix members
  was removed from the prize data, which contained only movie titles, star ratings and dates but no text
  reviews."
- Winners' papers (August 2009; linked from the forum post): Y. Koren, "The BellKor Solution to the
  Netflix Grand Prize"; A. Töscher, M. Jahrer, R. Bell, "The BigChaos Solution to the Netflix Grand
  Prize"; M. Piotte, M. Chabbert, "The Pragmatic Theory solution to the Netflix Grand Prize". Koren's and
  Piotte & Chabbert's read via Wayback copies of netflixprize.com/assets/; the BigChaos PDF capture was
  broken. Koren's blend: "a set of 454 predictors, which represent all predictors of the BellKor's
  Pragmatic Chaos team". Koren on luck: "The most prominent one is the choice of the 10% improvement
  goal."
- Confidence: high.

**N8. Scale of participation.** Final leaderboard page: "There are currently 51051 contestants on 41305
teams from 186 different countries. We have received 44014 valid submissions from 5169 different teams".
Confidence: high.

**N9. Did Netflix deploy the winner? No; it deployed two 2007 Progress Prize algorithms.** Amatriain &
Basilico, "Netflix Recommendations: Beyond the 5 stars (Part 1)," The Netflix Tech Blog, Friday, April
6, 2012 (Wayback capture of
http://techblog.netflix.com/2012/04/netflix-recommendations-beyond-5-stars.html; the current Medium copy
at netflixtechblog.com sat behind a Cloudflare check):
- "We looked at the two underlying algorithms with the best performance in the ensemble: Matrix
  Factorization (which the community generally called SVD, Singular Value Decomposition) and Restricted
  Boltzmann Machines (RBM). SVD by itself provided a 0.8914 RMSE, while RBM alone provided a competitive
  but slightly worse 0.8990 RMSE. A linear blend of these two reduced the error to 0.88."
- "they were built to handle 100 million ratings, instead of the more than 5 billion that we have ...
  But once we overcame those challenges, we put the two algorithms into production, where they are
  still used as part of our recommendation engine."
- On the Grand Prize ensemble: "We evaluated some of the new methods offline but the additional accuracy
  gains that we measured did not seem to justify the engineering effort needed to bring them into a
  production environment. Also, our focus on improving Netflix personalization had shifted to the next
  level by then."
- The 2009 press release already said: "Netflix members already are benefiting from improvements Netflix
  Prize contestants have contributed to the recommendations system."
- Confidence: high.

**N10. The sequel, the FTC and the lawsuit.**
- **FTC closing letter**, 12 March 2010, Maneesha Mithal (Associate Director, Division of Privacy and
  Identity Protection) to Reed Freeman, Morrison & Foerster, counsel for Netflix; file
  https://www.ftc.gov/sites/default/files/documents/closing_letters/netflix-inc./100312netflixletter.pdf
  (matter 102 3027; read from page images):
  - "On October 13, 2009, staff from the FTC's Division of Privacy and Identity Protection contacted your
    client ... Specifically, staff expressed concern that, despite Netflix's efforts to "anonymize" the
    customer data prior to its release, it would be possible to re-identify specific customers and
    thereby associate them with their movie viewing histories and preferences."
  - "Notwithstanding the research and its attendant publicity, Netflix announced on August 6, 2009, its
    intention to create a second contest, Netflix Prize 2 ("Prize 2"). ... In addition, the Prize 2 data
    set would contain certain demographic data about Netflix customers."
  - "in a letter to Netflix dated November 3, 2009, staff identified a number of concerns related to
    Prize 2." Netflix then "sent a letter to staff stating that it intended to suspend plans for Prize 2.
    Further, Netflix stated that if it releases a second data set in the future, it would not do so
    publicly; rather, it would release such data only to researchers who contractually agree to specific
    limitations on its use."
  - "Based upon these assurances, staff has determined to close the investigation." And: "The closing of
    this investigation is not to be construed as a determination that a violation may not have occurred,
    just as the pendency of an investigation should not be construed as a determination that a violation
    has occurred."
- **Netflix's own post**, Neil Hunt, "Netflix Prize Update," Netflix blog, Friday, March 12, 2010
  (Wayback capture of 14 Mar 2010,
  http://web.archive.org/web/20100314071658/http://blog.netflix.com/2010/03/this-is-neil-hunt-chief-product-officer.html):
  "In the past few months, the Federal Trade Commission (FTC) asked us how a Netflix Prize sequel might
  affect Netflix members' privacy, and a lawsuit was filed by KamberLaw LLC pertaining to the sequel."
  ... "We have reached an understanding with the FTC and have settled the lawsuit with plaintiffs." ...
  "In light of all this, we have decided to not pursue the Netflix Prize sequel that we announced on
  August 6, 2009."
- What Prize 2 was to be (Sept 21, 2009 press release): "Netflix Prize 2 focuses on the much harder
  problem of predicting movie enjoyment by members who don't rate movies often, or at all, by taking
  advantage of demographic and behavioral data". "The new data set ... will include, among other things,
  information about renters' ages, genders, ZIP codes, genre ratings and previously chosen movies." Note:
  that is the cold-start problem (M7), which makes a nice bridge for the toy.
- **The lawsuit (medium).** *Doe v. Netflix*, filed 17 Dec 2009, U.S. District Court for the Northern
  District of California, a class action; the lead plaintiff, "Jane Doe", alleged her ratings could
  reveal her sexual orientation; claims under the Video Privacy Protection Act (18 U.S.C. 2710) and the
  California Customer Records Act (Civil Code 1798.80). Source: Proskauer's Privacy Law Blog, Natalie
  Newman, 28 Dec 2009,
  https://privacylaw.proskauer.com/2009/12/articles/invasion-of-privacy/netflix-sued-for-largest-voluntary-privacy-breach-to-date/
  (read through a fetch tool's summary, so I paraphrase rather than quote). The complaint itself not
  read. Netflix's post confirms the suit, the law firm (KamberLaw), its link to the sequel and the
  settlement; that part is high.
- Confidence: high (FTC, Netflix), medium (lawsuit details).

**N11. Narayanan & Shmatikov: the de-anonymization.** Published version: "Robust De-anonymization of
Large Sparse Datasets," *2008 IEEE Symposium on Security and Privacy (SP 2008)*, pp. 111–125, May 2008,
DOI 10.1109/SP.2008.33 (Crossref). Preprint: arXiv:cs/0610105, "How To Break Anonymity of the Netflix
Prize Dataset", v1 Wed 18 Oct 2006, v2 Thu 22 Nov 2007 (https://arxiv.org/abs/cs/0610105). I read v2
(titled "Robust De-anonymization of Large Datasets (How to Break Anonymity of the Netflix Prize
Dataset)"), not the IEEE text.
- Abstract: "We demonstrate that an adversary who knows only a little bit about an individual subscriber
  can easily identify this subscriber's record in the dataset. Using the Internet Movie Database as the
  source of background knowledge, we successfully identified the Netflix records of known users,
  uncovering their apparent political preferences and other potentially sensitive information."
- Result (v2, §5): "With 8 movie ratings (of which 2 may be completely wrong) and dates that may have a
  14-day error, 99% of records be uniquely identified in the dataset. For 68%, two ratings and dates
  (with a 3-day error) are sufficient".
- Scope, in their words: the IMDb part used "a very small sample of a few dozen IMDb users. Results
  presented in this section should thus be viewed as a proof of concept."
- On Netflix's perturbation: from two acquaintances' records, "Netflix's claim that the data were
  perturbed [20] does not appear to be borne out. One of the subscribers had 1 of 306 ratings altered,
  and the other had 5 of 229 altered."
- Confidence: high (arXiv v2 read; IEEE version's wording may differ slightly).

## 10. Matrix factorization (Toy 3.4)

**M1. Koren, Bell & Volinsky (2009), "Matrix Factorization Techniques for Recommender Systems."**
*Computer* 42(8): 30–37, August 2009, DOI 10.1109/MC.2009.263 (Crossref, IEEE's deposit). Authors: Koren
(Yahoo Research), Bell and Volinsky (AT&T Labs–Research). Read from a circulated copy,
https://datajobs.com/data-science-repo/Recommender-Systems-%5BNetflix%5D.pdf, whose folios run 42–49
(symbols checked on the page image). Quotes below are located by section heading.
- Thesis (deck): "As the Netflix Prize competition has demonstrated, matrix factorization models are
  superior to classic nearest-neighbor techniques for producing product recommendations".
- Their account of the prize misstates one number: Figure 4 caption says "the Netflix system achieves
  RMSE = 0.9514 on the same dataset, while the grand prize's required accuracy is RMSE = 0.8563."
  0.8563 is 90% of the quiz score; the rules' qualifying RMSE is 0.8572 on the test set (N3). They also
  round the data to "about 500,000 anonymous customers" and "more than 17,000 movies".
- Confidence: high for the record and quotes; medium on the page numbers (see Corrections 7).

**M2. Factor vectors and the dot product** (KBV, "A basic matrix factorization model"): "Matrix
factorization models map both users and items to a joint latent factor space of dimensionality f, such
that user-item interactions are modeled as inner products in that space. Accordingly, each item i is
associated with a vector q_i ∈ ℝ^f, and each user u is associated with a vector p_u ∈ ℝ^f. For a given
item i, the elements of q_i measure the extent to which the item possesses those factors, positive or
negative. For a given user u, the elements of p_u measure the extent of interest the user has in items
that are high on the corresponding factors, again, positive or negative. The resulting dot product,
q_iᵀp_u, captures the interaction between user u and item i". Eq. (1): r̂_ui = q_iᵀp_u. Also: "Conventional
SVD is undefined when knowledge about the matrix is incomplete. Moreover, carelessly addressing only the
relatively few known entries is highly prone to overfitting." Confidence: high.

**M3. Regularization** (same section): Eq. (2), min over q*, p* of Σ_{(u,i)∈κ} (r_ui − q_iᵀp_u)² +
λ(‖q_i‖² + ‖p_u‖²), "Here, κ is the set of the (u,i) pairs for which r_ui is known (the training set)."
"The constant λ controls the extent of regularization and is usually determined by cross-validation."
Biases ("Adding biases"): r̂_ui = μ + b_i + b_u + q_iᵀp_u, with the worked example "the estimate for
Titanic's rating by Joe would be 3.9 stars (3.7 + 0.5 − 0.3)". Confidence: high.

**M4. SGD vs ALS** ("Learning algorithms"): "Two approaches to minimizing Equation 2 are stochastic
gradient descent and alternating least squares (ALS)." SGD: "Simon Funk popularized a stochastic
gradient descent optimization of Equation 2 (http://sifter.org/~simon/journal/20061211.html) wherein the
algorithm loops through all ratings in the training set." Updates: e_ui = r_ui − q_iᵀp_u; q_i ← q_i +
γ·(e_ui·p_u − λ·q_i); p_u ← p_u + γ·(e_ui·q_i − λ·p_u). ALS: "Because both q_i and p_u are unknowns,
Equation 2 is not convex. However, if we fix one of the unknowns, the optimization problem becomes
quadratic and can be solved optimally." "While in general stochastic gradient descent is easier and
faster than ALS, ALS is favorable in at least two cases": parallelization and implicit data.
Confidence: high.

**M5. Scale of the winners' models** ("Netflix Prize competition"): "Our winning entries consist of more
than 100 different predictor sets, the majority of which are factorization models using some variants of
the methods described here." Real models use "20 to 100 factors" (Latent factor models paragraph).
Confidence: high.

**M6. What the factors mean (and don't).**
- KBV, on latent factor models: "For movies, the discovered factors might measure obvious dimensions such
  as comedy versus drama, amount of action, or orientation to children; less well-defined dimensions
  such as depth of character development or quirkiness; or completely uninterpretable dimensions."
- **Figure 2 is made up on purpose**: "Figure 2 illustrates this idea for a simplified example in two
  dimensions. Consider two hypothetical dimensions characterized as female- versus male-oriented and
  serious versus escapist. The figure shows where several well-known movies and a few fictitious users
  might fall on these two dimensions." Caption: "A simplified illustration of the latent factor
  approach".
- **Figure 3 is real data, read after the fact**: "The first two vectors from a matrix decomposition of
  the Netflix Prize data." Text: "Someone familiar with the movies shown can see clear meaning in the
  latent factors. The first factor vector (x-axis) has on one side lowbrow comedies and horror movies,
  aimed at a male or adolescent audience (Half Baked, Freddy vs. Jason), while the other side contains
  drama or comedy with serious undertones and strong female leads (Sophie's Choice, Moonstruck). The
  second factorization axis (y-axis) has independent, critically acclaimed, quirky films (Punch-Drunk
  Love, I Heart Huckabees) on the top, and on the bottom, mainstream formulaic films (Armageddon, Runaway
  Bride)." And: "some movies neighboring one another typically would not be put together. For example,
  Annie Hall and Citizen Kane are next to each other."
- Reading for the toy: the axes get names only by a person looking at which items sit at each end; the
  model never assigns meanings, and M9 shows why a particular axis isn't pinned down at all.
- Confidence: high.

**M7. Cold start, new users and new items** (KBV, "Recommender system strategies"): "While generally
more accurate than content-based techniques, collaborative filtering suffers from what is called the cold
start problem, due to its inability to address the system's new products and users. In this aspect,
content filtering is superior." And ("Additional input sources"): "Often a system must deal with the
cold start problem, wherein many users supply very few ratings, making it difficult to reach general
conclusions on their taste. A way to relieve this problem is to incorporate additional sources of
information about the users." Confidence: high.

**M8. Simon Funk, "Netflix Update: Try This at Home."** Blog post dated "Monday, December 11, 2006",
https://sifter.org/~simon/journal/20061211.html (read directly). Simon Funk is Brandyn Webb: Bennett &
Lanning credit "the early lucid and detailed description of an SVD implementation by Brandyn Webb (aka
"Simon Funk") and Vincent DiCarlo [6] that helped advance the pursuit of the SVD approaches."
- Context: "here's where I tell all about how I (now we) got to be tied for third place on the netflix
  prize."
- The model: "we limit it to forty aspects, such that each movie is described only by forty values
  saying how much that movie exemplifies each aspect, and correspondingly each user is described by
  forty values saying how much they prefer each aspect. To combine these all together into a rating, we
  just multiply each user preference by the corresponding movie aspect, and then add those forty leanings
  up".
- The trick, gradient on the known cells only: "Just take the derivative of the approximation error and
  follow it. This has the added bonus that we can choose to simply ignore the unknown error on the 8.4B
  empty slots." Update: `userValue[user] += lrate * err * movieValue[movie]; movieValue[movie] += lrate *
  err * userValue[user];` with lrate 0.001. He trained one feature at a time: "this will train one
  feature (aspect), and in particular will find the most prominent feature remaining". Initialization:
  "I initialize both vectors to 0.1, 0.1, 0.1, 0.1, ...."
- Regularization, motivated by a one-rating user (useful for the cold-start beat): "imagine you have a
  user who has only rated one movie, say American Beauty" ... the algorithm could end up "setting our
  user's preference for Action to a huge -150.0". Fix: `userValue[user] += lrate * (err *
  movieValue[movie] - K * userValue[user]);` "This is essentially equivalent to penalizing the magnitude
  of the features"; "Vincent liked K=0.02 or so, with well over 100 features".
- On scale ambiguity: "If you're wondering where the diagonal scaling matrix is, it gets arbitrarily
  rolled in to the two side matrices".
- Confidence: high.

**M9. Factors are fixed only up to a transformation (the rotation point).** Udell, Horn, Zadeh & Boyd,
"Generalized Low Rank Models," *Foundations and Trends in Machine Learning* 9(1): 1–118 (2016), DOI
10.1561/2200000055 (Crossref). Read arXiv:1410.0342v4 (5 May 2015); pages below are the arXiv copy's.
- §2.1 PCA, p. 9: "The solution to (3) is clearly not unique: if X, Y is a solution, then so is XG,
  G⁻¹Y for any invertible matrix G ∈ ℝ^{k×k}."
- §2.2 Quadratically regularized PCA, p. 10: "solutions are still not unique: if X, Y is a solution, then
  so is XT, T⁻¹Y for any orthogonal matrix T ∈ ℝ^{k×k}."
- §3 Generalized regularization (covers the missing-entries objective, §2.4's Σ over observed (i,j)),
  p. 16: "Solutions to (11) need not be unique, depending on the choice of regularizers. If X and Y are
  a solution, then so are XT and T⁻¹Y, where T is any nonsingular matrix that satisfies r(UT) = r(U) for
  all U and r̃(T⁻¹V) = r(V) for all V."
- For the toy: predictions depend only on the dot products; rotating every cat vector and every toy
  vector by the same rotation leaves all dot products, and the L2 penalty, unchanged. So "factor 1"
  has no fixed meaning. (A biased model with μ, b_u, b_i is unaffected; the biases aren't rotated.)
- Confidence: high.

## 11. Collaborative filtering: the term and the cold-start name (Toy 3.4)

**R6. Goldberg, Nichols, Oki & Terry (1992), "Using collaborative filtering to weave an information
tapestry."** *Communications of the ACM* 35(12): 61–70, December 1992, DOI 10.1145/138859.138867
(Crossref). Read the Xerox PARC technical report CSL-92-10, September 1992 ("A version of this paper will
appear in Communications of the ACM, December 1992"), via bitsavers,
https://ftp.mirrorservice.org/sites/www.bitsavers.org/pdf/xerox/parc/techReports/CSL-92-10_Using_Collaborative_Filtering_to_Weave_an_Information_Tapestry.pdf
(quote checked on the page image).
- §1.0, p. 1: "Tapestry is an experimental mail system developed at the Xerox Palo Alto Research
  center." ... "A basic tenet of the Tapestry work is that more effective filtering can be done by
  involving humans in the filtering process."
- Definition, same page: "Collaborative filtering simply means that people collaborate to help each other
  perform filtering by recording their reactions to documents that they read, such as the fact that a
  document was particularly interesting (or particularly uninteresting). These reactions, more generally
  called annotations, can be accessed by others' filters."
- Who coined it: KBV 2009 say "collaborative filtering, a term coined by the developers of Tapestry, the
  first recommender system." (Medium for "coined" and "first": KBV's attribution; I did not search for
  earlier uses.)
- Note: Tapestry filtered email and news by people's annotations; it didn't predict ratings
  automatically. Automated rating-based prediction is usually traced to GroupLens: Resnick, Iacovou,
  Suchak, Bergstrom & Riedl, *Proc. CSCW '94*, pp. 175–186, DOI 10.1145/192844.192905 (Crossref; title
  recorded there as "GroupLens"; the full title "GroupLens: An Open Architecture for Collaborative
  Filtering of Netnews" is the conventional one, not seen on a publisher page; text not read).
- Confidence: high for Tapestry (TR text; CACM wording may differ slightly).

**R8. Schein, Popescul, Ungar & Pennock (2002), "Methods and metrics for cold-start recommendations."**
*Proceedings of the 25th Annual International ACM SIGIR Conference*, pp. 253–260, 11 Aug 2002 (SIGIR
'02, Tampere), DOI 10.1145/564376.564421 (Crossref). Abstract (OpenAlex record of the ACM abstract; the
ACM page and the UPenn postprint both blocked my fetch): "We benchmark our algorithm against a naïve
Bayes classifier on the cold-start problem, where we wish to recommend items that no one in the
community has yet rated." Also: "We introduce a new performance metric, the CROC curve". Scope: their
cold start is the new-**item** case. Confidence: high for the record, medium for the abstract wording;
the paper body not read, so I can't say whether they coined "cold start" (they don't claim to in the
abstract).

---

## Commonly misstated (the copy avoids these)

1. **"Kohonen invented competitive learning."** Competitive learning and input-driven topographic
   self-organization came first (von der Malsburg 1973; Amari 1980; Grossberg 1976; vector quantization
   is older still). Kohonen's 1990 review has a section titled "Early Work on Competitive Learning";
   his claim is a robust process giving *globally* ordered maps (P1–P4).
2. **"Kohonen introduced the SOM in 1982."** First published at a 1981 conference; the 1982 journal paper
   is the standard citation; Kohonen says "Around 1981–82" (K2).
3. **"There is one correct map."** Kohonen 1982: "eight equally probable symmetrical alternatives";
   1990: any "mirror or point-symmetric inversion, mainly depending on the initial values" (K8).
4. **"The SOM does gradient descent on an energy function."** The basic algorithm "has not yet been
   shown to be derivable from any energy function" (Kohonen 2013); Erwin et al. proved it cannot be a
   gradient descent on a single energy function in the 1D continuous case. Modified SOMs do have
   energies (Heskes & Kappen) (D4).
5. **"Twists happen when you shrink too fast" quoted as Kohonen's words.** His words: "If the
   neighborhood is too small to start with" ... "mosaic-like parcellations" (K6).
6. **"Topographic error counts diagonal neighbors."** It depends on the implementation. The SOM Toolbox
   counts only grid-distance-1 units (4-neighbor on a square grid). State the toy's choice (Q2).
7. **Kiviluoto's measure cited to "ICANN'96"** (as the TU Wien SOMToolbox page does). It was ICNN'96,
   vol. 1, pp. 294–299 (Q1).
8. **"The SOM shows how the brain builds maps."** Inspired by brain maps; Kohonen 1982: "the intention is
   by no means to assert that self-organization is mainly of neural origin"; 1990: developed "further in
   the technical than in the biological direction" (K3).
9. **"The color-sorting demo is Kohonen's."** No source found (C-demo).
10. **"Netflix put the winning algorithm into production."** It put matrix factorization (SVD) and RBMs
    from the 2007 Progress Prize into production; the Grand Prize ensemble's extra gains "did not seem
    to justify the engineering effort" (N9).
11. **"BellKor's Pragmatic Chaos had the best score."** Tied with The Ensemble at 0.8567 on the test set
    (four decimals); won because it was submitted first, per the rules' tie-break. The public quiz board
    showed The Ensemble ahead, 0.8553 to 0.8554 (N1, N6).
12. **"BPC beat The Ensemble by 24 minutes."** BPC submitted about 20 minutes (19 min 54 s) before The
    Ensemble; "24 minutes" is to the contest's close (N6).
13. **"Netflix's goal was RMSE 0.8563"** (KBV's figure caption). The qualifying bar was 0.8572 on the
    test set, 90% of 0.9525 (N3, M1).
14. **"The Netflix data was anonymized safely" / "perturbation protected it."** Narayanan & Shmatikov
    re-identified records with little background knowledge, found little perturbation in two known
    records, and the FTC's concern about re-identification led Netflix to drop Prize 2 (N10, N11).
15. **"Netflix was found to have violated privacy law."** The FTC closed its inquiry with no
    determination either way; the lawsuit (about the sequel, per Netflix) was settled (N10).
16. **"The de-anonymization came after the contest."** arXiv v1 was 18 Oct 2006, 16 days after launch;
    the FTC letter's "Following the conclusion of Prize 1" is wrong on this point (N11).
17. **"About 500,000 users."** 480,189 users and 17,770 movies; "about 500,000" is a rounding used by
    KBV, Funk and N&S (N2).
18. **"Latent factors mean comedy vs drama / male vs female."** KBV's male/female × serious/escapist
    chart is a hypothetical illustration; real factors are interpreted after the fact and some are
    "completely uninterpretable"; any rotation of the factor space fits equally well (M6, M9).
19. **"Simon Funk invented matrix factorization for recommenders."** KBV: he "popularized" SGD for it;
    Bennett & Lanning credit Webb ("Simon Funk") *and* Vincent DiCarlo with an "early lucid and detailed
    description" (M4, M8).
20. **"Tapestry was a rating predictor / movie recommender."** It filtered email and news using people's
    annotations (R6).
21. **"Schein et al. defined cold start as a new user."** Their cold start is items "that no one in the
    community has yet rated" (R8).
22. **"Toy 3.4 = §3.4."** The section is §3.5; and 1st-edition numbers differ (§2.5.7, §10.5.2) (A1, A4).

---

## What I couldn't check

- **Aggarwal's chapter bodies** (§3.5, §12.6): his notation, examples, whether §3.5 uses SGD or ALS, or
  how §12.6.2 schedules the neighborhood. Titles and pages only (A1).
- **Kiviluoto 1996 full text**: his exact definition and adjacency rule (4-, 8- or hexagonal
  neighbors). Used the SOM Toolbox implementation from the same lab instead (Q1, Q2).
- **Erwin, Obermayer & Schulten 1992a/b full texts** (abstracts only); whether they use the words "kink"
  or "twist".
- **Kohonen's book** (any edition) and whether it contains a color example.
- **KBV's page range discrepancy** (30–37 in IEEE metadata vs folios 42–49 in the circulated PDF): not
  resolved against IEEE Xplore directly.
- **Narayanan & Shmatikov's IEEE S&P text** (read arXiv v2).
- **Tapestry's CACM text** (read the PARC tech report).
- **Schein et al.'s paper body** (abstract via OpenAlex).
- **Doe v. Netflix complaint** and docket; the "last call" notice on the Netflix forum (secondary quotes
  only); Netflix's 6 Aug 2009 sequel announcement itself (dated by the FTC letter and Netflix's 2010
  post).
- **Aalto University's in-memoriam page** (HTTP 406).
- **Bauer & Pawelzik 1992, Amari 1980, Heskes 1999, GroupLens 1994**: records only.

## Low / unverified (not for the pages)

- **Kiviluoto used [some specific] neighbor rule**: unknown; don't claim one.
- **Contest close at "July 26, 2009 18:42:37 UTC"**: seen only in secondary quotes of the last-call
  notice (consistent with Netflix's "24 minutes").
- **Case number "C 09-05903"** for the Netflix suit, and a caption "Valdez-Marquez et al. v. Netflix":
  from a blog snippet in search results; not checked.
- **"Neighborhood range decreasing too rapidly leaves the map insufficient time to unfold"**: a 2006
  UC3M technical report (Vegas & Muruzábal) surfaced by search; not read.
- **A 2008 WASET paper** (Arsuaga Uriarte & Díaz Martín, "Topology Preservation in SOM") claims topographic
  error "devaluates the rectangular maps"; low-quality venue, not used.
- **The ai-junkie.com SOM tutorial** as the popular source of the RGB demo: credited by later
  tutorials; not opened, no date.
- **The six-decimal test RMSEs (0.856704 / 0.856714)**: from Feuerverger et al. 2012, who don't cite
  where they got them in the passage I read.
