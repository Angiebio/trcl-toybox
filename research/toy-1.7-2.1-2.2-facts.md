# Toys 1.7, 2.1 and 2.2 facts packet: "Layers of Whiskers", "Pass the Blame", "Backprop by Hand"

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy. Every fact below was checked
against the source named, on 23 Dec 2026, unless its confidence line says otherwise. Quotes are exact as
read; where I read a scan or an OCR text layer, the confidence line says so.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part (or only as OCR).
**Low / unverified**: widely repeated, but I could not check it. Those are collected at the end.

**Which toy uses what.** Toy 1.7 (hidden layer, features, nonlinearity): sections 1, 2, 5. Toy 2.1
(chain rule on a graph, paths add): sections 1, 2.4, 4, 7. Toy 2.2 (2-2-1 sigmoid by hand, one step,
finite-difference check): sections 1, 2.4–2.5, 6. History drawers for all three: section 3 and the stories.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

Bibliographic record as in `toy-01-facts.md` F1.1 (Springer Cham 2023, DOI
[10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0)).

**F1.1 Where the three toys live (2nd-ed numbering).** Section numbers, titles and start pages from
Springer's free front-matter PDF, which prints the full contents:
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 . Chapter page ranges from Springer's chapter
records: ch. 1 pp. 1–27 ([DOI …_1](https://doi.org/10.1007/978-3-031-29642-0_1)), ch. 2 pp. 29–71
([DOI …_2](https://doi.org/10.1007/978-3-031-29642-0_2)).

| Toy | Section (title as printed) | Starts p. |
|---|---|---|
| 1.7 | 1.4 Multilayer Neural Networks | 13 |
| 1.7 | 1.4.1 The Multilayer Network as a Computational Graph (the only subsection of 1.4) | 15 |
| 1.7 | 1.5 The Importance of Nonlinearity | 17 |
| 1.7 | 1.5.1 Nonlinear Activations in Action | 18 |
| (1.7, optional) | 1.6 Advanced Architectures and Structured Data | 20 |
| 2.1 | 2.1 Introduction | 29 |
| 2.1 | 2.2 The Computational Graph Abstraction | 30 |
| 2.1 | 2.2.1 Computational Graphs Create Complex Functions | 31 |
| 2.1 | 2.3 Backpropagation in Computational Graphs | 33 |
| 2.1 | 2.3.1 Computing Node-to-Node Derivatives with the Chain Rule | 34 |
| 2.1 | 2.3.2 Dynamic Programming for Computing Node-to-Node Derivatives | 38 |
| 2.1/2.2 | 2.3.3 Converting Node-to-Node Derivatives into Loss-to-Weight Derivatives | 42 |
| 2.2 | 2.4 Backpropagation in Neural Networks | 44 |
| 2.2 | 2.4.1 Some Useful Derivatives of Activation Functions | 46 |
| 2.2 | 2.4.2 Examples of Updates for Various Activations | 48 |
| 2.2 (later toy) | 2.6.3 Checking the Correctness of Gradient Computation | 60 |
| (2.2, optional) | 2.7.3 Initialization | 66 |
| (optional) | 2.8 Backpropagation Is Interpretable | 67 |

- Confidence: high for numbers, titles, pages.
- **Not in the 2nd-ed contents:** there is no section or subsection titled "pathwise aggregation" or
  "pre-activation / post-activation variables". Those ideas carry 1st-edition names (see F1.4). Do not print
  them as 2nd-ed section titles. Gradient checking is §2.6.3, titled "Checking the Correctness of Gradient
  Computation".

**F1.2 Chapter 2's own history paragraph (pp. 29–30, from Springer's free two-page preview,
https://page-one.springer.com/pdf/preview/10.1007/978-3-031-29642-0_2 ).**
- Epigraph: "Don't re-invent the wheel, just re-align it." – Anthony J. D'Angelo
- §2.1: "In the early years, methods for training multilayer networks were not known, primarily because of
  the unfamiliarity of the computer science community with ideas that were used quite frequently in control
  theory [54, 247]. … At this point, an algorithm for training neural networks was popularized by Rumelhart
  et al. [424, 425] in the form of the "backpropagation" algorithm. This algorithm had its roots in control
  theory, and was re-invented several times [54, 247, 543, 544]." ([54] Bryson 1961; [247] Kelley 1960;
  [543] Werbos 1974 thesis; [544] Werbos 1994 book.)
- Footnote 1: "Although the backpropagation algorithm was popularized by the Rumelhart et al. papers [424,
  425], it had (independently) been studied earlier in the context of control theory. Crucially, Paul
  Werbos's forgotten (and eventually rediscovered) thesis [543] in 1974 discussed how these backpropagation
  methods could be used in neural networks. Nevertheless, Rumelhart et al.'s papers in 1986 were
  significant in contributing to a better understanding and appreciation of these ideas."
- Preface, same theme: "These ideas are strikingly similar to classical optimization methods in control
  theory, which historically preceded the development of neural network algorithms."
- Confidence: high. Note Aggarwal's word is "popularized", which is the safe verb (F3.12). His footnote's
  claim about the 1974 thesis is one side of a real disagreement (F3.5).

**F1.3 Aggarwal's definition of a computational graph (§2.2, p. 30, same preview).**
"Definition 2.2.1 (Directed Acyclic Computational Graph) A directed acyclic computational graph is a
directed acyclic graph of nodes, where each node contains a variable. Edges might be associated with
learnable parameters. A variable in a node is either fixed externally (for input nodes with no incoming
edges), or it is a computed as a function of the variables in the tail ends of edges incoming into the node
and the learnable parameters on the incoming edges." [sic, "it is a computed"] He adds: "The main
restriction is that the graph needs to be acyclic in order for computations of variables to be performed in
a clearly defined way."
- Confidence: high. Good anchor for Toy 2.1's graph.

**F1.4 "Pathwise aggregation" and pre-/post-activation, in Aggarwal's own words (1st-edition slides).**
Source: Aggarwal's lecture slides for the 1st edition, chapter 3 (§3.2), linked from his book page
http://www.charuaggarwal.net/neural.htm ; PDF http://www.charuaggarwal.net/Chap3slides.pdf . His page says:
"These slides are currently only for the first edition in large part."
- "Pathwise Aggregation Lemma … Let a non-null set P of paths exist from a variable w in the computational
  graph to output o. … The value of ∂o/∂w is given by computing the product of the local gradients along
  each path in P, and summing these products over all paths."
- His worked example (multivariable chain rule): o = cos(w²) + sin(w²), with the local derivatives
  multiplied along each of two paths and the two path products added.
- On cost: "Not very practical approach … Million paths for a network with 100 nodes in each layer and
  three layers." "The beautiful dynamic programming idea of backpropagation rescues us from complexity."
  "We should not have to differentiate w² twice!"
- Pre- vs post-activation: "Pre-activation variables or post-activation variables or both as the node
  variables of the computation graph? … The three lead to different updates but the end result is
  equivalent." "Pre-activation approach more common in textbooks."
- Confidence: high that these are Aggarwal's terms and wording in his 1st-ed teaching slides. Medium
  (not checked) that the 2nd-ed text of §2.3.1–2.3.2 uses the same lemma name. Copy can say "Aggarwal calls
  this pathwise aggregation" safely; do not give it a 2nd-ed lemma number.

**F1.5 Aggarwal on linear layers collapsing (1st-edition slides, ch. 1).**
http://www.charuaggarwal.net/Chap1slides.pdf : "A neural network with any number of layers but only linear
activations can be shown to be equivalent to a single-layer network." And: "A multi-layer network that uses
only the identity activation function in all its layers reduces to a single-layer network that performs
linear regression." Also: "Nonlinear hidden layers perform the role of hierarchical feature engineering."
- Confidence: high for the slide wording; the 2nd-ed §1.5 body is not read (its title, "The Importance of
  Nonlinearity", fits). Book-grade statements of the same fact are in F5.1.

**F1.6 Loss convention in Aggarwal §2.4: not checked.** The free preview stops at p. 30. Whether his §2.4
uses squared error with or without the ½ is not visible to me. (The 1986 Nature paper uses the ½; F2.4.)

**F1.7 Two quirks in Aggarwal's bibliography (back-matter PDF, https://link.springer.com/content/pdf/bbm:978-3-031-29642-0/1 ).**
- Ref [425] gives the PDP chapter title as "Learning internal representations by back-propagating errors".
  The chapter's real title is "Learning Internal Representations by Error Propagation" (F2.7). Do not copy
  the title from Aggarwal.
- The bibliography has no entry for Linnainmaa (searched the back matter). His history runs through control
  theory, Werbos and Rumelhart et al. only.
- Confidence: high.

---

## 2. Rumelhart, Hinton & Williams (1986)

**F2.1 Citation.** Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). Learning representations by
back-propagating errors. *Nature*, 323(6088), 533–536. DOI
[10.1038/323533a0](https://doi.org/10.1038/323533a0). A "Letters to Nature" item. Received 1 May 1986;
accepted 31 July 1986; issue date 9 October 1986. Affiliations: Rumelhart and Williams, Institute for
Cognitive Science, University of California, San Diego; Hinton, Department of Computer Science,
Carnegie-Mellon University.
- Source: Nature article page (https://www.nature.com/articles/323533a0) and Crossref; full text read in
  the scan Hinton hosts, https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf (page images read directly).
- Confidence: high.

**F2.2 The abstract, exactly (the key quote for Toy 1.7).**
"We describe a new learning procedure, back-propagation, for networks of neurone-like units. The procedure
repeatedly adjusts the weights of the connections in the network so as to minimize a measure of the
difference between the actual output vector of the net and the desired output vector. As a result of the
weight adjustments, internal 'hidden' units which are not part of the input or output come to represent
important features of the task domain, and the regularities in the task are captured by the interactions of
these units. The ability to create useful new features distinguishes back-propagation from earlier, simpler
methods such as the perceptron-convergence procedure¹." (¹ = Rosenblatt, *Principles of Neurodynamics*, 1961.)
- Confidence: high (Nature's page and the scan agree word for word).
- **Commonly misstated:** note the paper itself calls the procedure "new" (see F3.10 for how Hinton later
  put that). Spelling in the paper is "back-propagation" and British "neurone".

**F2.3 The family-tree network: hidden units that found features nobody named for them.**
Two isomorphic family trees, one English and one Italian, 12 people each (Fig. 2). Relationships:
"{father, mother, husband, wife, son, daughter, uncle, aunt, brother, sister, nephew, niece}". A five-layer
network (Fig. 3: 24 person-1 input units plus 12 relationship input units; 6 + 6 units in layer two; 12
central; 6 penultimate; 24 outputs) "after the network was trained on 100 of the 104 possible triples".
- Fig. 4 caption, exactly (p. 535): "Unit 1 is primarily concerned with the distinction between English
  and Italian and most of the other units ignore this distinction. This means that the representation of an
  English person is very similar to the representation of their Italian equivalent. The network is making
  use of the isomorphism between the two family trees to allow it to share structure and it will therefore
  tend to generalize sensibly from one tree to the other. Unit 2 encodes which generation a person belongs
  to, and unit 6 encodes which branch of the family they come from. The features captured by the hidden
  units are not at all explicit in the input and output encodings, since these use a separate unit for each
  person. Because the hidden features capture the underlying structure of the task domain, the network
  generalizes correctly to the four triples on which it was not trained."
- Fig. 3 caption, a charming detail: in the example "there are two correct answers (marked by black dots)
  because Colin has two aunts."
- Also in the paper: a mirror-symmetry detector; "The learning procedure discovered an elegant solution
  using just two intermediate units" (Fig. 1; "1,425 sweeps through the set of 64 possible input vectors").
- Confidence: high (read from the page images).
- **Commonly misstated:** "a hidden unit learned nationality." The paper's words are "the distinction
  between English and Italian", and "primarily concerned with", not "only". Three of the six units shown
  are interpreted (units 1, 2, 6); the paper does not claim every unit has a clean meaning. These are units
  in the second layer of a five-layer net, so "hidden units" is right but "the hidden layer" (singular) is
  not.

**F2.4 Their equations match Toy 2.2 step for step (pp. 533–535).**
- Forward pass, layer by layer: "All units within a layer have their states set in parallel, but different
  layers have their states set sequentially, starting at the bottom and working upwards until the states of
  the output units are determined." Total input "x_j = Σ_i y_i w_ji" (1); output "y_j = 1/(1 + e^−x_j)" (2).
  Bias: "an extra input to each unit which always has a value of 1."
- Loss, **with the ½**: "E = ½ Σ_c Σ_j (y_j,c − d_j,c)²" (3).
- Backward pass: "∂E/∂y_j = y_j − d_j" (4); "We can then apply the chain rule to compute ∂E/∂x_j";
  "∂E/∂x_j = ∂E/∂y_j · y_j(1 − y_j)" (5); "∂E/∂w_ji = ∂E/∂x_j · ∂x_j/∂w_ji = ∂E/∂x_j · y_i" (6).
- **Paths add (Toy 2.1's point, in 1986 notation):** "so taking into account all the connections emanating
  from unit i we have ∂E/∂y_i = Σ_j ∂E/∂x_j · w_ji" (7).
- Step: "Δw = −ε∂E/∂w" (8); momentum version (9). They note "One way of using ∂E/∂w is to change the
  weights after every input-output case", though their reported runs accumulated over all cases first.
- Starting weights: "To break symmetry we start with small random weights."
- Confidence: high. Toy 2.2 can say its loss and update are the ones in the 1986 paper, if it uses the ½.

**F2.5 The paper's own caveats (good for honest copy).**
- "The most obvious drawback of the learning procedure is that the error-surface may contain local minima
  so that gradient descent is not guaranteed to find a global minimum."
- "The learning procedure, in its current form, is not a plausible model of learning in brains. However,
  applying the procedure to various tasks shows that interesting internal representations can be
  constructed by gradient descent in weight-space, and this suggests that it is worth looking for more
  biologically plausible ways of doing gradient descent in neural networks."
- Confidence: high.

**F2.6 Whom the Nature paper credited.** "Variants on the learning procedure have been discovered
independently by David Parker (personal communication) and by Yann Le Cun³." (³ = Le Cun, Y. Proc.
Cognitiva 85, 599–604 (1985).) The paper cites no earlier work by Werbos or Linnainmaa.
- Confidence: high.

**F2.7 The longer chapter.** Rumelhart, D. E., Hinton, G. E., & Williams, R. J. (1986). Learning Internal
Representations by Error Propagation. In D. E. Rumelhart & J. L. McClelland (Eds.), *Parallel Distributed
Processing: Explorations in the Microstructure of Cognition, Vol. 1: Foundations* (pp. 318–362). MIT Press.
(Chapter 8. Page range and editors as in the Nature paper's ref. 4.)
- Read in a scanned copy: https://cs.uwaterloo.ca/~y328yu/classics/bp.pdf (OCR text layer; page numbers
  from the running heads).
- p. 322: "We call this the generalized delta rule. From other considerations, Parker (1985) has
  independently derived a similar generalization, which he calls learning-logic. Le Cun (1985) has also
  studied a roughly similar learning scheme."
- p. 328: "Similarly, since a linear system achieves no advantage from hidden units, a linear activation
  function will not suffice either. Thus, we need a continuous, nonlinear activation function. In most of our
  experiments we have used the logistic activation function".
- p. 362: "On many occasions we have been surprised to learn of new methods of computing interesting
  functions by observing the behavior of our learning algorithm."
- An earlier version was UCSD Institute for Cognitive Science Report 8506 (September 1985), DTIC accession
  ADA164453 (from the DTIC record in search results; the PDF itself did not download).
- Confidence: medium-high (title, authors and pages high; quotes read from OCR of a scan, checked for
  sense). I found no mention of Werbos in the chapter text; the volume's consolidated references were not
  checked.

---

## 3. Who did what before 1986 (backpropagation's history)

The short version, which every source below supports: the reverse-mode way of computing derivatives was
found several times, by different people in different fields, before 1986. The 1986 paper made it famous
for neural networks by showing what hidden units learn with it. The sources disagree on who was "first",
and especially on what Werbos's 1974 thesis contained about neural networks.

**F3.1 Control-theory roots (1960–62).**
- Kelley, H. J. (1960). Gradient theory of optimal flight paths. *ARS Journal* 30(10), 947–954. DOI
  [10.2514/8.5282](https://doi.org/10.2514/8.5282).
- Bryson, A. E. (1961). A gradient method for optimizing multi-stage allocation processes. Proc. Harvard
  University Symposium on Digital Computers and their Applications. (No DOI; cited identically by Aggarwal
  [54] and Schmidhuber.)
- Dreyfus, S. E. (1962). The numerical solution of variational problems. *J. Math. Anal. Appl.* 5(1),
  30–45. DOI [10.1016/0022-247X(62)90004-5](https://doi.org/10.1016/0022-247X(62)90004-5).
- Dreyfus later tied these to neural nets in a title that says it all: Dreyfus, S. E. (1990). Artificial
  neural networks, back propagation, and the Kelley-Bryson gradient procedure. *J. Guidance, Control, and
  Dynamics* 13(5), 926–928. DOI [10.2514/3.25422](https://doi.org/10.2514/3.25422).
- Aggarwal cites Kelley and Bryson as the control-theory roots (F1.2). Schmidhuber calls Kelley 1960 "A
  precursor of BP" and credits Dreyfus 1962 with "A simplified derivation … [that] uses only the Leibniz
  chain rule".
- Confidence: medium. Metadata verified on Crossref; I did not read Kelley, Bryson or Dreyfus. Use them only
  as "control theory in the early 1960s", which Aggarwal's own text supports.

**F3.2 Seppo Linnainmaa's 1970 master's thesis (University of Helsinki, in Finnish).**
- Title page (read in the scan Schmidhuber hosts, https://people.idsia.ch/~juergen/linnainmaa1970thesis.pdf ):
  "Seppo Linnainmaa / ALGORITMIN KUMULATIIVINEN PYÖRISTYSVIRHE YKSITTÄISTEN PYÖRISTYSVIRHEIDEN
  TAYLOR-KEHITELMÄNÄ / Pro gradu-tutkielma · ohjaaja professori M.Tienari / Tapiola 1970".
- English title as Linnainmaa himself cited it in 1976: "The representation of the cumulative rounding error
  of an algorithm as a Taylor expansion of the local rounding errors, (In Finnish), Master's Thesis,
  Department of Computer Science, University of Helsinki, Helsinki, Finland, 1970."
- Finnish abstract (Yhteenveto), last sentence: "Sovellutuksiin liittyvät ohjelmat on ajettu IBM
  7094-tietokoneella." My translation of the whole abstract: the cumulative rounding error of algorithms in
  floating-point arithmetic is analysed by expanding it as a Taylor expansion of the individual rounding
  errors; an analytic method and a computer-suited method are given; a statistical model of the individual
  relative rounding error is built; applications are small algorithms (a² − b² = (a+b)·(a−b)), Horner's
  scheme and Gauss–Jordan matrix inversion; "the programs for the applications were run on an IBM 7094
  computer."
- It is a thesis about rounding errors. It does not mention neural networks (Schmidhuber: "albeit without
  reference to NNs").
- Confidence: high for title page, supervisor, place, year and the IBM 7094 line; medium for my translation
  of the abstract. I did not read the body. (Schmidhuber's note says the reverse-mode material is in
  "chapters 6-7 and FORTRAN code on pages 58-60"; not checked.)

**F3.3 Linnainmaa (1976), the English publication.** Linnainmaa, S. (1976). Taylor expansion of the
accumulated rounding error. *BIT* 16(2), 146–160. DOI [10.1007/BF01931367](https://doi.org/10.1007/BF01931367).
Received 22 Jan 1976.
- Abstract: "The article describes analytic and algorithmic methods for determining the coefficients of the
  Taylor expansion of an accumulated rounding error with respect to the local rounding errors, and hence
  determining the influence of the local errors on the accumulated error."
- The backward sweep in his words: "Algorithm T … utilizes the contents of the previously mentioned tables in
  reverse order."
- Source: open copy https://papers.baulab.info/papers/also/Linnainmaa-1976.pdf ; Crossref.
- Confidence: high.

**F3.4 Griewank (2012), the AD community's history.** Griewank, A. (2012). Who invented the reverse mode of
differentiation? *Documenta Mathematica*, Extra Volume ISMP ("Optimization Stories"), 389–400. DOI
[10.4171/DMS/6/38](https://doi.org/10.4171/DMS/6/38); stable copies at EMS Press
(https://ems.press/books/dms/251/4949) and EMIS (https://www.emis.de/journals/DMJDMV/vol-ismp/52_griewank-andreas-b.html).
Read in full (open copy https://papers.baulab.info/papers/also/Griewank-2012.pdf).
- His framing: "there have been many incarnations of this reversal technique, which has been suggested by
  several people from various fields since the late 1960s, if not earlier."
- Linnainmaa: "Seppo Linnainmaa (Lin76) of Helsinki says the idea came to him on a sunny afternoon in a
  Copenhagen park in 1970. He used it as a tool for estimating the effects of arithmetic rounding errors on
  the results of complex expressions." And: "he did not market his approach as a method for cheaply
  evaluating gradients either, so there was little resonance until I called him up from Argonne in the late
  eighties. In fact, only in 1976 he published some of the results from his thesis in English."
- Someone possibly earlier: "Gerardi Ostrowski (OVB71) discovered and used it some five years earlier in
  the context of certain process models in chemical engineering."
- Werbos: "Motivated by the special case of back-propagation in neural networks, Paul Werbos (Wer82)
  compared the forward and reverse propagation of derivatives for discrete time-depedent problems with
  independent numbers of input, state, and output variables." [sic, "depedent"]
- Speelpenning: "Bernt Speelpenning (Spe80) arrived at the reverse mode via compiler optimization when Bill
  Gear asked him to automatically generate efficient codes for Jacobians of stiff ODEs."
- Himself: "I myself rediscovered it once more in the summer of 1987".
- Linnainmaa background: "In 1967 he enrolled in the first computer science class ever at the University of
  Helsinki." Heavy jobs went to the computing centre in Copenhagen, "which had an IBM 7094". After the 1970
  master's thesis "he obtained, four years later, the first doctorate ever awarded in computer science at
  Helsinki University."
- Note the title is a question and the paper never names a single inventor. It names Rumelhart, Hinton and
  Williams nowhere.
- Confidence: high.

**F3.5 Paul Werbos's 1974 Harvard thesis: what each source says.** Werbos, P. J. (1974). *Beyond
Regression: New Tools for Prediction and Analysis in the Behavioral Sciences*. PhD dissertation, Committee on
Applied Mathematics, Harvard University, November 1974 (details as Werbos cites it in 1990, ref. [1]).
Reprinted in Werbos, P. J. (1994), *The Roots of Backpropagation: From Ordered Derivatives to Neural Networks
and Political Forecasting*, Wiley (Aggarwal ref. [544]; publisher listings). **I could not read the thesis.**

| Source | What it says about neural nets in the 1974 thesis |
|---|---|
| Aggarwal 2023, ch. 2 fn. 1 | "Paul Werbos's forgotten (and eventually rediscovered) thesis [543] in 1974 discussed how these backpropagation methods could be used in neural networks." |
| Schmidhuber 2015, §5.5 | "Compare some preliminary, NN-specific discussion (Werbos, 1974, section 5.5.1)" … "To my knowledge, the first NN-specific application of efficient BP as above was described in 1981 (Werbos, 1981, 2006)." |
| Schmidhuber web page | "The first NN-specific application of efficient BP as above was apparently described by Werbos in 1982 [BP2] (but not yet in his 1974 thesis, as is sometimes claimed)." His note on [BP2]: "First application of backpropagation[BP1] to NNs (concretizing thoughts in his 1974 thesis)." |
| Werbos 1988 (his own account) | "A nonlinear version, essentially equivalent to the generalized delta rule, was proposed in various documents circulated in 1971 and 1972. At that time, applications to artificial neural networks were not considered interesting or acceptable to much of the scientific community. Therefore, the method was generalized to permit applications to more conventional forecasting applications (Werbos, 1974)." |
| Werbos 1990 (his own account) | "the first practical application of backpropagation was for estimating a dynamic model to predict nationalism and social communications in 1974 [1]." |
| Baydin et al. 2018 | The method was "cast in more formal terms with discrete-time variables topologically sorted in terms of dependency by Werbos (1974)." |

- Werbos 1988: Werbos, P. J. Generalization of backpropagation with application to a recurrent gas market
  model. *Neural Networks* 1(4), 339–356. DOI [10.1016/0893-6080(88)90007-X](https://doi.org/10.1016/0893-6080(88)90007-X).
  Read in a text-layer copy, https://gwern.net/doc/ai/nn/rnn/1988-werbos.pdf . He also says the forecasting
  application was "time-series models used to predict nationalism and social communications, developed by
  Prof. Karl Deutsch."
- Werbos 1990: Werbos, P. J. Backpropagation through time: what it does and how to do it. *Proc. IEEE*
  78(10), 1550–1560. DOI [10.1109/5.58337](https://doi.org/10.1109/5.58337). Read in
  https://www.cs.cmu.edu/~bhiksha/courses/deeplearning/Fall.2016/pdfs/Werbos.backprop.pdf (OCR). Quote on
  p. 1550.
- **Safe reading:** the 1974 thesis developed the general method and applied it to forecasting; how much it
  said about neural networks is disputed, and I could not check it. Werbos's 1982 paper is the first
  published neural-network application that both Werbos himself (F3.6) and Schmidhuber point to.
- Confidence: high that the sources say what is quoted; **low** for any claim about the thesis's actual
  neural-network content.

**F3.6 Werbos (1982), the neural-network application.** Werbos, P. J. (1982). Applications of advances in
nonlinear sensitivity analysis. In R. F. Drenick & F. Kozin (Eds.), *System Modeling and Optimization:
Proceedings of the 10th IFIP Conference, New York City, USA, August 31 – September 4, 1981* (Lecture Notes in
Control and Information Sciences, vol. 38, pp. 762–770). Springer. DOI
[10.1007/BFb0006203](https://doi.org/10.1007/BFb0006203). Author affiliation: Forecast Analysis and
Evaluation Team (US Department of Energy, per the abstract).
- Abstract: "The areas of application include the sensitivity analysis of models, new work in statistical or
  econometric estimation, optimization, artificial intelligence and neuron modelling."
- Read in a scan of Werbos's own copy, http://werbos.com/Neural/SensitivityIFIPSeptember1981.pdf : Figure 2,
  "Two Ways to Obtain" the ordered derivatives, contrasts "FORWARDS" and "BACKWARDS" computation and their
  costs (p. 763). On neurons (p. 767): "more recent work has shown that neurons in the human brain use a
  'code' based on 'volleys,' such that the variables vary over a continuous range; thus optimization of a
  network of model neurons is not intrinsically different from conventional optimization based on a
  specified functional form."
- Werbos's own later label for it (1990, p. 1556): "In the first published paper which discussed
  backpropagation at length as a way to adapt neural networks [14], I proposed the use of an artificial
  neuron ("continuous logic unit," CLU)". Ref. [14] is this 1982 paper (the OCR drops the bracket numbers;
  identified by order in the reference list).
- **Date trap:** presented at a 1981 conference, published 1982. Schmidhuber's survey writes "1981", his
  web page "1982". Copy should say "1982" (publication) if it gives a year.
- Confidence: high for the record and the quotes above; medium for my reading of which pages carry the
  multilayer-network argument (scan only skimmed).

**F3.7 Parker (1985) and LeCun (1985), independent rediscoveries.**
- Parker, D. B. (1985). Learning-logic. Technical Report TR-47, Center for Computational Research in
  Economics and Management Science, MIT. (As cited by Werbos 1990 ref. [3] and Schmidhuber 2015.)
- Le Cun, Y. (1985). Une procédure d'apprentissage pour réseau à seuil asymétrique. *Proceedings of
  Cognitiva 85*, Paris, 599–604. (Title as cited by Werbos 1990 ref. [4], accents restored; volume/pages as
  in the Nature paper's ref. 3.)
- The Nature paper (F2.6) and the PDP chapter (F2.7) name both as independent.
- Baydin et al. relay Hecht-Nielsen (1989): "The PDP group became aware of Parker's work only after their
  own discovery; similarly, Werbos' work was not appreciated until it was found by Parker".
- Confidence: medium (I read neither report; the independence statements come from RHW themselves, which is
  high).

**F3.8 Schmidhuber's accounts (one historian's position, label it as such).**
- Schmidhuber, J. (2015). Deep learning in neural networks: An overview. *Neural Networks* 61, 85–117. DOI
  [10.1016/j.neunet.2014.09.003](https://doi.org/10.1016/j.neunet.2014.09.003). Read in the preprint,
  arXiv:1404.7828v4 (8 Oct 2014), §5.5 "1960-1981 and Beyond: Development of Backpropagation (BP) for NNs":
  "Explicit, efficient error backpropagation (BP) in arbitrary, discrete, possibly sparsely connected,
  NN-like networks apparently was first described in a 1970 master's thesis (Linnainmaa, 1970, 1976),
  albeit without reference to NNs." "A paper of 1986 significantly contributed to the popularisation of BP
  for NNs (Rumelhart et al., 1986), experimentally demonstrating the emergence of useful internal
  representations in hidden layers."
- Schmidhuber, J. "Who Invented Backpropagation?" (2014, updated 2020, 2022, 2025),
  https://people.idsia.ch/~juergen/who-invented-backpropagation.html (accessed 23 Dec 2026): "BP's modern
  version (also called the reverse mode of automatic differentiation) was first published in 1970 by Finnish
  master student Seppo Linnainmaa". On the chain rule: "Isn't backpropagation just the chain rule of Leibniz
  (1676) & L'Hopital (1696)? No, it is the efficient way of applying the chain rule to big networks with
  differentiable nodes". He also argues that Amari (1967) and Ivakhnenko and Lapa (from 1965) had networks
  learning internal representations before 1986.
- Confidence: high that these are his words. His priority claims are contested and partly about his own
  field's credit; Griewank (F3.4) lists Ostrowski as possibly earlier still. Cite him as "historian Jürgen
  Schmidhuber argues", never as settled fact.

**F3.9 What Hinton has said about not being first.** As reproduced by Synced (Cai, Yuan & Sarazen, 23 Apr
2020), https://syncedreview.com/2020/04/23/who-invented-backpropagation-hinton-says-he-didnt-but-his-work-made-it-popular/ ,
from Hinton's Reddit reply of April 2020: "I have never claimed that I invented backpropagation. David
Rumelhart invented it independently long after people in other fields had invented it. It is true that when
we first published we did not know the history so there were previous inventors that we failed to cite.
What I have claimed is that I was the person to clearly demonstrate that backpropagation could learn
interesting internal representations and that this is what made it popular."
- Original comment: https://www.reddit.com/r/MachineLearning/comments/g5ali0/d_schmidhuber_critique_of_honda_prize_for_dr/fo8rew9
  (Reddit refuses automated reads; not fetched).
- Confidence: medium (reliable secondary reproducing the full statement; primary not read). I found nothing
  from Rumelhart himself on priority that I could verify.

**F3.10 The AD survey's summary (a neutral, peer-reviewed framing).** Baydin, A. G., Pearlmutter, B. A.,
Radul, A. A., & Siskind, J. M. (2018). Automatic differentiation in machine learning: a survey. *JMLR*
18(153), 1–43. https://jmlr.org/papers/v18/17-468.html (CC-BY 4.0).
- "a specialized counterpart of AD known as the backpropagation algorithm has been the mainstay for training
  neural networks, with a colorful history of having been reinvented at various times by independent
  researchers (Griewank, 2012; Schmidhuber, 2015)."
- "Prior to Werbos, the work by Linnainmaa (1970, 1976) is often cited as the first published description of
  the reverse mode."
- "Within the machine learning community, the method has been reinvented several times, such as by Parker
  (1985), until it was eventually brought to fame by Rumelhart et al. (1986) and the Parallel Distributed
  Processing (PDP) group."
- "the backpropagation algorithm is only a special case of AD".
- Confidence: high.

**F3.11 Safe framing for a toy page.**
- One sentence (all clauses sourced above): "Backpropagation was discovered several times by different
  people: in control theory in the early 1960s, in Seppo Linnainmaa's 1970 thesis on rounding errors, and by
  Paul Werbos, who applied it to neural networks in 1982; a 1986 paper by David Rumelhart, Geoffrey Hinton and
  Ronald Williams made it famous by showing that hidden units trained this way learn useful features."
- Shorter, for teens: "Many people discovered backpropagation on their own. A 1986 paper made it famous by
  showing what hidden units could learn with it."
- Verbs that are safe: "popularized" (Aggarwal), "brought to fame" (Baydin), "made it popular" (Hinton),
  "reinvented several times" (Aggarwal, Baydin).

**F3.12 Phrasings to avoid, with the reason.**
- "Hinton invented backpropagation." Hinton says he did not (F3.9).
- "Backpropagation was invented in 1986" / "by Rumelhart, Hinton and Williams." The 1986 paper names two
  independent discoverers itself (F2.6); everyone agrees on earlier work (F3.1–F3.6).
- "Linnainmaa invented backprop for neural networks." His thesis was about rounding errors and never
  mentions networks (F3.2); his reverse mode is the same math.
- "Werbos's 1974 thesis trained neural networks with backprop." Disputed, and unread (F3.5).
- "The first person to …" anything. Griewank, the specialist, titles his paper as a question (F3.4).
- "Backprop is how the brain learns." RHW: "not a plausible model of learning in brains" (F2.5).
- "Backprop finds the best weights." RHW: "not guaranteed to find a global minimum" (F2.5).
- "Backprop is just the chain rule." It is the chain rule organized so shared work is done once (dynamic
  programming in Aggarwal's words, F1.4; Schmidhuber, F3.8).

---

## 4. The chain rule's history (murky; recommend leaving it off, or one careful line)

**F4.1 Leibniz, November 1676, in his notes.** In a manuscript dated November 1676, Leibniz differentiates
√(a + bz + cz²) by substituting x = a + bz + cz², taking d√x, and using dx/dz = b + 2cz. His translator's
note calls this "the idea of substitutions, which made the Leibnizian calculus so superior to anything that
had gone before" and adds: "Note that he still has the erroneous sign that he obtained for the
differentiation of [√x] at the beginning of this manuscript. Also that the dz is wrongly placed in the
denominator of the result."
- Source: Child, J. M. (trans., 1920). *The Early Mathematical Manuscripts of Leibniz* (translated from
  Gerhardt's Latin texts), Open Court, pp. 125–126 ("Manuscript dated Nov., 1676"). Read in the
  archive.org OCR text, https://archive.org/details/TheEarlyMathematicalManuscriptsOfLeibniz (formulas
  garbled in OCR; the bracketed [√x] is my restoration of a dropped symbol). This is the page Schmidhuber
  cites for "Leibniz, 1676".
- Confidence: medium.
- **Commonly misstated:** "Leibniz published the chain rule in 1676." It is a private manuscript, published
  long after his death (by Gerhardt), and his own working had a sign slip. "Memoir" in some retellings means
  this manuscript.

**F4.2 L'Hôpital, 1696.** Often said to use the rule in *Analyse des infiniment petits* (1696), the first
calculus textbook. A peer-reviewed source exists (Hernández Rodríguez, O., & López Fernández, J. M. (2010).
A semiotic reflection on the didactics of the chain rule. *The Mathematics Enthusiast* 7(2–3), Article 10,
pp. 321–332, DOI [10.54870/1551-3440.1191](https://doi.org/10.54870/1551-3440.1191)), which by its index
"examine[s] one of the earliest instances where the rule seems to have been used, namely, in l'Hôpital's
Analyse". The PDF was blocked to me. **Not verified.**

**Recommendation.** Leave the chain rule's origin off the toy page. If a drawer wants a line: "Gottfried
Leibniz was already using this trick in his private notes in 1676, sign slip and all." Do not say who
"invented" it.

---

## 5. Hidden units, features, and why the curve matters

**F5.1 Without a nonlinearity, stacked layers collapse into one (book-grade statements).**
- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press. §6.1 "Example: Learning
  XOR", free at https://www.deeplearningbook.org/contents/mlp.html : "Unfortunately, if f⁽¹⁾ were linear,
  then the feedforward network as a whole would remain a linear function of its input. Ignoring the
  intercept terms for the moment, suppose f⁽¹⁾(x) = Wᵀx and f⁽²⁾(h) = hᵀw. Then f(x) = xᵀWw. We could
  represent this function as f(x) = xᵀw′ where w′ = Ww. Clearly, we must use a nonlinear function to describe
  the features." (p. 168 in the web edition as I count its page markers; cite the section.)
- Rumelhart, Hinton & Williams (1986, PDP ch. 8, p. 328): "since a linear system achieves no advantage from
  hidden units, a linear activation function will not suffice either." (F2.7)
- Aggarwal's slides (F1.5).
- Confidence: high (Goodfellow), medium-high (PDP, OCR). With biases included the composition is still
  affine (a line plus an offset); the Goodfellow quote sets intercepts aside, so copy should say "a single
  linear (straight-line) layer", which is true either way.

**F5.2 Universal approximation (optional, with the careful statement).**
- Cybenko, G. (1989). Approximation by superpositions of a sigmoidal function. *Mathematics of Control,
  Signals, and Systems* 2(4), 303–314 (issue dated December 1989; received 21 Oct 1988, revised 17 Feb
  1989). DOI [10.1007/BF02551274](https://doi.org/10.1007/BF02551274). Abstract: "finite linear combinations
  of compositions of a fixed, univariate function and a set of affine functionals can uniformly approximate
  any continuous function of n real variables with support in the unit hypercube … In particular, we show
  that arbitrary decision regions can be arbitrarily well approximated by continuous feedforward neural
  networks with only a single internal, hidden layer and any continuous sigmoidal nonlinearity."
- Hornik, K., Stinchcombe, M., & White, H. (1989). Multilayer feedforward networks are universal
  approximators. *Neural Networks* 2(5), 359–366 (received 16 Sep 1988; revised and accepted 9 Mar 1989).
  DOI [10.1016/0893-6080(89)90020-8](https://doi.org/10.1016/0893-6080(89)90020-8). Read in
  https://deeplearning.cs.cmu.edu/S22/document/readings/Hornik_Stinchcombe_White.pdf . Abstract: "This paper
  rigorously establishes that standard multilayer feedforward networks with as few as one hidden layer using
  arbitrary squashing functions are capable of approximating any Borel measurable function from one finite
  dimensional space to another to any desired degree of accuracy, provided sufficiently many hidden units are
  available." And their own limit (p. 360): "As such, failures in applications can be attributed to
  inadequate learning, inadequate numbers of hidden units, or the presence of a stochastic rather than a
  deterministic relation between input and target. Our results do not address the issue of how many units
  are needed to attain a given degree of approximation."
- What it does not promise, in a textbook's words (Goodfellow et al. §6.4.1, web p. 195): "We are not
  guaranteed, however, that the training algorithm will be able to learn that function." And: "there exists
  a network large enough to achieve any degree of accuracy we desire, but the theorem does not say how large
  this network will be."
- Safe copy: "With enough hidden units, even one hidden layer can get as close as you like to any smooth
  pattern on a bounded range of inputs. The theorem doesn't say how many units you'd need, or whether
  training will find the right weights."
- Confidence: high.
- **Commonly misstated:** "neural networks can learn any function." The theorems are about representing
  (approximating), on a bounded region, with unlimited units; not about learning, and not about how many units.

---

## 6. Checking gradients numerically (one line for Toy 2.2; full toy later at §2.6.3)

**F6.1 Centered vs one-sided differences.** CS231n course notes (Stanford), "Neural Networks Part 3",
Gradient Checks, https://cs231n.github.io/neural-networks-3/#gradcheck : the one-sided formula is marked
"(bad, do not use)" and the centered formula (f(x+h) − f(x−h))/2h "(use instead)". "To see this, you can use
Taylor expansion of f(x+h) and f(x−h) and verify that the first formula has an error on order of O(h), while
the second formula only has error terms on order of O(h²) (i.e. it is a second order approximation)." They
suggest h "approximately 1e-5 or so" and comparing with relative error.
- Confidence: high.

**F6.2 The same, peer-reviewed.** Baydin et al. (2018), §2.1, eq. (2): the center difference
"∂f/∂x_i (x) = [f(x + h e_i) − f(x − h e_i)] / 2h + O(h²), where the first-order errors cancel and one
effectively moves the truncation error from first-order to second-order in h." Also: "as h is decreased,
round-off error increases and becomes dominant", and a numerical gradient costs O(n) function evaluations in
n dimensions, which is why nobody trains by it.
- Confidence: high. (A tiny h is not always better; this is the honest reason the toy should use a moderate h.)

**F6.3 Werbos's own advice (a nice historical aside).** Werbos (1990, p. 1552): "Even when using (7) below,
it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that
there is no bug in one's code." Same page: "When the idea of backpropagation was first presented to the
Harvard faculty in 1972, they expressed legitimate concern about the validity of the rather complex
calculations involved. To deal with this problem, I proved a new chain rule for ordered derivatives".
- Confidence: high for the quote (OCR, read carefully); the 1972 episode is Werbos's own account.

**F6.4 Aggarwal's section for the later toy:** §2.6.3 "Checking the Correctness of Gradient Computation",
p. 60 (F1.1). Body not read.

---

## 7. Read-more links (both checked)

**F7.1 Chris Olah, "Calculus on Computational Graphs: Backpropagation", posted 31 August 2015,**
https://colah.github.io/posts/2015-08-Backprop/ . Friendly, picture-led, and it states Toy 2.1's rule in plain
words: "The general rule is to sum over all possible paths from one node to the other, multiplying the
derivatives on each edge of the path together." "This general "sum over paths" rule is just a different way
of thinking about the multivariate chain rule." On why reverse mode wins for training: "imagine a function
with a million inputs and one output. Forward-mode differentiation would require us to go through the graph a
million times to get the derivatives. Reverse-mode differentiation can get them all in one fell swoop!"
- Confidence: high. Small quirk: Olah cites "Griewank (2010)"; the paper is 2012.

**F7.2 Baydin et al. (2018)** for forward vs reverse mode (F3.10): "In the extreme case of f : Rⁿ → R, only one
application of the reverse mode is sufficient to compute the full gradient … compared with the n passes of
the forward mode needed for populating the same. Because machine learning practice principally involves the
gradient of a scalar-valued objective with respect to a large number of parameters, this establishes the
reverse mode, as opposed to the forward mode, as the mainstay technique in the form of the backpropagation
algorithm." Confidence: high.

---

## Possible history-drawer stories

**S1. The rounding-error thesis that turned out to be backprop (Toy 2.1 or 2.2).** Supported sentences:
- In 1970, Seppo Linnainmaa, a student in the University of Helsinki's very first computer science class,
  wrote a master's thesis about how tiny rounding errors pile up inside a calculation. (F3.2, F3.4)
- To trace each small error to the final answer, he worked backward through the calculation, the same
  backward pass neural networks use today; specialists call it the reverse mode of differentiation. (F3.3,
  F3.4, F3.10)
- He later said the idea came to him on a sunny afternoon in a Copenhagen park. (Griewank: "says the idea
  came to him"; keep the "he said".) (F3.4)
- His programs ran on an IBM 7094 computer, and he didn't pitch it as a way to compute gradients, so few
  people noticed for years. (F3.2, F3.4)
- Avoid: "he invented backpropagation" (F3.12). Safe: "the same math, found for a different reason".

**S2. The network that sorted a family tree by itself (Toy 1.7).** Supported sentences:
- In 1986, David Rumelhart, Geoffrey Hinton and Ronald Williams trained a small network on facts about two
  made-up families, one English and one Italian ("Colin has two aunts"). (F2.3)
- Nobody told the hidden units what to look for. Afterwards, one unit was mostly about English versus
  Italian, one tracked which generation a person belongs to, and one tracked which branch of the family.
  (F2.3, Fig. 4)
- Trained on 100 of 104 facts, it got the four it had never seen right, because its hidden features had
  captured the family's structure. (F2.3)
- Their abstract: hidden units "come to represent important features of the task domain". (F2.2)

**S3. Kittens on the same page (Toy 1.7 or 2.2; Siggy-friendly).** Supported sentences:
- The famous 1986 backprop paper ends on page 536 of *Nature*. The very next article starts on that same
  page, and it's about kittens: Murphy & Mitchell, "Bilateral amblyopia after a short period of reverse
  occlusion in kittens", *Nature* 323, 536–538, DOI [10.1038/323536a0](https://doi.org/10.1038/323536a0).
  (Seen on the page image of the Nature scan; Crossref confirms.)
- Keep it to that. The kitten paper is about vision in young cats; it has nothing to do with backprop.

**S4 (optional). "We failed to cite them."** Supported sentences:
- The 1986 paper itself said two other people, David Parker and Yann Le Cun, had found variants of the method
  independently. (F2.6)
- Years later Hinton wrote that when they published "we did not know the history so there were previous
  inventors that we failed to cite." (F3.9, medium: via Synced)

**S5 (optional). Werbos and the worried professors.** Werbos's own account: when he first presented the idea
to the Harvard faculty in 1972 they doubted the complicated calculations, so he proved a new chain rule for
ordered derivatives; and in 1990 he still advised testing gradients "using explicit perturbations". (F6.3;
label as his recollection.)

---

## Commonly misstated, in one place (the copy avoids these)

1. "Hinton invented backpropagation." (He says he didn't; F3.9.)
2. "Backprop was invented in 1986" / "by Rumelhart, Hinton and Williams." (Popularized in 1986; earlier and
   independent work is documented, including by the 1986 paper itself; F2.6, F3.)
3. "Linnainmaa invented backprop for neural networks." (His 1970 thesis is about rounding errors; no networks.)
4. "Werbos's 1974 thesis trained neural networks." (Disputed; Werbos's own 1988 account says the thesis
   generalized the method to forecasting; his first published neural-network paper is 1982.)
5. Werbos's neural-network paper dated 1981 vs 1982. (Presented 1981, published 1982.)
6. Treating Schmidhuber's priority claims as settled. (One historian's position; Griewank names Ostrowski as
   possibly earlier.)
7. "A hidden unit learned nationality." (The paper: "primarily concerned with the distinction between English
   and Italian"; three of six units interpreted.)
8. Backprop is how the brain learns; backprop finds the best weights. (RHW say neither.)
9. "Backprop is just the chain rule." (Chain rule plus reuse of shared work, i.e. dynamic programming.)
10. "Leibniz published the chain rule in 1676." (Private manuscript, with a sign slip; F4.1.)
11. "Neural networks can learn any function." (Universal approximation is about representing, with enough
    units, on a bounded region; not learning, not how many; F5.2.)
12. The PDP chapter's title as "…by back-propagating errors" (even Aggarwal's bibliography does this). It is
    "Learning Internal Representations by Error Propagation".
13. 2nd-ed Aggarwal section titles "pathwise aggregation" or "pre-/post-activation backpropagation", or the
    1st-ed numbering (backprop was §3.2 there). Those are 1st-ed terms; use the 2nd-ed numbers in F1.1.
14. One-sided differences for gradient checks, or "smaller h is always better". (Centered is O(h²); round-off
    grows as h shrinks.)

## Low / unverified, keep off the page

- The contents of Werbos's 1974 thesis, including his §5.5.1 (not read; sources disagree).
- Bryson 1961, Kelley 1960, Dreyfus 1962 and Dreyfus 1990 contents (metadata only).
- Ostrowski, Volin & Borisov (1971), "Über die Berechnung von Ableitungen", and Griewank's "some five years
  earlier" dating for Ostrowski (not checked beyond Griewank).
- Parker's 1985 report and any earlier Parker invention report (often cited as 1982; not seen).
- LeCun's 1985 Cognitiva paper itself (citation only).
- Hinton's Reddit comment in the original (blocked; Synced's reproduction used). Any quote from Martin Ford's
  *Architects of Intelligence* (2018) interview (not read).
- Anything Rumelhart himself said about priority (none found).
- L'Hôpital's 1696 use of the chain rule; the Hernández Rodríguez & López Fernández (2010) paper (blocked).
- Rosenblatt's earlier use of the phrase "back-propagating error correction" (often repeated; not checked).
- Schmidhuber's claims that Amari (1967) and Ivakhnenko & Lapa (1965) had networks learning internal
  representations before 1986 (his position; primaries not read). This is why copy should not call the 1986
  paper "the first" to show hidden units learning features.
- The body of Aggarwal 2nd-ed chapters 1–2 beyond pp. 29–30: the §2.4 loss convention (½ or not), whether
  "pathwise aggregation" is named in §2.3.1, and what §1.5 says (contents and titles only).
- Werbos (2006), "Backwards differentiation in AD and neural nets: Past links and new opportunities", in
  *Automatic Differentiation: Applications, Theory, and Implementations*, Springer, pp. 15–34 (cited by
  Schmidhuber; not read).
- The ICS Report 8506 (Sept 1985) PDF at DTIC (record seen in search; PDF did not download).
