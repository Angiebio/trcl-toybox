# Toy 01 facts packet: "To Pounce or Not to Pounce"

*v1.0 · 23 Dec 2026 · fact desk (Flame). This file holds sources, not copy. Every fact below was checked
against the source named, on 23 Dec 2026, unless its confidence line says otherwise.*

**Confidence key.** **High**: I read the primary source (or the publisher's own record) and quote it.
**Medium**: a reliable secondary source, or a primary source I saw only in part. **Low / unverified**:
widely repeated, but I could not check it. Those are collected at the end.

---

## 1. The companion textbook (Aggarwal, 2nd ed.)

**F1.1 Bibliographic record.** Charu C. Aggarwal, *Neural Networks and Deep Learning: A Textbook*,
2nd edition. Springer Cham, 2023. DOI [10.1007/978-3-031-29642-0](https://doi.org/10.1007/978-3-031-29642-0).
Hardcover ISBN 978-3-031-29641-3 (published 30 June 2023); eBook ISBN 978-3-031-29642-0 (29 June 2023);
softcover ISBN 978-3-031-29644-4 (1 July 2024). XXIV + 529 pages. © Springer Nature Switzerland AG 2023.
- Source: Springer book page, "Bibliographic information" block, https://link.springer.com/book/10.1007/978-3-031-29642-0
- Quote: "Book title : Neural Networks and Deep Learning … Book subtitle : A Textbook … Publisher : Springer Cham … Edition number : 2"
- Confidence: high.

**F1.2 Where the toy's ideas live in the book (2nd-ed numbering).** Section numbers, titles and start
pages come from Springer's free front-matter PDF, which prints the full contents:
https://link.springer.com/content/pdf/bfm:978-3-031-29642-0/1

| Toy idea | Chapter | Section (title as printed) | Starts p. |
|---|---|---|---|
| The perceptron | 1 "An Introduction to Neural Networks" (pp. 1–27), [DOI …_1](https://doi.org/10.1007/978-3-031-29642-0_1) | 1.2 Single Computational Layer: The Perceptron | 5 |
| Bias (Siggy's mood) | 1 | 1.2.1 Use of Bias | 8 |
| What the perceptron optimizes | 1 | 1.2.2 What Objective Function Is the Perceptron Optimizing? | 8 |
| Weighted sum + activation | 1 | 1.3 The Base Components of Neural Architectures | 10 |
| Activation choices | 1 | 1.3.1 Choice of Activation Function | 10 |
| Why a curve, not a line | 1 | 1.5 The Importance of Nonlinearity; 1.5.1 Nonlinear Activations in Action | 17; 18 |
| Slopes of the activations | 2 "The Backpropagation Algorithm" (pp. 29–71) | 2.4.1 Some Useful Derivatives of Activation Functions; 2.4.2 Examples of Updates for Various Activations | 46; 48 |
| Perceptron again, sigmoid as logistic regression | 3 "Machine Learning with Shallow Neural Networks" (pp. 73–117) | 3.2.1 Revisiting the Perceptron; 3.2.4 Logistic Regression | 75; 81 |
| Saturation and vanishing gradients | 4 "Deep Learning: Principles and Training Algorithms" (pp. 119–163), [DOI …_4](https://doi.org/10.1007/978-3-031-29642-0_4) | 4.3 Why Is Training Deep Networks Hard?; 4.3.2 The Vanishing and Exploding Gradient Problems | 122; 124 |
| Picking activations for depth; dead ReLUs | 4 | 4.4.1 Activation Function Choice; 4.4.2 Dying Neurons and "Brain Damage"; 4.4.2.1 Leaky ReLU | 129; 130; 130 |

- Confidence: high for numbers, titles and pages. I read the contents, not the chapter bodies (paywalled),
  so which specific functions (sigmoid, tanh, ReLU) each section works through is not checked.
- **Commonly misstated:** the 1st edition (2018, DOI 10.1007/978-3-319-94463-0) numbers these differently
  (perceptron 1.2.1, activations 1.2.1.3, derivatives 1.2.1.6, vanishing gradients 1.4.2). Notes online
  often quote 1st-ed numbers. Use only the 2nd-ed numbers above.

**F1.3 Two lines from the front matter worth knowing.**
- Aggarwal's own caveat about biology (Preface): "neural networks have a much simpler and mundane
  mathematical basis than a complex biological system." Pairs well with section 6 below.
- His Figure 1.5 is the Mark I Perceptron (Acknowledgments): "The Smithsonian Institution made the image of
  the Mark I perceptron (cf. Figure 1.5) available at no cost." A ready link for toy two's history drawer.
- Source: same front-matter PDF. Confidence: high.

---

## 2. McCulloch & Pitts (1943)

**F2.1 Citation.** McCulloch, W. S., & Pitts, W. (1943). A logical calculus of the ideas immanent in nervous
activity. *Bulletin of Mathematical Biophysics*, 5(4), 115–133 (issue dated December 1943).
DOI [10.1007/BF02478259](https://doi.org/10.1007/BF02478259). Reprinted 1990 in *Bulletin of Mathematical
Biology* 52(1/2), 99–115, DOI [10.1007/BF02459570](https://doi.org/10.1007/BF02459570).
- Source: Springer article record and Crossref. Abstract opens: "Because of the 'all-or-none' character of
  nervous activity, neural events and the relations among them can be treated by means of propositional logic."
- Confidence: high.

**F2.2 What the model actually was.** Units are on or off. A unit fires when at least a fixed number of its
excitatory inputs are active at the same moment. Any single active inhibitory input blocks firing outright.
The wiring never changes, and time moves in steps of one synaptic delay.
- Source: the paper's assumptions, read in the 1990 reprint (p. 101; open copy at
  https://www.cs.cmu.edu/~./epxing/Class/10715/reading/McCulloch.and.Pitts.pdf).
- Quote: "(1) The activity of the neuron is an 'all-or-none' process. (2) A certain fixed number of synapses
  must be excited within the period of latent addition in order to excite a neuron at any time, and this
  number is independent of previous activity and position on the neuron. (3) The only significant delay
  within the nervous sytem is synaptic delay. (4) The activity of any inhibitory synapse absolutely prevents
  excitation of the neuron at that time. (5) The structure of the net does not change with time." [sic, "sytem"]
- Confidence: high.
- **Commonly misstated (weights):** the original has no graded or learnable weights. Every excitatory input
  counts the same, and inhibition is a veto. (They also showed that "relative inhibition", where each
  inhibitory input raises the threshold by one, is equivalent: Theorem 4.) The neat "weighted sum with
  positive and negative weights" picture is a later textbook reconstruction. Even BrainFacts (SfN, 5 Nov
  2025) describes the M-P neuron as weighing positive and negative inputs.
- **Commonly misstated (learning):** "no learning" is true as "no learning rule", but they did not ignore
  learning. They argued a net whose synapses change can be swapped for a fixed net with loops. Quote:
  "THEOREM 7. Alterable synapses can be replaced by circles." (reprint p. 108).

**F2.3 What gets overstated about the paper.**
- They did not prove their nets can compute anything a Turing machine can. Piccinini (2004): "this is
  incorrect in two respects. First, McCulloch and Pitts did not prove any results about what their nets
  could compute, although they claimed that there were results to prove. Second, McCulloch–Pitts nets – as
  McCulloch and Pitts explicitly recognized – were computationally less powerful than Turing Machines."
- It did not come from nowhere: it grew out of Rashevsky's mathematical biophysics group, and Householder's
  theory of steady-state activity in nerve-fiber networks "was the main starting point for Walter Pitts's
  work on the biophysics of the central nervous system."
- Neurophysiologists of the day mostly ignored it: "This may be why neurophysiologists largely ignored
  McCulloch and Pitts's theory."
- Source: Piccinini, G. (2004). The first computational theory of mind and brain: A close look at McCulloch
  and Pitts's "Logical calculus of ideas immanent in nervous activity." *Synthese* 141(2), 175–215.
  DOI [10.1023/B:SYNT.0000043018.52445.3e](https://doi.org/10.1023/B:SYNT.0000043018.52445.3e).
- Safe framing for copy: "the first mathematical model of a neuron as a logic gate" and "the first modern
  computational theory of mind and brain" (Piccinini's phrase). Avoid "first neural network that learned".
- Confidence: high (Piccinini read in part, quotes checked).

**F2.4 The two people.**
- McCulloch: "he was mainly a neurophysiologist and psychiatrist" (Piccinini 2004). The paper's byline
  places the authors at the University of Illinois College of Medicine's Department of Psychiatry (Illinois
  Neuropsychiatric Institute) and the University of Chicago. Confidence: high.
- Pitts: born 23 April 1923 (IEEE Computer Society, *Computer Pioneers* by J. A. N. Lee,
  https://history.computer.org/pioneers/pitts.html: "Walter Henry Pitts was born April 23, 1923 and died
  May 14, 1969"). So he was **20** when the December 1943 issue appeared. Self-taught; sat in on University
  of Chicago classes without enrolling, "without ever earning a degree" (Piccinini 2004). Confidence: high
  for birth date and no degree.
- **Commonly misstated:** "an 18-year-old Pitts wrote the paper." He was 20 at publication. Eighteen is
  closer to his age when he met McCulloch (early 1942 per Wikipedia; not checked against a primary source). The famous stories (Principia Mathematica at about 12, leaving home
  at 15) come from what "Pitts told some of his friends" (Piccinini's wording); present them as stories he
  told, not as documented fact.

---

## 3. Rosenblatt and the Mark I Perceptron (collected for toy two)

**F3.1 The 1958 paper.** Rosenblatt, F. (1958). The perceptron: A probabilistic model for information
storage and organization in the brain. *Psychological Review*, 65(6), 386–408.
DOI [10.1037/h0042519](https://doi.org/10.1037/h0042519). PMID 13602029. Author affiliation: Cornell
Aeronautical Laboratory; work under ONR Contract Nonr-2381(00).
- Quote (opening, open copy at https://homepages.math.uic.edu/~lreyzin/papers/rosenblatt58.pdf): "If we
  are eventually to understand the capability of higher organisms for perceptual recognition,
  generalization, recall, and thinking, we must first have answers to three fundamental questions: 1. How is
  information about the physical world sensed, or detected, by the biological system? 2. In what form is
  information stored, or remembered? 3. How does information contained in storage, or in memory, influence
  recognition and behavior?"
- It is a theory paper. It does not describe the Mark I hardware. Confidence: high.

**F3.2 The July 1958 demonstration was software, not the Mark I.** The Navy-sponsored demonstration that
made the newspapers ran the perceptron as a program on an IBM 704.
- Source: Lefkowitz, M. (25 Sep 2019). "Professor's perceptron paved the way for AI – 60 years too soon."
  *Cornell Chronicle*. https://news.cornell.edu/stories/2019/09/professors-perceptron-paved-way-ai-60-years-too-soon
- Quotes: "In July 1958, the U.S. Office of Naval Research unveiled a remarkable invention." "An IBM 704 – a
  5-ton computer the size of a room – was fed a series of punch cards." "After 50 trials, the computer
  taught itself to distinguish cards marked on the left from cards marked on the right."
- Confidence: high. **Commonly misstated:** Wikipedia's "Mark I Perceptron" article credits the 1958
  left/right demo and the 1960 simulation experiments to the Mark I. Both were IBM 704 work.

**F3.3 Where it was built, by whom, with whose money.** At the Cornell Aeronautical Laboratory (CAL),
Buffalo, New York, funded by the Office of Naval Research and the Rome Air Development Center.
- Source: Smithsonian NMAH record (F3.8). Quote: "The machine was created at the Cornell Aeronautical
  Laboratory in Buffalo, New York, with funding from the Office of Naval Research and the Rome Air
  Development Center."
- Confidence: high.

**F3.4 When.** Sources disagree on the build date; they agree on the 1960 debut.
- Smithsonian record: "date made 1958" and "By the following year, he and colleagues had constructed this device."
- Cornell Chronicle photo caption: Rosenblatt and Charles W. Wightman "work on part of the unit that became
  the first perceptron in December 1958."
- Operators' manual dated 15 February 1960 (F3.5), so the machine was running by then.
- First public demonstration 23 June 1960: Nilsson, N. J. (2010). *The Quest for Artificial Intelligence*,
  Cambridge University Press, §4.2.1: "It was first publicly demonstrated on 23 June 1960." (Checked in the
  author's web version, which asks to be cited as the print edition.)
- Safe copy: "built at CAL between late 1958 and 1960, shown to the public in June 1960."
- Confidence: medium (sources conflict on the start date; the June 1960 debut is single-sourced).

**F3.5 The eye: 400 light sensors in a 20 × 20 grid.**
- Source (primary): Hay, J. C., Lynch, B. E., & Smith, D. R. (15 Feb 1960). *Mark I Perceptron Operators'
  Manual (Project PARA)*. Cornell Aeronautical Laboratory Report VG-1196-G-5. DTIC AD0236965.
  https://apps.dtic.mil/sti/tr/pdf/AD0236965.pdf (DTIC blocks scripts; I read the Wayback copy:
  https://web.archive.org/web/20231027213510/https://apps.dtic.mil/sti/tr/pdf/AD0236965.pdf)
- Quote (Appendix A.1 "Sensors"): "Each S-unit consists of a photoresistor and some associated circuitry for
  producing low impedance output signals. Four hundred photoresistors are mounted in a 20 x 20 array in the
  film plane of a modified view camera".
- Also (same appendix): a "20 x 20 neon lamp monitor array" shows which sensors are on, and "a 20 x 20 array of
  switches … can be used instead of the camera input to simulate arbitrary patterns". Patterns could also
  come from a 35 mm slide projector shining onto the sensor grid.
- Confidence: high. Note: the manual says "photoresistors". "Cadmium sulfide photocells" (common online,
  traced to Bishop 2006) did not appear in the manual text I searched; keep the copy to "light sensors".

**F3.6 The layers.** 400 sensory (S) units, 512 association (A) units, 8 binary response (R) units.
The S→A wiring was random and fixed, set on a plugboard; only the A→R connections learned.
- Source: Rosenblatt, F. (1961). *Principles of Neurodynamics: Perceptrons and the Theory of Brain
  Mechanisms*. Cornell Aeronautical Laboratory report, dated 16 March 1961 (book edition Spartan, 1962).
  Full scan: https://archive.org/details/DTIC_AD0256582. Quote (§12.3, p. 284): "The Mark I perceptron at
  C.A.L. is equipped with eight binary R-units, and 512 A-units, which can be employed in any combination."
- Nilsson (2010, §4.2.1) on what learned: "Each A-unit received inputs (which were not multiplied by weight
  values) from some randomly selected subset of the pixels and sent its output, through sets of adjustable
  weights, to the final output units".
- Confidence: high.

**F3.7 How the weights were stored and changed: motor-driven knobs.** Each learnable weight was a
potentiometer (a volume-knob-style variable resistor) turned by a small DC motor during training.
- Operators' manual, Appendix A.3 "The Association Units": "This voltage appears at the output of a potentiometer,
  connected mechanically to a small D.C. motor. The positions taken by the wipers of the potentiometers of
  all the 512 A-units constitute the memory of the perceptron. The memory is only able to change slowly,
  the potentiometer shafts turning approximately one-sixteenth of a revolution per minute at the full
  feedback voltage of 50 volts."
- *Principles of Neurodynamics* (p. 582): "The Mark I (Frontispiece) employs motor-driven
  potentiometers for integrators, and a large patch-panel for connections".
- Nilsson (2010): "The MARK I used volume controls (called 'potentiometers' by electrical engineers) for
  weights. These had small motors attached to them for making adjustments to increase or decrease the
  weight values."
- Confidence: high. A lovely detail for the drawer: the manual says operators waited until "the small D.C.
  motors of the A-units become inaudible" during reset.

**F3.8 Where it is now.** Smithsonian National Museum of American History, "Electronic Neural Network,
Mark I Perceptron", catalog no. 1987.0819.01 (record nmah_334414). **Currently not on view.** It came to
the Smithsonian in 1967 from Cornell as a transfer from the Office of Naval Research. Two cabinets, about
199 × 194 × 64 cm and 201 × 146 × 65 cm.
- Source: the Smithsonian's own collection record. Page: https://americanhistory.si.edu/collections/object/nmah_334414
  (persistent ARK https://n2t.net/ark:/65665/ng49ca746a1-3b6a-704b-e053-15f76fa0b4fa). The page sits behind
  a bot check, so I read the same record through the Smithsonian Open Access API (metadata CC0).
- Quotes: "The Mark I Perceptron came to the Smithsonian in 1967 from Cornell University as a transfer from
  the Office of Naval Research." "Location: Currently not on view".
- Confidence: high (the "not on view" status is as of 23 Dec 2026; recheck before launch).

**F3.9 Two side facts for the drawer.**
- Rosenblatt's later speech-recognition machine was called **Tobermory**, after a talking cat. Nilsson
  (2010): "[Tobermory was the name of a cat that learned to speak in The Chronicles of Clovis, a group of
  short stories by Saki (H. H. Munro).]" Confidence: medium (one good secondary source). Very on-brand.
- Rosenblatt died in 1971: "he drowned while sailing a sloop called the Shearwater in Chesapeake Bay on his
  43rd birthday" (Cornell Chronicle 2019). Confidence: medium-high.

---

## 4. The logistic (sigmoid) function

**F4.1 Introduced 1838, named 1845.** Pierre-François Verhulst, a Belgian mathematician working with
Quetelet, published the population-growth model in a short note in 1838 and named its curve *logistique*
in a longer memoir read on 30 November 1844 and printed in 1845.
- 1838: Verhulst, P.-F. (1838). Notice sur la loi que la population suit dans son accroissement.
  *Correspondance mathématique et physique* 10, 113–121. (Read via Cramer 2002, below, not in the original.)
- 1845: Verhulst, P.-F. (1845). Recherches mathématiques sur la loi d'accroissement de la population.
  *Nouveaux Mémoires de l'Académie Royale des Sciences et Belles-Lettres de Bruxelles* 18, 1–40.
  DOI [10.3406/marb.1845.3438](https://doi.org/10.3406/marb.1845.3438). Scan (Göttingen GDZ):
  http://gdz.sub.uni-goettingen.de/dms/load/img/?PPN=PPN129323640_0018&DMDID=dmdlog7
- Quote, which I read on the scan (pp. 8–9): "Nous donnerons le nom de *logistique* à la courbe (voyez la
  figure) caractérisée par l'équation précédente." ("We will give the name *logistic* to the curve (see
  the figure) characterized by the preceding equation.") Title page: "(Lu à la séance du 30 novembre 1844)."
  The plate draws two curves labelled "Logistique" and "Logarithmique".
- Secondary: Cramer, J. S. (2002). *The Origins of Logistic Regression*. Tinbergen Institute Discussion Paper
  TI 2002-119/4. https://papers.tinbergen.nl/02119.pdf (DOI [10.2139/ssrn.360300](https://doi.org/10.2139/ssrn.360300)).
  Quote: "Verhulst published his suggestions between 1838 and 1847 in three papers. The first is a brief
  note in the Correspondance Mathématique et Physique edited by Quetelet in 1838 … Here Verhulst names it the
  logistic, without further explanation: in a neat diagram, the courbe logistique is drawn alongside the
  courbe logarithmique, which we would nowadays call the exponential."
- Confidence: high for the 1845 naming (primary, read); medium for the 1838 note (secondary).
- **Commonly misstated:** "1844" (the reading date) and "1845" (print date) both appear for the naming;
  they are the same memoir. Page range for 1845 varies by bibliography (1–40 Crossref/Persée; 1–41, 1–42,
  1–45 elsewhere). Verhulst never said why he chose the word; "log-like, by contrast with logarithmic" is
  the usual reading, not his statement. His curve is population over time with a ceiling; the textbook
  σ(z) is the standardized special case (ceiling 1, rate 1, midpoint 0). The curve was forgotten and
  rediscovered by Pearl and Reed in 1920 (Cramer).

**F4.2 Formula and slope.**
- σ(z) = 1 / (1 + e^(−z)). Range (0, 1); it never actually reaches 0 or 1. σ(0) = 0.5. σ(−z) = 1 − σ(z).
- σ′(z) = e^(−z) / (1 + e^(−z))² = σ(z)(1 − σ(z)). The product of two numbers that sum to 1 is largest when
  both are 0.5, so the slope peaks at z = 0 with σ′(0) = 0.25.
- Source: standard calculus; Aggarwal §2.4.1 for the textbook pointer. Confidence: high.

**F4.3 Numbers (computed in Python with `math.exp`, 23 Dec 2026).**

| z | σ(z) | σ(z), 3 dp | slope σ′(z) |
|---|---|---|---|
| −5 | 0.0066929 | 0.007 | 0.0066481 |
| −4 | 0.0179862 | 0.018 | 0.0176627 |
| −3 | 0.0474259 | 0.047 | 0.0451767 |
| −2 | 0.1192029 | 0.119 | 0.1049936 |
| −1 | 0.2689414 | 0.269 | 0.1966119 |
| 0 | 0.5000000 | 0.500 | 0.2500000 |
| 1 | 0.7310586 | 0.731 | 0.1966119 |
| 2 | 0.8807971 | 0.881 | 0.1049936 |
| 3 | 0.9525741 | 0.953 | 0.0451767 |
| 4 | 0.9820138 | 0.982 | 0.0176627 |
| 5 | 0.9933071 | 0.993 | 0.0066481 |

- **At z = ±5:** σ(5) = 0.993, σ(−5) = 0.007 (more precisely 0.99331 and 0.00669). The slope there is
  0.00665, about 2.7% of the peak slope.
- **Saturation in one sentence of numbers:** turning the sum up from 0 to 1 raises the output by 0.231;
  turning it up from 4 to 5 raises it by 0.011, about 20 times less.
- Copy note: at z = −5 three decimals leaves one significant figure (0.007). If the toy shows small outputs,
  show four decimals or significant figures.

---

## 5. tanh and ReLU

**F5.1 tanh.** Range (−1, 1), tanh(0) = 0. Identity: tanh(z) = 2σ(2z) − 1 (expand
2/(1 + e^(−2z)) − 1 = (1 − e^(−2z))/(1 + e^(−2z)) = tanh z). Checked numerically at z = −6…6; matches to
six decimals. Slope tanh′(z) = 1 − tanh²(z), peak 1 at z = 0, four times the sigmoid's peak.
tanh(±5) = ±0.99991; tanh′(5) = 0.00018. So tanh saturates too.
- Source: computed. Confidence: high.
- Glorot, Bordes & Bengio (2011) abstract: "While logistic sigmoid neurons are more biologically plausible
  than hyperbolic tangent neurons, the latter work better for training multi-layer neural networks."

**F5.2 ReLU, f(z) = max(0, z): a timeline.**
- **1980, Fukushima (verified):** the neocognitron's cells use φ[x] = x for x ≥ 0 and 0 for x < 0, with
  outputs "proportional to the pulse density (or instantaneous mean frequency) of the firing of the actual
  biological neurons." Fukushima, K. (1980). Neocognitron. *Biological Cybernetics* 36, 193–202.
  DOI [10.1007/BF00344251](https://doi.org/10.1007/BF00344251). I read equation (2) on the page. Confidence: high.
- **1969, Fukushima (cited, not read):** "Visual feature extraction by a multilayered network of analog
  threshold elements." *IEEE Transactions on Systems Science and Cybernetics* 5(4), 322–333.
  DOI [10.1109/TSSC.1969.300225](https://doi.org/10.1109/TSSC.1969.300225). Widely cited as the first use in
  a multilayer visual network. Confidence: medium.
- **2000, Hahnloser et al. (metadata only, contents not read):** "Digital selection and analogue
  amplification coexist in a cortex-inspired silicon circuit." *Nature* 405, 947–951.
  DOI [10.1038/35016072](https://doi.org/10.1038/35016072). Often cited for a biological argument for
  rectifying units.
- **2009, Jarrett, Kavukcuoglu, Ranzato & LeCun (metadata only, contents not read):** "What is the best
  multi-stage architecture for object recognition?" ICCV 2009, 2146–2153.
  DOI [10.1109/ICCV.2009.5459469](https://doi.org/10.1109/ICCV.2009.5459469). Secondary sources credit it
  with showing rectification matters in convolutional networks.
- **2010, Nair & Hinton (verified):** "Rectified Linear Units Improve Restricted Boltzmann Machines." Proc.
  27th ICML, Haifa. https://www.cs.toronto.edu/~hinton/absps/reluICML.pdf. Abstract: "[Stepped Sigmoid
  Units] can be approximated efficiently by noisy, rectified linear units. Compared with binary units, these
  units learn features that are better for object recognition".
- **2011, Glorot, Bordes & Bengio (verified):** "Deep Sparse Rectifier Neural Networks." AISTATS, PMLR
  15:315–323. https://proceedings.mlr.press/v15/glorot11a.html. Quotes: "max(0, x), called the rectifier (or
  hinge) activation function"; "deep rectifier networks can reach their best performance without requiring
  any unsupervised pre-training on purely supervised tasks with large labeled datasets"; and, on why: "there
  is no gradient vanishing effect due to activation non-linearities of sigmoid or tanh units".
- **2012, Krizhevsky, Sutskever & Hinton (verified):** AlexNet, NeurIPS 25.
  https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf.
  Quotes: "Following Nair and Hinton [20], we refer to neurons with this nonlinearity as Rectified Linear
  Units (ReLUs). Deep convolutional neural networks with ReLUs train several times faster than their
  equivalents with tanh units." Their figure: a four-layer net reached 25% training error on CIFAR-10 "six
  times faster" than the tanh version. They call sigmoid and tanh "saturating nonlinearities", which is the
  toy's lesson in their words.
- **Answer to "who popularized it":** Nair & Hinton (2010) brought the name and the unit into deep
  learning; Glorot et al. (2011) showed deep supervised nets train well with it; AlexNet (2012) made it the
  default. The function itself is decades older (Fukushima 1969/1980).
- **Commonly misstated:** "ReLU was invented in 2010" or "invented by Hinton." Also avoid "ReLU never
  saturates": it is flat (slope 0) for all negative inputs, which is the "dying ReLU" problem (Aggarwal
  §4.4.2; Glorot 2011 calls it "hard saturation at 0").

**F5.3 Saturation in a research paper, for the science section.** Glorot, X., & Bengio, Y. (2010).
Understanding the difficulty of training deep feedforward neural networks. AISTATS, PMLR 9:249–256.
https://proceedings.mlr.press/v9/glorot10a/glorot10a.pdf. Abstract: "We find that the logistic sigmoid
activation is unsuited for deep networks with random initialization because of its mean value, which can
drive especially the top hidden layer into saturation. Surprisingly, we find that saturated units can move
out of saturation by themselves, albeit slowly". Confidence: high. (Classic vanishing-gradient reference if
wanted: Bengio, Simard & Frasconi 1994, *IEEE Trans. Neural Networks* 5(2), 157–166,
DOI [10.1109/72.279181](https://doi.org/10.1109/72.279181); metadata checked only.)

---

## 6. How a real neuron differs from Siggy's neuron

**F6.1 Real neurons speak in spikes, and timing matters.** A real neuron sends brief, all-or-none electrical
pulses. Every spike looks the same, so the information is in how many spikes there are and when they come.
The toy's neuron outputs one number per decision, with no time in it.
- Gerstner, W., Kistler, W. M., Naud, R., & Paninski, L. (2014). *Neuronal Dynamics*. Cambridge University
  Press. DOI [10.1017/CBO9781107447615](https://doi.org/10.1017/CBO9781107447615). Free online, §1.1:
  https://neuronaldynamics.epfl.ch/online/Ch1.S1.html. Quotes: "The pulses, so-called action potentials or
  spikes, have an amplitude of about 100 mV and typically a duration of 1-2 ms." "Since isolated spikes of
  a given neuron look alike, the form of the action potential does not carry any information. Rather, it is
  the number and the timing of spikes which matter."
- Accessible: BrainFacts/SfN (Lopez, 12 Oct 2020), "The Action Potential: The Brain's Most Efficient Game
  of Telephone," https://www.brainfacts.org/brain-anatomy-and-function/cells-and-circuits/2020/the-action-potential-the-brains-most-efficient-game-of-telephone-101220:
  "The action potential is an all-or-none response." "If the threshold is not reached, an action potential
  will not occur."
- Timing evidence: VanRullen, R., Guyonneau, R., & Thorpe, S. J. (2005). Spike times make sense. *Trends in
  Neurosciences* 28(1), 1–4. DOI [10.1016/j.tins.2004.10.010](https://doi.org/10.1016/j.tins.2004.10.010).
  Abstract: "Many behavioral responses are completed too quickly for the underlying sensory processes to
  rely on estimation of neural firing rates over extended time windows."
- Bridge for the copy: a sigmoid output is closest to a firing *rate*, which is how Fukushima framed his
  units (F5.2). Confidence: high.

**F6.2 Dendrites compute; one real neuron is more like a small network.** The input branches (dendrites)
are not passive wires feeding one sum. They have their own nonlinear behaviour.
- London, M., & Häusser, M. (2005). Dendritic computation. *Annual Review of Neuroscience* 28, 503–532.
  DOI [10.1146/annurev.neuro.28.061604.135703](https://doi.org/10.1146/annurev.neuro.28.061604.135703).
  Abstract: "neuronal dendrites exhibit a range of linear and nonlinear mechanisms that allow them to
  implement elementary computations."
- Gidon, A., et al. (2020). Dendritic action potentials and computation in human layer 2/3 cortical
  neurons. *Science* 367(6473), 83–87. DOI [10.1126/science.aax6239](https://doi.org/10.1126/science.aax6239).
  Abstract: "These dCaAPs enabled the dendrites of individual human neocortical pyramidal neurons to classify
  linearly nonseparable inputs—a computation conventionally thought to require multilayered networks." This
  is the XOR-type problem a single perceptron cannot solve, so it sets up a later toy nicely. Note these
  dendritic spikes were *graded*, "In contrast to typical all-or-none action potentials".
- Beniaguev, D., Segev, I., & London, M. (2021). Single cortical neurons as deep artificial neural
  networks. *Neuron* 109(17), 2727–2739. DOI [10.1016/j.neuron.2021.07.002](https://doi.org/10.1016/j.neuron.2021.07.002).
  Abstract: "A temporally convolutional DNN with five to eight layers was required to capture the I/O mapping
  of a realistic model of a layer 5 cortical pyramidal cell".
- Confidence: high (abstracts via PubMed). **Copy caution:** Beniaguev used a detailed *computer model* of
  one neuron, not a living cell; Gidon used human tissue removed in surgery (ex vivo). Say so.

**F6.3 Excitatory and inhibitory cells.** In the toy, one neuron can trust one clue (positive weight) and
distrust another (negative weight). In the cortex, whether a connection excites or inhibits depends mostly
on the *sending* cell's type: excitatory glutamatergic neurons or inhibitory GABAergic interneurons. A
receiving neuron weighs a mix of both.
- Tremblay, R., Lee, S., & Rudy, B. (2016). GABAergic interneurons in the neocortex. *Neuron* 91(2),
  260–292. DOI [10.1016/j.neuron.2016.06.033](https://doi.org/10.1016/j.neuron.2016.06.033) (open, PMC4980915).
  Quotes: "Cortical networks are composed of glutamatergic excitatory projection neurons and local GABAergic
  inhibitory interneurons"; interneurons "represent a minority of all cortical neurons (10–15% in rodents;
  (Meyer et al., 2011)".
- Accessible: Queensland Brain Institute, "Action potentials and synapses,"
  https://qbi.uq.edu.au/brain-basics/brain/brain-physiology/action-potentials-and-synapses: "the balance of
  hundreds of excitatory and inhibitory inputs to a neuron determines whether an action potential will result".
- **Nuance, so the copy says "mostly", not "always":** "Dale's law" (each neuron is purely excitatory or
  purely inhibitory) is a modeller's shorthand. Gutierrez, G. J., Baas-Thomas, N., & Marder, E. (2026).
  What Dale never said. *Journal of Neurophysiology* 136(2), 702–708.
  DOI [10.1152/jn.00196.2026](https://doi.org/10.1152/jn.00196.2026). Abstract: "many neurons synthesize and
  release many cotransmitters that could elicit postsynaptic actions of variable signs and durations, and
  that the same neuron could be excitatory at some of its targets and inhibitory at others."
- Confidence: high. **Commonly misstated:** "20% of cortical neurons are inhibitory" is quoted as a fixed
  number; it varies by species and area (Tremblay gives 10–15% in rodents). "Each neuron has 10,000
  connections" is an order of magnitude ("often … more than 10^4", Gerstner; "possibly 10,000 or more",
  BrainFacts), not a count.

---

## 7. Cat whiskers (vibrissae)

**F7.1 What they are.** Whiskers (vibrissae) are thick touch hairs set deep in follicles packed with nerves
and blood vessels. Cats have them above the eyes, on the chin, near the ears, above the upper lip, and on
the forelegs.
- VCA Animal Hospitals, "Why Do Cats Have Whiskers?" (Barnes, Dagner, Hunter & Buzhardt, DVMs),
  https://vcahospitals.com/know-your-pet/why-do-cats-have-whiskers: "more sensitive than regular hairs
  because the follicles they originate from are packed with blood vessels and nerves"; "Whiskers are
  strategically located above the eyes, on the chin, on the forelegs, near the ears, and above the upper lip."
- Ahl, A. S. (1986). The role of vibrissae in behavior: a status review. *Veterinary Research
  Communications* 10(4), 245–268. DOI [10.1007/BF02213989](https://doi.org/10.1007/BF02213989): "Vibrissae or
  tactile hairs are an important part of the tactile sensory apparatus of many mammals."
- Confidence: high.

**F7.2 They sense touch and vibration, finely.** Recordings from cat whisker nerves show fibres tuned to
vibration and fibres that report steady bending precisely.
- Dykes, R. W. (1975). Afferent fibers from mystacial vibrissae of cats and seals. *Journal of
  Neurophysiology* 38(3), 650–662. DOI [10.1152/jn.1975.38.3.650](https://doi.org/10.1152/jn.1975.38.3.650).
  Abstract: "single SA fibers encoded precisely the intensity of steady stimuli"; "It is postulated that
  vibrissae provide fine textural information about surfaces." (The texture role is the author's hypothesis.)
- Confidence: high for the recordings; medium for texture.

**F7.3 They matter most in the dark.** Removing whiskers slowed sighted cats in a maze only when the lights
were off.
- Crémieux, J., Veraart, C., & Wanet-Defalque, M. C. (1986). Effects of deprivation of vision and vibrissae
  on goal-directed locomotion in cats. *Experimental Brain Research* 65(1), 229–234.
  DOI [10.1007/BF00243847](https://doi.org/10.1007/BF00243847). Abstract: "Deprivation of vibrissae affected
  the performance of the control cats only in darkness and had no effect on the blind cats."
- Confidence: high (abstract). Cat-specific evidence for "finding nearby objects in the dark".

**F7.4 Air movement: shown in rats, assumed in cats.**
- Yu, Y. S. W., et al. (2016). Whiskers aid anemotaxis in rats. *Science Advances* 2(8), e1600716.
  DOI [10.1126/sciadv.1600716](https://doi.org/10.1126/sciadv.1600716). Abstract: "Our results indicate that
  rats can perform anemotaxis and that whiskers greatly facilitate this ability."
- Ahl (1986) lists "wind direction on land" among *suggested* functions and notes "There is little work done
  specifically on domestic animals".
- VCA says cat whiskers "detect subtle changes in air currents and transmit information about the size,
  shape, and speed of nearby objects."
- Confidence: high for rats; medium for cats (vet-practice source, no cat experiment found). Safe copy:
  "In rats, experiments show whiskers help sense moving air; cats' whiskers are thought to do the same."

**F7.5 Claims to avoid or soften.**
- "Whiskers help a cat sense what's too close to focus on." VCA: "Cats see better at a distance and have
  difficulty focusing on objects up close. Whiskers help cats 'see' things right under their noses".
  Plausible. A cat near-focus study exists (Bloom & Berkley 1977,
  *Vision Research* 17(6), 723–730, DOI [10.1016/0042-6989(77)80010-2](https://doi.org/10.1016/0042-6989(77)80010-2)),
  but I could not read it, so use no numbers.
- "Whiskers measure whether the cat fits through a gap," "as sensitive as fingertips," and "whisker
  proprioceptors are part of why cats land on their feet" (all VCA): no primary source found. Leave out.
- **Toy-specific:** of Siggy's three clues, "does it squeak" is hearing, not whiskers. Whiskers fit
  "does it wiggle" (touch, vibration, air movement) and, loosely, "is it huge" (nearby objects). The
  science section should not imply whiskers hear.

---

## Commonly misstated, in one place (the copy avoids these)

1. The McCulloch–Pitts neuron had adjustable or negative weights and learned. (Equal excitatory inputs,
   veto inhibition, fixed wiring, no learning rule.)
2. McCulloch and Pitts proved Turing-completeness. (They did not; Piccinini 2004.)
3. "18-year-old Pitts" wrote the 1943 paper. (He was 20 at publication.)
4. The 1958 perceptron demonstration used the Mark I. (It was an IBM 704 program.)
5. The Mark I was finished in 1958. (Started around late 1958; manual Feb 1960; public debut June 1960.)
6. "Cadmium sulfide" photocells, stated as checked fact. (The manual says photoresistors.)
7. Aggarwal section numbers from the 1st edition. (2nd-ed numbers differ.)
8. Verhulst named the logistic in 1838. (Introduced 1838; named in the memoir read 1844, printed 1845.)
9. ReLU was invented in 2010 / by Hinton. (Fukushima 1969/1980; Nair & Hinton named and used it in 2010.)
10. ReLU never saturates. (Flat for all negative inputs.)
11. "Every neuron is either excitatory or inhibitory" stated as absolute, and fixed percentages. (Mostly; varies.)
12. Whiskers sense sound, or whisker claims from vet-practice pages stated as research findings.

## Could not verify (do not publish without a further check)

- Mark I assembly dates "June 1959 to 14 December 1959": cited on Wikipedia to Jensen & Dunning (2026),
  "Assembling and Training the Perceptron: A Personal Account," *IEEE Annals of the History of Computing*
  48(2), 62–65, DOI 10.1109/MAHC.2026.3686038 (co-author Dunning is at NMAH). Paywalled; metadata only.
  Worth reading before toy two; it may settle F3.4.
- The cadmium sulfide photocell type (traced to Bishop 2006, *Pattern Recognition and Machine Learning*;
  the free PDF would not download).
- Rosenblatt (1960), "Perceptron simulation experiments," *Proc. IRE* 48(3), 301–309,
  DOI 10.1109/JRPROC.1960.287598: metadata only.
- The report number of *Principles of Neurodynamics* (the scan's OCR is garbled; likely VG-1196-G-8).
- Verhulst's 1838 note itself, and its exact title (Wikipedia gives both "suit" and "poursuit").
- Fukushima 1969 text, Householder 1941 (Wikipedia says he used a rectifier; DOI 10.1007/BF02478220),
  Hahnloser 2000 and Jarrett 2009 contents.
- When and at what age Pitts met McCulloch (Wikipedia: early 1942).
- Aggarwal chapter bodies (contents and titles only).
- Cat-specific air-current sensing; cat near-focus distance; any number for whisker sensitivity.
- Whether the Mark I is on view at launch time (record says not on view as of 23 Dec 2026).
