# Facts packet: Toys 7.1, 7.2 and 5.8 ("Siggy Remembers", "Dream a Little Dream", "Clean Up the Picture")

*v1.0 · 24 Dec 2026 · fact desk for the batch-3 memory builder. This file holds sources, not copy.
Every fact below was checked against the source named, on 24 Dec 2026, unless its confidence line
says otherwise. Facts that earlier packets already verified are cited there and not redone:
`toy-1.4-1.5-1.6-facts.md` F3.3 (Ackley, Hinton & Sejnowski 1985, the Boltzmann machine and its
temperature T) and F2.3 (Boltzmann 1868, secondary only; Boltzmann never wrote exp(−E/kT));
`toy-1.9-facts.md` F6.1–F6.6 and F9.1–F9.2 (the UCI optdigits dataset, Alpaydin & Kaynak, DOI
10.24432/C50P49; 8×8 counts 0–16 of 32×32 bitmaps); `toy-3.1-3.2-3.3-facts.md` section 8 (autoencoders,
PCA, Baldi & Hornik 1989).*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote
it. **Medium**: a reliable secondary source, or a primary source seen only in part. **Low /
unverified**: collected at the end; not for the pages.

**Reading notes.** Hopfield 1982 (PNAS reprint, Caltech course copy), Smolensky 1986 and Hinton &
Sejnowski 1986 (McClelland's Stanford scans of the PDP chapters), Hebb 1949 (archive.org scan) and
Freund & Haussler 1992 have no usable text layer or a poor OCR one; every quote from them was read
off the rendered page image. Amit, Gutfreund & Sompolinsky 1985 (PRL) was read on the page image too.
McEliece et al. 1987: the abstract was read on the page image; quotes from its body are from the OCR
text layer and are marked "(text layer)". Where I paraphrase a formula instead of quoting it, I say so.

**Corrections to the brief's citations and wording.**
1. **AGS 1985 PRL abstract says "α_c ≳ 0.14", not 0.138.** The 0.138 and the 1.5% error figure are in
   the body (p. 1531), at zero temperature, in their replica-symmetric theory (F3.1).
2. **Sutskever & Tieleman's words are "this update is not the gradient of any function"** (of the CD-1
   update for binary RBMs), not "any objective function" (F7.3).
3. **Hinton's guide gives the initial-weight spread as a standard deviation**: "a zero-mean Gaussian
   with a standard deviation of about 0.01". Written N(0, 0.01) it reads as a variance; write N(0, 0.01²)
   or say "standard deviation 0.01" (F7.5).
4. **Freund & Haussler call the model a "harmonium", not a restricted Boltzmann machine.** Proceedings
   pages are 912–919 in *NIPS 4* (conference 1991, volume 1992). Aggarwal's chapter 7 reference list
   cites a 1994 Santa Cruz technical report under the same title instead (F1.3, F6.2).
5. **Alain & Bengio 2014** is *JMLR* 15:3743–3773 (F10.6).
6. **Hopfield 1982's 0.15 N came from simulations at N = 30 and N = 100 plus a Gaussian-noise
   estimate**; the plotted results (his Fig. 2) are all N = 100 (F2.6).
7. **Hinton, Dayan, Frey & Neal 1995 is pp. 1158–1161** (Crossref, PubMed); Aggarwal's list prints
   1158–1162. **Hinton & Salakhutdinov 2006 is *Science* 313(5786)**; Aggarwal's list prints "(5766)".

---

## 1. The textbook pointers (Aggarwal, 2nd ed.)

**F1.1 Chapter 7 section numbers, titles and start pages.** Springer's free front matter,
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1 (Contents p. XVIII, read 24 Dec 2026).
Chapter 7 is "Restricted Boltzmann Machines", pp. 231–264 (Springer chapter page metadata,
https://link.springer.com/chapter/10.1007/978-3-031-29642-0_7, DOI
[10.1007/978-3-031-29642-0_7](https://doi.org/10.1007/978-3-031-29642-0_7)).

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 7.1 | Introduction | 231 | 7.1, 7.2 |
| 7.2 | Hopfield Networks | 232 | 7.1 |
| 7.2.1 | Training a Hopfield Network | 235 | 7.1 |
| 7.2.2 | Building a Toy Recommender and Its Limitations | 236 | |
| 7.2.3 | Increasing the Expressive Power of the Hopfield Network | 237 | |
| 7.3 | The Boltzmann Machine | 238 | 7.2 |
| 7.3.1 | How a Boltzmann Machine Generates Data | 240 | 7.2 |
| 7.3.2 | Learning the Weights of a Boltzmann Machine | 240 | 7.2 |
| 7.4 | Restricted Boltzmann Machines | 242 | 7.2 |
| 7.4.1 | Training the RBM | 244 | 7.2 |
| 7.4.2 | Contrastive Divergence Algorithm | 245 | 7.2 |
| 7.5 | Applications of Restricted Boltzmann Machines | 247 | |
| 7.5.1 | Dimensionality Reduction and Data Reconstruction | 247 | 7.2 |
| 7.5.2 | RBMs for Collaborative Filtering | 249 | |
| 7.5.3 | Using RBMs for Classification | 252 | |
| 7.5.4 | Topic Models with RBMs | 254 | |
| 7.5.5 | RBMs for Machine Learning with Multimodal Data | 256 | |
| 7.6 | Using RBMs beyond Binary Data Types | 258 | |
| 7.7 | Stacking Restricted Boltzmann Machines | 258 | |
| 7.7.1 | Unsupervised Learning | 261 | |
| 7.7.2 | Supervised Learning | 261 | |
| 7.7.3 | Deep Boltzmann Machines and Deep Belief Networks | 261 | |
| 7.8 / 7.9 / 7.10 | Summary / Bibliographic Notes and Software Resources / Exercises | 262 / 262 / 264 | |

- Chapter abstract (Springer page, read): "The restricted Boltzmann machine (RBM) is a fundamentally
  different model from the feed-forward network. Conventional neural networks are input-output mapping
  networks where a set of inputs is mapped to a set of outputs. On the other hand, RBMs are networks in
  which the probabilistic states of a network are learned for a set of inputs, which is useful for
  unsupervised modeling."
- Note that the Hopfield network lives inside the RBM chapter (7.2); there is no separate Hopfield
  chapter. Confidence: high for numbers, titles, pages; chapter bodies not read.

**F1.2 Chapter 5, §5.10 and its subsections.** Same front matter, Contents p. XVI. Chapter 5 is
"Teaching Deep Learners to Generalize", pp. 165–213 (chapter page metadata, DOI
[10.1007/978-3-031-29642-0_5](https://doi.org/10.1007/978-3-031-29642-0_5)).

| Section | Title as printed | Starts p. | Toy |
|---|---|---|---|
| 5.4.1 | Connections with Noise Injection | 179 | (5.8, background) |
| 5.7 | Unsupervised Pretraining | 189 | (7.2 history) |
| 5.10 | Regularization in Unsupervised Applications | 197 | 5.8 |
| 5.10.1 | When the Hidden Layer is Broader than the Input Layer | 197 | |
| 5.10.1.1 | Sparse Feature Learning | 198 | |
| 5.10.2 | Noise Injection: De-noising Autoencoders | 198 | 5.8 |
| 5.10.3 | Gradient-Based Penalization: Contractive Autoencoders | 199 | |
| 5.10.4 | Hidden Probabilistic Structure: Variational Autoencoders | 203 | |
| 5.10.4.1 | Reconstruction and Generative Sampling | 206 | |
| 5.10.4.2 | Conditional Variational Autoencoders | 208 | |
| 5.10.4.3 | Relationship with Generative Adversarial Networks | 208 | |
| 5.11 / 5.12 / 5.13 | Summary / Bibliographic Notes and Software Resources / Exercises | 209 / 210 / 211 | |

- Spelling: the 2nd edition prints "De-noising" with a hyphen in the §5.10.2 title. §5.10.2 runs about
  one page (198 to 199). Confidence: high (contents only).

**F1.3 What Aggarwal cites (chapter reference lists on the Springer chapter pages, read).**
Chapter 7's list includes Hopfield (1982); Smolensky (1986) "Information processing in dynamical
systems: Foundations of harmony theory", PDP vol. 1, pp. 194–281; Ackley, Hinton & Sejnowski (1985);
Hinton & Sejnowski (1986) "Learning and relearning in Boltzmann machines"; Freund & Haussler
"Technical report, Santa Cruz, CA, USA, 1994"; Hinton (2002); Carreira-Perpiñán & Hinton (2005);
Sutskever & Tieleman (2010); Tieleman (2008); Hinton, Dayan, Frey & Neal (1995); Hinton, Osindero & Teh
(2006); Hinton & Salakhutdinov (2006); Salakhutdinov, Mnih & Hinton (2007); Storkey (1997) "Increasing
the capacity of a Hopfield network without sacrificing functionality"; Welling, Rosen-Zvi & Hinton
(2005) "Exponential family harmoniums". It does **not** list Amit–Gutfreund–Sompolinsky or McEliece
et al. Chapter 5's list includes Vincent, Larochelle, Bengio & Manzagol (2008), ICML pp. 1096–1103, and
Bengio, Yao, Alain & Vincent (2013), "Generalized denoising auto-encoders as generative models".
- Three slips in Aggarwal's own list: Hinton's practical guide is printed "Momentum, 9(1), 926, 2010"
  (a garbled record; it is UTML TR 2010-003, F7.5); Hinton & Salakhutdinov is printed "313, (5766)"
  (it is 5786); the wake-sleep paper is printed "pp. 1158–1162" (it is 1158–1161). Confidence: high.

**F1.4 First-edition numbers, for anyone reading an older copy.** 1st edition front matter,
https://link.springer.com/content/pdf/bfm:978-3-319-94463-0/1 (read): RBMs are Chapter 6 (starts
p. 235) with "6.1.1 Historical Perspective" (p. 236), 6.2 Hopfield Networks (p. 237), "6.2.1 Optimal
State Configurations of a Trained Network" (p. 238), 6.4.2 Contrastive Divergence Algorithm (p. 250);
denoising autoencoders are 4.10.2 (p. 202). The 2nd edition dropped the "Historical Perspective" and
"Optimal State Configurations" subsection titles. Use only the 2nd-edition numbers in F1.1–F1.2.
Confidence: high.

---

## 2. Hopfield 1982 (Toy 7.1)

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational
abilities. *Proceedings of the National Academy of Sciences USA* 79(8), 2554–2558. DOI
[10.1073/pnas.79.8.2554](https://doi.org/10.1073/pnas.79.8.2554) (Crossref: April 1982). Free on PMC
(PMC346238); I read the PNAS reprint as page images from
https://www.dna.caltech.edu/courses/cs191/paperscs191/Hopfield82.pdf. Section "Biophysics";
"Contributed by John J. Hopfield, January 15, 1982". Affiliations as printed: "Division of Chemistry
and Biology, California Institute of Technology, Pasadena, California 91125; and Bell Laboratories,
Murray Hill, New Jersey 07974". Keywords line: "(associative memory/parallel processing/
categorization/content-addressable memory/fail-soft devices)".

**F2.1 Content-addressable memory: a whole memory from a big enough piece.** Abstract (p. 2554): "The
physical meaning of content-addressable memory is described by an appropriate phase space flow of the
state of a system. A model of such a system is given, based on aspects of neurobiology but readily
adapted to integrated circuits. The collective properties of this model produce a content-addressable
memory which correctly yields an entire memory from any subpart of sufficient size. The algorithm for
the time evolution of the state of the system is based on asynchronous parallel processing."
- His example (p. 2554): a stored item is "H. A. Kramers & G. H. Wannier *Phys. Rev.* 60, 252 (1941)."
  "A general content-addressable memory would be capable of retrieving this entire memory item on the
  basis of sufficient partial information. The input "& Wannier, (1941)" might suffice. An ideal memory
  could deal with errors and retrieve this reference even from the input "Vannier, (1941)"."
- The ball in a valley (p. 2554): "A particle with frictional damping moving in a potential well with
  two minima exemplifies such a dynamics." And: "The starting point X = X_a + Δ represents a partial
  knowledge of the item X_a, and the system then generates the total information X_a."
- Discussion (p. 2558): "Memories are retained as stable entities or *Gestalts* and can be correctly
  recalled from any reasonably sized subpart."
- Confidence: high.

**F2.2 His units were 0/1, updated one at a time at random.** p. 2554–2555: "Each neuron *i* has two
states like those of McCullough and Pitts (12): V_i = 0 ("not firing") and V_i = 1 ("firing at maximum
rate")." [His text spells "McCullough"; his reference 12 is McCulloch & Pitts 1943.] p. 2555: "Each
neuron *i* readjusts its state randomly in time but with a mean attempt rate *W*, setting
V_i → 1 if Σ_{j≠i} T_ij V_j > U_i, V_i → 0 if < U_i [Eq. 1]. Thus, each neuron randomly and
asynchronously evaluates whether it is above or below threshold and readjusts accordingly. (Unless
otherwise stated, we choose U_i = 0.)" He contrasts this with the perceptron: "Finally, Perceptron
modeling required synchronous neurons like a conventional digital computer. There is no evidence for
such global synchrony". Confidence: high.

**F2.3 The storage rule, with no self-connections.** p. 2555: "Suppose we wish to store the set of
states V^s, s = 1···n. We use the storage prescription (15, 16) T_ij = Σ_s (2V_i^s − 1)(2V_j^s − 1)
[2] but with T_ii = 0." Why it works: "The mean value of the bracketed term in Eq. 3 is 0 unless s =
s′, for which the mean is N/2. This pseudoorthogonality yields [Eq. 4] ... Except for the noise coming
from the s ≠ s′ terms, the stored state would always be stable under our processing algorithm."
- The storage prescription is cited to his refs 15 and 16: Cooper, L. N. (1973), in *Proceedings of the
  Nobel Symposium on Collective Properties of Physical Systems*, 252–264; Cooper, L. N., Liberman, F. &
  Oja, E. (1979) *Biol. Cybern.* 33, 9–28 (his reference list, p. 2558).
- Earlier use (p. 2555): "Such matrices T_ij have been used in theories of linear associative nets
  (15–19) to produce an output pattern from a paired input stimulus, S1 → O1." What's new, in his words:
  "Our model, in contrast, will use its strong nonlinearity to make choices, produce categories, and
  regenerate information".
- **The ±1 form the toy uses is in the paper** (p. 2557): "The information storage at a given level of
  accuracy can be increased by a factor of 2 by a judicious choice of individual neuron thresholds.
  This choice is equivalent to using variables μ_i = ±1, T_ij = Σ_s μ_i^s μ_j^s, and a threshold level
  of 0."
- Confidence: high.

**F2.4 Hebb, by name.** p. 2556: "Most modeling of neural learning networks has been based on synapses
of a general type described by Hebb (27) and Eccles (28). The essential ingredient is the modification
of T_ij by correlations like ΔT_ij = [V_i(t)V_j(t)]_average [6] ... Model networks with such synapses
(16, 20, 21) can construct the associative T_ij of Eq. 2." The Nobel Committee's background (F5.4)
calls the symmetric correlation couplings "the Hebb rule". Confidence: high.

**F2.5 The energy, and the condition it needs.** p. 2556: "The model has stable limit points.
Consider the special case T_ij = T_ji, and define E = −½ Σ Σ_{i≠j} T_ij V_i V_j. [7] ΔE due to ΔV_i is
given by ΔE = −ΔV_i Σ_{j≠i} T_ij V_j. [8] Thus, the algorithm for altering V_i causes E to be a
monotonically decreasing function. State changes will continue until a least (local) E is reached.
This case is isomorphic with an Ising model."
- So the guarantee is for symmetric T (and his T_ii = 0, one unit at a time). He also simulated
  non-symmetric T and found the flow still useful, behaving "for a symmetric T_ij but with an algorithm
  corresponding to a finite temperature" (p. 2556). Strictly, "monotonically decreasing" means "never
  increases"; it is unchanged when no unit flips (F4.1).
- Confidence: high.

**F2.6 The capacity remark, exactly, and where it came from.** p. 2556 (italics his): "*About 0.15 N
states can be simultaneously remembered before error in recall is severe.* Computer modeling of memory
storage according to Eq. 2 was carried out for N = 30 and N = 100. n random memory states were chosen
and the corresponding T_ij was generated." He justifies random memories: "If a nervous system
preprocessed signals for efficient storage, the preprocessed information would appear random (e.g.,
the coding sequences of DNA have a random character)." Results: "Typical results are shown in Fig. 2.
... With n = 5, the assigned memory states are almost always stable (and exactly recallable). For n =
15, about half of the nominally remembered states evolved to stable states with less than 5 errors,
but the rest evolved to states quite different from the starting points."
- Fig. 2's three panels are all **N = 100** (n = 5, 10, 15); caption (p. 2557): "The probability
  distribution of the occurrence of errors in the location of the stable states obtained from nominally
  assigned memories."
- The noise estimate (p. 2556, Eq. 10): rms noise [(n − 1)N/2]^½; "For the case n = 10, N = 100, P =
  0.0091, the probability that a state had no errors in its 100 bits should be about e^−0.91 ≈ 0.40. In
  the simulation of Fig. 2, the experimental number was 0.6."
- Scaling (pp. 2556–2557): "The theoretical scaling of n with N at fixed P was demonstrated in the
  simulations going between N = 30 and N = 100. The experimental results of half the memories being well
  retained at n = 0.15 N and the rest badly retained is expected to be true for all large N."
- So "0.15 N" means: random patterns, about half recalled with fewer than 5 wrong bits out of 100. It is
  not a hard limit and not exact recall. Hopfield's N = 100 equals the toy's 10×10 picture.
- Confidence: high.

**F2.7 Extra stable states: the inverted picture and states "of no obvious meaning".** p. 2557: "To
study this, evolutions from randomly chosen initial states were tabulated for N = 30 and n = 5. From
the (inessential) symmetry of the algorithm, if (101110···) is an assigned stable state, (010001···)
is also stable. Therefore, the matrices had 10 nominal stable states. Approximately 85% of the trials
ended in assigned memories, and 10% ended in stable states of no obvious meaning. An ambiguous 5%
landed in stable states very near assigned memories. There was a range of a factor of 20 of the
likelihood of finding these 10 states."
- Hopfield doesn't call the meaningless states "mixtures"; that analysis is Amit, Gutfreund &
  Sompolinsky's (F3.2). Confidence: high.

**F2.8 Recall from a smudge, and its limits.** p. 2557: "The algorithm leads to memories near the
starting state. For N = 30, n = 5, partially random starting states were generated by random
modification of known memories. ... For distance ≤ 5, the nearest state was reached more than 90% of
the time. Beyond that distance, the probability fell off smoothly, dropping to a level of 0.2 (2 times
random chance) for a distance of 12." And (italics his): "*The phase space flow is apparently dominated
by attractors which are the nominally assigned memories*, each of which dominates a substantial region
around it. The flow is not entirely deterministic, and *the system responds to an ambiguous starting
state by a statistical choice* between the memory states it most resembles." Confidence: high.

**F2.9 Too many memories, and memories too alike.** p. 2557: "New memories can be continually added
to T_ij. The addition of new memories beyond the capacity overloads the system and makes all memory
states irretrievable unless there is a provision for forgetting old memories (16, 27, 28)." And, on
similar pictures: "Memories too close to each other are confused and tend to merge. For N = 100, a
pair of random memories should be separated by 50 ± 5 Hamming units. The case N = 100, n = 8, was
studied with seven random memories and the eighth made up a Hamming distance of only 30, 20, or 10
from one of the other seven memories. At a distance of 30, both similar memories were usually stable.
At a distance of 20, the minima were usually distinct but displaced. At a distance of 10, the minima
were often fused." p. 2558: with n = 500 at N = 100, "None of the memory states assigned were stable."
Confidence: high.

**F2.10 "A new modeling of this old and fundamental question."** p. 2554: "This paper examines a new
modeling of this old and fundamental question (4–8) and shows that important computational properties
spontaneously arise." Refs 4–8 (p. 2558): Smith & Davidson (1962) *J. Assoc. Comput. Mach.*; Harmon
(1964); Amari (1977) *Biol. Cybern.* 26; Amari & Akikazu (1978) *Biol. Cybern.* 29 [as printed]; Little
(1974) *Math. Biosci.* 19. And p. 2556: "Little, Shaw, and Roney (8, 25, 26) have developed ideas on
the collective functioning of neural nets based on "on/off" neurons and synchronous processing.
However, in their model the relative timing of action potential spikes was central ... Our model and
theirs have limited formal similarity, although there may be connections at a deeper level."
Confidence: high.

---

## 3. How many memories fit: the capacity results (Toy 7.1)

**F3.1 Amit, Gutfreund & Sompolinsky 1985 (PRL): the α_c = 0.138 result, stated with its
conditions.** Amit, D. J., Gutfreund, H., & Sompolinsky, H. (1985). Storing infinite numbers of patterns
in a spin-glass model of neural networks. *Physical Review Letters* 55(14), 1530–1533 (published 30
Sep 1985). DOI [10.1103/PhysRevLett.55.1530](https://doi.org/10.1103/PhysRevLett.55.1530). Abstract
from the APS page; body read as page images (copy at https://gwern.net/doc/ai/nn/1985-amit.pdf).
- Abstract: "The Hopfield model for a neural network is studied in the limit when the number p of
  stored patterns increases with the size N of the network, as p = αN. It is shown that, despite its
  spin-glass features, the model exhibits associative memory for α < α_c, α_c ≳ 0.14. This is a result
  of the existence at low temperature of 2p dynamically stable degenerate states, each of which is
  almost fully correlated with one of the patterns. These states become ground states at α < 0.05. The
  phase diagram of this rich spin-glass is described."
- Their patterns are random and unbiased (p. 1530): couplings J_ij = (1/N) Σ_μ ξ_i^μ ξ_j^μ "with ξ_i^μ
  (= ±1) quenched, independent, random variables." Units are "S_j = ±1"; dynamics "a serial heat-bath
  Monte Carlo process". The free energy is computed "exactly in the N → ∞ limit by a mean-field theory.
  Most of our discussion will be within the replica-symmetric theory" (p. 1531).
- The number and the error rate (p. 1531, zero temperature): "For α > α_c = 0.138, there is no solution
  with m ≠ 0. As α decreases below α_c, two solutions with m ≠ 0 appear discontinuously. Out of the two,
  the one with the larger m is locally stable to variations in m. This solution corresponds to a state
  which deviates only slightly from the precise stored pattern. The maximum deviation occurs at α =
  α_c, where m = 0.967, implying a 1.5% error. The percentage of errors decreases to zero very rapidly
  with decreasing α, see Fig. 1." Fig. 1 caption (p. 1532): "Average percentage of errors in the FM
  states, as a function of α at T = 0." The plot jumps to 50% errors above α_c.
- Their summary (p. 1532, italics theirs): "*with allowance for a small fraction of errors, very
  effectively controlled by small α, the system provides a useful mechanism for associated memory*, at
  least up to α_c ≈ 0.14, in agreement with the estimate of Hopfield."
- Exact recall is a different, smaller number (p. 1532): "the total number of errors vanishes only for
  α < (2 ln N)^−1, in agreement with the results of Refs. 5 and 6." Their intro (p. 1530): "Weisbuch
  and Posner have proved that at T = 0, the original patterns will be locally stable only if p <
  N/(2 ln N)." And they describe Hopfield's estimate as "α_c ≈ 0.1–0.2" (p. 1530).
- The 0.138 may shift (p. 1533): "with replica-symmetry breaking, the value of α_c, where metastable FM
  states first appear, may be slightly higher than 0.138."
- So the full statement is: for random ±1 patterns, in the limit of a very large network, at zero
  temperature, recall states exist up to p ≈ 0.138 N; they sit near the stored patterns with up to
  about 1.5% wrong bits at the limit, and vanish abruptly above it. Confidence: high.

**F3.2 Spurious states: reversed patterns and mixtures (AGS 1985, PRA, and the PRL).** Amit, D. J.,
Gutfreund, H., & Sompolinsky, H. (1985). Spin-glass models of neural networks. *Physical Review A* 32(2),
1007–1018 (published 1 Aug 1985). DOI [10.1103/PhysRevA.32.1007](https://doi.org/10.1103/PhysRevA.32.1007).
- Abstract (APS page, read; body not read): "Two dynamical models, proposed by Hopfield and Little to
  account for the collective behavior of neural networks, are analyzed. ... Certain configurations of
  the spin system, chosen at random, which serve as memories, are stored in the quenched random
  couplings. The present analysis is restricted to the case of a finite number p of memorized spin
  configurations, in the thermodynamic limit. We show that the long-time behavior of the two models is
  identical, for all temperatures below a transition temperature T_c. ... Below T_c, these systems
  have 2p ground states of the Mattis type: Each one of them is fully correlated with one of the stored
  patterns. Below T∼0.46T_c, additional dynamically stable states appear. These metastable states
  correspond to specific mixings of the embedded patterns."
- The "2p" counts each pattern and its sign-flipped copy (that's our reading of 2p for p patterns;
  Hopfield states the flipped copy directly, F2.7).
- PRL p. 1532, at growing load: "Additional FM solutions appear discontinuously for sufficiently small
  α and T. ... Some of these "mixture" states are metastable but none is an absolute minimum at any T.
  This happens first below α = 0.03, where a locally stable solution with three symmetric overlaps
  [m = m(1,1,1)] appears." PRL p. 1531 also names a "SG state which does not have a macroscopic overlap
  with any of the patterns. It does not contribute to associative memory and is truly "spurious.""
- Odd versus even mixtures (secondary): Roudi, Y., & Treves, A. (2003). Disappearance of spurious
  states in analog associative memories. arXiv:cond-mat/0302029v1 (read): "Amit, Gutfreund and
  Sompolinsky found that while symmetric mixtures of an even number of patterns are unstable, odd
  mixtures and the spin glass phase can be stable, in a certain region of phase space", citing PRA 32,
  1007 and Ann. Phys. 173, 30.
- Confidence: high for the abstracts and the PRL quotes; medium for the odd/even rule (secondary).

**F3.3 McEliece, Posner, Rodemich & Venkatesh 1987: the exact-recall numbers.** McEliece, R. J.,
Posner, E. C., Rodemich, E. R., & Venkatesh, S. S. (1987). The capacity of the Hopfield associative
memory. *IEEE Transactions on Information Theory* IT-33(4), 461–482. DOI
[10.1109/TIT.1987.1057328](https://doi.org/10.1109/TIT.1987.1057328). Caltech copy:
https://authors.library.caltech.edu/records/q92rz-95p89 (abstract read on the page image).
- Abstract (p. 461): "Techniques from coding theory are applied to study rigorously the capacity of the
  Hopfield associative memory. Such a memory stores n-tuple of ±1's. The components change depending on
  a hard-limited version of linear functions of all other components. With symmetric connections
  between components, a stable state is ultimately reached. By building up the connection matrix as a
  sum-of-outer products of m fundamental memories, one hopes to be able to recover a certain one of the
  m memories by using an initial n-tuple probe vector less than a Hamming distance n/2 away from the
  fundamental memory. If m fundamental memories are chosen at random, the maximum asympotic [sic] value
  of m in order that most of the m original memories are exactly recoverable is n/(2 log n). With the
  added restriction that every one of the m fundamental memories be recoverable exactly, m can be no
  more than n/(4 log n) asymptotically as n approaches infinity."
- Their own plain-words version (p. 479, text layer): "the capacity of a Hopfield neural associative
  memory of n neurons with sum-of-outer product interconnections is m = n/(2 log n) if we are willing
  to give up being able to remember a small fraction of the m memories, and m = n/(4 log n) if all
  memories must be remembered."
- Which is which: **n/(2 log n)** = all but a vanishing fraction of random memories are recovered
  exactly; **n/(4 log n)** = every memory recovered exactly, with high probability. Both are asymptotic
  (n → ∞) and for random memories. The log is natural: AGS write the same bound as "N/(2 ln N)" (F3.1);
  I didn't find a sentence in McEliece et al. stating the base.
- Our arithmetic at N = 100: 0.138N ≈ 13.8; N/(2 ln N) ≈ 10.9; N/(4 ln N) ≈ 5.4. These are large-N
  formulas, not promises for a 100-unit net.
- Confidence: high (abstract); body quotes are text layer.

**F3.4 Correlated, mostly-one-colour pictures do worse (a primary source).** Amit, D. J., Gutfreund,
H., & Sompolinsky, H. (1987). Information storage in neural networks with low levels of activity.
*Physical Review A* 35(5), 2293–2303 (published 1 Mar 1987). DOI
[10.1103/PhysRevA.35.2293](https://doi.org/10.1103/PhysRevA.35.2293). Abstract (APS page, read):
"The Hopfield model of a neural network is extended to allow for the storage and retrieval of biased
patterns ... Such patterns represent levels of activity (i.e., percentage of firing neurons) equal to
(1/2)(1+a), −1 < a < 1. If the coupling constants (synaptic efficacies) are constructed as in the
original Hopfield model, the system can retrieve at most a very small number of patterns [a bound
whose symbol is lost in the APS HTML]. This is due to the finite correlations (overlaps) between the
patterns. The model is modified by subtracting the bias a from each pattern as it enters into the
couplings. This modification restores the ability of the model to store a macroscopic number of
patterns. Yet spurious states are found to plague the dynamics."
- Why it matters for the toy: pixel-art pictures that share a lot of background are biased and
  correlated, the case this abstract describes; plus Hopfield's own "Memories too close to each other
  are confused and tend to merge" (F2.9). The toy's 3–6 pictures can fail well below 0.138 × 100.
- The Nobel popular page (F5.5) says the same in plain words: "Improved methods have made it possible
  to save more pictures and to differentiate between them even when they are quite similar."
- Confidence: high (abstract; body not read).

**F3.5 The later full paper.** Amit, D. J., Gutfreund, H., & Sompolinsky, H. (1987). Statistical
mechanics of neural networks near saturation. *Annals of Physics* 173(1), 30–67. DOI
[10.1016/0003-4916(87)90092-3](https://doi.org/10.1016/0003-4916(87)90092-3) (Crossref record; text not
read). Confidence: high for the record only.

---

## 4. Update order and the energy guarantee (Toy 7.1)

**F4.1 One unit at a time, symmetric weights: the energy never rises.** Hopfield's statement is F2.5.
McEliece et al. (1987, p. 468, text layer): Hopfield "showed that for any symmetric connection
matrix T, starting anywhere, we always reach a fixed point in the asynchronous model. He did this by
observing that the "energy" ... does not increase for each model-forced coordinate change". They add
(p. 468, text layer): "(Note that we are not assuming T_ii = 0; T_ii ≥ 0, 1 ≤ i ≤ n, is enough.)"
- Our algebra for the toy's ±1 units with E = −½ Σ_{i≠j} w_ij s_i s_j: flipping unit i to the sign of its
  input h_i changes E by −2|h_i|, so every real flip lowers E; a unit whose input is exactly 0 can flip
  with no change. Confidence: high (sources); the algebra is ours.

**F4.2 All units at once can bounce between two states forever.** Bruck, J. (1990). On the convergence
properties of the Hopfield model. *Proceedings of the IEEE* 78(10), 1579–1585. DOI
[10.1109/5.58341](https://doi.org/10.1109/5.58341). Abstract (Caltech record,
https://authors.library.caltech.edu/records/m7hdv-r5t49, read): "The convergence properties of the
Hopfield model are dependent on the structure of the interconnections matrix W and the method by which
the nodes are updated. Three cases are known: (1) convergence to a stable state when operating in a
serial mode with symmetric W, (2) convergence to a cycle of length 2, at most, when operating in a fully
parallel mode with symmetric W, and (3) convergence to a cycle of length 4 when operating in a fully
parallel mode with antisymmetric W."
- McEliece et al. (p. 465, text layer): "a fixed point need not always be reached in the synchronous
  model. However, (1.2) shows that a fixed point in one model is a fixed point in the other if the
  connection matrix is the same." Earlier proof of the two-cycle result: Goles-Chacc, E.,
  Fogelman-Soulié, F., & Pellegrin, D. (1985). Decreasing energy functions as a tool for studying
  threshold networks. *Discrete Applied Mathematics* 12(3), 261–277, DOI
  [10.1016/0166-218X(85)90029-0](https://doi.org/10.1016/0166-218X(85)90029-0) (Crossref; text not read).
- Confidence: high (Bruck abstract).

**F4.3 It doesn't always land on the nearest memory.** McEliece et al. (p. 467, text layer), after a
worked five-neuron example where the order of updates decides the outcome: "If we begin with a probe x,
the resulting fixed point a) may not be one of the memories or, if it is, b) it may not be the nearest
memory." With Hopfield's "statistical choice" (F2.8). Confidence: high (text layer, example checked
against the surrounding text).

---

## 5. History around Hopfield (Toy 7.1 drawer)

**F5.1 Earlier associative-memory and related network models (records).** All Crossref records, read
24 Dec 2026; I could not open the IEEE abstracts.
- Nakano, K. (1972). Associatron—A model of associative memory. *IEEE Transactions on Systems, Man, and
  Cybernetics* SMC-2(3), 380–388. DOI [10.1109/TSMC.1972.4309133](https://doi.org/10.1109/TSMC.1972.4309133).
- Kohonen, T. (1972). Correlation matrix memories. *IEEE Transactions on Computers* C-21(4), 353–359.
  DOI [10.1109/TC.1972.5008975](https://doi.org/10.1109/TC.1972.5008975).
- Anderson, J. A. (1972). A simple neural network generating an interactive memory. *Mathematical
  Biosciences* 14(3–4), 197–220. DOI [10.1016/0025-5564(72)90075-2](https://doi.org/10.1016/0025-5564(72)90075-2).
- Amari, S.-I. (1972). Learning patterns and pattern sequences by self-organizing nets of threshold
  elements. *IEEE Transactions on Computers* C-21(11), 1197–1206. DOI
  [10.1109/T-C.1972.223477](https://doi.org/10.1109/T-C.1972.223477).
- Little, W. A. (1974). The existence of persistent states in the brain. *Mathematical Biosciences*
  19(1–2), 101–120. DOI [10.1016/0025-5564(74)90031-5](https://doi.org/10.1016/0025-5564(74)90031-5).
- Confidence: high for the records.

**F5.2 What others said those precursors did.** McEliece et al. (1987, p. 464, text layer): "This outer
product scheme has often been proposed and used in the literature [1], [2], [9], [12], [16]. In [1],
Hopfield investigated the model with asynchronous dynamics and demonstrated that associative recall of
chosen data was quite feasible with a measure of error correction. Nakano [9] coined the term
"associatron" for the technique and demonstrated that, with synchronous dynamics, a time sequence of
associations with some ability for recall and error correction could be obtained. The conditions under
which long-term correlations can exist in memory have been investigated by Little [12] and Little and
Shaw [16] utilizing a synchronous model." ([9] is Nakano 1972, [12] Little 1974, [16] Little & Shaw
1978.) The same paper's opening (p. 461, page image): "In a very influential recent article, Hopfield
[1] introduced a powerful new kind of associative or content-addressable memory".
- The Nobel Committee (F5.4, p. 2): "A parallel development took inspiration from magnetic systems,
  which were to create models for recurrent neural networks and investigate their collective properties
  [5-10]", where [5–10] are Cragg & Temperley (1955), Caianiello (1961), Nakano (1972), Amari (1972),
  Little (1974), Little & Shaw (1978).
- Hopfield's own framing is F2.10 and F2.3 (Cooper; linear associative nets).
- Confidence: high for the quotes. What Kohonen's and Anderson's 1972 papers contain is not checked
  beyond their titles.

**F5.3 The 2024 Nobel Prize in Physics: the citation.** NobelPrize.org, "The Nobel Prize in Physics
2024", https://www.nobelprize.org/prizes/physics/2024/summary/ (read): "The Nobel Prize in Physics 2024
was awarded jointly to John J. Hopfield and Geoffrey Hinton "for foundational discoveries and
inventions that enable machine learning with artificial neural networks"". Prize share 1/2 each.
Confidence: high.

**F5.4 The press release and the Committee's background.** Press release, 8 October 2024,
https://www.nobelprize.org/prizes/physics/2024/press-release/ (read):
- "John Hopfield created an associative memory that can store and reconstruct images and other types
  of patterns in data. Geoffrey Hinton invented a method that can autonomously find properties in data,
  and so perform tasks such as identifying specific elements in pictures."
- "John Hopfield invented a network that uses a method for saving and recreating patterns. We can
  imagine the nodes as pixels. ... When the Hopfield network is fed a distorted or incomplete image, it
  methodically works through the nodes and updates their values so the network's energy falls. The
  network thus works stepwise to find the saved image that is most like the imperfect one it was fed
  with."
- "Geoffrey Hinton used the Hopfield network as the foundation for a new network that uses a different
  method: the Boltzmann machine. This can learn to recognise characteristic elements in a given type of
  data. ... The Boltzmann machine can be used to classify images or create new examples of the type of
  pattern on which it was trained."
- Scientific Background (The Nobel Committee for Physics, 8 Oct 2024),
  https://www.nobelprize.org/uploads/2024/11/advanced-physicsprize2024-3.pdf (read): p. 3: "In 1982,
  Hopfield published a dynamical model for an associative memory based on a simple recurrent neural
  network [13]." p. 4: "The symmetry of the weights guarantees stable dynamics." "Initially, the number
  of memories that could be stored in Hopfield's dynamical model was limited. Methods to alleviate this
  problem were developed in later work [14]" ([14] = Krotov & Hopfield, NIPS 29, 2016). "The model gained
  additional traction when it became clear that basic properties, such as the storage capacity, could
  be understood analytically, by using methods from spin glass theory [15,16]." p. 5: "In 1983–1985
  Geoffrey Hinton, together with Terrence Sejnowski and other coworkers, developed a stochastic
  extension of Hopfield's model from 1982, called the Boltzmann machine [23,24]."
- Confidence: high.

**F5.5 The popular-science page.** "Popular information",
https://www.nobelprize.org/prizes/physics/2024/popular-information/ (read):
- "This process of searching through similar words to find the right one is reminiscent of the
  associative memory that the physicist John Hopfield discovered in 1982. The Hopfield network can store
  patterns and has a method for recreating them."
- "Each node can store an individual value – in Hopfield's first work this could either be 0 or 1, like
  the pixels in a black and white picture."
- "Hopfield's method is special because several pictures can be saved at the same time and the network
  can usually differentiate between them."
- "Hopfield likened searching the network for a saved state to rolling a ball through a landscape of
  peaks and valleys, with friction that slows its movement." (Matches his p. 2554 sentence, F2.1.)
- "When the machine stops it has created a new pattern, which makes the Boltzmann machine an early
  example of a generative model." "The Boltzmann machine is often used as part of a larger network. For
  example, it can be used to recommend films or television series based on the viewer's preferences."
- **One sentence on this page is wrong** (see Commonly misstated 8): "He also tried a network with 100
  nodes, but this was too complicated, given the computer he was using at the time." Hopfield's memory
  results are N = 100 (F2.6); the runs he "did not quantitatively pursue" at N = 100 were a different
  study of random, non-symmetric T (p. 2556: "Simulations with N = 100 were much slower and not
  quantitatively pursued. They showed qualitative similarity to N = 30.").
- Confidence: high.

**F5.6 Hebb's actual sentence (1949, p. 62).** Hebb, D. O. (1949). *The Organization of Behavior: A
Neuropsychological Theory*. New York: John Wiley & Sons. Read as the page image of p. 62 (running head
"Growth of the Assembly"), archive.org item `in.ernet.dli.2015.168156`. Under the heading "A
NEUROPHYSIOLOGICAL POSTULATE": "Let us assume then that the persistence or repetition of a
reverberatory activity (or "trace") tends to induce lasting cellular changes that add to its stability.
The assumption can be precisely stated as follows: *When an axon of cell A is near enough to excite a
cell B and repeatedly or persistently takes part in firing it, some growth process or metabolic change
takes place in one or both cells such that A's efficiency, as one of the cells firing B, is
increased.*" (Italics his; a footnote marker after "assumption" points to p. 229.) Confidence: high.

**F5.7 "Cells that fire together wire together" is a 1992 paraphrase.**
- Shatz, C. J. (1992). The developing brain. *Scientific American* 267(3), 60–67. DOI
  [10.1038/scientificamerican0992-60](https://doi.org/10.1038/scientificamerican0992-60) (Crossref).
  Sentence, as quoted by Liberman, M., "Firing and wiring", *Language Log*, 21 Apr 2016,
  https://languagelog.ldc.upenn.edu/nll/?p=25194: "In a sense, then, cells that fire together wire
  together."
- Löwel, S., & Singer, W. (1992). Selection of intrinsic horizontal connections in the visual cortex by
  correlated neuronal activity. *Science* 255(5041), 209–212. DOI
  [10.1126/science.1372754](https://doi.org/10.1126/science.1372754) (Crossref, 10 Jan 1992). Sentence,
  as quoted by Language Log: "neurons wire together if they fire together."
- Goodfellow, Bengio & Courville (2016, p. 653) call it the mnemonic for a Hebbian rule: "This is an
  example of a Hebbian learning rule (Hebb, 1949) often summarized with the mnemonic "fire together,
  wire together.""
- Language Log's conclusion: Hebb had the idea in the 1940s; Shatz and/or Löwel coined the phrase
  around 1992. Hebb's own sentence says A "takes part in firing" B, which is about A helping cause B's
  firing, not only about firing at the same moment.
- Confidence: high that the phrase is not Hebb's (F5.6 read); medium for the exact 1992 sentences
  (secondary quotes); who said it first is not settled.

---

## 6. The harmonium, and the name "restricted Boltzmann machine" (Toy 7.2)

**F6.1 Smolensky named it "harmonium" (1986, p. 212).** Smolensky, P. (1986). Information processing
in dynamical systems: Foundations of harmony theory. In D. E. Rumelhart, J. L. McClelland & the PDP
Research Group, *Parallel Distributed Processing: Explorations in the Microstructure of Cognition*,
Vol. 1: Foundations (ch. 6, pp. 194–281). Cambridge, MA: MIT Press. Read as page images from
https://stanford.edu/~jlmcc/papers/PDP/Volume%201/Chap6_PDP86.pdf.
- p. 212: "I call this machine *harmonium* because, like the Selfridge and Neisser (1960) pattern
  recognition system *pandemonium*, it is a parallel distributed processing system in which many atoms
  of knowledge are simultaneously "shouting" out their little contributions to the inference process;
  but unlike pandemonium, there is an explicit method to the madness: the collective search for maximal
  harmony."
- Footnote 9 (p. 212): "Harmonium is closely related to the *Boltzmann machine* discussed in Chapter 7.
  The basic dynamics of the machines are the same, although there are differences in most details. In
  the Appendix, it is shown that in a certain sense the Boltzmann machine is a special case of
  harmonium, in which knowledge atoms connected to more than two features are forbidden. In another
  sense, harmonium is a special case of the Boltzmann machine, in which the connections are restricted
  to go only between two layers."
- The two-layer back-and-forth sampling is already there (p. 212): "Alternately, all the atom
  processors update in parallel, and then all the feature processors update in parallel. The process
  repeats many times ... All the while, the temperature T is lowered to zero". His feature units take
  "+1 and −1"; his knowledge-atom units "1 = active and 0 = inactive".
- Harmony is negative energy: Hinton & Sejnowski (1986, p. 289, page image): "Smolensky (1983) has been
  investigating a similar scheme which he calls "harmony theory." This scheme is discussed in detail in
  Chapter 6. Smolensky's harmony is equivalent to our energy (with a sign reversal)."
- Confidence: high.

**F6.2 Freund & Haussler (1992) studied it as a "harmonium" and credited Smolensky.** Freund, Y., &
Haussler, D. (1992). Unsupervised learning of distributions on binary vectors using two layer networks.
In J. E. Moody, S. J. Hanson & R. P. Lippmann (Eds.), *Advances in Neural Information Processing
Systems 4* (NIPS 1991), pp. 912–919. Morgan Kaufmann.
https://papers.nips.cc/paper_files/paper/1991/hash/33e8075e9970de0cfea955afd4644bb2-Abstract.html
(PDF read; p. 913 checked on the page image).
- Abstract: "We study a particular type of Boltzmann machine with a bipartite graph structure called a
  harmonium."
- p. 913: "We have found such a model in a minor variant of the special type of Boltzmann machine
  defined by Smolensky in his *harmony theory* [16][Ch.6]. This special type of Boltzmann machine is
  defined by a network with a simple bipartite graph structure, which he called a *harmonium*." And:
  "There is a weighted connection between each input unit and each hidden unit, and no connections
  between input units or between hidden units".
- They do not use the phrase "restricted Boltzmann machine" in what I read. Confidence: high.

**F6.3 Hinton (2002) uses "restricted Boltzmann machine (RBM)" and credits both.** Hinton (2002), p. 1780
(citation in F7.1): "Smolensky (1986) introduced a restricted type of Boltzmann machine with one visible
layer, one hidden layer, and no intralayer connections. Freund and Haussler (1992) realized that in
this restricted Boltzmann machine (RBM), the probability of generating a visible vector is proportional
to the product of the probabilities that the visible vector would be generated by each of the hidden
units acting alone. An RBM is therefore a PoE with one expert per hidden unit." The same sentences are
in his 2000 technical report (GCNU TR 2000-004, read).
- Hinton's guide (2010, p. 3): "a two-layer network called a "Restricted Boltzmann Machine" (Smolensky,
  1986; Freund and Haussler, 1992; Hinton, 2002)".
- Goodfellow, Bengio & Courville (2016, §20.2, p. 653): "Invented under the name harmonium (Smolensky,
  1986), restricted Boltzmann machines are some of the most common building blocks of deep probabilistic
  models."
- **Who first used the words "restricted Boltzmann machine": not established.** The earliest use I
  read is Hinton's GCNU TR 2000-004 (2000); Teh & Hinton's "Rate-coded restricted Boltzmann machines for
  face recognition" (NIPS 13, 2001) has it in the title (title seen in Hinton 2002's references only).
- Confidence: high for the quotes; the first-use question is open.

---

## 7. Contrastive divergence and how to train a small RBM (Toy 7.2)

**F7.1 What CD does, in Hinton's words.** Hinton, G. E. (2002). Training products of experts by
minimizing contrastive divergence. *Neural Computation* 14(8), 1771–1800. DOI
[10.1162/089976602760128018](https://doi.org/10.1162/089976602760128018). Journal version read at
https://www.cs.toronto.edu/~hinton/absps/nccd.pdf.
- Abstract (p. 1771): "Training a PoE by maximizing the likelihood of the data is difficult because it
  is hard even to approximate the derivatives of the renormalization term in the combination rule.
  Fortunately, a PoE can be trained using a different objective function called "contrastive
  divergence" whose derivatives with regard to the parameters can be approximated accurately and
  efficiently."
- One step instead of equilibrium (p. 1775): "Instead of just minimizing P⁰‖P∞_θ, we minimize the
  difference between P⁰‖P∞_θ and P¹_θ‖P∞_θ where P¹_θ is the distribution over the "one-step"
  reconstructions of the data vectors generated by one full step of Gibbs sampling ... Instead of
  running the chain to equilibrium and comparing the initial and final derivatives, we can simply run
  the chain for one full step and then update the parameters to reduce the tendency of the chain to
  wander away from the initial distribution on the first step."
- The dropped term (p. 1776): "It is problematic to compute, but extensive simulations (see section 10)
  show that it can safely be ignored because it is small". Footnote 5 (p. 1776): "It is obviously
  possible to make the contrastive divergence small by using a Markov chain that mixes very slowly, even
  if the data distribution is very far from the eventual equilibrium distribution."
- Digits (p. 1782): "an RBM with 500 hidden units and 256 visible units was trained on 8000 16 × 16
  real-valued images of handwritten digits from all 10 classes."
- Confidence: high.

**F7.2 CD is biased (usually a little).** Carreira-Perpiñán, M. Á., & Hinton, G. E. (2005). On
contrastive divergence learning. *Proceedings of the Tenth International Workshop on Artificial
Intelligence and Statistics* (AISTATS 2005), PMLR R5, pp. 33–40.
https://proceedings.mlr.press/r5/carreira-perpinan05a.html (PDF read). Abstract: "Markov chain Monte
Carlo methods typically take a long time to converge on unbiased estimates, but Hinton (2002) showed that
if the Markov chain is only run for a few steps, the learning can still work well and it approximately
minimizes a different function called "contrastive divergence" (CD). ... Here, we study the
properties of CD learning and show that it provides biased estimates in general, but that the bias is
typically very small. Fast CD learning can therefore be used to get close to an ML solution and slow ML
learning can then be used to fine-tune the CD solution." (Their experiments were on small visible and
restricted Boltzmann machines where exact computation is possible.) Confidence: high.

**F7.3 CD-1 is not the gradient of any function.** Sutskever, I., & Tieleman, T. (2010). On the
convergence properties of contrastive divergence. *Proceedings of the Thirteenth International
Conference on Artificial Intelligence and Statistics* (AISTATS 2010), PMLR 9, pp. 789–795.
https://proceedings.mlr.press/v9/sutskever10a.html. Abstract (PMLR page, read): "Contrastive Divergence
(CD) is a popular method for estimating the parameters of Markov Random Fields (MRFs) by rapidly
approximating an intractable term in the gradient of the log probability. Despite CD's empirical
success, little is known about its theoretical convergence properties. In this paper, we analyze the
CD₁ update rule for Restricted Boltzmann Machines (RBMs) with binary variables. We show that this
update is not the gradient of any function, and construct a counterintuitive "regularization function"
that causes CD learning to cycle indefinitely. Nonetheless, we show that the regularized CD update has a
fixed point for a large class of regularization functions using Brower's [sic] fixed point theorem."
Confidence: high (abstract).

**F7.4 Hinton's own summary of the caveat.** Hinton, G. (2010). *A Practical Guide to Training
Restricted Boltzmann Machines*, Version 1. UTML TR 2010–003, Department of Computer Science, University
of Toronto, August 2, 2010. https://www.cs.toronto.edu/~hinton/absps/guideTR.pdf (read; page numbers are
the printed ones). p. 5: "The learning works well even though it is only crudely approximating the
gradient of the log probability of the training data (Hinton, 2002). The learning rule is much more
closely approximating the gradient of another objective function called the Contrastive Divergence
(Hinton, 2002) which is the difference between two Kullback-Liebler [sic] divergences, but it ignores one
tricky term in this objective function so it is not even following that gradient. Indeed, Sutskever and
Tieleman have shown that it is not following the gradient of any function (Sutskever and Tieleman,
2010). Nevertheless, it works well enough to achieve success in many significant applications."
- The rule itself (pp. 4–5): one iteration of alternating Gibbs sampling "consists of updating all of
  the hidden units in parallel using equation 7 followed by updating all of the visible units in
  parallel using equation 8"; CD "starts by setting the states of the visible units to a training
  vector. Then the binary states of the hidden units are all computed in parallel ... a
  "reconstruction" is produced by setting each v_i to 1 with a probability given by equation 8. The
  change in a weight is then given by Δw_ij = ε(⟨v_i h_j⟩_data − ⟨v_i h_j⟩_recon)". "CDn will be used to
  denote learning using n full steps of alternating Gibbs sampling."
- Confidence: high.

**F7.5 The guide's practical settings the toy can follow.** Same guide:
- Hidden states (§3.1, p. 5): with CD1, "the hidden units should have stochastic binary states when they
  are being driven by a data-vector." And: "For the last update of the hidden units, it is silly to use
  stochastic binary states because nothing depends on which state is chosen. So use the probability
  itself to avoid unnecessary sampling noise. When using CDn, only the final update of the hidden units
  should use the probability."
- Recipe (§3.4, p. 6): "When the hidden units are being driven by data, always use stochastic binary
  states. When they are being driven by reconstructions, always use probabilities without sampling."
  Visible units (§3.2, p. 6): "it is common to use the probability, p_i, instead of sampling a binary
  value."
- Initial weights (§8, p. 9): "The weights are typically initialized to small random values chosen from
  a zero-mean Gaussian with a standard deviation of about 0.01." Recipe (§8.1, p. 9): "Set the hidden
  biases to 0. Set the visible biases to log[p_i/(1 − p_i)] where p_i is the proportion of training
  vectors in which unit i is on."
- Learning rate (§7.1, p. 8): "A good rule of thumb for setting the learning rate (Max Welling, personal
  communication, 2002) is to look at a histogram of the weight updates and a histogram of the weights.
  The updates should be about 10⁻³ times the weights (to within about an order of magnitude)."
- Reconstruction error misleads (§5, p. 7): "Although it is convenient, the reconstruction error is
  actually a very poor measure of the progress of learning. It is not the function that CDn learning is
  approximately optimizing, especially for n >> 1, and it systematically confounds two different
  quantities ... If the mixing rate is very low, the reconstruction error will be very small even when
  the distributions of the data and the model are very different." §5.1: "Use it but don't trust it."
- The published chapter: Hinton, G. E. (2012). A practical guide to training restricted Boltzmann
  machines. In G. Montavon, G. B. Orr & K.-R. Müller (Eds.), *Neural Networks: Tricks of the Trade*
  (2nd ed.), LNCS 7700, pp. 599–619. Springer. DOI
  [10.1007/978-3-642-35289-8_32](https://doi.org/10.1007/978-3-642-35289-8_32) (Crossref; chapter text
  not read, quotes are from TR Version 1).
- Confidence: high.

---

## 8. Boltzmann machines, two phases, and the "dream" metaphor (Toy 7.2)

**F8.1 Ackley, Hinton & Sejnowski (1985): clamped versus running freely.** Citation and temperature
quotes: Toy 1.4 packet F3.3. What they call the two halves of learning (p. 155, text layer of
https://www.cs.toronto.edu/~hinton/absps/cogscibm.pdf; formula omitted): "where p_ij is the average
probability of two units both being in the on state when the environment is clamping the states of the
visible units, and p′_ij ... is the corresponding probability when the environmental input is not
present and the network is running freely. (Both these probabilities must be measured at
equilibrium.)" They do not use "wake", "sleep", "dream" or "positive/negative phase" in this paper.
- A 1985 noise trick (p. 158, text layer): "To prevent the weights from growing too large we used the
  "noisy" clamping technique ... Each on bit of a clamped vector was set to off with a probability of
  0.15 and each off bit was set to on with a probability of 0.05."
- Confidence: high (text layer; Toy 1.4 packet checked this PDF's formulas on page images).

**F8.2 Hinton & Sejnowski (1986) draw the dream-sleep parallel, as an interpretation.** Hinton, G. E.,
& Sejnowski, T. J. (1986). Learning and relearning in Boltzmann machines. In Rumelhart, McClelland & the
PDP Research Group, *Parallel Distributed Processing*, Vol. 1 (ch. 7, pp. 282–317). MIT Press. Read as
page images from https://stanford.edu/~jlmcc/papers/PDP/Volume%201/Chap7_PDP86.pdf.
- Section "Unlearning" (p. 296): "Crick and Mitchison (1983) have suggested that a form of reverse
  learning might occur during REM sleep in mammals. Their proposal was based on the assumption that
  parasitic modes develop in large networks that hinder the distributed storage and retrieval of
  information." They quote Crick & Mitchison (p. 112): "More or less random stimulation of the forebrain
  by the brain stem that will tend to stimulate the inappropriate modes of brain activity . . . and
  especially those which are too prone to be set off by random noise rather than by highly structured
  specific signals."
- p. 297: "The two phases of our learning algorithm resemble the learning and unlearning procedures:
  Positive Hebbian learning occurs in *phase*⁺ during which information in the environment is captured
  by the weights; during *phase*⁻ the system randomly samples states according to their Boltzmann
  distribution and Hebbian learning occurs with a negative coefficient." And: "an alternative but
  equivalent proposal for the function of dream sleep is to recalibrate the baseline for plasticity".
- Confidence: high.

**F8.3 Crick & Mitchison (1983): a proposal, in their words.** Crick, F., & Mitchison, G. (1983). The
function of dream sleep. *Nature* 304(5922), 111–114. DOI
[10.1038/304111a0](https://doi.org/10.1038/304111a0). Summary on the Nature page (read; body not read):
"We propose that the function of dream sleep (more properly rapid-eye movement or REM sleep) is to remove
certain undesirable modes of interaction in networks of cells in the cerebral cortex. We postulate that
this is done in REM sleep by a reverse learning mechanism (see also p. 158), so that the trace in the
brain of the unconscious dream is weakened, rather than strengthened, by the dream."
Confidence: high (summary); the "parasitic modes" wording is via Hinton & Sejnowski (F8.2).

**F8.4 Hopfield, Feinstein & Palmer (1983): "unlearning" in a Hopfield net.** Hopfield, J. J.,
Feinstein, D. I., & Palmer, R. G. (1983). 'Unlearning' has a stabilizing effect in collective memories.
*Nature* 304(5922), 158–159. DOI [10.1038/304158a0](https://doi.org/10.1038/304158a0). Abstract (Nature
page, read): "Crick and Mitchison have presented a hypothesis for the functional role of dream sleep
involving an 'unlearning' process. We have independently carried out mathematical and computer
modelling of learning and 'unlearning' in a collective neural network of 30–1,000 neurones. ... But
different memories of the same size are not equally easy to recall. Also, when memories are learned,
spurious memories are also created and can also be evoked. Applying an 'unlearning' process, similar to
the learning processes but with a reversed sign and starting from a noise input, enhances the
performance of the network in accessing real memories and in minimizing spurious ones. Although our
model was not motivated by higher nervous function, our system displays behaviours which are strikingly
parallel to those needed for the hypothesized role of 'unlearning' in rapid eye movement (REM) sleep."
Confidence: high (abstract).

**F8.5 The wake-sleep algorithm (1995): the names are for an algorithm's two phases.** Hinton, G. E.,
Dayan, P., Frey, B. J., & Neal, R. M. (1995). The "wake-sleep" algorithm for unsupervised neural
networks. *Science* 268(5214), 1158–1161. DOI [10.1126/science.7761831](https://doi.org/10.1126/science.7761831).
Abstract (PubMed 7761831, read): "An unsupervised learning algorithm for a multilayer network of
stochastic neurons is described. Bottom-up "recognition" connections convert the input into
representations in successive hidden layers, and top-down "generative" connections reconstruct the
representation in one layer from the representation in the layer above. In the "wake" phase, neurons
are driven by recognition connections, and generative connections are adapted to increase the
probability that they would reconstruct the correct activity vector in the layer below. In the "sleep"
phase, neurons are driven by generative connections, and recognition connections are adapted to
increase the probability that they would produce the correct activity vector in the layer above."
- Wake-sleep is a different algorithm from RBM contrastive divergence; it is history for the metaphor.
- Confidence: high.

**F8.6 The careful modern wording.** Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep
Learning*. MIT Press. https://www.deeplearningbook.org (web edition read; page numbers from its page
footers). §20.1, p. 653: "The negative phase of Boltzmann machine learning is somewhat harder to explain
from a biological point of view. As argued in section 18.2, dream sleep may be a form of negative phase
sampling. This idea is more speculative though." Confidence: high.

**F8.7 What the toy's "dream" actually is.** The toy's dreaming is alternating Gibbs sampling from the
trained RBM (F7.4; Smolensky's "Alternately ... update in parallel", F6.1). The Committee's figure
caption (Scientific Background p. 3): "Once trained, the network can be used to generate new instances
from the learned distribution." Note the difference: CD-1's negative phase starts at a training picture
and takes one step (F7.1); Hopfield–Feinstein–Palmer's unlearning starts "from a noise input" (F8.4); the
toy's free dreaming can start anywhere and run many steps. Confidence: high (sources); the comparison is
ours.

---

## 9. RBMs in deep learning, then and now (Toy 7.2 drawer)

**F9.1 Deep belief nets, 2006.** Hinton, G. E., Osindero, S., & Teh, Y.-W. (2006). A fast learning
algorithm for deep belief nets. *Neural Computation* 18(7), 1527–1554. DOI
[10.1162/neco.2006.18.7.1527](https://doi.org/10.1162/neco.2006.18.7.1527). Abstract (author preprint
https://www.cs.toronto.edu/~hinton/absps/fastnc.pdf, read): "Using complementary priors, we derive a
fast, greedy algorithm that can learn deep, directed belief networks one layer at a time, provided the
top two layers form an undirected associative memory. The fast, greedy algorithm is used to initialize
a slower learning procedure that fine-tunes the weights using a contrastive version of the wake-sleep
algorithm. After fine-tuning, a network with three hidden layers forms a very good generative model of
the joint distribution of handwritten digit images and their labels." Confidence: high (preprint
abstract; journal wording not compared).

**F9.2 Deep autoencoders started from RBMs, 2006.** Hinton, G. E., & Salakhutdinov, R. R. (2006).
Reducing the dimensionality of data with neural networks. *Science* 313(5786), 504–507. DOI
[10.1126/science.1127647](https://doi.org/10.1126/science.1127647). Abstract (reprint on Hinton's page,
read): "High-dimensional data can be converted to low-dimensional codes by training a multilayer neural
network with a small central layer to reconstruct high-dimensional input vectors. Gradient descent can
be used for fine-tuning the weights in such "autoencoder" networks, but this works well only if the
initial weights are close to a good solution. We describe an effective way of initializing the weights
that allows deep autoencoder networks to learn low-dimensional codes that work much better than
principal components analysis as a tool to reduce the dimensionality of data." Confidence: high.

**F9.3 RBMs on the Netflix data, 2007.** Salakhutdinov, R., Mnih, A., & Hinton, G. (2007). Restricted
Boltzmann machines for collaborative filtering. *Proceedings of the 24th International Conference on
Machine Learning*, pp. 791–798. DOI [10.1145/1273496.1273596](https://doi.org/10.1145/1273496.1273596).
Abstract (author PDF https://www.cs.toronto.edu/~rsalakhu/papers/rbmcf.pdf, read): "We present efficient
learning and inference procedures for this class of models and demonstrate that RBM's can be
successfully applied to the Netflix data set, containing over 100 million user/movie ratings. We also
show that RBM's slightly outperform carefully-tuned SVD models. When the predictions of multiple RBM
models and multiple SVD models are linearly combined, we achieve an error rate that is well over 6%
better than the score of Netflix's own system." Confidence: high.

**F9.4 Then versus now, in sources that say so.**
- Nobel Committee, Scientific Background p. 7: "For RBMs, Hinton created an efficient approximate
  learning algorithm [32], called contrastive divergence, which was much faster than that for the full
  Boltzmann machine [24]. ... By linking layers pre-trained in this way, Hinton was able to successfully
  implement examples of deep and dense networks, a milestone toward what is now known as deep learning.
  Later on, it became possible to replace RBM-based pre-training by other methods to achieve the same
  performance of deep and dense ANNs."
- Goodfellow et al. (2016, §20.3, p. 657): "Today, deep belief networks have mostly fallen out of favor
  and are rarely used, even compared to other unsupervised or generative learning algorithms, but they
  are still deservedly recognized for their important role in deep learning history."
- Goodfellow et al. (2016, §15.1, p. 533): "Today, unsupervised pretraining has been largely abandoned,
  except in the field of natural language processing, where the natural representation of words as
  one-hot vectors conveys no similarity information and where very large unlabeled sets are available."
  (That NLP pretraining is not RBM-based; "today" means 2016.)
- Confidence: high. No source I read gives a current (2020s) usage figure for RBMs.

---

## 10. Denoising autoencoders (Toy 5.8)

**F10.1 Vincent, Larochelle, Bengio & Manzagol (2008): the corruption they used.** Vincent, P.,
Larochelle, H., Bengio, Y., & Manzagol, P.-A. (2008). Extracting and composing robust features with
denoising autoencoders. *Proceedings of the 25th International Conference on Machine Learning* (ICML
2008), pp. 1096–1103. DOI [10.1145/1390156.1390294](https://doi.org/10.1145/1390156.1390294). Author PDF
https://www.cs.toronto.edu/~larocheh/publications/icml-2008-denoising-autoencoders.pdf (read; cited by
section because the author PDF carries no proceedings page numbers).
- Abstract: "We introduce and motivate a new training principle for unsupervised learning of a
  representation based on the idea of making the learned representations robust to partial corruption
  of the input pattern. This approach can be used to train autoencoders, and these denoising
  autoencoders can be stacked to initialize deep architectures."
- §2.3 "The Denoising Autoencoder": "We will now train it to reconstruct a clean "repaired" input from a
  corrupted, partially destroyed one. ... In our experiments, we considered the following corrupting
  process, parameterized by the desired proportion ν of "destruction": for each input x, a fixed number
  νd of components are chosen at random, and their value is forced to 0, while the others are left
  untouched. All information about the chosen components is thus removed from that particuler [sic]
  input pattern, and the autoencoder will be trained to "fill-in" these artificially introduced
  "blanks"."
- Confidence: high.

**F10.2 The manifold picture: corrupted points lie farther off; the DAE projects them back.** Same
paper, §4.1 "Manifold Learning Perspective": "The corrupted examples will be much more likely to be
outside and farther from the manifold than the uncorrupted ones. Hence the stochastic operator p(X|X̃)
learns a map that tends to go from lower probability points X̃ to high probability points X, generally
on or near the manifold. Note that when X̃ is farther from the manifold, p(X|X̃) should learn to make
bigger steps, to reach the manifold." Figure 2 caption: "Suppose training data (×) concentrate near a
low-dimensional manifold. Corrupted examples (.) obtained by applying corruption process q_D(X̃|X) will
lie farther from the manifold. The model learns with p(X|X̃) to "project them back" onto the manifold."
- Goodfellow et al. (2016, Fig. 14.4, p. 510): "The vector g(f(x̃)) − x̃ points approximately toward the
  nearest point on the manifold". Confidence: high.

**F10.3 Vincent and colleagues credit earlier denoising networks.** Vincent et al. (2008, §3): "Denoising
using autoencoders was actually introduced much earlier (LeCun, 1987; Gallinari et al., 1987), as an
alternative to Hopfield models (Hopfield, 1982). Our objective however is fundamentally different from
that of developing a competitive image denoising algorithm. We investigate explicit robustness to
corrupting noise as a novel criterion guiding the learning of suitable intermediate representations".
Their references: "LeCun, Y. (1987). Modèles connexionistes de l'apprentissage. Doctoral dissertation,
Université de Paris VI." and "Gallinari, P., LeCun, Y., Thiria, S., & Fogelman-Soulie, F. (1987).
Memoires associatives distribuees. Proceedings of COGNITIVA 87. Paris, La Villette."
- Vincent et al. (2010, §4.1, p. 3382; citation in F10.4): "The idea of training a multi-layer
  perceptron using error backpropagation on a denoising task is not new. The approach was first
  introduced by LeCun (1987) and Gallinari et al. (1987) as an alternative method to learn an
  (auto-)associative memory similar to how Hopfield Networks (Hopfield, 1982) were understood. The
  networks were trained and tested on binary input patterns, corrupted by flipping a fraction of input
  bits chosen at random. Both the model and training procedure in this precursory work are very similar
  to the denoising autoencoder we describe." And p. 3384: "the research of Seung (1998), in which a
  recurrent neural network is trained to complete corrupted input patterns using backpropagation through
  time. Both the work of Seung (1998) and that of LeCun (1987) and Gallinari et al. (1987) appear to be
  inspired by Hopfield-type associative memories". (Seung, H. S. (1998). Learning continuous attractors
  in recurrent networks. *NIPS 10*, pp. 654–660; per Hinton 2002's reference list.)
- Goodfellow et al. (2016, §14.5.1.1 "Historical Perspective", p. 511): "The idea of using MLPs for
  denoising dates back to the work of LeCun (1987) and Gallinari et al. (1987). Behnke (2001) also used
  recurrent networks to denoise images. Denoising autoencoders are, in some sense, just MLPs trained to
  denoise. The name "denoising autoencoder," however, refers to a model that is intended not merely to
  learn to denoise its input but to learn a good internal representation as a side effect of learning to
  denoise. This idea came much later (Vincent et al., 2008, 2010)."
- So the toy's own lineage loops back to Toy 7.1: denoising nets began as a Hopfield-style memory.
- Confidence: high for the quotes; LeCun 1987, Gallinari et al. 1987 and Seung 1998 not read.

**F10.4 Three noise types (Vincent et al. 2010).** Vincent, P., Larochelle, H., Lajoie, I., Bengio, Y.,
& Manzagol, P.-A. (2010). Stacked denoising autoencoders: Learning useful representations in a deep
network with a local denoising criterion. *Journal of Machine Learning Research* 11, 3371–3408.
https://www.jmlr.org/papers/volume11/vincent10a/vincent10a.pdf (read). §3.3, p. 3381: "Additive
isotropic Gaussian noise (GS): x̃|x ∼ N(x, σ²I); Masking noise (MN): a fraction ν of the elements of x
(chosen at random for each example) is forced to 0; Salt-and-pepper noise (SP): a fraction ν of the
elements of x (chosen at random for each example) is set to their minimum or maximum possible value
(typically 0 or 1) according to a fair coin flip." And: "Denoising, that is, recovering the values of
the corrupted elements, will only be possible thanks to dependencies between dimensions in high
dimensional distributions." For optdigits (counts 0–16, Toy 1.9 F9.2) salt-and-pepper means 0 or 16.
Confidence: high.

**F10.5 What a trained DAE's arrow points at: toward higher data density (with conditions).** Alain,
G., & Bengio, Y. (2014). What regularized auto-encoders learn from the data-generating distribution.
*Journal of Machine Learning Research* 15, 3743–3773 (submitted 6/13, published 11/14).
https://www.jmlr.org/papers/volume15/alain14a/alain14a.pdf (read).
- Abstract: "We show that the auto-encoder captures the score (derivative of the log-density with
  respect to the input). It contradicts previous interpretations of reconstruction error as an energy
  function."
- Theorem 1 (p. 3747), paraphrased with its conditions: for a DAE trained with squared error and
  Gaussian corruption x + ε, ε ∼ N(0, σ²I), the optimal reconstruction satisfies r*_σ(x) = x + σ²
  ∂log p(x)/∂x + o(σ²) "as σ → 0". So r(x) − x points up the slope of the data density, for small
  Gaussian noise and a well-fitted model.
- p. 3745: "yielding a vector field r(x) − x that points towards the high density points."
- Confidence: high. Note the toy may use masking or salt-and-pepper noise; the theorem is stated for
  small Gaussian noise.

**F10.6 Far from the data, no promises.** Alain & Bengio (2014), p. 3753: "the fact that we are using a
finite training sample size with reasonably small noise may allow for undesirable behavior of r in
regions far away from the training samples." p. 3758: "when σ_train is too small, the DAE is not exposed
to any training example farther away from the density manifold. This can lead to various kinds of
strange behaviors". That's the honest frame for the toy's non-digit: it gets pulled toward something
digit-like, but which digit, and how cleanly, isn't guaranteed. Confidence: high.

**F10.7 The data and the cousin.** The toy's digits: Toy 1.9 packet F6.1–F6.6, F9.1–F9.2 (UCI optdigits,
Alpaydin & Kaynak, DOI 10.24432/C50P49). The plain (non-denoising) autoencoder and its PCA connection:
Toy 3.3 packet section 8 (Baldi & Hornik 1989, AE1–AE2).

---

## 11. For the pages: safe sentences

- "Siggy's memory has 100 cells, one per pixel of a 10×10 picture, the same size of network John
  Hopfield simulated in 1982." (F2.6)
- "Each pair of pixels gets a connection that says 'we usually match' or 'we usually differ', added up
  over all the pictures. A pixel never connects to itself." (F2.3)
- "One pixel at a time looks at its neighbours' votes and turns to agree. With connections that work
  the same both ways, every flip lowers the energy, so the picture has to settle." (F2.5, F4.1)
- "Change every pixel at once and it can flicker between two pictures forever; that's why Siggy updates
  one at a time." (F4.2)
- "Store a picture and you also store its negative." (F2.7, F3.2)
- "Some resting places are blends of stored pictures, or nothing in particular." (F2.7, F3.2, F8.4)
- "For big networks of random patterns, physicists found recall holds up to about 0.14 memories per
  cell, with a few wrong pixels. Pictures that share a lot of background run out of room much sooner."
  (F3.1, F3.4, F2.9)
- "Hopfield brought the physics of energy to an older idea, associative memory; Nakano, Kohonen,
  Anderson, Amari and Little had built related models in the early 1970s." (F2.10, F5.1–F5.2)
- "In 2024 Hopfield and Geoffrey Hinton shared the Nobel Prize in Physics 'for foundational discoveries
  and inventions that enable machine learning with artificial neural networks'." (F5.3)
- "Paul Smolensky described this two-layer machine in 1986 and called it a harmonium; today it's called
  a restricted Boltzmann machine." (F6.1–F6.3)
- "Contrastive divergence takes one quick step away from each picture and nudges the weights so the
  machine wanders off less. It's a shortcut, not the exact slope of the likelihood, and it works well
  in practice." (F7.1–F7.4)
- "When Siggy 'dreams', the two layers take turns: the hidden layer guesses features, the picture layer
  redraws from them, again and again. Calling it dreaming is our metaphor; scientists have proposed
  links between sleep and this kind of learning, and the idea is still speculative." (F7.4, F8.2–F8.6)
- "Around 2006 stacks of these machines helped start deep learning; other methods have since replaced
  that pretraining." (F9.1–F9.4)
- "A denoising autoencoder is trained on smudged digits to give back the clean ones. Pascal Vincent and
  colleagues named and studied it in 2008, building on denoising networks from 1987." (F10.1, F10.3)
- "Smudged digits sit off the path where real digits live; the network learns to pull them back. Show
  it something that isn't a digit and it still pulls toward digit-land, which is why the result can look
  like a digit that was never there." (F10.2, F10.5, F10.6)

---

## Commonly misstated (the copy avoids these)

1. **"Hopfield invented associative memory" / "the Hopfield network was the first."** Hopfield called
   his paper "a new modeling of this old and fundamental question" (F2.10); his storage rule cites
   Cooper and the linear associative nets (F2.3); Nakano's 1972 "associatron" used the same outer-product
   scheme (F5.2). Verbs the sources support: Hopfield "described", "published a dynamical model for an
   associative memory" (Nobel background), "created an associative memory" / "invented a network"
   (press release), "introduced a powerful new kind of associative ... memory" (McEliece et al.).
2. **"A Hopfield net stores 0.138N (or 0.15N) patterns."** Both numbers need their conditions:
   random unbiased patterns, very large N, a few wrong bits allowed (AGS: up to 1.5% at α_c, at T = 0;
   Hopfield: about half the memories with under 5 errors in 100). Exact recall is N/(2 ln N) or
   N/(4 ln N) (F2.6, F3.1, F3.3). Correlated or mostly-one-colour pictures do much worse (F3.4, F2.9).
3. **"0.138 is Hopfield's number."** Hopfield's is "about 0.15 N", from simulations; 0.138 is Amit,
   Gutfreund & Sompolinsky's 1985 calculation, whose abstract says "≳ 0.14" (F2.6, F3.1).
4. **"Above capacity it degrades gracefully."** AGS: the recall states "appear discontinuously"; above
   α_c "there is no solution with m ≠ 0" (F3.1). Hopfield: overload "makes all memory states
   irretrievable" (F2.9).
5. **"The energy always goes down."** Only with symmetric weights, non-negative (Hopfield: zero)
   self-connections, and one unit at a time; all-at-once updates can cycle with period 2 (F2.5,
   F4.1–F4.2).
6. **"It always finds the closest stored picture."** It can land on a spurious state or a farther
   memory, depending on the smudge and the update order (F2.8, F4.3).
7. **"Spurious states are bugs in the code."** They're built into the Hebbian rule: reversed patterns,
   mixtures and states "of no obvious meaning" (F2.7, F3.2, F8.4).
8. **"Hopfield used 30 nodes because 100 was too much for his computer"** (Nobel popular page). His
   memory results are N = 100; only a side study of random non-symmetric T at N = 100 was "not
   quantitatively pursued" (F2.6, F5.5).
9. **"Hinton invented the RBM."** Smolensky's harmonium (1986), studied by Freund & Haussler (1992);
   Hinton (2002) gave the fast training rule (CD) and popularized the name RBM (F6.1–F6.3).
10. **"Smolensky called it a restricted Boltzmann machine."** He called it harmonium and said it is a
    Boltzmann machine "in which the connections are restricted to go only between two layers" (F6.1).
11. **"Contrastive divergence follows the likelihood gradient"** or **"CD minimizes the contrastive
    divergence."** Hinton: "only crudely approximating the gradient of the log probability", "not even
    following that gradient" of CD; Sutskever & Tieleman: CD-1 "is not the gradient of any function";
    it is biased, usually slightly (F7.2–F7.4).
12. **"Low reconstruction error means the RBM learned well."** "Use it but don't trust it" (F7.5).
13. **"Boltzmann invented the Boltzmann machine."** It's named for the Boltzmann distribution it uses;
    Hinton, Sejnowski and colleagues built it in 1983–1985 (F5.4; Toy 1.4 F2.3, F3.3).
14. **"RBMs (or Hopfield nets) dream like brains"** / **"Crick and Mitchison showed sleep erases bad
    memories."** Crick & Mitchison "propose" and "postulate"; Hinton & Sejnowski offer "an alternative
    but equivalent proposal"; Goodfellow et al.: "This idea is more speculative though" (F8.2–F8.6).
15. **"Deep learning is trained with RBMs"** (present tense). RBM pretraining was replaced; "deep belief
    networks have mostly fallen out of favor" (F9.4).
16. **"Denoising autoencoders were invented in 2008."** Denoising networks go back to LeCun (1987) and
    Gallinari et al. (1987), as Hopfield-style memories; Vincent et al. named the DAE and made
    denoising a way to learn features (F10.3).
17. **"Vincent et al. 2008 added Gaussian noise."** They used masking: a fixed number of inputs forced
    to 0. Gaussian and salt-and-pepper come in the 2010 paper alongside masking (F10.1, F10.4).
18. **"The DAE's arrow is the score"** with no conditions. Alain & Bengio's result is for small Gaussian
    noise, squared error, and a well-fitted model; far from the data, behaviour can be "undesirable"
    (F10.5–F10.6).
19. **"'Cells that fire together wire together' is Hebb's sentence."** It's a 1992 paraphrase (Shatz;
    Löwel & Singer); Hebb's p. 62 sentence is in F5.6 (F5.7).
20. **Citation slips in circulation.** Aggarwal's list prints Hinton's guide as "Momentum, 9(1), 926",
    Science 313 as issue "5766", wake-sleep as pp. "1158–1162" (F1.3); "N(0, 0.01)" for the guide's
    standard deviation 0.01 (F7.5); "PRL abstract says 0.138" (it says ≳ 0.14, F3.1).
21. **First-edition numbers.** RBMs were Chapter 6 and denoising 4.10.2 in the 1st edition; use 7.x and
    5.10.2 (F1.4).

---

## What I couldn't check

- **Aggarwal's chapter bodies** (paywalled): whether §7.2 states a Hopfield capacity (0.15d or
  otherwise), his notation for the energy and the Hebbian rule, and what §5.10.2 says about noise types.
  Titles, pages and reference lists only (F1.1–F1.3). The Google Books API returned nothing for the 2nd
  edition.
- **Crick & Mitchison 1983 and Hopfield–Feinstein–Palmer 1983 bodies** (summaries/abstracts only);
  "parasitic modes" and the p. 112 quote come via Hinton & Sejnowski (F8.2).
- **AGS 1985 PRA body and AGS 1987 Annals body**: the odd/even mixture rule is from Roudi & Treves's
  summary (F3.2); the symbol in the 1987 PRA abstract's bound was lost in the APS HTML (F3.4).
- **The 1972 papers' abstracts** (Nakano, Kohonen, Amari) behind IEEE's wall, and Anderson 1972's
  abstract; I used records plus McEliece's, Hopfield's and the Nobel Committee's descriptions (F5.1–F5.2).
- **Shatz 1992 and Löwel & Singer 1992** sentences in the originals; Language Log's quotes only (F5.7).
- **Who first used "restricted Boltzmann machine"** (F6.3).
- **Hinton 2012 LNCS chapter wording** (TR Version 1 read instead, F7.5); the wake-sleep paper body
  (abstract only, F8.5); the journal wording of the 2006 DBN abstract (preprint read, F9.1).
- **LeCun 1987, Gallinari et al. 1987, Seung 1998, Behnke 2001**: not read; described as Vincent et al.
  and Goodfellow et al. describe them (F10.3).
- **Vincent 2008's proceedings page numbers** for individual quotes (author PDF has none; cited by
  section).
- **McEliece et al.'s stated log base**: natural log inferred from AGS's "N/(2 ln N)" for the same
  Weisbuch–Posner bound (F3.3).
- **Hertz, Krogh & Palmer (1991) and Amit (1989)** books: not consulted; the correlated-patterns point
  rests on AGS 1987 and Hopfield 1982 instead.
- **Goles-Chacc, Fogelman-Soulié & Pellegrin 1985** body (record only, F4.2).

## Low / unverified (not for the pages)

- That Amari's 1972 paper already contained the "Hopfield network" learning rule and dynamics, a claim
  made in some recent histories (e.g., Schmidhuber's). Not checked against Amari 1972; the Nobel
  Committee lists Amari 1972 among the magnetic-inspired recurrent-network precursors and says no more.
- Replica-symmetry-breaking estimates that put α_c near 0.144: not checked. AGS themselves say only
  "may be slightly higher than 0.138" (F3.1).
- Storkey (1997) and Krotov & Hopfield (2016) raising capacity: titles and the Nobel Committee's one-line
  mention only; the size of the gains not checked.
- That Shatz used the phrase in lectures before 1992 (Wikipedia, via Language Log).
- That Hinton coined "contrastive divergence" in the 2000 technical report rather than earlier talks:
  the 2000 TR and the 2002 paper are the earliest written uses I saw.
